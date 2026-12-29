#!/bin/sh
# Instala BioTabula para el usuario actual, sin permisos de administrador.
# Para quitarlo: ./instalar.sh --quitar
set -e
o=$(dirname "$(readlink -f "$0")")
b="$HOME/.local"; D="$b/share/biotabula"; A="$b/share/applications/biotabula.desktop"; I="$b/share/icons/hicolor/256x256/apps/biotabula.png"
if [ "$1" = "--quitar" ]; then rm -rf "$D" "$A" "$I" "$b/bin/biotabula"; echo "BioTabula se ha quitado."; exit 0; fi
mkdir -p "$D" "$b/bin" "$(dirname "$A")" "$(dirname "$I")"
cp "$o"/biotabula "$o"/biotabula-* "$o"/*.html "$o"/*.pdf "$o"/LICENSE "$D/"
chmod 755 "$D"/biotabula "$D"/biotabula-*
cp "$o/biotabula.png" "$I"
ln -sf "$D/biotabula" "$b/bin/biotabula"
sed "s|^Exec=.*|Exec=\"$D/biotabula\"|" "$o/biotabula.desktop" > "$A"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$b/share/applications" 2>/dev/null || true
echo "BioTabula está instalado. Búsquelo en el menú de aplicaciones."
