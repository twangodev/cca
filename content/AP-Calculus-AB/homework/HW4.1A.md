# Homework 4.1A — Area estimates

James Ding's handwritten work; textbook prompts and the original supplied graphs/tables are absent. [[../assets/HW4.1A.pdf|Original page]].

## 2 — Endpoint and midpoint estimates

**a.i. Left endpoints:** $x=0,2,4,6,8,10$.

$$L_6=2(9+8.75+8.15+7.25+6+4)=86.3.$$

**a.ii. Right endpoints:** $x=2,4,6,8,10,12$. The page writes $2(8.75+8.15+7.25+6+4)$ and boxes $70.3$.

> [!warning] Missing endpoint value
> The written five-term sum is $68.3$, not $70.3$. A sixth value of $1$ would produce $70.3$, but the original table is absent, so that value cannot be confirmed.

**a.iii. Midpoints:** $x=1,3,5,7,9,11$.

$$M_6=2(5.95+8.5+7.8+6.7+5+2.8),\qquad \text{boxed original: }79.5.$$

> [!warning] Unclear midpoint value
> The first handwritten value resembles $5.95$; that sum gives $73.5$. A first value of $8.95$ would give the boxed $79.5$. The original table is absent, so the intended first midpoint value cannot be confirmed.

**b.** Overestimate. **c.** Underestimate. **d.** Original explanation: $M_6$ gives the best estimate because it lies between the overestimate and underestimate, so would be more accurate than $L_6$ and $R_6$.

> [!note] Clarification
> Being between two estimates alone does not prove that an estimate is closest to the integral. The source graph is needed to assess the comparison.

## 4 — Sine area sketches

![[../assets/diagrams/ab_home_2-hw41a-sine-upper.svg|Sine upper rectangles using four equal subdivisions]]

Generated from $y=\sin x$ on $[0,\pi/2]$, with width $\pi/8$ and right-endpoint heights.

**a.** The written right-endpoint estimate is

$$\frac\pi8\left(\sin\frac\pi8+\frac{\sqrt2}{2}+\sin\frac{3\pi}8+1\right)\approx1.183.$$

![[../assets/diagrams/ab_home_2-hw41a-sine-lower.svg|Sine lower rectangles using four equal subdivisions]]

Generated from $y=\sin x$ on the same partition, with left-endpoint heights; the first rectangle has height zero. This depicts the lower sum in the arithmetic correction below.

**b.** The page writes a three-term sine sum with width $\pi/8$ and boxes $0.9907$. The last angle is written unclearly (it resembles $5\pi/8$); either $3\pi/8$ or $5\pi/8$ has the same sine.

> [!warning] Arithmetic correction
> The lower sum shown by the sketch is $\frac\pi8(\sin\frac\pi8+\frac{\sqrt2}{2}+\sin\frac{3\pi}8)\approx0.7908$, not $0.9907$.

## 8 — Upper and lower parabola sums

![[../assets/diagrams/ab_home_2-hw41a-parabola-3.svg|Upper and lower rectangles for three subdivisions]]

Reconstructed using the written heights $2,1.1,1,1.1,2$ and partition $-1,-1/3,1/3,1$. The smooth curve is a schematic guide through those heights; the absent textbook formula is not inferred.

Original estimates:

$$U_3=(2+1.1+2)\frac23=3.4,\qquad L_3=(1.1+1+1.1)\frac23\approx2.13.$$

![[../assets/diagrams/ab_home_2-hw41a-parabola-4.svg|Upper and lower rectangles for four subdivisions]]

Reconstructed using the written heights $2,1.25,1,1.25,2$ and partition $-1,-1/2,0,1/2,1$. The curve is a schematic guide; the textbook formula is not supplied.

$$U_4=\frac12(2+1.25+1.25+2)=3.25,\qquad L_4=\frac12(1.25+1+1+1.25)=2.25.$$

The source's $L_4$ line omits a clearly written width factor; it is supplied above to match the shown partition and boxed answer.

## 13 — Graph-based estimates

![[../assets/diagrams/ab_home_2-hw41a-endpoint-data.svg|Upper and lower endpoint rectangles from the written data]]

Generated from the transcribed endpoint values at spacing $\Delta x=1/2$. Connecting lines are a visual guide, not the unknown function. The original sketch supplies the initial zero-height endpoint.

$$L=\frac12(6.2+10.8+14.9+18.1+19.4)=34.7.$$

The source writes

$$U=\frac12(6.2+10.8+14.9+18.1+19.4+20.2)=44.8.$$

The sums use different numbers of nonzero terms because the first left endpoint is zero in the drawing. The original graph's numerical data are not supplied for an independent value check.
