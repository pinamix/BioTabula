// Anexos de teoría: el fundamento de cada submenú. Formato del texto:
// @id|título|técnicas · enunciados y fórmulas como en teoria-txt.js · ## apartado · = fórmula · - elemento de lista · ! atención · > referencia · el resto, párrafos
const ANEXOS_TXT=[['Anexos: describir y comparar',String.raw`
@ax_inf|Informes, tablas y respuesta múltiple|cbk olap cas inff infc ctab rmf rmc
Estos procedimientos no contrastan hipótesis. Ordenan los datos en grupos y resumen cada grupo con un estadístico.
## Partición de los casos
Las variables de agrupación reparten los n casos en celdas. Un cubo OLAP con dos factores de I y J categorías tiene I × J celdas, además de los totales de cada factor. Los totales no se obtienen promediando las celdas, sino volviendo a los datos:
= \bar{x} = \frac{\sum_{g} n_g \bar{x}_g}{\sum_{g} n_g}
La media general es la media de las medias de los grupos ponderada por su tamaño. La mediana y los percentiles no admiten una expresión análoga y se calculan con todos los casos.
## Tres porcentajes distintos
Sea nᵢⱼ el recuento de la fila i y la columna j. El mismo recuento admite tres denominadores:
= \text{% de la fila} = \frac{100 \, n_{ij}}{n_{i.}} \, \, \, \text{% de la columna} = \frac{100 \, n_{ij}}{n_{.j}} \, \, \, \text{% del total} = \frac{100 \, n_{ij}}{n}
El denominador debe ser el grupo que se compara. Si las columnas son los tratamientos, se lee el porcentaje de la columna.
## Respuesta múltiple
Con k respuestas posibles, cada persona puede señalar varias. Si nⱼ es el número de veces que se elige la respuesta j y m el número de personas con alguna respuesta:
= \text{% de respuestas} = \frac{100 \, n_j}{\sum_{l=1}^{k} n_l} \, \, \, \text{% de casos} = \frac{100 \, n_j}{m}
El primero suma 100. El segundo suma más de 100 cuando hay personas que eligen varias, y su suma dividida entre 100 es el número medio de respuestas por persona.
! La prueba chi-cuadrado de la tabla completa no es válida, porque la misma persona cuenta en varias filas. Por eso el programa contrasta cada respuesta por separado, en una tabla 2 × k con el sí y el no.
## Supuestos
- Los casos perdidos en una variable no entran en su denominador. Conviene escribir siempre la n.
- Los percentiles usan la posición p(n + 1) e interpolan entre los dos valores vecinos.
## Resultados formales
P[Media de una partición]: Si los n casos se reparten en grupos disjuntos de tamaños $n_1, …, n_G$, la media general es $\bar{x} = \sum_g \frac{n_g}{n} \bar{x}_g$ y la varianza cumple $(n - 1) s^2 = \sum_g (n_g - 1) s_g^2 + \sum_g n_g (\bar{x}_g - \bar{x})^2$.
M: La primera igualdad resulta de sumar por grupos. La segunda es la descomposición de la suma de cuadrados, en la que el doble producto se anula porque $\sum_{i ∈ g} (x_i - \bar{x}_g) = 0$.
P[Respuesta múltiple]: Sea $R_i$ el número de respuestas señaladas por la persona i. La suma de los porcentajes de casos es $100 \, \bar{R}$, donde $\bar{R}$ es la media de $R_i$ entre las m personas con alguna respuesta.
M: $\sum_j \frac{n_j}{m} = \frac{1}{m} \sum_j \sum_i I(\text{i elige j}) = \frac{1}{m} \sum_i R_i$.
> Altman DG, Bland JM. Presentation of numerical data. BMJ 1996;312:572.
> Lang TA, Altman DG. Basic statistical reporting for articles published in biomedical journals: the SAMPL guidelines. Int J Nurs Stud 2015;52:5-9.
> Rao JNK, Scott AJ. The analysis of categorical data from complex sample surveys. J Am Stat Assoc 1981;76:221-30.

@ax_desc|Estadísticos descriptivos|freq desc expl cross turf razon pp qq
## Posición y dispersión
= \bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i \, \, \, s^2 = \frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2 \, \, \, EE = \frac{s}{\sqrt{n}}
La media es el valor que hace mínima la suma de cuadrados de las desviaciones. La mediana hace mínima la suma de los valores absolutos de las desviaciones y es robusta frente a valores extremos. El divisor n − 1 hace que $s^2$ sea un estimador insesgado de la varianza.
## Asimetría y curtosis
= g_1 = \frac{n}{(n - 1)(n - 2)} \sum (\frac{x_i - \bar{x}}{s})^3
= g_2 = \frac{n(n + 1)}{(n - 1)(n - 2)(n - 3)} \sum (\frac{x_i - \bar{x}}{s})^4 - \frac{3(n - 1)^2}{(n - 2)(n - 3)}
Ambos coeficientes son nulos en la distribución normal. Una asimetría positiva corresponde a una cola derecha más larga.
## Explorar: pruebas de normalidad
La prueba de Kolmogórov-Smirnov mide la mayor distancia entre la distribución acumulada de los datos y la de la normal con la misma media y desviación:
= D = \text{max} | F_n(x) - F_0(x) |
Como la media y la desviación se estiman con los propios datos, la distribución original proporciona valores p demasiado grandes, y se aplica la corrección de Lilliefors. La prueba de Shapiro-Wilk compara la varianza con la que se esperaría a partir de los datos ordenados:
= W = \frac{(\sum a_i x_{(i)})^2}{\sum (x_i - \bar{x})^2}
Bajo normalidad, W toma valores próximos a 1. Su potencia es mayor que la de la prueba anterior, en especial con muestras pequeñas.
## Explorar: prueba de Levene
Es un análisis de la varianza de las variables $z_{ij} = |x_{ij} - \bar{x}_j|$. Bajo la homogeneidad de varianzas, la esperanza de $z_{ij}$ es la misma en todos los grupos.
## Tablas cruzadas
Bajo la hipótesis de independencia, la probabilidad de una celda es el producto de las de su fila y su columna. Se deducen los recuentos esperados y los dos estadísticos:
= E_{ij} = \frac{n_{i.} n_{.j}}{n} \, \, \, χ^2 = \sum \frac{(O_{ij} - E_{ij})^2}{E_{ij}} \, \, \, G^2 = 2 \sum O_{ij} \text{ln} \frac{O_{ij}}{E_{ij}}
Los dos siguen de forma aproximada una chi-cuadrado con (r − 1)(c − 1) grados de libertad. La prueba exacta de Fisher no usa esa aproximación: suma las probabilidades hipergeométricas de todas las tablas con los mismos totales que son igual de raras o más que la observada:
= P = \frac{(a + b)! (c + d)! (a + c)! (b + d)!}{n! \, a! \, b! \, c! \, d!}
El residuo corregido dice qué casillas se apartan de la independencia. Con valores mayores que 2 en valor absoluto, la casilla llama la atención:
= r_{ij} = \frac{O_{ij} - E_{ij}}{\sqrt{E_{ij} (1 - n_{i.}/n)(1 - n_{.j}/n)}}
## Medidas de asociación
= φ = \sqrt{\frac{χ^2}{n}} \, \, \, V = \sqrt{\frac{χ^2}{n \, \text{min}(r - 1, c - 1)}} \, \, \, C = \sqrt{\frac{χ^2}{χ^2 + n}}
Para variables ordinales se cuentan los pares de casos concordantes (P), en los que las dos variables van en el mismo sentido, y los discordantes (Q). Tₓ y T_y son los pares empatados sólo en una de las variables:
= γ = \frac{P - Q}{P + Q} \, \, \, τ_b = \frac{P - Q}{\sqrt{(P + Q + T_x)(P + Q + T_y)}} \, \, \, d_{yx} = \frac{P - Q}{P + Q + T_y}
Lambda mide cuánto se reduce el error al predecir una variable si se conoce la otra. Eta es la raíz de la proporción de varianza explicada por los grupos.
## Tablas estratificadas
Con una variable de confusión de K estratos, la odds ratio común de Mantel-Haenszel es una media ponderada de las de cada estrato:
= OR_{MH} = \frac{\sum_k a_k d_k / n_k}{\sum_k b_k c_k / n_k}
La prueba de Breslow-Day comprueba si las odds ratio son iguales en todos los estratos. Si no lo son, hay interacción y no conviene dar una sola.
## TURF
Para cada combinación C de respuestas, el alcance es la proporción de personas con al menos una de ellas, y la frecuencia, el total de respuestas:
= \text{alcance}(C) = \frac{1}{n} \sum_{i=1}^{n} \text{max}_{j ∈ C} x_{ij} \, \, \, \text{frecuencia}(C) = \sum_{i=1}^{n} \sum_{j ∈ C} x_{ij}
El programa prueba todas las combinaciones hasta el tamaño pedido. No es la suma de los porcentajes, porque hay personas que eligen varias.
## Razón
Con rᵢ = yᵢ / xᵢ se obtienen la razón mediana y la media ponderada, Σyᵢ / Σxᵢ. La dispersión se mide respecto a la mediana m:
= CD = \frac{100}{m} × \frac{1}{n} \sum | r_i - m | \, \, \, DP = \frac{\bar{r}}{\sum y_i / \sum x_i}
CD es el coeficiente de dispersión y DP el diferencial de precio. El intervalo de la mediana se obtiene con los estadísticos de orden y la distribución binomial, sin suponer ninguna forma.
## Gráficos P-P y Q-Q
El Q-Q enfrenta cada dato ordenado con el cuantil que le correspondería en la distribución teórica. El P-P enfrenta las probabilidades acumuladas. Si la distribución es la adecuada, los puntos caen sobre la diagonal. El Q-Q enseña mejor las colas y el P-P, el centro.
## Resultados formales
T[Smirnov-Kolmogórov]: Si $X_1, …, X_n$ son independientes con función de distribución continua $F_0$, la distribución de $D_n = \sup_x |F_n(x) - F_0(x)|$ no depende de $F_0$, y
+= P(\sqrt{n} D_n ≤ t) → 1 - 2 \sum_{k=1}^{∞} (-1)^{k-1} e^{-2 k^2 t^2}
M: Se demuestra la primera parte. Como $F_0$ es continua, $U_i = F_0(X_i)$ es uniforme en $(0, 1)$ y $D_n = \sup_{u} |G_n(u) - u|$, donde $G_n$ es la función de distribución empírica de $U_1, …, U_n$. El segundo miembro no contiene $F_0$.
O: Si los parámetros de $F_0$ se estiman con los mismos datos, el teorema no es aplicable. Lilliefors obtuvo por simulación la distribución correspondiente al caso normal.
P[Coeficiente W de Shapiro-Wilk]: Con los coeficientes a normalizados de modo que $\sum a_i = 0$ y $\sum a_i^2 = 1$, se cumple $0 ≤ W ≤ 1$.
M: Como $\sum a_i = 0$, $\sum a_i x_{(i)} = \sum a_i (x_{(i)} - \bar{x})$, y la desigualdad de Cauchy-Schwarz da $(\sum a_i x_{(i)})^2 ≤ \sum a_i^2 \sum (x_i - \bar{x})^2$.
> Shapiro SS, Wilk MB. An analysis of variance test for normality (complete samples). Biometrika 1965;52:591-611.
> Lilliefors HW. On the Kolmogorov-Smirnov test for normality with mean and variance unknown. J Am Stat Assoc 1967;62:399-402.
> Agresti A. Categorical data analysis. 3.ª ed. Hoboken: Wiley; 2013.
> Mantel N, Haenszel W. Statistical aspects of the analysis of data from retrospective studies of disease. J Natl Cancer Inst 1959;22:719-48.
> Miaoulis G, Free V, Parsons H. TURF: a new planning approach for product line extensions. Marketing Research 1990;2:28-40.

@ax_med|Comparar medias y proporciones|means t1 t2 t2r tp anova p1 p2 tost
## Eta cuadrado y linealidad
La tabla ANOVA de Medias reparte la suma de cuadrados total en la que hay entre los grupos y la que queda dentro:
= \sum_j \sum_i (x_{ij} - \bar{x})^2 = \sum_j n_j (\bar{x}_j - \bar{x})^2 + \sum_j \sum_i (x_{ij} - \bar{x}_j)^2 \, \, \, η^2 = \frac{SC_{\text{entre}}}{SC_{\text{total}}}
## Una muestra y muestras relacionadas
= t = \frac{\bar{x} - μ_0}{s / \sqrt{n}} \, \, \, gl = n - 1
Con muestras relacionadas se calcula primero la diferencia de cada pareja, d = x₁ − x₂, y se aplica la misma prueba a esas diferencias con μ₀ = 0. La hipótesis de normalidad se refiere a las diferencias y no a las medidas.
## Muestras independientes
Si las varianzas son iguales, se combinan en una sola:
= t = \frac{\bar{x}_1 - \bar{x}_2}{s_p \sqrt{1/n_1 + 1/n_2}} \, \, \, s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}
Si no lo son, la prueba de Welch usa cada varianza por separado y ajusta los grados de libertad:
= t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}} \, \, \, gl = \frac{(s_1^2/n_1 + s_2^2/n_2)^2}{\frac{(s_1^2/n_1)^2}{n_1 - 1} + \frac{(s_2^2/n_2)^2}{n_2 - 1}}
! La elección entre ambas pruebas según el resultado de la de Levene altera la probabilidad del error de tipo I. Se recomienda la de Welch como opción general.
## Tamaño del efecto
= d = \frac{\bar{x}_1 - \bar{x}_2}{s_p}
La d de Cohen expresa la diferencia en desviaciones estándar y no depende del número de casos.
## ANOVA de un factor
= x_{ij} = μ + α_j + ε_{ij} \, \, \, F = \frac{SC_{\text{entre}} / (k - 1)}{SC_{\text{dentro}} / (n - k)}
Con las medias iguales, el numerador y el denominador estiman la misma varianza y F se acerca a 1. Los errores deben ser independientes, normales y de la misma varianza. Si las varianzas difieren, las pruebas de Welch y de Brown-Forsythe ponderan cada grupo según su precisión.
## Comparaciones post hoc
- DMS: una prueba t con la varianza de todos los grupos y sin corrección. No protege del error tipo I acumulado.
- Bonferroni: multiplica cada valor p por el número de comparaciones, c.
- Sidak: p corregida = 1 − (1 − p)ᶜ. Algo menos estricta que Bonferroni.
- Tukey: compara q = (x̄ᵢ − x̄ⱼ) / √(s²/n) con la distribución del recorrido estudentizado. Es la habitual para todas las parejas.
- Scheffé: vale para cualquier contraste, no sólo parejas, y por eso es la más conservadora.
- Games-Howell: la de Tukey, pero con varianzas distintas y los grados de libertad de Welch.
## Proporciones
Con x éxitos en n casos, p̂ = x / n. El intervalo de Wald, p̂ ± z√(p̂(1 − p̂)/n), falla con proporciones extremas o pocos casos. El de Wilson despeja p en el contraste y se comporta mejor:
= \frac{\hat{p} + \frac{z^2}{2n} ± z \sqrt{\frac{\hat{p}(1 - \hat{p})}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}
El de Clopper-Pearson usa la distribución binomial exacta. Para dos proporciones, el contraste combina los dos grupos:
= z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\bar{p}(1 - \bar{p})(1/n_1 + 1/n_2)}}
## Equivalencia (TOST)
La hipótesis nula es $|μ_1 - μ_2| ≥ Δ$, es decir, que la diferencia es relevante. Se hacen dos pruebas unilaterales, una contra cada margen:
= t_1 = \frac{\bar{d} + Δ}{EE} \, \, \, t_2 = \frac{\bar{d} - Δ}{EE}
Si las dos son significativas, la diferencia está dentro del margen. Es lo mismo que comprobar si el intervalo de confianza al 90 % cae entero entre −Δ y Δ cuando α = 0,05. No encontrar diferencias con una prueba t no demuestra que las medias sean iguales.
## Resultados formales
P[Intervalo de Wilson]: El conjunto de valores $p_0$ no rechazados por el contraste $|\hat{p} - p_0| ≤ z \sqrt{p_0 (1 - p_0) / n}$ es el intervalo de Wilson.
M: Al elevar al cuadrado se obtiene la inecuación de segundo grado $(1 + \frac{z^2}{n}) p_0^2 - (2 \hat{p} + \frac{z^2}{n}) p_0 + \hat{p}^2 ≤ 0$. El conjunto de soluciones es el intervalo cuyos extremos son las raíces, que coinciden con la fórmula del apartado de proporciones.
T[Intersección-unión]: Sea $H_0 = H_{01} ∪ H_{02}$, con $H_{01}: δ ≤ -Δ$ y $H_{02}: δ ≥ Δ$. Si se rechaza $H_0$ sólo cuando dos contrastes de nivel α rechazan $H_{01}$ y $H_{02}$, el procedimiento tiene nivel α, sin corrección por multiplicidad.
M: Si $H_0$ es cierta, lo es $H_{01}$ o $H_{02}$; por ejemplo, la primera. Entonces $P(\text{rechazar ambas}) ≤ P(\text{rechazar } H_{01}) ≤ α$.
> Student. The probable error of a mean. Biometrika 1908;6:1-25.
> Welch BL. The generalization of Student's problem when several different population variances are involved. Biometrika 1947;34:28-35.
> Wilson EB. Probable inference, the law of succession, and statistical inference. J Am Stat Assoc 1927;22:209-12.
> Games PA, Howell JF. Pairwise multiple comparison procedures with unequal n's and/or variances. J Educ Stat 1976;1:113-25.
> Schuirmann DJ. A comparison of the two one-sided tests procedure and the power approach for assessing the equivalence of average bioavailability. J Pharmacokinet Biopharm 1987;15:657-80.

@ax_np|Pruebas no paramétricas|np1 npi npr gof bin runs ks mw kw wx fr jt wxe
La mayoría de estos contrastes sustituye las observaciones por sus rangos, es decir, por el lugar que ocupan en la muestra ordenada. A las observaciones empatadas se les asigna el rango medio.
## Bondad de ajuste
= χ^2 = \sum_{i=1}^{k} \frac{(O_i - E_i)^2}{E_i} \, \, \, gl = k - 1
Se recomienda que ninguna frecuencia esperada sea menor que 1 y que no más del 20 % sean menores que 5.
## Binomial
Si la proporción es p₀, la probabilidad de k éxitos es la binomial. El valor p suma las probabilidades de los resultados tan extremos o más que el observado:
= P(X ≥ k) = \sum_{i=k}^{n} \frac{n!}{i!(n - i)!} p_0^i (1 - p_0)^{n - i}
## Rachas
Una racha es una serie de valores seguidos al mismo lado del corte. Con n₁ valores a un lado y n₂ al otro, si el orden es aleatorio, el número de rachas R tiene:
= E(R) = \frac{2 n_1 n_2}{n_1 + n_2} + 1 \, \, \, Var(R) = \frac{2 n_1 n_2 (2 n_1 n_2 - n_1 - n_2)}{(n_1 + n_2)^2 (n_1 + n_2 - 1)}
Un número reducido de rachas indica tendencia o agrupación; un número elevado, alternancia.
## U de Mann-Whitney
= U = R_1 - \frac{n_1(n_1 + 1)}{2} \, \, \, z = \frac{U - n_1 n_2 / 2}{\sqrt{n_1 n_2 (n_1 + n_2 + 1) / 12}}
R₁ es la suma de los rangos del primer grupo. U cuenta en cuántas de las n₁n₂ parejas posibles el caso del grupo 1 supera al del grupo 2, así que U / (n₁n₂) estima la probabilidad de que ocurra. Con empates, la varianza se corrige.
! Sólo compara medianas si las dos distribuciones tienen la misma forma. En general, contrasta si un grupo tiende a dar valores mayores que el otro.
## Kruskal-Wallis y Dunn
= H = \frac{12}{n(n + 1)} \sum_{j=1}^{k} \frac{R_j^2}{n_j} - 3(n + 1)
Sigue una chi-cuadrado con k − 1 grados de libertad. Las parejas se comparan con la prueba de Dunn, que usa la diferencia de rangos medios, y con la corrección de Bonferroni.
## Wilcoxon y signos
Se ordenan los valores absolutos de las diferencias, sin contar los ceros, y se suman los rangos de las positivas, W⁺:
= z = \frac{W^+ - n(n + 1)/4}{\sqrt{n(n + 1)(2n + 1)/24}}
Supone que las diferencias son simétricas alrededor de su mediana. La prueba de los signos no lo necesita, porque sólo cuenta cuántas son positivas, pero es menos potente. La opción exacta calcula la probabilidad con todas las asignaciones posibles de signos.
## McNemar y Cochran
Para una respuesta de sí o no medida dos veces, sólo informan las parejas que cambian, b y c. Cochran lo extiende a k medidas, con totales de columna Cⱼ y de fila Lᵢ:
= χ^2 = \frac{(|b - c| - 1)^2}{b + c} \, \, \, Q = \frac{(k - 1)(k \sum C_j^2 - (\sum C_j)^2)}{k \sum L_i - \sum L_i^2}
## Friedman y W de Kendall
Cada persona ordena sus k medidas del 1 al k. Rⱼ es la suma de rangos de la medida j:
= χ_F^2 = \frac{12}{n k (k + 1)} \sum_{j=1}^{k} R_j^2 - 3n(k + 1) \, \, \, W = \frac{χ_F^2}{n(k - 1)}
W toma valores entre 0, ausencia de acuerdo, y 1, coincidencia de todas las ordenaciones.
## Jonckheere-Terpstra y mediana
Si los grupos tienen un orden previsto, como dosis crecientes, la suma de las U de Mann-Whitney de todas las parejas ordenadas, J = Σ Uᵢⱼ, es más potente que Kruskal-Wallis. La prueba de la mediana cuenta en cada grupo los casos por encima de la mediana común y aplica una chi-cuadrado.
## Dos muestras: Kolmogórov-Smirnov, Wald-Wolfowitz y Moses
Kolmogórov-Smirnov mide la mayor distancia entre las dos distribuciones acumuladas, y detecta cualquier diferencia: de nivel, de dispersión o de forma.
= D = \text{max} |F_1(x) - F_2(x)| \, \, \, z = D \sqrt{\frac{n_1 n_2}{n_1 + n_2}}
Wald-Wolfowitz ordena juntos los casos de los dos grupos y cuenta las rachas del mismo grupo. Bajo la igualdad de distribuciones, el número de rachas es elevado. Con empates entre grupos el número de rachas no es único: el programa da el mínimo y el máximo.
Moses mide cuántos puestos abarca el grupo de control, s, después de quitar h casos en cada extremo. Si los casos del otro grupo ocupan posiciones extremas, la amplitud del grupo de control es pequeña. Con g = s − (n₁ − 2h):
= P(S ≤ s) = \frac{\sum_{i=0}^{g} C(i + n_1 - 2h - 2; i) \, C(n_2 + 2h + 1 - i; n_2 - i)}{C(n_1 + n_2; n_1)}
C(a; b) es el número de grupos distintos de b elementos que se pueden formar con a.
## Hodges-Lehmann
La diferencia entre dos grupos se estima con la mediana de todas las diferencias posibles entre un caso de cada uno. En medidas repetidas, con la mediana de las medias de cada par de diferencias. El intervalo se obtiene al ordenar esas diferencias y tomar las que ocupan los puestos:
= k = \frac{n_1 n_2}{2} - z_{1-α/2} \sqrt{\frac{n_1 n_2 (n_1 + n_2 + 1)}{12}}
## Homogeneidad marginal
Extiende McNemar a categorías ordenadas. Usa las parejas que cambian, con x e y las puntuaciones de las dos medidas:
= z = \frac{\sum (x_i - y_i) / 2}{\sqrt{\sum (x_i - y_i)^2 / 4}}
## Tamaño del efecto
= r = \frac{|z|}{\sqrt{n}} \, \, \, ε^2 = \frac{H}{n - 1}
## Resultados formales
P[Rachas]: Bajo aleatoriedad, $E(R) = 1 + \frac{2 n_1 n_2}{n}$, con $n = n_1 + n_2$.
M: $R = 1 + \sum_{i=2}^{n} I_i$, donde $I_i = 1$ si los elementos i − 1 e i son de distinto tipo. Con todas las ordenaciones equiprobables, $P(I_i = 1) = 2 \frac{n_1}{n} · \frac{n_2}{n - 1}$, y la suma tiene $n - 1$ términos.
P[Momentos de U]: Bajo $H_0$ y sin empates, $E(U) = \frac{n_1 n_2}{2}$ y $\Var(U) = \frac{n_1 n_2 (N + 1)}{12}$, con $N = n_1 + n_2$.
M: La suma de rangos W es la suma de una muestra de tamaño $n_1$ extraída sin reposición de $\{1, …, N\}$, población con media $\frac{N + 1}{2}$ y cuasivarianza $S^2 = \frac{N (N + 1)}{12}$. Luego $E(W) = \frac{n_1 (N + 1)}{2}$ y $\Var(W) = n_1 (1 - \frac{n_1}{N}) S^2 = \frac{n_1 n_2 (N + 1)}{12}$. Basta restar la constante $\frac{n_1 (n_1 + 1)}{2}$.
P[Relación entre W de Kendall y la correlación de rangos]: Si $\bar{r}_S$ es la media de las correlaciones de Spearman entre las $\binom{n}{2}$ parejas de jueces, $W = \frac{(n - 1) \bar{r}_S + 1}{n}$.
> Mann HB, Whitney DR. On a test of whether one of two random variables is stochastically larger than the other. Ann Math Stat 1947;18:50-60.
> Wilcoxon F. Individual comparisons by ranking methods. Biometrics Bulletin 1945;1:80-3.
> Kruskal WH, Wallis WA. Use of ranks in one-criterion variance analysis. J Am Stat Assoc 1952;47:583-621.
> Friedman M. The use of ranks to avoid the assumption of normality implicit in the analysis of variance. J Am Stat Assoc 1937;32:675-701.
> Dunn OJ. Multiple comparisons using rank sums. Technometrics 1964;6:241-52.
> Wald A, Wolfowitz J. On a test whether two samples are from the same population. Ann Math Stat 1940;11:147-62.
> Moses LE. A two-sample test. Psychometrika 1952;17:239-47.
> Hodges JL, Lehmann EL. Estimates of location based on rank tests. Ann Math Stat 1963;34:598-611.
> Conover WJ. Practical nonparametric statistics. 3.ª ed. Nueva York: Wiley; 1999.

@ax_bay|Estadísticas bayesianas|by1 by2 by3 by4 by5 by6 by7 by8 by9
## El factor de Bayes
Compara lo probables que son los datos con cada hipótesis, promediando sobre los valores que la distribución previa da al parámetro:
= BF_{10} = \frac{P(\text{datos} | H_1)}{P(\text{datos} | H_0)} \, \, \, \frac{P(H_1 | \text{datos})}{P(H_0 | \text{datos})} = BF_{10} × \frac{P(H_1)}{P(H_0)}
Un factor igual a 5 significa que los datos son cinco veces más probables bajo $H_1$ que bajo $H_0$; un factor de 1/5, lo contrario. A diferencia del valor p, permite cuantificar la evidencia a favor de la hipótesis nula.
## Medias
Con la hipótesis alternativa, el tamaño del efecto δ sigue una distribución de Cauchy de escala r centrada en 0. El factor se obtiene a partir de t, con N casos efectivos y ν grados de libertad:
= BF_{10} = \frac{\int_0^∞ (1 + Ng)^{-1/2} (1 + \frac{t^2}{(1 + Ng)ν})^{-(ν + 1)/2} π(g) \, dg}{(1 + \frac{t^2}{ν})^{-(ν + 1)/2}}
π(g) es una gamma inversa de forma 1/2 y escala r²/2. N es n con una muestra o con datos relacionados, y n₁n₂ / (n₁ + n₂) con dos grupos. La integral se resuelve de forma numérica.
Para el intervalo de credibilidad con la distribución previa de referencia, la posterior de μ es una t de Student centrada en la media, y el intervalo coincide con el clásico. Con la previa informativa, la media posterior es un promedio de la previa (peso κ₀) y la de los datos (peso n):
= μ_n = \frac{κ_0 μ_0 + n \bar{x}}{κ_0 + n}
Con dos grupos de varianzas distintas, la diferencia sigue la distribución de Behrens-Fisher, que combina dos t independientes.
## Proporciones y recuentos
Las previas conjugadas permiten actualizar sin integrar. Con x éxitos en n casos y con s sucesos en n unidades:
= p | x ∼ \text{Beta}(a + x, b + n - x) \, \, \, λ | s ∼ \text{Gamma}(a + s, b + n)
a y b equivalen a éxitos y fracasos ya vistos. Beta(1, 1) da la misma probabilidad a todas las proporciones.
## Correlación
La distribución previa es una beta estirada entre −1 y 1, π(ρ) ∝ (1 − ρ²)^(1/k − 1). Con k = 1 es uniforme. La verosimilitud es la distribución exacta de r en muestras normales.
## Regresión lineal y ANOVA
Los coeficientes estandarizados siguen la distribución previa de Jeffreys, Zellner y Siow, que es la extensión de la Cauchy a varios parámetros. Con p predictores y un coeficiente de determinación R², el factor frente al modelo sin predictores es:
= BF_{10} = \int_0^∞ \frac{(1 + g)^{(n - p - 1)/2}}{(1 + g(1 - R^2))^{(n - 1)/2}} π(g) \, dg
En el ANOVA la misma previa se aplica a los k − 1 contrastes entre grupos.
## Tablas de contingencia
El método de Gunel y Dickey pone distribuciones de Dirichlet a las probabilidades de las celdas. Hay una fórmula distinta según cómo se tomó la muestra: con el total fijo o con los totales de fila fijos.
! El factor de Bayes depende de la escala de la distribución previa. La escala debe fijarse antes de observar los datos y comunicarse. Conviene realizar un análisis de sensibilidad con otras escalas.
## Resultados formales
P[Actualización secuencial]: Si $x_1$ y $x_2$ son condicionalmente independientes dado θ, la distribución a posteriori obtenida con ambos datos coincide con la que resulta de usar $π(θ | x_1)$ como distribución a priori para $x_2$.
M: $π(θ | x_1, x_2) ∝ f(x_2 | θ) f(x_1 | θ) π(θ) ∝ f(x_2 | θ) π(θ | x_1)$.
P[Media de una normal con distribución a priori de referencia]: Si $π(μ, σ^2) ∝ 1 / σ^2$, entonces $\frac{μ - \bar{x}}{s / \sqrt{n}} | \b{x} ∼ t_{n-1}$.
M: La densidad a posteriori conjunta es proporcional a $(σ^2)^{-n/2 - 1} \exp \{-\frac{(n - 1) s^2 + n (μ - \bar{x})^2}{2 σ^2}\}$. Al integrar en σ² se obtiene el núcleo $[1 + \frac{n (μ - \bar{x})^2}{(n - 1) s^2}]^{-n/2}$, que es el de una t con $n - 1$ grados de libertad.
O: El intervalo de credibilidad coincide numéricamente con el intervalo de confianza de Student, aunque la interpretación de ambos es distinta.
P[Paradoja de Lindley]: Sea $\bar{X} ∼ N(μ, σ^2 / n)$, $H_0: μ = 0$ y $μ ∼ N(0, τ^2)$ bajo $H_1$. Para un valor fijo del estadístico $z = \sqrt{n} \bar{x} / σ$, $BF_{01} → ∞$ cuando $n → ∞$.
M: Bajo $H_1$, $\bar{X} ∼ N(0, τ^2 + σ^2 / n)$. El cociente de densidades es $BF_{01} = \sqrt{1 + \frac{n τ^2}{σ^2}} \exp(-\frac{z^2}{2} · \frac{n τ^2}{σ^2 + n τ^2})$. El primer factor tiende a infinito y el segundo está acotado inferiormente por $e^{-z^2 / 2}$.
> Jeffreys H. Theory of probability. 3.ª ed. Oxford: Oxford University Press; 1961.
> Rouder JN, Speckman PL, Sun D, Morey RD, Iverson G. Bayesian t tests for accepting and rejecting the null hypothesis. Psychon Bull Rev 2009;16:225-37.
> Rouder JN, Morey RD. Default Bayes factors for model selection in regression. Multivariate Behav Res 2012;47:877-903.
> Ly A, Verhagen J, Wagenmakers EJ. Harold Jeffreys's default Bayes factor hypothesis tests. J Math Psychol 2016;72:19-32.
> Gunel E, Dickey J. Bayes factors for independence in contingency tables. Biometrika 1974;61:545-57.
`],['Anexos: modelos',String.raw`
@ax_mlg|Modelo lineal general|uni manova rm vc
## El modelo
La prueba t, el análisis de la varianza y la regresión son casos particulares del mismo modelo:
= y = X β + ε \, \, \, \hat{β} = (X'X)^{-1} X'y \, \, \, ε ∼ N(0, σ^2 I)
X tiene una columna para la constante, otra por cada covariable y las variables auxiliares que hacen falta para cada factor. Cualquier hipótesis se escribe como Lβ = 0 y se contrasta con:
= F = \frac{(L \hat{β})' (L (X'X)^{-1} L')^{-1} (L \hat{β}) / q}{s^2}
q es el número de filas de L. BioTabula usa sumas de cuadrados de tipo III: cada efecto se ajusta por todos los demás, y el resultado no depende de que los grupos tengan distinto tamaño.
= η_p^2 = \frac{SC_{\text{efecto}}}{SC_{\text{efecto}} + SC_{\text{error}}}
## ANCOVA y medias marginales
Al añadir una covariable, las medias marginales son las que tendrían los grupos si todos tuvieran el valor medio de la covariable: ȳⱼ corregida = ȳⱼ − b(x̄ⱼ − x̄). Supone que la pendiente b es la misma en todos los grupos.
## Análisis multivariante
Con varias dependientes, las sumas de cuadrados son matrices: H para el efecto y E para el error. Con λᵢ, los autovalores de HE⁻¹:
= Λ = \prod \frac{1}{1 + λ_i} \, \, \, \text{Pillai} = \sum \frac{λ_i}{1 + λ_i} \, \, \, \text{Hotelling} = \sum λ_i \, \, \, \text{Roy} = \text{max} λ_i
Λ es la lambda de Wilks. La traza de Pillai es la más robusta frente al incumplimiento de las hipótesis. La M de Box contrasta que las matrices de covarianzas sean iguales, y es muy sensible a la falta de normalidad.
## Medidas repetidas
La variación entre sujetos se separa de la variación residual. La F univariada exige esfericidad, es decir, que las diferencias entre dos momentos cualesquiera tengan la misma varianza. Épsilon mide cuánto se aparta de ella, a partir de los autovalores λᵢ de la matriz de covarianzas de los k − 1 contrastes:
= ε = \frac{(\sum λ_i)^2}{(k - 1) \sum λ_i^2}
Va de 1/(k − 1) a 1. Los grados de libertad se multiplican por ε (Greenhouse-Geisser). La corrección de Huynh-Feldt es menos estricta. Las pruebas multivariantes no necesitan la esfericidad.
## Componentes de la varianza
= y = X β + Z_1 u_1 + … + Z_m u_m + ε \, \, \, Var(y) = \sum_j σ_j^2 Z_j Z_j' + σ_e^2 I
Los niveles de un factor aleatorio son una muestra de los posibles: centros, familias o lotes. El objeto de la inferencia no es el efecto de cada nivel, sino la varianza atribuible al factor. La máxima verosimilitud restringida (REML) tiene en cuenta los grados de libertad de los efectos fijos y evita la infraestimación de la varianza.
## Supuestos
- Casos independientes, salvo en las medidas repetidas.
- Residuos normales y con la misma varianza en todos los grupos. Con grupos grandes y de tamaño semejante, el contraste es robusto.
## Resultados formales
T[Cochran]: Sea $\b{Z} ∼ N(0, \b{I}_n)$ y sean $\b{P}_1, …, \b{P}_k$ matrices de proyección ortogonal con $\b{P}_i \b{P}_j = 0$ si $i ≠ j$. Entonces las formas $\b{Z}' \b{P}_i \b{Z}$ son independientes y siguen distribuciones ji cuadrado con $r_i = \text{rango}(\b{P}_i)$ grados de libertad.
M: Los subespacios imagen son ortogonales entre sí. Se toma una base ortonormal de $ℝ^n$ formada por bases de cada uno, completada si es preciso, y sea $\b{Q}$ la matriz ortogonal correspondiente. $\b{Y} = \b{Q}' \b{Z} ∼ N(0, \b{I})$ y $\b{Z}' \b{P}_i \b{Z}$ es la suma de los cuadrados de las $r_i$ componentes de $\b{Y}$ asociadas al subespacio i. Las componentes son independientes y no se repiten.
P[Contraste de una hipótesis lineal]: Si $\b{L}$ tiene q filas linealmente independientes, bajo $H_0: \b{L β} = 0$ el estadístico F del primer apartado sigue una distribución $F_{q, n - p}$.
M: $\b{L} \hat{\b{β}} ∼ N(0, σ^2 \b{L} (\b{X}' \b{X})^{-1} \b{L}')$, de donde la forma cuadrática del numerador, dividida entre σ², es $χ_q^2$. Es función de $\hat{\b{β}}$ y, por tanto, independiente de $s^2$, para el que $(n - p) s^2 / σ^2 ∼ χ_{n-p}^2$.
P[Cotas de épsilon]: $\frac{1}{k - 1} ≤ ε ≤ 1$, y $ε = 1$ si y sólo si todos los autovalores son iguales.
M: Por la desigualdad de Cauchy-Schwarz, $(\sum λ_i)^2 ≤ (k - 1) \sum λ_i^2$, con igualdad si los $λ_i$ son iguales. La cota inferior se debe a que $(\sum λ_i)^2 ≥ \sum λ_i^2$ para números no negativos.
> Fisher RA. Statistical methods for research workers. Edimburgo: Oliver and Boyd; 1925.
> Greenhouse SW, Geisser S. On methods in the analysis of profile data. Psychometrika 1959;24:95-112.
> Huynh H, Feldt LS. Estimation of the Box correction for degrees of freedom from sample data in randomized block and split-plot designs. J Educ Stat 1976;1:69-82.
> Lecoutre B. A correction for the ε̃ approximate test in repeated measures designs with two or more independent groups. J Educ Stat 1991;16:371-2.
> Searle SR, Casella G, McCulloch CE. Variance components. Nueva York: Wiley; 1992.

@ax_glz|Modelos lineales generalizados y GEE|glz gee
## Componentes del modelo
El modelo lineal generalizado tiene una distribución para la respuesta, un predictor lineal y una función de enlace g que los une:
= g(μ_i) = β_0 + β_1 x_{i1} + … + β_p x_{ip} \, \, \, Var(y_i) = φ \, V(μ_i)
- Poisson: enlace logaritmo y V(μ) = μ. Exp(B) es una razón de tasas.
- Binomial negativa: V(μ) = μ + kμ². Admite recuentos más dispersos que Poisson.
- Binomial: V(μ) = μ(1 − μ). Con enlace logit, Exp(B) es una odds ratio. Con enlace logaritmo, un riesgo relativo. Probit supone una variable normal por debajo. Log-log complementario viene de los modelos de supervivencia por intervalos.
## Tasas y compensación
Si cada caso tiene un tiempo de observación T distinto, se modela la tasa μ/T. El logaritmo de T entra con un coeficiente fijo igual a 1:
= \text{ln}(μ_i) = \text{ln}(T_i) + β_0 + β_1 x_{i1} + …
## Estimación y ajuste
Los coeficientes de máxima verosimilitud se obtienen con mínimos cuadrados ponderados que se repiten hasta converger. La desviación compara el modelo con el que reproduce los datos sin error:
= D = 2 (\text{ln} L_{\text{saturado}} - \text{ln} L_{\text{modelo}})
Con recuentos, una D / gl bastante mayor que 1 indica sobredispersión. Entonces los errores estándar de Poisson son demasiado pequeños. El estimador robusto, llamado sándwich, los corrige:
= V_R = A^{-1} (\sum_i u_i u_i') A^{-1}
A es la matriz de información y uᵢ la aportación de cada caso a las derivadas de la verosimilitud.
## Ecuaciones de estimación generalizadas
Con varias medidas por persona, los casos no son independientes. GEE resuelve estas ecuaciones, donde Vᵢ incluye una matriz de correlaciones de trabajo R(α):
= \sum_{i=1}^{N} D_i' V_i^{-1} (y_i - μ_i) = 0 \, \, \, V_i = φ A_i^{1/2} R(α) A_i^{1/2}
Los coeficientes son consistentes aunque R(α) no sea la correcta, porque los errores estándar se calculan con el estimador robusto agrupado por persona. Una elección adecuada de R aumenta la eficiencia.
- Intercambiable: la misma correlación entre dos medidas cualesquiera.
- AR(1): la correlación baja con la distancia, α, α², α³…
- Independiente: correlación cero.
! GEE describe el efecto medio en la población, y el modelo mixto, el efecto en una persona concreta. En la regresión logística los dos no coinciden: los coeficientes de GEE son más cercanos a cero.
## Supuestos
- Casos, o personas en GEE, independientes entre sí.
- GEE necesita unas 40 personas o más. También supone que los datos perdidos lo son del todo al azar.
## Resultados formales
D[Familia exponencial]: Una distribución pertenece a la familia exponencial de dispersión si su densidad es $f(y; θ, φ) = \exp \{\frac{y θ - b(θ)}{φ} + c(y, φ)\}$.
P[Media y varianza]: En dicha familia, $E(Y) = μ = b'(θ)$ y $\Var(Y) = φ b''(θ) = φ V(μ)$.
M: Al derivar $\int f \, dy = 1$ respecto a θ se obtiene $E(\frac{∂ \ln f}{∂ θ}) = 0$, es decir, $E(Y) = b'(θ)$. Una segunda derivada da $E(\frac{∂^2 \ln f}{∂ θ^2}) + E[(\frac{∂ \ln f}{∂ θ})^2] = 0$, que equivale a $-\frac{b''(θ)}{φ} + \frac{\Var(Y)}{φ^2} = 0$.
T[Liang-Zeger]: Si la media está bien especificada, $g(μ_{ij}) = \b{x}_{ij}' \b{β}$, el estimador GEE es consistente para cualquier elección de la matriz de correlaciones de trabajo, y $\sqrt{m} (\hat{\b{β}} - \b{β})$ converge a una normal de media cero cuando el número m de sujetos tiende a infinito.
M: Se esboza. La ecuación de estimación $\sum_i \b{D}_i' \b{V}_i^{-1} (\b{Y}_i - \b{μ}_i) = 0$ tiene esperanza nula en el valor verdadero, porque $E(\b{Y}_i) = \b{μ}_i$, sea cual sea $\b{V}_i$. Es una ecuación de estimación insesgada y su raíz es consistente en condiciones de regularidad. El desarrollo de primer orden y el teorema central del límite dan la normalidad, con covarianza $\b{A}^{-1} \b{B} \b{A}^{-1}$, $\b{A} = \sum \b{D}_i' \b{V}_i^{-1} \b{D}_i$ y $\b{B} = \sum \b{D}_i' \b{V}_i^{-1} \Cov(\b{Y}_i) \b{V}_i^{-1} \b{D}_i$.
> Nelder JA, Wedderburn RWM. Generalized linear models. J R Stat Soc A 1972;135:370-84.
> McCullagh P, Nelder JA. Generalized linear models. 2.ª ed. Londres: Chapman and Hall; 1989.
> Liang KY, Zeger SL. Longitudinal data analysis using generalized linear models. Biometrika 1986;73:13-22.
> Zou G. A modified Poisson regression approach to prospective studies with binary data. Am J Epidemiol 2004;159:702-6.

@ax_mix|Modelos mixtos|mix glmm
## El modelo lineal mixto
Las medidas de una misma persona, o las de los pacientes de un mismo centro, están correlacionadas. El modelo incorpora un efecto aleatorio $u_i$ para cada sujeto i:
= y_{ij} = β_0 + β_1 x_{ij} + … + u_i + ε_{ij} \, \, \, u_i ∼ N(0, σ_u^2) \, \, \, ε_{ij} ∼ N(0, σ_e^2)
Los β son efectos fijos, iguales para todos. uᵢ es un efecto aleatorio: no se estima un parámetro por sujeto, sino la varianza σᵤ².
= CCI = \frac{σ_u^2}{σ_u^2 + σ_e^2}
La correlación intraclase es la que hay entre dos medidas del mismo sujeto y la parte de la varianza que se debe a las diferencias entre sujetos.
## Estimación
Los efectos fijos se obtienen por mínimos cuadrados generalizados, con V = σᵤ²ZZ' + σₑ²I. Las varianzas, con la verosimilitud restringida (REML):
= \hat{β} = (X' V^{-1} X)^{-1} X' V^{-1} y
La hipótesis σᵤ² = 0 está en el borde de los valores posibles. Por eso la razón de verosimilitudes se compara con una mezcla al 50 % de chi-cuadrado con 0 y 1 grados de libertad.
## Ventajas
- Admite personas con distinto número de medidas, sin eliminarlas.
- Es válido si los datos perdidos dependen sólo de lo que se ha observado (perdidos al azar).
## Modelo mixto generalizado
Con respuestas dicotómicas o recuentos, el efecto aleatorio se incorpora al predictor lineal:
= g(E(y_{ij} | u_i)) = β_0 + β_1 x_{ij} + … + u_i
La verosimilitud exige integrar sobre uᵢ, y la integral carece de expresión analítica:
= L = \prod_i \int \prod_j f(y_{ij} | u_i) \, φ(u_i; 0, σ_u^2) \, du_i
El programa la aproxima con la cuadratura adaptativa de Gauss-Hermite, que evalúa el integrando en un número reducido de nodos centrados en su moda. Es más exacta que los métodos de cuasiverosimilitud cuando hay pocos casos por grupo.
Exp(B) se interpreta dentro del sujeto o del centro: compara a dos personas con el mismo uᵢ.
## Resultados formales
P[Correlación entre medidas del mismo sujeto]: En el modelo $Y_{ij} = \b{x}_{ij}' \b{β} + u_i + ε_{ij}$, con $u_i ∼ N(0, σ_u^2)$ y $ε_{ij} ∼ N(0, σ_e^2)$ independientes, la correlación entre $Y_{ij}$ e $Y_{ik}$, con $j ≠ k$, es $\frac{σ_u^2}{σ_u^2 + σ_e^2}$.
M: $\Cov(Y_{ij}, Y_{ik}) = \Var(u_i) = σ_u^2$ y $\Var(Y_{ij}) = σ_u^2 + σ_e^2$.
P[Predictor lineal insesgado óptimo]: Sea $\bar{r}_i$ la media de los residuos $Y_{ij} - \b{x}_{ij}' \b{β}$ de las $n_i$ medidas del sujeto i. Entonces
+= E(u_i | \b{Y}_i) = \frac{n_i σ_u^2}{n_i σ_u^2 + σ_e^2} \bar{r}_i
M: $(u_i, \bar{r}_i)$ es normal bivariante de media cero, con $\Cov(u_i, \bar{r}_i) = σ_u^2$ y $\Var(\bar{r}_i) = σ_u^2 + σ_e^2 / n_i$. La esperanza condicionada es $\frac{\Cov(u_i, \bar{r}_i)}{\Var(\bar{r}_i)} \bar{r}_i$, y $\bar{r}_i$ es suficiente para $u_i$.
O: El factor es menor que 1. La predicción contrae la desviación observada de cada sujeto hacia cero, tanto más cuanto menor es el número de sus medidas.
> Laird NM, Ware JH. Random-effects models for longitudinal data. Biometrics 1982;38:963-74.
> Self SG, Liang KY. Asymptotic properties of maximum likelihood estimators and likelihood ratio tests under nonstandard conditions. J Am Stat Assoc 1987;82:605-10.
> Pinheiro JC, Bates DM. Approximations to the log-likelihood function in the nonlinear mixed-effects model. J Comput Graph Stat 1995;4:12-35.
> Verbeke G, Molenberghs G. Linear mixed models for longitudinal data. Nueva York: Springer; 2000.

@ax_corr|Correlaciones y distancias|corr part dist canc
## Pearson
= r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}} \, \, \, t = r \sqrt{\frac{n - 2}{1 - r^2}}
Mide la relación lineal. Para el intervalo de confianza se usa la transformación de Fisher, que es casi normal:
= z = \frac{1}{2} \text{ln} \frac{1 + r}{1 - r} \, \, \, EE(z) = \frac{1}{\sqrt{n - 3}}
## Spearman y Kendall
La de Spearman es la de Pearson calculada con los rangos. La tau-b de Kendall cuenta pares concordantes y discordantes, y se interpreta como una diferencia de probabilidades:
= τ_b = \frac{P - Q}{\sqrt{(P + Q + T_x)(P + Q + T_y)}}
Ambos coeficientes miden la asociación monótona, sea o no lineal.
## Correlación parcial
Es la correlación entre los residuos de las regresiones lineales de x y de y sobre z:
= r_{xy.z} = \frac{r_{xy} - r_{xz} r_{yz}}{\sqrt{(1 - r_{xz}^2)(1 - r_{yz}^2)}}
Con k variables de control se resuelve con la inversa de la matriz de correlaciones, y los grados de libertad son n − 2 − k.
## Distancias
= \text{euclídea} = \sqrt{\sum_j (x_j - y_j)^2} \, \, \, \text{Manhattan} = \sum_j | x_j - y_j |
= \text{Chebychev} = \text{max}_j | x_j - y_j |
Con variables dicotómicas se definen los recuentos a (presencia en ambos), b y c (presencia en uno solo) y d (ausencia en ambos).
= \text{simple} = \frac{a + d}{a + b + c + d} \, \, \, \text{Jaccard} = \frac{a}{a + b + c} \, \, \, \text{Dice} = \frac{2a}{2a + b + c}
Jaccard y Dice no cuentan las ausencias compartidas. Son preferibles cuando la ausencia conjunta de un atributo no indica semejanza.
! Si las variables se miden en unidades distintas deben tipificarse, porque en otro caso predomina la de mayor varianza.
## Correlación canónica
Busca la combinación de las variables del primer conjunto, a'x, y la del segundo, b'y, con la mayor correlación posible. Las correlaciones canónicas al cuadrado son los autovalores de:
= R_{xx}^{-1} R_{xy} R_{yy}^{-1} R_{yx}
La lambda de Wilks contrasta que esa correlación y todas las que siguen son cero.
## Supuestos
- La significación de Pearson supone que las dos variables siguen una normal conjunta. Con muestras grandes, el contraste es robusto a su incumplimiento.
- El diagrama de dispersión es imprescindible, porque una sola observación extrema puede generar u ocultar una correlación.
## Resultados formales
P[Correlación entre rangos]: Sin empates, la correlación de Pearson entre los rangos es $r_S = 1 - \frac{6 \sum d_i^2}{n (n^2 - 1)}$, donde $d_i$ es la diferencia entre los dos rangos del caso i.
M: Los rangos de cada variable son una permutación de 1, …, n, con suma de cuadrados centrada $S = \frac{n (n^2 - 1)}{12}$. De $\sum d_i^2 = \sum (R_i - Q_i)^2 = 2 S - 2 \sum (R_i - \bar{R})(Q_i - \bar{Q})$ se despeja la suma de productos y se divide entre S.
P[Invariancia de la correlación canónica]: Las correlaciones canónicas no cambian al sustituir $\b{x}$ por $\b{A x} + \b{b}$ e $\b{y}$ por $\b{C y} + \b{d}$, con $\b{A}$ y $\b{C}$ invertibles.
M: El conjunto de combinaciones lineales de las componentes de $\b{A x} + \b{b}$, salvo constantes, es el mismo que el de las de $\b{x}$, y la correlación no depende de las constantes. El máximo se toma, pues, sobre el mismo conjunto.
P[Distancia de Jaccard]: $1 - \frac{a}{a + b + c}$ es una distancia entre conjuntos: cumple la desigualdad triangular.
> Pearson K. Note on regression and inheritance in the case of two parents. Proc R Soc Lond 1895;58:240-2.
> Spearman C. The proof and measurement of association between two things. Am J Psychol 1904;15:72-101.
> Kendall MG. A new measure of rank correlation. Biometrika 1938;30:81-93.
> Hotelling H. Relations between two sets of variates. Biometrika 1936;28:321-77.

@ax_reg|Regresión|autol lin step curv plsr log logs mnl plum probit nolin pond mc2 catr
## Regresión lineal
= y_i = β_0 + β_1 x_{i1} + … + β_p x_{ip} + ε_i
= \hat{β} = (X'X)^{-1} X'y \, \, \, Var(\hat{β}) = s^2 (X'X)^{-1}
= R^2 = 1 - \frac{SC_{\text{residual}}}{SC_{\text{total}}} \, \, \, R_{\text{ajustado}}^2 = 1 - (1 - R^2) \frac{n - 1}{n - p - 1}
$R^2$ no decrece al añadir predictores, aunque carezcan de relación con la respuesta; el corregido puede decrecer. Los supuestos se comprueban con los residuos: relación lineal, independencia, varianza constante y normalidad.
La colinealidad se mide con el factor de inflación de la varianza, donde Rⱼ² es el R² de la regresión de xⱼ con los demás predictores. El estadístico de Durbin-Watson contrasta la autocorrelación de primer orden de los residuos; toma valores próximos a 2 cuando es nula:
= VIF_j = \frac{1}{1 - R_j^2} \, \, \, DW = \frac{\sum_{i=2}^{n} (e_i - e_{i-1})^2}{\sum_{i=1}^{n} e_i^2}
La distancia de Cook mide el cambio del vector de coeficientes al eliminar un caso. hᵢ es el valor de influencia:
= D_i = \frac{e_i^2}{(p + 1) s^2} × \frac{h_i}{(1 - h_i)^2}
## Selección de predictores
Los métodos por pasos añaden o quitan variables según el valor p de F. El modelado automático compara modelos enteros con el criterio de Akaike corregido, donde k es el número de coeficientes:
= AIC_c = n \, \text{ln} \frac{SC_{\text{residual}}}{n} + 2k + \frac{2k(k + 1)}{n - k - 1}
! La selección y el contraste con los mismos datos producen valores p demasiado pequeños y coeficientes sesgados en valor absoluto. Si el objetivo es explicativo, las variables se fijan de antemano; si es predictivo, el modelo se valida en otra muestra.
## Estimación curvilínea
Los modelos linealizables se ajustan por mínimos cuadrados tras una transformación logarítmica:
= y = b_0 x^{b_1} \, \, \, y = b_0 e^{b_1 x} \, \, \, y = b_0 b_1^x \, \, \, y = e^{b_0 + b_1 / x}
Son los modelos potencia, exponencial, compuesto y S. Su R² se refiere a ln y, y no se puede comparar con el de los demás.
## Mínimos cuadrados parciales
Con un número elevado de predictores, o con predictores muy correlacionados, la matriz X'X es singular o está mal condicionada. El método construye un número reducido de factores t = Xw con la mayor covarianza posible con y, y hace la regresión con ellos. El VIP resume lo que aporta cada predictor en los A factores:
= VIP_j = \sqrt{\frac{p \sum_{a=1}^{A} SC_a w_{ja}^2}{\sum_{a=1}^{A} SC_a}}
SCₐ es la variación de y que explica el factor a. La media de los VIP² es 1, y de ahí el corte habitual.
## Logística binaria
= P(y = 1 | x) = \frac{1}{1 + e^{-(β_0 + β_1 x_1 + … + β_p x_p)}} \, \, \, OR_j = e^{β_j}
Se estima por máxima verosimilitud. Cada coeficiente se contrasta con Wald, (b / EE)², y el modelo entero con la razón de verosimilitudes, 2(ln L − ln L₀). Para el ajuste:
= R_{\text{Cox-Snell}}^2 = 1 - (\frac{L_0}{L})^{2/n} \, \, \, R_{\text{Nagelkerke}}^2 = \frac{R_{\text{Cox-Snell}}^2}{1 - L_0^{2/n}}
La prueba de Hosmer-Lemeshow agrupa los casos en diez grupos según su probabilidad y compara observados con esperados. Se suelen pedir al menos 10 sucesos por cada coeficiente.
## Multinomial y ordinal
La multinomial ajusta una ecuación por cada categoría frente a la de referencia. La ordinal usa las probabilidades acumuladas y una sola pendiente:
= \text{ln} \frac{P(y = k)}{P(y = K)} = β_{0k} + β_k' x \, \, \, \text{ln} \frac{P(y ≤ j)}{P(y > j)} = θ_j - β' x
La ordinal supone líneas paralelas: el efecto es el mismo en todos los cortes. La prueba de Brant lo comprueba.
## Probit
La proporción que responde a una dosis z sigue la distribución normal acumulada. La dosis mediana es la que hace 0 el predictor, y su intervalo se obtiene con el teorema de Fieller, que trata bien un cociente de dos estimaciones:
= P = Φ(a + b z) \, \, \, z_{50} = - \frac{a}{b}
Si el ajuste es deficiente, los errores estándar se multiplican por la raíz del factor de heterogeneidad, χ² / gl.
## Regresión no lineal
= \text{minimizar } S(θ) = \sum_{i=1}^{n} (y_i - f(x_i; θ))^2
El algoritmo de Levenberg-Marquardt corrige los valores iniciales en cada paso con J, la matriz de derivadas del modelo respecto a los parámetros:
= θ_{\text{nuevo}} = θ + (J'J + λ \text{diag}(J'J))^{-1} J' (y - f)
Con λ pequeño el método se aproxima al de Gauss-Newton y con λ grande, al descenso según el gradiente. La convergencia puede ser a un mínimo local, por lo que conviene repetir el ajuste con otros valores iniciales.
## Estimación ponderada
Si la varianza del error no es constante, cada caso se pondera con el inverso de su varianza. El programa supone Var(ε) ∝ zᵖ y elige la potencia p con la mayor verosimilitud:
= \hat{β} = (X'WX)^{-1} X'W y \, \, \, w_i = \frac{1}{z_i^p}
## Mínimos cuadrados en dos fases
Si un predictor x está relacionado con el error, su coeficiente está sesgado. Con instrumentos Z, relacionados con x y no con el error:
= \hat{X} = Z (Z'Z)^{-1} Z' X \, \, \, \hat{β} = (\hat{X}' X)^{-1} \hat{X}' y
La F de la primera fase debe superar 10. La prueba de Wu-Hausman contrasta la exogeneidad de los predictores, y la de Sargan, la validez conjunta de los instrumentos cuando su número supera al de predictores endógenos.
## Escalamiento óptimo (CATREG)
Asigna a las categorías las cuantificaciones que hacen máximo $R^2$, alternando dos pasos: estimar los coeficientes y volver a cuantificar las categorías, respetando el orden si la variable es ordinal. La importancia de Pratt reparte R² entre los predictores:
= \text{importancia}_j = \frac{β_j r_j}{R^2}
## Resultados formales
T[Estadístico AIC]: Sea $\hat{\b{θ}}$ el estimador de máxima verosimilitud de un modelo con k parámetros. En condiciones de regularidad, y si el modelo contiene la distribución verdadera, $-2 ℓ(\hat{\b{θ}}) + 2 k$ es un estimador asintóticamente insesgado de $-2 E[ℓ^*(\hat{\b{θ}})]$, donde $ℓ^*$ es la verosimilitud logarítmica de una muestra nueva del mismo tamaño.
M: Se esboza. Sea $\b{θ}_0$ el valor verdadero. Por el teorema de Wilks, $2 [ℓ(\hat{\b{θ}}) - ℓ(\b{θ}_0)]$ tiene esperanza asintótica k. En la muestra nueva, el desarrollo alrededor de $\b{θ}_0$ da $2 E[ℓ^*(\b{θ}_0) - ℓ^*(\hat{\b{θ}})] ≈ k$. Como $E[ℓ(\b{θ}_0)] = E[ℓ^*(\b{θ}_0)]$, la suma de ambos sesgos es $2 k$.
P[Estadístico de Durbin-Watson]: Si $r_1$ es la autocorrelación de primer orden de los residuos, $DW ≈ 2 (1 - r_1)$, y $0 ≤ DW ≤ 4$.
M: $\sum (e_t - e_{t-1})^2 = \sum e_t^2 + \sum e_{t-1}^2 - 2 \sum e_t e_{t-1}$. Los dos primeros términos difieren de $\sum e_t^2$ a lo sumo en un sumando. Para las cotas, $(e_t - e_{t-1})^2 ≤ 2 (e_t^2 + e_{t-1}^2)$.
P[Fieller]: Sean a y b estimadores normales de $α_0$ y $β_0$ con varianzas $v_{aa}$, $v_{bb}$ y covarianza $v_{ab}$. La región de confianza para $ρ = α_0 / β_0$ es el conjunto de valores ρ que cumplen $(a - ρ b)^2 ≤ z^2 (v_{aa} - 2 ρ v_{ab} + ρ^2 v_{bb})$.
M: $a - ρ b$ es normal con media $α_0 - ρ β_0 = 0$ y la varianza indicada, de modo que el cociente tipificado es una cantidad pivotal.
O: La región es un intervalo acotado sólo si b difiere significativamente de cero.
> Draper NR, Smith H. Applied regression analysis. 3.ª ed. Nueva York: Wiley; 1998.
> Hosmer DW, Lemeshow S, Sturdivant RX. Applied logistic regression. 3.ª ed. Hoboken: Wiley; 2013.
> McCullagh P. Regression models for ordinal data. J R Stat Soc B 1980;42:109-42.
> Finney DJ. Probit analysis. 3.ª ed. Cambridge: Cambridge University Press; 1971.
> Wold S, Sjöström M, Eriksson L. PLS-regression: a basic tool of chemometrics. Chemom Intell Lab Syst 2001;58:109-30.
> Marquardt DW. An algorithm for least-squares estimation of nonlinear parameters. J Soc Ind Appl Math 1963;11:431-41.
> Staiger D, Stock JH. Instrumental variables regression with weak instruments. Econometrica 1997;65:557-86.
> Hurvich CM, Tsai CL. Regression and time series model selection in small samples. Biometrika 1989;76:297-307.

@ax_lgl|Modelos loglineales|lgen llog lsel
## El modelo
El logaritmo del recuento esperado en cada casilla es una suma de efectos. Para tres variables, el modelo saturado es:
= \text{ln} m_{ijk} = μ + λ_i^A + λ_j^B + λ_k^C + λ_{ij}^{AB} + λ_{ik}^{AC} + λ_{jk}^{BC} + λ_{ijk}^{ABC}
Los términos de una variable reproducen sus totales. Los de dos son asociaciones. El de tres dice que la asociación entre dos cambia con la tercera. Quitar términos es suponer independencias:
- [A][B][C]: las tres son independientes.
- [AB][C]: A y B están asociadas, y C es independiente de ellas.
- [AC][BC]: A y B son independientes dentro de cada nivel de C (independencia condicional).
- [AB][AC][BC]: hay asociación en las tres parejas y es la misma en todos los niveles de la tercera.
En los modelos jerárquicos, si hay una interacción también están todos los efectos que contiene.
## Estimación y ajuste
Los recuentos esperados deben coincidir con los observados en los totales de los términos del modelo. Se obtienen con el ajuste proporcional iterativo, que ajusta sucesivamente la tabla a cada total marginal hasta la convergencia. El ajuste se mide con:
= G^2 = 2 \sum O \, \text{ln} \frac{O}{m} \, \, \, χ^2 = \sum \frac{(O - m)^2}{m}
Un valor p elevado indica que no hay evidencia de falta de ajuste. Dos modelos encajados se comparan con la diferencia de sus G², que tiene como grados de libertad la diferencia de los suyos.
## Modelo logit
Cuando una de las variables es la respuesta, el modelo loglineal que incluye la asociación completa entre los factores equivale a una regresión logística con factores:
= \text{ln} \frac{m_{1jk}}{m_{2jk}} = β_0 + β_j^B + β_k^C
La entropía y la concentración miden, de 0 a 1, cuánta de la dispersión de la respuesta explican los factores.
## Selección hacia atrás
Parte del modelo saturado. En cada paso quita el término de mayor orden cuya eliminación empeora menos G², mientras la significación sea mayor que la fijada.
## Supuestos
- Cada persona está en una sola casilla y los casos son independientes.
- Un número de casos de al menos cinco veces el de casillas y pocas frecuencias esperadas menores que 5.
- Las casillas vacías pueden impedir estimar algún efecto. La adición de 0,5 a cada una permite la estimación, con un ligero sesgo de las asociaciones hacia cero.
## Resultados formales
T[Máxima verosimilitud en modelos de Poisson]: Si $n_i ∼ \text{Poisson}(m_i)$ independientes, con $\ln \b{m} = \b{X β}$, las ecuaciones de verosimilitud son $\b{X}' \b{n} = \b{X}' \hat{\b{m}}$. La solución, si existe con todos los $\hat{m}_i > 0$, es única.
M: $ℓ(\b{β}) = \sum_i (n_i \b{x}_i' \b{β} - e^{\b{x}_i' \b{β}}) + \text{constante}$. Su gradiente es $\b{X}' (\b{n} - \b{m})$ y su matriz de segundas derivadas, $-\b{X}' \text{diag}(\b{m}) \b{X}$, definida negativa si $\b{X}$ tiene rango completo.
C: Los totales marginales que corresponden a los términos del modelo se reproducen exactamente, porque las columnas de $\b{X}$ son sus indicadores.
P[Partición de la desviación]: Si $M_0 ⊂ M_1$, $G^2(M_0) - G^2(M_1) = 2 \sum_i \hat{m}_i^{(1)} \ln \frac{\hat{m}_i^{(1)}}{\hat{m}_i^{(0)}} ≥ 0$.
M: La diferencia es $2 \sum n_i \ln (\hat{m}_i^{(1)} / \hat{m}_i^{(0)})$. El logaritmo del cociente es combinación lineal de las columnas de $\b{X}_1$, luego por las ecuaciones de verosimilitud $n_i$ se puede sustituir por $\hat{m}_i^{(1)}$.
> Bishop YMM, Fienberg SE, Holland PW. Discrete multivariate analysis: theory and practice. Cambridge (MA): MIT Press; 1975.
> Goodman LA. The multivariate analysis of qualitative data: interactions among multiple classifications. J Am Stat Assoc 1970;65:226-56.
> Deming WE, Stephan FF. On a least squares adjustment of a sampled frequency table when the expected marginal totals are known. Ann Math Stat 1940;11:427-44.
> Agresti A. Categorical data analysis. 3.ª ed. Hoboken: Wiley; 2013.

@ax_sup|Supervivencia|lt km cox coxt cif
## Funciones básicas
Sea T el tiempo hasta el suceso, S la función de supervivencia y h la función de riesgo:
= S(t) = P(T > t) \, \, \, h(t) = - \frac{d}{dt} \text{ln} S(t) \, \, \, S(t) = e^{-H(t)}
La censura debe ser no informativa: condicionado a seguir en riesgo en t, el tiempo hasta el suceso tiene la misma distribución en los sujetos censurados en t que en los que continúan en observación.
## Tablas de mortalidad
El tiempo se divide en intervalos. Los sujetos censurados en un intervalo contribuyen con medio intervalo de exposición:
= q_i = \frac{d_i}{n_i - c_i / 2} \, \, \, S_i = \prod_{j ≤ i} (1 - q_j)
## Kaplan-Meier
La curva sólo cambia cuando ocurre un suceso. El error estándar es el de Greenwood:
= \hat{S}(t) = \prod_{t_i ≤ t} (1 - \frac{d_i}{n_i}) \, \, \, EE(\hat{S}(t)) = \hat{S}(t) \sqrt{\sum_{t_i ≤ t} \frac{d_i}{n_i(n_i - d_i)}}
## Comparar curvas
En cada momento con sucesos se comparan los observados en un grupo con los esperados si las curvas fueran iguales, y se suman con un peso wᵢ:
= χ^2 = \frac{(\sum_i w_i (d_{1i} - E_{1i}))^2}{\sum_i w_i^2 V_i} \, \, \, E_{1i} = d_i \frac{n_{1i}}{n_i}
- Log-rank: w = 1. La más potente si los riesgos son proporcionales.
- Breslow: w = nᵢ. Da más peso a las diferencias tempranas.
- Tarone-Ware: w = √nᵢ. Intermedia.
## Regresión de Cox
= h(t | x) = h_0(t) e^{β_1 x_1 + … + β_p x_p} \, \, \, HR_j = e^{β_j}
La función $h_0(t)$ no se especifica. Los coeficientes hacen máxima la verosimilitud parcial, cuyo factor i-ésimo compara al sujeto que presenta el suceso con el conjunto de los que están en riesgo, $R(t_i)$:
= L(β) = \prod_{i} \frac{e^{β' x_i}}{\sum_{j ∈ R(t_i)} e^{β' x_j}}
Cuando varios sucesos coinciden, el método de Breslow usa el mismo denominador para todos y el de Efron lo reduce progresivamente. El segundo es más exacto cuando el número de empates es elevado.
El supuesto principal es que la razón de riesgos no cambie con el tiempo. Se comprueba con los residuos de Schoenfeld: la diferencia entre el valor de x en quien tuvo el suceso y la media de los que estaban en riesgo. Si tienen relación con el tiempo, el supuesto falla.
## Riesgos competitivos
Si otro suceso impide el de interés, 1 − Kaplan-Meier sobrestima la probabilidad. La incidencia acumulada suma, en cada momento, la probabilidad de seguir libre de cualquier suceso por la tasa del de interés:
= F_1(t) = \sum_{t_i ≤ t} \hat{S}(t_{i-1}) \frac{d_{1i}}{n_i}
S es aquí la supervivencia libre de los dos sucesos.
## Cox con covariables dependientes del tiempo
El riesgo en el momento t depende del valor de las covariables en ese momento:
= h(t | x) = h_0(t) e^{β x + γ x g(t)}
En la verosimilitud, cada vez que ocurre un evento se vuelve a calcular la covariable de todos los que siguen en riesgo. Con x·g(t), la razón de riesgos deja de ser constante: es e elevado a β + γ·g(t). Si γ = 0, se cumplen los riesgos proporcionales. Son habituales g(t) = ln(t) y un escalón, que vale 0 antes de un momento y 1 después.
! El valor de la covariable en t sólo puede depender de lo que ya se sabía en t. La clasificación de los sujetos por un hecho posterior introduce el sesgo de tiempo inmortal.
## Resultados formales
P[Media como integral]: Si $T ≥ 0$, $E(T) = \int_0^∞ S(t) \, dt$.
M: $T = \int_0^∞ I(T > t) \, dt$. Se toman esperanzas y, por el teorema de Tonelli, se intercambian con la integral.
P[Verosimilitud con censura]: Con censura no informativa, la verosimilitud de $(y_i, δ_i)$ es proporcional a $\prod_i h(y_i)^{δ_i} S(y_i)$.
M: Un suceso en $y_i$ contribuye con $f(y_i) = h(y_i) S(y_i)$ y una censura, con $S(y_i)$. Los factores que dependen de la distribución de la censura no contienen los parámetros.
P[Incidencia acumulada]: Con causas de riesgos $h_1, …, h_K$, y S la supervivencia global, $\sum_k F_k(t) = 1 - S(t)$. En cambio, si $S_k(t) = \exp(-\int_0^t h_k(u) \, du)$, $1 - S_k(t) ≥ F_k(t)$.
M: $\sum_k \int_0^t S(u) h_k(u) \, du = \int_0^t f(u) \, du = 1 - S(t)$. Para la segunda parte, $1 - S_k(t) = \int_0^t S_k(u) h_k(u) \, du$ y $S_k(u) ≥ S(u)$, porque $S = \prod_j S_j$.
> Kaplan EL, Meier P. Nonparametric estimation from incomplete observations. J Am Stat Assoc 1958;53:457-81.
> Mantel N. Evaluation of survival data and two new rank order statistics arising in its consideration. Cancer Chemother Rep 1966;50:163-70.
> Cox DR. Regression models and life-tables. J R Stat Soc B 1972;34:187-220.
> Grambsch PM, Therneau TM. Proportional hazards tests and diagnostics based on weighted residuals. Biometrika 1994;81:515-26.
> Fisher LD, Lin DY. Time-dependent covariates in the Cox proportional-hazards regression model. Annu Rev Public Health 1999;20:145-57.
> Putter H, Fiocco M, Geskus RB. Tutorial in biostatistics: competing risks and multi-state models. Stat Med 2007;26:2389-430.

@ax_st|Predicciones: series temporales|stm sta mct mca dese espe secu acf ccf
yₜ es el valor de la serie en el periodo t, s es el número de periodos de un ciclo y B, el retardo: B yₜ = yₜ₋₁. Una serie es estacionaria si su media, su varianza y sus autocorrelaciones no cambian con el tiempo.
## Autocorrelaciones
= r_k = \frac{\sum_{t=k+1}^{n} (y_t - \bar{y})(y_{t-k} - \bar{y})}{\sum_{t=1}^{n} (y_t - \bar{y})^2}
El error estándar, bajo la hipótesis de ruido blanco y bajo la de una media móvil de orden $k - 1$ (Bartlett), es:
= ee_k = \sqrt{\frac{n - k}{n(n + 2)}} \, \, \, ee_k = \sqrt{\frac{1}{n}(1 + 2 \sum_{l=1}^{k-1} r_l^2)}
La autocorrelación parcial de orden k es la que queda entre yₜ e yₜ₋ₖ al descontar los periodos intermedios. Se obtiene con las ecuaciones de Yule-Walker, que se resuelven con el algoritmo de Durbin y Levinson.
## Ljung-Box
= Q = n(n + 2) \sum_{k=1}^{K} \frac{r_k^2}{n - k}
Contrasta si las primeras K autocorrelaciones son cero. Sigue una chi-cuadrado con K grados de libertad, menos el número de parámetros si se aplica a los residuos de un modelo.
## Correlación cruzada
= r_{xy}(k) = \frac{\sum_t (x_t - \bar{x})(y_{t+k} - \bar{y})}{n s_x s_y}
Con k positivo, x precede a y. El error estándar, si no hay relación, es 1 / √(n − |k|).
## Descomposición estacional
La tendencia se calcula con una media móvil centrada de s periodos. Si s es par, los dos extremos pesan la mitad. Los factores estacionales son la media, para cada mes, de y/T en el modelo multiplicativo o de y − T en el aditivo, ajustados para que su media sea 1 o 0. La fuerza de la estacionalidad compara la varianza de lo irregular, I, con la de lo irregular y lo estacional juntos:
= F_s = 1 - \frac{Var(I)}{Var(E + I)}
## Análisis espectral
Toda serie finita se expresa como suma de funciones sinusoidales. El periodograma mide la variación que corresponde a la frecuencia f = j/n:
= I(f) = \frac{2}{n} |\sum_{t=1}^{n} (y_t - \bar{y}) e^{-2π i f t}|^2
La suma de los valores del periodograma es la suma de cuadrados de la serie. La densidad espectral es el periodograma suavizado con una ventana y dividido entre 4π.
## Suavizado exponencial
El nivel l, la tendencia b y el factor estacional e se actualizan en cada periodo con el error de la predicción, ε. En el modelo aditivo de Winters:
= \hat{y}_t = l_{t-1} + b_{t-1} + e_{t-s}
= l_t = l_{t-1} + b_{t-1} + α ε_t \, \, \, b_t = b_{t-1} + α γ ε_t \, \, \, e_t = e_{t-s} + δ(1 - α) ε_t
El modelo simple sólo tiene nivel. El de Holt añade la tendencia. En el de tendencia amortiguada, b se multiplica en cada paso por φ, menor que 1. El de Brown usa un solo parámetro para el nivel y la tendencia. En el multiplicativo, e multiplica en lugar de sumar. Los parámetros y los valores iniciales son los que hacen mínima la suma de ε².
## ARIMA
= φ(B) Φ(B^s) (1 - B)^d (1 - B^s)^D y_t = c + θ(B) Θ(B^s) ε_t
- p y P: cuántos valores anteriores influyen, en la parte corriente y en la estacional.
- d y D: cuántas veces se diferencia la serie para hacerla estacionaria.
- q y Q: cuántos errores anteriores influyen.
Con variables independientes, el modelo es una regresión cuyos errores siguen un ARIMA. Los parámetros se estiman por máxima verosimilitud exacta con el filtro de Kalman, que también admite valores perdidos. El programa escribe la media móvil con signo positivo: θ(B) = 1 + θ₁B + … Otros programas usan el signo contrario.
## Elección automática
Se hace una diferencia estacional si la fuerza de la estacionalidad pasa de 0,64, y diferencias corrientes mientras la prueba KPSS rechace que la serie sea estacionaria. Los órdenes se buscan paso a paso, con el menor AICc:
= AIC_c = -2 \text{ln} L + 2k + \frac{2k(k + 1)}{n - k - 1}
Entre los modelos ARIMA y los de suavizado se elige el de menor BIC normalizado, con k parámetros:
= BIC_n = \text{ln}(\frac{\sum ε_t^2}{n - k}) + k \frac{\text{ln} n}{n}
## Predicción e intervalos
La varianza del error crece con el horizonte h. Los pesos $ψ_j$ expresan la influencia de una perturbación sobre los valores futuros:
= Var(h) = σ^2 (1 + ψ_1^2 + … + ψ_{h-1}^2)
El intervalo no incluye la incertidumbre en la estimación de los parámetros, por lo que su cobertura es inferior a la nominal en series cortas.
## Medidas de ajuste
= MAPE = \frac{100}{n} \sum |\frac{y_t - \hat{y}_t}{y_t}| \, \, \, R_e^2 = 1 - \frac{\sum ε_t^2}{\sum (Δ y_t - \bar{Δ y})^2}
El R² estacionario, Rₑ², compara el modelo con uno que sólo suma cada periodo el cambio medio. El $R^2$ ordinario carece de interés en series con tendencia, porque es elevado para casi cualquier modelo.
## Modelos causales temporales
Cada serie se explica con su propio pasado y, si mejora el BIC, con el pasado de otras:
= y_t = c + \sum_{l=1}^{L} a_l y_{t-l} + \sum_j \sum_{l=1}^{L} b_{jl} x_{j,t-l} + ε_t
La prueba F de Granger contrasta si todos los b de una serie son cero. Las series entran de una en una, con todos sus retardos a la vez. Los intervalos de predicción se obtienen por simulación, con 400 réplicas de la evolución del sistema y residuos remuestreados.
## Resultados formales
T[Descomposición de Wold]: Todo proceso débilmente estacionario de media cero y no determinista se escribe de forma única como $X_t = \sum_{j=0}^{∞} ψ_j Z_{t-j} + V_t$, con $ψ_0 = 1$, $\sum ψ_j^2 < ∞$, $\{Z_t\}$ ruido blanco y $\{V_t\}$ determinista e incorrelacionado con $\{Z_t\}$.
P[Varianza del error de predicción]: En un proceso lineal causal con pesos $ψ_j$, el error de la predicción óptima a horizonte h tiene varianza $σ^2 \sum_{j=0}^{h-1} ψ_j^2$.
M: $X_{t+h} = \sum_{j≥0} ψ_j Z_{t+h-j}$. La predicción lineal óptima con la información hasta t conserva los términos con $j ≥ h$. El error es $\sum_{j=0}^{h-1} ψ_j Z_{t+h-j}$, suma de variables incorrelacionadas.
P[Ecuaciones de Yule-Walker]: En un proceso AR(p) causal, $ρ(k) = φ_1 ρ(k - 1) + … + φ_p ρ(k - p)$ para todo $k ≥ 1$.
M: Se multiplica $X_t = \sum_i φ_i X_{t-i} + Z_t$ por $X_{t-k}$ y se toman esperanzas. Por la causalidad, $E(Z_t X_{t-k}) = 0$. Se divide entre $γ(0)$.
T[Parseval]: Con n impar, la suma de los valores del periodograma en las frecuencias de Fourier $j / n$, $j = 1, …, \frac{n - 1}{2}$, es $\sum_t (x_t - \bar{x})^2$.
M: Las funciones seno y coseno en dichas frecuencias, con la constante, forman una base ortogonal de $ℝ^n$. Es el teorema de Pitágoras para las proyecciones sobre los subespacios de dimensión 2 de cada frecuencia.
> Box GEP, Jenkins GM, Reinsel GC, Ljung GM. Time series analysis: forecasting and control. 5.ª ed. Hoboken: Wiley; 2015.
> Ljung GM, Box GEP. On a measure of lack of fit in time series models. Biometrika 1978;65:297-303.
> Winters PR. Forecasting sales by exponentially weighted moving averages. Manage Sci 1960;6:324-42.
> Gardner ES. Exponential smoothing: the state of the art. J Forecast 1985;4:1-28.
> Kwiatkowski D, Phillips PCB, Schmidt P, Shin Y. Testing the null hypothesis of stationarity against the alternative of a unit root. J Econom 1992;54:159-78.
> Hyndman RJ, Khandakar Y. Automatic time series forecasting: the forecast package for R. J Stat Softw 2008;27(3):1-22.
> Granger CWJ. Investigating causal relations by econometric models and cross-spectral methods. Econometrica 1969;37:424-38.
> Bernal JL, Cummins S, Gasparrini A. Interrupted time series regression for the evaluation of public health interventions: a tutorial. Int J Epidemiol 2017;46:348-55.

@ax_per|Valores perdidos e imputación múltiple|mva mia mii mir
## Mecanismos
Sea R la matriz que indica qué datos se han observado. Los datos faltan completamente al azar (MCAR) si R no depende de nada, y al azar (MAR) si sólo depende de lo observado:
= \text{MCAR: } P(R | Y) = P(R) \, \, \, \text{MAR: } P(R | Y) = P(R | Y_{obs})
Con MAR, EM y la imputación múltiple dan resultados válidos si el modelo es correcto. Con MNAR hay que suponer cómo se pierden los datos.
## Método EM
Supone una normal multivariante y repite dos pasos hasta que las estimaciones no cambian:
- Paso E: con las medias y covarianzas actuales, se calcula el valor esperado de cada dato que falta y de sus cuadrados y productos, a partir de lo observado en ese caso.
- Paso M: con esos valores se vuelven a calcular las medias y las covarianzas.
Al valor esperado de los productos se le suma la covarianza residual. Este término lo distingue de la imputación por regresión, que infraestima las varianzas.
## Prueba de Little
Compara las medias de cada patrón j, con nⱼ casos, con las que se esperan según EM:
= d^2 = \sum_j n_j (\bar{y}_j - μ_j)' Σ_j^{-1} (\bar{y}_j - μ_j)
Con datos MCAR sigue una chi-cuadrado. Los grados de libertad son la suma de las variables observadas en cada patrón menos el total de variables.
## Ecuaciones encadenadas
Se empieza con valores al azar de entre los observados. Después, cada variable incompleta se predice con todas las demás, y sus valores perdidos se sustituyen por extracciones aleatorias de la distribución predictiva. Un ciclo completo de todas las variables constituye una iteración.
- Regresión lineal: se sortean los coeficientes y la varianza de su distribución posterior, y se añade un error normal.
- Emparejamiento por la media predicha: se ajusta el modelo en una remuestra de los casos observados. Para cada valor perdido se identifican los 5 casos con la predicción más próxima y se toma el valor observado de uno de ellos, elegido al azar. Los valores imputados pertenecen siempre al conjunto de los observados.
- Regresión logística: se sortean los coeficientes y después la categoría, según las probabilidades. Una penalización muy pequeña asegura la existencia del estimador en caso de separación completa.
## Reglas de Rubin
Q es el resultado en cada una de las m copias, y U, el cuadrado de su error estándar:
= \bar{Q} = \frac{1}{m} \sum Q_i \, \, \, B = \frac{\sum (Q_i - \bar{Q})^2}{m - 1} \, \, \, T = \bar{U} + (1 + \frac{1}{m}) B
El estadístico Q̄ / √T se compara con una t de Student cuyos grados de libertad, según Barnard y Rubin, combinan los de la imputación y los que habría sin datos perdidos, ν₀:
= λ = \frac{(1 + 1/m) B}{T} \, \, \, ν_m = \frac{m - 1}{λ^2} \, \, \, ν_{obs} = \frac{ν_0 + 1}{ν_0 + 3} ν_0 (1 - λ) \, \, \, \frac{1}{ν} = \frac{1}{ν_m} + \frac{1}{ν_{obs}}
Con r = (1 + 1/m)B / Ū, la fracción de información perdida y la eficacia de usar m copias en lugar de infinitas son:
= FIP = \frac{r + 2 / (ν + 3)}{r + 1} \, \, \, ER = \frac{1}{1 + FIP / m}
## Resultados formales
P[Inconsistencia del análisis de casos completos]: Si la probabilidad de observar Y depende de una variable X siempre observada, $E(Y | R = 1) = \frac{E[Y π(X)]}{E[π(X)]}$, con $π(X) = P(R = 1 | X)$. Coincide con $E(Y)$ si y sólo si $\Cov(Y, π(X)) = 0$.
M: Con MAR, $E(Y R) = E[E(Y | X) π(X)] = E[Y π(X)]$, y $P(R = 1) = E[π(X)]$. La diferencia $E(Y | R = 1) - E(Y)$ es $\Cov(Y, π(X)) / E[π(X)]$.
P[Ponderación por la inversa de la probabilidad]: Con MAR y $π(X) > 0$, $E[\frac{R Y}{π(X)}] = E(Y)$.
M: Se condiciona a X: $E[\frac{R Y}{π(X)} | X] = \frac{π(X) E(Y | X)}{π(X)} = E(Y | X)$, y se toma la esperanza.
P[Eficiencia]: La varianza de la estimación con m imputaciones, relativa a la de infinitas, es aproximadamente $1 + \frac{γ}{m}$, donde γ es la fracción de información perdida.
M: $T_m = \bar{U} + B + \frac{B}{m}$ y $T_∞ = \bar{U} + B$. El cociente es $1 + \frac{1}{m} · \frac{B}{\bar{U} + B}$, y $γ ≈ \frac{B}{\bar{U} + B}$.
> Rubin DB. Inference and missing data. Biometrika 1976;63:581-92.
> Dempster AP, Laird NM, Rubin DB. Maximum likelihood from incomplete data via the EM algorithm. J R Stat Soc B 1977;39:1-38.
> Little RJA. A test of missing completely at random for multivariate data with missing values. J Am Stat Assoc 1988;83:1198-202.
> Rubin DB. Multiple imputation for nonresponse in surveys. Nueva York: Wiley; 1987.
> Barnard J, Rubin DB. Small-sample degrees of freedom with multiple imputation. Biometrika 1999;86:948-55.
> van Buuren S. Multiple imputation of discrete and continuous data by fully conditional specification. Stat Methods Med Res 2007;16:219-42.
> White IR, Royston P, Wood AM. Multiple imputation using chained equations: issues and guidance for practice. Stat Med 2011;30:377-99.

@ax_cc|Control de calidad|cc pare
## Medias y rangos
Con subgrupos de n medidas, la desviación del proceso se estima con la variación dentro de los subgrupos. Si W es un rango y s, una desviación estándar:
= \hat{σ} = \frac{\bar{W}}{d_2} \, \, \, \hat{σ} = \frac{\bar{s}}{c_4} \, \, \, \text{límites de las medias: } \bar{\bar{x}} ± \frac{3 \hat{σ}}{\sqrt{n}}
d₂, d₃ y c₄ son la media del rango, su desviación y la media de s en muestras de una normal con σ = 1. Los límites de los rangos son (d₂ ± 3d₃)σ, y los de las desviaciones, (c₄ ± 3√(1 − c₄²))σ. Si los subgrupos tienen tamaños distintos, se combinan ponderando por su precisión y los límites cambian de un punto a otro.
## Valores individuales
Con una sola medida por periodo, la variación se estima con los rangos móviles, que son las diferencias en valor absoluto entre medidas seguidas:
= \hat{σ} = \frac{\bar{MR}}{1,128} \, \, \, \text{límites: } \bar{x} ± 3 \hat{σ} \, \, \, LCS_{MR} = 3,267 \bar{MR}
## Recuentos y proporciones
= p: \, \bar{p} ± 3 \sqrt{\frac{\bar{p}(1 - \bar{p})}{n_i}} \, \, \, u: \, \bar{u} ± 3 \sqrt{\frac{\bar{u}}{a_i}} \, \, \, c: \, \bar{c} ± 3 \sqrt{\bar{c}}
nᵢ es el número de casos y aᵢ, la exposición de cada punto. Los gráficos p y np suponen una distribución binomial; los u y c, una de Poisson. Con menos de unos 5 sucesos esperados por punto, los límites son poco fiables. Con denominadores muy grandes es frecuente la sobredispersión respecto al modelo, que produce un exceso de puntos fuera de los límites.
## Reglas
Un punto fuera de 3σ aparece por azar 27 veces de cada 10 000. Las demás reglas detectan cambios más pequeños: rachas a un lado, series que suben o bajan, alternancia, o demasiados puntos lejos o cerca de la línea central. Cada regla que se añade aumenta las falsas alarmas.
## Capacidad
= C_p = \frac{LSE - LIE}{6 \hat{σ}} \, \, \, C_{pk} = \text{min}(\frac{LSE - \bar{x}}{3 \hat{σ}}; \frac{\bar{x} - LIE}{3 \hat{σ}})
= C_{pm} = \frac{LSE - LIE}{6 \sqrt{s^2 + (\bar{x} - O)^2}}
Cp mira sólo la variación; Cpk, también si el proceso está centrado; Cpm, la distancia al objetivo O. Pp y Ppk son iguales, pero con la desviación total en lugar de la de dentro de los subgrupos. Suponen un proceso estable y aproximadamente normal.
## Pareto
Las causas se ordenan de mayor a menor frecuencia y se dibuja el porcentaje acumulado. La regla del 80 % es meramente orientativa.
## Resultados formales
P[Potencia de un gráfico de medias]: Si la media del proceso pasa de $μ_0$ a $μ_0 + δ σ$, la probabilidad de señal en cada subgrupo de tamaño n es $1 - β = Φ(-3 + δ \sqrt{n}) + Φ(-3 - δ \sqrt{n})$, y el número medio de subgrupos hasta la señal, $\frac{1}{1 - β}$.
M: $\bar{X} ∼ N(μ_0 + δ σ, σ^2 / n)$. Se tipifican los límites $μ_0 ± 3 σ / \sqrt{n}$. El tiempo hasta la primera señal es geométrico.
C: Con $n = 5$ y $δ = 1$, la probabilidad de señal es 0,22 y se necesitan 4,5 subgrupos de media.
P[Sesgo de la desviación estándar]: En una población normal, $E(S) = c_4 σ$, con $c_4 = \sqrt{\frac{2}{n - 1}} \frac{Γ(n/2)}{Γ((n - 1)/2)}$.
M: $(n - 1) S^2 / σ^2 ∼ χ_{n-1}^2$ y, si $V ∼ χ_ν^2$, $E(\sqrt{V}) = \sqrt{2} \frac{Γ((ν + 1)/2)}{Γ(ν/2)}$, por integración directa de la densidad.
> Shewhart WA. Economic control of quality of manufactured product. Nueva York: Van Nostrand; 1931.
> Nelson LS. The Shewhart control chart: tests for special causes. J Qual Technol 1984;16:237-9.
> Benneyan JC, Lloyd RC, Plsek PE. Statistical process control as a tool for research and healthcare improvement. Qual Saf Health Care 2003;12:458-64.
> Montgomery DC. Introduction to statistical quality control. 8.ª ed. Hoboken: Wiley; 2019.
`],['Anexos: encuestas, simulación, territorio y campañas',String.raw`
@ax_mc|Muestras complejas: selección y estimación|csm csp csf csd csr
## Selección
La probabilidad de que un caso salga elegido es el producto de las de cada etapa, y su peso, el inverso. En un estrato con N unidades de las que se eligen n:
- Aleatorio simple y sistemático: la probabilidad es n / N. En el sistemático se elige al azar un arranque y se toma una unidad cada N / n filas. Si el orden de las filas tiene un ciclo que coincide con ese salto, la varianza del estimador puede ser muy elevada.
- Proporcional al tamaño: la probabilidad es n·zᵢ / Σz, donde z es el tamaño. Las unidades cuya probabilidad superaría 1 se incluyen con certeza, y el resto se reparte entre las demás. Las unidades se ordenan al azar y después se eligen de forma sistemática sobre los tamaños acumulados.
Con probabilidades proporcionales al tamaño en la primera etapa y el mismo número de casos en cada conglomerado en la segunda, todos los pesos de un estrato son casi iguales.
## Estimaciones
Con el peso wᵢ de cada caso, el total y la media de la población se estiman así:
= \hat{Y} = \sum_i w_i y_i \, \, \, \hat{R} = \frac{\sum_i w_i y_i}{\sum_i w_i x_i} \, \, \, \bar{y} = \frac{\sum_i w_i y_i}{\sum_i w_i}
La media es una razón en la que x vale 1. Un porcentaje es la media de una variable con ceros y unos.
## Varianza
La media es un cociente, y su varianza no tiene fórmula exacta. Se sustituye por su aproximación lineal (linealización de Taylor). A cada caso le corresponde una contribución:
= z_i = \frac{w_i (y_i - \hat{R} x_i)}{\sum_j w_j x_j}
Se suman las contribuciones de cada unidad primaria j del estrato h, y se calcula su varianza dentro del estrato:
= \text{Var} = \sum_h (1 - f_h) \frac{n_h}{n_h - 1} \sum_j (z_{hj} - \bar{z}_h)^2
nₕ es el número de unidades primarias del estrato, y fₕ, la fracción de ellas que se eligió. Sin la variable de la corrección por población finita, fₕ es 0 y el cálculo equivale a suponer que la primera etapa se hizo con reposición. La variabilidad de las etapas posteriores queda recogida en dichas sumas, por lo que basta con especificar la primera etapa.
Si un estrato tiene una sola unidad primaria, su variación se mide respecto de la media de todos los estratos.
## Subpoblaciones
En un subgrupo, los casos de fuera tienen contribución 0, pero sus unidades primarias se siguen contando. Al filtrar los datos se perdería que el tamaño del subgrupo en la muestra también es aleatorio.
## Intervalos
Se usa la t de Student con tantos grados de libertad como unidades primarias menos estratos. En los porcentajes, el intervalo se calcula en la escala logit y se transforma, de modo que está siempre contenido entre 0 y 100 %:
= \text{ln} \frac{p}{1 - p} ± t \frac{\text{EE}(p)}{p (1 - p)}
## Efecto del diseño
Es la varianza obtenida dividida por la que tendría una muestra aleatoria simple con el mismo número de casos, s² / n. La parte debida sólo a la desigualdad de los pesos se aproxima con la fórmula de Kish:
= \text{Efecto de los pesos} = \frac{n \sum w_i^2}{(\sum w_i)^2}
## Resultados formales
P[Muestreo sistemático]: Si $N = n k$ y se elige con igual probabilidad un arranque entre 1 y k, la media de la muestra es insesgada para $\bar{Y}$, y su varianza es $\frac{σ_y^2}{n} [1 + (n - 1) ρ_w]$, donde $σ_y^2$ es la varianza poblacional y $ρ_w$ la correlación intraclase entre unidades de una misma muestra sistemática.
M: La muestra es un único conglomerado elegido entre k. La esperanza de su media es el promedio de las k medias, que es $\bar{Y}$. La varianza se obtiene como la de la media de n variables con varianza común $σ_y^2$ y correlación $ρ_w$.
O: Con una sola muestra sistemática no existe un estimador insesgado de la varianza. En la práctica se trata como aleatoria simple.
P[Muestreo proporcional al tamaño]: Si $π_i = n z_i / Z$ y la variable es exactamente proporcional al tamaño, $y_i = c z_i$, el estimador de Horvitz-Thompson tiene varianza nula.
M: $\hat{t} = \sum_{i ∈ s} \frac{c z_i Z}{n z_i} = c Z$, que es constante e igual al total.
P[Pérdida por pesos desiguales]: Si las observaciones son incorrelacionadas con varianza común, $\frac{\Var(\bar{y}_w)}{σ^2 / n} = \frac{n \sum w_i^2}{(\sum w_i)^2} = 1 + CV(w)^2$, con el coeficiente de variación calculado con divisor n.
M: $\Var(\bar{y}_w) = σ^2 \frac{\sum w_i^2}{(\sum w_i)^2}$, y $\frac{1}{n} \sum w_i^2 = \bar{w}^2 (1 + CV^2)$.
> Kish L. Survey sampling. Nueva York: Wiley; 1965.
> Hartley HO, Rao JNK. Sampling with unequal probabilities and without replacement. Ann Math Stat 1962;33:350-74.
> Binder DA. On the variances of asymptotically normal estimators from complex surveys. Int Stat Rev 1983;51:279-92.
> Lumley T. Analysis of complex survey samples. J Stat Softw 2004;9(8):1-19.

@ax_mcm|Muestras complejas: pruebas y modelos|cst csg csl cso csx
## Independencia en tablas
Con las proporciones estimadas p de cada casilla se calcula el estadístico de Pearson como si fuera una muestra simple de n casos:
= X^2 = n \sum_i \sum_j \frac{(p_{ij} - p_{i+} p_{+j})^2}{p_{i+} p_{+j}}
Con este diseño ya no sigue una chi-cuadrado, sino una suma de chi-cuadrados ponderada por los efectos del diseño generalizados, δ. Son los autovalores de la matriz que compara la covarianza real de las casillas con la de una muestra simple. La corrección de segundo orden de Rao y Scott usa su media y su dispersión:
= F = \frac{X^2}{\sum δ_k} \, \, \, ν = \frac{(\sum δ_k)^2}{\sum δ_k^2}
F se compara con una distribución F con ν y ν·gl grados de libertad, donde gl son los del diseño.
## Coeficientes de los modelos
Los coeficientes son los que hacen máxima la verosimilitud ponderada, o mínima la suma de cuadrados ponderada. Estiman lo que se obtendría al ajustar el modelo a toda la población:
= \sum_i w_i u_i(β) = 0
uᵢ es la puntuación del caso i: la derivada de su verosimilitud. En la regresión lineal y en la logística es xᵢ(yᵢ − ŷᵢ).
## Errores estándar
Los errores estándar del modelo clásico no son válidos, porque suponen observaciones independientes. Se usa el estimador sándwich:
= \text{Var}(\hat{β}) = H^{-1} \, G \, H^{-1}
H es la matriz de información ponderada y G, la covarianza de la suma de puntuaciones, calculada por estratos y unidades primarias con la fórmula del anexo anterior. El estimador tiene en cuenta la correlación dentro de los conglomerados y es consistente aunque la varianza no sea constante.
## Contrastes
Cada coeficiente se contrasta con una t con los grados de libertad del diseño. Un efecto con k parámetros, con el estadístico de Wald ajustado:
= W = \hat{β}' \, V^{-1} \, \hat{β} \, \, \, F = \frac{gl - k + 1}{k \, gl} W
F tiene k y gl − k + 1 grados de libertad. Por eso el modelo no puede tener más parámetros que grados de libertad el diseño.
## Particularidades
- Regresión ordinal: probabilidades proporcionales, logit P(Y ≤ k) = θₖ − xβ. Hay un umbral por cada corte y un solo coeficiente por variable.
- Regresión de Cox: verosimilitud parcial ponderada, con el método de Breslow para los empates. La contribución de cada caso es su residuo de puntuación, que incluye los momentos en los que estuvo en riesgo.
- Pseudo R cuadrado: se calcula con la verosimilitud ponderada, con los pesos ajustados para que sumen el número de casos.
## Resultados formales
P[Forma cuadrática de normales]: Si $\b{Z} ∼ N(0, \b{V})$ y $\b{A}$ es simétrica, $\b{Z}' \b{A Z}$ tiene la distribución de $\sum δ_i W_i$, con $W_i ∼ χ_1^2$ independientes y $δ_i$ los valores propios de $\b{A V}$. Su media es $\sum δ_i$ y su varianza, $2 \sum δ_i^2$.
M: Con $\b{Z} = \b{V}^{1/2} \b{U}$ y $\b{U} ∼ N(0, \b{I})$, la forma es $\b{U}' \b{V}^{1/2} \b{A} \b{V}^{1/2} \b{U}$. Se diagonaliza la matriz simétrica central, que tiene los mismos valores propios no nulos que $\b{A V}$.
C[Corrección de segundo orden]: Al igualar la media y la varianza a las de $c \, χ_ν^2$, se obtiene $c = \frac{\sum δ_i^2}{\sum δ_i}$ y $ν = \frac{(\sum δ_i)^2}{\sum δ_i^2}$.
P[Estimador sándwich]: Sea $\hat{\b{β}}$ la solución de $\sum w_i \b{u}_i(\b{β}) = 0$. Su covarianza asintótica es $\b{H}^{-1} \b{G} \b{H}^{-1}$, con $\b{H}$ la derivada, con signo cambiado, de la suma de puntuaciones y $\b{G}$ la covarianza de dicha suma.
M: El desarrollo de primer orden da $0 = \sum w_i \b{u}_i(\hat{\b{β}}) ≈ \sum w_i \b{u}_i(\b{β}) - \b{H} (\hat{\b{β}} - \b{β})$, de donde $\hat{\b{β}} - \b{β} ≈ \b{H}^{-1} \sum w_i \b{u}_i(\b{β})$.
> Rao JNK, Scott AJ. On chi-squared tests for multiway contingency tables with cell proportions estimated from survey data. Ann Stat 1984;12:46-60.
> Binder DA. On the variances of asymptotically normal estimators from complex surveys. Int Stat Rev 1983;51:279-92.
> Binder DA. Fitting Cox's proportional hazards models from survey data. Biometrika 1992;79:139-47.
> Lumley T. Complex surveys: a guide to analysis using R. Hoboken: Wiley; 2010.

@ax_sim|Simulación y ajuste de distribuciones|simu ajd
## El método
Si el resultado es Y = g(X₁, …, Xₘ) y las entradas X tienen distribuciones conocidas, se sortean B conjuntos de valores y se calcula Y en cada uno. La media de esos resultados se acerca al valor esperado de Y cuando B crece, con un error de s / √B, sean cuantas sean las entradas.
Los intervalos son los percentiles de los valores simulados: con el 95 %, los percentiles 2,5 y 97,5.
## Generación de valores aleatorios
El generador produce números seudoaleatorios U con distribución uniforme en (0, 1), determinados por la semilla. Para casi todas las distribuciones se aplica la inversa de su función de distribución:
= X = F^{-1}(U)
La gamma se genera con el método de Marsaglia y Tsang; la beta, con dos gammas; y la binomial negativa, como una Poisson cuya media sigue una gamma.
## De la media y la desviación a los parámetros
Las distribuciones gamma y lognormal se especifican mediante su media m y su desviación estándar s:
= \text{Gamma: } k = \frac{m^2}{s^2} \, \, \, θ = \frac{s^2}{m}
= \text{Lognormal: } σ^2 = \text{ln}(1 + \frac{s^2}{m^2}) \, \, \, μ = \text{ln} \, m - \frac{σ^2}{2}
## Entradas relacionadas
Con cor(a; b) se sortean valores de una normal multivariante con esa correlación. Después se pasan a uniformes con la función de distribución normal y a cada distribución con su inversa (cópula gaussiana). La correlación indicada es la de las normales: la de las entradas finales es muy parecida, pero no idéntica si son asimétricas.
## Influencia de las entradas
Es la correlación de Spearman entre los valores sorteados de cada entrada y el resultado. Mide la asociación monótona y no detecta efectos no monótonos.
## Ajuste de distribuciones
Los parámetros se estiman por máxima verosimilitud, y las distribuciones se comparan con el criterio de Akaike. Si k es el número de parámetros y L, la verosimilitud máxima:
= \text{AIC} = 2 k - 2 \, \text{ln} \, L
La distancia de Kolmogórov-Smirnov es la mayor separación entre la función de distribución de los datos y la ajustada. No se acompaña de valor p, porque la distribución tabulada no es válida cuando los parámetros se estiman con los mismos datos.
Las verosimilitudes de distribuciones continuas y discretas no son comparables. Con valores enteros y pocos distintos, sólo se prueban las discretas: Poisson, binomial negativa y Bernoulli.
## Resultados formales
P[Parámetros de la distribución lognormal]: Si $\ln X ∼ N(μ, σ^2)$, entonces $E(X) = e^{μ + σ^2 / 2}$ y $\Var(X) = E(X)^2 (e^{σ^2} - 1)$. Recíprocamente, dadas la media m y la desviación estándar s, $σ^2 = \ln(1 + s^2 / m^2)$ y $μ = \ln m - σ^2 / 2$.
M: $E(X^k) = E(e^{k Y})$ con $Y ∼ N(μ, σ^2)$, que es $e^{k μ + k^2 σ^2 / 2}$. Se toman $k = 1$ y $k = 2$ y se despeja.
P[Dependencia en la cópula normal]: Si $(X_1, X_2)$ tiene cópula normal de correlación ρ y marginales continuas, su coeficiente de Spearman es $\frac{6}{π} \text{arcsen} \frac{ρ}{2}$, sean cuales sean las marginales.
M: Los rangos son invariantes por transformaciones crecientes, luego basta considerar la normal bivariante. $ρ_S = 12 E[Φ(X_1) Φ(X_2)] - 3$, y $E[Φ(X_1) Φ(X_2)] = P(Z_1 ≤ X_1, Z_2 ≤ X_2)$ con $Z_1, Z_2$ normales independientes. Las variables $\frac{Z_i - X_i}{\sqrt{2}}$ tienen correlación $ρ / 2$, y la probabilidad de un cuadrante es $\frac{1}{4} + \frac{1}{2 π} \text{arcsen} \frac{ρ}{2}$.
P[Número de simulaciones]: Para estimar una probabilidad p con error menor que e y confianza $1 - α$ se necesitan $B ≥ z_{1-α/2}^2 \, p (1 - p) / e^2$ simulaciones.
> Metropolis N, Ulam S. The Monte Carlo method. J Am Stat Assoc 1949;44:335-41.
> Marsaglia G, Tsang WW. A simple method for generating gamma variables. ACM Trans Math Softw 2000;26:363-72.
> Briggs AH, Weinstein MC, Fenwick EAL, Karnon J, Sculpher MJ, Paltiel AD. Model parameter estimation and uncertainty analysis. Med Decis Making 2012;32:722-32.
> Akaike H. A new look at the statistical model identification. IEEE Trans Automat Contr 1974;19:716-23.

@ax_esp|Modelado espacial|mor espr
## La matriz de vecindad
W tiene un peso wᵢⱼ por cada pareja de zonas: 1 / vᵢ si j es una de las vᵢ vecinas de i, y 0 si no lo es. Cada fila suma 1, así que Wy es la media de y en las vecinas de cada zona.
Dos zonas se tocan si comparten al menos un punto de su contorno. La distancia se mide entre los centros de las zonas, en kilómetros sobre la esfera si las coordenadas son longitud y latitud. La vecindad es siempre recíproca.
## I de Moran y C de Geary
Con zᵢ = yᵢ − ȳ y S₀, la suma de todos los pesos:
= I = \frac{n}{S_0} \frac{\sum_i \sum_j w_{ij} z_i z_j}{\sum_i z_i^2} \, \, \, C = \frac{n - 1}{2 S_0} \frac{\sum_i \sum_j w_{ij} (y_i - y_j)^2}{\sum_i z_i^2}
Sin relación espacial, la media de I es −1 / (n − 1) y la de C es 1. La z usa la varianza de I bajo aleatorización, que tiene en cuenta la forma de la distribución de los datos.
La significación por permutación reparte los valores al azar entre las zonas B veces. Si en g de ellas I es al menos tan extrema como la observada:
= p = \frac{g + 1}{B + 1}
En el diagrama de Moran, la pendiente de la recta es la I.
## Agrupaciones locales
= I_i = \frac{z_i}{m_2} \sum_j w_{ij} z_j \, \, \, m_2 = \frac{\sum z_i^2}{n}
La media de las Iᵢ es la I global. La significación se obtiene dejando fijo el valor de la zona y repartiendo los demás. Se da bilateral, como el doble de la cola menor.
## Pruebas en los residuos
Tras la regresión lineal se calcula la I de Moran de los residuos, con la media y la varianza que le corresponden a unos residuos, y no a una variable cualquiera. Las pruebas del multiplicador de Lagrange contrastan un tipo concreto de dependencia, con s² = e′e / n:
= LM_{error} = \frac{(e' W e / s^2)^2}{T} \, \, \, LM_{retardo} = \frac{(e' W y / s^2)^2}{J}
= T = \text{tr}(W'W + W^2) \, \, \, J = \frac{(WXb)' M (WXb)}{s^2} + T
M es la matriz que da los residuos de la regresión. Las versiones robustas descuentan de cada prueba lo que se debe al otro tipo de dependencia. Todas siguen una chi-cuadrado con 1 grado de libertad.
## Modelos
= \text{Retardo: } y = ρ W y + X β + ε
= \text{Error: } y = X β + u \, \, \, u = λ W u + ε
Se ajustan por máxima verosimilitud. En el de retardo:
= \text{ln} \, L = - \frac{n}{2} \text{ln}(2 π σ^2) + \sum_i \text{ln}(1 - ρ ω_i) - \frac{e'e}{2 σ^2}
Las ωᵢ son los autovalores de W. El segundo término no aparece en el criterio de mínimos cuadrados; su omisión produce una sobrestimación de ρ.
## Efectos en el modelo de retardo
Al despejar y aparece (I − ρW)⁻¹: el cambio en una zona se transmite a sus vecinas, de éstas a las suyas, y así sucesivamente. El efecto directo es βₖ por la media de la diagonal de esa matriz; el total, con todas las zonas conectadas:
= \text{Efecto total} = \frac{β_k}{1 - ρ}
El indirecto es la diferencia entre los dos. En el modelo de error, los coeficientes se leen como en una regresión lineal.
## Resultados formales
P[Correlación inducida por el modelo de retardo]: Si $\b{y} = (\b{I} - ρ \b{W})^{-1} (\b{X β} + \b{ε})$, $\Cov(\b{y}) = σ^2 [(\b{I} - ρ \b{W})' (\b{I} - ρ \b{W})]^{-1}$.
M: $\Cov(\b{B ε}) = σ^2 \b{B B}'$ con $\b{B} = (\b{I} - ρ \b{W})^{-1}$, y $\b{B B}' = [(\b{B}^{-1})' \b{B}^{-1}]^{-1}$.
P[Serie de Neumann]: Si $\b{W}$ está estandarizada por filas y $|ρ| < 1$, $(\b{I} - ρ \b{W})^{-1} = \b{I} + ρ \b{W} + ρ^2 \b{W}^2 + …$
M: En la norma del máximo de las sumas por filas, $||\b{W}|| = 1$, luego $||ρ \b{W}|| = |ρ| < 1$ y la serie geométrica converge. Al multiplicarla por $\b{I} - ρ \b{W}$ se obtiene $\b{I}$.
O: El término $ρ^k \b{W}^k$ es el efecto que se transmite por caminos de k pasos entre zonas vecinas.
P[Jacobiano]: El logaritmo de la verosimilitud del modelo de retardo contiene el término $\ln |\b{I} - ρ \b{W}| = \sum_i \ln(1 - ρ ω_i)$, con $ω_i$ los valores propios de $\b{W}$.
M: Es el determinante de la transformación $\b{ε} = (\b{I} - ρ \b{W}) \b{y} - \b{X β}$. Los valores propios de $\b{I} - ρ \b{W}$ son $1 - ρ ω_i$.
> Moran PAP. Notes on continuous stochastic phenomena. Biometrika 1950;37:17-23.
> Geary RC. The contiguity ratio and statistical mapping. Inc Stat 1954;5:115-45.
> Ord K. Estimation methods for models of spatial interaction. J Am Stat Assoc 1975;70:120-6.
> Anselin L. Local indicators of spatial association: LISA. Geogr Anal 1995;27:93-115.
> Anselin L, Bera AK, Florax R, Yoon MJ. Simple diagnostic tests for spatial dependence. Reg Sci Urban Econ 1996;26:77-104.
> LeSage J, Pace RK. Introduction to spatial econometrics. Boca Raton: CRC Press; 2009.

@ax_mkt|Respuesta a campañas|rfm perf cpos prop camp
## Puntuaciones RFM
Cada variable se divide en K grupos con los percentiles de los datos. En la recencia, los tiempos más cortos reciben la puntuación más alta. Los valores iguales van siempre al mismo grupo, así que los grupos pueden tener tamaños distintos.
La agrupación independiente divide cada variable por separado. La anidada divide la frecuencia dentro de cada grupo de recencia, y la cantidad dentro de cada combinación de las dos: los tamaños de los grupos son más homogéneos, pero una misma puntuación no tiene igual significado en todos ellos. La puntuación conjunta es 100·R + 10·F + M.
## Perfiles
Es un árbol CHAID. En cada grupo se prueban todas las características. Para cada una se unen las categorías cuya respuesta no difiere, y se calcula una chi-cuadrado con la significación multiplicada por el número de formas de unirlas (Bonferroni). Se divide por la característica con menor significación, si baja de 0,05. Las cuantitativas se parten antes en intervalos.
= \text{Índice} = 100 \, \frac{\text{tasa del perfil}}{\text{tasa global}}
## Tasas por zona
El intervalo de cada tasa es el de Wilson. Si la zona tiene n personas y una tasa p:
= \frac{p + \frac{z^2}{2n} ± z \sqrt{\frac{p(1 - p)}{n} + \frac{z^2}{4 n^2}}}{1 + \frac{z^2}{n}}
Las diferencias entre zonas se contrastan con la chi-cuadrado de Pearson.
## Propensión
Se reserva al azar una parte de los casos y con el resto se ajusta una regresión logística. Con los reservados se calcula el área bajo la curva COR: la probabilidad de que una persona que responde, elegida al azar, tenga una previsión mayor que otra que no responde.
Las personas se ordenan de mayor a menor previsión y se dividen en diez partes. La ganancia es la proporción de las respuestas que se reúne hasta cada parte, y la mejora:
= \text{Mejora} = \frac{\text{tasa de esa parte}}{\text{tasa global}}
## Comparar campañas
Con las tasas p₁ de una campaña y p₀ del control:
= p_1 - p_0 ± z \sqrt{\frac{p_1 (1 - p_1)}{n_1} + \frac{p_0 (1 - p_0)}{n_0}}
La significación usa la tasa conjunta de los dos grupos, y se multiplica por el número de comparaciones. Los contactos por respuesta añadida son 1 / (p₁ − p₀). Si se indica un coste, cada respuesta añadida cuesta esa cifra por el coste del envío.
Si el reparto se hizo por hogares o centros y no por personas, los errores estándar son algo mayores que los de estas fórmulas. En ese caso se emplea el análisis de muestras complejas, con el hogar o el centro como conglomerado.
## Resultados formales
P[Intervalo del número de contactos]: Si $[L, U]$, con $L > 0$, es un intervalo de confianza de nivel $1 - α$ para $p_1 - p_0$, $[1/U, 1/L]$ lo es para $\frac{1}{p_1 - p_0}$.
M: La función $g(x) = 1 / x$ es estrictamente decreciente en $(0, ∞)$, por lo que los sucesos $\{L ≤ p_1 - p_0 ≤ U\}$ y $\{1/U ≤ 1/(p_1 - p_0) ≤ 1/L\}$ son iguales.
O: Si $L ≤ 0 ≤ U$, la transformación no es monótona en el intervalo y el número de contactos no está acotado.
P[Mejora máxima]: Si π es la tasa global de respuesta, la mejora en cualquier grupo no supera $1 / π$.
M: La mejora es $\frac{P(Y = 1 | \text{grupo})}{π}$, y el numerador no es mayor que 1.
> Kass GV. An exploratory technique for investigating large quantities of categorical data. J R Stat Soc C 1980;29:119-27.
> Wilson EB. Probable inference, the law of succession, and statistical inference. J Am Stat Assoc 1927;22:209-12.
> Fader PS, Hardie BGS, Lee KL. RFM and CLV: using iso-value curves for customer base analysis. J Mark Res 2005;42:415-30.
> Yeh IC, Yang KJ, Ting TM. Knowledge discovery on RFM model using Bernoulli sequence. Expert Syst Appl 2009;36:5866-71.
> Thornton RL. The demand for, and impact of, learning HIV status. Am Econ Rev 2008;98:1829-63.
`],['Anexos: clasificar, reducir y medir',String.raw`
@ax_red|Redes neuronales|mlp rbf
## Perceptrón multicapa
Cada neurona de la capa oculta suma sus entradas con unos pesos y aplica una función de activación φ. La capa de salida combina las neuronas:
= z_h = φ(w_{h0} + \sum_{j=1}^{p} w_{hj} x_j) \, \, \, a_k = v_{k0} + \sum_{h=1}^{H} v_{kh} z_h
La activación es la tangente hiperbólica, de −1 a 1, o la sigmoide, 1 / (1 + e⁻ᵃ), de 0 a 1. Sin ella, la red sería una regresión lineal. Para clasificar, la salida se convierte en probabilidades con softmax:
= P(y = k | x) = \frac{e^{a_k}}{\sum_l e^{a_l}}
## Entrenamiento
Se buscan los pesos que hacen mínimo el error: la entropía cruzada al clasificar y la suma de cuadrados al predecir una cantidad:
= E = - \sum_i \sum_k y_{ik} \text{ln} \hat{p}_{ik} \, \, \, E = \frac{1}{2} \sum_i (y_i - \hat{y}_i)^2
La derivada respecto a cada peso se calcula hacia atrás, de la salida a la entrada (retropropagación). BioTabula usa el algoritmo L-BFGS, que aprovecha la curvatura del error, y añade una penalización pequeña a los pesos grandes. La función de error tiene múltiples mínimos locales, por lo que el entrenamiento se repite desde varios valores iniciales aleatorios y se conserva la mejor solución.
El entrenamiento se detiene cuando el error de la muestra de prueba deja de bajar. La continuación del proceso conduciría al sobreajuste.
## Función de base radial
Las neuronas ocultas son centros cⱼ colocados con K-medias. Cada una responde más cuanto más cerca está el caso, y las respuestas se normalizan para que sumen 1:
= z_h = \frac{e^{-\frac{1}{2} \sum_j (x_j - c_{hj})^2 / s_{hj}^2}}{\sum_l e^{-\frac{1}{2} \sum_j (x_j - c_{lj})^2 / s_{lj}^2}} \, \, \, \hat{y} = \sum_h v_h z_h
Los pesos de salida se obtienen por mínimos cuadrados, sin iterar. El cálculo es rápido y no depende de valores iniciales, pero requiere más neuronas y la extrapolación es deficiente.
## Importancia de las variables
Se mide la variación de las predicciones cuando un predictor recorre sus valores y los demás permanecen fijos. Se expresa como parte del total.
## Consideraciones
- El número de pesos crece con rapidez: con p entradas, H neuronas y K salidas, son H(p + 1) + K(H + 1). Hacen falta varios casos por peso.
- El error que se publica es el de la muestra reservada, que no se usó ni para ajustar ni para elegir la red.
- Los pesos no se interpretan como los coeficientes de una regresión.
## Resultados formales
T[Aproximación universal, Cybenko]: Sea h una función sigmoide continua y K un compacto de $ℝ^p$. Para toda función continua $f : K → ℝ$ y todo $ε > 0$ existen m, $β_j$, $\b{w}_j$ y $a_j$ tales que
+= \sup_{\b{x} ∈ K} |f(\b{x}) - \sum_{j=1}^{m} β_j h(\b{w}_j' \b{x} + a_j)| < ε
O: El teorema garantiza que la red existe. No indica cuántas neuronas se necesitan ni que el algoritmo de entrenamiento la encuentre.
P[Retropropagación]: Sea E el error de un caso, $a_j = \b{w}_j' \b{x}$ la entrada de la neurona oculta j, $z_j = h(a_j)$ su salida y $b_k = \sum_j v_{kj} z_j$ la entrada de la salida k. Con $δ_k = ∂E / ∂b_k$,
+= \frac{∂E}{∂v_{kj}} = δ_k z_j, \, \, \frac{∂E}{∂w_{ji}} = h'(a_j) x_i \sum_k δ_k v_{kj}
M: Es la regla de la cadena: $\frac{∂E}{∂a_j} = \sum_k \frac{∂E}{∂b_k} \frac{∂b_k}{∂z_j} \frac{∂z_j}{∂a_j} = \sum_k δ_k v_{kj} h'(a_j)$, y $∂a_j / ∂w_{ji} = x_i$.
C: Con activación softmax y entropía cruzada, $δ_k = \hat{y}_k - y_k$.
> Rumelhart DE, Hinton GE, Williams RJ. Learning representations by back-propagating errors. Nature 1986;323:533-6.
> Bishop CM. Neural networks for pattern recognition. Oxford: Oxford University Press; 1995.
> Moody J, Darken CJ. Fast learning in networks of locally-tuned processing units. Neural Comput 1989;1:281-94.
> Liu DC, Nocedal J. On the limited memory BFGS method for large scale optimization. Math Program 1989;45:503-28.

@ax_cla|Clasificar|biet km2 hc silu arbo disc knn
Se distinguen dos problemas. El análisis de conglomerados busca una partición desconocida (clasificación no supervisada). El análisis discriminante, los árboles y los vecinos más próximos asignan casos a grupos conocidos (clasificación supervisada).
## K-medias
= \text{minimizar } \sum_{k=1}^{K} \sum_{i ∈ C_k} \sum_{j=1}^{p} (x_{ij} - \bar{x}_{kj})^2
Asigna cada caso al centro más próximo, recalcula los centros y repite el proceso hasta que la partición no cambia. Converge a un mínimo local que depende de los centros iniciales, y tiende a producir grupos esféricos y de tamaño semejante.
## Clúster jerárquico
Empieza con un grupo por caso y une en cada paso los dos más próximos. La diferencia entre los métodos es cómo se mide la distancia entre grupos:
- Vecino más próximo: la menor distancia entre un caso de cada grupo. Forma cadenas.
- Vecino más lejano: la mayor. Forma grupos compactos.
- Vinculación entre grupos: la media de todas las distancias.
- Centroides: la distancia entre las medias.
- Ward: une los dos grupos que menos aumentan la suma de cuadrados interna:
= Δ = \frac{n_a n_b}{n_a + n_b} \sum_j (\bar{x}_{aj} - \bar{x}_{bj})^2
## Clúster bietápico
Admite variables cuantitativas y cualitativas a la vez. Supone una normal para las primeras y una multinomial para las segundas, y mide la distancia entre dos grupos por lo que se pierde de verosimilitud al unirlos:
= d(a, b) = ξ_a + ξ_b - ξ_{ab} \, \, \, ξ_v = -n_v (\sum_j \frac{1}{2} \text{ln}(s_j^2 + s_{vj}^2) - \sum_j \sum_l p_{vjl} \text{ln} p_{vjl})
Primero resume los casos en muchos grupos pequeños y después los une. El número de grupos se decide con el criterio BIC y con el salto en la distancia de fusión.
## Silueta
= s_i = \frac{b_i - a_i}{\text{max}(a_i, b_i)}
aᵢ es la distancia media del caso a los de su grupo, y bᵢ, a los del grupo ajeno más próximo.
## Análisis discriminante
Busca las combinaciones de variables que más separan los grupos respecto a la variación dentro de ellos. Son los autovectores de W⁻¹B, con W la matriz de sumas de cuadrados dentro de los grupos y B, la de entre grupos. Cada caso va al grupo con mayor probabilidad:
= P(k | x) = \frac{π_k e^{-D_k^2 / 2}}{\sum_l π_l e^{-D_l^2 / 2}} \, \, \, D_k^2 = (x - \bar{x}_k)' S^{-1} (x - \bar{x}_k)
D² es la distancia de Mahalanobis y π, la probabilidad previa. Supone normalidad y la misma matriz de covarianzas en todos los grupos.
## Árbol de decisión
CHAID prueba cada predictor con chi-cuadrado, o con F si la respuesta es cuantitativa. Junta las categorías que no se diferencian, corrige el valor p con Bonferroni y divide con el más significativo. CRT divide siempre en dos y elige el corte que más reduce la impureza de Gini:
= G = 1 - \sum_k p_k^2 \, \, \, Δ G = G - \frac{n_I}{n} G_I - \frac{n_D}{n} G_D
Un árbol con demasiados nodos está sobreajustado. La validación cruzada proporciona una estimación aproximadamente insesgada del error.
## Vecinos más próximos
El caso nuevo recibe la categoría más frecuente, o la media, de los k casos más parecidos. Con k pequeño aumenta la varianza del clasificador y con k grande, su sesgo. El programa elige k con validación cruzada. Las variables se llevan al recorrido de −1 a 1 para que todas pesen igual.
## Resultados formales
P[Aumento de la suma de cuadrados en el método de Ward]: Al unir los grupos A y B, la suma de cuadrados intragrupos aumenta en $\frac{n_A n_B}{n_A + n_B} ||\bar{\b{x}}_A - \bar{\b{x}}_B||^2$.
M: Es la suma de cuadrados entre los dos grupos, $n_A ||\bar{\b{x}}_A - \bar{\b{x}}||^2 + n_B ||\bar{\b{x}}_B - \bar{\b{x}}||^2$, con $\bar{\b{x}}$ la media conjunta. Se sustituyen $\bar{\b{x}}_A - \bar{\b{x}} = \frac{n_B}{n_A + n_B} (\bar{\b{x}}_A - \bar{\b{x}}_B)$ y su análoga.
T[Regla discriminante lineal]: Si $\b{X} | \text{grupo } k ∼ N(\b{μ}_k, \b{Σ})$ con probabilidades a priori $π_k$, la regla que hace mínima la probabilidad de error asigna $\b{x}$ al grupo con mayor
+= d_k(\b{x}) = \b{μ}_k' \b{Σ}^{-1} \b{x} - \frac{1}{2} \b{μ}_k' \b{Σ}^{-1} \b{μ}_k + \ln π_k
M: La regla óptima elige el grupo de mayor $π_k f_k(\b{x})$. El logaritmo es $\ln π_k - \frac{1}{2} (\b{x} - \b{μ}_k)' \b{Σ}^{-1} (\b{x} - \b{μ}_k)$ más una constante. El término $\b{x}' \b{Σ}^{-1} \b{x}$ es común a todos los grupos y se elimina.
P[Impureza]: Para toda división de un nodo, la impureza de Gini media de los nodos hijos no supera la del nodo padre.
M: $i(\b{p}) = 1 - \sum p_c^2$ es una función cóncava, y las proporciones del padre son la media ponderada de las de los hijos. Se aplica la desigualdad de Jensen.
> Ward JH. Hierarchical grouping to optimize an objective function. J Am Stat Assoc 1963;58:236-44.
> Chiu T, Fang D, Chen J, Wang Y, Jeris C. A robust and scalable clustering algorithm for mixed type attributes in large database environment. Proc 7th ACM SIGKDD 2001:263-8.
> Rousseeuw PJ. Silhouettes: a graphical aid to the interpretation and validation of cluster analysis. J Comput Appl Math 1987;20:53-65.
> Fisher RA. The use of multiple measurements in taxonomic problems. Ann Eugen 1936;7:179-88.
> Kass GV. An exploratory technique for investigating large quantities of categorical data. Appl Stat 1980;29:119-27.
> Breiman L, Friedman JH, Olshen RA, Stone CJ. Classification and regression trees. Belmont: Wadsworth; 1984.
> Cover TM, Hart PE. Nearest neighbor pattern classification. IEEE Trans Inf Theory 1967;13:21-7.

@ax_dim|Reducción de dimensiones|fac corr3 esco
## Componentes principales
Son combinaciones de las variables, sin relación entre ellas, que recogen la mayor varianza posible. Salen de los autovalores λ y autovectores v de la matriz de correlaciones R:
= R v_j = λ_j v_j \, \, \, \text{carga}_{ij} = v_{ij} \sqrt{λ_j} \, \, \, \text{% de varianza} = \frac{100 λ_j}{p}
Cada variable tipificada aporta una varianza de 1. Un componente con autovalor mayor que 1 resume más que una sola variable: es la regla de Kaiser.
## Análisis factorial
Supone que unos pocos factores que no se observan, F, producen las correlaciones. Cada variable tiene además una parte propia:
= x_j = a_{j1} F_1 + … + a_{jm} F_m + u_j \, \, \, h_j^2 = \sum_{k=1}^{m} a_{jk}^2
h² es la comunalidad: la varianza que se explica con los factores. La factorización de eje principal la coloca en la diagonal de R y repite el cálculo hasta que se estabiliza.
## Adecuación de los datos
KMO compara las correlaciones r con las parciales q. Cerca de 1, los factores comunes explican las correlaciones; con valores inferiores a 0,5 el análisis no es adecuado. La prueba de Bartlett contrasta que R sea la identidad:
= KMO = \frac{\sum_{i ≠ j} r_{ij}^2}{\sum_{i ≠ j} r_{ij}^2 + \sum_{i ≠ j} q_{ij}^2} \, \, \, χ^2 = - (n - 1 - \frac{2p + 5}{6}) \text{ln} |R|
## Rotación
La rotación no modifica la varianza total explicada y facilita la interpretación. Varimax hace máxima la varianza de los cuadrados de las cargas de cada factor; quartimax, la de los cuadrados de las cargas de cada variable. La normalización de Kaiser da el mismo peso a todas las variables.
## Correspondencias
Es un análisis de componentes de una tabla de contingencia. Se descompone en valores singulares σ la matriz de residuos tipificados:
= S_{ij} = \frac{p_{ij} - r_i c_j}{\sqrt{r_i c_j}} \, \, \, \text{inercia} = \sum_k σ_k^2 = \frac{χ^2}{n}
r y c son las proporciones de las filas y las columnas. Con la normalización simétrica, los puntos de filas y columnas se reparten la inercia. La distancia entre dos filas es interpretable; entre una fila y una columna, sólo la dirección.
## Escalamiento óptimo
Extiende los componentes principales a las variables cualitativas: busca a la vez los números para las categorías y las puntuaciones de los casos X, y hace mínima la pérdida:
= σ(X, Y) = \frac{1}{p} \sum_{j=1}^{p} \text{tr} (X - G_j Y_j)' (X - G_j Y_j)
Gⱼ es la matriz de variables auxiliares de la variable j, e Yⱼ, sus cuantificaciones. Con todas las variables nominales múltiples es el análisis de correspondencias múltiples. Con todas numéricas, los componentes principales. La alfa de cada dimensión se obtiene de su autovalor λ:
= α = \frac{p (λ - 1)}{(p - 1) λ}
## Supuestos
- Al menos 5 o 10 casos por variable, y más de 100 en total.
- Las relaciones entre las variables deben ser lineales y sin valores extremos.
## Resultados formales
T[Eckart-Young]: Sea $\b{X} = \sum_{j} σ_j \b{u}_j \b{v}_j'$ la descomposición en valores singulares de una matriz, con $σ_1 ≥ σ_2 ≥ … ≥ 0$. Entre las matrices de rango no mayor que q, la que hace mínima la suma de cuadrados de las diferencias con $\b{X}$ es $\b{X}_q = \sum_{j=1}^{q} σ_j \b{u}_j \b{v}_j'$, y el mínimo es $\sum_{j>q} σ_j^2$.
O: Este teorema justifica los componentes principales, el análisis de correspondencias y el escalamiento óptimo como aproximaciones óptimas de la tabla de datos en q dimensiones.
P[Suma de autovalores]: En una matriz de correlaciones de k variables, $\sum λ_j = k$.
M: La suma de los autovalores es la traza, y los k elementos de la diagonal valen 1.
P[Inercia y ji cuadrado]: En el análisis de correspondencias de una tabla con total n, $\sum_j σ_j^2 = X^2 / n$.
M: $\sum_j σ_j^2$ es la suma de cuadrados de los residuos $\frac{p_{ij} - r_i c_j}{\sqrt{r_i c_j}}$, y $\frac{(p_{ij} - r_i c_j)^2}{r_i c_j} = \frac{1}{n} · \frac{(n_{ij} - e_{ij})^2}{e_{ij}}$.
> Kaiser HF. The varimax criterion for analytic rotation in factor analysis. Psychometrika 1958;23:187-200.
> Kaiser HF. An index of factorial simplicity. Psychometrika 1974;39:31-6.
> Greenacre MJ. Theory and applications of correspondence analysis. Londres: Academic Press; 1984.
> Gifi A. Nonlinear multivariate analysis. Chichester: Wiley; 1990.

@ax_esc|Escala: fiabilidad, concordancia y mapas de distancias|alfa icc wk flk pref prox alsc ba
## Alfa de Cronbach
Si los k elementos de un cuestionario miden lo mismo, la varianza del total será mucho mayor que la suma de las varianzas:
= α = \frac{k}{k - 1} (1 - \frac{\sum s_j^2}{s_{\text{total}}^2})
Crece con la correlación entre los elementos, pero también con su número. Un valor alto no demuestra que haya una sola dimensión.
## Correlación intraclase
Reparte la varianza de las medidas entre sujetos, observadores y error, con los cuadrados medios de un ANOVA: CMS de sujetos, CMO de observadores y CME de error, con n sujetos y k observadores:
= CCI(\text{consistencia}) = \frac{CM_S - CM_E}{CM_S + (k - 1) CM_E}
= CCI(\text{acuerdo}) = \frac{CM_S - CM_E}{CM_S + (k - 1) CM_E + \frac{k}{n}(CM_O - CM_E)}
El coeficiente de consistencia no penaliza las diferencias sistemáticas entre observadores; el de acuerdo absoluto las incluye.
## Kappa
= κ = \frac{p_o - p_e}{1 - p_e} \, \, \, κ_w = 1 - \frac{\sum w_{ij} p_{ij}}{\sum w_{ij} p_{i.} p_{.j}}
El ponderado da un peso w a cada desacuerdo según su distancia: |i − j| en el lineal y (i − j)² en el cuadrático. Fleiss lo extiende a m observadores. Kappa disminuye cuando una categoría es muy poco frecuente, aunque el acuerdo sea elevado, por lo que debe comunicarse también el porcentaje de acuerdo.
## Bland-Altman
Para dos métodos que miden lo mismo se estudia la diferencia d de cada persona frente a la media de sus dos medidas:
= \text{límites de acuerdo} = \bar{d} ± 1,96 \, s_d \, \, \, EE(\text{límite}) ≈ \sqrt{\frac{3 s_d^2}{n}}
La media de las diferencias es el sesgo. Si los límites son aceptables se decide con criterio clínico, no con una prueba estadística. Una correlación alta no indica acuerdo.
## Escalamiento multidimensional
Determina una configuración de puntos cuyas distancias d aproximan las disimilaridades δ:
= \text{estrés-I} = \sqrt{\frac{\sum_{i < j} (\hat{d}_{ij} - d_{ij})^2}{\sum_{i < j} d_{ij}^2}}
Las disparidades d̂ son las disimilaridades transformadas: por una constante (razón), por una recta (intervalo) o por cualquier función creciente (ordinal). PROXSCAL usa el algoritmo SMACOF, que en cada paso sustituye el estrés por una función cuadrática que lo mayora, de modo que el estrés no aumenta en ninguna iteración. ALSCAL trabaja con las distancias al cuadrado (S-estrés), lo que da más importancia a las grandes:
= \text{S-estrés} = \sqrt{\frac{\sum (\hat{d}_{ij}^2 - d_{ij}^2)^2}{\sum \hat{d}_{ij}^4}}
La configuración está determinada salvo traslaciones, giros y reflexiones; sólo son interpretables las distancias.
## Desplegamiento
Con una tabla de personas por objetos, coloca a las dos en el mismo mapa: cada persona cerca de lo que prefiere. Las soluciones degeneradas, con todos los puntos a la misma distancia, tienen un estrés reducido y carecen de interés. El programa advierte de esta situación.
## Resultados formales
P[Spearman-Brown]: Si se multiplica por m el número de elementos de una escala con elementos paralelos y fiabilidad ρ, la nueva fiabilidad es $\frac{m ρ}{1 + (m - 1) ρ}$.
M: La varianza verdadera se multiplica por $m^2$ y la del error, por m. El cociente es $\frac{m^2 σ_V^2}{m^2 σ_V^2 + m σ_E^2}$; se divide entre $m (σ_V^2 + σ_E^2)$ y se usa $ρ = \frac{σ_V^2}{σ_V^2 + σ_E^2}$.
C: Con elementos tipificados de correlación media $\bar{r}$, $α = \frac{k \bar{r}}{1 + (k - 1) \bar{r}}$.
P[Kappa cuadrático y correlación]: Con pesos cuadráticos, y proporciones calculadas en la muestra, $κ_w = \frac{2 s_{xy}}{s_x^2 + s_y^2 + (\bar{x} - \bar{y})^2}$, con varianzas y covarianza de divisor n.
M: $1 - κ_w = \frac{\sum (i - j)^2 p_{ij}}{\sum (i - j)^2 p_{i.} p_{.j}}$. El numerador es la media de $(x - y)^2$, igual a $s_x^2 + s_y^2 - 2 s_{xy} + (\bar{x} - \bar{y})^2$. El denominador es la misma expresión con covarianza nula.
O: Es el coeficiente de concordancia de Lin. Se cumple $|κ_w| ≤ |r|$, y la diferencia recoge las discrepancias de media y de varianza entre los observadores.
> Cronbach LJ. Coefficient alpha and the internal structure of tests. Psychometrika 1951;16:297-334.
> Shrout PE, Fleiss JL. Intraclass correlations: uses in assessing rater reliability. Psychol Bull 1979;86:420-8.
> Cohen J. Weighted kappa: nominal scale agreement with provision for scaled disagreement or partial credit. Psychol Bull 1968;70:213-20.
> Bland JM, Altman DG. Statistical methods for assessing agreement between two methods of clinical measurement. Lancet 1986;1:307-10.
> Kruskal JB. Multidimensional scaling by optimizing goodness of fit to a nonmetric hypothesis. Psychometrika 1964;29:1-27.
> Takane Y, Young FW, de Leeuw J. Nonmetric individual differences multidimensional scaling. Psychometrika 1977;42:7-67.
> Borg I, Groenen PJF. Modern multidimensional scaling. 2.ª ed. Nueva York: Springer; 2005.
`],['Anexos: estudios clínicos, epidemiología y gráficos',String.raw`
@ax_dx|Curva COR y pruebas diagnósticas|roc rocc dx
## Las proporciones de la tabla
= Se = \frac{VP}{VP + FN} \, \, \, Sp = \frac{VN}{VN + FP} \, \, \, LR^+ = \frac{Se}{1 - Sp} \, \, \, LR^- = \frac{1 - Se}{Sp}
La sensibilidad, la especificidad y las razones de verosimilitud son de la prueba. Los valores predictivos dependen también de la prevalencia P, por el teorema de Bayes:
= VPP = \frac{Se \, P}{Se \, P + (1 - Sp)(1 - P)} \, \, \, VPN = \frac{Sp (1 - P)}{Sp (1 - P) + (1 - Se) P}
En términos de ventajas, la ventaja posterior a la prueba es el producto de la ventaja previa y la razón de verosimilitud. El error estándar de su logaritmo, para los intervalos, es:
= EE(\text{ln} LR^+) = \sqrt{\frac{1}{VP} - \frac{1}{VP + FN} + \frac{1}{FP} - \frac{1}{FP + VN}}
## La curva COR
Une los puntos (1 − Sp, Se) de todos los cortes posibles. El área es la probabilidad de que un enfermo tomado al azar tenga un valor más alto que un sano tomado al azar. Con m enfermos x y n sanos y:
= A = \frac{1}{mn} \sum_{i=1}^{m} \sum_{j=1}^{n} ψ(x_i, y_j) \, \, \, ψ = 1 \text{ si } x > y \text{, } 0,5 \text{ si } x = y \text{, } 0 \text{ si } x < y
Es el estadístico U de Mann-Whitney dividido entre mn. El valor 0,5 corresponde a una prueba sin capacidad discriminante.
## Error estándar de DeLong
Para cada enfermo se calcula la proporción de sanos a los que supera, y para cada sano, la de enfermos que lo superan. Con las varianzas de esas dos series:
= Var(A) = \frac{s_{10}^2}{m} + \frac{s_{01}^2}{n}
Dos pruebas hechas a las mismas personas dan áreas correlacionadas. El método incluye su covarianza:
= z = \frac{A_1 - A_2}{\sqrt{Var(A_1) + Var(A_2) - 2 \, Cov(A_1, A_2)}}
## Punto de corte
El índice de Youden, J = Se + Sp − 1, elige el corte más alejado de la diagonal. Asigna el mismo coste a los falsos positivos y a los falsos negativos.
! La sensibilidad y la especificidad de un corte elegido y evaluado con los mismos datos están sobrestimadas. El corte debe validarse en otra muestra.
## Resultados formales
T[Optimalidad de la razón de verosimilitudes]: Entre todas las reglas de decisión basadas en X con una tasa de falsos positivos no mayor que u, la de mayor sensibilidad clasifica como positivos los casos con $\frac{f_1(x)}{f_0(x)} > c$, para un c adecuado.
M: Es el lema de Neyman-Pearson, con $H_0$: sano, $H_1$: enfermo, u en el papel de α y la sensibilidad en el de la potencia.
C: Si la razón de verosimilitudes es creciente en x, ningún otro uso de la variable supera en ningún punto a la curva COR obtenida con cortes de x.
P[Modelo binormal]: Si $X_1 ∼ N(μ_1, σ_1^2)$ en los enfermos y $X_0 ∼ N(μ_0, σ_0^2)$ en los sanos, $ABC = Φ(\frac{μ_1 - μ_0}{\sqrt{σ_1^2 + σ_0^2}})$.
M: $ABC = P(X_1 - X_0 > 0)$ y $X_1 - X_0 ∼ N(μ_1 - μ_0, σ_1^2 + σ_0^2)$.
P[Corte óptimo con costes]: Con prevalencia π y costes $C_{FN}$ y $C_{FP}$, el coste esperado es mínimo en el punto de la curva COR cuya tangente tiene pendiente $\frac{(1 - π) C_{FP}}{π C_{FN}}$.
M: El coste esperado es $π (1 - Se) C_{FN} + (1 - π) u \, C_{FP}$, con $Se = COR(u)$. Se deriva respecto a u y se iguala a cero.
> Hanley JA, McNeil BJ. The meaning and use of the area under a receiver operating characteristic (ROC) curve. Radiology 1982;143:29-36.
> DeLong ER, DeLong DM, Clarke-Pearson DL. Comparing the areas under two or more correlated receiver operating characteristic curves. Biometrics 1988;44:837-45.
> Youden WJ. Index for rating diagnostic tests. Cancer 1950;3:32-5.
> Simel DL, Samsa GP, Matchar DB. Likelihood ratios with confidence: sample size estimation for diagnostic test studies. J Clin Epidemiol 1991;44:763-70.

@ax_epi|Epidemiología y datos resumidos|s1 s2 s3 s4 s5 e1 e2 e3 std bt
## Estimar con datos resumidos
Con la media, la desviación y la n se obtiene lo mismo que con los datos originales, porque son estadísticos suficientes en el modelo normal. Lo mismo ocurre con las proporciones. Las fórmulas figuran en el anexo de comparación de medias.
Dos correlaciones de muestras distintas se comparan tras la transformación de Fisher:
= z = \frac{\text{atanh}(r_1) - \text{atanh}(r_2)}{\sqrt{\frac{1}{n_1 - 3} + \frac{1}{n_2 - 3}}}
## Cohortes
Con a enfermos entre n₁ expuestos y c entre n₀ no expuestos, los riesgos son R₁ = a / n₁ y R₀ = c / n₀:
= RR = \frac{R_1}{R_0} \, \, \, DR = R_1 - R_0 \, \, \, NNT = \frac{1}{|DR|}
= EE(\text{ln} RR) = \sqrt{\frac{1}{a} - \frac{1}{n_1} + \frac{1}{c} - \frac{1}{n_0}}
Los intervalos de las razones se calculan con el logaritmo y después se exponencian. Por eso no son simétricos.
= FA_{\text{expuestos}} = \frac{RR - 1}{RR} \, \, \, FA_{\text{población}} = \frac{R_{\text{total}} - R_0}{R_{\text{total}}}
La fracción atribuible sólo tiene sentido si la relación es causal.
## Casos y controles
= OR = \frac{a d}{b c} \, \, \, EE(\text{ln} OR) = \sqrt{\frac{1}{a} + \frac{1}{b} + \frac{1}{c} + \frac{1}{d}}
La odds ratio es la misma se tomen las personas por enfermedad o por exposición, y por eso sirve en este diseño. Se acerca al riesgo relativo cuando la enfermedad es rara, con menos del 10 % de casos.
## Tasas de incidencia
Los casos se dividen entre la suma de tiempos en riesgo, T. Con un número de casos de Poisson, el intervalo exacto de la tasa sale de la chi-cuadrado:
= \text{tasa} = \frac{a}{T} \, \, \, (\frac{χ_{α/2; 2a}^2}{2T} \, ; \, \frac{χ_{1-α/2; 2a+2}^2}{2T}) \, \, \, EE(\text{ln} RT) = \sqrt{\frac{1}{a_1} + \frac{1}{a_0}}
## Estandarización
La directa aplica las tasas de cada estrato a una población estándar con wᵢ personas. La indirecta aplica unas tasas de referencia a la población estudiada y compara los casos observados con los esperados:
= \text{tasa ajustada} = \frac{\sum w_i t_i}{\sum w_i} \, \, \, RME = \frac{O}{E} = \frac{O}{\sum n_i t_i^{\text{ref}}}
La directa permite comparar varias poblaciones entre sí. La indirecta es preferible si los estratos tienen pocos casos.
## Bootstrap
Se toman B muestras con reemplazo del mismo tamaño que la original y se calcula el estadístico en cada una. Su desviación estima el error estándar, y sus percentiles 2,5 y 97,5 dan un intervalo sin suponer normalidad. No corrige las deficiencias de una muestra pequeña o sesgada.
## Resultados formales
P[Intervalo exacto para una media de Poisson]: Si se observan x sucesos, el intervalo de nivel $1 - α$ para la media λ es $[\frac{1}{2} χ_{2x; α/2}^2, \frac{1}{2} χ_{2x+2; 1-α/2}^2]$, con límite inferior 0 si $x = 0$.
M: En un proceso de Poisson de tasa 1, el instante del suceso k-ésimo, $G_k$, cumple $2 G_k ∼ χ_{2k}^2$. El suceso $\{G_k ≤ λ\}$ equivale a que haya al menos k sucesos en $[0, λ]$, luego $P(X ≥ k | λ) = P(χ_{2k}^2 ≤ 2 λ)$. Se resuelven $P(X ≥ x | λ_L) = α/2$ y $P(X ≤ x | λ_U) = α/2$.
P[Varianza de una tasa estandarizada]: Si $d_i ∼ \text{Poisson}(N_i λ_i)$ son independientes, la tasa directa $\sum w_i d_i / N_i$, con $\sum w_i = 1$, tiene varianza $\sum w_i^2 λ_i / N_i$, que se estima por $\sum w_i^2 d_i / N_i^2$.
M: Los estratos son independientes y $\Var(d_i) = N_i λ_i$.
P[Odds ratio y riesgo relativo]: Si la enfermedad es poco frecuente en ambos grupos, $OR = RR \frac{1 - R_0}{1 - R_1} → RR$ cuando $R_0, R_1 → 0$.
> Rothman KJ, Greenland S, Lash TL. Modern epidemiology. 3.ª ed. Filadelfia: Lippincott Williams & Wilkins; 2008.
> Katz D, Baptista J, Azen SP, Pike MC. Obtaining confidence intervals for the risk ratio in cohort studies. Biometrics 1978;34:469-74.
> Woolf B. On estimating the relation between blood group and disease. Ann Hum Genet 1955;19:251-3.
> Garwood F. Fiducial limits for the Poisson distribution. Biometrika 1936;28:437-42.
> Breslow NE, Day NE. Statistical methods in cancer research. Volume II: the design and analysis of cohort studies. Lyon: IARC; 1987.
> Efron B, Tibshirani RJ. An introduction to the bootstrap. Nueva York: Chapman and Hall; 1993.

@ax_pot|Potencia y tamaño de la muestra|w1 w2 w3 w4 w5 n1 n2 n3 n4
## Precisión de una estimación
El error máximo E es la mitad de la anchura del intervalo de confianza. Al despejar n:
= n = (\frac{z_{1-α/2} σ}{E})^2 \, \, \, n = \frac{z_{1-α/2}^2 \, p(1 - p)}{E^2}
Si la población es finita, de N personas, el tamaño necesario es menor:
= n' = \frac{n N}{N + n - 1}
## Comparar dos grupos con la fórmula clásica
Para que una diferencia real d supere el valor crítico con probabilidad 1 − β, hacen falta por grupo:
= n = \frac{2 σ^2 (z_{1-α/2} + z_{1-β})^2}{d^2}
= n = \frac{(z_{1-α/2} \sqrt{2 \bar{p}(1 - \bar{p})} + z_{1-β} \sqrt{p_1(1 - p_1) + p_2(1 - p_2)})^2}{(p_1 - p_2)^2}
La primera trata la desviación como conocida. Por ello proporciona uno o dos casos menos que el cálculo exacto con la distribución t.
## Cálculo exacto de la potencia
Si la hipótesis alternativa es cierta, t y F siguen distribuciones no centrales. Su parámetro crece con el efecto y con la n:
= δ = \frac{d}{σ} \sqrt{\frac{n}{2}} \, \, \, λ = n \sum_{j=1}^{k} \frac{(μ_j - \bar{μ})^2}{σ^2}
δ es el de dos grupos de n casos, con d la diferencia de medias; con una muestra o con parejas es d√n / σ. λ es el del ANOVA. La potencia es la probabilidad de que el estadístico no central supere el valor crítico. El programa la calcula, y para obtener n la va aumentando hasta llegar a la potencia pedida.
Para una correlación se usa la transformación de Fisher con la corrección r / (2(n − 1)).
## Recomendaciones
- La diferencia que se fija es la mínima clínicamente relevante, no la esperada.
- La potencia es del 80 % o del 90 % por convenio.
- El tamaño obtenido se divide entre 1 − w, donde w es la proporción de pérdidas prevista.
! La potencia calculada después del estudio con el efecto observado no aporta información adicional al valor p. Un resultado no significativo se interpreta mediante el intervalo de confianza.
## Resultados formales
D[Distribuciones no centrales]: Sean $Z ∼ N(0, 1)$ y $V ∼ χ_ν^2$ independientes. $\frac{Z + δ}{\sqrt{V / ν}}$ sigue una t no central con parámetro δ. Si $Z_i ∼ N(μ_i, 1)$ son independientes, $\sum_{i=1}^{m} Z_i^2$ sigue una ji cuadrado no central con parámetro $λ = \sum μ_i^2$.
T[Potencia de la prueba t]: Con dos grupos de tamaño n y diferencia tipificada $d = Δ / σ$, la potencia del contraste bilateral es $1 - F(t_c; ν, δ) + F(-t_c; ν, δ)$, donde F es la función de distribución de la t no central, $ν = 2 n - 2$, $δ = d \sqrt{n / 2}$ y $t_c = t_{ν; 1-α/2}$.
M: Bajo la alternativa, $\frac{\bar{X}_1 - \bar{X}_2}{σ \sqrt{2 / n}} ∼ N(δ, 1)$ y es independiente de $S_p^2$, con $ν S_p^2 / σ^2 ∼ χ_ν^2$. El estadístico T es, por definición, una t no central.
P[Reparto óptimo]: Con un total N fijo y varianzas $σ_1^2$ y $σ_2^2$, la varianza de $\bar{X}_1 - \bar{X}_2$ es mínima si $\frac{n_1}{n_2} = \frac{σ_1}{σ_2}$.
M: Se minimiza $\frac{σ_1^2}{n_1} + \frac{σ_2^2}{N - n_1}$. La derivada se anula si $\frac{σ_1^2}{n_1^2} = \frac{σ_2^2}{n_2^2}$, y la función es convexa.
> Cohen J. Statistical power analysis for the behavioral sciences. 2.ª ed. Hillsdale: Lawrence Erlbaum; 1988.
> Machin D, Campbell MJ, Tan SB, Tan SH. Sample sizes for clinical, laboratory and epidemiology studies. 4.ª ed. Chichester: Wiley; 2018.
> Fleiss JL, Levin B, Paik MC. Statistical methods for rates and proportions. 3.ª ed. Hoboken: Wiley; 2003.
> Hoenig JM, Heisey DM. The abuse of power: the pervasive fallacy of power calculations for data analysis. Am Stat 2001;55:19-24.

@ax_meta|Metanálisis|m1 m2 m3
## El efecto de cada estudio
Con respuestas dicotómicas se combinan los logaritmos de la OR o del RR, o las diferencias de riesgos. Con resultados cuantitativos, la diferencia de medias o la g de Hedges, que corrige el pequeño sesgo de la d de Cohen:
= g = d (1 - \frac{3}{4 gl - 1}) \, \, \, gl = n_1 + n_2 - 2
## Efectos fijos
Supone que todos los estudios estiman el mismo efecto θ. El peso de cada estudio es el inverso de su varianza:
= \hat{θ}_F = \frac{\sum w_i y_i}{\sum w_i} \, \, \, w_i = \frac{1}{v_i} \, \, \, EE = \frac{1}{\sqrt{\sum w_i}}
## Efectos aleatorios
Supone que cada estudio tiene su propio efecto y que esos efectos varían con varianza τ². El peso pasa a ser:
= w_i^* = \frac{1}{v_i + τ^2}
Los estudios pequeños pesan más que con efectos fijos y el intervalo es más ancho. τ² se estima por REML, que itera, o con la fórmula de DerSimonian y Laird:
= τ^2 = \text{max}(0, \frac{Q - (k - 1)}{\sum w_i - \sum w_i^2 / \sum w_i})
## Heterogeneidad
= Q = \sum w_i (y_i - \hat{θ}_F)^2 \, \, \, I^2 = \text{max}(0, \frac{Q - (k - 1)}{Q}) × 100
Q contrasta si los efectos son iguales, con poca potencia si hay pocos estudios. I² es el porcentaje de la variación que no se debe al azar.
## Sesgo de publicación
En el gráfico de embudo, los estudios pequeños se reparten a los dos lados. Si faltan los pequeños sin efecto, queda asimétrico. La prueba de Egger ajusta una recta entre el efecto tipificado y la precisión, y contrasta que su ordenada en el origen sea nula:
= \frac{y_i}{EE_i} = a + b \frac{1}{EE_i} + ε_i
Con menos de 10 estudios tiene muy poca potencia. La asimetría también puede deberse a diferencias reales entre los estudios.
## Resultados formales
P[Mantel-Haenszel como media ponderada]: $OR_{MH} = \frac{\sum w_i OR_i}{\sum w_i}$, con $w_i = \frac{b_i c_i}{n_i}$.
M: $w_i OR_i = \frac{b_i c_i}{n_i} · \frac{a_i d_i}{b_i c_i} = \frac{a_i d_i}{n_i}$.
O: La expresión del primer miembro está definida aunque alguna celda sea nula, por lo que el método es preferible a la inversa de la varianza cuando los sucesos son escasos.
P[Varianza de la diferencia tipificada]: $\Var(d) ≈ \frac{n_1 + n_2}{n_1 n_2} + \frac{δ^2}{2 (n_1 + n_2)}$.
M: Se aplica el método delta a $d = (\bar{X}_1 - \bar{X}_2) / S_p$. El numerador aporta $\frac{1}{n_1} + \frac{1}{n_2}$. Como $\Var(S_p) ≈ \frac{σ^2}{2 (n_1 + n_2)}$, el denominador aporta $δ^2 \frac{\Var(S_p)}{σ^2}$. Ambos son independientes bajo normalidad.
P[Ajuste de Hartung-Knapp]: Con efectos aleatorios, si τ² fuese conocida, $\frac{\hat{μ} - μ}{\sqrt{q / \sum w_i^*}} ∼ t_{k-1}$, con $q = \frac{1}{k - 1} \sum w_i^* (\hat{θ}_i - \hat{μ})^2$.
M: Las variables $\sqrt{w_i^*} (\hat{θ}_i - μ)$ son $N(0, 1)$ independientes. Por el teorema de Cochran, $(k - 1) q ∼ χ_{k-1}^2$ y es independiente de $\hat{μ}$, con $\sqrt{\sum w_i^*} (\hat{μ} - μ) ∼ N(0, 1)$.
> DerSimonian R, Laird N. Meta-analysis in clinical trials. Control Clin Trials 1986;7:177-88.
> Hedges LV. Distribution theory for Glass's estimator of effect size and related estimators. J Educ Stat 1981;6:107-28.
> Higgins JPT, Thompson SG, Deeks JJ, Altman DG. Measuring inconsistency in meta-analyses. BMJ 2003;327:557-60.
> Egger M, Davey Smith G, Schneider M, Minder C. Bias in meta-analysis detected by a simple, graphical test. BMJ 1997;315:629-34.
> Viechtbauer W. Bias and efficiency of meta-analytic variance estimators in the random-effects model. J Educ Behav Stat 2005;30:261-93.

@ax_gra|Gráficos y mapas|gen mapa gbar gline gpie gbox gerr gsc ghist
## Precisión de la percepción gráfica
Se compara con más exactitud la posición sobre un eje común, después la longitud, y bastante peor los ángulos, las áreas y los tonos de color. En consecuencia, los gráficos de barras y de puntos son preferibles a los de sectores.
## Histograma
La altura es la frecuencia de cada intervalo. Con pocos intervalos predomina el sesgo del estimador y con muchos, su varianza. Dos reglas habituales para k, el número de intervalos, y h, su amplitud, son:
= k = 1 + \text{log}_2 n \, \, \, h = \frac{2 \, RIC}{\sqrt[3]{n}}
Son las de Sturges y de Freedman y Diaconis. RIC es el recorrido intercuartílico. La curva normal se dibuja con la media y la desviación de los datos, multiplicada por nh.
## Diagrama de caja
La caja va del primer al tercer cuartil y la línea es la mediana. Los bigotes llegan al último dato que no se aleja de la caja más de 1,5 RIC:
= Q_1 - 1,5 \, RIC \, \, \, Q_3 + 1,5 \, RIC
Los datos que quedan fuera son atípicos, y los que pasan de 3 RIC, extremos. En una normal queda fuera cerca del 0,7 %.
## Barras de error
Pueden ser la desviación estándar, que describe los datos, el error estándar o el intervalo de confianza, que describen la media:
= \bar{x} ± t_{n-1} \frac{s}{\sqrt{n}}
El pie de la figura debe indicar cuál se representa. El solapamiento de dos intervalos al 95 % no implica la ausencia de diferencias significativas.
## Línea de ajuste
La recta es la de mínimos cuadrados. El suavizado local (loess) ajusta en cada punto x una recta con los casos próximos, que pesan menos cuanto más lejos están:
= w_i = (1 - (\frac{|x_i - x|}{h})^3)^3
## Mapas por zonas
Los valores se reparten en clases y cada clase recibe un tono. Los cuantiles ponen el mismo número de zonas en cada clase. Los intervalos iguales respetan la escala. Los cortes naturales de Jenks hacen mínima la variación dentro de las clases:
= \text{minimizar } \sum_{c} \sum_{i ∈ c} (x_i - \bar{x}_c)^2
El programa encuentra el mínimo exacto con programación dinámica. En los círculos proporcionales el área representa el valor, así que el radio es proporcional a su raíz cuadrada.
## Zonas con poca población
La tasa de una zona con n habitantes y tasa verdadera p varía por azar con un error de √(p/n). Los valores extremos se concentran en las zonas de menor población, por lo que el mapa debe interpretarse junto con el número de casos.
## Resultados formales
D[Estimador de núcleo]: $\hat{f}(x) = \frac{1}{n h} \sum_{i=1}^{n} K(\frac{x - X_i}{h})$, donde K es una densidad simétrica con segundo momento $κ_2$ y h la anchura de banda.
P[Sesgo y varianza]: Si f tiene segunda derivada continua, cuando $h → 0$ y $n h → ∞$, $E[\hat{f}(x)] - f(x) ≈ \frac{h^2}{2} κ_2 f''(x)$ y $\Var[\hat{f}(x)] ≈ \frac{f(x)}{n h} \int K(u)^2 \, du$.
M: $E[\hat{f}(x)] = \int K(u) f(x - h u) \, du$. Se desarrolla f hasta el segundo orden; el término lineal se anula por la simetría de K. La varianza es $\frac{1}{n h^2} \Var[K(\frac{x - X}{h})] ≈ \frac{1}{n h} f(x) \int K^2$.
C: El error cuadrático medio integrado es mínimo para h de orden $n^{-1/5}$, y su valor es entonces de orden $n^{-4/5}$, menor que el del histograma, de orden $n^{-2/3}$.
P[Solapamiento de intervalos]: Sean dos medias independientes con igual error estándar EE. Si sus intervalos al 95 % no se solapan, $|\bar{x}_1 - \bar{x}_2| > 3,92 EE$, mientras que la diferencia es significativa al 5 % a partir de $2,77 EE$.
M: Los intervalos tienen semiamplitud $1,96 EE$. El error estándar de la diferencia es $\sqrt{2} EE$ y $1,96 \sqrt{2} = 2,77$.
O: Por tanto, el solapamiento de los intervalos de confianza no implica que la diferencia no sea significativa.
> Cleveland WS, McGill R. Graphical perception: theory, experimentation, and application to the development of graphical methods. J Am Stat Assoc 1984;79:531-54.
> Tukey JW. Exploratory data analysis. Reading: Addison-Wesley; 1977.
> Cleveland WS. Robust locally weighted regression and smoothing scatterplots. J Am Stat Assoc 1979;74:829-36.
> Freedman D, Diaconis P. On the histogram as a density estimator: L2 theory. Z Wahrscheinlichkeitstheorie verw Gebiete 1981;57:453-76.
> Jenks GF. The data model concept in statistical mapping. Int Yearb Cartogr 1967;7:186-90.

@ax_dat|Preparar y transformar los datos|
## Tipificar y reescalar
= z = \frac{x - \bar{x}}{s} \, \, \, x' = \frac{x - \text{mín}}{\text{máx} - \text{mín}}
Son cambios de unidades: no alteran la forma de la distribución ni las correlaciones. El logaritmo sí la cambia, y corrige la asimetría positiva. La media de los logaritmos, al exponenciarla, es la media geométrica.
## Agrupar con la entropía
La agrupación óptima determina el corte T que hace mínima la entropía condicionada de otra variable. Con p₁…pₖ las proporciones de sus categorías:
= H = - \sum_k p_k \text{log}_2 p_k \, \, \, \text{ganancia} = H - \frac{n_1}{n} H_1 - \frac{n_2}{n} H_2
El corte sólo se acepta si la ganancia compensa el coste de describirlo, según el principio de longitud mínima de descripción. Si se acepta, se repite dentro de cada parte.
## Valores perdidos
- Pérdida completamente al azar: el mecanismo es independiente de los datos. El análisis de casos completos es insesgado, con pérdida de eficiencia.
- Pérdida al azar: el mecanismo depende sólo de valores observados. Los modelos mixtos y la imputación múltiple son válidos.
- Pérdida no al azar: el mecanismo depende del valor no observado. La inferencia requiere hipótesis adicionales no contrastables.
Al sustituir los valores perdidos por la media, la varianza baja en la proporción de datos que faltan y las correlaciones se acercan a cero.
## Suavizar una serie
La media móvil de orden k promedia los valores vecinos. El suavizado exponencial da un peso que baja con la antigüedad:
= S_t = α x_t + (1 - α) S_{t-1}
Con α próximo a 1 el suavizado es mínimo y con α próximo a 0, máximo.
## Ponderar
Con pesos de frecuencia f, cada fila cuenta f veces, y la n es Σf. No son lo mismo que los pesos de una encuesta, que corrigen la probabilidad de haber sido elegido y necesitan errores estándar propios.
## Resultados formales
P[Transformaciones lineales]: Si $y_i = a + b x_i$, $\bar{y} = a + b \bar{x}$ y $s_y = |b| s_x$. En particular, las puntuaciones tipificadas $z_i = (x_i - \bar{x}) / s$ tienen media 0 y desviación estándar 1.
P[Estabilización de la varianza]: Si $\Var(X) ≈ V(μ)$, la transformación $g(μ) = \int \frac{dμ}{\sqrt{V(μ)}}$ tiene varianza aproximadamente constante.
M: Por el método delta, $\Var[g(X)] ≈ g'(μ)^2 V(μ) = 1$.
C: Para recuentos de Poisson, $V(μ) = μ$ y se obtiene la raíz cuadrada; si la desviación estándar es proporcional a la media, $V(μ) = c^2 μ^2$ y se obtiene el logaritmo.
P[Media geométrica]: Si $\bar{y}$ es la media de $y_i = \ln x_i$, $e^{\bar{y}}$ es la media geométrica de los $x_i$, y no supera a la media aritmética.
M: $e^{\bar{y}} = (\prod x_i)^{1/n}$, y la desigualdad es la de Jensen para el logaritmo, que es cóncavo.
P[Suavizado exponencial]: $S_t = α \sum_{j=0}^{t-1} (1 - α)^j x_{t-j} + (1 - α)^t S_0$, y los pesos suman 1.
M: Se itera la recurrencia. $α \sum_{j=0}^{t-1} (1 - α)^j = 1 - (1 - α)^t$.
> Bland JM, Altman DG. Transforming data. BMJ 1996;312:770.
> Fayyad UM, Irani KB. Multi-interval discretization of continuous-valued attributes for classification learning. Proc 13th IJCAI 1993:1022-7.
> Rubin DB. Inference and missing data. Biometrika 1976;63:581-92.
> Little RJA, Rubin DB. Statistical analysis with missing data. 3.ª ed. Hoboken: Wiley; 2019.
`]];
let nAx_=0;const anexoDe={};
const ANEXOS=ANEXOS_TXT.map(([g,s])=>[g,s.split(/^@/m).slice(1).map(z=>{
  const[cab,...L]=z.trim().split('\n'),[id,ti,te]=cab.split('|'),{B,R}=bloques(L);
  const T=te.split(' ').filter(Boolean);T.forEach(t=>{anexoDe[t]=id;});B.push({h:'Bibliografía'},{l:R});if(T.length)B.push({h:'Técnicas de este anexo'},{go:T.map(t=>[null,t])});
  return[id,`Anexo ${++nAx_}. ${ti}`,B];})]);
TEORIA.push(...ANEXOS);for(const[,L]of ANEXOS)for(const[id,t]of L)ALFA.push([t.replace(/^Anexo \d+\. /,'')+' (anexo)',[id]]);PARTES.splice(PARTES.length-1,0,['Anexos de teoría','El fundamento de cada apartado de los menús: modelo, fórmulas, supuestos y bibliografía.',ANEXOS.map(g=>g[0])]);
if(typeof module!=='undefined')module.exports=Object.assign(global,{ANEXOS,anexoDe});
