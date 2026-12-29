<p align="center"><img src="marca/logo/BioTabula portada.png" alt="BioTabula, estadística para ciencias de la salud" width="720"></p>

# BioTabula

Programa de análisis estadístico en español para enseñar bioestadística. Funciona sin conexión y los datos no salen del ordenador.

- 169 técnicas: descriptivos, comparación de medias, modelos lineales y mixtos, regresión logística y de Cox, pruebas no paramétricas, estadística bayesiana, series temporales, supervivencia, muestras complejas, imputación múltiple, metanálisis, tamaño muestral y otras.
- Histogramas con los intervalos que se indiquen: amplitud e inicio, número, límites escritos o reglas de Sturges, Scott y Freedman-Diaconis.
- Generador de gráficos y mapas por países, comunidades, provincias, municipios y las 36 669 secciones censales de España, incluidas en el programa.
- 49 bases de datos reales de salud, muchas de ellas microdatos con miles de casos, con su cita y su licencia. Se pueden abrir enteras o como muestra aleatoria.
- Guarda los datos y los resultados juntos en un archivo propio, .btab, cuyo formato se describe en [FORMATO.md](FORMATO.md).
- Lee y escribe .sav, Excel y CSV. También abre los archivos .xpt de SAS.
- Abre datos desde una dirección de internet.
- Genera, abre y repite la sintaxis de los análisis.
- Editor de gráficos y tablas, y resultados en HTML, Word o PDF.
- Ayuda en forma de libro de 766 páginas: teoría con definiciones, teoremas y demostraciones, un ejemplo resuelto para cada técnica, capturas de pantalla e índices con enlaces.

![Prueba T en el visor de resultados](imagenes/resultados.png)

![Un tema de teoría en la ayuda](imagenes/ayuda.png)

## Instalar

Los paquetes se descargan del apartado **Releases** de este repositorio.

| Sistema | Archivo |
|---|---|
| Windows 7 o posterior, 32 y 64 bits | `BioTabula-Instalador-Windows.zip`, con el instalador .msi dentro |
| Windows sin instalar | `BioTabula-Windows-portatil.zip` |
| Mac, macOS 13 o posterior | `BioTabula-Mac.zip` |
| Ubuntu, Debian y Mint | `BioTabula-Linux.deb` |
| Otras distribuciones de Linux | `BioTabula-Linux.tar.gz` |
| Cualquier ordenador con navegador | `BioTabula.html` |

Los programas no llevan firma de pago, así que Windows y macOS mostrarán un aviso la primera vez.

## Construir

Para obtener sólo la página basta Node:

```sh
node build.js        # genera dist/BioTabula.html
```

`construir.sh` genera además los ejecutables y los instaladores. Necesita Go, mingw-w64, wixl y msitools, rcodesign, dpkg-deb, zip, Python con Playwright, pypdf y fonttools, y Chrome. Para que funcione en Windows 7 y 8, `GO20` debe apuntar a Go 1.20:

```sh
GO20=/ruta/go1.20/bin/go ./construir.sh
```

## Qué hay en cada carpeta

| Carpeta | Contenido |
|---|---|
| `src` | El programa: cálculos (`stats*.js`), técnicas (`procs*.js`), gráficos, ayuda e interfaz |
| `datos` | Los datos ya preparados (`datos.json`) y los guiones de R y Python que los generan |
| `app` | El lanzador en Go, que abre la página en una ventana propia |
| `instalador` | Los instaladores de Windows y Linux y el esqueleto de la aplicación de Mac |
| `marca` | El logo, la letra y el guion que los dibuja |
| `test` | Pruebas de los cálculos y de la interfaz |

Los originales de las bases no se incluyen: `DATOS.md` indica de dónde sale cada una. Para volver a generar `datos.json` hay que descargarlos en `datos/raw` y `datos/raw_es`.

## Probar

Desde la carpeta principal, después de `node build.js`:

```sh
node test/help.js      # ejecuta los ejemplos de las 169 técnicas
node test/teoria.js    # comprueba las fórmulas y los enunciados de la teoría
python3 capturas.py    # rehace las capturas de la ayuda (después, node build.js); con argumentos, sólo esas
python3 test/ui.py     # maneja la interfaz con Chrome
python3 test/editor.py # editor de resultados, copiar y pegar
python3 test/sintaxis.py # guarda la sintaxis de cada ejemplo y la repite
python3 test/internet.py out/linux/biotabula-amd64 # descarga de datos
python3 test/menus.py        # Transformar, Ver y Utilidades
python3 test/generador.py    # generador de gráficos
python3 test/analizar.py     # informes, tablas y respuesta múltiple frente a pandas
python3 test/ref4.py         # cálculos bayesianos y mixtos frente a scipy, pingouin y statsmodels
python3 test/ref5.py         # regresiones, loglineales, clasificación y escalas frente a scikit-learn, scipy y statsmodels
python3 test/mapas.py        # mapas y lectura de cartografía (necesita pyshp)
```

Los cálculos se han contrastado con R. Aun así, el programa está pensado para la enseñanza: para una publicación o una decisión clínica, compruebe los resultados con otro programa.

## Licencia

- El **código** se publica con la licencia [GPL 3 o posterior](LICENSE).
- Los **datos** conservan la licencia de su origen, que figura en [DATOS.md](DATOS.md).
- La **cartografía** de España es del Instituto Geográfico Nacional (CC BY 4.0), a través de [es-atlas](https://github.com/martgnz/es-atlas) (MIT); la de los países, de Natural Earth (dominio público), a través de [world-atlas](https://github.com/topojson/world-atlas) (ISC). La de las secciones censales es del Instituto Nacional de Estadística (www.ine.es), con los contornos simplificados; `carto/secciones.sh` vuelve a generar `src/carto-secc.js`. Los nombres de los países proceden de i18n-iso-countries (MIT). Las licencias están en `carto`, y `node carto/prepara.js` vuelve a generar `src/carto-datos.js`.
- Las letras Atkinson Hyperlegible Next, del Braille Institute, [Source Serif 4](marca/LICENSE-SourceSerif.txt), de Adobe, y [STIX Two Math](marca/LICENSE-STIX.txt), usan la licencia [SIL Open Font](marca/LICENSE-Atkinson.txt).

Autor: José Aurelio Pina Romero, <ja.pinaromero@edu.gva.es>, [www.pinae.es](https://www.pinae.es).
