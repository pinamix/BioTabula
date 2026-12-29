#!/bin/bash
# Genera src/datos.js a partir de los datos originales
cd "$(dirname "$0")" && LC_ALL=C.UTF-8 Rscript datos.R >/dev/null 2>&1 && node -e 'const fs=require("fs");const d=JSON.parse(fs.readFileSync("datos.json","utf8"));fs.writeFileSync("../src/datos.js","// Generado por datos/datos.R a partir de los datos originales\nconst DATOS="+JSON.stringify(d)+";\nif(typeof module!==\x27undefined\x27)module.exports=DATOS;\n");console.log("bases",Object.keys(d).length,/<c3>|\ufffd/.test(JSON.stringify(d))?"MAL CODIFICADO":"codificación correcta")'
