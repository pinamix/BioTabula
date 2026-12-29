// Formulación matemática de cada técnica: id :: modelo o definición :: H0 :: H1 :: estadístico y distribución bajo H0 (los campos vacíos no se muestran)
const FORMAL_TXT=String.raw`
freq :: $n_j = \sum_{i=1}^{n} I(x_i = v_j)$, $f_j = n_j / n$, $F_j = \sum_{l ≤ j} f_l$
desc :: $\bar{x} = \frac{1}{n} \sum x_i$, $s^2 = \frac{1}{n - 1} \sum (x_i - \bar{x})^2$, $EE = s / \sqrt{n}$, $z_i = (x_i - \bar{x}) / s$
expl :: $X_1, …, X_n$ independientes con función de distribución F :: $F$ es la función de distribución de una normal :: $F$ no es normal :: Shapiro-Wilk: $W = \frac{(\sum a_i x_{(i)})^2}{\sum (x_i - \bar{x})^2}$. Kolmogórov-Smirnov: $D = \sup_x |F_n(x) - Φ(\frac{x - \bar{x}}{s})|$ con la corrección de Lilliefors
cross :: Tabla de f filas y c columnas con distribución multinomial de probabilidades $π_{ij}$ :: $π_{ij} = π_{i.} π_{.j}$ para todo i, j :: Alguna igualdad no se cumple :: $X^2 = \sum_{i,j} \frac{(n_{ij} - e_{ij})^2}{e_{ij}}$, con $e_{ij} = \frac{n_{i.} n_{.j}}{n}$, asintóticamente $χ_{(f-1)(c-1)}^2$
qq :: Puntos $(x_{(i)}, \, Φ^{-1}(p_i))$, con $p_i = \frac{i - 3/8}{n + 1/4}$. Si $X ∼ N(μ, σ^2)$, están próximos a la recta $x = μ + σ z$
pp :: Puntos $(p_i, \, F(x_{(i)}; \hat{θ}))$, donde F es la distribución teórica y $p_i$ la proporción acumulada observada
means :: $η^2 = SC_{entre} / SC_{total}$ :: $μ_1 = … = μ_k$ :: $μ_i ≠ μ_j$ para algún par :: $F = \frac{MC_e}{MC_r} ∼ F_{k-1, n-k}$
t1 :: $X_1, …, X_n$ independientes, $N(μ, σ^2)$ :: $μ = μ_0$ :: $μ ≠ μ_0$ :: $T = \frac{\bar{X} - μ_0}{S / \sqrt{n}} ∼ t_{n-1}$
t2 :: Dos muestras independientes, $N(μ_1, σ_1^2)$ y $N(μ_2, σ_2^2)$ :: $μ_1 = μ_2$ :: $μ_1 ≠ μ_2$ :: Si $σ_1 = σ_2$, $T = \frac{\bar{X}_1 - \bar{X}_2}{S_p \sqrt{1/n_1 + 1/n_2}} ∼ t_{n_1+n_2-2}$. En general (Welch), $T = \frac{\bar{X}_1 - \bar{X}_2}{\sqrt{S_1^2/n_1 + S_2^2/n_2}}$, aproximadamente $t_ν$
t2r :: Dos muestras independientes de poblaciones normales, resumidas por $(n_j, \bar{x}_j, s_j)$ :: $μ_1 = μ_2$ :: $μ_1 ≠ μ_2$ :: Los estadísticos T de Student y de Welch, que sólo dependen de esos resúmenes
tp :: $D_i = X_i - Y_i$ independientes, $N(μ_D, σ_D^2)$ :: $μ_D = 0$ :: $μ_D ≠ 0$ :: $T = \frac{\bar{D}}{S_D / \sqrt{n}} ∼ t_{n-1}$
anova :: $Y_{ij} = μ + α_i + ε_{ij}$, con $ε_{ij} ∼ N(0, σ^2)$ independientes :: $α_1 = … = α_k = 0$ :: $α_i ≠ 0$ para algún i :: $F = \frac{SC_e / (k - 1)}{SC_r / (n - k)} ∼ F_{k-1, n-k}$
p1 :: $X ∼ B(n, π)$ :: $π = π_0$ :: $π ≠ π_0$ :: Exacto: distribución binomial. Asintótico: $Z = \frac{\hat{p} - π_0}{\sqrt{π_0 (1 - π_0) / n}} ∼ N(0, 1)$
p2 :: $X_1 ∼ B(n_1, π_1)$ y $X_2 ∼ B(n_2, π_2)$ independientes :: $π_1 = π_2$ :: $π_1 ≠ π_2$ :: $Z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\bar{p} (1 - \bar{p})(1/n_1 + 1/n_2)}}$, asintóticamente $N(0, 1)$
tost :: $δ = μ_1 - μ_2$ y margen de equivalencia $Δ > 0$ :: $|δ| ≥ Δ$ :: $|δ| < Δ$ :: $T_1 = \frac{\bar{D} + Δ}{EE}$ y $T_2 = \frac{\bar{D} - Δ}{EE}$. Se rechaza $H_0$ si $T_1 > t_{ν; 1-α}$ y $T_2 < -t_{ν; 1-α}$
uni :: $\b{Y} = \b{X β} + \b{ε}$, con $\b{ε} ∼ N(0, σ^2 \b{I})$ :: $\b{L β} = 0$, con $\b{L}$ de rango q :: $\b{L β} ≠ 0$ :: $F = \frac{(\b{L} \hat{\b{β}})' [\b{L} (\b{X}' \b{X})^{-1} \b{L}']^{-1} (\b{L} \hat{\b{β}})}{q s^2} ∼ F_{q, n-p}$
manova :: $\b{Y} = \b{X B} + \b{E}$, con filas de $\b{E}$ independientes $N(0, \b{Σ})$ :: Los vectores de medias son iguales: $\b{μ}_1 = … = \b{μ}_k$ :: $\b{μ}_i ≠ \b{μ}_j$ para algún par :: Funciones de los valores propios $λ_i$ de $\b{H E}^{-1}$: Wilks, $Λ = \prod \frac{1}{1 + λ_i}$; Pillai, $\sum \frac{λ_i}{1 + λ_i}$. Aproximación por una F
rm :: $\b{Y}_i ∼ N(\b{μ}, \b{Σ})$ independientes, de dimensión k :: $μ_1 = … = μ_k$ :: $μ_i ≠ μ_j$ para algún par :: Con esfericidad, $F = \frac{MC_{tiempo}}{MC_{error}} ∼ F_{k-1, (k-1)(n-1)}$. En otro caso, los grados de libertad se multiplican por $\hat{ε}$
vc :: $\b{Y} = \b{X β} + \sum_j \b{Z}_j \b{u}_j + \b{ε}$, con $\b{u}_j ∼ N(0, σ_j^2 \b{I})$ independientes. $\Var(\b{Y}) = \sum_j σ_j^2 \b{Z}_j \b{Z}_j' + σ_e^2 \b{I}$
glz :: $Y_i$ de la familia exponencial, $E(Y_i) = μ_i$, $g(μ_i) = \b{x}_i' \b{β}$ :: $β_j = 0$ :: $β_j ≠ 0$ :: Wald: $(\hat{β}_j / EE_j)^2$, asintóticamente $χ_1^2$. Razón de verosimilitudes: $2 (ℓ_1 - ℓ_0)$, asintóticamente $χ_q^2$
gee :: $g(E(Y_{ij})) = \b{x}_{ij}' \b{β}$, con matriz de correlaciones de trabajo $\b{R}(α)$ :: $β_j = 0$ :: $β_j ≠ 0$ :: $(\hat{β}_j / EE_j)^2$ con el error estándar robusto, asintóticamente $χ_1^2$
mix :: $Y_{ij} = \b{x}_{ij}' \b{β} + \b{z}_{ij}' \b{u}_i + ε_{ij}$, con $\b{u}_i ∼ N(0, \b{G})$ y $ε_{ij} ∼ N(0, σ_e^2)$ independientes :: $β_j = 0$ :: $β_j ≠ 0$ :: $\hat{β}_j / EE_j$, aproximadamente t de Student. Varianzas estimadas por REML
glmm :: $g(E(Y_{ij} | u_i)) = \b{x}_{ij}' \b{β} + u_i$, con $u_i ∼ N(0, σ_u^2)$ :: $β_j = 0$ :: $β_j ≠ 0$ :: $\hat{β}_j / EE_j$, asintóticamente $N(0, 1)$
corr :: $(X, Y)$ normal bivariante con correlación ρ :: $ρ = 0$ :: $ρ ≠ 0$ :: $T = r \sqrt{\frac{n - 2}{1 - r^2}} ∼ t_{n-2}$. Spearman: el mismo estadístico con los rangos, asintóticamente
part :: Correlación $ρ_{XY·Z}$ entre los residuos de X e Y sobre k variables Z :: $ρ_{XY·Z} = 0$ :: $ρ_{XY·Z} ≠ 0$ :: $T = r \sqrt{\frac{n - 2 - k}{1 - r^2}} ∼ t_{n-2-k}$
dist :: Euclídea: $d(\b{x}, \b{y}) = \sqrt{\sum (x_j - y_j)^2}$. Minkowski: $(\sum |x_j - y_j|^p)^{1/p}$. Jaccard: $\frac{a}{a + b + c}$
canc :: $ρ_1 = \max_{\b{a}, \b{b}} \text{Corr}(\b{a}' \b{X}, \b{b}' \b{Y})$; las siguientes, con la condición de incorrelación con las anteriores :: $ρ_j = … = ρ_m = 0$ :: $ρ_j ≠ 0$ :: $-[n - 1 - \frac{p + q + 1}{2}] \ln \prod_{i≥j} (1 - r_i^2)$, asintóticamente $χ_{(p-j+1)(q-j+1)}^2$
lin :: $\b{Y} = \b{X β} + \b{ε}$, con $\b{ε} ∼ N(0, σ^2 \b{I})$; $\hat{\b{β}} = (\b{X}' \b{X})^{-1} \b{X}' \b{Y}$ :: $β_j = 0$ :: $β_j ≠ 0$ :: $T = \hat{β}_j / EE_j ∼ t_{n-p}$. Contraste global: $F = \frac{SC_e / (p - 1)}{SC_r / (n - p)} ∼ F_{p-1, n-p}$
step :: Modelo lineal con selección de variables. Se añade una variable si su valor p es menor que $p_{ent}$ y se elimina si es mayor que $p_{sal}$, con $p_{ent} < p_{sal}$ :: $β_j = 0$ en cada paso :: $β_j ≠ 0$ :: $F = \frac{SC_r(M_0) - SC_r(M_1)}{SC_r(M_1) / (n - p_1)}$, con distribución nominal $F_{1, n-p_1}$, alterada por la selección
autol :: Entre los modelos lineales formados con subconjuntos de las explicativas, se elige el de menor $AICc = n \ln \frac{SC_r}{n} + 2 k + \frac{2 k (k + 1)}{n - k - 1}$
curv :: $Y = f(x; β_0, β_1, …) + ε$, con f lineal, logarítmica, cuadrática, potencial, exponencial o en S :: Los coeficientes de x son nulos :: Alguno no lo es :: $F = \frac{SC_e / q}{SC_r / (n - q - 1)} ∼ F_{q, n-q-1}$ en la escala en que el modelo es lineal
plsr :: Componentes $\b{t}_h = \b{X}_{h-1} \b{w}_h$, con $\b{w}_h$ que hace máxima $\Cov(\b{t}_h, \b{Y})^2$ y $||\b{w}_h|| = 1$; regresión de Y sobre $\b{t}_1, …, \b{t}_A$
log :: $Y_i ∼ B(1, π_i)$ independientes, $\ln \frac{π_i}{1 - π_i} = \b{x}_i' \b{β}$; $OR_j = e^{β_j}$ :: $β_j = 0$, es decir, $OR_j = 1$ :: $β_j ≠ 0$ :: Wald: $(\hat{β}_j / EE_j)^2$, asintóticamente $χ_1^2$. Razón de verosimilitudes: $2 (ℓ_1 - ℓ_0)$, asintóticamente $χ_q^2$
logs :: Modelo logístico con selección de variables :: $β_j = 0$ en cada paso :: $β_j ≠ 0$ :: Entrada por el estadístico de puntuación y salida por razón de verosimilitudes, con distribución nominal $χ^2$, alterada por la selección
mnl :: $\ln \frac{P(Y = j)}{P(Y = J)} = \b{x}' \b{β}_j$, para $j = 1, …, J - 1$ :: $β_{jl} = 0$ :: $β_{jl} ≠ 0$ :: $(\hat{β}_{jl} / EE)^2$, asintóticamente $χ_1^2$
plum :: $\ln \frac{P(Y ≤ j)}{P(Y > j)} = θ_j - \b{x}' \b{β}$, con $θ_1 < … < θ_{J-1}$ :: $β_l = 0$ :: $β_l ≠ 0$ :: $(\hat{β}_l / EE)^2$, asintóticamente $χ_1^2$. Líneas paralelas: contraste de la igualdad de $\b{β}$ en todos los cortes
probit :: $P(Y = 1 | x) = Φ(β_0 + β_1 x)$; $DE_{50} = -β_0 / β_1$ :: El modelo se ajusta a los datos :: El modelo no se ajusta :: $X^2 = \sum_i \frac{(r_i - n_i \hat{π}_i)^2}{n_i \hat{π}_i (1 - \hat{π}_i)}$, asintóticamente $χ_{k-2}^2$ con k dosis
nolin :: $Y_i = f(\b{x}_i; \b{θ}) + ε_i$; $\hat{\b{θ}}$ hace mínima $\sum [y_i - f(\b{x}_i; \b{θ})]^2$. Intervalos asintóticos $\hat{θ}_j ± t_{n-p; 1-α/2} \, s \sqrt{[(\b{J}' \b{J})^{-1}]_{jj}}$
pond :: $\b{Y} = \b{X β} + \b{ε}$, con $\Var(ε_i) = σ^2 z_i^p$; $\hat{\b{β}} = (\b{X}' \b{W X})^{-1} \b{X}' \b{W Y}$, con $w_i = z_i^{-p}$ :: $β_j = 0$ :: $β_j ≠ 0$ :: $T = \hat{β}_j / EE_j$, aproximadamente $t_{n-k}$
mc2 :: $Y = \b{X β} + ε$, con $\Cov(X, ε) ≠ 0$ y $\Cov(Z, ε) = 0$; $\hat{\b{β}} = (\b{X}' \b{P}_Z \b{X})^{-1} \b{X}' \b{P}_Z \b{Y}$ :: $β_j = 0$ :: $β_j ≠ 0$ :: $\hat{β}_j / EE_j$, asintóticamente $N(0, 1)$. Wu-Hausman: exogeneidad de X
catr :: Se hacen máximos los coeficientes y las cuantificaciones: mínimo de $||φ_0(\b{y}) - \sum_j β_j φ_j(\b{x}_j)||^2$, con las variables transformadas tipificadas y $φ_j$ en la clase que admite su escala
lgen :: $n_i ∼ \text{Poisson}(m_i)$ o multinomial, $\ln \b{m} = \b{X β}$ :: El modelo es correcto :: Es necesario el modelo saturado :: $G^2 = 2 \sum n_i \ln \frac{n_i}{\hat{m}_i}$, asintóticamente ji cuadrado con (celdas − parámetros) grados de libertad
llog :: $\ln \frac{P(Y = j | \b{x})}{P(Y = J | \b{x})} = \b{x}' \b{β}_j$, con explicativas categóricas :: El modelo es correcto :: Es necesario el modelo saturado :: $G^2 = 2 \sum n \ln \frac{n}{\hat{m}}$, asintóticamente ji cuadrado
lsel :: Modelos loglineales jerárquicos, desde el saturado por eliminación :: El término eliminado es nulo :: El término no es nulo :: $G^2(M_0) - G^2(M_1)$, asintóticamente ji cuadrado con la diferencia de grados de libertad
mlp :: $f_k(\b{x}) = g(b_{k} + \sum_j v_{kj} h(a_j + \b{w}_j' \b{x}))$; los pesos hacen mínima la entropía cruzada, $-\sum_i \sum_k y_{ik} \ln \hat{y}_{ik}$, o la suma de cuadrados
rbf :: $f(\b{x}) = \sum_j v_j \frac{φ_j(\b{x})}{\sum_l φ_l(\b{x})}$, con $φ_j(\b{x}) = \exp(-\frac{||\b{x} - \b{c}_j||^2}{2 s_j^2})$
biet :: Distancia entre dos grupos: $d(A, B) = ξ_A + ξ_B - ξ_{A∪B}$, con ξ el máximo de la verosimilitud logarítmica del grupo. Número de grupos: mínimo del BIC
km2 :: Partición que hace mínima $\sum_{k=1}^{K} \sum_{i ∈ C_k} ||\b{x}_i - \bar{\b{x}}_k||^2$. Las F de la tabla son descriptivas, porque los grupos se construyen para hacerlas máximas
hc :: Aglomeración sucesiva de los dos grupos más próximos. Ward: $d(A, B) = \frac{n_A n_B}{n_A + n_B} ||\bar{\b{x}}_A - \bar{\b{x}}_B||^2$
silu :: $s(i) = \frac{b(i) - a(i)}{\max\{a(i), b(i)\}} ∈ [-1, 1]$
arbo :: Partición recursiva. CHAID: división con el menor valor p de $X^2$ (o F), corregido por Bonferroni. CRT: máxima reducción de $i(t) = 1 - \sum_c p_c^2$ :: En cada nodo, la respuesta es independiente del predictor :: No lo es :: $X^2$, asintóticamente ji cuadrado, o F si la respuesta es cuantitativa
knn :: $\hat{P}(Y = c | \b{x}) = \frac{1}{k} \sum_{i ∈ N_k(\b{x})} I(y_i = c)$; con respuesta cuantitativa, la media de $y_i$ en $N_k(\b{x})$
disc :: $\b{X} | \text{grupo } k ∼ N(\b{μ}_k, \b{Σ})$. Las funciones discriminantes son los vectores propios de $\b{W}^{-1} \b{B}$ :: $\b{μ}_1 = … = \b{μ}_g$ :: Algún par de vectores de medias difiere :: $-[n - 1 - \frac{p + g}{2}] \ln Λ$, asintóticamente $χ_{p(g-1)}^2$
fac :: $\b{X} - \b{μ} = \b{Λ f} + \b{u}$, de donde $\b{Σ} = \b{Λ Λ}' + \b{Ψ}$ :: Bartlett: la matriz de correlaciones es la identidad :: Alguna correlación no es nula :: $-(n - 1 - \frac{2 p + 5}{6}) \ln |\b{R}|$, asintóticamente $χ_{p(p-1)/2}^2$
corr3 :: Descomposición en valores singulares de la matriz de elementos $\frac{p_{ij} - r_i c_j}{\sqrt{r_i c_j}}$; inercia total $\sum σ_j^2 = X^2 / n$ :: Independencia de filas y columnas :: Dependencia :: $X^2$, asintóticamente $χ_{(f-1)(c-1)}^2$
esco :: Se hace mínima $\frac{1}{m} \sum_{j=1}^{m} ||\b{X} - \b{G}_j \b{Y}_j||^2$, con $\b{X}' \b{X} = n \b{I}$ y $\b{Y}_j$ las cuantificaciones de la variable j
alfa :: $α = \frac{k}{k - 1} (1 - \frac{\sum σ_i^2}{σ_X^2})$, cota inferior de la fiabilidad de la suma de k elementos
icc :: $Y_{ij} = μ + s_i + o_j + ε_{ij}$; $CCI = \frac{σ_s^2}{σ_s^2 + σ_o^2 + σ_ε^2}$ (acuerdo) o $\frac{σ_s^2}{σ_s^2 + σ_ε^2}$ (consistencia) :: $CCI = 0$ :: $CCI > 0$ :: $F = \frac{MC_s}{MC_ε} ∼ F_{n-1, (n-1)(k-1)}$
wk :: $κ_w = \frac{\sum w_{ij} (π_{ij} - π_{i.} π_{.j})}{1 - \sum w_{ij} π_{i.} π_{.j}}$ :: $κ_w = 0$ :: $κ_w ≠ 0$ :: $Z = \hat{κ}_w / EE_0$, asintóticamente $N(0, 1)$
flk :: $κ = \frac{\bar{P} - \bar{P}_e}{1 - \bar{P}_e}$, con $\bar{P}$ la proporción media de pares de observadores que coinciden y $\bar{P}_e = \sum_j p_j^2$ :: $κ = 0$ :: $κ ≠ 0$ :: $Z = \hat{κ} / EE_0$, asintóticamente $N(0, 1)$
ba :: $D_i = X_i - Y_i$; sesgo $\bar{d}$ y límites de acuerdo $\bar{d} ± 1,96 s_d$ :: $μ_D = 0$ :: $μ_D ≠ 0$ :: $T = \frac{\bar{d}}{s_d / \sqrt{n}} ∼ t_{n-1}$
prox :: Configuración $\b{X}$ que hace mínima $\frac{\sum_{i<j} (\hat{d}_{ij} - d_{ij}(\b{X}))^2}{\sum_{i<j} \hat{d}_{ij}^2}$, con $\hat{d}_{ij} = φ(δ_{ij})$
alsc :: Configuración que hace mínimo el S-estrés, $\sqrt{\frac{\sum_{i<j} (\hat{d}_{ij}^2 - d_{ij}^2)^2}{\sum_{i<j} \hat{d}_{ij}^4}}$
pref :: Puntos $\b{x}_i$ (personas) e $\b{y}_j$ (objetos) que hacen mínima la discrepancia entre $||\b{x}_i - \b{y}_j||$ y $φ_i(δ_{ij})$, con penalización de las soluciones degeneradas
gof :: $(N_1, …, N_k) ∼ M(n; π_1, …, π_k)$ :: $π_i = π_i^0$ para todo i :: $π_i ≠ π_i^0$ para algún i :: $X^2 = \sum \frac{(N_i - n π_i^0)^2}{n π_i^0}$, asintóticamente $χ_{k-1}^2$
bin :: $X ∼ B(n, π)$ :: $π = π_0$ :: $π ≠ π_0$ :: $X ∼ B(n, π_0)$; el valor p es la probabilidad de los resultados tan extremos o más que el observado
runs :: Sucesión de $n_1$ y $n_2$ elementos de dos tipos :: Todas las ordenaciones son equiprobables :: El orden no es aleatorio :: $Z = \frac{R - E(R)}{\sqrt{\Var(R)}}$, asintóticamente $N(0, 1)$, con $E(R) = 1 + \frac{2 n_1 n_2}{n}$
ks :: $X_1, …, X_n$ independientes con función de distribución F continua :: $F = F_0$ :: $F ≠ F_0$ :: $D = \sup_x |F_n(x) - F_0(x)|$; con parámetros estimados, corrección de Lilliefors
mw :: Muestras independientes de distribuciones F y G :: $F = G$ :: $P(X > Y) ≠ P(X < Y)$ :: $U = \sum_{i,j} [I(X_i > Y_j) + \frac{1}{2} I(X_i = Y_j)]$; $Z = \frac{U - n_1 n_2 / 2}{\sqrt{n_1 n_2 (n_1 + n_2 + 1) / 12}}$, asintóticamente $N(0, 1)$
kw :: k muestras independientes de distribuciones $F_1, …, F_k$ :: $F_1 = … = F_k$ :: Alguna distribución tiende a producir valores mayores que otra :: $H = \frac{12}{N (N + 1)} \sum \frac{R_i^2}{n_i} - 3 (N + 1)$, asintóticamente $χ_{k-1}^2$
wx :: Diferencias $D_i$ independientes, simétricas respecto a su mediana θ :: $θ = 0$ :: $θ ≠ 0$ :: $Z = \frac{W^+ - n (n + 1) / 4}{\sqrt{n (n + 1)(2 n + 1) / 24}}$, asintóticamente $N(0, 1)$. McNemar: $B ∼ B(b + c, 1/2)$
fr :: n bloques independientes con k medidas :: En cada bloque, todas las ordenaciones son equiprobables :: Alguna medida tiende a tener rangos mayores :: $Q = \frac{12}{n k (k + 1)} \sum R_j^2 - 3 n (k + 1)$, asintóticamente $χ_{k-1}^2$
jt :: k muestras independientes con un orden previo de los grupos :: $F_1 = … = F_k$ :: Las distribuciones están ordenadas de forma monótona :: $J = \sum_{i<j} U_{ij}$, tipificado, asintóticamente $N(0, 1)$
wxe :: Datos emparejados con diferencias simétricas :: $θ = 0$ :: $θ ≠ 0$ :: Distribución exacta de $W^+$ sobre las $2^n$ asignaciones de signos, equiprobables bajo $H_0$
np1 :: $X_1, …, X_n$ independientes :: Según la prueba: $π = π_0$, $F = F_0$, mediana igual a $θ_0$ u orden aleatorio :: La hipótesis no se cumple :: Binomial, ji cuadrado, Kolmogórov-Smirnov, Wilcoxon o rachas
npi :: k muestras independientes :: $F_1 = … = F_k$ :: Las distribuciones difieren :: U de Mann-Whitney con $k = 2$; H de Kruskal-Wallis, asintóticamente $χ_{k-1}^2$, con $k > 2$
npr :: n sujetos con k medidas :: Las k distribuciones marginales son iguales :: Alguna difiere :: Wilcoxon o McNemar con $k = 2$; Q de Friedman o de Cochran, asintóticamente $χ_{k-1}^2$, con $k > 2$
lt :: $\hat{q}_j = \frac{d_j}{n_j - c_j / 2}$ y $\hat{S}(t_j) = \prod_{i ≤ j} (1 - \hat{q}_i)$, con $c_j$ los censurados del intervalo j
km :: $\hat{S}(t) = \prod_{t_j ≤ t} (1 - \frac{d_j}{n_j})$ :: $S_1(t) = … = S_k(t)$ para todo t :: $S_i(t) ≠ S_j(t)$ para algún t :: Logaritmo del rango: $(\b{O} - \b{E})' \b{V}^{-1} (\b{O} - \b{E})$, asintóticamente $χ_{k-1}^2$
cox :: $h(t | \b{x}) = h_0(t) e^{\b{x}' \b{β}}$; $HR_j = e^{β_j}$ :: $β_j = 0$, es decir, $HR_j = 1$ :: $β_j ≠ 0$ :: $(\hat{β}_j / EE_j)^2$, asintóticamente $χ_1^2$, con la verosimilitud parcial
coxt :: $h(t | \b{x}(t)) = h_0(t) \exp[\b{x}(t)' \b{β}]$. Con $x(t) = x \, g(t)$ se contrasta la proporcionalidad de los riesgos :: $β_j = 0$ :: $β_j ≠ 0$ :: $(\hat{β}_j / EE_j)^2$, asintóticamente $χ_1^2$
cif :: $\hat{F}_k(t) = \sum_{t_j ≤ t} \hat{S}(t_{j-1}) \frac{d_{kj}}{n_j}$, con S la supervivencia libre de cualquier suceso :: Las incidencias acumuladas son iguales en los grupos :: Difieren en algún t :: Estadístico de Gray, asintóticamente $χ_{g-1}^2$
m1 :: $\hat{θ}_i ∼ N(θ_i, v_i)$, con $θ_i$ el logaritmo de la OR o del RR, o la diferencia de riesgos; $θ_i ∼ N(μ, τ^2)$ :: $μ = 0$ :: $μ ≠ 0$ :: $Z = \hat{μ} \sqrt{\sum w_i}$, asintóticamente $N(0, 1)$. Heterogeneidad: $Q = \sum w_i (\hat{θ}_i - \hat{θ})^2 ∼ χ_{k-1}^2$ si $τ^2 = 0$
m2 :: $\hat{θ}_i ∼ N(θ_i, v_i)$, con $θ_i$ la diferencia de medias, tipificada o no; $θ_i ∼ N(μ, τ^2)$ :: $μ = 0$ :: $μ ≠ 0$ :: $Z = \hat{μ} \sqrt{\sum w_i}$, asintóticamente $N(0, 1)$. Heterogeneidad: $Q ∼ χ_{k-1}^2$ si $τ^2 = 0$
m3 :: $\hat{θ}_i ∼ N(θ_i, v_i)$ y $θ_i ∼ N(μ, τ^2)$, con efectos y errores estándar publicados :: $μ = 0$ :: $μ ≠ 0$ :: $Z = \hat{μ} \sqrt{\sum w_i}$, asintóticamente $N(0, 1)$, con $w_i = \frac{1}{v_i + τ^2}$
roc :: $ABC = P(X_1 > X_0) + \frac{1}{2} P(X_1 = X_0)$, con $X_1$ de un enfermo y $X_0$ de un sano :: $ABC = 0,5$ :: $ABC ≠ 0,5$ :: $Z = \frac{\hat{ABC} - 0,5}{EE}$, asintóticamente $N(0, 1)$
rocc :: Dos pruebas medidas en los mismos sujetos :: $ABC_1 = ABC_2$ :: $ABC_1 ≠ ABC_2$ :: $Z = \frac{\hat{ABC}_1 - \hat{ABC}_2}{\sqrt{v_1 + v_2 - 2 v_{12}}}$ (DeLong), asintóticamente $N(0, 1)$
dx :: $Se = P(T = 1 | D = 1)$, $Es = P(T = 0 | D = 0)$, $VPP = \frac{Se \, π}{Se \, π + (1 - Es)(1 - π)}$
razon :: $r_i = x_i / y_i$; media, mediana y razón ponderada $\frac{\sum x_i}{\sum y_i}$
turf :: Subconjunto A de k opciones que hace máximo el alcance $\frac{1}{n} \sum_i I(\text{la persona i elige alguna opción de A})$
by1 :: $X_i ∼ N(μ, σ^2)$ :: $δ = \frac{μ - μ_0}{σ} = 0$ :: $δ ∼ \text{Cauchy}(0, r)$ :: $BF_{10} = \frac{\int f(\b{x} | δ) π(δ) \, dδ}{f(\b{x} | δ = 0)}$
by2 :: $X | p ∼ B(n, p)$, $p ∼ Be(a, b)$; $p | x ∼ Be(a + x, b + n - x)$ :: $p = p_0$ :: $p ∼ Be(a, b)$ :: $BF_{10} = \frac{B(a + x, b + n - x)}{B(a, b) p_0^x (1 - p_0)^{n - x}}$, donde B(a, b) es la función beta
by3 :: $X_i | λ ∼ \text{Poisson}(λ)$, $λ ∼ \text{Gamma}(a, b)$; $λ | \b{x} ∼ \text{Gamma}(a + \sum x_i, b + n)$
by4 :: $D_i = X_i - Y_i ∼ N(μ_D, σ_D^2)$ :: $δ = μ_D / σ_D = 0$ :: $δ ∼ \text{Cauchy}(0, r)$ :: $BF_{10}$, cociente de verosimilitudes marginales
by5 :: Dos muestras independientes, normales :: $δ = \frac{μ_1 - μ_2}{σ} = 0$ :: $δ ∼ \text{Cauchy}(0, r)$ :: $BF_{10}$, cociente de verosimilitudes marginales, función de t, $n_1$ y $n_2$
by6 :: $(X, Y)$ normal bivariante :: $ρ = 0$ :: ρ con distribución beta extendida a $(-1, 1)$ :: $BF_{10} = \int_{-1}^{1} \frac{f(r | ρ)}{f(r | ρ = 0)} π(ρ) \, dρ$
by7 :: $\b{Y} = \b{X β} + \b{ε}$, con distribución a priori de Jeffreys-Zellner-Siow :: $\b{β} = 0$ :: $\b{β} ≠ 0$ :: $BF_{10} = \int_0^∞ \frac{(1 + g)^{(n-p-1)/2}}{[1 + g (1 - R^2)]^{(n-1)/2}} π(g) \, dg$
by8 :: $Y_{ij} = μ + α_i + ε_{ij}$ :: $α_1 = … = α_k = 0$ :: Efectos con distribución a priori de Cauchy multivariante :: $BF_{10}$, función de F, k y n
by9 :: Tabla de contingencia con distribución a priori de Dirichlet :: Independencia :: Dependencia :: $BF_{10}$ de Gunel y Dickey, según el muestreo
stm :: $φ(B) Φ(B^s) ∇^d ∇_s^D Y_t = c + θ(B) Θ(B^s) Z_t$, o modelo de suavizado exponencial :: Los residuos son ruido blanco :: Hay autocorrelación residual :: $Q = n (n + 2) \sum_{h=1}^{m} \frac{r_h^2}{n - h}$, aproximadamente $χ_{m-k}^2$ con k parámetros
sta :: $\hat{Y}_{n+h} = E(Y_{n+h} | Y_1, …, Y_n)$ con los parámetros ya estimados; $\Var(e_h) = σ^2 \sum_{j=0}^{h-1} ψ_j^2$
mct :: $Y_t = c + \sum_{l=1}^{L} a_l Y_{t-l} + \sum_{l=1}^{L} b_l X_{t-l} + ε_t$ :: $b_1 = … = b_L = 0$ :: $b_l ≠ 0$ para algún l :: $F = \frac{[SC_r(M_0) - SC_r(M_1)] / L}{SC_r(M_1) / (n - p)}$, aproximadamente $F_{L, n-p}$
mca :: Predicción recursiva con el sistema de ecuaciones autorregresivas ya estimado; intervalos por simulación
dese :: Aditivo: $Y_t = T_t + E_t + I_t$. Multiplicativo: $Y_t = T_t E_t I_t$
espe :: $I(f_j) = \frac{2}{n} [(\sum_t y_t \text{cos } 2 π f_j t)^2 + (\sum_t y_t \text{sen } 2 π f_j t)^2]$, con $f_j = j / n$
acf :: $r_h = \frac{\sum_{t=1}^{n-h} (y_t - \bar{y})(y_{t+h} - \bar{y})}{\sum_{t=1}^{n} (y_t - \bar{y})^2}$ :: $ρ(1) = … = ρ(m) = 0$ :: $ρ(h) ≠ 0$ para algún $h ≤ m$ :: $Q = n (n + 2) \sum_{h=1}^{m} \frac{r_h^2}{n - h}$, aproximadamente $χ_m^2$
ccf :: $r_{xy}(k) = \frac{\sum_t (x_t - \bar{x})(y_{t+k} - \bar{y})}{n s_x s_y}$, con divisor n en las desviaciones :: $ρ_{xy}(k) = 0$ :: $ρ_{xy}(k) ≠ 0$ :: $r_{xy}(k) \sqrt{n - |k|}$, asintóticamente $N(0, 1)$ si las series son independientes y una de ellas es ruido blanco
mva :: Matriz de datos con indicador de respuesta $\b{R}$ :: Little: la pérdida es completamente al azar (MCAR) :: La pérdida no es MCAR :: $d^2 = \sum_j n_j (\bar{\b{y}}_j - \hat{\b{μ}}_j)' \hat{\b{Σ}}_j^{-1} (\bar{\b{y}}_j - \hat{\b{μ}}_j)$, asintóticamente $χ^2$ con $\sum p_j - p$ grados de libertad
mia :: Patrones de $\b{R}$, matriz indicadora de los valores observados, y su frecuencia
mii :: Extracciones $\b{Y}_{per}^{(m)}$, $m = 1, …, M$, de la distribución predictiva $f(\b{Y}_{per} | \b{Y}_{obs})$ por ecuaciones encadenadas
mir :: $\bar{θ} = \frac{1}{M} \sum \hat{θ}_m$ y $T = \bar{U} + (1 + \frac{1}{M}) B$ :: $θ = 0$ :: $θ ≠ 0$ :: $\bar{θ} / \sqrt{T}$, aproximadamente $t_ν$ (Barnard y Rubin)
cc :: Línea central $μ_W$ y límites $μ_W ± 3 σ_W$; $C_{pk} = \frac{\min(LSE - μ, μ - LIE)}{3 σ}$ :: El proceso está bajo control :: Hay causas especiales :: Señal si $W_t$ queda fuera de los límites; con normalidad, probabilidad 0,0027 en cada punto
pare :: Frecuencias ordenadas $n_{(1)} ≥ … ≥ n_{(k)}$ y porcentaje acumulado $\frac{100}{n} \sum_{l ≤ j} n_{(l)}$
csm :: Diseño muestral con probabilidades de inclusión $π_i$ y pesos $w_i = 1 / π_i$. Proporcional al tamaño: $π_i = n z_i / \sum z$
csp :: Estratos h, unidades primarias i y pesos $w_{hik}$, con $\Var$ estimada por linealización y grados de libertad iguales a unidades primarias menos estratos
csf :: $\hat{p}_c = \frac{\sum w_k I(y_k = c)}{\sum w_k}$; intervalo en la escala logit con $t_{gl}$
csd :: $\bar{y}_w = \frac{\sum w_k y_k}{\sum w_k}$; $v(\bar{y}_w) = \sum_h \frac{n_h (1 - f_h)}{n_h - 1} \sum_i (u_{hi} - \bar{u}_h)^2$ :: $\bar{Y} = μ_0$ :: $\bar{Y} ≠ μ_0$ :: $T = \frac{\bar{y}_w - μ_0}{EE}$, aproximadamente $t_{gl}$
cst :: Tabla de proporciones de la población estimada con pesos :: $π_{ij} = π_{i.} π_{.j}$ :: Alguna igualdad no se cumple :: Rao-Scott de segundo orden: $F = \frac{X^2}{\sum \hat{δ}_i}$, aproximadamente $F_{ν, ν·gl}$
csr :: $\hat{R} = \frac{\sum w_k y_k}{\sum w_k x_k}$; variable linealizada $u_k = \frac{y_k - \hat{R} x_k}{\hat{t}_x}$ :: $R = R_0$ :: $R ≠ R_0$ :: $T = \frac{\hat{R} - R_0}{EE}$, aproximadamente $t_{gl}$
csg :: $\hat{\b{β}} = (\b{X}' \b{W X})^{-1} \b{X}' \b{W y}$, con covarianza $\b{H}^{-1} \b{G} \b{H}^{-1}$ :: $\b{L β} = 0$, con q filas :: $\b{L β} ≠ 0$ :: Wald ajustado: $F = \frac{gl - q + 1}{gl \, q} W$, aproximadamente $F_{q, gl-q+1}$
csl :: Modelo logístico con verosimilitud ponderada; covarianza $\b{H}^{-1} \b{G} \b{H}^{-1}$ :: $β_j = 0$ :: $β_j ≠ 0$ :: $T = \hat{β}_j / EE_j$, aproximadamente $t_{gl}$
cso :: $\ln \frac{P(Y ≤ j)}{P(Y > j)} = θ_j - \b{x}' \b{β}$, con verosimilitud ponderada :: $β_l = 0$ :: $β_l ≠ 0$ :: $T = \hat{β}_l / EE_l$, aproximadamente $t_{gl}$
csx :: $h(t | \b{x}) = h_0(t) e^{\b{x}' \b{β}}$, con verosimilitud parcial ponderada :: $β_j = 0$ :: $β_j ≠ 0$ :: $T = \hat{β}_j / EE_j$, aproximadamente $t_{gl}$
simu :: $Y = g(X_1, …, X_m)$; $\hat{E}(Y) = \frac{1}{B} \sum_b y_b$, con error estándar $s_Y / \sqrt{B}$
ajd :: $\hat{θ}$ de máxima verosimilitud en cada familia; se elige la de menor $AIC = 2 k - 2 ℓ(\hat{θ})$
mor :: $I = \frac{n}{S_0} \frac{\sum_{i,j} w_{ij} z_i z_j}{\sum_i z_i^2}$, con $z_i = x_i - \bar{x}$ :: Los valores se asignan al azar a las zonas :: Hay autocorrelación espacial :: $Z = \frac{I + 1/(n - 1)}{\sqrt{\Var(I)}}$, asintóticamente $N(0, 1)$, o distribución por permutaciones
espr :: Retardo: $\b{y} = ρ \b{W y} + \b{X β} + \b{ε}$. Error: $\b{y} = \b{X β} + \b{u}$, $\b{u} = λ \b{W u} + \b{ε}$ :: $ρ = 0$ (o $λ = 0$) :: $ρ ≠ 0$ (o $λ ≠ 0$) :: Razón de verosimilitudes, $2 (ℓ_1 - ℓ_0)$, asintóticamente $χ_1^2$; multiplicadores de Lagrange, asintóticamente $χ_1^2$
rfm :: Puntuaciones por cuantiles de recencia, frecuencia y cantidad; combinada, $100 R + 10 F + M$
perf :: Partición recursiva por CHAID de la proporción de respuesta :: En cada nodo, la respuesta es independiente de la característica :: No lo es :: $X^2$, asintóticamente ji cuadrado, con corrección de Bonferroni
cpos :: $\hat{p}_z = r_z / n_z$ en cada zona, con intervalo de Wilson :: $p_1 = … = p_k$ :: $p_i ≠ p_j$ para algún par :: $X^2$, asintóticamente $χ_{k-1}^2$
prop :: $\ln \frac{e(\b{x})}{1 - e(\b{x})} = \b{x}' \b{β}$, con $e(\b{x})$ la probabilidad de respuesta; ganancia $G(u)$ y mejora $G(u) / u$
camp :: Proporciones de respuesta $p_j$ en cada campaña y $p_0$ en el control :: $p_j = p_0$ :: $p_j ≠ p_0$ :: $Z = \frac{\hat{p}_j - \hat{p}_0}{\sqrt{\bar{p} (1 - \bar{p})(1/n_j + 1/n_0)}}$, asintóticamente $N(0, 1)$, con corrección de Bonferroni
rmf :: Con $n_j$ menciones de la respuesta j y m personas que contestan: % de respuestas, $100 n_j / \sum_l n_l$; % de casos, $100 n_j / m$
rmc :: Tabla de respuestas por grupos :: La proporción que elige la respuesta j es igual en todos los grupos :: Difiere en algún grupo :: Para cada respuesta, $X^2$ de la tabla 2 × k, asintóticamente $χ_{k-1}^2$
gerr :: Media de cada grupo con $\bar{x} ± t_{n-1; 1-α/2} \, s / \sqrt{n}$
ghist :: $\hat{f}(x) = \frac{n_j}{n h}$ para x en el intervalo j, de amplitud h
gbox :: Atípicos: observaciones fuera de $[Q_1 - 1,5 \, RIC, Q_3 + 1,5 \, RIC]$; extremos, fuera de $[Q_1 - 3 \, RIC, Q_3 + 3 \, RIC]$
gsc :: Nube de puntos $(x_i, y_i)$ y recta de mínimos cuadrados, $\hat{y} = b_0 + b_1 x$, con $b_1 = r \frac{s_y}{s_x}$
s1 :: Resumen $(n, \bar{x}, s)$ de una muestra de una población normal :: $μ = μ_0$ :: $μ ≠ μ_0$ :: $T = \frac{\bar{x} - μ_0}{s / \sqrt{n}} ∼ t_{n-1}$; con σ conocida, $Z ∼ N(0, 1)$
s2 :: Resúmenes $(n_j, \bar{x}_j, s_j)$ de dos muestras independientes :: $μ_1 = μ_2$ :: $μ_1 ≠ μ_2$ :: T de Student o de Welch. Igualdad de varianzas: $F = s_1^2 / s_2^2 ∼ F_{n_1-1, n_2-1}$
s3 :: $X ∼ B(n, π)$ :: $π = π_0$ :: $π ≠ π_0$ :: $Z = \frac{\hat{p} - π_0}{\sqrt{π_0 (1 - π_0) / n}}$, asintóticamente $N(0, 1)$
s4 :: Dos binomiales independientes :: $π_1 = π_2$ :: $π_1 ≠ π_2$ :: $Z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\bar{p} (1 - \bar{p})(1/n_1 + 1/n_2)}}$, asintóticamente $N(0, 1)$
s5 :: Dos muestras independientes de normales bivariantes :: $ρ_1 = ρ_2$ :: $ρ_1 ≠ ρ_2$ :: $Z = \frac{\text{artanh } r_1 - \text{artanh } r_2}{\sqrt{\frac{1}{n_1 - 3} + \frac{1}{n_2 - 3}}}$, asintóticamente $N(0, 1)$
n1 :: $n ≥ (\frac{z_{1-α/2} \, σ}{e})^2$
n2 :: $n ≥ \frac{z_{1-α/2}^2 \, p (1 - p)}{e^2}$; con población finita, $n_f = \frac{n}{1 + (n - 1) / N}$
n3 :: $n = \frac{2 σ^2 (z_{1-α/2} + z_{1-β})^2}{Δ^2}$ por grupo
n4 :: $n = \frac{(z_{1-α/2} \sqrt{2 \bar{p} (1 - \bar{p})} + z_{1-β} \sqrt{p_1 (1 - p_1) + p_2 (1 - p_2)})^2}{(p_1 - p_2)^2}$ por grupo
e1 :: $RR = \frac{a / n_1}{c / n_0}$, $DR = \frac{a}{n_1} - \frac{c}{n_0}$, $NNT = 1 / |DR|$ :: $RR = 1$ :: $RR ≠ 1$ :: $X^2$ de Pearson, asintóticamente $χ_1^2$. Intervalo: $\exp(\ln \hat{RR} ± z_{1-α/2} EE)$
e2 :: $OR = \frac{a d}{b c}$ :: $OR = 1$ :: $OR ≠ 1$ :: $X^2$ de Pearson, asintóticamente $χ_1^2$. Intervalo: $\exp(\ln \hat{OR} ± z_{1-α/2} \sqrt{\frac{1}{a} + \frac{1}{b} + \frac{1}{c} + \frac{1}{d}})$
e3 :: $a ∼ \text{Poisson}(λ_1 T_1)$ y $c ∼ \text{Poisson}(λ_0 T_0)$ independientes; $RT = λ_1 / λ_0$ :: $λ_1 = λ_0$ :: $λ_1 ≠ λ_0$ :: Condicionado a $a + c$, a sigue una distribución $B(a + c, \frac{T_1}{T_1 + T_0})$
std :: Directa: $\frac{\sum w_i λ_i}{\sum w_i}$. Indirecta: $RME = \frac{O}{\sum N_i λ_i^{ref}}$ :: $RME = 1$ :: $RME ≠ 1$ :: $O ∼ \text{Poisson}(E)$, con E los casos esperados
bt :: Réplicas $\hat{θ}_b^* = T(\b{x}_b^*)$, con $\b{x}_b^*$ una muestra con reposición de tamaño n; $EE = \sqrt{\frac{1}{B - 1} \sum (\hat{θ}_b^* - \bar{θ}^*)^2}$
w1 :: T no central con $δ = \sqrt{n} \, \frac{Δ}{σ}$ :: $Δ = 0$ :: $Δ ≠ 0$ :: Potencia: $P(|T_{n-1, δ}| > t_{n-1; 1-α/2})$
w2 :: T no central con $δ = \frac{Δ}{σ} \sqrt{\frac{n_1 n_2}{n_1 + n_2}}$ :: $Δ = 0$ :: $Δ ≠ 0$ :: Potencia: $P(|T_{ν, δ}| > t_{ν; 1-α/2})$, con $ν = n_1 + n_2 - 2$
w3 :: F no central con $λ = n \sum_i (μ_i - \bar{μ})^2 / σ^2$ y $f = \sqrt{λ / N}$ :: $μ_1 = … = μ_k$ :: $μ_i ≠ μ_j$ para algún par :: Potencia: $P(F_{k-1, N-k, λ} > F_{k-1, N-k; 1-α})$
w4 :: Aproximación normal para dos proporciones independientes :: $p_1 = p_2$ :: $p_1 ≠ p_2$ :: Potencia: $Φ(\frac{|p_1 - p_2| \sqrt{n} - z_{1-α/2} \sqrt{2 \bar{p} (1 - \bar{p})}}{\sqrt{p_1 (1 - p_1) + p_2 (1 - p_2)}})$
w5 :: $\text{artanh } r$ aproximadamente $N(\text{artanh } ρ, \frac{1}{n - 3})$ :: $ρ = 0$ :: $ρ ≠ 0$ :: Potencia: $Φ(|\text{artanh } ρ| \sqrt{n - 3} - z_{1-α/2})$, aproximadamente
`;
// Bloque de ayuda con la formulación de una técnica
const FORMAL=Object.fromEntries(FORMAL_TXT.trim().split('\n').map(l=>{const[id,...c]=l.split(' :: ');return[id,[c.length>1?'Modelo':'Definición','Hipótesis nula, $H_0$','Hipótesis alternativa, $H_1$','Estadístico y distribución bajo $H_0$'].map((n,i)=>c[i]?[id[0]==='w'&&i===3&&/^w[1-5]$/.test(id)?'Potencia':n,vars(/^w[1-5]$/.test(id)&&i===3?c[i].replace('Potencia: ',''):c[i])]:0).filter(Boolean)];}));
if(typeof module!=='undefined')module.exports=Object.assign(global,{FORMAL});
