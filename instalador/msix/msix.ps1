# Genera el paquete de la Microsoft Store (x64 y x86) en out/msix. Se ejecuta en Windows, con el SDK, Node, Go y mingw-w64.
$ErrorActionPreference = 'Stop'; $PSNativeCommandUseErrorActionPreference = $true
Set-Location "$PSScriptRoot/../.."
$ver = [regex]::Match((Get-Content src/libro.js -Raw -Encoding utf8), "const VERSION='(.*?)'").Groups[1].Value
$id = Get-Content instalador/msix/identidad.json -Raw -Encoding utf8 | ConvertFrom-Json
$sdk = Get-ChildItem 'C:/Program Files (x86)/Windows Kits/10/bin/10.*/x64/makeappx.exe' | Sort-Object { [version]$_.Directory.Parent.Name } | Select-Object -Last 1 | ForEach-Object DirectoryName
$o = "$PWD/out/msix"; New-Item -ItemType Directory -Force "$o/paquetes" | Out-Null
node build.js; Copy-Item dist/BioTabula.html app/
(Get-Content app/app.rc.in -Raw -Encoding utf8).Replace('@VER@', $ver).Replace('@VC@', $ver.Replace('.', ',')) | Set-Content app/app.rc -Encoding utf8NoBOM
Push-Location app; $env:CGO_ENABLED = 0; $env:GOOS = 'windows'
foreach ($a in @(@('x64', 'amd64', 'pe-x86-64'), @('x86', '386', 'pe-i386'))) {
  Remove-Item *.syso -ErrorAction Ignore
  windres --target=$($a[2]) app.rc -O coff -o "rsrc_windows_$($a[1]).syso"
  $d = "$o/$($a[0])"; New-Item -ItemType Directory -Force $d | Out-Null; $env:GOARCH = $a[1]
  go build -trimpath -ldflags '-H windowsgui' -o "$d/BioTabula.exe" .
  Copy-Item ../instalador/msix/Assets $d -Recurse -Force; Copy-Item ../LICENSE $d
  (Get-Content ../instalador/msix/AppxManifest.xml -Raw -Encoding utf8).Replace('@NOMBRE@', $id.nombre).Replace('@EDITOR@', $id.editor).Replace('@AUTOR@', $id.autor).Replace('@VER@', $ver).Replace('@ARQ@', $a[0]) | Set-Content "$d/AppxManifest.xml" -Encoding utf8NoBOM
  & "$sdk/makepri.exe" createconfig /cf "$o/pri.xml" /dq es-ES /pv 10.0.0 /o | Out-Null
  & "$sdk/makepri.exe" new /pr $d /cf "$o/pri.xml" /mn "$d/AppxManifest.xml" /of "$d/resources.pri" /o | Out-Null
  & "$sdk/makeappx.exe" pack /d $d /p "$o/paquetes/BioTabula_$($a[0]).msix" /o | Select-Object -Last 2
}
Pop-Location
& "$sdk/makeappx.exe" bundle /d "$o/paquetes" /p "$o/BioTabula-$ver-Store.msixbundle" /bv "$ver.0.0" /o | Select-Object -Last 2
"SDK=$sdk"; if ($env:GITHUB_ENV) { "SDK=$sdk", "VER=$ver", "EDITOR_=$($id.editor)" | Add-Content $env:GITHUB_ENV }
