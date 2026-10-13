# Homework 3.4 — Limits at infinity and asymptotes

Reviewed handwritten work, pages 1–2. Original textbook prompts are missing; expressions, computations and graph answers present on the sheet are retained. Related: [[HW3.5|Complete curve sketches]].

## 3. Radical of a rational function

**Student work:**

$$
\lim_{x\to\infty}\sqrt{\frac{9x^3+8x-4}{3-5x+x^3}}
=\lim_{x\to\infty}\sqrt{\frac{9+8/x^2-4/x^3}{3/x^3-5/x^2+1}}=\boxed3.
$$

The first numerator exponent is small in the scan; the following division by $x^3$ makes the intended $9x^3$ explicit.

## 12. Rational limit

**Student work:**

$$
\lim_{x\to-\infty}\frac{4x^3+6x^2-2}{2x^3-4x+5}
=\lim_{x\to-\infty}\frac{4+6/x-2/x^3}{2-4/x^2+5/x^3}=\boxed2.
$$

## 16. Radical denominator

**Student work:**

$$
\lim_{x\to\infty}\frac{x^2}{\sqrt{x^4+1}}
=\lim_{x\to\infty}\frac1{\sqrt{1+1/x^4}}=\boxed1.
$$

## 18. Sign of a square-root factor

**Student work:**

$$
\lim_{x\to-\infty}\frac{\sqrt{1+4x^6}}{2-x^3}=\boxed2.
$$

The sheet's intermediate factorization omits the sign from $\sqrt{x^6}$.

> [!correction]
> For $x<0$, $\sqrt{x^6}=|x^3|=-x^3$. A valid rewritten expression is
> 

$$
\frac{-\sqrt{4+1/x^6}}{2/x^3-1}\longrightarrow2.
$$

> The source's final result is correct.

## 22. Rationalize a difference of large terms

**Student work:**

$$
\lim_{x\to-\infty}\left(\sqrt{4x^2+3x}+2x\right)
=\lim_{x\to-\infty}\frac{3x}{\sqrt{4x^2+3x}-2x}=\boxed{-\frac34}.
$$

> [!correction]
> The source's divided denominator loses the sign from $\sqrt{x^2}=|x|=-x$ for negative $x$. The correct divided expression is $3/(-\sqrt{4+3/x}-2)$, which approaches $-3/4$ as the source concludes.

## 24. Oscillation

**Original answer:** $\lim_{x\to\infty}\cos x$ does not exist because of continuing oscillation.

## 30. Polynomial growth

**Student work:**

$$
\lim_{x\to\infty}(x^2-x^4)=\lim_{x\to\infty}x^4(1/x^2-1)=\boxed{-\infty}.
$$

## 40. $y=(x-9)/\sqrt{4x^2+3x+2}$

**Student work:** A vertical asymptote would require $4x^2+3x+2=0$. Its discriminant is $9-32<0$, so there are no real zeros and no vertical asymptotes.

At positive infinity,

$$
\frac{x-9}{\sqrt{4x^2+3x+2}}=\frac{1-9/x}{\sqrt{4+3/x+2/x^2}}\longrightarrow\frac12.
$$

At negative infinity, the sign from $|x|$ gives

$$
\frac{1-9/x}{-\sqrt{4+3/x+2/x^2}}\longrightarrow-\frac12.
$$

The horizontal asymptotes are $\boxed{y=1/2\text{ and }y=-1/2}$.

## 46. Construct a rational function

**Original answer:** The sheet specifies vertical asymptotes at $x=1,3$, uses denominator $(x-1)(x-3)$, says the numerator “must be $x^2$” for the requested horizontal behavior, and boxes

$$
\boxed{y=\frac{x^2}{(x-1)(x-3)}}.
$$

The full original conditions are absent. This function does have vertical asymptotes $x=1,3$ and horizontal asymptote $y=1$; the numerator is one possible choice rather than the only possible polynomial numerator for that horizontal asymptote.

## 48. $y=(1+2x^2)/(1+x^2)$

**Student work:** Both limits at $\pm\infty$ equal $2$, by dividing numerator and denominator by $x^2$.

$$
y'=\frac{2x}{(1+x^2)^2}.
$$

Decreasing on $(-\infty,0)$; increasing on $(0,\infty)$.

$$
y''=\frac{2-6x^2}{(1+x^2)^3}.
$$

The second derivative vanishes at $x=\pm1/\sqrt3$. Concave up on $(-1/\sqrt3,1/\sqrt3)$; concave down on $(-\infty,-1/\sqrt3)\cup(1/\sqrt3,\infty)$.

![[../assets/diagrams/ab_home_1-hw3-4-48-rational.svg|Rational function with horizontal asymptote]]

Exact plot of the written function, including its minimum $(0,1)$ and horizontal asymptote $y=2$.

## 50. $y=x/\sqrt{x^2+1}$

**Student work:** Limits are $1$ at positive infinity and $-1$ at negative infinity. The derivative is

$$
y'=\frac1{(x^2+1)^{3/2}}>0,
$$

so the function increases on all of $\mathbb R$. The source gives

$$
y''=-\frac{3x}{(x^2+1)^{5/2}},
$$

so the function is concave up on $(-\infty,0)$ and concave down on $(0,\infty)$.

![[../assets/diagrams/ab_home_1-hw3-4-50-radical.svg|Radical function with horizontal asymptotes]]

Exact plot of $x/\sqrt{x^2+1}$ with horizontal asymptotes $y=\pm1$.

## 56. $y=x^2(x^2-1)(x+2)$

**Student work:** Leading degree is $5$ with positive coefficient, so $y\to\infty$ as $x\to\infty$ and $y\to-\infty$ as $x\to-\infty$. The $x$-intercepts are $0,\pm1,-2$; the $y$-intercept is $0$.

![[../assets/diagrams/ab_home_1-hw3-4-56-polynomial.svg|Polynomial plot with correct root multiplicities]]

Exact plot of the written polynomial; the correction below explains its difference from the original sketch.

> [!correction] Root multiplicities in the sketch
> The original sketch crosses at $0$ and appears to touch at $1$. For the written polynomial, the double root at $0$ touches the axis, while the simple root at $1$ crosses. The regenerated plot follows the polynomial; the original sketch remains in the linked PDF.

## 58. Original graph answer

![[../assets/diagrams/ab_home_1-hw3-4-58-schematic.svg|Qualitative curve and marked inflection]]

Qualitative redraw of the source curve, retaining its origin crossing, local turns, end directions, and marked right-branch inflection. Curve control points and vertical heights are schematic, not measured data or an inferred function.

The drawing labels an inflection location on the right branch. No formula or full prompt is provided.

## 60. Original graph answer

![[../assets/diagrams/ab_home_1-hw3-4-60-schematic.svg|Qualitative curve with corner at the origin]]

Qualitative redraw preserving the sharp origin corner, descending left branch, and right-hand rise and fall. No equation or numerical vertical scale is asserted.

No formula or full prompt is provided.

## Original pages

[[../assets/HW3.4.pdf|Original handwritten pages (PDF)]]
