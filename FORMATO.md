# El archivo de BioTabula (.btab)

Un archivo `.btab` es un ZIP corriente (se abre con cualquier descompresor) que contiene documentos JSON en UTF-8. Tipo MIME: `application/x-biotabula`. Versión actual del formato: 1.

| Archivo | Contenido |
|---|---|
| `mimetype` | El texto `application/x-biotabula`, sin comprimir |
| `biotabula.json` | `programa` ("BioTabula"), `formato` (1), `version` del programa y fecha en que se guardó (`guardado`) |
| `datos.json` | Los datos y las propiedades de las variables |
| `resultados.json` | Lista con los resultados del visor |
| `ajustes.json` | `etiquetas` (si se veían las etiquetas de valor) y `vista` (`data`, `vars` u `out`) |

## datos.json

- `nombre`, `casos` (número de filas).
- `variables`: por cada una, `name`, `label`, `str` (verdadero si es de texto), `fmt`, `width`, `dec` (formato, anchura y decimales, con los códigos de los archivos .sav), `labels` (pares `[valor, etiqueta]`), `miss` (valores perdidos: `d` valores sueltos, `lo` y `hi` intervalo), `measure` (`scale`, `ordinal` o `nominal`), `cols`, `align` y `role`.
- `columnas`: una lista de valores por variable, en el mismo orden. `null` es un valor perdido por el sistema. Las fechas son segundos desde el 14 de octubre de 1582.
- `ponderar`, `filtro` (nombre de la variable o `null`), `segmentar` (nombres), `comentarios`, `conjuntos` (conjuntos de variables), `respuestas_multiples` y `en_uso`.

## resultados.json

Cada resultado lleva `titulo`, `tecnica`, `sintaxis`, `orden` (lo que se eligió en el cuadro de diálogo) y `elementos`. Un elemento es:

- `text` o `sub`: `{type, text}`.
- `table`: `{type, title, head, body, notes, st}`. `head` y `body` son filas de casillas `{t, num, cs, rs, b, al, bg, fg}`: texto, si es numérica, columnas y filas que ocupa, negrita, alineación y colores.
- `chart`: `{type, svg, alt}`, con el gráfico en SVG.

Al abrir un archivo, BioTabula descarta de los gráficos y las tablas todo lo que no sea dibujo o texto (programas, enlaces e imágenes externas). Un programa que lea el formato debe comprobar `formato` y rechazar los números mayores que los que conoce.

## Leerlo desde Python

```python
import json, zipfile, pandas as pd
d = json.loads(zipfile.ZipFile('estudio.btab').read('datos.json'))
tabla = pd.DataFrame(dict(zip([v['name'] for v in d['variables']], d['columnas'])))
```
