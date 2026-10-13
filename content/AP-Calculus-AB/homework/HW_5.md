# Homework 5 — limits at infinity and derivative rules

Reviewed against all six handwritten pages. [[../assets/HW_5.pdf|Original homework]]. Textbook prompts and source graphs are absent; the available expressions, numbered answers and student remarks are retained. Crossed-out attempts remain in the original.

## Section 2.6

### 4. Graph answers

(a) 2; (b) $-1$; (c) DNE: $-\infty$; (d) DNE: $-\infty$; (e) DNE: $+\infty$; (f) asymptotes $y=-1,2$ and $x=0,2$. “DNE: infinity” denotes absence of a finite real limit.

### 7. Constructed graph

![[../assets/diagrams/ab_home_8-HW_5-infinite-limit-sketch.svg|Qualitative graph with opposite and matching infinite limits]]

Qualitative reconstruction of the three branches and the source’s dashed vertical line. Its coordinate and the function formula are not written; the nearby question 4 asymptote answers are not assigned to this separate question 7.

### Algebraic limits

| Question | Written expression and main step | Original result |
| --- | --- | --- |
| 16 | $\displaystyle\lim_{x\to\infty}\frac{-x^2+1}{x^3-x+1}=\lim_{x\to\infty}\frac{-1+1/x^2}{x(1-1/x^2+1/x^3)}$ | 0 |
| 21 | $\displaystyle\lim_{x\to\infty}\frac{(2x^2+1)^2}{(x-1)^2(x^2+x)}$, dividing numerator and denominator by $x^4$ | 4 |
| 23 | $\displaystyle\lim_{x\to\infty}\frac{\sqrt{1+4x^6}}{2-x^3}=\lim_{x\to\infty}\frac{\sqrt{4+1/x^6}}{2/x^3-1}$ | $-2$ |
| 24 | The same expression as $x\to-\infty$, now using $\sqrt{x^6}=-x^3$ | 2 |
| 28 | $\displaystyle\lim_{x\to-\infty}(\sqrt{4x^2+3x}+2x)=\lim_{x\to-\infty}\frac{3x}{\sqrt{4x^2+3x}-2x}=\lim_{x\to-\infty}\frac3{-\sqrt{4+3/x}-2}$ | $-3/4$ |
| 38 | $0\le\sin^2x/(x^2+1)\le1/(x^2+1)$; both bounds tend to zero at infinity | 0 by squeeze theorem |
| 42 | $\displaystyle\lim_{x\to\infty}[\ln(2+x)-\ln(1+x)]=\ln\left(\lim_{x\to\infty}\frac{1+2/x}{1+1/x}\right)$ | 0 |

The student's reminders are $\sqrt{x^6}=|x^3|$ and $\sqrt{x^2}=|x|$, with the sign selected according to $x$.

### 50. Asymptotes

For $(1+x^4)/(x^2-x^4)$, the denominator factors as $-x^2(x+1)(x-1)$. Original vertical asymptotes: $x=-1,0,1$. Dividing by $x^4$ gives limits $-1$ at both ends, so the horizontal asymptote is $y=-1$.

### Additional logarithm problem

(a) $\lim_{x\to0^+}x/\ln x=0$, since $\ln x\to-\infty$. (b) $\lim_{x\to1^-}x/\ln x=-\infty$, since the numerator approaches 1 and denominator approaches $0^-$.

## Section 2.7

### 18. Secant slope answers

(a) $(700-300)/(60-20)=10$. (b) $[10,50]$. (c) $[40,70]$. (d) $(200-400)/(40-10)=-20/3$.

Student explanation: this represents the average rate of change over $[10,40]$, or the slope of the secant line between the points.

### 19. Graph comparison

(a) 20. (b) Yes. (c) Yes. The student explains that the graph slopes down at $f(70)$, whereas $f'(60)$ measures only the slope at 60; the later downward slope reduces the average rate of change. Without the omitted graph and exact question, the comparisons cannot be independently checked.

### 21, 37 and 42

21: $f(2)=4(2)-5=3$ and $f'(2)=4$ (slope).

37: written identification $f(x)=\sqrt x$, $a=9$.

42: written identification $f(x)=\sin x$, $a=\pi/6$.

## Section 2.8

3: matching answers (a) II; (b) IV; (c) I; (d) III.

### 24. Derivative from the definition

$f(x)=-5x^2+8x+4$, domain $\mathbb R$.

$$
f'(x)=\lim_{h\to0}\frac{-5(x+h)^2+8(x+h)+4-(-5x^2+8x+4)}h
=\lim_{h\to0}\frac{-10xh-5h^2+8h}h
=-10x+8.
$$

Derivative domain: $\mathbb R$.

## Section 3.1

### 6. Quadratic derivative

$g(x)=\tfrac74x^2-3x+12$. The student uses the difference quotient to obtain

$$
g'(x)=\lim_{h\to0}\frac{(14/4)xh+(7/4)h^2-3h}h=\frac{14}4x-3.
$$

Remark: “Could've been done w/ shortcuts!”

### Additional differentiation problems

A. The written expression is $12x^7-5x^4+8\sqrt[4]x+3-6/x^3-7e^x/2$. Its recorded derivative is

$$
84x^6-20x^3+2x^{-3/4}+18x^{-4}-\frac72e^x.
$$

B. $h(x)=(1-4\sqrt[3]x)^2/\sqrt x$. Expand first:

$$
h(x)=x^{-1/2}-8x^{-1/6}+16x^{1/6},\qquad
h'(x)=-\tfrac12x^{-3/2}+\tfrac43x^{-7/6}+\tfrac83x^{-5/6}.
$$

### 32. Exponential derivative from the definition

$f(x)=e^{x+1}+1$.

$$
f'(x)=\lim_{h\to0}\frac{e^{x+h+1}-e^{x+1}}h
=e^{x+1}\lim_{h\to0}\frac{e^h-1}h=e^{x+1}.
$$

An earlier attempt above this calculation is crossed out.

### 35. Tangent line

$f(x)=x+2/x$. $f'(x)=1-2/x^2$, so $f'(2)=1/2$ and $f(2)=3$. Original answer: $y-3=\tfrac12(x-2)$.

### 46. Higher derivatives

$$
G(r)=\sqrt r+\sqrt[3]r,\quad
G'(r)=\tfrac12r^{-1/2}+\tfrac13r^{-2/3},\quad
G''(r)=-\tfrac14r^{-3/2}-\tfrac29r^{-5/3}.
$$

These derivative formulas apply for $r>0$.

### 50. Position, velocity and acceleration

$p(t)=t^4-2t^3+t^2-t$. The work gives

$$
v(t)=p'(t)=4t^3-6t^2+2t-1,\qquad
a(t)=p''(t)=12t^2-12t+2.
$$

(b) $a(1)=12-12+2=2$ m/s². The handwriting uses $x$ in some derivative lines; $t$ is used consistently here.

### 55. Horizontal tangents

$y=2x^3+3x^2-12x+1$. Solve

$$
y'=6x^2+6x-12=6(x+2)(x-1)=0.
$$

$x=-2,1$, giving the original points $(-2,21)$ and $(1,-6)$.

### 81. Tangent to $x^2$ at $x=2$

$m=2(2)=4$; the line passes through $(2,4)$. Hence $y-4=4(x-2)$, or $y=4x-4$, so $m=4,b=-4$.

## Section 3.2

### 10. Product rule

$$
J(v)=(v^3-2v)(v^{-4}+v^{-2}),
$$

$$
J'(v)=(v^3-2v)(-4v^{-5}-2v^{-3})+(v^{-4}+v^{-2})(3v^2-2).
$$

### 15. Quotient rule and tangent line

$$
y(t)=\frac{t^3+3t}{t^2-4t+3},\qquad
y'(t)=\frac{(t^2-4t+3)(3t^2+3)-(t^3+3t)(2t-4)}{(t^2-4t+3)^2}.
$$

At $t=2$, $y(2)=-14$ and $y'(2)=-15$. The boxed tangent line uses an $x$ coordinate: $y+14=-15(x-2)$ (equivalently $y+14=-15(t-2)$).

### 23. Product inside a quotient

$$
f(x)=\frac{x^2e^x}{x^2+e^x},\qquad
f'(x)=\frac{(x^2+e^x)(x^2e^x+2xe^x)-x^2e^x(2x+e^x)}{(x^2+e^x)^2}.
$$

### 30. First and second derivatives

$$
f(x)=\frac x{x^2-1},\qquad
f'(x)=-\frac{x^2+1}{(x^2-1)^2},
$$

$$
f''(x)=\frac{(x^2-1)^2(-2x)-(-x^2-1)(4x^3-4x)}{(x^2-1)^4}.
$$

The original leaves the second derivative in this quotient form; $x\ne\pm1$.

### 50. Derivatives from supplied values

(a) $P'(2)=F(2)G'(2)+G(2)F'(2)=3(1/2)+2(0)=3/2$.

(b) $Q'(7)=[G(7)F'(7)-F(7)G'(7)]/G(7)^2=1(1/4)-5(-2/3)=43/12$.

The table or graph supplying these values is absent.

## Additional problems on the last two pages

### 1. Rational derivative by a difference quotient

$$
f(x)=\frac6{2x-3},\quad
f'(x)=\lim_{h\to0}\frac{6(2x-3)-6(2x+2h-3)}{h(2x+2h-3)(2x-3)}
=-\frac{12}{(2x-3)^2}.
$$

At $x=3$, $f(3)=2$ and $f'(3)=-4/3$. The original boxed line is $y-2=-\tfrac43(x-2)$.

> [!correction] Tangent base point
> The calculation is at $(3,2)$, so the corrected tangent line is $y-2=-\tfrac43(x-3)$.

### 2. Square-root derivative by rationalization

$g(x)=\sqrt{1-4x}$.

$$
g'(x)=\lim_{h\to0}\frac{\sqrt{1-4(x+h)}-\sqrt{1-4x}}h
=\lim_{h\to0}\frac{-4}{\sqrt{1-4(x+h)}+\sqrt{1-4x}}
=-\frac2{\sqrt{1-4x}}.
$$

At $x=-2$, $g(-2)=3$ and $g'(-2)=-2/3$. Original tangent line: $y-3=-\tfrac23(x+2)$.

### 3. Exponential end behavior

$$
f(x)=\frac{e^x+4e^{-x}}{e^x-e^{-x}}.
$$

As $x\to-\infty$, factor out $e^{-x}$: $(4+e^{2x})/(-1+e^{2x})\to-4$. As $x\to\infty$, factor out $e^x$: $(1+4/e^{2x})/(1-1/e^{2x})\to1$.

Student reminder: “$e^{-x}$ is dom when $x\to-\infty$.”
