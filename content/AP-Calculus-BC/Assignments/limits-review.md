# Limits Review

Reviewed transcription of the handwritten work in [[limits-review.pdf|the original PDF]]. Pages 2–3 are blank. Exercise numbering is preserved; the textbook prompts and graphs for some answer-only questions were not included.

## Section 1.5

### 21. Trigonometric limit

$$
\lim_{x\to0}\frac{\sin x}{x+\tan x}=0.5.
$$

Original method: “table via Desmos.”

### 29. Right-hand vertical asymptote

$$
\lim_{x\to5^+}\frac{x+1}{x-5}
=\frac{6}{0^+}=+\infty.
$$

Here $0^+$ describes the denominator's sign, rather than literal division by zero.

### 33. Right-hand limit at −2

$$
\lim_{x\to-2^+}\frac{x-1}{x^2(x+2)}
=\frac{-3}{4(0^+)}=-\infty.
$$

### 35. Secant limit

$$
\lim_{x\to(\pi/2)^+}\frac{\sec x}{x}
=\frac{2}{\pi}\cdot\frac{1}{0^-}=-\infty.
$$

### 46. Oscillation of $f(x)=\tan(1/x)$

**(a)** The original work notes that $\tan(k\pi)=0$. Thus

$$
f(1/(k\pi))=0,\qquad k=1,2,3,\ldots.
$$

**(b)** Since $\tan(k\pi+\pi/4)=1$,

$$
f\left(\frac1{k\pi+\pi/4}\right)=1,
\qquad k=0,1,2,\ldots,
$$

giving $x=4/\pi,4/(5\pi),4/(9\pi),\ldots$.

**(c)** The original conclusion is that $\lim_{x\to0^+}\tan(1/x)$ does not exist because more cycles occur as $1/x\to+\infty$.

> [!correction]
> The original says tangent is “always continuous” and gives intervals $(k-\pi/2,k+\pi/2)$ for integer $k$. Tangent is continuous between its poles, on $(k\pi-\pi/2,k\pi+\pi/2)$. Both sequences above approach zero through the domain, but their function values are 0 and 1, proving that the limit does not exist.

## Chapter 1 Review

### 23. Recorded answers

The source contains answers without the exercise's graph or prompts.

| Part | Recorded answer |
|---|---|
| a.i | 3 |
| a.ii | 0 |
| a.iii | DNE |
| a.iv | 2 |
| a.v | $+\infty$ |
| a.vi | $-\infty$ |
| b | $x=0,2$ |
| c | $x=-3,0,2,4$ |

### 24. Sketch

![[assets/calculus-bc-limits-24.svg|Reconstructed limit sketch with holes and a vertical asymptote]]

Qualitative reconstruction of the student sketch: the open points at $(0,1)$ and $(0,-2)$, filled point at $(0,-1)$, and dashed line $x=2$ are preserved. No formula for the curved branches is supplied, so their shapes are schematic.

### 25. Continuity

$$
\lim_{x\to0}\cos(x+\sin x)=\cos(0+\sin0)=1.
$$

### 29. Derivative interpretation

For $f(x)=x^3$, the limit is $f'(-1)$:

$$
\begin{aligned}
\lim_{h\to0}\frac{(h-1)^3+1}{h}
&=\lim_{h\to0}\frac{h^3-3h^2+3h}{h}\\
&=\lim_{h\to0}(h^2-3h+3)=3.
\end{aligned}
$$

### 33. Factoring

$$
\begin{aligned}
\lim_{u\to1}\frac{u^4-1}{u^3+5u^2-6u}
&=\lim_{u\to1}\frac{(u^2+1)(u+1)(u-1)}{u(u+6)(u-1)}\\
&=\frac47.
\end{aligned}
$$

### 35. Rationalizing

$$
\begin{aligned}
\lim_{s\to16}\frac{4-\sqrt s}{s-16}
&=\lim_{s\to16}\frac{16-s}{(s-16)(4+\sqrt s)}\\
&=\lim_{s\to16}\frac{-1}{4+\sqrt s}=-\frac18.
\end{aligned}
$$

### 37. Rationalizing

$$
\begin{aligned}
\lim_{x\to0}\frac{1-\sqrt{1-x^2}}x
&=\lim_{x\to0}\frac{x^2}{x(1+\sqrt{1-x^2})}\\
&=\lim_{x\to0}\frac{x}{1+\sqrt{1-x^2}}=0.
\end{aligned}
$$

### 39. Squeeze theorem

Given $2x-1\leq f(x)\leq x^2$ for $x\in(0,3)$, both bounds approach 1 as $x\to1$. Therefore $\lim_{x\to1}f(x)=1$.

### 45. Recorded answers and sketch

| Part | Recorded answer |
|---|---|
| a.i | 3 |
| a.ii | 0 |
| a.iii | DNE |
| a.iv | 0 |
| a.v | 0 |
| a.vi | 0 |
| b | $x=0$ |

Part c:

![[assets/calculus-bc-limits-45.svg|Reconstructed piecewise qualitative limit sketch]]

Qualitative reconstruction of the original sketch, preserving its open point at the origin, filled point above the origin, and right-hand branch touching the horizontal axis. The source does not label the filled point's height or specify a function; the drawn curves and unlabeled ticks are schematic.

The corresponding textbook prompts were not in the source.

### 49. Intermediate value theorem

Let $f(x)=x^5-x^3+3x-5$. It is continuous on $[1,2]$ because it is a polynomial, with $f(1)=-2$ and $f(2)=25$. Since zero lies between those values, IVT guarantees some $c\in(1,2)$ with $f(c)=0$.

### 51. Squeeze theorem with absolute values

If $|f(x)|\leq g(x)$, then $-g(x)\leq f(x)\leq g(x)$. If $\lim_{x\to a}g(x)=0$, the squeeze theorem gives $\lim_{x\to a}f(x)=0$.

### 52. Ceiling functions

The source writes $f(x)=\lceil x\rceil+\lceil-x\rceil$, then lists $f(x)=1$ on $(-2,-1]$, $(-1,0]$, $(0,1]$, and $(1,2]$. Its final answers are: **(a)** the limit exists at every real number; **(b)** “None.” The exact wording of parts a and b is absent.

> [!correction]
> At an integer $m$, $\lceil m\rceil+\lceil-m\rceil=0$. At a noninteger $x$, the sum is 1. Thus the corrected function is
> $$f(x)=\begin{cases}0&x\in\mathbb Z,\\1&x\notin\mathbb Z.\end{cases}$$
> Its limit is 1 at every real number, but it is discontinuous at every integer. If part b asks for discontinuities, the corrected answer is $\mathbb Z$, rather than “None.”

Related: [[../Review/cheatsheet|Calculus reference]].
