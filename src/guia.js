// Dónde va cada captura en los temas del programa: tema: [posición (delante de ese bloque; -1 = al final), captura, pie]
const CAPT={
inicio:[[0,'v_inicio','Pantalla de inicio. Los cuatro botones abren un archivo, las bases reales, una tabla vacía o esta ayuda.'],[1,'v_datos','Vista de datos. 1: menús. 2: barra de herramientas. 3: tabla, con un caso por fila y una variable por columna. 4: pestañas para cambiar de vista. 5: número de casos, filtro y ponderación activos.'],[2,'v_menu','Elegir una técnica: menú Analizar, después el grupo y después la técnica.'],[2,'v_out','Pestaña Resultados. A la izquierda, la lista de tablas y gráficos; pulse uno para ir a él.'],[-1,'v_ayuda','La ayuda dentro del programa. «Probar con el ejemplo» deja el cuadro de diálogo relleno.']],
editar:[[1,'v_ctx','Menú del botón derecho sobre una tabla de los resultados.'],[3,'v_edgraf','Editor de gráficos. Los cambios se ven al momento.'],[5,'v_edtab','Editor de tablas.'],[-1,'v_guardar','Archivo > Guardar resultados como: página web, Word o PDF.']],
sintaxis:[[3,'v_sint','Sintaxis generada a partir de dos resultados. Se puede copiar, guardar o ejecutar.']],
abrir:[[0,'v_archivo','Menú Archivo, con las opciones para importar datos.'],[4,'v_internet','Archivo > Abrir datos de internet.'],[-1,'v_guardacomo','Archivo > Guardar como, con los formatos disponibles.']],
variables:[[0,'v_vars','Vista de variables. Pulse una casilla para cambiarla.'],[1,'v_etiq','Etiquetas de valor: se abre al pulsar la columna Valores. Escriba el código y su significado, y pulse Añadir.']],
perdidos:[[1,'v_perd','Columna Perdidos: aquí 998 y 999 se declaran como valores perdidos.']],
seleccion:[[1,'v_muestra','Datos > Muestra aleatoria.'],[2,'v_sel','Datos > Seleccionar casos, con la condición para elegir mujeres de 65 años o más.'],[-1,'v_filtro','Con un filtro activo, los casos excluidos llevan el número tachado y la barra inferior indica cuántos quedan.']],
ponderar:[[2,'v_pond','Datos > Ponderar casos, con la variable que contiene las frecuencias.']],
segmentar:[[1,'v_segm','Datos > Segmentar archivo: los análisis se repetirán en hombres y en mujeres.']],
calcular:[[1,'v_calc','Transformar > Calcular variable. A la izquierda, el nombre nuevo; en el centro, la fórmula; a la derecha, las funciones. Con doble clic se insertan.']],
recodificar:[[2,'v_recod','Primer paso: la variable original y el nombre de la nueva.'],[2,'v_reglas','Segundo paso: las reglas. Defina el valor antiguo y el nuevo, y pulse Añadir.']],
agrupar:[[2,'v_visual','Agrupación visual de la edad con cortes en 45, 55 y 65 años, marcados en el histograma.'],[-1,'v_optima','Agrupación óptima de la edad según los antecedentes de hipertensión.']],
fechas:[[1,'v_transf','Menú Transformar, con el asistente para fecha y hora.'],[-1,'v_edad','Tiempo entre dos fechas.']],
carto:[[3,'v_secc','Gráficos > Mapas, con las secciones censales de València y el porcentaje de hogares de una sola persona.'],[3,'v_seccr','Mapa por secciones censales que resulta al pulsar Aceptar.']],
orden:[[2,'v_categ','Definir orden de categorías. A la derecha se ve el orden actual.'],[2,'v_orden','Para ordenar las filas de los datos, use Datos > Ordenar casos.']],
conjuntos:[[3,'v_conj','Conjunto «enfermedades», formado por dos variables de sí o no.']],
otras:[[1,'v_contar','Contar valores: cuántos factores de riesgo (hipertensión y tabaco) tiene cada persona.']],
huecos:[[1,'v_huecos','Transformar > Reemplazar valores perdidos.']],
utilidades:[[2,'v_util','Utilidades > Variables.'],[4,'v_ver','Menú Ver.']],
bases:[[1,'v_bases','Archivo > Bases de datos reales. A la izquierda, la lista por temas; a la derecha, la ficha de la base.']],
completas:[[1,'v_compl','Archivo > Descargar bases completas.']],
th_st:[[-1,'r_dese','Descomposición estacional de los accidentes de tráfico.']],
th_spc:[[-1,'r_cc','Gráfico u de las infecciones por Clostridioides difficile, con límites que cambian con las estancias.']],
th_per:[[-1,'r_mia','Cuántos datos faltan, por variables, por casos y por valores.']],
th_norm:[[-1,'v_dist','Bioestadística > Calculadora de distribuciones: probabilidad de un valor menor o igual que 1,96 en la normal tipificada.']]};
if(typeof CAP!=='undefined'){const T=new Map([...TOPICS,...TEORIA].flatMap(g=>g[1]).map(t=>[t[0],t[2]]));for(const k in CAPT){const B=T.get(k),L=CAPT[k].map(([i,cap,pie])=>[i<0?(k.startsWith('th_')?B.findIndex(b=>b.h==='Bibliografía'):B.length):i,{cap,pie}]);for(let j=L.length-1;j>=0;j--)if(CAP[L[j][1].cap])B.splice(L[j][0],0,L[j][1]);}}
if(typeof module!=='undefined')module.exports=Object.assign(global,{CAPT});
