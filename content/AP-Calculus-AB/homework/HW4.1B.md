# Homework 4.1B — Riemann sums and interpretation

James Ding's two handwritten pages. Textbook prompts are not included; graph readings are preserved as written rather than reconstructed from an absent source. [[../assets/HW4.1B.pdf|Original pages]].

## 28 — Midpoint estimate

![[../assets/diagrams/ab-home-7-hw41b-midpoint-samples.svg|Midpoint rectangles from six recorded heights]]

Rectangles use the six stated heights and unit-width intervals on the sketch’s $0$–$6$ axis. No formula is assigned to the decreasing source curve.

$$M_6=55+40+25+17+9+3=149\ \mathrm{ft}.$$

## 29 — Velocity estimate

![[../assets/diagrams/ab-home-7-hw41b-velocity-samples.svg|Left endpoint rectangles for velocity estimates]]

The sketch starts at $(0,0)$. Its zero-height first rectangle and the five written nonzero heights give six intervals of $5$ seconds. Markers are the recorded samples, not an inferred velocity formula.

$$L_6=5(40+80+97+110+115)=2210.$$

The written conversion is $2210/3600\approx0.613\ \mathrm{km}$, combining velocity in km/h with intervals in seconds.

## 30 — Cell estimate

![[../assets/diagrams/ab-home-7-hw41b-cell-samples.svg|Midpoint rectangles for recorded cell rates]]

Six width-$2$ rectangles use the written midpoint heights on $[0,12]$. Beyond this sampled region, the original qualitative sketch rises to a peak and falls to the axis near $21$; its peak value and formula are unspecified, so no numerical tail is fabricated.

$$M_6=2(40+216+480+784+1080+1320)=7840\ \text{cells/mL}.$$

The original prompt and rate units are missing, so the final unit is retained as written.

## 31 — Deaths from a rate graph

![[../assets/diagrams/ab-home-7-hw41b-death-rate-samples.svg|Death rate samples with left and right rectangles]]

Generated from the seven written rate samples. Adjacent samples are $7$ days apart; the horizontal labels are sample indices because the handwritten curve does not unambiguously align all seven values with calendar days. Each rectangle’s physical width is $7$ days, as in the sums below. No continuous rate model is assumed.

**a.**

$$L_6=7(0.0079+0.0638+0.1944+0.4435+0.5620+0.4630)=12.14\approx12\ \text{deaths},$$

$$R_6=7(0.0638+0.1944+0.4435+0.5620+0.4630+0.2897)=14.11\approx14\ \text{deaths}.$$

**b.** Original explanation: area results from multiplying the horizontal and vertical units. Here $(\text{deaths/day})(\text{day})=\text{deaths}$.

## 39 — Integral from a sum

The written expression is

$$\lim_{n\to\infty}\sum_{i=1}^n\left[\left(3+\frac{6i}{n}\right)^2+1\right]\frac6n.$$

The work identifies $a=3$, $b-a=6$, $b=9$, and $f(x)=x^2+1$, giving $\int_3^9(x^2+1)\,dx$.

For $\Delta x=2$, midpoints $4,6,8$ give $2(17+37+65)=238$.

## 40 — Region description

Original answer: area under $\sqrt x$ between $0$ and $1$. The original sum or prompt is absent.

## 41 — Difference of sums

Original explanation: the difference between the largest and smallest Riemann sums is obtained from the difference of the largest and smallest sampled values. Written calculation:

$$\Delta x=\frac1{50},\qquad \frac{36}{50}-\frac{16}{50}=\frac25=0.4.$$

The function and partition are absent, so the general claim cannot be confirmed for this problem.

## 42 — Trapezoid areas

![[../assets/diagrams/ab-home-7-hw41b-trapezoids.svg|Original qualitative trapezoids and reconstruction for k equals 5]]

Left: the original schematic rises through the point labeled $k$, with no measured vertical scale. Right: the heights $7,9,k,11$ and widths $3,3,2$ reconstructed using the calculated $k=5$. The original drawing is qualitative and does not depict that solved height to scale.

$$A=\tfrac12(7+9)(3)=24,$$

$$B=\tfrac12(9+k)(3)=\tfrac32k+\tfrac{27}2,$$

$$C=\tfrac12(k+11)(2)=k+11.$$

Setting $A+B+C=61$ gives $24+\frac32k+\frac{27}2+k+11=61$, hence $k=5$.

## 43 — Region description

Original answer: area under $x^2+3$ from $x=1$ to $x=3$. The original prompt is absent.

## 44a — Limit expression

$$\lim_{n\to\infty}\sum_{i=1}^n\left(\frac in\right)^3\frac1n.$$

The work derives this with $a=0$, $b=1$ from

$$\lim_{n\to\infty}\sum_{i=1}^n\frac{b-a}{n}f\left(a+\frac{(b-a)i}{n}\right).$$
