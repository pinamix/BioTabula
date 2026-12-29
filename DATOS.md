# Datos: procedencia y licencias

Las bases de datos no se publican con la licencia del programa. Cada una conserva la de su origen. Si las reutiliza, cite el estudio original y respete su licencia. Los cambios hechos están en `datos/datos.R`, `datos/datos_es.R` y los programas `datos/anade_*.py`.

## Encuestas de salud

### Encuesta de Salud de España 2025: adultos

- **Cita:** Instituto Nacional de Estadística y Ministerio de Sanidad. Encuesta de Salud de España 2025, microdatos de adultos. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736177114&menu=resultados&idp=1254735573175>
- **Origen y licencia:** Elaboración propia con los microdatos del INE, que permite reutilizarlos si se cita la fuente. El grado de exactitud de los resultados obtenidos con ellos es responsabilidad de quien los calcula.
- **Cambios y avisos:** Se han elegido 49 de las 446 variables y se han agrupado algunas categorías. «No contesta» figura como valor perdido. Una enfermedad se cuenta si la persona la ha tenido en los últimos 12 meses y la ha diagnosticado un médico (el infarto, alguna vez). Con el factor de elevación se reproducen los porcentajes por comunidad, sexo y edad que publica el INE, con diferencias menores de 0,4 puntos. El fichero público no incluye los estratos ni las secciones: los errores estándar que se calculen son aproximados. Se abre sin ponderar.

### Encuestas de Salud de España 2023 y 2025: adultos

- **Cita:** Instituto Nacional de Estadística y Ministerio de Sanidad. Encuesta de Salud de España 2023 y 2025, microdatos de adultos. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736177114&menu=resultados&idp=1254735573175>
- **Origen y licencia:** Elaboración propia con los microdatos del INE, que permite reutilizarlos si se cita la fuente. El grado de exactitud de los resultados obtenidos con ellos es responsabilidad de quien los calcula.
- **Cambios y avisos:** Las personas entrevistadas en cada año son distintas: son dos muestras independientes, no un seguimiento. Las variables se han codificado igual que en la base de 2025. Cada año tiene su propio factor de elevación.

### Encuesta de Salud de España 2025: menores de 15 años

- **Cita:** Instituto Nacional de Estadística y Ministerio de Sanidad. Encuesta de Salud de España 2025, microdatos de menores. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736177114&menu=resultados&idp=1254735573175>
- **Origen y licencia:** Elaboración propia con los microdatos del INE, que permite reutilizarlos si se cita la fuente. El grado de exactitud de los resultados obtenidos con ellos es responsabilidad de quien los calcula.
- **Cambios y avisos:** Se han elegido 31 variables. La talla y el peso son los que declaran los padres. El índice de masa corporal se ha calculado desde los 2 años y, para valorarlo, hay que compararlo con los de su edad y sexo. «Menos de una hora» de pantalla se ha contado como 0,5 horas. Los meses de lactancia de quienes aún la toman están incompletos.

### Personas con discapacidad (encuesta EDAD 2020)

- **Cita:** Instituto Nacional de Estadística. Encuesta de Discapacidad, Autonomía personal y situaciones de Dependencia (EDAD) 2020, microdatos de hogares. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176782&menu=resultados&idp=1254735573175>
- **Origen y licencia:** Elaboración propia con los microdatos del INE, que permite reutilizarlos si se cita la fuente. El grado de exactitud de los resultados obtenidos con ellos es responsabilidad de quien los calcula.
- **Cambios y avisos:** Se han elegido 32 variables, algunas unidas desde el fichero del hogar. Cada grupo de discapacidad vale «Sí» si la persona tiene dificultad importante en alguna de sus actividades. Las personas que viven en residencias no entran en este fichero.

### Salud de adultos (NHANES, EE. UU.)

- **Cita:** Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey (NHANES), 2009-2012.
- **Fuente:** <https://wwwn.cdc.gov/nchs/nhanes/>
- **Origen y licencia:** Datos públicos del CDC, sin restricción de derechos de autor en Estados Unidos. Copia del paquete NHANES de R (Pruim), con licencia GPL (2 o posterior).
- **Cambios y avisos:** Son todos los adultos de la versión docente del paquete NHANES, sin repetir, con dato de IMC y de presión. Sirve para aprender, no para estimar cifras oficiales de Estados Unidos. Las categorías se han traducido.

### Encuesta con muestra compleja (NHANES 2011-2012)

- **Cita:** Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey (NHANES), 2011-2012.
- **Fuente:** <https://wwwn.cdc.gov/nchs/nhanes/>
- **Origen y licencia:** Datos públicos del CDC, sin restricción de derechos de autor en Estados Unidos. Copia del paquete NHANES de R (Pruim), con licencia GPL (2 o posterior).
- **Cambios y avisos:** Se han conservado 13 variables de estudio y se han añadido el grupo de edad y la obesidad. El identificador de la unidad primaria se repite en cada estrato.

## Registros y hospitales

### Partos en España en 2023

- **Cita:** Instituto Nacional de Estadística. Estadística de partos 2023, microdatos. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736177007&menu=resultados&idp=1254735573002>
- **Origen y licencia:** Elaboración propia con los microdatos del INE, que permite reutilizarlos si se cita la fuente. El grado de exactitud de los resultados obtenidos con ellos es responsabilidad de quien los calcula.
- **Cambios y avisos:** Muestra aleatoria simple, sin repetición. Procede del boletín de parto que rellenan las familias y el centro. Las semanas faltan en el 7 % de los partos y el peso, en el 4 %.

### Pruebas de COVID-19 en un hospital infantil (2020)

- **Cita:** Obstfeld AE. Pruebas de COVID-19 del Children’s Hospital of Philadelphia, 2020. En: Higgins P. medicaldata [paquete de R].
- **Fuente:** <https://higgi13425.github.io/medicaldata/>
- **Origen y licencia:** Copia del paquete medicaldata de R (Peter Higgins), con licencia MIT.
- **Cambios y avisos:** Una fila por prueba; algunas personas tienen varias. El hospital alteró las fechas y las edades para que no se pueda identificar a nadie. Se han quitado los nombres ficticios y los 301 resultados no válidos, y se han dejado en blanco los tiempos negativos o de más de 96 horas.

### COVID-19 en hospitales de Barcelona (DIVINE)

- **Cita:** Pallarès N, Carmezim J, Rodríguez-Molinero A, et al. A multicenter COVID-19 database from four waves in the south metropolitan area of Barcelona, Catalonia. Sci Data 2026;13:1228.
- **Fuente:** <https://doi.org/10.1038/s41597-026-07479-7>
- **Origen y licencia:** Copia del paquete DIVINE de R, con licencia GPL (3 o posterior).
- **Cambios y avisos:** Se han unido 8 de las 14 tablas y conservado 26 variables. Los valores de IMC mayores de 70 se han dejado en blanco por poco verosímiles. El identificador no corresponde a los datos reales de los pacientes.

## España: estudios

### Riesgo cardiovascular en Girona (REGICOR)

- **Cita:** Estudio REGICOR (Registre Gironí del Cor). Grau M, Subirana I, Elosua R, et al. Trends in cardiovascular risk factor prevalence (1995-2000-2005) in northeastern Spain. Eur J Cardiovasc Prev Rehabil 2007;14:653-659.
- **Fuente:** <https://cran.r-project.org/package=compareGroups>
- **Origen y licencia:** Copia del paquete compareGroups de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Es una submuestra al azar de cerca del 30 % de los participantes, publicada por los autores. Se han quitado cuatro variables de seguimiento (muerte y episodios cardiovasculares) porque los autores avisan de que son simuladas.

### Glucemia en la población de A Estrada (AEGIS)

- **Cita:** Gude F, Díaz-Vidal P, Rúa-Pérez C, et al. Glycemic variability and its association with demographics and lifestyles in a general adult population. J Diabetes Sci Technol 2017;11:780-790.
- **Fuente:** <https://cran.r-project.org/package=refreg>
- **Origen y licencia:** Copia del paquete refreg de R, con licencia GPL (2).
- **Cambios y avisos:** Se ha añadido el grupo de edad.

## Cardiología

### Insuficiencia cardiaca (Pakistán, 2015)

- **Cita:** Ahmad T, Munir A, Bhatti SH, Aftab M, Raza MA. Survival analysis of heart failure patients: a case study. PLoS ONE 2017;12(7):e0181001. Versión revisada: Chicco D, Jurman G. BMC Med Inform Decis Mak 2020;20:16.
- **Fuente:** <https://doi.org/10.1371/journal.pone.0181001>
- **Origen y licencia:** Datos publicados con licencia CC BY 4.0. Copia del repositorio de los autores de 2020.
- **Cambios y avisos:** Las plaquetas se han pasado a miles por microlitro.

### Enfermedad coronaria en varones (WCGS)

- **Cita:** Rosenman RH, Brand RJ, Jenkins CD, et al. Coronary heart disease in the Western Collaborative Group Study: final follow-up experience of 8½ years. JAMA 1975;233:872-877.
- **Fuente:** <https://cran.r-project.org/package=epitools>
- **Origen y licencia:** Copia del paquete epitools de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** La talla y el peso se han pasado de pulgadas y libras a centímetros y kilos.

## Concordancia

### Flujo espiratorio máximo: dos medidores

- **Cita:** Bland JM, Altman DG. Statistical methods for assessing agreement between two methods of clinical measurement. Lancet 1986;327:307-310.
- **Fuente:** <https://cran.r-project.org/package=blandr>
- **Origen y licencia:** Copia del paquete blandr de R, con licencia GPL (3).
- **Cambios y avisos:** Sin cambios.

### Diagnóstico de esclerosis múltiple

- **Cita:** Westlund KB, Kurland LT. Studies on multiple sclerosis in Winnipeg, Manitoba, and New Orleans, Louisiana. Am J Hyg 1953;57:380-396.
- **Fuente:** <https://cran.r-project.org/package=vcd>
- **Origen y licencia:** Copia del paquete vcd de R, con licencia GPL (2).
- **Cambios y avisos:** La tabla publicada se ha pasado a una fila por paciente.

### Diagnósticos psiquiátricos de seis evaluadores

- **Cita:** Fleiss JL. Measuring nominal scale agreement among many raters. Psychol Bull 1971;76:378-382.
- **Fuente:** <https://cran.r-project.org/package=irr>
- **Origen y licencia:** Copia del paquete irr de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Se han traducido las categorías. Los evaluadores no fueron los mismos seis en todos los pacientes.

## Ensayos clínicos

### Tratamiento periodontal en el embarazo (ensayo OPT)

- **Cita:** Michalowicz BS, Hodges JS, DiAngelis AJ, et al. Treatment of periodontal disease and the risk of preterm birth. N Engl J Med 2006;355:1885-1894.
- **Fuente:** <https://doi.org/10.1056/NEJMoa062249>
- **Origen y licencia:** Copia del paquete medicaldata de R (Peter Higgins), con licencia MIT.
- **Cambios y avisos:** Se han conservado 19 de las 171 variables.

### Estreptomicina en la tuberculosis (1948)

- **Cita:** Streptomycin in Tuberculosis Trials Committee. Streptomycin treatment of pulmonary tuberculosis. BMJ 1948;2:769-782.
- **Fuente:** <https://pmc.ncbi.nlm.nih.gov/articles/PMC2091872/>
- **Origen y licencia:** Copia del paquete medicaldata de R (Peter Higgins), con licencia MIT.
- **Cambios y avisos:** Datos reconstruidos a partir de las tablas del artículo.

### Sulindaco en la poliposis familiar

- **Cita:** Giardiello FM, Hamilton SR, Krush AJ, et al. Treatment of colonic and rectal adenomas with sulindac in familial adenomatous polyposis. N Engl J Med 1993;328:1313-1316.
- **Fuente:** <https://higgi13425.github.io/medicaldata/>
- **Origen y licencia:** Copia del paquete medicaldata de R (Peter Higgins), con licencia MIT.
- **Cambios y avisos:** Muestra pequeña y muy asimétrica: adecuada para pruebas no paramétricas.

### Indometacina y pancreatitis tras CPRE

- **Cita:** Elmunzer BJ, Scheiman JM, Lehman GA, et al. A randomized trial of rectal indomethacin to prevent post-ERCP pancreatitis. N Engl J Med 2012;366:1414-1422.
- **Fuente:** <https://doi.org/10.1056/NEJMoa1111103>
- **Origen y licencia:** Copia del paquete medicaldata de R (Peter Higgins), con licencia MIT.
- **Cambios y avisos:** Se han conservado 9 de las 33 variables.

## Epidemiología y salud pública

### Cadenas ligeras y mortalidad (condado de Olmsted)

- **Cita:** Dispenzieri A, Katzmann JA, Kyle RA, et al. Use of nonclonal serum immunoglobulin free light chains to predict overall survival in the general population. Mayo Clin Proc 2012;87:517-523.
- **Fuente:** <https://cran.r-project.org/package=survival>
- **Origen y licencia:** Copia del paquete survival de R, con licencia LGPL (2 o posterior).
- **Cambios y avisos:** Es una muestra aleatoria estratificada, hecha por los autores, de la mitad de los participantes. Las causas de muerte se han agrupado en seis.

### Hígado graso no alcohólico (condado de Olmsted)

- **Cita:** Allen AM, Therneau TM, Larson JJ, et al. Nonalcoholic fatty liver disease incidence and impact on metabolic burden and death: a 20 year-community study. Hepatology 2018;67:1726-1736.
- **Fuente:** <https://cran.r-project.org/package=survival>
- **Origen y licencia:** Copia del paquete survival de R, con licencia LGPL (2 o posterior).
- **Cambios y avisos:** Falta el peso en el 27 % de las personas. Hasta cuatro controles por caso; el conjunto identifica a cada caso con los suyos.

### Donantes de sangre (Taiwán)

- **Cita:** Yeh IC, Yang KJ, Ting TM. Knowledge discovery on RFM model using Bernoulli sequence. Expert Syst Appl 2009;36:5866-5871.
- **Fuente:** <https://doi.org/10.24432/C5GS39>
- **Origen y licencia:** Datos del repositorio UCI Machine Learning, con licencia CC BY 4.0.
- **Cambios y avisos:** Cada donación es de 250 ml, así que el volumen es proporcional al número de donaciones.

### Incentivos para recoger la prueba del VIH (Malaui)

- **Cita:** Thornton RL. The demand for, and impact of, learning HIV status. Am Econ Rev 2008;98:1829-1863.
- **Fuente:** <https://doi.org/10.1257/aer.98.5.1829>
- **Origen y licencia:** Copia del paquete causaldata de Python (Nick Huntington-Klein), con licencia MIT.
- **Cambios y avisos:** Se incluyen las personas con vale asignado y resultado conocido de la recogida. El importe se ha pasado de dólares a kwachas y se ha agrupado en cuatro niveles. Los resultados indeterminados del VIH figuran como perdidos.

## Laboratorio

### Glucosa en sangre después de beber alcohol

- **Cita:** Hand D, Crowder M. Practical longitudinal data analysis. Londres: Chapman and Hall; 1996.
- **Fuente:** <https://cran.r-project.org/package=nlme>
- **Origen y licencia:** Copia del paquete nlme de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Una fila por medida. El minuto -10 es anterior a la bebida. La fuente indica mg/dl, pero por sus valores las cifras están en mmol/l.

## Oncología

### Cáncer de mama (Róterdam)

- **Cita:** Royston P, Altman DG. External validation of a Cox prognostic model: principles and methods. BMC Med Res Methodol 2013;13:33.
- **Fuente:** <https://cran.r-project.org/package=survival>
- **Origen y licencia:** Copia del paquete survival de R, con licencia LGPL (2 o posterior).
- **Cambios y avisos:** Los tiempos se han pasado de días a meses. La recaída incluye la muerte sin recaída. El tratamiento no se asignó al azar.

### Cáncer de pulmón avanzado (NCCTG)

- **Cita:** Loprinzi CL, Laurie JA, Wieand HS, et al. Prospective evaluation of prognostic variables from patient-completed questionnaires. J Clin Oncol 1994;12:601-607.
- **Fuente:** <https://cran.r-project.org/package=survival>
- **Origen y licencia:** Copia del paquete survival de R, con licencia LGPL (2 o posterior).
- **Cambios y avisos:** La pérdida de peso se ha pasado de libras a kilos.

### Gammapatía monoclonal (Clínica Mayo)

- **Cita:** Kyle RA, Therneau TM, Rajkumar SV, et al. A long-term study of prognosis in monoclonal gammopathy of undetermined significance. N Engl J Med 2002;346:564-569.
- **Fuente:** <https://cran.r-project.org/package=survival>
- **Origen y licencia:** Copia del paquete survival de R, con licencia LGPL (2 o posterior).
- **Cambios y avisos:** Los meses y el suceso se han calculado a partir de las cuatro variables de seguimiento originales. Es una versión ampliada y anonimizada del estudio.

## Pruebas diagnósticas

### Hemorragia subaracnoidea por aneurisma

- **Cita:** Turck N, Vutskits L, Sanchez-Pena P, et al. A multiparameter panel method for outcome prediction following aneurysmal subarachnoid hemorrhage. Intensive Care Med 2010;36:107-115.
- **Fuente:** <https://doi.org/10.1007/s00134-009-1641-y>
- **Origen y licencia:** Copia del paquete pROC de R, con licencia GPL (3 o posterior).
- **Cambios y avisos:** Se han traducido las categorías.

## Psicología

### Cuestionario de personalidad (SAPA)

- **Cita:** Revelle W, Wilt J, Rosenthal A. Individual differences in cognition: new methods for examining the personality-cognition link. En: Handbook of Individual Differences in Cognition. Springer; 2010. Proyecto SAPA.
- **Fuente:** <https://cran.r-project.org/package=psych>
- **Origen y licencia:** Copia del paquete psych de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Las frases son una traducción nuestra del inglés, no una versión validada en español.

## Salud materna e infantil

### Bajo peso al nacer (Springfield, 1986)

- **Cita:** Hosmer DW, Lemeshow S. Applied Logistic Regression. Nueva York: Wiley; 1989.
- **Fuente:** <https://cran.r-project.org/package=MASS>
- **Origen y licencia:** Copia del paquete MASS de R, con licencia GPL (2 o 3).
- **Cambios y avisos:** El peso de la madre se ha pasado de libras a kilos. No se incluye la variable de raza.

### Sibilancias en niños (Ohio)

- **Cita:** Fitzmaurice GM, Laird NM. A likelihood-based method for analysing longitudinal binary responses. Biometrika 1993;80:141-151.
- **Fuente:** <https://cran.r-project.org/package=geepack>
- **Origen y licencia:** Copia del paquete geepack de R, con licencia GPL (3 o posterior).
- **Cambios y avisos:** Una fila por niño y año (2148 filas).

### Crecimiento dental (una fila por medida)

- **Cita:** Potthoff RF, Roy SN. A generalized multivariate analysis of variance model useful especially for growth curve problems. Biometrika 1964;51:313-326.
- **Fuente:** <https://cran.r-project.org/package=nlme>
- **Origen y licencia:** Copia del paquete nlme de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Una fila por medida.

### Crecimiento dental (una fila por niño)

- **Cita:** Potthoff RF, Roy SN. A generalized multivariate analysis of variance model useful especially for growth curve problems. Biometrika 1964;51:313-326.
- **Fuente:** <https://cran.r-project.org/package=nlme>
- **Origen y licencia:** Copia del paquete nlme de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Una fila por niño.

## Tablas agregadas (una fila por territorio, mes o grupo)

### Indicadores de salud por comunidades, 2025

- **Cita:** Instituto Nacional de Estadística y Ministerio de Sanidad. Encuesta de Salud de España 2025. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/jaxi/Tabla.htm?tpx=80684&L=0>
- **Origen y licencia:** Elaboración propia con datos extraídos del sitio web del INE, que permite reutilizarlos si se cita la fuente (licencia Creative Commons de atribución).
- **Cambios y avisos:** Son porcentajes de cada comunidad, no respuestas de personas. Población de 15 años o más, salvo la salud percibida (todas las edades) y el peso (18 años o más). Los de peso y tabaco se han calculado sin los «no consta». Ceuta, Melilla y las comunidades pequeñas tienen errores de muestreo grandes.

### Mortalidad por comunidades autónomas (INE, 2024)

- **Cita:** Instituto Nacional de Estadística. Estadística de defunciones según la causa de muerte. Año 2024. Tasas estandarizadas de mortalidad por causa de muerte. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/jaxi/Tabla.htm?tpx=76993&L=0>
- **Origen y licencia:** Elaboración propia con datos extraídos del sitio web del INE, que permite reutilizarlos si se cita la fuente (licencia Creative Commons de atribución).
- **Cambios y avisos:** Tabla consultada el 28 de diciembre de 2026. Una fila por comunidad y sexo, con siete grupos de causas. Ceuta y Melilla tienen pocos habitantes y sus tasas varían mucho.

### COVID-19 por provincias españolas

- **Cita:** Instituto de Salud Carlos III, Red Nacional de Vigilancia Epidemiológica. Recopilado en: Montera34. Escovid19data. Zenodo.
- **Fuente:** <https://doi.org/10.5281/zenodo.4536588>
- **Origen y licencia:** Datos del ISCIII recogidos por el proyecto Escovid19data, con licencia CC BY 4.0.
- **Cambios y avisos:** Cifras acumuladas en dos fechas: el final de la primera ola y el 27 de marzo de 2022, cuando cambió la vigilancia. Las tasas se han calculado con la población incluida en los datos y no están ajustadas por edad.

### Secciones censales de España (Censo 2021)

- **Cita:** Instituto Nacional de Estadística. Censo de Población y Viviendas 2021, indicadores por sección censal. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/censos2021/C2021_Indicadores.csv>
- **Origen y licencia:** Elaboración propia con datos extraídos del sitio web del INE, que permite reutilizarlos si se cita la fuente.
- **Cambios y avisos:** Se han elegido 11 indicadores y se han pasado a porcentajes con un decimal. El porcentaje de hogares de una sola persona se ha calculado a partir de los hogares por tamaño. En 1363 secciones con pocos habitantes el INE sólo publica el número de personas. Los datos describen secciones, no personas. El código de la sección se guarda como número, sin el cero inicial.

### Municipios de la Comunitat Valenciana (padrón 2025)

- **Cita:** Instituto Nacional de Estadística. Cifras oficiales de población de los municipios españoles, 2025. Fuente: INE, www.ine.es.
- **Fuente:** <https://www.ine.es/dyngs/INEbase/categoria.htm?c=Estadistica_P&cid=1254734710990>
- **Origen y licencia:** Datos del INE. Copia del paquete mapSpain de R, con licencia GPL (3).
- **Cambios y avisos:** Se han añadido el porcentaje de mujeres y el grupo de tamaño.

### Salud en 32 países europeos (Eurostat)

- **Cita:** Eurostat. Tablas demo_mlexpec, hlth_cd_asdr2, hlth_ehis_bm1e, hlth_ehis_sk1e, demo_minfind y tec00114.
- **Fuente:** <https://ec.europa.eu/eurostat/web/health/database>
- **Origen y licencia:** © Unión Europea. Eurostat permite reutilizar los datos si se cita la fuente (licencia CC BY 4.0).
- **Cambios y avisos:** Datos consultados el 28 de diciembre de 2026. Los años difieren según el indicador, como indica cada etiqueta, y algunos valores son provisionales. Las casillas vacías son datos no publicados. Las tasas de Turquía siguen otra definición.

### Tuberculosis en el mundo (OMS, 2012)

- **Cita:** World Health Organization. Global Tuberculosis Programme. Datos de notificación de casos.
- **Fuente:** <https://www.who.int/teams/global-tuberculosis-programme/data>
- **Origen y licencia:** Datos de la OMS. Copia del paquete tidyr de R, con licencia MIT.
- **Cambios y avisos:** Sólo los países con todos los grupos de edad y sexo notificados. Los nombres están en inglés. Los casos notificados no son todos los que existen.

### Cáncer de esófago: casos y controles (Francia)

- **Cita:** Breslow NE, Day NE. Statistical Methods in Cancer Research. Vol. 1: The Analysis of Case-Control Studies. Lyon: IARC; 1980.
- **Fuente:** <https://www.r-project.org/>
- **Origen y licencia:** Copia del paquete datasets de R, con licencia GPL (2 o 3).
- **Cambios y avisos:** Datos agrupados: se abre ya ponderada por el número de personas.

### Cáncer de pulmón en Dinamarca (hombres)

- **Cita:** Registro Danés de Cáncer y Statistics Denmark. En: Carstensen B. Age-period-cohort models for the Lexis diagram. Stat Med 2007;26:3018-3045.
- **Fuente:** <https://cran.r-project.org/package=Epi>
- **Origen y licencia:** Copia del paquete Epi de R, con licencia GPL (2).
- **Cambios y avisos:** Se han sumado los datos por periodo y grupo de edad. La población estándar es la suma de los tres periodos.

### Accidentes de tráfico y cinturón (Reino Unido)

- **Cita:** Harvey AC, Durbin J. The effects of seat belt legislation on British road casualties: a case study in structural time series modelling. J R Stat Soc Ser A 1986;149:187-227.
- **Fuente:** <https://www.r-project.org/>
- **Origen y licencia:** Copia del paquete datasets de R, con licencia GPL (2 o 3).
- **Cambios y avisos:** Una fila por mes, en orden de tiempo. El precio de la gasolina está en unidades relativas, sin inflación.

### Infecciones hospitalarias en Dinamarca

- **Cita:** Datos públicos de www.esundhed.dk (Región Capital de Dinamarca), en: Anhøj J. qicharts2: Quality Improvement Charts [paquete de R].
- **Fuente:** <https://cran.r-project.org/package=qicharts2>
- **Origen y licencia:** Copia del paquete qicharts2 de R, con licencia GPL (3).
- **Cambios y avisos:** Una fila por hospital, mes y tipo de infección. Los días en riesgo son días de estancia sin infección, redondeados a enteros.

### Neumoconiosis en mineros del carbón

- **Cita:** Ashford JR. An approach to the analysis of data for semi-quantal responses in biological assay. Biometrics 1959;15:573-581.
- **Fuente:** <https://cran.r-project.org/package=VGAM>
- **Origen y licencia:** Copia del paquete VGAM de R, con licencia GPL (3).
- **Cambios y avisos:** Una fila por grupo de exposición. Se han añadido el total de mineros y el de casos, leves o graves.

## Metanálisis (una fila por estudio)

### Vacuna BCG y tuberculosis (13 ensayos)

- **Cita:** Colditz GA, Brewer TF, Berkey CS, et al. Efficacy of BCG vaccine in the prevention of tuberculosis: meta-analysis of the published literature. JAMA 1994;271:698-702.
- **Fuente:** <https://cran.r-project.org/package=metadat>
- **Origen y licencia:** Copia del paquete metadat de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Una fila por estudio.

### Unidades de ictus: días de hospitalización (9 estudios)

- **Cita:** Normand SLT. Meta-analysis: formulating, evaluating, combining, and reporting. Stat Med 1999;18:321-359.
- **Fuente:** <https://cran.r-project.org/package=metadat>
- **Origen y licencia:** Copia del paquete metadat de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Una fila por estudio.

### Tabaquismo pasivo y cáncer de pulmón (37 estudios)

- **Cita:** Hackshaw AK, Law MR, Wald NJ. The accumulated evidence on lung cancer and environmental tobacco smoke. BMJ 1997;315:980-988.
- **Fuente:** <https://cran.r-project.org/package=metadat>
- **Origen y licencia:** Copia del paquete metadat de R, con licencia GPL (2 o posterior).
- **Cambios y avisos:** Una fila por estudio.

