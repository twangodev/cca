# Homework 9 — extrema, concavity and indeterminate forms

Reviewed against all six handwritten pages. [[../assets/HW_9.pdf|Original homework]]. The textbook prompts and reference graphs are absent. All available numbered answers and worked expressions are preserved; crossed-out attempts remain in the PDF.

## Section 4.1 — question 57

$$
f(t)=2\cos t+\sin2t=2\cos t(1+\sin t).
$$

The derivative is

$$
f'(t)=2\cos^2t-2\sin t-2\sin^2t.
$$

Setting it to zero and using $\cos^2t=1-\sin^2t$ gives

$$
2\sin^2t+\sin t-1=(2\sin t-1)(\sin t+1)=0.
$$

Thus $t=\pi/6+2\pi k$, $5\pi/6+2\pi k$, or $3\pi/2+2\pi k$. On $[0,\pi/2]$, only $\pi/6$ is interior. The work evaluates

$$
f(\pi/6)=3\sqrt3/2\approx2.6,\quad f(0)=2,\quad f(\pi/2)=0.
$$

Original extrema: absolute maximum $3\sqrt3/2$ at $\pi/6$; absolute minimum 0 at $\pi/2$.

## Section 4.2

### 28. Comparing two functions by the mean value theorem

For $f,g$ continuous on $[a,b]$ and differentiable on $(a,b)$, define $h=f-g$. The recorded hypotheses are $f(a)=g(a)$ and $g'(x)>f'(x)$, so $h(a)=0$ and $h'(x)<0$.

MVT gives

$$
h'(c)=\frac{h(b)-h(a)}{b-a}=\frac{h(b)}{b-a}<0.
$$

Since $b>a$, $h(b)<0$, hence $g(b)>f(b)$.

### 38. Fixed-point argument

The work invokes the MVT slope $(f(b)-f(a))/(b-a)=(b-a)/(b-a)=1$ and says this is forbidden by the hypothesis $f'(x)\ne1$. It ends with a remark about a fixed point.

> [!note] Missing statement and incomplete wording
> The supplied reasoning proves that two distinct fixed points $f(a)=a$ and $f(b)=b$ would force $f'(c)=1$ somewhere between them. Under the usual MVT hypotheses and $f'(x)\ne1$, there can be at most one fixed point. The written fragment does not establish existence of a fixed point, and the original question is absent.

## Section 4.3

### 2. Answers from an omitted graph

(a) $(0,1)\cup(3,5)\cup(5,7)$; (b) $(1,3)$; (c) $(2,4)\cup(5,7)$; (d) $(0,2)\cup(4,5)$; (e) $(2,2),(4,3)$.

### 10. Cubic function

$$
f(x)=2x^3-9x^2+12x-3,\qquad f'(x)=6(x-1)(x-2).
$$

| Interval | Sign of $f'$ | Behavior |
| --- | --- | --- |
| $(-\infty,1)$ | + | increasing |
| $(1,2)$ | − | decreasing |
| $(2,\infty)$ | + | increasing |

Local maximum: $f(1)=2$. Local minimum: $f(2)=1$.

$f''(x)=12x-18$, which changes from negative to positive at $x=3/2$. Concave down on $(-\infty,3/2)$; concave up on $(3/2,\infty)$. Inflection point $(3/2,3/2)$.

### 13. $f(x)=\sin x+\cos x$ on $[0,2\pi]$

$f'(x)=\cos x-\sin x$, with zeros $\pi/4,5\pi/4$.

| Interval | Behavior |
| --- | --- |
| $(0,\pi/4)$ | increasing |
| $(\pi/4,5\pi/4)$ | decreasing |
| $(5\pi/4,2\pi)$ | increasing |

Local maximum: $(\pi/4,\sqrt2)$. Local minimum: $(5\pi/4,-\sqrt2)$.

$f''(x)=-\sin x-\cos x$, with zeros $3\pi/4,7\pi/4$.

| Interval | Concavity |
| --- | --- |
| $(0,3\pi/4)$ | down |
| $(3\pi/4,7\pi/4)$ | up |
| $(7\pi/4,2\pi)$ | down |

Inflection points: $(3\pi/4,0)$ and $(7\pi/4,0)$.

### 20. Rational function

$$
f(x)=\frac{x^2}{x-1},\qquad
f'(x)=\frac{2x(x-1)-x^2}{(x-1)^2}=\frac{x(x-2)}{(x-1)^2},\qquad x\ne1.
$$

| Interval | Behavior |
| --- | --- |
| $(-\infty,0)$ | increasing |
| $(0,1)$ | decreasing |
| $(1,2)$ | decreasing |
| $(2,\infty)$ | increasing |

Local maximum: $(0,0)$. Local minimum: $(2,4)$. The handwritten sign-table first interval omits its minus sign before infinity; it is restored above.

The work differentiates again:

$$
f''(x)=\frac{2x-2}{(x-1)^2}-\frac{2(x^2-2x)}{(x-1)^3}
=\frac2{(x-1)^3}.
$$

There are no zeros of $f''$. The function is concave down on $(-\infty,1)$ and concave up on $(1,\infty)$. Since 1 is outside the domain, this change is not an inflection point.

Student remark: “I prefer 1st derivative.”

### 36. Graph analysis and sketch

(a) Increasing on $(1,6),(8,9)$; decreasing on $(0,1),(6,8)$.

(b) Local maximum at $x=6$; local minima at $x=1,8$.

(c) Concave up on $(0,2)\cup(3,5)\cup(7,9)$; concave down on $(2,3)\cup(5,7)$.

(d) Inflection $x$-coordinates: 2, 3, 5, 7.

(e) Reconstructed sketch:

![[../assets/diagrams/ab_home_1-hw-9-curve-schematic.svg|Reconstructed qualitative student curve]]

Qualitative reconstruction of the student’s curve, using the stated turning locations $x=1,6,8$ and preserving the shoulder and open right endpoint. Vertical heights and the curve between landmarks are schematic, not measured data or an inferred function.

The reference graph needed to verify (a)–(d) is absent.

## Section 4.4

### 3. Limit forms from supplied but omitted functions

| Part | Recorded form | Original conclusion |
| --- | --- | --- |
| a, $f-p$ | $0-\infty$ | $-\infty$ |
| b, $p-q$ | $\infty-\infty$ | indeterminate |
| c, $p+q$ | $\infty+\infty$ | $+\infty$ |

### 4. Power and product forms

| Part | Recorded form | Original conclusion |
| --- | --- | --- |
| a | $0^0$ | indeterminate |
| b | $0^\infty$ | indeterminate |
| c | $1^\infty$ | indeterminate |
| d | $\infty^0$ | indeterminate |
| e | $\infty^\infty$ | $+\infty$ |
| f | $0\cdot\infty$ (written as a factor times a square root) | indeterminate |

> [!correction] $0^\infty$
> For a positive base approaching zero and exponent approaching positive infinity, the power approaches zero; this is not an indeterminate form. The exact functions and domains are absent, but the original classification in (b) is incorrect under that standard interpretation.

### 11. L'Hôpital's rule

$$
\lim_{x\to1}\frac{x^3-2x^2+1}{x^3-1}
=\lim_{x\to1}\frac{3x^2-4x}{3x^2}=-\frac13.
$$

The original work checks the $0/0$ form before differentiating numerator and denominator.

### 41. Repeated L'Hôpital's rule

$$
\lim_{x\to0}\frac{\cos x-1+x^2/2}{x^4}
=\lim_{x\to0}\frac{-\sin x+x}{4x^3}
=\lim_{x\to0}\frac{-\cos x+1}{12x^2}
=\lim_{x\to0}\frac{\sin x}{24x}
=\lim_{x\to0}\frac{\cos x}{24}=\frac1{24}.
$$

The original final answer is $1/24$; an intermediate handwritten denominator appears as $18x$ instead of $24x$.

## Additional true/false responses on page 6

1. Original answer: True. The student argues that $a\ne b$ rules out a constant function, which they say has no absolute maximum, and “denies the only counter.”

> [!correction] Constant functions and extrema
> A constant function has an absolute maximum and minimum at every point of its domain. Distinct endpoints also do not rule out a constant function. The original question is missing, so its true/false value cannot be determined from this explanation.

2. Original answer: False. “Check $x^3$ at 0.” The prompt is absent; this example often distinguishes a zero derivative from a local extremum, but that interpretation is not asserted as the missing question.

3. Original answer: False. “Must be differentiable too.” The original statement is absent.

4. Original answer: No. The student says endpoint values $f(a),f(b)$ must be included in continuity on $[a,b]$, otherwise they can be arbitrary points. The original statement is absent.
