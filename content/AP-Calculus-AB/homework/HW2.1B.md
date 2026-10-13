# HW 2.1B — Rates of change and interpretation

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 12. Runners

**Original answers:**

- **a.** Runner A ran at a constant pace; runner B began slowly but eventually sped up.
- **b.** Probably about $t=8\text{ s}$.
- **c.** Around $t=10\text{ s}$.

The race graph and the actual subquestions are not included.

## 24. Graph sketch

![[../assets/diagrams/ab_home_4-hw21b-24.svg|Qualitative graph with three zero crossings]]

Qualitative vector reconstruction of the student sketch, preserving the three crossings and dashed guides. The curve is a schematic, not a recovered function or measured data.

The original sketch crosses the horizontal axis at about $0$, $2$, and $4$ and has dashed guides at $-1$ and $5$. The textbook prompt is absent; the redraw preserves the visible features without inventing a formula.

## 43. Instantaneous velocity at $t=4$

**Original computation:**

$$
\begin{aligned}
v(4)&=\lim_{h\to0}\frac{80(h+4)-6(h+4)^2-224}{h}\\
&=\lim_{h\to0}\frac{-6h^2+32h}{h}=32\text{ m/s}.
\end{aligned}
$$

The position expression visible in the work is $80t-6t^2$.

## 46. Temperature rate

**Original answer:** $-50\,{}^\circ\mathrm F/\mathrm{min}$. The problem data are absent.

## 50. Concentration measured in copies/mL

**a. Original average rates:**

| Part | Calculation | Copies/mL/day |
| --- | --- | --- |
| i | $(9.4-53)/(11-4)$ | $-6.23$ |
| ii | $(9.4-18)/(11-8)$ | $-2.87$ |
| iii | $(5.2-9.4)/(15-11)$ | $-1.05$ |
| iv | $(3.6-9.4)/(22-11)$ | $-0.52$ |

**b. Original estimate:**

$$
\frac{5.2-18}{15-8}\approx-1.82\text{ copies/mL/day}.
$$

The source says this represents the rate of change in copies/mL on day $11$.

> [!tip] Clarification
> This is an average rate across days $8$–$15$, used as an estimate of the instantaneous rate near day $11$; it is not exactly the derivative at $11$. Rounded to two decimal places, the displayed quotient is $-1.83$, rather than the original $-1.82$.

## 54. Bacterial growth

**a. Original answer:** $f'(5)$ represents the rate of growth of bacteria after $5$ hours, with units bacteria/hour.

**b. Original reasoning:** with unlimited nutrients, expect exponential growth, so $f'(10)>f'(5)$. With limited nutrients, the comparison depends on the amount of nutrients. Two possible growth sketches are drawn:

![[../assets/diagrams/ab_home_4-hw21b-54.svg|Two proposed bacterial growth sketches]]

Qualitative vector reconstructions of the two student-proposed growth sketches. Only the visible shape and time labels are preserved; the curves are not fitted data or an assumed growth model.

The original growth model or graph is not included, so these interpretations are retained as the student's answers.

## 56. Quantity and price

**a. Original answer:** $f'(8)$ represents the rate of change of quantity at **8 dollars**. The handwritten unit reads “lb/dollar.”

**b. Original answer:** positive. The explanation says a negative value would mean less coffee per pound per dollar and that buying more would cost less. The exact function definition is absent.

> [!note] Missing context
> Which derivative is positive depends on whether the function maps total price to quantity, unit price to demand, or another relationship. The original prompt is needed to assess this reasoning fully.

## 58. Speed and temperature

**a. Original answer:** rate of change of speed at temperature $T$, with units $(\mathrm{cm/s})/{}^\circ\mathrm C$.

**b. Original estimates:**

$$
S'(15)\approx1\,\frac{\mathrm{cm/s}}{{}^\circ\mathrm C},\qquad S'(25)\approx-2\,\frac{\mathrm{cm/s}}{{}^\circ\mathrm C}.
$$

These describe the change in speed with temperature, rather than acceleration with respect to time. The source graph is absent.

## 60. $x^2\sin(1/x)$ at the origin

An initial “No” argument about rapid oscillation is crossed out. The final answer is “Yes,” followed by

$$
-1<\sin(1/x)<1,\qquad -x^2<x^2\sin(1/x)<x^2,
$$

and the observation that both bounding functions tend to $0$. The source concludes the function is differentiable.

> [!tip] Correction to the proof
> Use non-strict bounds, because sine can equal $\pm1$. The displayed squeeze proves continuity after defining $f(0)=0$, but differentiability requires the difference quotient:
> 

$$
f'(0)=\lim_{h\to0}\frac{h^2\sin(1/h)-0}{h}=\lim_{h\to0}h\sin(1/h)=0,
$$

> since $|h\sin(1/h)|\le|h|$. Thus the final “Yes” is correct for this extension, though the original proof needs this extra step.
