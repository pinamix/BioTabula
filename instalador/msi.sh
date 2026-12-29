#!/usr/bin/env bash
# Compila el instalador de Windows. Uso: msi.sh <versión> <salida.msi>
# wixl no admite condiciones en los componentes: se añaden después, junto con la limpieza de las versiones anteriores a la 1.16
set -euo pipefail
S=$(realpath -m "$2"); cd "$(dirname "$0")"; rm -f "$S"
wixl -a x86 -D VER="$1" -o "$S" windows.wxs
msibuild "$S" -q "UPDATE \`Component\` SET \`Condition\` = 'VersionNT64' WHERE \`Component\` = 'Programa64'" \
  -q "UPDATE \`Component\` SET \`Condition\` = 'NOT VersionNT64' WHERE \`Component\` = 'Programa32'"
msibuild "$S" -q "UPDATE \`File\` SET \`Version\` = '$1.0', \`Language\` = '3082' WHERE \`Component_\` = 'Programa64'" -q "UPDATE \`File\` SET \`Version\` = '$1.0', \`Language\` = '3082' WHERE \`Component_\` = 'Programa32'"
D='Software\Microsoft\Windows\CurrentVersion\Uninstall\BioTabula'
msiinfo tables "$S" | grep -qx RemoveRegistry || msibuild "$S" -q 'CREATE TABLE `RemoveRegistry` (`RemoveRegistry` CHAR(72) NOT NULL, `Root` SHORT NOT NULL, `Key` CHAR(255) NOT NULL LOCALIZABLE, `Name` CHAR(255) LOCALIZABLE, `Component_` CHAR(72) NOT NULL PRIMARY KEY `RemoveRegistry`)'
msibuild "$S" -q "INSERT INTO \`RemoveRegistry\` (\`RemoveRegistry\`, \`Root\`, \`Key\`, \`Name\`, \`Component_\`) VALUES ('viejoreg', 1, '$D', '-', 'Documentos')"
msiinfo tables "$S" | grep -qx LaunchCondition || msibuild "$S" -q 'CREATE TABLE `LaunchCondition` (`Condition` CHAR(255) NOT NULL, `Description` CHAR(255) NOT NULL LOCALIZABLE PRIMARY KEY `Condition`)'
msibuild "$S" -q "INSERT INTO \`LaunchCondition\` (\`Condition\`, \`Description\`) VALUES ('Installed OR VersionNT >= 601', 'BioTabula necesita Windows 7 o posterior.')"
for q in "'viejoexe', 'Documentos', 'DESINS~1.EXE|Desinstalar.exe', 'INSTALLDIR'" "'viejolnk', 'Accesos', 'DESINS~1.LNK|Desinstalar BioTabula.lnk', 'Menu'"; do
  msibuild "$S" -q "INSERT INTO \`RemoveFile\` (\`FileKey\`, \`Component_\`, \`FileName\`, \`DirProperty\`, \`InstallMode\`) VALUES ($q, 1)"
done
