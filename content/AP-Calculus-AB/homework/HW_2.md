# Homework 2 — limits and secant slopes

Reviewed transcription of all three handwritten pages. [[../assets/HW_2.pdf|Original homework]]. The textbook questions and their source graphs are not included; the expressions and answers actually written are preserved below. Crossed-out scratch work remains visible in the original.

## Section 2.1

### 3. Secant slopes for $f(x)=1/(1-x)$

The work evaluates $(f(x)-f(2))/(x-2)$:

| $x$ | Original slope |
| --- | --- |
| 1.5 | 2 |
| 1.9 | $1.111111\ldots$ |
| 1.99 | $1.010101\ldots$ |
| 1.999 | $1.001001\ldots$ |
| 2.5 | $2/3\approx0.666667$ |
| 2.1 | $0.909091\ldots$ |
| 2.01 | $0.990099\ldots$ |
| 2.001 | $0.999001\ldots$ |

(b) Estimated tangent slope: $1$.

(c) $-1=(1)(2)+b$, so $b=-3$ and $y=x-3$.

### 5. Height $s(t)=-16t^2+40t$

$s(2)=-64+80=16$. The forward average velocities are:

| Interval | Original answer (ft/s) |
| --- | --- |
| $[2,2.5]$ | $-32$ |
| $[2,2.1]$ | $-25.6$ |
| $[2,2.05]$ | $-24.8$ |
| $[2,2.01]$ | $-24.16$ |

(b) Instantaneous velocity: $-24$ ft/s.

> [!correction] Denominator in the final line
> The last expanded fraction is written with denominator $0.05$, although its difference quotient above correctly uses $0.01$. The reported $-24.16$ uses $0.01$.

## Section 2.2

### 2. Unequal one-sided limits

As $x$ approaches 1 from the left, the graph approaches 3; from the right it approaches 7. Thus $\lim_{x\to1}f(x)$ does not exist because the one-sided limits differ.

### 6. Graph answers

| Part | Original answer |
| --- | --- |
| a, b, c | 4, 4, 4 |
| d | DNE: the point is unfilled and no solid point exists |
| e, f | 1, $-1$ |
| g | DNE: the left and right limits must agree |
| h, i | 1, 2 |
| j | DNE: no filled point at $x=2$ |
| k | 3 |
| l | DNE: approaching 5 from the left, the graph fluctuates between 2 and 4 |

### 8. Infinite limits and asymptotes

Original answers: (a) DNE: $+\infty$; (b) DNE: $-\infty$; (c) DNE: $+\infty$; (d) DNE: $-\infty$; (e) $x=-3,-1,2$.

Here “DNE: infinity” means no finite real limit; the indicated infinite behavior is still recorded.

### 11 and 16. Constructed graphs

![[../assets/diagrams/ab-home-7-hw2-limit-sketches.svg|Qualitative limit examples preserving open and filled points]]

Qualitative redrawings of the two constructed graphs. Problem 11 preserves the unequal one-sided limits at $x=-1$. Problem 16 preserves the hole at the vertical axis, its separately assigned value, and the later jump with an assigned value between its two open endpoints. Unlabeled coordinates and formulas are not inferred.

For 11 the written conclusion is: $\lim_{x\to a}p(x)$ exists when $a\ne-1$.

### 22. Limits at 4

(a) $\lim_{x\to4}\sqrt{x}/(4-x)$: the left limit is $+\infty$ and right limit is $-\infty$, so the two-sided limit is DNE.

(b) $\lim_{x\to4}\sqrt{x}/(16-8x+x^2)$: the denominator is $(x-4)^2$; both sides tend to $+\infty$. Original label: “DNE: $\infty$.”

### 38. Cotangent

$$
\lim_{x\to\pi^-}\cot x
=\lim_{x\to\pi^-}\frac1{\tan x}=-\infty.
$$

## Section 2.3

### 2. Limits from omitted graphs

| Part | Written calculation | Original result |
| --- | --- | --- |
| a | $\lim_{x\to2}[f(x)+g(x)]=(-1)+2$ | 1 |
| b | $\lim_{x\to0}[f(x)-g(x)]=2-\mathrm{DNE}$ | DNE |
| c | $\lim_{x\to-1}[f(x)g(x)]=(1)(2)$ | 2 |
| d | $\lim_{x\to3}f(x)/g(x)$, with numerator tending to 1 and denominator to 0 with opposite signs | DNE |
| e | $\lim_{x\to2}x^2f(x)=4(-1)$ | $-4$ |
| f | $f(-1)+\lim_{x\to-1}g(x)=3+2$ | 5 |

> [!note] Limits and arithmetic
> “Both limits must exist” is the student's explanation for (b). In general, a sum can have a limit even when its separate terms do not; the omitted graphs are needed to verify this particular answer. Likewise a zero denominator alone does not prove DNE; the recorded opposite one-sided behavior establishes (d).

### 12. Factoring

$$
\lim_{x\to-3}\frac{x^2+3x}{x^2-x-12}
=\lim_{x\to-3}\frac{x(x+3)}{(x-4)(x+3)}
=\frac{-3}{-7}=\frac37.
$$

### 14. Difference of powers

$$
\lim_{t\to1}\frac{t^4-1}{t^3-1}
=\lim_{t\to1}\frac{(t+1)(t^2+1)}{t^2+t+1}=\frac43.
$$

### 18. Difference quotient

$(h+2)^3-8=h^3+6h^2+12h$. Thus

$$
\lim_{h\to0}\frac{(h+2)^3-8}{h}
=\lim_{h\to0}(h^2+6h+12)=12.
$$

## Additional problems on page 3

### 1. Logarithm

$\lim_{x\to2^-}\ln(4-x^2)=\ln(0^+)=-\infty$ (original label: DNE: $-\infty$).

### 2. Rational expression

Let

$$
R(x)=\frac{1/(x-4)^2-1/x^2}{x^2-4}.
$$

(a) At $x=1$, direct substitution gives $(1/9-1)/(-3)=8/27$.

(b) At $x=2$, the written simplification is

$$
R(x)=\frac{x^2-(x-4)^2}{(x+2)(x-2)x^2(x-4)^2}
=\frac{8(x-2)}{(x+2)(x-2)x^2(x-4)^2}
=\frac8{(x+2)x^2(x-4)^2},
$$

so the limit is $8/64=1/8$.

(c) As $x\to0^+$ and $x\to0^-$, the simplified denominator tends to $0^+$, so both limits are $+\infty$. The final combined answer is $+\infty$.
