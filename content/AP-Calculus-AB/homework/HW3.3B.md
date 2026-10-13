# Homework 3.3B — Curve analysis and concavity arguments

Reviewed handwritten work, pages 1–2. The full textbook prompts are missing. Original sketches, numbered answers and calculations are retained. Related: [[HW3.3A|Derivative tests]], [[HW3.4|Limits and asymptotes]].

## 24. Sign-chart and curve sketch

**Student work:** The chart uses divisions at $x=1,3$, with $f'$ positive on all three portions and $f''$ signs $+,-,+$.

| Interval | $f'$ | $f''$ |
| --- | --- | --- |
| $(-\infty,1)$ | $+$ | $+$ |
| $(1,3)$ | $+$ | $-$ |
| $(3,\infty)$ | $+$ | $+$ |

![[../assets/diagrams/ab-home-7-hw33b-sign-chart-curve.svg|Qualitative increasing curve with a break at x equals 1]]

Schematic redrawing of the original sketch, preserving its increasing branches, break at $x=1$, and concavity change near $x=3$. No analytic formula or measured heights are assigned.

The source function and instructions are missing; the sketch includes a vertical break near $x=1$ and a flattening near $x=3$.

## 30. Matching answers

**Original answers:** **(a)** B, **(b)** E, **(c)** A. The answer choices and questions are absent, so these letters cannot be interpreted or verified here.

## 34. $f(x)=-2x^3+3x^2+36x$

**(a) Student work:**

$$f'(x)=-6x^2+6x+36=-6(x-3)(x+2).$$

Critical numbers: $-2,3$. Increasing on $(-2,3)$; decreasing on $(-\infty,-2)\cup(3,\infty)$.

**(b)** With $f(-2)=-44$, $f(3)=81$:

$$\boxed{\text{local minimum }(-2,-44),\quad\text{local maximum }(3,81)}.$$

**(c)** $f''(x)=-12x+6$ changes from positive to negative at $x=1/2$. Since $f(1/2)=37/2$:

$$\boxed{\text{inflection point }(1/2,37/2)}.$$

Concave up on $(-\infty,1/2)$; concave down on $(1/2,\infty)$.

**(d) Reconstructed graph:**

![[../assets/diagrams/ab-home-7-hw33b-34-curve.svg|Generated polynomial graph with critical and inflection points]]

Generated from the stated polynomial. Markers identify the calculated extrema and inflection points; the original sketch remains in the linked PDF.

| Interval | $f'$ | $f''$ |
| --- | --- | --- |
| $(-\infty,-2)$ | $-$ | $+$ |
| $(-2,1/2)$ | $+$ | $+$ |
| $(1/2,3)$ | $+$ | $-$ |
| $(3,\infty)$ | $-$ | $-$ |

## 38. $f(x)=-3x^5+5x^3$

**(a) Student work:**

$$f'(x)=-15x^4+15x^2=-15x^2(x^2-1).$$

Critical numbers: $-1,0,1$. The source lists increasing intervals $(-1,0)\cup(0,1)$ and decreasing intervals $(-\infty,-1)\cup(1,\infty)$. The function also increases across $0$ on the full interval $(-1,1)$, despite $f'(0)=0$.

**(b)** The derivative sign pattern across $-1,0,1$ is $-,+,+,-$. With $f(-1)=-2$, $f(1)=2$:

$$\boxed{\text{local minimum }(-1,-2),\quad\text{local maximum }(1,2)}.$$

There is no extremum at $0$.

**(c)**

$$f''(x)=-60x^3+30x=-30x(2x^2-1).$$

It vanishes at $-\sqrt2/2,0,\sqrt2/2$, changing signs $+,-,+,-$ across them. Concave up on $(-\infty,-\sqrt2/2)\cup(0,\sqrt2/2)$; concave down on $(-\sqrt2/2,0)\cup(\sqrt2/2,\infty)$.

The inflection points are

$$\boxed{\left(-\frac{\sqrt2}{2},-\frac{7\sqrt2}{8}\right),\ (0,0),\ \left(\frac{\sqrt2}{2},\frac{7\sqrt2}{8}\right)}.$$

**(d) Reconstructed graph:**

![[../assets/diagrams/ab-home-7-hw33b-38-curve.svg|Generated polynomial graph with critical and inflection points]]

Generated from the stated polynomial. Markers identify the calculated extrema and inflection points; the original sketch remains in the linked PDF.

| Interval | $f'$ | $f''$ |
| --- | --- | --- |
| $(-\infty,-1)$ | $-$ | $+$ |
| $(-1,-\sqrt2/2)$ | $+$ | $+$ |
| $(-\sqrt2/2,0)$ | $+$ | $-$ |
| $(0,\sqrt2/2)$ | $+$ | $+$ |
| $(\sqrt2/2,1)$ | $+$ | $-$ |
| $(1,\infty)$ | $-$ | $-$ |

## 64. Concavity of sums and squares

**(a) Original reasoning:** Given $f$ and $g$ concave up on $I$, the sheet writes $f''>0$, $g''>0$. For $h=f+g$, $h''=f''+g''>0$, so $h$ is concave up.

> [!note]
> Under the stated twice-differentiable setting, nonnegative second derivatives suffice. Concavity need not require a strictly positive second derivative at every point; the sum conclusion still holds.

**(b) Original reasoning:** Given $f$ concave up, set $g=f^2$. Then

$$g'=2ff',\qquad g''=2\bigl(ff''+(f')^2\bigr).$$

The source concludes that every term is positive, so $g$ must be concave up.

> [!correction]
> This needs a sign condition on $f$, which is not copied onto the answer sheet. Concavity of $f$ alone does not make $ff''$ positive. For example, $f(x)=x^2-1$ is concave up, but $(f^2)''(0)=-4$. If $f\ge0$ and $f''\ge0$, the displayed formula does establish $(f^2)''\ge0$. Consult the original question for any missing positivity hypothesis.

## 72. $f''(0)=0$ does not guarantee an inflection point

**Student work:** $f(x)=x^4$, $f'(x)=4x^3$, $f''(x)=12x^2$, so $f''(0)=0$. The sign is positive on both sides of $0$, with no concavity change.

**Original conclusion:** Inflection point does not exist at $0$.

## Original pages

[[../assets/HW3.3B.pdf|Original handwritten pages (PDF)]]
