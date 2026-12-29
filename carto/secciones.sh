#!/bin/bash
# Genera src/carto-secc.js con las secciones censales del INE. Uso: secciones.sh <carpeta con SECC_CE_AAAA0101.*> <año>
# Cartografía: https://www.ine.es/prodyser/cartografia/seccionado_AAAA.zip . Necesita mapshaper (npm) en MS y node
set -e
T=$(mktemp -d); A=$(cd "$(dirname "$0")" && pwd); S=$1/SECC_CE_$20101
M="node --max-old-space-size=9000 ${MS:-node_modules/mapshaper/bin/mapshaper}"
$M $S.shp encoding=utf8 -filter-fields CUSEC -simplify interval=25 keep-shapes -proj wgs84 -clean -o $T/t.json format=topojson quantization=1000000 id-field=CUSEC drop-table
$M $S.dbf encoding=utf8 -filter-fields CUMUN,NMUN -uniq CUMUN -o $T/m.json format=json
node "$A/secciones.js" $T/t.json $T/m.json $2
rm -r $T
