#!/usr/bin/env bash
# Genera BioTabula para Windows, Mac, Linux y navegador en la carpeta out/.
# Hacen falta: node, go, mingw-w64, wixl y msitools, rcodesign, dpkg-deb, zip, python3 con Playwright y Chrome.
# GO20 es Go 1.20, la última versión que funciona en Windows 7 y 8.
set -euo pipefail
cd "$(dirname "$0")"; R=$PWD; VER=$(sed -n "s/^const VERSION='\(.*\)';/\1/p" src/libro.js); GO20=${GO20:-go}; RCS=${RCS:-rcodesign}; O=$R/out; L="-s -w"
pon(){ sed "s/@VER@/$VER/g;s/@VC@/${VER/./,}/g" "$1"; }
rm -rf out; mkdir -p out/win out/mac out/linux
(cd marca && python3 logo.py); node build.js
cp dist/BioTabula.html app/; cp dist/BioTabula.html out/; node paquete.js; python3 documentos.py
export CGO_ENABLED=0; cd app
pon app.rc.in > app.rc
x86_64-w64-mingw32-windres app.rc -O coff -o rsrc_windows_amd64.syso; i686-w64-mingw32-windres app.rc -O coff -o rsrc_windows_386.syso
GOOS=windows GOARCH=amd64 "$GO20" build -trimpath -ldflags "-H windowsgui" -o "$O/win/BioTabula-64.exe" .
GOOS=windows GOARCH=386 "$GO20" build -trimpath -ldflags "-H windowsgui" -o "$O/win/BioTabula-32.exe" .
for a in amd64 arm64 386 arm; do GOOS=linux GOARCH=$a GOARM=6 go build -trimpath -ldflags "$L" -o "$O/linux/biotabula-$a" .; done
T=$(mktemp -d); for a in amd64 arm64; do GOOS=darwin GOARCH=$a go build -trimpath -ldflags "$L" -o "$T/$a" .; done; cd "$R"
# Mac
cp -r instalador/mac/BioTabula.app out/mac/; A=out/mac/BioTabula.app; mkdir -p $A/Contents/MacOS
pon instalador/mac/BioTabula.app/Contents/Info.plist > $A/Contents/Info.plist; pon instalador/mac/LEEME.txt > out/mac/LEEME.txt
"$RCS" macho-universal-create -o $A/Contents/MacOS/BioTabula "$T/amd64" "$T/arm64"; chmod 755 $A/Contents/MacOS/BioTabula; "$RCS" sign $A
# Windows
pon instalador/windows-LEEME.txt | sed 's/$/\r/' > out/win/LEEME.txt; instalador/msi.sh $VER.0 out/BioTabula-Instalador-Windows.msi 2>/dev/null
# Linux
D=out/linux; cp instalador/linux/{biotabula,instalar.sh,biotabula.desktop,biotabula.xml} $D/; pon instalador/linux/LEEME.txt > $D/LEEME.txt; cp marca/i256.png $D/biotabula.png
for d in win mac linux; do cp out/Ayuda\ de\ BioTabula.{html,pdf} LICENSE out/$d/; done
B=$T/deb; mkdir -p $B/DEBIAN $B/usr/bin $B/usr/lib/biotabula $B/usr/share/applications $B/usr/share/mime/packages $B/usr/share/icons/hicolor/256x256/apps $B/usr/share/doc/biotabula
cp $D/biotabula-* $B/usr/lib/biotabula/; cp $D/biotabula $B/usr/bin/; cp $D/biotabula.desktop $B/usr/share/applications/; cp $D/biotabula.xml $B/usr/share/mime/packages/; cp $D/biotabula.png $B/usr/share/icons/hicolor/256x256/apps/; cp $D/Ayuda* $B/usr/share/doc/biotabula/; cp LICENSE $B/usr/share/doc/biotabula/copyright
chmod 755 $B/usr/bin/* $B/usr/lib/biotabula/*
printf 'Package: biotabula\nVersion: %s\nArchitecture: all\nMaintainer: José Aurelio Pina Romero <ja.pinaromero@edu.gva.es>\nDepends: xdg-utils\nRecommends: chromium | google-chrome-stable | firefox\nSection: education\nPriority: optional\nHomepage: https://www.pinae.es\nDescription: Análisis estadístico para ciencias de la salud\n Programa en español para la docencia de bioestadística, con bases de datos\n reales, ayuda y ejemplos. Funciona sin conexión.\n' $VER > $B/DEBIAN/control
dpkg-deb --root-owner-group --build $B out/BioTabula-Linux.deb >/dev/null
# paquetes
(cd out/win && zip -qr9 ../BioTabula-Windows-portatil.zip .); (cd out/mac && zip -qry9 ../BioTabula-Mac.zip .)
rm -rf out/biotabula-linux; cp -r out/linux "$T/BioTabula"; tar -C "$T" --owner=0 --group=0 -czf out/BioTabula-Linux.tar.gz BioTabula
(cd out/bases && zip -qr9 ../BioTabula-Bases-de-datos.zip .); (cd out/logo && zip -qr9 ../BioTabula-Logo.zip .)
rm -rf "$T"; ls -la out
