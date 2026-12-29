// Texto de la teoría; lo convierte en bloques la función bloques() de teoria.js. Formato (también vale en los anexos):
// @id|título · ## apartado · = fórmula · - lista · ! atención · ~figura|pie · ej: ejemplo con datos · tab: a | b ; c | d (la primera fila es la cabecera)
// D[nombre]: definición · T teorema · P proposición · L lema · C corolario · M demostración · O observación. Continúan con «+ texto», «+= fórmula» y «+- lista»
// > referencia · >> enlaces · $...$ fórmula dentro del texto
const TEORIA_TXT=[['Fundamentos',String.raw`
@th_intro|Población, muestra e inferencia
La inferencia estadística estudia qué se puede afirmar sobre una distribución de probabilidad desconocida a partir de un número finito de observaciones, y con qué garantías. En este capítulo se fijan el lenguaje y la notación que se usan en el resto de la obra.
## El modelo estadístico
D[Modelo estadístico]: Un modelo estadístico es una terna $(𝒳, 𝒜, 𝒫)$, donde $𝒳$ es el espacio muestral, $𝒜$ una σ-álgebra de sucesos de $𝒳$ y $𝒫 = \{P_θ : θ ∈ Θ\}$ una familia de probabilidades sobre $(𝒳, 𝒜)$. El conjunto Θ se llama espacio paramétrico. El modelo es paramétrico si $Θ ⊂ ℝ^k$ para algún k finito, y no paramétrico en caso contrario.
D[Identificabilidad]: El modelo es identificable si la aplicación $θ ↦ P_θ$ es inyectiva: $P_{θ_1} = P_{θ_2}$ implica $θ_1 = θ_2$. Sin esta propiedad, ni siquiera un número ilimitado de datos permite distinguir entre dos valores del parámetro.
D[Muestra aleatoria simple]: Una muestra aleatoria simple de tamaño n de una variable X con función de distribución F es un vector $(X_1, …, X_n)$ de variables aleatorias independientes, todas con distribución F. Los valores observados se escriben $(x_1, …, x_n)$.
D[Parámetro, estadístico y estimador]: Un parámetro es una función $τ(θ)$ de la distribución. Un estadístico es una función medible $T(X_1, …, X_n)$ que no depende de θ. Un estimador de $τ(θ)$ es un estadístico que toma valores en el conjunto de valores posibles de τ.
tab: Magnitud | Población | Muestra ; Media | $μ = E(X)$ | $\bar{x}$ ; Varianza | $σ^2 = \Var(X)$ | $s^2$ ; Proporción | $π = P(X = 1)$ | $p$ ; Función de distribución | $F(x) = P(X ≤ x)$ | $F_n(x)$ ; Tamaño | N, o infinito | n
## Propiedades de los estimadores
D[Sesgo y error cuadrático medio]: Sea $\hat{θ}$ un estimador de θ con varianza finita. Su sesgo es $b(θ) = E_θ(\hat{θ}) - θ$ y su error cuadrático medio, $ECM(θ) = E_θ[(\hat{θ} - θ)^2]$. El estimador es insesgado si $b(θ) = 0$ para todo $θ ∈ Θ$.
P[Descomposición del error cuadrático medio]: Para todo $θ ∈ Θ$ se cumple
+= ECM(θ) = \Var_θ(\hat{θ}) + b(θ)^2
M: Se suma y se resta $E(\hat{θ})$ dentro del cuadrado:
+= E[(\hat{θ} - θ)^2] = E[(\hat{θ} - E(\hat{θ}))^2] + 2 (E(\hat{θ}) - θ) E[\hat{θ} - E(\hat{θ})] + (E(\hat{θ}) - θ)^2
+ El término central es nulo, porque $E[\hat{θ} - E(\hat{θ})] = 0$. El primero es la varianza y el último, el cuadrado del sesgo.
D[Consistencia]: Una sucesión de estimadores $\hat{θ}_n$ es consistente si converge en probabilidad a θ: para todo $ε > 0$, $P_θ(|\hat{θ}_n - θ| > ε) → 0$ cuando $n → ∞$.
P: Si $ECM_n(θ) → 0$, entonces $\hat{θ}_n$ es consistente.
M: Por la desigualdad de Markov aplicada a $(\hat{θ}_n - θ)^2$, se tiene $P(|\hat{θ}_n - θ| > ε) ≤ ECM_n(θ) / ε^2 → 0$.
## El teorema fundamental de la estadística
D[Función de distribución empírica]: Dada una muestra, $F_n(x) = \frac{1}{n} \sum_{i=1}^{n} I(X_i ≤ x)$, donde I es la función indicadora.
T[Glivenko-Cantelli]: Si $X_1, X_2, …$ son independientes con función de distribución F, entonces, con probabilidad 1,
+= \sup_{x ∈ ℝ} |F_n(x) - F(x)| → 0 \, \, \text{cuando } n → ∞
O: El teorema justifica la inferencia: una muestra aleatoria simple suficientemente grande reconstruye la distribución de la que procede, sin suponer nada sobre su forma. La hipótesis esencial es la de independencia e igual distribución; si la selección está sesgada, $F_n$ converge a otra distribución y aumentar n no lo corrige.
> Casella G, Berger RL. Statistical inference. 2.ª ed. Pacific Grove: Duxbury; 2002.
> van der Vaart AW. Asymptotic statistics. Cambridge: Cambridge University Press; 1998.
>> freq desc

@th_var|Tipos de variables y escalas de medida
La escala en la que se mide una característica determina qué transformaciones conservan su significado y, por tanto, qué estadísticos se pueden interpretar.
D[Variable aleatoria]: Sea $(Ω, ℱ, P)$ un espacio de probabilidad. Una variable aleatoria es una aplicación $X : Ω → ℝ$ medible, es decir, tal que $\{ω : X(ω) ≤ x\} ∈ ℱ$ para todo $x ∈ ℝ$. Su función de distribución es $F(x) = P(X ≤ x)$.
D[Variable discreta y variable continua]: X es discreta si existe un conjunto numerable S con $P(X ∈ S) = 1$; su función de probabilidad es $p(x) = P(X = x)$. X es absolutamente continua si existe una función $f ≥ 0$, llamada densidad, tal que $F(x) = \int_{-∞}^{x} f(t) \, dt$ para todo x.
## Escalas de medida
D[Escala y transformaciones admisibles]: Una escala asigna números a los objetos de un sistema empírico de modo que se conserven sus relaciones. Una transformación φ es admisible si φ aplicada a una escala válida produce otra escala válida.
D[Afirmación significativa]: Una afirmación numérica es significativa si su valor de verdad no cambia al aplicar cualquier transformación admisible a las medidas.
tab: Escala | Transformaciones admisibles | Estadísticos significativos | Ejemplo en salud ; Nominal | Biyecciones | Frecuencias, moda, χ² | Grupo sanguíneo ; Ordinal | Funciones estrictamente crecientes | Mediana, cuantiles, rangos | Estadio tumoral ; De intervalo | $φ(x) = a + b x$, con $b > 0$ | Media, desviación estándar, r | Temperatura en °C ; De razón | $φ(x) = b x$, con $b > 0$ | Además, cocientes y coeficiente de variación | Peso, concentración
P[Equivarianza de la mediana]: Sea φ estrictamente creciente y continua, y sea m una mediana de X. Entonces $φ(m)$ es una mediana de $φ(X)$. La media no tiene esta propiedad.
M: Por ser φ estrictamente creciente, $\{X ≤ m\} = \{φ(X) ≤ φ(m)\}$ y $\{X ≥ m\} = \{φ(X) ≥ φ(m)\}$. Ambos sucesos tienen probabilidad mayor o igual que 1/2, luego $φ(m)$ es mediana de $φ(X)$. Para la media basta un contraejemplo: si X toma los valores 0 y 2 con probabilidad 1/2 y $φ(x) = x^2 + x$, que es creciente en $[0, ∞)$, entonces $φ(E(X)) = 2$ y $E(φ(X)) = 3$.
O: De la proposición se sigue que, en una escala ordinal, comparar medianas es una operación significativa y comparar medias no lo es.
## Papel de las variables en el análisis
- Variable dependiente o respuesta, Y: aquella cuya distribución condicionada se modela.
- Variables independientes, X: aquellas sobre las que se condiciona. Si se asignan por diseño se llaman factores experimentales.
- Covariables, Z: variables medidas que intervienen en el modelo para reducir la varianza residual o para controlar la confusión.
P[Pérdida de información al categorizar]: Sea $Y = β_0 + β_1 X + ε$ con X e ε independientes, y sea $X^* = g(X)$ una versión agrupada de X. Entonces $\text{Corr}(Y, E(Y | X^*))^2 ≤ \text{Corr}(Y, X)^2$.
M: Por ser $X^*$ función de X, la ley de la varianza total da $\Var(E(Y | X^*)) ≤ \Var(E(Y | X))$. Al dividir ambos miembros entre $\Var(Y)$ se obtienen las dos razones de correlación al cuadrado, y la segunda coincide con $\text{Corr}(Y, X)^2$ porque $E(Y | X)$ es lineal.
! En BioTabula la escala se declara en la columna «Medida» de la Vista de variables: nominal, ordinal o escala. Esta última reúne las de intervalo y de razón.
> Stevens SS. On the theory of scales of measurement. Science 1946;103:677-680.
> Royston P, Altman DG, Sauerbrei W. Dichotomizing continuous predictors in multiple regression: a bad idea. Stat Med 2006;25:127-141.
>> variables elegir

@th_dis|Diseños de los estudios y causalidad
El diseño determina qué parámetros son identificables. Las definiciones de este apartado se formulan con el modelo de respuestas potenciales, que permite distinguir con precisión entre asociación y causalidad.
## Respuestas potenciales
D[Efecto causal medio]: Sea $A ∈ \{0, 1\}$ una exposición y sean $Y(1)$ e $Y(0)$ las respuestas que tendría cada individuo si se expusiera y si no se expusiera. El efecto causal medio es $Δ = E[Y(1)] - E[Y(0)]$. La respuesta observada es $Y = A Y(1) + (1 - A) Y(0)$.
O: De cada individuo se observa una sola de las dos respuestas. Por eso Δ no se puede calcular individuo a individuo y su identificación exige hipótesis adicionales.
T[Identificación por aleatorización]: Si A se asigna al azar, de modo que A es independiente de $(Y(0), Y(1))$, y $0 < P(A = 1) < 1$, entonces
+= E(Y | A = 1) - E(Y | A = 0) = Δ
M: Por la definición de Y, $E(Y | A = 1) = E[Y(1) | A = 1]$, que por la independencia es $E[Y(1)]$. Del mismo modo, $E(Y | A = 0) = E[Y(0)]$. Al restar se obtiene Δ.
P[Sesgo de confusión]: Sin la hipótesis de independencia,
+= E(Y | A = 1) - E(Y | A = 0) = E[Y(1) - Y(0) | A = 1] + B
+= B = E[Y(0) | A = 1] - E[Y(0) | A = 0]
+ El primer sumando es el efecto medio en los expuestos. El segundo es el sesgo: la diferencia que habría entre los dos grupos aunque nadie se hubiera expuesto.
M: Se suma y se resta $E[Y(0) | A = 1]$ a la diferencia $E[Y(1) | A = 1] - E[Y(0) | A = 0]$.
T[Ajuste por covariables]: Sea Z un vector de covariables tal que A es independiente de $(Y(0), Y(1))$ condicionalmente a Z, y $0 < P(A = 1 | Z) < 1$ con probabilidad 1. Entonces
+= Δ = E_Z[E(Y | A = 1, Z) - E(Y | A = 0, Z)]
M: Para cada z se aplica el teorema anterior a la distribución condicionada a $Z = z$, lo que da $E[Y(1) - Y(0) | Z = z]$. Al tomar esperanzas respecto a Z, la ley de la esperanza total devuelve Δ.
## Diseños y parámetros identificables
tab: Diseño | Esquema de muestreo | Parámetros identificables ; Transversal | Muestra de la población en un instante | Prevalencia, razón de prevalencias ; Cohortes | Muestras de expuestos y no expuestos, seguidas en el tiempo | Riesgos, RR, diferencia de riesgos, tasas, OR ; Casos y controles | Muestras de enfermos y de sanos | OR ; Ensayo aleatorizado | A asignada al azar | Δ y todos los anteriores, con interpretación causal
P[La odds ratio en los estudios de casos y controles]: Sean E la exposición y D la enfermedad. La odds ratio calculada condicionando a la enfermedad coincide con la calculada condicionando a la exposición.
M: Si $p_{ij} = P(E = i, D = j)$, en ambos casos las probabilidades marginales se cancelan y queda
+= OR = \frac{p_{11} p_{00}}{p_{10} p_{01}}
+ que no depende de qué marginal se fije en el muestreo. En cambio, $RR = P(D | E) / P(D | \text{no } E)$ depende de $P(D)$, que en este diseño fija el investigador.
> Rubin DB. Estimating causal effects of treatments in randomized and nonrandomized studies. J Educ Psychol 1974;66:688-701.
> Rothman KJ, Greenland S, Lash TL. Modern epidemiology. 3.ª ed. Filadelfia: Lippincott Williams & Wilkins; 2008.
> Hernán MA, Robins JM. Causal inference: what if. Boca Raton: Chapman & Hall/CRC; 2020.
>> confusion th_epi

@th_mues|Muestreo y sesgos
En la inferencia basada en el diseño, los valores de la población son constantes fijas y la única fuente de azar es el mecanismo que elige la muestra.
D[Diseño muestral]: Sea $U = \{1, …, N\}$ una población finita. Un diseño muestral es una probabilidad p sobre los subconjuntos s de U. La probabilidad de inclusión de la unidad k es $π_k = \sum_{s ∋ k} p(s)$, y la de inclusión conjunta de k y l, $π_{kl} = \sum_{s ∋ k, l} p(s)$. El muestreo es probabilístico si $π_k > 0$ para todo k.
T[Horvitz-Thompson]: Sea $t = \sum_{k ∈ U} y_k$ el total de la población. En todo muestreo probabilístico, el estimador
+= \hat{t} = \sum_{k ∈ s} \frac{y_k}{π_k}
+ es insesgado para t, y su varianza es
+= \Var(\hat{t}) = \sum_{k ∈ U} \sum_{l ∈ U} (π_{kl} - π_k π_l) \frac{y_k}{π_k} \frac{y_l}{π_l}, \, \, \text{con } π_{kk} = π_k
M: Sea $I_k$ la variable que vale 1 si k pertenece a la muestra. Entonces $E(I_k) = π_k$ y $\Cov(I_k, I_l) = π_{kl} - π_k π_l$. Como $\hat{t} = \sum_{k ∈ U} I_k y_k / π_k$ y los $y_k$ son constantes, la linealidad de la esperanza da $E(\hat{t}) = \sum_{k ∈ U} y_k = t$, y la bilinealidad de la covarianza da la segunda expresión.
O: Si $π_k = 0$ para alguna unidad, como ocurre con las muestras de voluntarios o de conveniencia, el teorema no se puede aplicar y no existe un estimador insesgado basado en el diseño.
## Diseños habituales
D[Muestreo aleatorio simple]: Todas las muestras de tamaño n tienen la misma probabilidad, $1 / \binom{N}{n}$. En consecuencia, $π_k = n / N$ y $π_{kl} = n (n - 1) / [N (N - 1)]$.
P[Varianza de la media]: En el muestreo aleatorio simple sin reposición, con $S^2 = \frac{1}{N - 1} \sum_{k ∈ U} (y_k - \bar{Y})^2$,
+= \Var(\bar{y}) = (1 - \frac{n}{N}) \frac{S^2}{n}
P[Varianza en el muestreo estratificado]: Si la población se divide en H estratos de tamaño $N_h$ y en cada uno se toma una muestra aleatoria simple de tamaño $n_h$, el estimador $\bar{y}_{est} = \sum_{h} \frac{N_h}{N} \bar{y}_h$ es insesgado y
+= \Var(\bar{y}_{est}) = \sum_{h=1}^{H} (\frac{N_h}{N})^2 (1 - \frac{n_h}{N_h}) \frac{S_h^2}{n_h}
+ Sólo interviene la variación dentro de los estratos. Con asignación proporcional y estratos grandes, no supera a la varianza del muestreo aleatorio simple.
D[Muestreo por conglomerados]: Se eligen al azar grupos completos de unidades. Si los conglomerados tienen tamaño m y la correlación intraclase es ρ, la varianza se multiplica aproximadamente por el efecto del diseño, $1 + (m - 1) ρ$.
## Error aleatorio y error sistemático
D[Sesgo]: Es la diferencia $E(\hat{θ}) - θ$ debida al diseño, a la selección o a la medida. A diferencia del error aleatorio, cuya varianza tiende a cero al crecer n, el sesgo no depende del tamaño de la muestra.
P[Sesgo por falta de respuesta]: Sea R el indicador de respuesta e $\bar{Y}_r$ la media de quienes responden. Si W es la proporción de quienes no responden e $\bar{Y}_m$ su media, el sesgo es $\bar{Y}_r - \bar{Y} = W (\bar{Y}_r - \bar{Y}_m)$.
M: Basta sustituir $\bar{Y} = (1 - W) \bar{Y}_r + W \bar{Y}_m$.
- Sesgo de selección: la probabilidad de participar depende a la vez de la exposición y de la enfermedad.
- Sesgo de información: el error de medida es distinto en los grupos que se comparan (diferencial), o igual en ellos (no diferencial).
- Confusión: definida en el apartado de diseños.
ej: En Datos > Muestra aleatoria se extraen muestras aleatorias simples de una base con la semilla que se indique. La varianza de las medias de muchas de ellas se aproxima a la de la proposición.
> Horvitz DG, Thompson DJ. A generalization of sampling without replacement from a finite universe. J Am Stat Assoc 1952;47:663-685.
> Särndal CE, Swensson B, Wretman J. Model assisted survey sampling. Nueva York: Springer; 1992.
>> seleccion th_n
`],['Estadística descriptiva',String.raw`
@th_tablas|Tablas de frecuencias y gráficos
D[Distribución de frecuencias]: Sea $x_1, …, x_n$ un conjunto de observaciones que toma los valores distintos $v_1, …, v_k$. La frecuencia absoluta de $v_j$ es $n_j = \sum_{i=1}^{n} I(x_i = v_j)$ y la relativa, $f_j = n_j / n$. Si los valores están ordenados, la frecuencia relativa acumulada es $F_j = \sum_{l ≤ j} f_l$.
P: Se cumple $\sum_j n_j = n$ y $\sum_j f_j = 1$. Además, $F_j$ coincide con la función de distribución empírica evaluada en $v_j$.
O[Valores perdidos]: Si m observaciones son perdidas, el porcentaje se calcula sobre $n$ y el porcentaje válido sobre $n - m$. El segundo estima $P(X = v_j | X \text{ observada})$, que sólo coincide con $P(X = v_j)$ si la pérdida es independiente de X.
## Histograma
D[Histograma]: Sea una partición de la recta en intervalos $B_j = [a_j, a_{j+1})$ de amplitud $h_j$. El histograma es la función
+= \hat{f}(x) = \frac{n_j}{n h_j} \, \, \text{si } x ∈ B_j
+ Su integral vale 1, luego es una función de densidad.
T[Error del histograma]: Si la densidad f tiene derivada continua y de cuadrado integrable, y todos los intervalos tienen amplitud h, el error cuadrático medio integrado cumple, cuando $h → 0$ y $n h → ∞$,
+= ECMI(h) = \frac{1}{n h} + \frac{h^2}{12} \int f'(x)^2 \, dx + \text{resto}
+ y es mínimo para $h^* = (\frac{6}{n \int f'(x)^2 \, dx})^{1/3}$.
O: El primer sumando es la varianza y el segundo, el sesgo al cuadrado. Con intervalos muy estrechos predomina la varianza y con intervalos muy anchos, el sesgo.
D[Reglas para elegir los intervalos]: Sean n el número de observaciones, s la desviación estándar y RIC el rango intercuartílico.
+ Regla de Sturges: $k = ⌈1 + \log_2 n⌉$ intervalos.
+ Regla de Scott: $h = 3,49 \, s \, n^{-1/3}$.
+ Regla de Freedman-Diaconis: $h = 2 \, RIC \, n^{-1/3}$.
P[Origen de la regla de Scott]: Si f es la densidad normal con desviación estándar σ, la amplitud que minimiza el error es $h^* = (24 \sqrt{π})^{1/3} σ n^{-1/3} ≈ 3,49 σ n^{-1/3}$.
M: Para la densidad normal, $\int f'(x)^2 \, dx = \frac{1}{4 \sqrt{π} σ^3}$. Al sustituir en $h^* = (\frac{6}{n \int f'(x)^2 \, dx})^{1/3}$ se obtiene $(\frac{24 \sqrt{π} σ^3}{n})^{1/3}$, y $(24 \sqrt{π})^{1/3} = 3,491$.
O: La regla de Freedman-Diaconis sustituye s por el rango intercuartílico, y por eso le afectan poco los valores atípicos. BioTabula toma el número de intervalos que da cada regla y ajusta los límites a valores redondos.
P[Curva normal sobre el histograma]: Con intervalos de amplitud h, la curva $n h φ(\frac{x - \bar{x}}{s}) / s$ encierra la misma área que las barras de frecuencias, $n h$. En porcentajes, el factor n se sustituye por 100; en la escala de densidad, $n h$ se sustituye por 1.
M: El área de las barras es $\sum_j n_j h = n h$, y la integral de la densidad normal es 1.
## Diagrama de caja
D[Valores atípicos]: Sean $Q_1$ y $Q_3$ los cuartiles y $RIC = Q_3 - Q_1$. Una observación es atípica si está fuera de $[Q_1 - 1,5 \, RIC, Q_3 + 1,5 \, RIC]$ y extrema si está fuera de $[Q_1 - 3 \, RIC, Q_3 + 3 \, RIC]$.
~caja|Elementos de un diagrama de caja. Los bigotes llegan hasta la última observación que no es atípica.
P: Si X sigue una distribución normal, la probabilidad de que una observación sea atípica es 0,0070.
M: En la normal tipificada $Q_3 = 0,6745$ y $RIC = 1,3490$. El límite superior es $0,6745 + 1,5 · 1,3490 = 2,6980$, y $2 [1 - Φ(2,6980)] = 0,0070$.
O: Por tanto, en una muestra normal de 1000 observaciones se esperan unas siete atípicas. La presencia de valores atípicos no demuestra que sean errores.
## Representación adecuada a cada escala
tab: Variables | Gráfico | Magnitud que codifica el valor ; Una cualitativa | Barras | Longitud, desde el cero ; Una cuantitativa | Histograma, diagrama de caja | Área; posición ; Cuantitativa y cualitativa | Diagramas de caja por grupos | Posición ; Dos cuantitativas | Dispersión | Posición en el plano ; Una medida en el tiempo | Líneas | Posición y pendiente
> Freedman D, Diaconis P. On the histogram as a density estimator: L2 theory. Z Wahrscheinlichkeitstheorie verw Gebiete 1981;57:453-476.
> Tukey JW. Exploratory data analysis. Reading: Addison-Wesley; 1977.
> Cleveland WS, McGill R. Graphical perception: theory, experimentation, and application to the development of graphical methods. J Am Stat Assoc 1984;79:531-554.
>> freq gbar ghist gbox

@th_mapa|Mapas estadísticos
D[Mapa de coropletas]: Sea una región dividida en zonas $R_1, …, R_n$, con un valor $x_i$ en cada una. Un mapa de coropletas en k clases es la composición de una función de clasificación $c : ℝ → \{1, …, k\}$, creciente, con una asignación de colores a las clases.
## Métodos de clasificación
Sean $x_{(1)} ≤ … ≤ x_{(n)}$ los valores ordenados. Una clasificación en k clases queda determinada por los cortes.
tab: Método | Cortes | Criterio ; Cuantiles | Cuantiles de orden j/k | Igual número de zonas por clase ; Intervalos iguales | $x_{(1)} + j (x_{(n)} - x_{(1)}) / k$ | Igual amplitud ; Cortes naturales (Jenks) | Solución de un problema de optimización | Homogeneidad interna máxima ; Cortes fijos | Definidos por el usuario | Comparación entre mapas
D[Clasificación de Jenks]: Es la partición en k clases contiguas $C_1, …, C_k$ que hace mínima la suma de cuadrados dentro de las clases:
+= SC_k = \sum_{j=1}^{k} \sum_{i ∈ C_j} (x_i - \bar{x}_j)^2
T[Cálculo exacto por programación dinámica]: Sea $D(a, b)$ la suma de cuadrados de $x_{(a)}, …, x_{(b)}$ respecto a su media, y sea $M(b, j)$ el mínimo de la suma de cuadrados al repartir los b primeros valores en j clases. Entonces $M(b, 1) = D(1, b)$ y
+= M(b, j) = \min_{j ≤ a ≤ b} [M(a - 1, j - 1) + D(a, b)]
M: En la partición óptima de los b primeros valores en j clases, la última clase es $\{x_{(a)}, …, x_{(b)}\}$ para algún a. Las otras $j - 1$ clases forman una partición óptima de los $a - 1$ primeros valores: de no serlo, al sustituirla por la óptima bajaría el total. Al minimizar en a se obtiene la fórmula.
D[Bondad del ajuste de la varianza]: $GVF = 1 - SC_k / SC_1$. Está entre 0 y 1 y no decrece con k.
## Variabilidad de las tasas en zonas pequeñas
P: Si el número de casos de una zona con población $N_i$ es $O_i ∼ \text{Poisson}(N_i λ)$, la tasa $\hat{λ}_i = O_i / N_i$ es insesgada y $\Var(\hat{λ}_i) = λ / N_i$.
O: La desviación estándar es inversamente proporcional a la raíz de la población. Aunque el riesgo sea idéntico en todo el territorio, las tasas extremas aparecerán con más probabilidad en las zonas menos pobladas. Por ello no debe interpretarse un mapa de tasas sin conocer los denominadores.
! Los recuentos absolutos dependen de la población de cada zona. En un mapa de coropletas se representan tasas, razones o porcentajes. Si las zonas difieren en su estructura de edad, las tasas deben estandarizarse.
> Jenks GF. The data model concept in statistical mapping. Int Yearb Cartogr 1967;7:186-190.
> Fisher WD. On grouping for maximum homogeneity. J Am Stat Assoc 1958;53:789-798.
>> mapa carto std

@th_centro|Medidas de posición
D[Media]: La media de una variable aleatoria X con $E|X| < ∞$ es $μ = E(X) = \int x \, dF(x)$. La media de la muestra es $\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i$.
D[Cuantil]: El cuantil de orden $p ∈ (0, 1)$ es $q_p = \inf \{x : F(x) ≥ p\}$. La mediana es $q_{0,5}$, los cuartiles son $q_{0,25}$, $q_{0,5}$ y $q_{0,75}$, y el percentil P es $q_{P/100}$.
D[Moda]: Es un valor en el que la función de probabilidad o la densidad alcanza un máximo. Puede no ser única.
## Caracterización como solución de un problema de mínimos
T: Sea X una variable aleatoria con varianza finita. Entonces:
+- La función $g(a) = E[(X - a)^2]$ alcanza su único mínimo en $a = E(X)$.
+- La función $h(a) = E|X - a|$ alcanza su mínimo en cualquier mediana de X.
M: Para la primera parte, $E[(X - a)^2] = \Var(X) + (μ - a)^2$, que es mínimo sólo si $a = μ$. Para la segunda, sea m una mediana y sea $a > m$. Se cumple $|X - a| - |X - m| ≥ (a - m)$ si $X ≤ m$, y $|X - a| - |X - m| ≥ -(a - m)$ si $X > m$. Al tomar esperanzas,
+= h(a) - h(m) ≥ (a - m) [P(X ≤ m) - P(X > m)] ≥ 0
+ porque $P(X ≤ m) ≥ 1/2$. El caso $a < m$ es simétrico.
O: Aplicado a la distribución empírica, el teorema dice que $\bar{x}$ hace mínima la suma de cuadrados de las desviaciones y que la mediana de la muestra hace mínima la suma de sus valores absolutos.
## Robustez
D[Punto de ruptura]: El punto de ruptura de un estimador es la menor fracción de observaciones que, sustituidas por valores arbitrarios, pueden llevar el estimador a cualquier distancia de su valor original.
P: El punto de ruptura de la media es $1/n$. El de la mediana es $\frac{1}{n} \lfloor \frac{n + 1}{2} \rfloor$, que tiende a 1/2.
M: Al sustituir una observación por $x$, la media es una función lineal no constante de x y, por tanto, no está acotada. Para que la mediana no esté acotada hace falta mover al menos la mitad de las observaciones, pues mientras sean menos, la mediana permanece entre dos de las originales.
## Relación entre media y mediana
P: Si X tiene media μ, mediana m y desviación estándar σ, entonces $|μ - m| ≤ σ$.
M: Por la desigualdad de Jensen y la propiedad de mínimo de la mediana, $|μ - m| = |E(X - m)| ≤ E|X - m| ≤ E|X - μ| ≤ \sqrt{E[(X - μ)^2]} = σ$.
~asimetria|En la distribución lognormal, con asimetría positiva, se cumple moda < mediana < media.
ej: En la base de hemorragia subaracnoidea (n = 113), la concentración de S100β tiene media 0,25 µg/l y mediana 0,14 µg/l. La distribución es asimétrica positiva y la mediana describe mejor un valor central.
## Precisión relativa
T[Distribución asintótica de la mediana]: Si F tiene densidad f continua y positiva en m, la mediana muestral $\tilde{X}_n$ cumple
+= \sqrt{n} (\tilde{X}_n - m) → N(0, \frac{1}{4 f(m)^2}) \, \, \text{en distribución}
C: En una población normal, la eficiencia asintótica de la mediana respecto a la media es $2 / π ≈ 0,637$.
M: Para la normal, $f(m) = 1 / (σ \sqrt{2 π})$, luego la varianza asintótica de la mediana es $π σ^2 / 2$, mientras que la de la media es σ². Su cociente es $2 / π$.
> Huber PJ, Ronchetti EM. Robust statistics. 2.ª ed. Hoboken: Wiley; 2009.
> Casella G, Berger RL. Statistical inference. 2.ª ed. Pacific Grove: Duxbury; 2002.
>> desc expl

@th_disp|Medidas de dispersión y forma
## Varianza
D[Varianza y desviación estándar]: Si $E(X^2) < ∞$, la varianza de X es $σ^2 = \Var(X) = E[(X - μ)^2] = E(X^2) - μ^2$, y la desviación estándar es $σ = \sqrt{σ^2}$. Las de la muestra son
+= s^2 = \frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2, \, \, s = \sqrt{s^2}
T[Insesgadez de la varianza muestral]: Si $X_1, …, X_n$ son independientes con la misma media μ y la misma varianza σ² finita, entonces $E(S^2) = σ^2$.
M: De la identidad $\sum (X_i - \bar{X})^2 = \sum (X_i - μ)^2 - n (\bar{X} - μ)^2$ y de $\Var(\bar{X}) = σ^2 / n$ se obtiene
+= E[\sum_{i=1}^{n} (X_i - \bar{X})^2] = n σ^2 - n \frac{σ^2}{n} = (n - 1) σ^2
+ Basta dividir entre $n - 1$.
O: La desviación estándar S sí es sesgada. Por la desigualdad de Jensen, $E(S) ≤ σ$, con igualdad sólo en el caso degenerado. En parte de la bibliografía en español, s² recibe el nombre de cuasivarianza.
T[Desigualdad de Chebyshev]: Si X tiene media μ y varianza σ², para todo $k > 0$
+= P(|X - μ| ≥ k σ) ≤ \frac{1}{k^2}
M: Se aplica la desigualdad de Markov a la variable no negativa $(X - μ)^2$: $P[(X - μ)^2 ≥ k^2 σ^2] ≤ E[(X - μ)^2] / (k^2 σ^2) = 1 / k^2$.
O: La cota es válida para cualquier distribución. En la normal las probabilidades son mucho menores: fuera de dos desviaciones estándar queda el 4,6 %, y no el 25 % que permite la desigualdad.
## Otras medidas
D[Rango intercuartílico]: $RIC = q_{0,75} - q_{0,25}$. Su punto de ruptura es 1/4. En la normal, $RIC = 1,349 σ$.
D[Coeficiente de variación]: Para variables positivas en escala de razón, $CV = σ / μ$. Es invariante por cambios de unidad, pues $CV(b X) = CV(X)$ si $b > 0$, pero no por cambios de origen.
## Asimetría y curtosis
D[Momentos tipificados]: Si $E(X^4) < ∞$, la asimetría y el exceso de curtosis son
+= γ_1 = \frac{E[(X - μ)^3]}{σ^3}, \, \, γ_2 = \frac{E[(X - μ)^4]}{σ^4} - 3
P: $γ_1$ y $γ_2$ son invariantes por transformaciones $a + b X$ con $b > 0$. Si la distribución es simétrica, $γ_1 = 0$. En la normal, $γ_1 = γ_2 = 0$. Siempre se cumple $γ_2 ≥ γ_1^2 - 2$.
M: Las tres primeras afirmaciones se siguen de la definición. Para la última, sea Z la variable tipificada. La desigualdad de Cauchy-Schwarz aplicada a $Z$ y $Z^2 - 1$ da $E(Z^3)^2 = E[Z (Z^2 - 1)]^2 ≤ E(Z^2) E[(Z^2 - 1)^2] = E(Z^4) - 1$, de donde $γ_1^2 ≤ γ_2 + 2$.
! La desviación estándar describe la dispersión de la variable en la población. El error estándar es la desviación estándar de un estimador. La primera no tiende a cero al aumentar n; el segundo sí.
ej: En los 4424 adultos de la base NHANES, la presión sistólica tiene media 121,3 mmHg, desviación estándar 17,5 mmHg y rango intercuartílico 21 mmHg (de 109 a 130).
> Casella G, Berger RL. Statistical inference. 2.ª ed. Pacific Grove: Duxbury; 2002.
> Joanes DN, Gill CA. Comparing measures of sample skewness and kurtosis. J R Stat Soc Ser D 1998;47:183-189.
>> desc th_tcl
`],['Probabilidad',String.raw`
@th_prob|Probabilidad y teorema de Bayes
D[Espacio de probabilidad]: Es una terna $(Ω, ℱ, P)$, donde Ω es el conjunto de resultados, ℱ una σ-álgebra de subconjuntos de Ω, llamados sucesos, y $P : ℱ → [0, 1]$ una función que cumple los axiomas de Kolmogórov:
+- $P(A) ≥ 0$ para todo $A ∈ ℱ$.
+- $P(Ω) = 1$.
+- Si $A_1, A_2, …$ son sucesos disjuntos dos a dos, $P(∪_i A_i) = \sum_i P(A_i)$.
P[Consecuencias inmediatas]: Para sucesos A y B cualesquiera:
+- $P(A^c) = 1 - P(A)$, y en particular $P(∅) = 0$.
+- Si $A ⊂ B$, entonces $P(A) ≤ P(B)$.
+- $P(A ∪ B) = P(A) + P(B) - P(A ∩ B)$.
+- Desigualdad de Boole: $P(∪_i A_i) ≤ \sum_i P(A_i)$.
M: $Ω = A ∪ A^c$ es una unión disjunta, lo que da la primera. Para la segunda, $B = A ∪ (B ∩ A^c)$. Para la tercera, $A ∪ B = A ∪ (B ∩ A^c)$ y $P(B) = P(A ∩ B) + P(B ∩ A^c)$. La cuarta se obtiene de la aditividad aplicada a los sucesos disjuntos $B_i = A_i ∩ (∪_{j < i} A_j)^c ⊂ A_i$.
## Probabilidad condicionada e independencia
D[Probabilidad condicionada]: Si $P(B) > 0$, la probabilidad de A condicionada a B es
+= P(A | B) = \frac{P(A ∩ B)}{P(B)}
D[Independencia]: A y B son independientes si $P(A ∩ B) = P(A) P(B)$. Si $P(B) > 0$, equivale a $P(A | B) = P(A)$.
T[Probabilidad total]: Sea $B_1, …, B_k$ una partición de Ω con $P(B_i) > 0$. Para todo suceso A,
+= P(A) = \sum_{i=1}^{k} P(A | B_i) P(B_i)
M: Los sucesos $A ∩ B_i$ son disjuntos y su unión es A. Se suman sus probabilidades y se sustituye $P(A ∩ B_i) = P(A | B_i) P(B_i)$.
T[Bayes]: En las mismas condiciones, y si $P(A) > 0$, para cada j
+= P(B_j | A) = \frac{P(A | B_j) P(B_j)}{\sum_{i=1}^{k} P(A | B_i) P(B_i)}
M: Por definición, $P(B_j | A) = P(A ∩ B_j) / P(A)$. El numerador es $P(A | B_j) P(B_j)$ y el denominador es el del teorema de la probabilidad total.
C[Forma de ventajas]: Para dos hipótesis E y $E^c$,
+= \frac{P(E | A)}{P(E^c | A)} = \frac{P(A | E)}{P(A | E^c)} × \frac{P(E)}{P(E^c)}
+ La ventaja a posteriori es el producto de la razón de verosimilitudes por la ventaja a priori.
! $P(A | B)$ y $P(B | A)$ son iguales sólo si $P(A) = P(B)$. Confundirlas recibe el nombre de falacia de la condicional transpuesta. El valor p, por ejemplo, es una probabilidad condicionada a la hipótesis nula, no la probabilidad de esa hipótesis.
## Esperanza
P: Si X e Y tienen esperanza finita, $E(a X + b Y) = a E(X) + b E(Y)$. Si además son independientes, $E(X Y) = E(X) E(Y)$ y, con varianzas finitas, $\Var(X + Y) = \Var(X) + \Var(Y)$.
T[Esperanza y varianza totales]: Si $\Var(Y) < ∞$,
+= E(Y) = E[E(Y | X)], \, \, \Var(Y) = E[\Var(Y | X)] + \Var[E(Y | X)]
M: Se demuestra la segunda a partir de la primera. $E[\Var(Y | X)] = E(Y^2) - E[E(Y | X)^2]$ y $\Var[E(Y | X)] = E[E(Y | X)^2] - E(Y)^2$. Al sumar se obtiene $E(Y^2) - E(Y)^2$.
> Billingsley P. Probability and measure. 3.ª ed. Nueva York: Wiley; 1995.
>> th_dx

@th_dx|Pruebas diagnósticas
Sean $D ∈ \{0, 1\}$ el estado verdadero, determinado por un patrón de referencia, y $T ∈ \{0, 1\}$ el resultado de la prueba.
D[Validez]: La sensibilidad y la especificidad de la prueba son
+= Se = P(T = 1 | D = 1), \, \, Es = P(T = 0 | D = 0)
+ Con los recuentos de verdaderos y falsos positivos y negativos, sus estimadores son $VP / (VP + FN)$ y $VN / (VN + FP)$.
D[Valores predictivos]: $VPP = P(D = 1 | T = 1)$ y $VPN = P(D = 0 | T = 0)$.
T[Dependencia de la prevalencia]: Si $π = P(D = 1)$,
+= VPP = \frac{Se \, π}{Se \, π + (1 - Es)(1 - π)}, \, \, VPN = \frac{Es (1 - π)}{Es (1 - π) + (1 - Se) π}
+ Si $Se + Es > 1$, el VPP es creciente en π y el VPN, decreciente.
M: Las fórmulas son el teorema de Bayes. Al dividir numerador y denominador entre $Se \, π$, $VPP = [1 + \frac{1 - Es}{Se} · \frac{1 - π}{π}]^{-1}$, y $(1 - π) / π$ es decreciente. La segunda es análoga.
~arbol|Aplicación del teorema a 1000 personas con π = 0,10, Se = 0,90 y Es = 0,80.
ej: En la figura, VPP = 90/270 = 0,333 y VPN = 720/730 = 0,986. Con la misma prueba y π = 0,01, el VPP es 0,043.
## Razones de verosimilitud
D[Cocientes de probabilidad]: $CP^+ = Se / (1 - Es)$ y $CP^- = (1 - Se) / Es$.
P: La ventaja de enfermedad tras un resultado es la ventaja previa multiplicada por el cociente correspondiente. Dos pruebas condicionalmente independientes dado D se combinan multiplicando sus cocientes.
M: Es la forma de ventajas del teorema de Bayes. Con independencia condicional, $P(T_1, T_2 | D) = P(T_1 | D) P(T_2 | D)$ y la razón de verosimilitudes factoriza.
## Curva COR
Sea ahora T una variable continua, con valores mayores en los enfermos. Sean $S_1(c) = P(T > c | D = 1)$ y $S_0(c) = P(T > c | D = 0)$.
D[Curva COR]: Es el conjunto de puntos $\{(S_0(c), S_1(c)) : c ∈ ℝ\}$ o, de forma equivalente, la función $COR(u) = S_1(S_0^{-1}(u))$ para $u ∈ (0, 1)$. El área bajo la curva es $ABC = \int_0^1 COR(u) \, du$.
T[Interpretación del área]: Si $T_1$ y $T_0$ son los valores de un enfermo y de un sano elegidos al azar con independencia, y sus distribuciones son continuas, $ABC = P(T_1 > T_0)$.
M: Con el cambio de variable $u = S_0(c)$, para el que $du = -f_0(c) \, dc$,
+= ABC = \int_{-∞}^{∞} S_1(c) f_0(c) \, dc = \int_{-∞}^{∞} P(T_1 > c) f_0(c) \, dc = P(T_1 > T_0)
C: El estimador no paramétrico del área es $U / (n_1 n_0)$, donde U es el estadístico de Mann-Whitney.
P: La curva COR es invariante por transformaciones estrictamente crecientes de T.
D[Índice de Youden]: $J = \max_c [Se(c) + Es(c) - 1]$. El corte que lo alcanza es óptimo si los dos tipos de error tienen el mismo coste y la prevalencia es 1/2.
! La sensibilidad y la especificidad se estiman con sesgo si no todos los sujetos se someten al patrón de referencia (sesgo de verificación) o si el espectro de gravedad no es el de la población a la que se aplicará la prueba.
> Pepe MS. The statistical evaluation of medical tests for classification and prediction. Oxford: Oxford University Press; 2003.
> Hanley JA, McNeil BJ. The meaning and use of the area under a receiver operating characteristic (ROC) curve. Radiology 1982;143:29-36.
>> dx roc rocc

@th_bin|Distribuciones binomial y de Poisson
## Distribución binomial
D[Binomial]: X sigue una distribución binomial, $X ∼ B(n, p)$, si es el número de éxitos en n ensayos independientes con la misma probabilidad de éxito p:
+= P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}, \, \, k = 0, 1, …, n
P: $E(X) = n p$ y $\Var(X) = n p (1 - p)$.
M: X es la suma de n variables de Bernoulli independientes, cada una con esperanza p y varianza $E(B^2) - E(B)^2 = p - p^2$.
T[Intervalo exacto de Clopper-Pearson]: Si se observan k éxitos, los límites $p_L$ y $p_U$ que resuelven
+= P(X ≥ k | p_L) = \frac{α}{2}, \, \, P(X ≤ k | p_U) = \frac{α}{2}
+ forman un intervalo con cobertura mayor o igual que $1 - α$ para todo p y todo n. Coinciden con cuantiles de la distribución beta: $p_L$ es el cuantil $α/2$ de $Be(k, n - k + 1)$ y $p_U$, el cuantil $1 - α/2$ de $Be(k + 1, n - k)$.
ej: Si p = 0,20, la probabilidad de observar exactamente 3 sucesos en 10 sujetos es 0,201. Se obtiene en Bioestadística > Calculadora de distribuciones.
## Distribución de Poisson
D[Poisson]: $X ∼ \text{Poisson}(λ)$, con $λ > 0$, si $P(X = k) = e^{-λ} λ^k / k!$ para $k = 0, 1, 2, …$
P: $E(X) = \Var(X) = λ$. Si $X ∼ \text{Poisson}(λ)$ e $Y ∼ \text{Poisson}(μ)$ son independientes, $X + Y ∼ \text{Poisson}(λ + μ)$, y la distribución de X condicionada a $X + Y = n$ es $B(n, \frac{λ}{λ + μ})$.
M: La función generatriz de probabilidad es $G(t) = E(t^X) = e^{λ(t - 1)}$. Sus derivadas en 1 dan $E(X) = λ$ y $E[X(X - 1)] = λ^2$, de donde $\Var(X) = λ^2 + λ - λ^2 = λ$. El producto de generatrices es $e^{(λ + μ)(t - 1)}$. La última afirmación se obtiene al dividir la probabilidad conjunta entre la de la suma.
O: La distribución condicionada fundamenta la prueba exacta para comparar dos tasas: con personas-tiempo $T_1$ y $T_2$ y tasas iguales, los casos del primer grupo siguen una binomial con $p = T_1 / (T_1 + T_2)$.
T[Límite de Poisson]: Si $X_n ∼ B(n, p_n)$ y $n p_n → λ > 0$, entonces $P(X_n = k) → e^{-λ} λ^k / k!$ para cada k.
M: Sea $λ_n = n p_n$. Se escribe
+= P(X_n = k) = \frac{n (n - 1) … (n - k + 1)}{n^k} · \frac{λ_n^k}{k!} · (1 - \frac{λ_n}{n})^{n} · (1 - \frac{λ_n}{n})^{-k}
+ El primer factor y el último tienden a 1, el segundo tiende a $λ^k / k!$ y el tercero, a $e^{-λ}$.
ej: Con λ = 2 urgencias graves por noche, la probabilidad de una noche sin ninguna es $e^{-2} = 0,135$.
## Sobredispersión
D[Binomial negativa]: Si X condicionada a Λ es Poisson(Λ) y Λ sigue una distribución gamma de media μ y parámetro de forma r, la distribución marginal de X es binomial negativa, con
+= E(X) = μ, \, \, \Var(X) = μ + \frac{μ^2}{r}
M: Por la ley de la varianza total, $\Var(X) = E(Λ) + \Var(Λ) = μ + μ^2 / r$.
O: Un recuento con varianza mayor que su media no es compatible con el modelo de Poisson. La heterogeneidad entre individuos es una causa habitual y la binomial negativa la recoge de forma explícita.
ej: En la Encuesta de Salud de España 2025, el número de consultas al médico de familia en cuatro semanas tiene media 0,41 y varianza 0,72 en la muestra: hay sobredispersión.
## Aproximación normal
P: Si $n → ∞$ con p fijo, $\frac{X - n p}{\sqrt{n p (1 - p)}}$ converge en distribución a $N(0, 1)$. La aproximación suele considerarse aceptable si $n p$ y $n (1 - p)$ son al menos 5.
> Clopper CJ, Pearson ES. The use of confidence or fiducial limits illustrated in the case of the binomial. Biometrika 1934;26:404-413.
> Johnson NL, Kemp AW, Kotz S. Univariate discrete distributions. 3.ª ed. Hoboken: Wiley; 2005.
>> bin glz

@th_norm|La distribución normal y sus derivadas
D[Normal]: X sigue una distribución normal de media μ y varianza $σ^2 > 0$, $X ∼ N(μ, σ^2)$, si su densidad es
+= f(x) = \frac{1}{σ \sqrt{2 π}} \exp(-\frac{(x - μ)^2}{2 σ^2}), \, \, x ∈ ℝ
+ Si $μ = 0$ y $σ = 1$ se llama normal tipificada, y su función de distribución se escribe Φ.
~normal|Probabilidad de los intervalos centrados en la media con radio de una, dos y tres desviaciones estándar.
P[Tipificación]: Si $X ∼ N(μ, σ^2)$, entonces $Z = (X - μ) / σ ∼ N(0, 1)$. En consecuencia, $P(a < X ≤ b) = Φ(\frac{b - μ}{σ}) - Φ(\frac{a - μ}{σ})$, y $P(|X - μ| ≤ 1,96 σ) = 0,95$.
P[Estabilidad]: Si $X_1, …, X_n$ son independientes con $X_i ∼ N(μ_i, σ_i^2)$, entonces $\sum a_i X_i ∼ N(\sum a_i μ_i, \sum a_i^2 σ_i^2)$.
M: La función característica de $N(μ, σ^2)$ es $φ(t) = \exp(i μ t - σ^2 t^2 / 2)$. La de la suma es el producto $\prod φ_i(a_i t)$, que tiene de nuevo la forma de la de una normal, con los parámetros indicados.
ej: Si la presión sistólica siguiera una N(120, 15²), un valor de 150 mmHg tendría z = 2 y sería superado con probabilidad 1 − Φ(2) = 0,023.
## Distribuciones derivadas
D[Ji cuadrado, t de Student y F de Snedecor]: Sean $Z, Z_1, …, Z_ν$ variables $N(0, 1)$ independientes.
+- $χ_ν^2 = \sum_{i=1}^{ν} Z_i^2$ es la distribución ji cuadrado con ν grados de libertad. Su media es ν y su varianza, 2ν.
+- $t_ν = Z / \sqrt{V / ν}$, con $V ∼ χ_ν^2$ independiente de Z, es la t de Student con ν grados de libertad.
+- $F_{m, ν} = \frac{U / m}{V / ν}$, con $U ∼ χ_m^2$ y $V ∼ χ_ν^2$ independientes, es la F de Snedecor.
P: Se cumple $t_ν^2 = F_{1, ν}$, y $t_ν → N(0, 1)$ en distribución cuando $ν → ∞$.
M: Lo primero es inmediato, porque $Z^2 ∼ χ_1^2$. Lo segundo se sigue de que $V / ν → 1$ en probabilidad por la ley de los grandes números, y del teorema de Slutsky.
T[Fisher]: Si $X_1, …, X_n$ son independientes con distribución $N(μ, σ^2)$, entonces:
+- $\bar{X} ∼ N(μ, σ^2 / n)$.
+- $(n - 1) S^2 / σ^2 ∼ χ_{n-1}^2$.
+- $\bar{X}$ y $S^2$ son independientes.
M: Sean $Z_i = (X_i - μ) / σ$ y $\b{A}$ una matriz ortogonal cuya primera fila es $(1/\sqrt{n}, …, 1/\sqrt{n})$. El vector $\b{Y} = \b{A} \b{Z}$ tiene componentes $N(0, 1)$ independientes, porque la densidad conjunta sólo depende de $\sum z_i^2$, que las transformaciones ortogonales conservan. Como $Y_1 = \sqrt{n} \, \bar{Z}$, resulta
+= \sum_{i=1}^{n} (Z_i - \bar{Z})^2 = \sum_{i=1}^{n} Z_i^2 - n \bar{Z}^2 = \sum_{i=2}^{n} Y_i^2 ∼ χ_{n-1}^2
+ y depende sólo de $Y_2, …, Y_n$, independientes de $Y_1$ y, por tanto, de $\bar{X}$.
C[Estadístico de Student]: En las mismas condiciones, $T = \frac{\bar{X} - μ}{S / \sqrt{n}} ∼ t_{n-1}$.
M: Se divide numerador y denominador entre $σ / \sqrt{n}$. El numerador es $N(0, 1)$, el denominador es la raíz de $χ_{n-1}^2 / (n - 1)$ y ambos son independientes por el teorema de Fisher.
! El adjetivo «normal» designa una familia de distribuciones. No califica a los datos ni a las personas de las que proceden.
> Johnson NL, Kotz S, Balakrishnan N. Continuous univariate distributions. 2.ª ed. Nueva York: Wiley; 1994-1995.
> Casella G, Berger RL. Statistical inference. 2.ª ed. Pacific Grove: Duxbury; 2002.
>> normalidad qq expl
`],['Inferencia',String.raw`
@th_tcl|Leyes límite, error estándar y distribución de la media
T[Ley débil de los grandes números]: Sean $X_1, X_2, …$ independientes con la misma distribución, media μ y varianza $σ^2 < ∞$. Entonces $\bar{X}_n → μ$ en probabilidad.
M: $E(\bar{X}_n) = μ$ y, por la independencia, $\Var(\bar{X}_n) = \frac{1}{n^2} \sum \Var(X_i) = \frac{σ^2}{n}$. La desigualdad de Chebyshev da
+= P(|\bar{X}_n - μ| ≥ ε) ≤ \frac{σ^2}{n ε^2} → 0
O: La conclusión se mantiene, incluso con convergencia casi segura, si sólo se supone $E|X| < ∞$ (ley fuerte de Kolmogórov).
T[Teorema central del límite, Lindeberg-Lévy]: Sean $X_1, X_2, …$ independientes con la misma distribución, media μ y varianza $0 < σ^2 < ∞$. Entonces
+= \frac{\sqrt{n} (\bar{X}_n - μ)}{σ} → N(0, 1) \, \, \text{en distribución}
M: Sea φ la función característica de $Y_i = (X_i - μ) / σ$. Como $E(Y) = 0$ y $E(Y^2) = 1$, su desarrollo en el origen es $φ(t) = 1 - t^2 / 2 + o(t^2)$. La función característica de $\frac{1}{\sqrt{n}} \sum Y_i$ es
+= φ(\frac{t}{\sqrt{n}})^n = (1 - \frac{t^2}{2 n} + o(\frac{1}{n}))^n → e^{-t^2 / 2}
+ que es la de la normal tipificada. El teorema de continuidad de Lévy concluye la demostración.
T[Berry-Esseen]: Si además $ρ = E|X - μ|^3 < ∞$, existe una constante universal C, con $C < 0,5$, tal que
+= \sup_{x} |P(\frac{\sqrt{n} (\bar{X}_n - μ)}{σ} ≤ x) - Φ(x)| ≤ \frac{C ρ}{σ^3 \sqrt{n}}
O: La cota precisa la expresión «n grande». La calidad de la aproximación depende de la asimetría de la distribución de partida, por lo que no existe un tamaño, como 30, suficiente en todos los casos.
~tcl|Distribución exacta de la media de n observaciones de una distribución exponencial para varios valores de n.
## Error estándar
D[Error estándar]: Es la desviación estándar de un estimador, $EE(\hat{θ}) = \sqrt{\Var(\hat{θ})}$, y por extensión su estimación.
tab: Estimador | Error estándar estimado ; Media | $s / \sqrt{n}$ ; Proporción | $\sqrt{p (1 - p) / n}$ ; Diferencia de medias independientes | $\sqrt{s_1^2 / n_1 + s_2^2 / n_2}$ ; Logaritmo de la odds ratio | $\sqrt{1/a + 1/b + 1/c + 1/d}$
C: Para reducir a la mitad el error estándar de una media se necesita una muestra cuatro veces mayor.
## Resultados auxiliares
T[Slutsky]: Si $X_n → X$ en distribución y $Y_n → c$ en probabilidad, con c constante, entonces $X_n + Y_n → X + c$ y $X_n Y_n → c X$ en distribución.
T[Método delta]: Si $\sqrt{n} (\hat{θ}_n - θ) → N(0, τ^2)$ en distribución y g es derivable en θ con $g'(θ) ≠ 0$, entonces
+= \sqrt{n} [g(\hat{θ}_n) - g(θ)] → N(0, g'(θ)^2 τ^2) \, \, \text{en distribución}
M: Por ser g derivable, $g(\hat{θ}_n) - g(θ) = g'(θ)(\hat{θ}_n - θ) + R_n$, con $R_n / (\hat{θ}_n - θ) → 0$ en probabilidad. Como $\sqrt{n} (\hat{θ}_n - θ)$ está acotada en probabilidad, $\sqrt{n} R_n → 0$ en probabilidad, y el teorema de Slutsky da el resultado.
C: Si p es una proporción muestral, la varianza aproximada de $\ln \frac{p}{1 - p}$ es $\frac{1}{n p (1 - p)}$, es decir, la suma de los inversos de los recuentos de éxitos y de fracasos. De aquí procede la fórmula del error estándar del logaritmo de la odds ratio.
M: Con $g(p) = \ln p - \ln(1 - p)$, $g'(p) = \frac{1}{p (1 - p)}$. Se multiplica su cuadrado por $p (1 - p) / n$. Además, $\frac{1}{n p (1 - p)} = \frac{1}{n p} + \frac{1}{n (1 - p)}$.
> Billingsley P. Probability and measure. 3.ª ed. Nueva York: Wiley; 1995.
> van der Vaart AW. Asymptotic statistics. Cambridge: Cambridge University Press; 1998.
>> ic bt

@ic|El intervalo de confianza
Sea $X = (X_1, …, X_n)$ una muestra de una distribución $P_θ$, con $θ ∈ Θ ⊂ ℝ$, y sea $α ∈ (0, 1)$.
D[Intervalo de confianza]: Un intervalo de confianza para θ con nivel $1 - α$ es un par de estadísticos $L(X) ≤ U(X)$ tales que
+= P_θ(L(X) ≤ θ ≤ U(X)) ≥ 1 - α \, \, \text{para todo } θ ∈ Θ
+ El primer miembro, como función de θ, es la cobertura del intervalo. Si es igual a $1 - α$ para todo θ, el intervalo es exacto. Si sólo se cumple en el límite cuando $n → ∞$, es asintótico.
O[Interpretación]: En la definición, los extremos L y U son variables aleatorias y θ es una constante. La probabilidad se refiere al procedimiento, antes de observar los datos. Una vez observada la muestra x, el intervalo $[L(x), U(x)]$ contiene a θ o no lo contiene, y no cabe asignar a ese hecho una probabilidad distinta de 0 o 1 sin introducir una distribución a priori sobre θ.
~intervalos|Veinte intervalos de confianza al 95 % calculados con muestras independientes de la misma población. En rojo, el que no contiene el parámetro.
## Construcción mediante una cantidad pivotal
D[Cantidad pivotal]: Es una función $Q(X, θ)$ cuya distribución es la misma para todo $θ ∈ Θ$.
P: Sea Q una cantidad pivotal y sean a y b tales que $P(a ≤ Q ≤ b) = 1 - α$. Si para cada x el conjunto $\{θ : a ≤ Q(x, θ) ≤ b\}$ es un intervalo, dicho intervalo tiene nivel de confianza $1 - α$.
M: El suceso $\{θ ∈ C(X)\}$ coincide con $\{a ≤ Q(X, θ) ≤ b\}$, cuya probabilidad es $1 - α$ y no depende de θ.
T[Intervalo para la media de una normal]: Si $X_1, …, X_n$ son independientes con distribución $N(μ, σ^2)$ y ambos parámetros son desconocidos,
+= \bar{X} ± t_{n-1; 1-α/2} \frac{S}{\sqrt{n}}
+ es un intervalo exacto de nivel $1 - α$ para μ.
M: Por el corolario del teorema de Fisher, $T = \sqrt{n} (\bar{X} - μ) / S ∼ t_{n-1}$, que es una cantidad pivotal. Se cumple $P(-t_{n-1; 1-α/2} ≤ T ≤ t_{n-1; 1-α/2}) = 1 - α$ y basta despejar μ en las dos desigualdades.
P[Intervalo asintótico]: Si $(\hat{θ}_n - θ) / \hat{EE}_n → N(0, 1)$ en distribución, el intervalo $\hat{θ}_n ± z_{1-α/2} \hat{EE}_n$ tiene cobertura asintótica $1 - α$. Se llama intervalo de Wald.
O: Si g es estrictamente creciente, $[g(L), g(U)]$ es un intervalo para $g(θ)$ con la misma cobertura. Por eso los intervalos de RR, OR y HR se calculan en escala logarítmica, donde la aproximación normal es mejor, y se transforman con la función exponencial.
## Dualidad con los contrastes
T: Sea $C(X)$ un intervalo de confianza de nivel $1 - α$. El contraste que rechaza $H_0: θ = θ_0$ si $θ_0 ∉ C(X)$ tiene nivel α. Recíprocamente, si para cada $θ_0$ se dispone de un contraste de nivel α, el conjunto de valores $θ_0$ no rechazados es una región de confianza de nivel $1 - α$.
M: En los dos sentidos se usa la igualdad de sucesos $\{θ_0 ∈ C(X)\} = \{\text{no se rechaza } θ = θ_0\}$ y se toma la probabilidad $P_{θ_0}$.
## Precisión
P: La amplitud del intervalo para la media es $2 t_{n-1; 1-α/2} S / \sqrt{n}$. Crece con el nivel de confianza y con la dispersión, y es de orden $n^{-1/2}$.
ej: En los 4424 adultos de la base NHANES, la presión sistólica tiene media 121,3 mmHg y s = 17,5 mmHg. El error estándar es 0,263 mmHg y el intervalo al 95 %, de 120,7 a 121,8 mmHg.
! El intervalo de confianza de la media no es un intervalo que contenga al 95 % de los individuos. Para eso se usan los intervalos de referencia, aproximadamente $\bar{x} ± 1,96 s$ si la variable es normal.
> Neyman J. Outline of a theory of statistical estimation based on the classical theory of probability. Philos Trans R Soc Lond A 1937;236:333-380.
> Casella G, Berger RL. Statistical inference. 2.ª ed. Pacific Grove: Duxbury; 2002.
>> expl p1 s1 bt

@th_contr|El contraste de hipótesis
D[Hipótesis y contraste]: Sea $Θ = Θ_0 ∪ Θ_1$ una partición del espacio paramétrico. La hipótesis nula es $H_0: θ ∈ Θ_0$ y la alternativa, $H_1: θ ∈ Θ_1$. Un contraste es una función $φ : 𝒳 → [0, 1]$, donde φ(x) es la probabilidad de rechazar $H_0$ cuando se observa x. Si φ sólo toma los valores 0 y 1, el conjunto $R = \{x : φ(x) = 1\}$ es la región crítica.
D[Función de potencia, tamaño y nivel]: La función de potencia es $β_φ(θ) = E_θ[φ(X)]$. El tamaño del contraste es $\sup_{θ ∈ Θ_0} β_φ(θ)$. El contraste tiene nivel α si su tamaño no supera α.
D[Contraste uniformemente más potente]: φ es uniformemente más potente de nivel α si tiene nivel α y, para todo contraste φ' de nivel α y todo $θ ∈ Θ_1$, $β_φ(θ) ≥ β_{φ'}(θ)$.
T[Lema de Neyman-Pearson]: Sean $H_0: θ = θ_0$ y $H_1: θ = θ_1$, con densidades $f_0$ y $f_1$. Sea φ un contraste de tamaño α que vale 1 si $f_1(x) > k f_0(x)$ y 0 si $f_1(x) < k f_0(x)$, para algún $k ≥ 0$. Entonces φ es el de mayor potencia entre los contrastes de nivel α.
M: Sea φ' otro contraste de nivel α. En todo punto x se cumple $[φ(x) - φ'(x)] [f_1(x) - k f_0(x)] ≥ 0$: si el segundo factor es positivo, $φ(x) = 1 ≥ φ'(x)$; si es negativo, $φ(x) = 0 ≤ φ'(x)$. Al integrar,
+= β_φ(θ_1) - β_{φ'}(θ_1) ≥ k [β_φ(θ_0) - β_{φ'}(θ_0)] ≥ 0
+ porque $β_φ(θ_0) = α ≥ β_{φ'}(θ_0)$.
## Contrastes basados en la verosimilitud
D[Verosimilitud]: La función de verosimilitud es $L(θ) = \prod_{i=1}^{n} f(x_i; θ)$ y su logaritmo, $ℓ(θ)$. El estimador de máxima verosimilitud $\hat{θ}$ es el valor que la hace máxima. La función de puntuación es $U(θ) = ℓ'(θ)$ y la información de Fisher, $I(θ) = E_θ[-ℓ''(θ)]$.
D[Tres estadísticos asintóticos]: Para contrastar $H_0: θ = θ_0$:
+- Razón de verosimilitudes: $G^2 = 2 [ℓ(\hat{θ}) - ℓ(θ_0)]$.
+- Wald: $W = (\hat{θ} - θ_0)^2 I(\hat{θ})$.
+- Puntuación, o de Rao: $S = U(θ_0)^2 / I(θ_0)$.
T[Wilks]: En condiciones de regularidad, y bajo $H_0$, los tres estadísticos convergen en distribución a $χ_q^2$, donde q es el número de restricciones que impone $H_0$.
M: Se esboza para un parámetro. El desarrollo de Taylor de ℓ alrededor de $\hat{θ}$, donde $ℓ'(\hat{θ}) = 0$, da $G^2 = -ℓ''(θ^*) (\hat{θ} - θ_0)^2$, con $θ^*$ entre $\hat{θ}$ y $θ_0$. Por la ley de los grandes números, $-ℓ''(θ^*) / I(θ_0) → 1$, y la normalidad asintótica del estimador da $I(θ_0)^{1/2} (\hat{θ} - θ_0) → N(0, 1)$. El cuadrado de una normal tipificada es $χ_1^2$.
O: El contraste de Wald sólo necesita el modelo completo; el de Rao, sólo el modelo restringido. Con muestras pequeñas el de razón de verosimilitudes suele ser el más fiable de los tres.
## Procedimiento
- Se formulan el modelo, $H_0$ y $H_1$ antes de observar los datos.
- Se fija el nivel de significación α.
- Se elige un estadístico cuya distribución bajo $H_0$ sea conocida, y se comprueban sus condiciones de aplicación.
- Se calcula el valor p y se rechaza $H_0$ si $p ≤ α$.
- Se comunica la estimación del efecto con su intervalo de confianza, además de la decisión.
! No rechazar $H_0$ no la demuestra. Para concluir que dos tratamientos son equivalentes hay que tomar la no equivalencia como hipótesis nula.
> Neyman J, Pearson ES. On the problem of the most efficient tests of statistical hypotheses. Philos Trans R Soc Lond A 1933;231:289-337.
> Lehmann EL, Romano JP. Testing statistical hypotheses. 3.ª ed. Nueva York: Springer; 2005.
>> pvalor errores tost elegir

@pvalor|El valor p
D[Valor p]: Sea $T(X)$ un estadístico cuyos valores altos son contrarios a $H_0$. El valor p de la observación x es
+= p(x) = \sup_{θ ∈ Θ_0} P_θ(T(X) ≥ T(x))
+ De forma equivalente, es el menor nivel de significación con el que se rechazaría $H_0$ a la vista de x.
~valorp|El valor p bilateral es la suma de las áreas de las dos colas que quedan más allá del estadístico observado.
T[Distribución bajo la hipótesis nula]: Si $H_0$ es simple y T tiene distribución continua, $p(X)$ sigue bajo $H_0$ una distribución uniforme en $(0, 1)$. En general, $P_θ(p(X) ≤ u) ≤ u$ para todo $u ∈ [0, 1]$ y todo $θ ∈ Θ_0$.
M: Sea G la función de distribución de T bajo $H_0$. Entonces $p(X) = 1 - G(T)$. Como G es continua, $G(T)$ es uniforme en $(0, 1)$ (transformación integral de probabilidad), y también lo es $1 - G(T)$. Si T es discreta, G presenta saltos y la igualdad se convierte en desigualdad.
C: El contraste que rechaza $H_0$ cuando $p(X) ≤ α$ tiene nivel α.
## Lo que el valor p no mide
P[Valor p y probabilidad de la hipótesis nula]: Sea $π_0$ la probabilidad a priori de $H_0$, α el nivel y $1 - β$ la potencia. La probabilidad de que $H_0$ sea cierta cuando se ha rechazado es
+= P(H_0 | \text{rechazo}) = \frac{α π_0}{α π_0 + (1 - β)(1 - π_0)}
M: Es el teorema de Bayes, con $P(\text{rechazo} | H_0) = α$ y $P(\text{rechazo} | H_1) = 1 - β$.
O: Con $α = 0,05$, potencia 0,80 y $π_0 = 0,9$, dicha probabilidad es $0,045 / (0,045 + 0,08) = 0,36$, muy superior a 0,05.
P[Dependencia del tamaño muestral]: Para contrastar $H_0: μ = μ_0$ con el estadístico $Z = \sqrt{n} (\bar{X} - μ_0) / σ$, si $μ ≠ μ_0$, entonces $p(X) → 0$ en probabilidad cuando $n → ∞$, por pequeña que sea la diferencia.
M: $\bar{X} - μ_0 → μ - μ_0 ≠ 0$ en probabilidad, luego $|Z| → ∞$ y $p = 2 [1 - Φ(|Z|)] → 0$.
- Un valor p pequeño no implica que el efecto sea grande ni clínicamente relevante.
- Un valor p grande no implica que $H_0$ sea cierta.
- La diferencia entre un resultado significativo y otro que no lo es puede no ser significativa.
## Presentación
Se escribe el valor p con tres decimales, o $p < 0,001$ si es menor, acompañado del estadístico, sus grados de libertad, la estimación y el intervalo de confianza. BioTabula muestra «<0,001» en ese caso; al situar el puntero sobre la celda aparece el valor exacto.
ej: En la base de bajo peso al nacer, la comparación del peso según el tabaco da t = 2,65 y p = 0,009, con una diferencia de medias de 284 g (IC 95 %: 73 a 495 g).
> Wasserstein RL, Lazar NA. The ASA statement on p-values: context, process, and purpose. Am Stat 2016;70:129-133.
> Lehmann EL, Romano JP. Testing statistical hypotheses. 3.ª ed. Nueva York: Springer; 2005.
>> efecto ic

@errores|Errores de tipo I y II, y potencia
D[Errores de decisión]: El error de tipo I consiste en rechazar $H_0$ siendo cierta, y el de tipo II, en no rechazarla siendo falsa. Para $θ ∈ Θ_1$, la probabilidad del error de tipo II es $β(θ) = 1 - β_φ(θ)$ y la potencia, $1 - β(θ)$.
tab: Decisión | $H_0$ cierta | $H_1$ cierta ; Se rechaza $H_0$ | Error de tipo I, probabilidad ≤ α | Correcta, probabilidad 1 − β ; No se rechaza $H_0$ | Correcta, probabilidad ≥ 1 − α | Error de tipo II, probabilidad β
~potencia|Distribución del estadístico bajo la hipótesis nula y bajo una alternativa. Las áreas representan α y β.
T[Potencia del contraste de una media]: Sean $X_1, …, X_n$ independientes con distribución $N(μ, σ^2)$ y σ conocida. La potencia del contraste bilateral de $H_0: μ = μ_0$ con nivel α es, con $λ = \sqrt{n} (μ - μ_0) / σ$,
+= 1 - β(μ) = Φ(-z_{1-α/2} - λ) + Φ(-z_{1-α/2} + λ)
M: El estadístico $Z = \sqrt{n} (\bar{X} - μ_0) / σ$ sigue una distribución $N(λ, 1)$. La potencia es $P(Z < -z_{1-α/2}) + P(Z > z_{1-α/2})$; se resta λ en ambos términos y se aplica la simetría de Φ.
C: La potencia es una función creciente de $|λ|$. Aumenta con el tamaño de la muestra, con la magnitud del efecto y con α, y disminuye con la variabilidad. Si $μ = μ_0$, vale α.
C[Tamaño de muestra]: Si se desprecia el término de la cola opuesta, la condición $1 - β(μ) = 1 - β$ equivale a
+= n = \frac{(z_{1-α/2} + z_{1-β})^2 σ^2}{(μ - μ_0)^2}
P[Compromiso entre los dos errores]: Con n fijo y en la familia de contrastes de Neyman-Pearson, β es una función decreciente de α. Sólo un aumento de la información, es decir, de n o de la precisión de las medidas, reduce ambos errores a la vez.
## Potencia calculada después del estudio
P: En el contraste anterior, la potencia evaluada en el efecto observado, $\hat{λ} = z$, es una función creciente de $|z|$ y, por tanto, decreciente del valor p. Si $p = α$, vale aproximadamente 1/2.
M: Se sustituye λ por z: $Φ(-z_{1-α/2} + |z|) + Φ(-z_{1-α/2} - |z|)$. Si $|z| = z_{1-α/2}$, el primer término es $Φ(0) = 1/2$ y el segundo es despreciable.
O: La potencia observada no añade información al valor p. Para valorar un resultado no significativo se examina el intervalo de confianza: indica qué efectos son compatibles con los datos.
> Hoenig JM, Heisey DM. The abuse of power: the pervasive fallacy of power calculations for data analysis. Am Stat 2001;55:19-24.
> Cohen J. Statistical power analysis for the behavioral sciences. 2.ª ed. Hillsdale: Lawrence Erlbaum; 1988.
>> w2 w3 w4 th_n

@efecto|El tamaño del efecto
D[Tamaño del efecto]: Es un parámetro que mide la magnitud del alejamiento respecto a $H_0$ y que, a diferencia de los estadísticos de contraste, no depende del tamaño de la muestra.
## Diferencias tipificadas
D[d de Cohen]: Para dos poblaciones con medias $μ_1$ y $μ_2$ y desviación estándar común σ, $δ = (μ_1 - μ_2) / σ$. Su estimador es $d = (\bar{x}_1 - \bar{x}_2) / s_p$, con $s_p^2 = \frac{(n_1 - 1) s_1^2 + (n_2 - 1) s_2^2}{n_1 + n_2 - 2}$.
P[Relación con la t de Student]: $t = d \sqrt{\frac{n_1 n_2}{n_1 + n_2}}$. Bajo normalidad, t sigue una t no central con $n_1 + n_2 - 2$ grados de libertad y parámetro $δ \sqrt{\frac{n_1 n_2}{n_1 + n_2}}$.
D[g de Hedges]: Como d es un estimador sesgado de δ, se corrige con $g = J d$, donde, con $ν = n_1 + n_2 - 2$, $J = \frac{Γ(ν/2)}{\sqrt{ν/2} \, Γ((ν - 1)/2)} ≈ 1 - \frac{3}{4 ν - 1}$.
P[Interpretación probabilística]: Si las dos poblaciones son normales con igual varianza, $P(X_1 > X_2) = Φ(δ / \sqrt{2})$.
M: $X_1 - X_2 ∼ N(μ_1 - μ_2, 2 σ^2)$, luego $P(X_1 - X_2 > 0) = Φ(\frac{μ_1 - μ_2}{σ \sqrt{2}})$.
## Proporción de varianza explicada
D[Eta cuadrado, omega cuadrado y épsilon cuadrado]: En un análisis de la varianza con suma de cuadrados del efecto $SC_e$, del error $SC_r$ y total $SC_t$, y medias cuadráticas MC,
+= η^2 = \frac{SC_e}{SC_t}, \, \, η_p^2 = \frac{SC_e}{SC_e + SC_r}, \, \, ω^2 = \frac{SC_e - gl_e MC_r}{SC_t + MC_r}, \, \, ε^2 = \frac{SC_e - gl_e MC_r}{SC_t}
O: η² sobreestima el parámetro poblacional, porque $E(SC_e) > 0$ aunque el efecto sea nulo. ω² y ε² corrigen gran parte del sesgo.
## Tablas de contingencia
D[Medidas para una tabla 2 × 2]: Con riesgos $p_1$ y $p_0$, la diferencia de riesgos es $DR = p_1 - p_0$, el riesgo relativo, $RR = p_1 / p_0$, la odds ratio, $OR = \frac{p_1 / (1 - p_1)}{p_0 / (1 - p_0)}$, y el número necesario a tratar, $NNT = 1 / |DR|$.
P[Relación entre OR y RR]: $RR = \frac{OR}{1 - p_0 + p_0 OR}$. En consecuencia, la OR está siempre más alejada de 1 que el RR, y ambas coinciden en el límite cuando $p_0 → 0$.
M: De la definición, $\frac{p_1}{1 - p_1} = OR \frac{p_0}{1 - p_0}$; se despeja $p_1 = \frac{p_0 OR}{1 - p_0 + p_0 OR}$ y se divide entre $p_0$. El denominador es mayor que 1 si $OR > 1$ y menor que 1 si $OR < 1$.
D[V de Cramér]: $V = \sqrt{\frac{χ^2}{n (\min(f, c) - 1)}}$, con f filas y c columnas. Está en $[0, 1]$ y, en las tablas 2 × 2, es el valor absoluto del coeficiente φ.
## Valores orientativos de Cohen
tab: Medida | Pequeño | Mediano | Grande ; d | 0,20 | 0,50 | 0,80 ; r | 0,10 | 0,30 | 0,50 ; η² | 0,01 | 0,06 | 0,14 ; f | 0,10 | 0,25 | 0,40
! Estos umbrales son convencionales. La relevancia clínica se juzga por comparación con la diferencia mínima importante de cada variable, no con la tabla.
ej: En el ensayo de la estreptomicina mejoraron 38 de 55 pacientes tratados y 17 de 52 controles: RR = 2,11, DR = 0,364 y NNT = 3.
> Cohen J. Statistical power analysis for the behavioral sciences. 2.ª ed. Hillsdale: Lawrence Erlbaum; 1988.
> Hedges LV, Olkin I. Statistical methods for meta-analysis. Orlando: Academic Press; 1985.
>> t2 anova th_n

@th_bayes|Inferencia bayesiana
D[Modelo bayesiano]: Consta de un modelo para los datos, $f(x | θ)$, y de una distribución a priori $π(θ)$ sobre Θ, que expresa la incertidumbre sobre el parámetro antes de observar x.
T[Distribución a posteriori]: La distribución de θ condicionada a los datos tiene densidad
+= π(θ | x) = \frac{f(x | θ) π(θ)}{\int_Θ f(x | t) π(t) \, dt}
+ siempre que el denominador, llamado verosimilitud marginal, sea finito y positivo.
M: Es el teorema de Bayes para densidades: la densidad conjunta $f(x | θ) π(θ)$ se divide entre la marginal de x.
## Resumen de la distribución a posteriori
P[Estimador de Bayes]: Con pérdida cuadrática, la pérdida esperada a posteriori se hace mínima en la media a posteriori; con pérdida absoluta, en la mediana a posteriori.
M: Es la caracterización de la media y de la mediana como soluciones de un problema de mínimos, aplicada a la distribución $π(θ | x)$.
D[Intervalo de credibilidad]: Un intervalo $[a, b]$ tiene credibilidad $1 - α$ si $P(a ≤ θ ≤ b | x) = 1 - α$. A diferencia del intervalo de confianza, es una afirmación sobre θ condicionada a los datos observados.
## Familias conjugadas
P[Beta-binomial]: Si $X | θ ∼ B(n, θ)$ y $θ ∼ Be(a, b)$, entonces $θ | x ∼ Be(a + x, b + n - x)$, con media
+= E(θ | x) = \frac{a + b}{a + b + n} · \frac{a}{a + b} + \frac{n}{a + b + n} · \frac{x}{n}
M: $π(θ | x)$ es proporcional a $θ^x (1 - θ)^{n - x} θ^{a - 1} (1 - θ)^{b - 1}$, que es el núcleo de la distribución beta indicada. Su media es $(a + x) / (a + b + n)$, que se descompone como se indica.
O: La media a posteriori es un promedio ponderado de la media a priori y de la proporción observada. El peso de los datos tiende a 1 cuando $n → ∞$.
P[Normal-normal]: Si $\bar{X} | μ ∼ N(μ, σ^2 / n)$ con σ conocida y $μ ∼ N(m, τ^2)$, entonces $μ | \bar{x}$ es normal, con precisión $\frac{1}{τ^2} + \frac{n}{σ^2}$ y media igual al promedio de m y $\bar{x}$ ponderado por sus precisiones.
## Contraste de hipótesis
D[Factor de Bayes]: Para dos hipótesis con distribuciones a priori $π_1$ y $π_0$ sobre sus parámetros,
+= BF_{10} = \frac{\int f(x | θ) π_1(θ) \, dθ}{\int f(x | θ) π_0(θ) \, dθ}
P: La ventaja a posteriori de $H_1$ frente a $H_0$ es $BF_{10}$ multiplicado por la ventaja a priori.
tab: $BF_{10}$ | Evidencia a favor de $H_1$ (Jeffreys) ; 1 a 3 | Anecdótica ; 3 a 10 | Moderada ; 10 a 30 | Fuerte ; 30 a 100 | Muy fuerte ; Más de 100 | Extrema
P[Razón de Savage-Dickey]: Si $H_0: θ = θ_0$ es un caso particular de $H_1$ y las distribuciones a priori de los demás parámetros coinciden, $BF_{01} = π(θ_0 | x, H_1) / π(θ_0 | H_1)$.
## Comportamiento asintótico
T[Bernstein-von Mises]: En un modelo regular con parámetro verdadero $θ_0$ interior a Θ, y si la distribución a priori tiene densidad continua y positiva en $θ_0$, la distancia en variación total entre la distribución a posteriori y la $N(\hat{θ}_n, I_n(θ_0)^{-1})$ tiende a cero en probabilidad.
O: Con muestras grandes, los intervalos de credibilidad y de confianza coinciden aproximadamente y la distribución a priori deja de influir. El factor de Bayes, en cambio, sigue dependiendo de la distribución a priori del parámetro contrastado.
> Bernardo JM, Smith AFM. Bayesian theory. Chichester: Wiley; 1994.
> Kass RE, Raftery AE. Bayes factors. J Am Stat Assoc 1995;90:773-795.
>> by1 by5 by2 th_contr

@multiples|Comparaciones múltiples
D[Tasas de error]: Se contrastan m hipótesis, de las que $m_0$ son ciertas. Sean R el número de rechazos y V el de hipótesis ciertas rechazadas. La tasa de error por familia es $FWER = P(V ≥ 1)$ y la tasa de falsos descubrimientos, $FDR = E[V / \max(R, 1)]$.
P: Si los m contrastes son independientes, tienen tamaño α y todas las hipótesis nulas son ciertas, $FWER = 1 - (1 - α)^m$. Con $α = 0,05$ y $m = 10$, vale 0,40.
P: Siempre $FDR ≤ FWER$, con igualdad si $m_0 = m$.
M: $V / \max(R, 1) ≤ I(V ≥ 1)$; se toman esperanzas. Si todas las hipótesis nulas son ciertas, $V = R$ y se da la igualdad.
## Control del error por familia
T[Bonferroni]: Si se rechaza $H_i$ cuando $p_i ≤ α / m$, entonces $FWER ≤ α$, sea cual sea la dependencia entre los contrastes.
M: Por la desigualdad de Boole, $FWER = P(∪_{i ∈ I_0} \{p_i ≤ α / m\}) ≤ \sum_{i ∈ I_0} P(p_i ≤ α / m) ≤ m_0 α / m ≤ α$.
T[Holm]: Sean $p_{(1)} ≤ … ≤ p_{(m)}$ los valores p ordenados. Se rechazan $H_{(1)}, …, H_{(k-1)}$, donde k es el menor índice con $p_{(k)} > \frac{α}{m - k + 1}$. Este procedimiento controla $FWER ≤ α$ y rechaza al menos las mismas hipótesis que el de Bonferroni.
M: Sea j el índice de la primera hipótesis cierta en el orden de los valores p. Antes de ella sólo hay hipótesis falsas, luego $j - 1 ≤ m - m_0$ y $m - j + 1 ≥ m_0$. Si se rechaza alguna hipótesis cierta, entonces se rechaza $H_{(j)}$ y $p_{(j)} ≤ \frac{α}{m - j + 1} ≤ \frac{α}{m_0}$. La probabilidad de que algún valor p de las $m_0$ hipótesis ciertas sea menor o igual que $α / m_0$ no supera α, por la desigualdad de Boole.
D[Tukey]: En el análisis de la varianza con k grupos de igual tamaño n, el estadístico del recorrido studentizado es $q = \frac{\max \bar{X}_i - \min \bar{X}_i}{\sqrt{MC_r / n}}$. Los intervalos $\bar{X}_i - \bar{X}_j ± q_{k, ν; 1-α} \sqrt{MC_r / n}$ tienen confianza simultánea $1 - α$ para todas las parejas.
T[Scheffé]: Los intervalos para todas las combinaciones lineales $\sum c_i μ_i$ con $\sum c_i = 0$,
+= \sum c_i \bar{X}_i ± \sqrt{(k - 1) F_{k-1, ν; 1-α}} \sqrt{MC_r \sum \frac{c_i^2}{n_i}}
+ tienen confianza simultánea $1 - α$.
## Control de los falsos descubrimientos
T[Benjamini-Hochberg]: Sea k el mayor índice con $p_{(k)} ≤ \frac{k}{m} q$, y se rechazan $H_{(1)}, …, H_{(k)}$. Si los contrastes son independientes, $FDR ≤ \frac{m_0}{m} q ≤ q$.
O: El control de FWER es adecuado cuando un solo falso positivo invalida la conclusión, como en un ensayo confirmatorio. El de FDR lo es en estudios exploratorios con muchos contrastes, como los de expresión génica.
> Holm S. A simple sequentially rejective multiple test procedure. Scand J Stat 1979;6:65-70.
> Benjamini Y, Hochberg Y. Controlling the false discovery rate: a practical and powerful approach to multiple testing. J R Stat Soc B 1995;57:289-300.
> Hochberg Y, Tamhane AC. Multiple comparison procedures. Nueva York: Wiley; 1987.
>> anova kw

@th_sim|Simulación y métodos de Monte Carlo
D[Estimador de Monte Carlo]: Sea $θ = E[g(X)]$ y sean $X_1, …, X_B$ simulaciones independientes de X. El estimador de Monte Carlo es $\hat{θ}_B = \frac{1}{B} \sum_{b=1}^{B} g(X_b)$.
T: Si $τ^2 = \Var[g(X)] < ∞$, $\hat{θ}_B$ es insesgado, converge a θ con probabilidad 1 y
+= \sqrt{B} (\hat{θ}_B - θ) → N(0, τ^2) \, \, \text{en distribución}
M: Es la ley fuerte de los grandes números y el teorema central del límite aplicados a las variables independientes $g(X_b)$.
C: El error estándar de Monte Carlo es $\hat{τ} / \sqrt{B}$. Si se estima una probabilidad p, vale $\sqrt{p (1 - p) / B}$: con $B = 10000$ y $p = 0,05$, es 0,0022. El orden de convergencia, $B^{-1/2}$, no depende de la dimensión de X.
## Generación de variables aleatorias
T[Método de la inversa]: Sea F una función de distribución y $F^{-1}(u) = \inf \{x : F(x) ≥ u\}$. Si U es uniforme en $(0, 1)$, la variable $F^{-1}(U)$ tiene función de distribución F.
M: Como F es no decreciente y continua por la derecha, $F^{-1}(u) ≤ x$ si y sólo si $u ≤ F(x)$. Por tanto, $P(F^{-1}(U) ≤ x) = P(U ≤ F(x)) = F(x)$.
P[Vectores con correlación dada]: Sea $\b{R} = \b{L} \b{L}'$ la factorización de Cholesky de una matriz de correlaciones definida positiva y $\b{Z}$ un vector de normales tipificadas independientes. Entonces $\b{X} = \b{L} \b{Z}$ es normal con matriz de covarianzas $\b{R}$.
M: $\Cov(\b{X}) = \b{L} E(\b{Z} \b{Z}') \b{L}' = \b{L} \b{L}' = \b{R}$.
O: Si después se transforma cada componente con $F_j^{-1}(Φ(X_j))$, se obtienen variables con distribuciones marginales $F_j$ y dependencia dada por una cópula normal. La correlación de Pearson resultante no coincide exactamente con la de $\b{R}$.
## Análisis de sensibilidad
En un modelo $Y = g(X_1, …, X_k)$ con entradas aleatorias independientes, la importancia de cada una se mide por el índice de primer orden $S_j = \frac{\Var[E(Y | X_j)]}{\Var(Y)}$.
P: Si las entradas son independientes, $\sum_j S_j ≤ 1$, con igualdad si y sólo si g es aditiva, salvo en un conjunto de probabilidad nula.
! Una simulación cuantifica las consecuencias del modelo y de las distribuciones supuestas. El error de Monte Carlo no incluye el error debido a que dichas hipótesis sean falsas.
> Robert CP, Casella G. Monte Carlo statistical methods. 2.ª ed. Nueva York: Springer; 2004.
> Metropolis N, Ulam S. The Monte Carlo method. J Am Stat Assoc 1949;44:335-341.
>> simu ajd

@th_rem|Remuestreo: autodocimado y permutaciones
## Contrastes de permutación
D[Contraste de permutación]: Sea $\b{X}$ un vector de datos cuya distribución, bajo $H_0$, es invariante por un grupo finito G de transformaciones. Dado un estadístico T, el valor p de permutación es
+= p(x) = \frac{1}{|G|} \sum_{g ∈ G} I[T(g x) ≥ T(x)]
T[Exactitud]: Bajo $H_0$, $P(p(\b{X}) ≤ α) ≤ α$ para todo $α ∈ [0, 1]$, sin ninguna hipótesis sobre la forma de la distribución.
M: Condicionado a la órbita $\{g x : g ∈ G\}$, y por la invariancia, el vector observado tiene la misma distribución que $g x$ con g elegido al azar en G. El rango de $T(\b{X})$ dentro de la órbita es, por tanto, uniforme salvo empates, y la proporción de elementos de G con $p(g x) ≤ α$ no supera α. Al promediar sobre las órbitas se obtiene el resultado.
O: En la comparación de dos grupos, G es el conjunto de las $\binom{n_1 + n_2}{n_1}$ asignaciones posibles. La invariancia exige que bajo $H_0$ las dos distribuciones sean idénticas, y no sólo sus medias. En un ensayo aleatorizado la propia asignación al azar la garantiza.
P[Permutaciones al azar]: Si se toman B elementos de G al azar y m de ellos cumplen $T(g x) ≥ T(x)$, el valor $\frac{m + 1}{B + 1}$ es un valor p válido.
## Autodocimado (bootstrap)
D[Principio de sustitución]: La distribución de $\hat{θ} - θ$ cuando los datos proceden de F se aproxima por la de $\hat{θ}^* - \hat{θ}$ cuando proceden de la distribución empírica $F_n$. Las muestras de $F_n$ se obtienen por muestreo con reposición de los n datos.
D[Error estándar e intervalos]: Con B réplicas $\hat{θ}_1^*, …, \hat{θ}_B^*$, el error estándar es su desviación estándar. El intervalo de percentiles está formado por los cuantiles $α/2$ y $1 - α/2$ de las réplicas. El intervalo BCa sustituye esos órdenes por
+= α_1 = Φ(\hat{z}_0 + \frac{\hat{z}_0 + z_{α/2}}{1 - \hat{a} (\hat{z}_0 + z_{α/2})}), \, \, α_2 = Φ(\hat{z}_0 + \frac{\hat{z}_0 + z_{1-α/2}}{1 - \hat{a} (\hat{z}_0 + z_{1-α/2})})
+ donde $\hat{z}_0 = Φ^{-1}(\text{proporción de réplicas menores que } \hat{θ})$ corrige el sesgo y $\hat{a}$, calculada con el método de la navaja, corrige la aceleración.
T[Validez para la media]: Si $E(X^2) < ∞$, con probabilidad 1
+= \sup_x |P^*(\sqrt{n} (\bar{X}^* - \bar{X}) ≤ x) - P(\sqrt{n} (\bar{X} - μ) ≤ x)| → 0
O: El error de cobertura del intervalo de percentiles es de orden $n^{-1/2}$ en cada cola, y el del intervalo BCa, de orden $n^{-1}$. El método falla con estadísticos no regulares, como el máximo de la muestra, y con muestras muy pequeñas.
## Validación cruzada
D: La muestra se divide en K partes. Para cada una se ajusta el modelo con las demás y se calcula el error de predicción en la parte excluida. La media de los K errores estima el error de predicción fuera de la muestra.
! La semilla determina la sucesión de números seudoaleatorios. Con la misma semilla se obtienen los mismos resultados, y conviene citarla en la publicación.
> Efron B, Tibshirani RJ. An introduction to the bootstrap. Nueva York: Chapman & Hall; 1993.
> Davison AC, Hinkley DV. Bootstrap methods and their application. Cambridge: Cambridge University Press; 1997.
> Good P. Permutation, parametric and bootstrap tests of hypotheses. 3.ª ed. Nueva York: Springer; 2005.
>> bt expl th_sim

@th_per|Valores perdidos e imputación
Sea $\b{Y}$ la matriz completa de datos, dividida en la parte observada $\b{Y}_{obs}$ y la perdida $\b{Y}_{per}$, y sea $\b{R}$ la matriz que indica qué valores se observan, con distribución $f(\b{R} | \b{Y}, ψ)$.
D[Mecanismos de pérdida, Rubin]: La pérdida es
+- completamente al azar (MCAR), si $f(\b{R} | \b{Y}, ψ) = f(\b{R} | ψ)$;
+- al azar (MAR), si $f(\b{R} | \b{Y}, ψ) = f(\b{R} | \b{Y}_{obs}, ψ)$;
+- no al azar (MNAR), si depende de $\b{Y}_{per}$ incluso condicionada a $\b{Y}_{obs}$.
T[Pérdida ignorable]: Si el mecanismo es MAR y los parámetros θ, del modelo de los datos, y ψ son distintos, es decir, su espacio conjunto es un producto, la inferencia por verosimilitud sobre θ se puede basar en $L(θ) = f(\b{Y}_{obs} | θ)$ sin modelar $\b{R}$.
M: La densidad de lo observado es $\int f(\b{Y} | θ) f(\b{R} | \b{Y}, ψ) \, d\b{Y}_{per}$. Con MAR, el segundo factor no depende de $\b{Y}_{per}$ y sale de la integral: $f(\b{R} | \b{Y}_{obs}, ψ) f(\b{Y}_{obs} | θ)$. Como función de θ es proporcional a $f(\b{Y}_{obs} | θ)$.
O: La hipótesis MAR no se puede contrastar con los datos observados, porque el valor que la distingue de MNAR es precisamente el que falta. La prueba de Little contrasta MCAR.
P[Efecto de imputar la media]: Si se observan m de n valores y se sustituyen los perdidos por la media observada, la varianza calculada es $\frac{m - 1}{n - 1} s_{obs}^2$, menor que $s_{obs}^2$.
M: Los valores imputados aportan cero a la suma de cuadrados, que sigue siendo $(m - 1) s_{obs}^2$, y el divisor pasa a ser $n - 1$.
## Algoritmo EM
D: A partir de $θ_0$ se alternan dos pasos. En el paso E se calcula $Q(θ | θ_t) = E[\ln f(\b{Y} | θ) | \b{Y}_{obs}, θ_t]$. En el paso M se toma como $θ_{t+1}$ el valor que hace máxima $Q(θ | θ_t)$.
T: En cada iteración, $ℓ_{obs}(θ_{t+1}) ≥ ℓ_{obs}(θ_t)$.
M: Se escribe $ℓ_{obs}(θ) = Q(θ | θ_t) - H(θ | θ_t)$, con $H(θ | θ_t) = E[\ln f(\b{Y}_{per} | \b{Y}_{obs}, θ) | \b{Y}_{obs}, θ_t]$. Por la desigualdad de Jensen, $H(θ | θ_t) ≤ H(θ_t | θ_t)$ para todo θ. Como Q no decrece en el paso M, la diferencia tampoco.
## Imputación múltiple
D[Imputación múltiple]: Se generan M conjuntos completos, extrayendo $\b{Y}_{per}$ de su distribución predictiva a posteriori $f(\b{Y}_{per} | \b{Y}_{obs})$; se analiza cada uno y se combinan los resultados.
T[Reglas de Rubin]: Sean $\hat{θ}_m$ y $U_m$ la estimación y su varianza en el conjunto m. Sean $\bar{θ} = \frac{1}{M} \sum \hat{θ}_m$, $\bar{U} = \frac{1}{M} \sum U_m$ y $B = \frac{1}{M - 1} \sum (\hat{θ}_m - \bar{θ})^2$. La varianza total de $\bar{θ}$ es
+= T = \bar{U} + (1 + \frac{1}{M}) B
+ y $(\bar{θ} - θ) / \sqrt{T}$ se aproxima por una t con $ν = (M - 1) [1 + \frac{\bar{U}}{(1 + 1/M) B}]^2$ grados de libertad.
M: La descomposición es la ley de la varianza total aplicada a la distribución a posteriori: $\Var(θ | \b{Y}_{obs}) = E[\Var(θ | \b{Y}) | \b{Y}_{obs}] + \Var[E(θ | \b{Y}) | \b{Y}_{obs}]$. $\bar{U}$ estima el primer término y B, el segundo. El término $B / M$ se añade porque M es finito.
! Los datos no deben imputarse una sola vez y analizarse después como si fueran completos: el error estándar no incluiría la incertidumbre de la imputación.
> Little RJA, Rubin DB. Statistical analysis with missing data. 3.ª ed. Hoboken: Wiley; 2019.
> Dempster AP, Laird NM, Rubin DB. Maximum likelihood from incomplete data via the EM algorithm. J R Stat Soc B 1977;39:1-38.
> van Buuren S. Flexible imputation of missing data. 2.ª ed. Boca Raton: Chapman & Hall/CRC; 2018.
>> mva mia mii mir

@th_n|Tamaño de la muestra y potencia
El tamaño de la muestra se determina imponiendo una condición sobre la precisión del estimador o sobre la potencia del contraste. En lo que sigue $z_q$ es el cuantil de orden q de $N(0, 1)$.
## Estimación con una precisión dada
P[Una proporción]: Para que el intervalo de Wald de nivel $1 - α$ tenga semiamplitud no mayor que e basta que
+= n ≥ \frac{z_{1-α/2}^2 \, p (1 - p)}{e^2}
+ El segundo miembro es máximo cuando $p = 1/2$.
M: Se impone $z_{1-α/2} \sqrt{p (1 - p) / n} ≤ e$ y se despeja n. La función $p (1 - p)$ alcanza su máximo, 1/4, en $p = 1/2$.
C: Con confianza del 95 %, $p = 0,5$ y $e = 0,05$ resulta $n = 385$.
P[Población finita]: En una población de N individuos el tamaño necesario es $n_f = \frac{n}{1 + (n - 1) / N}$.
M: La varianza del muestreo sin reposición incluye el factor $\frac{N - n_f}{N - 1}$. La igualdad $\frac{1}{n_f} · \frac{N - n_f}{N - 1} = \frac{1}{n}$ da $n_f = \frac{n N}{N - 1 + n}$, que es la expresión indicada.
P[Una media]: $n ≥ (z_{1-α/2} σ / e)^2$.
## Contraste con una potencia dada
T[Comparación de dos medias]: Para detectar una diferencia Δ entre dos grupos independientes de igual tamaño, con desviación estándar común σ, nivel bilateral α y potencia $1 - β$, el tamaño aproximado de cada grupo es
+= n = \frac{2 σ^2 (z_{1-α/2} + z_{1-β})^2}{Δ^2}
M: $\bar{X}_1 - \bar{X}_2$ tiene varianza $2 σ^2 / n$. El estadístico tipificado es $N(λ, 1)$, con $λ = Δ / \sqrt{2 σ^2 / n}$. Despreciando la cola opuesta, la potencia es $Φ(λ - z_{1-α/2})$; igualarla a $1 - β$ equivale a $λ = z_{1-α/2} + z_{1-β}$, y se despeja n.
P[Comparación de dos proporciones]: Con $\bar{p} = (p_1 + p_2) / 2$,
+= n = \frac{(z_{1-α/2} \sqrt{2 \bar{p} (1 - \bar{p})} + z_{1-β} \sqrt{p_1 (1 - p_1) + p_2 (1 - p_2)})^2}{(p_1 - p_2)^2}
P[Correlación]: Para contrastar $ρ = 0$ frente a un valor ρ, $n = (\frac{z_{1-α/2} + z_{1-β}}{\text{artanh } ρ})^2 + 3$.
T[Schoenfeld]: En la comparación de dos curvas de supervivencia con riesgos proporcionales y asignación igual, el número total de sucesos necesario es $D = \frac{4 (z_{1-α/2} + z_{1-β})^2}{(\ln HR)^2}$. El tamaño de la muestra es D dividido entre la probabilidad de observar el suceso.
## Ajustes
- Pérdidas: si se espera una proporción w de abandonos, n se divide entre $1 - w$.
- Conglomerados: n se multiplica por el efecto del diseño, $1 + (m - 1) ρ$.
- Grupos desiguales con razón $k = n_2 / n_1$: $n_1 = \frac{k + 1}{2 k} n$, donde n es el tamaño por grupo con reparto igual.
! La diferencia Δ debe ser la mínima clínicamente relevante. Tomar la observada en un estudio piloto pequeño introduce un sesgo, porque los efectos significativos en estudios pequeños tienden a estar sobrestimados.
> Chow SC, Shao J, Wang H, Lokhnygina Y. Sample size calculations in clinical research. 3.ª ed. Boca Raton: Chapman & Hall/CRC; 2018.
> Schoenfeld DA. Sample-size formula for the proportional-hazards regression model. Biometrics 1983;39:499-503.
>> n1 n2 n3 n4 w2
`],['Comparación de grupos',String.raw`
@th_t|La prueba t de Student
T[Una muestra]: Sean $X_1, …, X_n$ independientes con distribución $N(μ, σ^2)$. Bajo $H_0: μ = μ_0$,
+= T = \frac{\bar{X} - μ_0}{S / \sqrt{n}} ∼ t_{n-1}
+ El contraste que rechaza $H_0$ si $|T| > t_{n-1; 1-α/2}$ tiene tamaño α y equivale al de razón de verosimilitudes.
M: La distribución es el corolario del teorema de Fisher. Las verosimilitudes maximizadas con y sin la restricción dan el cociente $Λ = [\frac{\sum (X_i - \bar{X})^2}{\sum (X_i - μ_0)^2}]^{n/2}$. Como $\sum (X_i - μ_0)^2 = \sum (X_i - \bar{X})^2 + n (\bar{X} - μ_0)^2$, resulta $Λ = (1 + \frac{T^2}{n - 1})^{-n/2}$, función decreciente de $|T|$.
## Muestras relacionadas
Dados n pares $(X_i, Y_i)$ independientes entre sí, se definen las diferencias $D_i = X_i - Y_i$ y se aplica el teorema anterior a $D_1, …, D_n$ con $μ_0 = 0$. La hipótesis de normalidad se refiere a las diferencias.
P[Eficiencia del emparejamiento]: Si X e Y tienen varianza σ² y correlación ρ, $\Var(\bar{D}) = 2 σ^2 (1 - ρ) / n$, mientras que con dos muestras independientes de tamaño n la varianza de la diferencia es $2 σ^2 / n$. El diseño emparejado es más preciso si $ρ > 0$.
## Dos muestras independientes
T[Varianzas iguales]: Sean dos muestras independientes, de tamaños $n_1$ y $n_2$, de distribuciones $N(μ_1, σ^2)$ y $N(μ_2, σ^2)$, y sea $S_p^2$ la varianza combinada. Entonces
+= T = \frac{(\bar{X}_1 - \bar{X}_2) - (μ_1 - μ_2)}{S_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}} ∼ t_{n_1 + n_2 - 2}
M: $\bar{X}_1 - \bar{X}_2 ∼ N(μ_1 - μ_2, σ^2 (\frac{1}{n_1} + \frac{1}{n_2}))$. Además $(n_1 + n_2 - 2) S_p^2 / σ^2$ es suma de dos ji cuadrado independientes, con $n_1 - 1$ y $n_2 - 1$ grados de libertad, luego es $χ_{n_1 + n_2 - 2}^2$. Es independiente de las medias por el teorema de Fisher. El cociente es, por definición, una t.
P[Varianzas distintas, Welch-Satterthwaite]: Si $σ_1^2 ≠ σ_2^2$, la distribución de
+= T' = \frac{(\bar{X}_1 - \bar{X}_2) - (μ_1 - μ_2)}{\sqrt{S_1^2 / n_1 + S_2^2 / n_2}}
+ se aproxima por una t con grados de libertad
+= ν = \frac{(s_1^2 / n_1 + s_2^2 / n_2)^2}{\frac{(s_1^2 / n_1)^2}{n_1 - 1} + \frac{(s_2^2 / n_2)^2}{n_2 - 1}}
M: Sea $V = S_1^2 / n_1 + S_2^2 / n_2$. Se busca ν tal que $ν V / E(V)$ tenga la misma varianza que $χ_ν^2$, es decir, $\Var(V) = 2 E(V)^2 / ν$. Como $\Var(S_j^2) = 2 σ_j^4 / (n_j - 1)$, basta despejar ν y sustituir las varianzas por sus estimaciones.
O: Cuando las varianzas y los tamaños son distintos, el contraste con varianza combinada no conserva el nivel α. El de Welch lo conserva aproximadamente y pierde muy poca potencia si las varianzas son iguales, por lo que es recomendable como opción general.
## Robustez
Sin normalidad, el teorema central del límite y el de Slutsky garantizan que T converge a $N(0, 1)$ si la varianza es finita. El nivel es entonces asintóticamente correcto. La hipótesis esencial, que ningún tamaño muestral compensa, es la independencia de las observaciones.
ej: Bajo peso al nacer: peso medio de 3056 g en hijos de no fumadoras y 2772 g en los de fumadoras. Diferencia de 284 g (IC 95 %: 73 a 495 g), t = 2,65, p = 0,009, d = 0,40.
> Student. The probable error of a mean. Biometrika 1908;6:1-25.
> Welch BL. The generalization of Student's problem when several different population variances are involved. Biometrika 1947;34:28-35.
>> t1 t2 tp mw

@th_anova|Análisis de la varianza
D[Modelo de un factor]: Para k grupos con $n_i$ observaciones y $n = \sum n_i$,
+= Y_{ij} = μ + α_i + ε_{ij}, \, \, \sum_{i=1}^{k} n_i α_i = 0, \, \, ε_{ij} ∼ N(0, σ^2) \text{ independientes}
+ Se contrasta $H_0: α_1 = … = α_k = 0$, es decir, la igualdad de las k medias.
T[Descomposición de la suma de cuadrados]: 
+= \sum_{i,j} (Y_{ij} - \bar{Y})^2 = \sum_{i} n_i (\bar{Y}_i - \bar{Y})^2 + \sum_{i,j} (Y_{ij} - \bar{Y}_i)^2
+ Se escribe $SC_t = SC_e + SC_r$, con grados de libertad $n - 1 = (k - 1) + (n - k)$.
M: Se escribe $Y_{ij} - \bar{Y} = (\bar{Y}_i - \bar{Y}) + (Y_{ij} - \bar{Y}_i)$ y se eleva al cuadrado. El doble producto suma $2 \sum_i (\bar{Y}_i - \bar{Y}) \sum_j (Y_{ij} - \bar{Y}_i) = 0$, porque las desviaciones respecto a la media de cada grupo suman cero.
T[Distribución del estadístico F]: Bajo $H_0$,
+= F = \frac{SC_e / (k - 1)}{SC_r / (n - k)} ∼ F_{k-1, n-k}
M: Las dos sumas de cuadrados son los cuadrados de las normas de las proyecciones de $\b{Y}$ sobre dos subespacios ortogonales, de dimensiones $k - 1$ y $n - k$. Por el teorema de Cochran, $SC_r / σ^2 ∼ χ_{n-k}^2$, y bajo $H_0$, $SC_e / σ^2 ∼ χ_{k-1}^2$, ambas independientes. El cociente de sus medias cuadráticas es una F.
P[Medias cuadráticas esperadas]: $E(MC_r) = σ^2$ y $E(MC_e) = σ^2 + \frac{1}{k - 1} \sum_i n_i α_i^2$.
O: El numerador y el denominador estiman la misma varianza si y sólo si $H_0$ es cierta. Por eso se rechaza $H_0$ con valores grandes de F. Con $k = 2$, $F = T^2$.
## Diseños factoriales
D[Modelo de dos factores con interacción]: $Y_{ijl} = μ + α_i + β_j + (α β)_{ij} + ε_{ijl}$. Hay interacción si algún $(α β)_{ij}$ no es nulo, es decir, si el efecto de un factor depende del nivel del otro.
O[Tipos de suma de cuadrados]: En diseños no equilibrados los factores no son ortogonales y su contribución depende del ajuste. La suma de tipo I ajusta cada término por los anteriores; la de tipo II, por los demás que no lo contienen; la de tipo III, por todos los demás. En diseños equilibrados coinciden.
## Medidas repetidas
D[Esfericidad]: Las k medidas de un mismo sujeto cumplen la condición de esfericidad si todas las diferencias entre dos de ellas tienen la misma varianza.
T[Corrección de Box]: Si no se cumple, el estadístico F se distribuye bajo $H_0$ aproximadamente como $F_{ε (k-1), ε (k-1)(n-1)}$, con $\frac{1}{k - 1} ≤ ε ≤ 1$ y $ε = 1$ si y sólo si hay esfericidad. Greenhouse-Geisser y Huynh-Feldt son dos estimadores de ε.
## Condiciones de aplicación
- Independencia de las observaciones, garantizada por el diseño.
- Normalidad de los residuos. El contraste es robusto a su incumplimiento si los grupos no son pequeños.
- Homogeneidad de las varianzas. Si falla, se usa la F de Welch.
ej: En la base NHANES (n = 4424), la presión sistólica media es 120,0 mmHg en quienes nunca han fumado, 125,2 en los exfumadores y 120,1 en los fumadores: F(2, 4421) = 34,9, p < 0,001, η² = 0,016. En el apartado de confusión se comprueba que la diferencia se debe en su mayor parte a la edad.
> Scheffé H. The analysis of variance. Nueva York: Wiley; 1959.
> Maxwell SE, Delaney HD, Kelley K. Designing experiments and analyzing data. 3.ª ed. Nueva York: Routledge; 2018.
>> anova uni rm kw

@th_chi|Ji cuadrado y tablas de contingencia
D[Distribución multinomial]: $(N_1, …, N_k) ∼ M(n; π_1, …, π_k)$ si $P(N_1 = n_1, …, N_k = n_k) = \frac{n!}{n_1! … n_k!} π_1^{n_1} … π_k^{n_k}$, con $\sum n_i = n$ y $\sum π_i = 1$.
T[Pearson]: Bajo $H_0: π_i = π_i^0$ para todo i, cuando $n → ∞$,
+= X^2 = \sum_{i=1}^{k} \frac{(N_i - n π_i^0)^2}{n π_i^0} → χ_{k-1}^2 \, \, \text{en distribución}
M: Sea $\b{Z}$ el vector de componentes $Z_i = (N_i - n π_i) / \sqrt{n π_i}$. Por el teorema central del límite multivariante converge a una normal de media cero y matriz de covarianzas $\b{I} - \b{u} \b{u}'$, con $u_i = \sqrt{π_i}$ y $\b{u}' \b{u} = 1$. Dicha matriz es una proyección ortogonal de rango $k - 1$, luego $X^2 = \b{Z}' \b{Z}$ converge a una suma de $k - 1$ cuadrados de normales tipificadas independientes.
T[Fisher]: Si las probabilidades dependen de q parámetros estimados por máxima verosimilitud con los datos agrupados, los grados de libertad son $k - 1 - q$.
## Contraste de independencia
En una tabla de f filas y c columnas, $H_0: π_{ij} = π_{i.} π_{.j}$ para todo i, j. Las frecuencias esperadas estimadas son $e_{ij} = n_{i.} n_{.j} / n$ y
+= X^2 = \sum_{i,j} \frac{(n_{ij} - e_{ij})^2}{e_{ij}}
C: Bajo independencia, $X^2$ converge a una ji cuadrado con $(f - 1)(c - 1)$ grados de libertad.
M: Hay $k = f c$ celdas y se estiman $q = (f - 1) + (c - 1)$ parámetros. Por tanto, $f c - 1 - (f - 1) - (c - 1) = (f - 1)(c - 1)$.
P: En una tabla 2 × 2 con celdas a, b, c, d, $X^2 = \frac{n (a d - b c)^2}{(a + b)(c + d)(a + c)(b + d)}$, y coincide con el cuadrado del estadístico z que compara dos proporciones con varianza combinada.
## Prueba exacta de Fisher
T: En una tabla 2 × 2, bajo independencia y condicionando a los totales marginales, la celda a sigue una distribución hipergeométrica:
+= P(A = a) = \frac{\binom{a + b}{a} \binom{c + d}{c}}{\binom{n}{a + c}}
M: Bajo $H_0$ las dos filas son muestras binomiales independientes con la misma p. La probabilidad conjunta de a y c es $\binom{a + b}{a} \binom{c + d}{c} p^{a + c} (1 - p)^{b + d}$. Se divide entre la probabilidad de que el total sea $a + c$, que es $\binom{n}{a + c} p^{a + c} (1 - p)^{b + d}$, y p desaparece.
## Residuos y muestras relacionadas
D[Residuo tipificado corregido]: $r_{ij} = \frac{n_{ij} - e_{ij}}{\sqrt{e_{ij} (1 - n_{i.} / n)(1 - n_{.j} / n)}}$, que bajo $H_0$ converge a $N(0, 1)$. Identifica las celdas que se apartan de la independencia.
P[McNemar]: En una tabla 2 × 2 de datos emparejados con pares discordantes b y c, bajo $H_0: π_{1.} = π_{.1}$ y condicionando a $b + c$, $B ∼ B(b + c, 1/2)$. De aquí se obtiene la prueba exacta y la aproximación $\frac{(b - c)^2}{b + c}$, que converge a $χ_1^2$.
! La aproximación ji cuadrado se considera aceptable si ninguna frecuencia esperada es menor que 1 y no más del 20 % son menores que 5 (Cochran). En otro caso se usa la prueba exacta.
ej: Bajo peso al nacer: 30 de 74 hijos de fumadoras y 29 de 115 de no fumadoras. X² = 4,92 con 1 grado de libertad, p = 0,026, OR = 2,02 (IC 95 %: 1,08 a 3,78).
> Agresti A. Categorical data analysis. 3.ª ed. Hoboken: Wiley; 2013.
> Cochran WG. Some methods for strengthening the common χ² tests. Biometrics 1954;10:417-451.
>> cross gof p2 th_epi

@th_lgl|Modelos loglineales
D[Modelo loglineal]: Sean $n_{ij}$ los recuentos de una tabla, con distribución de Poisson o multinomial y esperanza $m_{ij}$. El modelo loglineal saturado es
+= \ln m_{ij} = λ + λ_i^A + λ_j^B + λ_{ij}^{AB}
+ con restricciones de identificación, por ejemplo la de anular los términos de la última categoría. Los modelos más sencillos se obtienen al anular términos.
D[Modelo jerárquico]: Un modelo es jerárquico si, cuando contiene una interacción, contiene todos los términos de orden inferior formados con las mismas variables. Se representa por sus términos máximos; por ejemplo, [AB][BC].
P[Interacción y odds ratio]: En una tabla 2 × 2, $\ln OR = λ_{11}^{AB} + λ_{22}^{AB} - λ_{12}^{AB} - λ_{21}^{AB}$. En particular, A y B son independientes si y sólo si todos los términos $λ_{ij}^{AB}$ se pueden tomar nulos.
M: $\ln OR = \ln m_{11} + \ln m_{22} - \ln m_{12} - \ln m_{21}$. Al sustituir el modelo, λ y los efectos principales se cancelan.
## Interpretación en tablas de tres variables
tab: Modelo | Significado ; [A][B][C] | Independencia mutua ; [AB][C] | C es independiente de (A, B) ; [AB][BC] | A y C son independientes condicionalmente a B ; [AB][AC][BC] | Asociación homogénea: la OR entre dos variables es la misma en todos los niveles de la tercera ; [ABC] | Modelo saturado
T[Birch]: En un modelo jerárquico, las estimaciones de máxima verosimilitud $\hat{m}$ son las únicas que cumplen el modelo y reproducen los totales marginales observados de cada término máximo. Son las mismas con muestreo de Poisson y multinomial.
O: El ajuste proporcional iterativo parte de una tabla constante y la ajusta sucesivamente a cada marginal; converge a $\hat{m}$.
## Bondad de ajuste
D[Desviación]: $G^2 = 2 \sum n \ln \frac{n}{\hat{m}}$, donde la suma se extiende a todas las celdas.
T: Si el modelo es correcto, $G^2$ converge a una ji cuadrado con tantos grados de libertad como celdas menos parámetros independientes. Si $M_0$ es un caso particular de $M_1$, $G^2(M_0) - G^2(M_1)$ converge a una ji cuadrado con la diferencia de grados de libertad.
M: $G^2$ es el estadístico de razón de verosimilitudes frente al modelo saturado, en el que $\hat{m} = n$. Se aplica el teorema de Wilks.
P[Equivalencia con el modelo logit]: Si Y es dicotómica, el modelo loglineal que contiene el término máximo de todas las explicativas equivale a una regresión logística de Y, con los mismos coeficientes.
> Birch MW. Maximum likelihood in three-way contingency tables. J R Stat Soc B 1963;25:220-233.
> Bishop YMM, Fienberg SE, Holland PW. Discrete multivariate analysis. Cambridge: MIT Press; 1975.
>> lgen lsel llog th_chi

@th_np|Contrastes no paramétricos
D[Rango]: El rango $R_i$ de una observación es el lugar que ocupa en la muestra ordenada. Si hay empates se asigna el rango medio.
T[Distribución de los rangos]: Si $X_1, …, X_N$ son independientes con la misma distribución continua, el vector de rangos es uniforme sobre las $N!$ permutaciones de $\{1, …, N\}$, sea cual sea dicha distribución.
M: Por la independencia y la igualdad de distribución, la ley conjunta es invariante por permutaciones, de modo que todas las ordenaciones son equiprobables. Por la continuidad, los empates tienen probabilidad cero.
O: Este resultado es el fundamento de los contrastes de rangos: la distribución del estadístico bajo $H_0$ es conocida y no depende de la forma de la distribución de los datos.
## Dos muestras independientes
D[Mann-Whitney]: Con muestras de tamaños $n_1$ y $n_2$, $U = \sum_{i,j} [I(X_i > Y_j) + \frac{1}{2} I(X_i = Y_j)] = W - \frac{n_1 (n_1 + 1)}{2}$, donde W es la suma de rangos de la primera muestra.
P: Bajo $H_0: F = G$ y sin empates, $E(U) = \frac{n_1 n_2}{2}$ y $\Var(U) = \frac{n_1 n_2 (n_1 + n_2 + 1)}{12}$, y U tipificado converge a $N(0, 1)$. En general, $\frac{U}{n_1 n_2}$ estima sin sesgo $θ = P(X > Y) + \frac{1}{2} P(X = Y)$.
O: El contraste es consistente frente a $θ ≠ 1/2$. Sólo equivale a una comparación de medianas si las dos distribuciones tienen la misma forma y se diferencian en una traslación.
## Muestras relacionadas
D[Wilcoxon]: Para las diferencias $D_i$ no nulas, $W^+$ es la suma de los rangos de $|D_i|$ correspondientes a diferencias positivas.
P: Si las diferencias son simétricas respecto a 0, $E(W^+) = \frac{n (n + 1)}{4}$ y $\Var(W^+) = \frac{n (n + 1)(2 n + 1)}{24}$.
M: Bajo $H_0$ los signos son independientes, con probabilidad 1/2, y también lo son de los valores absolutos. Por tanto, $W^+ = \sum_{r=1}^{n} r B_r$ con $B_r ∼ B(1, 1/2)$ independientes. Su esperanza es $\frac{1}{2} \sum r$ y su varianza, $\frac{1}{4} \sum r^2$.
## Más de dos muestras
T[Kruskal-Wallis]: Con k grupos, N observaciones y sumas de rangos $R_i$, bajo la igualdad de distribuciones
+= H = \frac{12}{N (N + 1)} \sum_{i=1}^{k} \frac{R_i^2}{n_i} - 3 (N + 1) → χ_{k-1}^2 \, \, \text{en distribución}
T[Friedman]: Con n bloques y k tratamientos ordenados dentro de cada bloque,
+= Q = \frac{12}{n k (k + 1)} \sum_{j=1}^{k} R_j^2 - 3 n (k + 1) → χ_{k-1}^2 \, \, \text{en distribución}
## Eficiencia
T[Eficiencia asintótica relativa]: La eficiencia de Pitman del contraste de Mann-Whitney respecto al de Student es $12 σ^2 [\int f(x)^2 \, dx]^2$. Vale $3 / π ≈ 0,955$ en la distribución normal y nunca es menor que 0,864 (Hodges y Lehmann).
O: La pérdida de eficiencia bajo normalidad es pequeña y, con distribuciones de colas pesadas, el contraste de rangos es más eficiente que el de Student. Su limitación es que no proporciona directamente un modelo para ajustar por covariables.
> Hollander M, Wolfe DA, Chicken E. Nonparametric statistical methods. 3.ª ed. Hoboken: Wiley; 2014.
> Lehmann EL. Nonparametrics: statistical methods based on ranks. Nueva York: Springer; 2006.
>> mw wx kw fr
`],['Relación entre variables',String.raw`
@th_corr|Correlación
D[Covarianza y correlación]: Si X e Y tienen varianza finita y positiva,
+= \Cov(X, Y) = E[(X - μ_X)(Y - μ_Y)], \, \, ρ = \frac{\Cov(X, Y)}{σ_X σ_Y}
+ El estimador de ρ es el coeficiente de Pearson, $r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}$.
T: Se cumple $-1 ≤ ρ ≤ 1$, y $|ρ| = 1$ si y sólo si existen $a$ y $b ≠ 0$ tales que $Y = a + b X$ con probabilidad 1.
M: Es la desigualdad de Cauchy-Schwarz aplicada a $X - μ_X$ e $Y - μ_Y$. De forma directa, con las variables tipificadas $Z_X$ y $Z_Y$, $0 ≤ \Var(Z_X ± Z_Y) = 2 (1 ± ρ)$. Si $ρ = ±1$, la varianza de $Z_X ∓ Z_Y$ es nula, luego esa diferencia es constante.
P: Si X e Y son independientes, $ρ = 0$. El recíproco es falso en general, pero es cierto si $(X, Y)$ es normal bivariante.
M: La independencia da $E(X Y) = E(X) E(Y)$. Como contraejemplo del recíproco, si $X ∼ N(0, 1)$ e $Y = X^2$, $\Cov(X, Y) = E(X^3) = 0$ e Y es función de X.
~correlacion|El coeficiente r mide la relación lineal. En la última nube hay una dependencia clara con r próximo a cero.
## Inferencia sobre ρ
T: Si $(X, Y)$ es normal bivariante y $ρ = 0$, $T = r \sqrt{\frac{n - 2}{1 - r^2}} ∼ t_{n-2}$.
T[Transformación de Fisher]: Si $(X, Y)$ es normal bivariante, $z = \text{artanh } r = \frac{1}{2} \ln \frac{1 + r}{1 - r}$ es aproximadamente normal, con media $\text{artanh } ρ$ y varianza $\frac{1}{n - 3}$.
M: Se esboza con el método delta. La varianza asintótica de r es $(1 - ρ^2)^2 / n$. Se busca g tal que $g'(ρ) (1 - ρ^2)$ sea constante; $g'(ρ) = \frac{1}{1 - ρ^2}$ da $g(ρ) = \text{artanh } ρ$. La corrección $n - 3$ procede del término siguiente del desarrollo.
C: El intervalo para ρ es $\tanh (z ± \frac{z_{1-α/2}}{\sqrt{n - 3}})$.
## Otros coeficientes
D[Spearman y Kendall]: El coeficiente $ρ_S$ de Spearman es la correlación de Pearson entre los rangos. El de Kendall es $τ = P[(X_1 - X_2)(Y_1 - Y_2) > 0] - P[(X_1 - X_2)(Y_1 - Y_2) < 0]$ para dos observaciones independientes. Ambos son invariantes por transformaciones estrictamente crecientes.
D[Correlación parcial]: La correlación entre X e Y ajustada por Z es la correlación entre los residuos de sus regresiones lineales sobre Z. Con una sola variable Z,
+= ρ_{XY·Z} = \frac{ρ_{XY} - ρ_{XZ} ρ_{YZ}}{\sqrt{(1 - ρ_{XZ}^2)(1 - ρ_{YZ}^2)}}
! Una correlación elevada no implica causalidad ni concordancia. Dos aparatos con $Y = X + 10$ tienen r = 1 y nunca coinciden.
ej: En la base NHANES (n = 4424), la edad y la presión sistólica tienen r = 0,43 (IC 95 %: 0,41 a 0,45).
> Fisher RA. On the probable error of a coefficient of correlation deduced from a small sample. Metron 1921;1:3-32.
> Kendall MG, Gibbons JD. Rank correlation methods. 5.ª ed. Londres: Edward Arnold; 1990.
>> corr part gsc ba

@th_reg|Regresión lineal
D[Modelo lineal]: En notación matricial, $\b{Y} = \b{X} \b{β} + \b{ε}$, donde $\b{Y}$ es el vector de las n respuestas, $\b{X}$ una matriz conocida de n filas y p columnas de rango p, $\b{β}$ el vector de coeficientes, y $E(\b{ε}) = 0$, $\Cov(\b{ε}) = σ^2 \b{I}$.
T[Mínimos cuadrados]: La función $Q(\b{β}) = (\b{Y} - \b{X} \b{β})' (\b{Y} - \b{X} \b{β})$ tiene un único mínimo en
+= \hat{\b{β}} = (\b{X}' \b{X})^{-1} \b{X}' \b{Y}
+ con $E(\hat{\b{β}}) = \b{β}$ y $\Cov(\hat{\b{β}}) = σ^2 (\b{X}' \b{X})^{-1}$.
M: Al anular el gradiente $-2 \b{X}' (\b{Y} - \b{X} \b{β})$ se obtienen las ecuaciones normales $\b{X}' \b{X} \b{β} = \b{X}' \b{Y}$. Como $\b{X}$ tiene rango p, $\b{X}' \b{X}$ es definida positiva: es invertible y Q es estrictamente convexa. Los momentos se siguen de la linealidad: $E(\hat{\b{β}}) = (\b{X}' \b{X})^{-1} \b{X}' \b{X} \b{β}$ y $\Cov(\hat{\b{β}}) = (\b{X}' \b{X})^{-1} \b{X}' (σ^2 \b{I}) \b{X} (\b{X}' \b{X})^{-1}$.
~regresion|El método hace mínima la suma de los cuadrados de los residuos.
T[Gauss-Markov]: En el modelo lineal, entre todos los estimadores lineales insesgados de $\b{a}' \b{β}$, el de menor varianza es $\b{a}' \hat{\b{β}}$.
M: Sea $\b{c}' \b{Y}$ lineal e insesgado: $\b{c}' \b{X} = \b{a}'$. Se escribe $\b{c} = \b{X} (\b{X}' \b{X})^{-1} \b{a} + \b{d}$, de donde $\b{X}' \b{d} = 0$. Entonces
+= \Var(\b{c}' \b{Y}) = σ^2 \b{c}' \b{c} = σ^2 \b{a}' (\b{X}' \b{X})^{-1} \b{a} + σ^2 \b{d}' \b{d} ≥ \Var(\b{a}' \hat{\b{β}})
+ con igualdad sólo si $\b{d} = 0$.
## Inferencia con errores normales
T: Si además $\b{ε} ∼ N(0, σ^2 \b{I})$ y $s^2 = \frac{SC_r}{n - p}$, entonces $\hat{\b{β}}$ es normal e independiente de $s^2$, $(n - p) s^2 / σ^2 ∼ χ_{n-p}^2$ y
+= \frac{\hat{β}_j - β_j}{s \sqrt{v_{jj}}} ∼ t_{n-p}, \, \, \text{con } \b{V} = (\b{X}' \b{X})^{-1}
M: Los residuos son $\b{e} = (\b{I} - \b{H}) \b{ε}$, con $\b{H} = \b{X} (\b{X}' \b{X})^{-1} \b{X}'$ proyección ortogonal de rango p. Así $SC_r = \b{ε}' (\b{I} - \b{H}) \b{ε}$ y se aplica el teorema de Cochran. La independencia se debe a que $\Cov(\hat{\b{β}}, \b{e}) = σ^2 (\b{X}' \b{X})^{-1} \b{X}' (\b{I} - \b{H}) = 0$ y a la normalidad conjunta.
P[Contraste global]: Bajo $H_0$: todos los coeficientes, salvo la constante, son nulos, $F = \frac{SC_e / (p - 1)}{SC_r / (n - p)} ∼ F_{p-1, n-p}$.
D[Coeficiente de determinación]: $R^2 = 1 - SC_r / SC_t$. No decrece al añadir variables. El corregido es $R_a^2 = 1 - \frac{n - 1}{n - p} (1 - R^2)$.
## Interpretación y diagnóstico
P[Frisch-Waugh]: El coeficiente $\hat{β}_j$ de una regresión múltiple es la pendiente de la regresión de Y sobre los residuos de $X_j$ ajustada por las demás variables. Mide, por tanto, la asociación entre $X_j$ e Y que no comparten las otras explicativas.
D[Factor de inflación de la varianza]: $FIV_j = \frac{1}{1 - R_j^2}$, donde $R_j^2$ es el coeficiente de determinación de $X_j$ sobre las demás. Se cumple $\Var(\hat{β}_j) = \frac{σ^2}{(n - 1) s_j^2} FIV_j$.
D[Distancia de Cook]: $D_i = \frac{e_i^2}{p s^2} · \frac{h_{ii}}{(1 - h_{ii})^2}$, donde $h_{ii}$ es el elemento diagonal de $\b{H}$. Mide el cambio de todos los valores ajustados al eliminar el caso i.
P[Predicción]: Para un nuevo vector $\b{x}_0$, el error estándar de la media es $s \sqrt{\b{x}_0' \b{V} \b{x}_0}$ y el de una observación individual, $s \sqrt{1 + \b{x}_0' \b{V} \b{x}_0}$.
- Linealidad: residuos sin tendencia frente a los valores pronosticados.
- Homocedasticidad: dispersión constante de los residuos.
- Independencia de los errores, y normalidad si la muestra es pequeña.
ej: En la base NHANES, presión sistólica = 100,7 + 0,433 · edad, con R² = 0,186: por cada diez años, 4,3 mmHg más de media. El pronóstico a los 60 años es 126,7 mmHg.
> Seber GAF, Lee AJ. Linear regression analysis. 2.ª ed. Hoboken: Wiley; 2003.
> Cook RD, Weisberg S. Residuals and influence in regression. Nueva York: Chapman & Hall; 1982.
>> lin step curv confusion

@th_reg2|Extensiones del modelo de regresión
Cada una de estas técnicas sustituye una de las hipótesis del modelo lineal que no se cumple.
## Errores con varianza no constante
T[Aitken]: Si $\Cov(\b{ε}) = σ^2 \b{Ω}$, con $\b{Ω}$ definida positiva y conocida, el estimador lineal insesgado de varianza mínima es $\hat{\b{β}} = (\b{X}' \b{Ω}^{-1} \b{X})^{-1} \b{X}' \b{Ω}^{-1} \b{Y}$. Si $\b{Ω}$ es diagonal, son los mínimos cuadrados ponderados con pesos $w_i = 1 / ω_i$.
M: Sea $\b{P}$ tal que $\b{P}' \b{P} = \b{Ω}^{-1}$. El modelo $\b{P} \b{Y} = \b{P} \b{X} \b{β} + \b{P} \b{ε}$ tiene covarianza $σ^2 \b{I}$ y se le aplica el teorema de Gauss-Markov.
## Variables explicativas correlacionadas con el error
D[Variable instrumental]: Un vector Z es instrumental para X si está correlacionado con X e incorrelacionado con el error.
P[Mínimos cuadrados en dos fases]: Con $\b{P}_Z = \b{Z} (\b{Z}' \b{Z})^{-1} \b{Z}'$, $\hat{\b{β}} = (\b{X}' \b{P}_Z \b{X})^{-1} \b{X}' \b{P}_Z \b{Y}$ es consistente aunque $\Cov(X, ε) ≠ 0$. Con un instrumento y una explicativa, $\hat{β} = \frac{\Cov(Z, Y)}{\Cov(Z, X)}$, calculado con las covarianzas muestrales.
M: Se demuestra el caso escalar. $\Cov(Z, Y) = β \Cov(Z, X) + \Cov(Z, ε) = β \Cov(Z, X)$; las covarianzas muestrales convergen a las poblacionales.
## Modelos no lineales en los parámetros
D: $Y_i = f(\b{x}_i; \b{θ}) + ε_i$. El método de Gauss-Newton sustituye f por su desarrollo de primer orden y resuelve en cada iteración un problema lineal, $\b{θ}_{r+1} = \b{θ}_r + (\b{J}' \b{J})^{-1} \b{J}' \b{e}$, con $\b{J}$ la matriz de derivadas. El algoritmo de Levenberg-Marquardt añade un término $λ \b{D}$ a $\b{J}' \b{J}$ para asegurar el descenso.
O: La convergencia puede ser a un mínimo local. Los errores estándar, $s^2 (\b{J}' \b{J})^{-1}$, son asintóticos.
## Relación dosis-respuesta
D[Modelo probit]: $P(Y = 1 | x) = Φ(β_0 + β_1 x)$. Procede de una tolerancia individual con distribución normal: el sujeto responde si su tolerancia no supera la dosis x.
P: La dosis que produce respuesta en la mitad de los sujetos es $DE_{50} = -β_0 / β_1$. Por el método delta,
+= \Var(\hat{DE}_{50}) ≈ \frac{1}{β_1^2} [\Var(\hat{β}_0) + DE_{50}^2 \Var(\hat{β}_1) + 2 DE_{50} \Cov(\hat{β}_0, \hat{β}_1)]
## Muchas explicativas correlacionadas
D[Regresión por mínimos cuadrados parciales]: Se construyen componentes $\b{t}_h = \b{X}_{h-1} \b{w}_h$ con $\b{w}_h$ unitario que hace máxima $\Cov(\b{t}_h, \b{Y})^2$, y tras cada una se resta su contribución a $\b{X}$. Y se regresa sobre los primeros componentes, cuyo número se elige por validación cruzada.
## Variables explicativas categóricas u ordinales
D[Escalamiento óptimo]: Se eligen a la vez los coeficientes y las transformaciones $φ_0, φ_1, …, φ_k$ de las variables, dentro de la clase que permite su escala, para hacer mínimo $E[(φ_0(Y) - \sum β_j φ_j(X_j))^2]$ con las variables tipificadas.
> Seber GAF, Wild CJ. Nonlinear regression. Nueva York: Wiley; 1989.
> Finney DJ. Probit analysis. 3.ª ed. Cambridge: Cambridge University Press; 1971.
> Wold S, Sjöström M, Eriksson L. PLS-regression: a basic tool of chemometrics. Chemom Intell Lab Syst 2001;58:109-130.
>> nolin pond mc2 plsr probit

@th_log|Regresión logística
D[Modelo logístico]: Sean $Y_i ∼ B(1, π_i)$ independientes. El modelo supone
+= \ln \frac{π_i}{1 - π_i} = β_0 + β_1 x_{i1} + … + β_k x_{ik}, \, \, \text{o bien } π_i = \frac{1}{1 + \exp(-\b{x}_i' \b{β})}
~logistica|Probabilidad del suceso en función del predictor lineal.
P[Interpretación de los coeficientes]: $e^{β_j}$ es la odds ratio asociada a un aumento de una unidad en $x_j$ con las demás variables fijas.
M: Al pasar $x_j$ a $x_j + 1$, el logaritmo de la ventaja aumenta en $β_j$. La razón de ventajas es $e^{β_j}$, y no depende del valor de partida ni de las demás variables.
## Estimación
T[Ecuaciones de verosimilitud]: El logaritmo de la verosimilitud es
+= ℓ(\b{β}) = \sum_{i=1}^{n} [y_i \b{x}_i' \b{β} - \ln (1 + \exp(\b{x}_i' \b{β}))]
+ Su gradiente es $\b{X}' (\b{y} - \b{π})$ y su matriz de segundas derivadas, $-\b{X}' \b{W} \b{X}$, con $\b{W}$ diagonal de elementos $π_i (1 - π_i)$. Si $\b{X}$ tiene rango completo, ℓ es estrictamente cóncava y el máximo, si existe, es único.
M: Se deriva término a término, con $\frac{∂}{∂ β_j} \ln (1 + \exp(\b{x}_i' \b{β})) = π_i x_{ij}$ y $\frac{∂ π_i}{∂ β_l} = π_i (1 - π_i) x_{il}$. Para $\b{v} ≠ 0$, $\b{v}' \b{X}' \b{W} \b{X} \b{v} = \sum π_i (1 - π_i) (\b{x}_i' \b{v})^2 > 0$, porque $\b{X} \b{v} ≠ 0$.
C: El método de Newton-Raphson equivale a unos mínimos cuadrados ponderados iterativos, y $\Cov(\hat{\b{β}}) ≈ (\b{X}' \b{W} \b{X})^{-1}$.
O[Separación]: El máximo no existe si un hiperplano separa los casos con $y = 1$ de los casos con $y = 0$. Los coeficientes tienden entonces a infinito, lo que se reconoce por errores estándar muy grandes.
P[Muestreo según la respuesta]: En un estudio de casos y controles la probabilidad de selección depende sólo de Y. El modelo ajustado sigue siendo logístico, con los mismos $β_1, …, β_k$; únicamente cambia $β_0$.
M: Si $τ_1$ y $τ_0$ son las probabilidades de selección de casos y de controles, la ventaja en la muestra es la ventaja en la población multiplicada por $τ_1 / τ_0$. Al tomar logaritmos, $β_0$ aumenta en $\ln(τ_1 / τ_0)$.
## Contrastes y ajuste
- Razón de verosimilitudes entre modelos encajados: $G^2 = 2 (ℓ_1 - ℓ_0)$, con distribución asintótica $χ_q^2$.
- Wald: $[\hat{β}_j / EE(\hat{β}_j)]^2$, con distribución asintótica $χ_1^2$.
- Calibración: Hosmer-Lemeshow, con 10 grupos y 8 grados de libertad. Discriminación: área bajo la curva COR.
- $R^2$ de Nagelkerke: $\frac{1 - \exp[2 (ℓ_0 - ℓ_1) / n]}{1 - \exp(2 ℓ_0 / n)}$.
## Generalizaciones
D[Modelo multinomial]: Para una respuesta nominal con J categorías, $\ln \frac{π_j}{π_J} = \b{x}' \b{β}_j$ para $j < J$.
D[Modelo ordinal de ventajas proporcionales]: $\ln \frac{P(Y ≤ j)}{P(Y > j)} = θ_j - \b{x}' \b{β}$, con el mismo $\b{β}$ para todos los cortes.
D[Modelo lineal generalizado]: Y tiene una distribución de la familia exponencial con media μ y $g(μ) = \b{x}' \b{β}$, donde g es la función de enlace. La regresión lineal, la logística y la de Poisson corresponden a los enlaces identidad, logit y logaritmo.
ej: Bajo peso al nacer y tabaco: b = 0,704, luego OR = $e^{0,704}$ = 2,02 (IC 95 %: 1,08 a 3,78).
> Hosmer DW, Lemeshow S, Sturdivant RX. Applied logistic regression. 3.ª ed. Hoboken: Wiley; 2013.
> McCullagh P, Nelder JA. Generalized linear models. 2.ª ed. Londres: Chapman & Hall; 1989.
>> log mnl plum roc

@confusion|Confusión e interacción
## Confusión
D[Ausencia de confusión]: Sean A la exposición, Y la respuesta y $Y(a)$ las respuestas potenciales. No hay confusión en el efecto de A sobre Y si $E[Y(a) | A = 1] = E[Y(a) | A = 0]$ para $a = 0, 1$.
D[Variable de confusión]: Una variable Z es un factor de confusión si al condicionar a ella se elimina, en todo o en parte, el sesgo de confusión. Condiciones necesarias habituales: Z se asocia con la exposición, es un factor de riesgo de la respuesta en los no expuestos y no es consecuencia de la exposición.
P[Sesgo por variable omitida]: Si $E(Y | A, Z) = β_0 + β_1 A + β_2 Z$ y $E(Z | A) = γ_0 + γ_1 A$, la regresión de Y sólo sobre A tiene pendiente $β_1 + β_2 γ_1$.
M: $E(Y | A) = β_0 + β_1 A + β_2 E(Z | A) = (β_0 + β_2 γ_0) + (β_1 + β_2 γ_1) A$.
O: El sesgo, $β_2 γ_1$, es nulo si Z no influye en Y o no se asocia con A. El ajuste compara la estimación de $β_1$ con y sin Z.
ej: En la base NHANES, los exfumadores tienen 5,1 mmHg más de presión sistólica que quienes nunca fumaron. Al ajustar por la edad, la diferencia es de 1,1 mmHg (IC 95 %: 0,0 a 2,3): los exfumadores tienen 55 años de media, frente a 46.
## Métodos de control
- En el diseño: aleatorización, restricción y emparejamiento.
- En el análisis: estratificación, estandarización, regresión y ponderación por la inversa de la probabilidad.
D[Odds ratio de Mantel-Haenszel]: Con tablas 2 × 2 de celdas $a_i, b_i, c_i, d_i$ y total $n_i$ en cada estrato i, $OR_{MH} = \frac{\sum_i a_i d_i / n_i}{\sum_i b_i c_i / n_i}$.
P: Si la odds ratio es la misma en todos los estratos, $OR_{MH}$ es consistente, tanto si crece el tamaño de los estratos como si crece su número.
O[Paradoja de Simpson]: Es posible que $P(Y | A) < P(Y | A^c)$ y que, a la vez, $P(Y | A, Z = z) > P(Y | A^c, Z = z)$ para todo z. No hay contradicción: los pesos $P(Z = z | A)$ y $P(Z = z | A^c)$ del teorema de la probabilidad total son distintos.
! No se debe ajustar por una variable intermedia en la cadena causal, porque se elimina parte del efecto, ni por un efecto común de la exposición y de la respuesta, porque se crea una asociación espuria (sesgo de colisión).
## Interacción
D[Interacción]: Hay interacción entre A y B en una escala dada si el efecto de A en esa escala depende del nivel de B. Con riesgos $p_{ab}$, no hay interacción aditiva si $p_{11} - p_{10} - p_{01} + p_{00} = 0$, y no la hay multiplicativa si $\frac{p_{11} p_{00}}{p_{10} p_{01}} = 1$.
P: Si A y B tienen efecto, es decir, $p_{10} ≠ p_{00}$ y $p_{01} ≠ p_{00}$, no pueden faltar a la vez la interacción aditiva y la multiplicativa.
M: Sean $u = p_{10} / p_{00}$ y $v = p_{01} / p_{00}$. La ausencia de las dos exige $\frac{p_{11}}{p_{00}} = u + v - 1 = u v$, es decir, $(u - 1)(v - 1) = 0$.
O: En consecuencia, la afirmación «hay interacción» está incompleta si no se indica la escala. En un modelo de regresión se contrasta el coeficiente del producto $A × B$.
> Pearl J. Causality. 2.ª ed. Cambridge: Cambridge University Press; 2009.
> Mantel N, Haenszel W. Statistical aspects of the analysis of data from retrospective studies of disease. J Natl Cancer Inst 1959;22:719-748.
> Rothman KJ, Greenland S, Lash TL. Modern epidemiology. 3.ª ed. Filadelfia: Lippincott Williams & Wilkins; 2008.
>> cross uni log
`],['Modelos para clasificar y resumir',String.raw`
@th_ml|Modelos predictivos y sobreajuste
D[Problema de predicción]: Sea $(X, Y)$ un par aleatorio con distribución P y $L(y, \hat{y}) ≥ 0$ una función de pérdida. El riesgo de una regla de predicción f es $R(f) = E[L(Y, f(X))]$. Dada una muestra de entrenamiento, el riesgo empírico es $R_n(f) = \frac{1}{n} \sum_{i=1}^{n} L(y_i, f(x_i))$.
T[Regla óptima]: Con pérdida cuadrática, el riesgo es mínimo para $f^*(x) = E(Y | X = x)$. En clasificación, con pérdida $L = I(y ≠ \hat{y})$, es mínimo para $f^*(x) = \text{arg max}_c P(Y = c | X = x)$, llamada regla de Bayes.
M: Se condiciona a $X = x$ y se minimiza $E[L(Y, a) | X = x]$ respecto de a. Con pérdida cuadrática, el mínimo es la media condicionada. Con pérdida 0-1, la esperanza vale $1 - P(Y = a | X = x)$, mínima para la clase más probable.
T[Descomposición del error]: Si $Y = f(X) + ε$, con $E(ε) = 0$, $\Var(ε) = σ^2$ y ε independiente de X y de la muestra de entrenamiento, el error esperado de $\hat{f}$ en un punto $x_0$ es
+= E[(Y - \hat{f}(x_0))^2] = σ^2 + \{E[\hat{f}(x_0)] - f(x_0)\}^2 + \Var[\hat{f}(x_0)]
M: Se escribe $Y - \hat{f} = ε + (f - E \hat{f}) + (E \hat{f} - \hat{f})$ y se eleva al cuadrado. Los dobles productos tienen esperanza nula, por la independencia de ε y porque $E(\hat{f} - E \hat{f}) = 0$.
D[Sobreajuste]: Un modelo está sobreajustado si existe otro con mayor riesgo empírico y menor riesgo. Al aumentar la complejidad disminuye el sesgo y aumenta la varianza.
P[Optimismo del error de entrenamiento]: En una regresión lineal con p coeficientes y explicativas fijas, el error cuadrático medio de entrenamiento tiene esperanza $σ^2 (1 - p/n)$, y el de nuevas respuestas en los mismos puntos, $σ^2 (1 + p/n)$.
M: $E(SC_r) = (n - p) σ^2$. Para respuestas nuevas, a σ² se suma la varianza media de los valores ajustados, $\frac{1}{n} \text{tr}(σ^2 \b{H}) = σ^2 p / n$.
## Estimación del riesgo
- Partición de la muestra: entrenamiento, para ajustar; prueba, para elegir la complejidad; reserva, para estimar el riesgo del modelo elegido.
- Validación cruzada con K partes: el riesgo estimado es $\frac{1}{n} \sum_i L(y_i, \hat{f}^{-k(i)}(x_i))$, donde $\hat{f}^{-k(i)}$ se ajusta sin la parte que contiene al caso i.
## Métodos
D[Árbol de clasificación]: Partición recursiva del espacio de las explicativas. En cada nodo se elige la división que hace máxima la reducción de impureza $i(t) - \frac{n_I}{n_t} i(t_I) - \frac{n_D}{n_t} i(t_D)$, con $i(t) = 1 - \sum_c p_c^2$ (Gini). CHAID elige en su lugar la variable con menor valor p de la prueba ji cuadrado, corregido por Bonferroni.
D[K vecinos más próximos]: $\hat{P}(Y = c | x) = \frac{1}{k} \sum_{i ∈ N_k(x)} I(y_i = c)$, donde $N_k(x)$ son los k casos más próximos a x.
D[Perceptrón multicapa]: Con una capa oculta de m unidades, $f(x) = g(β_0 + \sum_{j=1}^{m} β_j h(\b{w}_j' \b{x} + a_j))$, con h una función sigmoide. Los parámetros se estiman por descenso según el gradiente, calculado con la regla de la cadena.
! Con una respuesta poco frecuente, la tasa de acierto es engañosa: si la prevalencia es del 5 %, clasificar a todos como sanos acierta el 95 %. Se usan la sensibilidad, la especificidad y el área bajo la curva COR.
> Hastie T, Tibshirani R, Friedman J. The elements of statistical learning. 2.ª ed. Nueva York: Springer; 2009.
> Breiman L, Friedman JH, Olshen RA, Stone CJ. Classification and regression trees. Belmont: Wadsworth; 1984.
>> arbo mlp knn th_dx

@th_clus|Conglomerados y reducción de la dimensión
## Análisis de conglomerados
D[Distancia]: Una distancia en un conjunto E es una función $d : E × E → [0, ∞)$ tal que $d(x, y) = 0$ si y sólo si $x = y$, $d(x, y) = d(y, x)$ y $d(x, z) ≤ d(x, y) + d(y, z)$.
D[K-medias]: Es la partición $C_1, …, C_K$ que hace mínima la suma de cuadrados intragrupos
+= W = \sum_{k=1}^{K} \sum_{i ∈ C_k} ||\b{x}_i - \bar{\b{x}}_k||^2
P: El algoritmo de Lloyd, que alterna la asignación de cada caso al centro más próximo y el cálculo de los centros como medias de sus casos, no aumenta W en ningún paso y termina en un número finito de iteraciones.
M: Con los centros fijos, la asignación al más próximo minimiza cada sumando. Con la partición fija, la media minimiza la suma de cuadrados. Como el número de particiones es finito y W no aumenta, el algoritmo se detiene.
O: El punto en que se detiene puede ser un mínimo local. Conviene repetirlo con varios centros iniciales.
D[Métodos jerárquicos aglomerativos]: Se parte de n grupos de un caso y se unen sucesivamente los dos más próximos. La distancia entre grupos es la menor entre sus elementos (vecino más próximo), la mayor (más lejano), la media (promedio) o, en el método de Ward, el aumento de W que produce la unión, $\frac{n_A n_B}{n_A + n_B} ||\bar{\b{x}}_A - \bar{\b{x}}_B||^2$.
D[Silueta]: Sea $a(i)$ la distancia media del caso i a los demás de su grupo y $b(i)$ la menor de las distancias medias a otro grupo. La silueta es $s(i) = \frac{b(i) - a(i)}{\max\{a(i), b(i)\}}$, comprendida entre −1 y 1.
## Componentes principales
D[Componentes principales]: Sea $\b{X}$ un vector de k variables con matriz de covarianzas $\b{Σ}$. El primer componente es la combinación $\b{a}_1' \b{X}$ de varianza máxima con $||\b{a}_1|| = 1$. El componente j maximiza la varianza entre las combinaciones unitarias incorrelacionadas con las anteriores.
T: Sean $λ_1 ≥ … ≥ λ_k$ los valores propios de $\b{Σ}$ y $\b{v}_1, …, \b{v}_k$ vectores propios ortonormales. El componente j es $\b{v}_j' \b{X}$, su varianza es $λ_j$ y la proporción de varianza que explica, $λ_j / \sum_i λ_i$.
M: Sea $\b{a} = \sum c_j \b{v}_j$ con $\sum c_j^2 = 1$. Entonces $\Var(\b{a}' \b{X}) = \b{a}' \b{Σ} \b{a} = \sum λ_j c_j^2 ≤ λ_1$, con igualdad para $\b{a} = \b{v}_1$. La incorrelación con los $j - 1$ primeros equivale a $c_1 = … = c_{j-1} = 0$ si sus valores propios son positivos, y se repite el argumento. La suma de las varianzas es $\text{tr}(\b{Σ}) = \sum λ_j$.
## Análisis factorial
D[Modelo factorial]: $\b{X} - \b{μ} = \b{Λ} \b{f} + \b{u}$, con $\Cov(\b{f}) = \b{I}$, $\Cov(\b{u}) = \b{Ψ}$ diagonal y $\b{f}$ y $\b{u}$ incorrelacionados. En consecuencia, $\b{Σ} = \b{Λ} \b{Λ}' + \b{Ψ}$. La comunalidad de la variable i es $h_i^2 = \sum_j λ_{ij}^2$.
P[Indeterminación por rotación]: Si $\b{T}$ es ortogonal, $\b{Λ T}$ y $\b{T}' \b{f}$ dan la misma matriz $\b{Σ}$.
M: $(\b{Λ T}) (\b{Λ T})' = \b{Λ T T}' \b{Λ}' = \b{Λ Λ}'$.
O: Por ello se elige la rotación con un criterio de interpretabilidad, como varimax, que hace máxima la varianza de los cuadrados de las cargas de cada factor.
! Un algoritmo de conglomerados produce una partición aunque los datos no tengan estructura de grupos. La solución debe validarse en otra muestra.
> Mardia KV, Kent JT, Bibby JM. Multivariate analysis. Londres: Academic Press; 1979.
> Kaufman L, Rousseeuw PJ. Finding groups in data. Nueva York: Wiley; 1990.
>> km2 hc biet silu fac esco

@th_mkt|Respuesta a campañas de salud
Una campaña, sea un recordatorio de vacunación, una invitación a un cribado o una petición de donación de sangre, es una intervención A con respuesta dicotómica Y. Se distinguen dos parámetros: la probabilidad de respuesta y el efecto de la campaña.
D[Propensión a responder]: Es la función $e(x) = P(Y = 1 | A = 1, X = x)$, donde X son las características conocidas antes del contacto.
D[Efecto individual esperado]: Es $τ(x) = P(Y(1) = 1 | X = x) - P(Y(0) = 1 | X = x)$, donde $Y(1)$ e $Y(0)$ son las respuestas con y sin campaña.
P: Se cumple $e(x) = τ(x) + P(Y(0) = 1 | X = x)$ si el contacto se asigna al azar. Por tanto, ordenar por propensión y ordenar por efecto sólo coinciden si la segunda probabilidad es constante o crece junto con τ.
O: La estimación de τ requiere un grupo de control asignado al azar. Una tasa de respuesta alta entre los contactados no demuestra por sí sola que la campaña sea eficaz.
## Comparación con un grupo de control
Con proporciones de respuesta $p_1$ en los contactados y $p_0$ en el control, el efecto es $p_1 - p_0$ y se contrasta con la prueba ji cuadrado. El número de contactos por respuesta añadida es
+= NC = \frac{1}{p_1 - p_0}
+ que tiene la misma expresión que el número necesario a tratar.
ej: En un ensayo de Malaui recogió el resultado de la prueba del VIH el 34 % de las personas sin incentivo y el 86 % de las que recibieron el mayor incentivo: NC = 1 / 0,52, es decir, unos dos contactos por cada persona más.
## Ganancia y mejora
D: Se ordenan los casos por propensión estimada decreciente. Para una fracción u de los casos, la ganancia es $G(u) = \frac{\text{respuestas en la fracción } u}{\text{total de respuestas}}$ y la mejora, $G(u) / u$.
P: Si la ordenación es independiente de la respuesta, $E[G(u)] = u$. Sea π la proporción de respuestas y ABC el área bajo la curva COR. El área bajo la curva de ganancia es $\frac{π}{2} + (1 - π) ABC$.
M: La abscisa de la curva de ganancia es $u = π \, S_1 + (1 - π) S_0$ y su ordenada, $S_1$, con la notación de la curva COR. El área es $\int S_1 \, du = π \int S_1 \, dS_1 + (1 - π) \int S_1 \, dS_0 = \frac{π}{2} + (1 - π) ABC$.
## Puntuación RFM
D: Cada persona recibe una puntuación de 1 a 5 según el quintil que ocupa en tiempo desde la última actividad (R, puntuación inversa), frecuencia (F) y cantidad (M). La puntuación combinada es $100 R + 10 F + M$.
O: Es una clasificación ordinal descriptiva. No estima una probabilidad y sus intervalos carecen de significado numérico.
! Los perfiles y modelos obtenidos en una campaña se evalúan con casos que no se usaron para construirlos.
> Hosmer DW, Lemeshow S, Sturdivant RX. Applied logistic regression. 3.ª ed. Hoboken: Wiley; 2013.
> Hughes AM. Strategic database marketing. 4.ª ed. Nueva York: McGraw-Hill; 2012.
> Thornton RL. The demand for, and impact of, learning HIV status. Am Econ Rev 2008;98:1829-1863.
>> camp rfm perf prop cpos

@th_mds|Escalamiento multidimensional
D[Problema]: Dadas disimilaridades $δ_{ij}$ entre n objetos, se buscan puntos $\b{x}_1, …, \b{x}_n ∈ ℝ^p$ cuyas distancias $d_{ij} = ||\b{x}_i - \b{x}_j||$ las aproximen.
## Escalamiento clásico
T[Torgerson-Gower]: Sea $\b{A}$ la matriz de elementos $-\frac{1}{2} δ_{ij}^2$, $\b{J} = \b{I} - \frac{1}{n} \b{1} \b{1}'$ y $\b{B} = \b{J} \b{A} \b{J}$. Las disimilaridades son distancias euclídeas entre puntos de $ℝ^p$ si y sólo si $\b{B}$ es semidefinida positiva de rango menor o igual que p. En tal caso, $\b{B} = \b{X} \b{X}'$ da las coordenadas centradas.
M: Si $\b{X}$ contiene puntos centrados, $d_{ij}^2 = b_{ii} + b_{jj} - 2 b_{ij}$ con $\b{B} = \b{X} \b{X}'$. El doble centrado elimina los términos que sólo dependen de i o de j, y como $\b{J} \b{X} = \b{X}$ resulta $\b{J} \b{A} \b{J} = \b{X} \b{X}'$, que es semidefinida positiva. Recíprocamente, si $\b{B} = \b{V} \b{Λ} \b{V}'$ con valores propios no negativos, $\b{X} = \b{V} \b{Λ}^{1/2}$ cumple $||\b{x}_i - \b{x}_j||^2 = b_{ii} + b_{jj} - 2 b_{ij} = δ_{ij}^2$.
## Escalamiento por mínimos cuadrados
D[Estrés]: Dadas las disparidades $\hat{d}_{ij} = φ(δ_{ij})$, con φ en la clase que permite la escala de medida,
+= \text{estrés-I} = \sqrt{\frac{\sum_{i<j} (\hat{d}_{ij} - d_{ij})^2}{\sum_{i<j} d_{ij}^2}}
tab: Nivel de medida | Transformación φ ; Razón | $φ(δ) = b δ$, con $b > 0$ ; Intervalo | $φ(δ) = a + b δ$, con $b > 0$ ; Ordinal | Cualquier función no decreciente (regresión monótona)
T[SMACOF]: Sea σ la suma de cuadrados $\sum_{i<j} (\hat{d}_{ij} - d_{ij}(\b{X}))^2$. La sucesión $\b{X}_{t+1} = \frac{1}{n} \b{B}(\b{X}_t) \b{X}_t$, donde $\b{B}(\b{X})$ tiene elementos $-\hat{d}_{ij} / d_{ij}$ fuera de la diagonal y filas de suma nula, cumple $σ(\b{X}_{t+1}) ≤ σ(\b{X}_t)$.
M: Por la desigualdad de Cauchy-Schwarz, $d_{ij}(\b{X}) ≥ \frac{(\b{x}_i - \b{x}_j)' (\b{y}_i - \b{y}_j)}{d_{ij}(\b{Y})}$, con igualdad si $\b{X} = \b{Y}$. Al sustituir el término lineal en $d_{ij}$ de σ se obtiene una función cuadrática $τ(\b{X}, \b{Y}) ≥ σ(\b{X})$ con $τ(\b{Y}, \b{Y}) = σ(\b{Y})$, cuyo mínimo en $\b{X}$ es $\frac{1}{n} \b{B}(\b{Y}) \b{Y}$. Entonces $σ(\b{X}_{t+1}) ≤ τ(\b{X}_{t+1}, \b{X}_t) ≤ τ(\b{X}_t, \b{X}_t) = σ(\b{X}_t)$.
P[Invariancia]: El estrés no cambia si la configuración se traslada, se gira o se refleja.
O: Por tanto, los ejes carecen de significado propio y sólo se interpretan las posiciones relativas.
tab: Estrés-I | Ajuste (Kruskal) ; 0,025 | Excelente ; 0,05 | Bueno ; 0,10 | Aceptable ; 0,20 | Pobre
## Desplegamiento
D: Dadas las preferencias $δ_{ij}$ de m personas por n objetos, se buscan puntos para las personas, $\b{x}_i$, y para los objetos, $\b{y}_j$, tales que $||\b{x}_i - \b{y}_j||$ sea menor cuanto mayor sea la preferencia.
O: Con transformaciones ordinales existen soluciones degeneradas, con todas las distancias iguales y estrés nulo. Se evitan con un término que penaliza la falta de variación.
> Borg I, Groenen PJF. Modern multidimensional scaling. 2.ª ed. Nueva York: Springer; 2005.
> Kruskal JB. Multidimensional scaling by optimizing goodness of fit to a nonmetric hypothesis. Psychometrika 1964;29:1-27.
>> prox alsc pref dist
`],['Epidemiología, supervivencia y medida',String.raw`
@th_epi|Medidas de frecuencia, asociación e impacto
D[Medidas de frecuencia]: La prevalencia es la probabilidad de tener la enfermedad en un instante, $P(D_t = 1)$. El riesgo, o incidencia acumulada en $[0, t]$, es $R(t) = P(T ≤ t)$, donde T es el tiempo hasta la enfermedad de una persona sana en el origen. La tasa de incidencia es $λ(t) = \lim_{h → 0} \frac{1}{h} P(t < T ≤ t + h | T > t)$.
P[Relación entre riesgo y tasa]: $R(t) = 1 - \exp(-\int_0^t λ(u) \, du)$. Si $λ$ es constante y $λ t$ pequeño, $R(t) ≈ λ t$.
M: Sea $S(t) = 1 - R(t)$. La definición da $λ(t) = -S'(t) / S(t) = -\frac{d}{dt} \ln S(t)$. Se integra con $S(0) = 1$. La aproximación es el primer término del desarrollo de la exponencial.
P[Estimador de la tasa]: Si la tasa es constante, su estimador de máxima verosimilitud es $\hat{λ} = d / PT$, donde d es el número de casos y PT la suma de los tiempos en riesgo.
M: La verosimilitud es $λ^d e^{-λ PT}$. Su logaritmo, $d \ln λ - λ PT$, tiene derivada $d / λ - PT$, nula en $λ = d / PT$, y es cóncavo.
P[Prevalencia e incidencia]: En una población estacionaria con tasa de incidencia λ y duración media de la enfermedad $\bar{D}$, $\frac{P}{1 - P} = λ \bar{D}$.
M: En equilibrio, las entradas por unidad de tiempo, $N (1 - P) λ$, igualan a las salidas, $N P / \bar{D}$.
## Medidas de asociación
tab: | Con la enfermedad | Sin la enfermedad | Total ; Expuestos | a | b | $n_1$ ; No expuestos | c | d | $n_0$
D: $RR = \frac{a / n_1}{c / n_0}$, $OR = \frac{a d}{b c}$, $DR = \frac{a}{n_1} - \frac{c}{n_0}$ y, con personas-tiempo, $RT = \frac{a / PT_1}{c / PT_0}$.
P[Intervalos de confianza]: Las varianzas asintóticas son
+= \Var(\ln \hat{RR}) ≈ \frac{1}{a} - \frac{1}{n_1} + \frac{1}{c} - \frac{1}{n_0}, \, \, \Var(\ln \hat{OR}) ≈ \frac{1}{a} + \frac{1}{b} + \frac{1}{c} + \frac{1}{d}
+ y el intervalo se obtiene como $\exp(\ln \hat{θ} ± z_{1-α/2} \hat{EE})$.
M: Por el método delta con $g(p) = \ln p$, $\Var(\ln \hat{p}) ≈ \frac{1 - p}{n p}$, cuya estimación con $\hat{p} = a / n_1$ es $\frac{1}{a} - \frac{1}{n_1}$. Las dos muestras son independientes y las varianzas se suman. La de la OR se demuestra en el apartado del método delta.
## Medidas de impacto
D: La fracción atribuible en los expuestos es $FA_e = \frac{RR - 1}{RR}$. La fracción atribuible poblacional es $FA_p = \frac{R - R_0}{R}$, donde R es el riesgo en toda la población y $R_0$ el de los no expuestos. El número necesario a tratar es $NNT = 1 / |DR|$.
P[Levin]: Si $p_e$ es la proporción de expuestos, $FA_p = \frac{p_e (RR - 1)}{1 + p_e (RR - 1)}$.
M: $R = p_e R_1 + (1 - p_e) R_0 = R_0 [1 + p_e (RR - 1)]$. Se sustituye en la definición.
O: La interpretación de estas fracciones como casos evitables exige que la asociación sea causal y no esté confundida.
## Estandarización
D: Sean $λ_i$ las tasas por grupos de edad, $N_i$ la población estudiada y $w_i$ la de referencia. La tasa estandarizada por el método directo es $\frac{\sum w_i λ_i}{\sum w_i}$. Por el método indirecto se calcula la razón de mortalidad estandarizada, $RME = \frac{O}{\sum N_i λ_i^{ref}}$, donde O son los casos observados.
P: Las tasas brutas de dos poblaciones con tasas específicas idénticas difieren si lo hacen sus estructuras de edad; las estandarizadas por el método directo son iguales.
ej: Ensayo de la estreptomicina (1948): mejoraron 38 de 55 tratados (69,1 %) y 17 de 52 controles (32,7 %). RR = 2,11, DR = 0,364 y NNT = 2,7, que se redondea a 3.
> Rothman KJ, Greenland S, Lash TL. Modern epidemiology. 3.ª ed. Filadelfia: Lippincott Williams & Wilkins; 2008.
> Breslow NE, Day NE. Statistical methods in cancer research. Lyon: IARC; 1980-1987.
>> e1 e2 e3 std

@th_sup|Análisis de supervivencia
D[Funciones de supervivencia y de riesgo]: Sea $T ≥ 0$ el tiempo hasta un suceso, con densidad f. La función de supervivencia es $S(t) = P(T > t)$, la de riesgo $h(t) = \frac{f(t)}{S(t)}$ y la de riesgo acumulado, $H(t) = \int_0^t h(u) \, du$.
P: $S(t) = e^{-H(t)}$.
M: $h(t) = -\frac{d}{dt} \ln S(t)$; se integra entre 0 y t con $S(0) = 1$.
D[Censura por la derecha]: Se observan $Y_i = \min(T_i, C_i)$ y $δ_i = I(T_i ≤ C_i)$, donde $C_i$ es el tiempo de censura. La censura es no informativa si $T_i$ y $C_i$ son independientes, posiblemente condicionadas a las covariables, y la distribución de $C_i$ no depende de los parámetros de interés.
## Estimador de Kaplan-Meier
D: Sean $t_1 < … < t_k$ los tiempos en que ocurren sucesos, $d_j$ el número de sucesos en $t_j$ y $n_j$ el de personas en riesgo justo antes. El estimador es
+= \hat{S}(t) = \prod_{t_j ≤ t} (1 - \frac{d_j}{n_j})
T: $\hat{S}$ es el estimador no paramétrico de máxima verosimilitud de S.
M: La verosimilitud se hace máxima con distribuciones que concentran la masa en los tiempos con sucesos. Con $q_j = P(T = t_j | T ≥ t_j)$, la contribución de cada suceso y de cada censura se factoriza, y $L = \prod_{j} q_j^{d_j} (1 - q_j)^{n_j - d_j}$. Cada factor es una verosimilitud binomial, con máximo en $\hat{q}_j = d_j / n_j$, y $S(t) = \prod_{t_j ≤ t} (1 - q_j)$.
~km|Estimaciones de Kaplan-Meier en dos grupos. Las marcas verticales señalan las observaciones censuradas.
P[Greenwood]: $\hat{\Var}[\hat{S}(t)] = \hat{S}(t)^2 \sum_{t_j ≤ t} \frac{d_j}{n_j (n_j - d_j)}$.
M: $\ln \hat{S}(t) = \sum \ln(1 - \hat{q}_j)$. Por el método delta, $\Var[\ln(1 - \hat{q}_j)] ≈ \frac{1}{(1 - q_j)^2} · \frac{q_j (1 - q_j)}{n_j}$, que se estima por $\frac{d_j}{n_j (n_j - d_j)}$. Los términos son asintóticamente incorrelacionados y se suman. Una segunda aplicación del método, con la función exponencial, multiplica por $\hat{S}(t)^2$.
## Comparación de curvas
T[Logaritmo del rango]: Sean $d_{1j}$ los sucesos y $n_{1j}$ las personas en riesgo del grupo 1 en $t_j$. Bajo $H_0: S_1 = S_2$, y condicionando a los totales, $d_{1j}$ sigue una distribución hipergeométrica, con $e_{1j} = \frac{d_j n_{1j}}{n_j}$ y $v_j = \frac{d_j n_{1j} n_{2j} (n_j - d_j)}{n_j^2 (n_j - 1)}$. El estadístico
+= X^2 = \frac{[\sum_j (d_{1j} - e_{1j})]^2}{\sum_j v_j}
+ converge en distribución a $χ_1^2$.
## Modelo de Cox
D: $h(t | \b{x}) = h_0(t) \exp(\b{x}' \b{β})$, con $h_0$ no especificada.
P[Riesgos proporcionales]: La razón de riesgos entre dos sujetos, $\exp[(\b{x}_1 - \b{x}_2)' \b{β}]$, no depende de t. $e^{β_j}$ es la razón de riesgos (HR) por unidad de $x_j$.
D[Verosimilitud parcial]: Sin tiempos repetidos, y con $R_j$ el conjunto de personas en riesgo en $t_j$,
+= L(\b{β}) = \prod_{j=1}^{k} \frac{\exp(\b{x}_{(j)}' \b{β})}{\sum_{l ∈ R_j} \exp(\b{x}_l' \b{β})}
O: El factor j es la probabilidad de que el suceso ocurra en el sujeto (j), condicionada a que en $t_j$ ocurre un suceso entre los de $R_j$. El riesgo basal $h_0(t_j)$ se cancela en el cociente, por lo que $\b{β}$ se estima sin conocerlo. El estimador es consistente y asintóticamente normal (Andersen y Gill).
O[Riesgos en competencia]: Si otros sucesos impiden el de interés, $1 - \hat{S}(t)$ sobreestima su incidencia. Se usa la incidencia acumulada, $F_k(t) = \int_0^t S(u^-) h_k(u) \, du$.
! La hipótesis de riesgos proporcionales debe comprobarse, por ejemplo con los residuos de Schoenfeld. Si no se cumple, la HR es un promedio que depende de la duración del seguimiento.
ej: Cáncer de pulmón avanzado (n = 228): medianas de supervivencia de 270 días en hombres y 426 en mujeres (p = 0,001). Ajustada por la edad y el estado funcional, HR = 1,74 (IC 95 %: 1,25 a 2,41).
> Fleming TR, Harrington DP. Counting processes and survival analysis. Nueva York: Wiley; 1991.
> Kaplan EL, Meier P. Nonparametric estimation from incomplete observations. J Am Stat Assoc 1958;53:457-481.
> Cox DR. Regression models and life-tables. J R Stat Soc B 1972;34:187-220.
>> km cox cif lt

@th_conc|Concordancia y fiabilidad
## Variables cualitativas
D[Kappa de Cohen]: Sea $π_{ij}$ la probabilidad de que el primer observador asigne la categoría i y el segundo, la j. Con $π_o = \sum_i π_{ii}$ y $π_e = \sum_i π_{i.} π_{.i}$,
+= κ = \frac{π_o - π_e}{1 - π_e}
P: $κ ≤ 1$, con igualdad si y sólo si $π_o = 1$, y $κ = 0$ si los dos observadores son independientes. κ depende de las distribuciones marginales, por lo que dos valores obtenidos con prevalencias distintas no son directamente comparables.
D[Kappa ponderado]: Con pesos $0 ≤ w_{ij} ≤ 1$ y $w_{ii} = 1$, $κ_w = \frac{\sum w_{ij} π_{ij} - \sum w_{ij} π_{i.} π_{.j}}{1 - \sum w_{ij} π_{i.} π_{.j}}$. Los pesos cuadráticos son $w_{ij} = 1 - \frac{(i - j)^2}{(k - 1)^2}$.
ej: Dos médicos valoran a 100 pacientes y coinciden en 40 positivos y 45 negativos; las discrepancias son 10 y 5. El acuerdo observado es 0,85, el esperado 0,50 y κ = 0,70.
## Variables cuantitativas
D[Modelo de efectos aleatorios]: $Y_{ij} = μ + s_i + o_j + ε_{ij}$, con $s_i$ (sujeto), $o_j$ (observador) y $ε_{ij}$ independientes, de media cero y varianzas $σ_s^2$, $σ_o^2$ y $σ_ε^2$.
D[Coeficiente de correlación intraclase]: El de acuerdo absoluto es $CCI = \frac{σ_s^2}{σ_s^2 + σ_o^2 + σ_ε^2}$ y el de consistencia, $\frac{σ_s^2}{σ_s^2 + σ_ε^2}$.
P: El CCI de acuerdo absoluto es la correlación entre las medidas de dos observadores elegidos al azar sobre el mismo sujeto.
M: $\Cov(Y_{ij}, Y_{ij'}) = \Var(s_i) = σ_s^2$ si $j ≠ j'$, y ambas varianzas son $σ_s^2 + σ_o^2 + σ_ε^2$.
D[Límites de acuerdo de Bland-Altman]: Sean $D_i$ las diferencias entre dos métodos, con media $\bar{d}$ y desviación estándar $s_d$. Los límites son $\bar{d} ± 1,96 s_d$.
P: Si las diferencias son normales, los límites estiman el intervalo que contiene el 95 % de las diferencias. Su error estándar es aproximadamente $s_d \sqrt{3 / n}$.
M: Con $\bar{d}$ y $s_d$ independientes, $\Var(\bar{d} ± 1,96 s_d) ≈ \frac{σ_d^2}{n} + 1,96^2 \frac{σ_d^2}{2 n} = 2,92 \frac{σ_d^2}{n}$.
## Consistencia interna
D[Fiabilidad]: En la teoría clásica, la puntuación observada es $X = V + E$, con V la puntuación verdadera y E un error incorrelacionado con V. La fiabilidad es $ρ_{XX'} = \Var(V) / \Var(X)$.
T[Alfa de Cronbach]: Para una suma de k elementos, $X = \sum X_i$, con errores incorrelacionados,
+= α = \frac{k}{k - 1} (1 - \frac{\sum_{i=1}^{k} σ_i^2}{σ_X^2}) ≤ ρ_{XX'}
+ con igualdad si las puntuaciones verdaderas de los elementos sólo difieren en constantes.
M: Como los errores son incorrelacionados, $σ_X^2 - \sum σ_i^2 = \sum_{i≠j} \Cov(V_i, V_j)$. De $\Var(V_i - V_j) ≥ 0$ se obtiene $\Var(V_i) + \Var(V_j) ≥ 2 \Cov(V_i, V_j)$. Al sumar en $i ≠ j$, $(k - 1) \sum \Var(V_i) ≥ \sum_{i≠j} \Cov(V_i, V_j)$. Por tanto,
+= \Var(V) = \sum_{i} \Var(V_i) + \sum_{i≠j} \Cov(V_i, V_j) ≥ \frac{k}{k - 1} \sum_{i≠j} \Cov(V_i, V_j)
+ y basta dividir entre $σ_X^2$.
O: α no mide la unidimensionalidad de la escala y crece con el número de elementos. Un valor de 0,95 o mayor puede indicar elementos redundantes.
! El coeficiente r de Pearson no mide la concordancia, porque es invariante por cambios de origen y de escala.
> Cohen J. A coefficient of agreement for nominal scales. Educ Psychol Meas 1960;20:37-46.
> Bland JM, Altman DG. Statistical methods for assessing agreement between two methods of clinical measurement. Lancet 1986;1:307-310.
> Lord FM, Novick MR. Statistical theories of mental test scores. Reading: Addison-Wesley; 1968.
>> wk icc ba alfa

@th_st|Series temporales
D[Proceso estacionario]: Una serie temporal es una realización de un proceso $\{X_t : t ∈ ℤ\}$. El proceso es débilmente estacionario si $E(X_t^2) < ∞$, $E(X_t) = μ$ no depende de t y $\Cov(X_t, X_{t+h}) = γ(h)$ sólo depende de h. La función de autocorrelación es $ρ(h) = γ(h) / γ(0)$.
D[Ruido blanco]: Es un proceso $\{Z_t\}$ de variables incorrelacionadas con media 0 y varianza σ².
P[Varianza de la media]: Si el proceso es estacionario,
+= \Var(\bar{X}_n) = \frac{γ(0)}{n} [1 + 2 \sum_{h=1}^{n-1} (1 - \frac{h}{n}) ρ(h)]
M: $\Var(\bar{X}_n) = \frac{1}{n^2} \sum_{s,t} γ(s - t)$, y la diferencia h aparece $n - |h|$ veces.
O: Con autocorrelación positiva, la fórmula $s / \sqrt{n}$ subestima el error estándar. Por ello no son válidos los métodos para observaciones independientes.
## Modelos ARIMA
Sea B el operador de retardo, $B X_t = X_{t-1}$, y $∇ = 1 - B$ el de diferencia.
D[ARIMA]: $\{X_t\}$ sigue un modelo ARIMA(p, d, q)(P, D, Q) de periodo s si
+= φ(B) Φ(B^s) ∇^d ∇_s^D X_t = c + θ(B) Θ(B^s) Z_t
+ donde $φ, Φ, θ, Θ$ son polinomios de grados p, P, q y Q con término independiente 1, y $∇_s = 1 - B^s$.
T[Causalidad e invertibilidad]: Un proceso ARMA sin raíces comunes en φ y θ admite una representación $X_t = μ + \sum_{j≥0} ψ_j Z_{t-j}$, con $\sum |ψ_j| < ∞$, si y sólo si $φ(z) ≠ 0$ para todo $|z| ≤ 1$. Es invertible si y sólo si $θ(z) ≠ 0$ para todo $|z| ≤ 1$.
P[Proceso AR(1)]: Si $X_t = φ X_{t-1} + Z_t$ con $|φ| < 1$, entonces $γ(0) = \frac{σ^2}{1 - φ^2}$ y $ρ(h) = φ^{|h|}$.
M: Al iterar, $X_t = \sum_{j≥0} φ^j Z_{t-j}$, que converge en media cuadrática porque $|φ| < 1$. Para $h ≥ 0$, $γ(h) = σ^2 \sum_{j≥0} φ^j φ^{j+h} = σ^2 \frac{φ^h}{1 - φ^2}$.
tab: Proceso | Autocorrelación | Autocorrelación parcial ; AR(p) | Decrece geométricamente | Nula a partir del retardo p + 1 ; MA(q) | Nula a partir del retardo q + 1 | Decrece geométricamente ; ARMA(p, q) | Decrece geométricamente | Decrece geométricamente
T[Ljung-Box]: Si los residuos de un modelo ARMA correcto con p + q parámetros tienen autocorrelaciones $r_h$, $Q = n (n + 2) \sum_{h=1}^{m} \frac{r_h^2}{n - h}$ sigue aproximadamente una distribución $χ_{m-p-q}^2$.
## Descomposición y suavizado
D: En el modelo aditivo, $X_t = T_t + E_t + I_t$; en el multiplicativo, $X_t = T_t × E_t × I_t$, con tendencia T, componente estacional E de periodo s e irregular I.
P: El suavizado exponencial simple, $S_t = α X_t + (1 - α) S_{t-1}$, da las predicciones óptimas de un ARIMA(0, 1, 1) con $θ = -(1 - α)$.
M: El modelo es $X_t = X_{t-1} + Z_t - (1 - α) Z_{t-1}$. Su predicción a un paso es $P_t = X_t - (1 - α) Z_t$, con $Z_t = X_t - P_{t-1}$. Por tanto, $P_t = α X_t + (1 - α) P_{t-1}$, que es la recurrencia del suavizado.
## Series interrumpidas
D: $Y_t = ω I_t + N_t$, donde $I_t = 0$ antes de la intervención e $I_t = 1$ a partir de ella, y $N_t$ sigue un modelo ARIMA. El parámetro ω es el cambio de nivel, descontadas la tendencia y la estacionalidad.
ej: Ley del cinturón de seguridad en el Reino Unido (31 de enero de 1983): con el modelo ARIMA(1, 0, 1)(0, 1, 1) del logaritmo de los conductores muertos o heridos graves, ω = −0,23, es decir, una reducción aproximada del 21 %.
D[Causalidad de Granger]: X causa a Y en el sentido de Granger si el error cuadrático medio de predicción de $Y_{t+1}$ con el pasado de X e Y es menor que con el pasado de Y solamente.
! La causalidad de Granger es una propiedad predictiva. No excluye que una tercera serie influya en ambas.
> Brockwell PJ, Davis RA. Time series: theory and methods. 2.ª ed. Nueva York: Springer; 1991.
> Box GEP, Jenkins GM, Reinsel GC, Ljung GM. Time series analysis: forecasting and control. 5.ª ed. Hoboken: Wiley; 2015.
>> secu dese acf stm mct

@th_spc|Control estadístico de procesos
D[Proceso bajo control]: Un proceso está bajo control estadístico si las medidas sucesivas son independientes y tienen la misma distribución. La variación que presenta se atribuye a causas comunes. Un cambio de la distribución se atribuye a causas especiales.
D[Gráfico de control de Shewhart]: Sea $W_t$ un estadístico calculado en el periodo t, con media $μ_W$ y desviación estándar $σ_W$ cuando el proceso está bajo control. Los límites son $μ_W ± 3 σ_W$, y se produce una señal si $W_t$ queda fuera de ellos.
P[Longitud media de racha]: Si la probabilidad de señal en cada periodo es p y los periodos son independientes, el número de periodos hasta la primera señal es geométrico, con media $1 / p$. Bajo control y con normalidad, $p = 0,0027$ y la longitud media es 370.
M: $p = 2 [1 - Φ(3)] = 0,0027$ y $\sum_{k≥1} k p (1 - p)^{k-1} = 1 / p$.
O: Al añadir reglas de rachas, como ocho puntos consecutivos al mismo lado de la línea central, se detectan antes los cambios pequeños, pero aumentan las falsas alarmas.
## Límites según el tipo de dato
tab: Gráfico | Dato | Límites ; Medias | Subgrupos de n medidas | $\bar{\bar{x}} ± \frac{3 \bar{R}}{d_2 \sqrt{n}}$ ; Individuales | Una medida por periodo | $\bar{x} ± 3 \frac{\bar{MR}}{1,128}$ ; p | Proporción sobre $n_t$ casos | $\bar{p} ± 3 \sqrt{\bar{p} (1 - \bar{p}) / n_t}$ ; u | Sucesos sobre una exposición $n_t$ | $\bar{u} ± 3 \sqrt{\bar{u} / n_t}$ ; c | Sucesos con exposición constante | $\bar{c} ± 3 \sqrt{\bar{c}}$
D[Constante $d_2$]: Es la esperanza del recorrido de n observaciones independientes $N(0, 1)$. Por tanto, $\bar{R} / d_2$ estima σ sin sesgo bajo normalidad.
P: Para $n = 2$, $d_2 = 2 / \sqrt{π} = 1,128$.
M: $X_1 - X_2 ∼ N(0, 2)$. Si $Z ∼ N(0, 1)$, $E|Z| = \sqrt{2 / π}$, luego $E|X_1 - X_2| = \sqrt{2} \sqrt{2 / π} = 2 / \sqrt{π}$.
## Capacidad
D[Índices de capacidad]: Con límites de especificación LIE y LSE,
+= C_p = \frac{LSE - LIE}{6 σ}, \, \, C_{pk} = \frac{\min(LSE - μ, μ - LIE)}{3 σ}
P: $C_{pk} ≤ C_p$, con igualdad si y sólo si el proceso está centrado. Con normalidad, la proporción fuera de especificación no supera $2 Φ(-3 C_{pk})$.
M: $\min(LSE - μ, μ - LIE) ≤ \frac{LSE - LIE}{2}$, con igualdad si μ es el punto medio. Cada cola tiene probabilidad menor o igual que $Φ(-3 C_{pk})$.
D[Diagrama de Pareto]: Representa las frecuencias de las causas en orden decreciente, $n_{(1)} ≥ … ≥ n_{(k)}$, junto con su porcentaje acumulado.
! Los límites de control se calculan a partir de los datos del proceso; los de especificación se fijan externamente. Un proceso puede estar bajo control y no cumplir las especificaciones.
> Montgomery DC. Introduction to statistical quality control. 8.ª ed. Hoboken: Wiley; 2019.
> Shewhart WA. Economic control of quality of manufactured product. Nueva York: Van Nostrand; 1931.
>> cc pare

@th_mc|Muestras complejas
D[Diseño complejo]: Es un diseño muestral con estratificación, selección de conglomerados en una o varias etapas y probabilidades de inclusión desiguales. El peso del caso k es $w_k = 1 / π_k$, al que se pueden aplicar correcciones por falta de respuesta y calibración.
D[Estimadores ponderados]: El total se estima por $\hat{t}_y = \sum_{k ∈ s} w_k y_k$ (Horvitz-Thompson), el tamaño de la población por $\hat{N} = \sum_{k ∈ s} w_k$ y la media por el estimador de Hájek, $\bar{y}_w = \hat{t}_y / \hat{N}$.
O: $\hat{t}_y$ es insesgado, como se demuestra en el apartado de muestreo. $\bar{y}_w$ es un cociente de estimadores, con sesgo de orden $1 / n$ y consistente.
## Varianza en diseños de varias etapas
P[Estimador de la unidad primaria]: Sean H estratos, con $n_h$ unidades primarias seleccionadas con reposición en el estrato h, y sea $z_{hi} = \sum_{k} w_{hik} y_{hik}$ el total ponderado de la unidad i. Un estimador insesgado de la varianza de $\hat{t}_y$ es
+= v(\hat{t}_y) = \sum_{h=1}^{H} \frac{n_h}{n_h - 1} \sum_{i=1}^{n_h} (z_{hi} - \bar{z}_h)^2
M: En cada estrato, los $n_h$ totales $z_{hi}$ son independientes con la misma distribución. La varianza de su suma es $n_h \Var(z_{h1})$, y la varianza muestral $\frac{1}{n_h - 1} \sum_i (z_{hi} - \bar{z}_h)^2$ estima $\Var(z_{h1})$ sin sesgo. Los estratos son independientes y se suman. No interviene el número de etapas posteriores.
T[Linealización de Taylor]: Sea $\hat{θ} = g(\hat{\b{t}})$ una función derivable de un vector de totales estimados. Su varianza asintótica es la del total de la variable linealizada $u_k = \sum_j \frac{∂ g}{∂ t_j} y_{jk}$. Para la media ponderada, $u_k = (y_k - \bar{y}_w) / \hat{N}$.
M: Es el método delta: $g(\hat{\b{t}}) - g(\b{t}) ≈ \sum_j \frac{∂ g}{∂ t_j} (\hat{t}_j - t_j) = \sum_k w_k u_k - \text{constante}$. Para $g(t, N) = t / N$, las derivadas son $1 / N$ y $-t / N^2$, que dan la expresión indicada.
## Efecto del diseño
D: $\text{Deff} = \frac{\Var_{diseño}(\hat{θ})}{\Var_{MAS}(\hat{θ})}$. El tamaño efectivo de la muestra es $n / \text{Deff}$.
P[Kish]: Con conglomerados de tamaño m, igual peso y correlación intraclase ρ, $\text{Deff} = 1 + (m - 1) ρ$.
M: La varianza de la media de un conglomerado es $\frac{σ^2}{m} [1 + (m - 1) ρ]$, porque contiene m varianzas σ² y $m (m - 1)$ covarianzas $ρ σ^2$. Con c conglomerados independientes se divide entre c, y la del muestreo aleatorio simple es $\frac{σ^2}{c m}$.
ej: En la encuesta del ejemplo, la media del índice de masa corporal tiene un efecto del diseño de 5,2. Los 5237 casos equivalen a unos 1000 de una muestra aleatoria simple.
## Grados de libertad y contrastes
Los intervalos usan una t con tantos grados de libertad como unidades primarias menos estratos. En el ejemplo, $31 - 14 = 17$.
T[Rao-Scott]: En una tabla de contingencia con diseño complejo, la $X^2$ de Pearson calculada con proporciones ponderadas se distribuye bajo $H_0$ como $\sum δ_i Z_i^2$, donde los $Z_i$ son normales tipificadas independientes y los $δ_i$, valores propios de una matriz de efectos del diseño.
O: El programa usa la corrección de segundo orden, que divide $X^2$ entre la media de los $δ_i$, ajusta los grados de libertad por el método de Satterthwaite y la compara con una F.
! Una subpoblación se analiza con la opción correspondiente del cuadro de diálogo y no eliminando casos, para que las unidades primarias sin casos de la subpoblación sigan contando en la varianza.
> Särndal CE, Swensson B, Wretman J. Model assisted survey sampling. Nueva York: Springer; 1992.
> Kish L. Survey sampling. Nueva York: Wiley; 1965.
> Rao JNK, Scott AJ. On chi-squared tests for multiway contingency tables with cell proportions estimated from survey data. Ann Stat 1984;12:46-60.
>> csm csp csf csd cst csl

@th_esp|Análisis espacial
D[Matriz de pesos espaciales]: Para n zonas, $\b{W}$ es una matriz de elementos $w_{ij} ≥ 0$ con $w_{ii} = 0$, positivos si j es vecina de i. Está estandarizada por filas si $\sum_j w_{ij} = 1$ para toda zona con vecinas.
Los criterios habituales de vecindad son la contigüidad, los k vecinos más próximos y la distancia máxima. Deben fijarse antes del análisis.
## Autocorrelación espacial global
D[I de Moran]: Con $z_i = x_i - \bar{x}$ y $S_0 = \sum_{i,j} w_{ij}$,
+= I = \frac{n}{S_0} · \frac{\sum_{i} \sum_{j} w_{ij} z_i z_j}{\sum_{i} z_i^2}
T: Si todas las asignaciones de los n valores a las zonas son equiprobables, $E(I) = -\frac{1}{n - 1}$.
M: Para $i ≠ j$, el par $(z_i, z_j)$ es una extracción sin reposición de los n valores, luego
+= E(z_i z_j) = \frac{1}{n (n - 1)} \sum_{k ≠ l} z_k z_l = \frac{(\sum_k z_k)^2 - \sum_k z_k^2}{n (n - 1)} = -\frac{\sum_k z_k^2}{n (n - 1)}
+ porque $\sum z_k = 0$. Al sustituir en la definición, en la que $\sum z_i^2$ es constante, $E(I) = \frac{n}{S_0} · S_0 · \frac{-1}{n (n - 1)}$.
P: Con $\b{W}$ estandarizada por filas, I es la pendiente de la regresión de los valores medios de las zonas vecinas, $\b{W z}$, sobre $\b{z}$.
M: En ese caso $S_0 = n$ e $I = \frac{\b{z}' \b{W z}}{\b{z}' \b{z}}$, que es la pendiente de mínimos cuadrados, ya que $\sum z_i = 0$.
O: Valores de I mayores que su esperanza indican agrupación de valores semejantes; menores, alternancia. La significación se obtiene por permutaciones o por aproximación normal.
## Autocorrelación local
D[Indicador local, Anselin]: $I_i = \frac{z_i}{m_2} \sum_j w_{ij} z_j$, con $m_2 = \frac{1}{n} \sum z_i^2$. Se cumple $\sum_i I_i = S_0 I$.
O: Se efectúan n contrastes no independientes, por lo que conviene corregir los valores p, por ejemplo con el método de Benjamini-Hochberg.
## Regresión espacial
D[Modelo de retardo y modelo de error]: Con $\b{ε} ∼ N(0, σ^2 \b{I})$,
+= \b{y} = ρ \b{W y} + \b{X β} + \b{ε}
+= \b{y} = \b{X β} + \b{u}, \, \, \b{u} = λ \b{W u} + \b{ε}
P[Forma reducida y efectos]: Si $\b{I} - ρ \b{W}$ es invertible, el primer modelo equivale a $\b{y} = (\b{I} - ρ \b{W})^{-1} (\b{X β} + \b{ε})$. El efecto de la explicativa r de la zona j sobre la respuesta de la zona i es el elemento $(i, j)$ de $β_r (\b{I} - ρ \b{W})^{-1}$.
C: Con $\b{W}$ estandarizada por filas y $|ρ| < 1$, el efecto total medio es $\frac{β_r}{1 - ρ}$. El efecto directo medio es la media de la diagonal y el indirecto, la diferencia.
M: Si $\b{1}$ es el vector de unos, $\b{W 1} = \b{1}$, de donde $(\b{I} - ρ \b{W})^{-1} \b{1} = \frac{1}{1 - ρ} \b{1}$. Todas las filas de la matriz suman lo mismo.
P[Inconsistencia de los mínimos cuadrados]: En el modelo de retardo, el estimador de mínimos cuadrados ordinarios es inconsistente si $ρ ≠ 0$, porque $\b{W y}$ está correlacionado con $\b{ε}$. En el de error es insesgado, pero ineficiente, y su error estándar habitual es incorrecto.
La estimación se hace por máxima verosimilitud, con el logaritmo del determinante $|\b{I} - ρ \b{W}|$ en la función de verosimilitud.
! Los resultados dependen de la división del territorio (problema de la unidad de área modificable) y no permiten deducir relaciones individuales a partir de relaciones entre zonas (falacia ecológica).
> Cressie NAC. Statistics for spatial data. Ed. rev. Nueva York: Wiley; 1993.
> Anselin L. Local indicators of spatial association: LISA. Geogr Anal 1995;27:93-115.
> LeSage J, Pace RK. Introduction to spatial econometrics. Boca Raton: Chapman & Hall/CRC; 2009.
>> mapa mor espr

@th_meta|Metanálisis
D[Modelos]: Se dispone de k estudios con estimaciones independientes $\hat{θ}_i$ y varianzas $v_i$, que se consideran conocidas.
+- Efecto fijo: $\hat{θ}_i ∼ N(θ, v_i)$.
+- Efectos aleatorios: $\hat{θ}_i | θ_i ∼ N(θ_i, v_i)$ y $θ_i ∼ N(μ, τ^2)$, de donde $\hat{θ}_i ∼ N(μ, v_i + τ^2)$.
T[Ponderación óptima]: Entre los estimadores insesgados $\sum c_i \hat{θ}_i$, con $\sum c_i = 1$, el de menor varianza tiene $c_i = w_i / \sum_j w_j$, donde $w_i$ es la inversa de la varianza de $\hat{θ}_i$. Su varianza es $1 / \sum w_i$.
M: Por la desigualdad de Cauchy-Schwarz, $1 = (\sum c_i)^2 = (\sum \frac{c_i}{\sqrt{w_i}} \sqrt{w_i})^2 ≤ \sum \frac{c_i^2}{w_i} · \sum w_i$. Por tanto, $\Var(\sum c_i \hat{θ}_i) = \sum c_i^2 / w_i ≥ 1 / \sum w_i$, con igualdad si y sólo si $c_i$ es proporcional a $w_i$.
C: Con efectos aleatorios los pesos son $w_i^* = \frac{1}{v_i + τ^2}$. Son más parecidos entre sí que los de efecto fijo, y la varianza $1 / \sum w_i^*$ no es menor que la del modelo de efecto fijo.
## Heterogeneidad
T[Q de Cochran]: Sea $\hat{θ}$ el estimador de efecto fijo y $Q = \sum w_i (\hat{θ}_i - \hat{θ})^2$, con $w_i = 1 / v_i$. Si $τ^2 = 0$, $Q ∼ χ_{k-1}^2$. En general,
+= E(Q) = (k - 1) + τ^2 (\sum w_i - \frac{\sum w_i^2}{\sum w_i})
M: $Q = \sum w_i (\hat{θ}_i - μ)^2 - (\sum w_i) (\hat{θ} - μ)^2$. La esperanza del primer término es $\sum w_i (v_i + τ^2) = k + τ^2 \sum w_i$ y la del segundo, $(\sum w_i) \frac{\sum w_i^2 (v_i + τ^2)}{(\sum w_i)^2} = 1 + τ^2 \frac{\sum w_i^2}{\sum w_i}$.
C[DerSimonian-Laird]: Al igualar Q a su esperanza,
+= \hat{τ}^2 = \max \{0, \frac{Q - (k - 1)}{\sum w_i - \sum w_i^2 / \sum w_i}\}
D[I²]: $I^2 = \max \{0, \frac{Q - (k - 1)}{Q}\} × 100 \text{ %}$. Estima la proporción de la variabilidad entre estimaciones que se debe a la heterogeneidad y no al error de muestreo.
O: I² depende de la precisión de los estudios. La magnitud de la heterogeneidad se describe mejor con τ y con el intervalo de predicción, $\hat{μ} ± t_{k-2; 0,975} \sqrt{\hat{τ}^2 + EE(\hat{μ})^2}$, que estima el efecto en un estudio nuevo.
## Sesgo de publicación
D[Contraste de Egger]: En la regresión $\frac{\hat{θ}_i}{\sqrt{v_i}} = β_0 + β_1 \frac{1}{\sqrt{v_i}} + ε_i$ se contrasta $H_0: β_0 = 0$, que corresponde a un gráfico de embudo simétrico.
O: Con menos de diez estudios el contraste tiene poca potencia. La asimetría puede deberse también a diferencias reales entre los estudios pequeños y los grandes.
ej: Vacuna BCG (13 ensayos), efectos aleatorios: OR = 0,47 (IC 95 %: 0,33 a 0,68), con I² = 92 %.
! El metanálisis no corrige los sesgos de los estudios que combina. La evaluación de su calidad es previa al cálculo.
> Hedges LV, Olkin I. Statistical methods for meta-analysis. Orlando: Academic Press; 1985.
> DerSimonian R, Laird N. Meta-analysis in clinical trials. Control Clin Trials 1986;7:177-188.
> Borenstein M, Hedges LV, Higgins JPT, Rothstein HR. Introduction to meta-analysis. 2.ª ed. Hoboken: Wiley; 2021.
>> m1 m2 m3
`]
];
if(typeof module!=='undefined')module.exports=TEORIA_TXT;
