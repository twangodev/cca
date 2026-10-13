# Homework 3.5 — Full curve-sketching practice

Reviewed handwritten work, pages 1–2. The functions can be read from the displayed limit and derivative calculations, although the textbook's full instructions are absent. The graphs below are generated from the stated functions; the handwritten sketches remain in the linked original pages. Related: [[HW3.4|Limits and asymptotes]], [[HW3.3B|Concavity]].

## 1. $f(x)=(x+1)/\sqrt{x^2+1}$

**Student analysis:**

- Domain: $\mathbb R$; $x$-intercept $-1$, $y$-intercept $1$.
- No vertical asymptotes. Limits at positive and negative infinity are $1$ and $-1$, so horizontal asymptotes are $y=1,-1$.
- No even or odd symmetry about the origin.

$$f'(x)=\frac{1-x}{(x^2+1)^{3/2}},\qquad f''(x)=\frac{2x^2-3x-1}{(x^2+1)^{5/2}}.$$

The stationary number is $1$; $f'$ is positive before $1$ and negative after it. The maximum is $\boxed{(1,\sqrt2)}$, with no minimum.

Set $2x^2-3x-1=0$:

$$\alpha=\frac{3-\sqrt{17}}4\approx-0.28,\qquad \beta=\frac{3+\sqrt{17}}4\approx1.78.$$

Concave up on $(-\infty,\alpha)\cup(\beta,\infty)$; concave down on $(\alpha,\beta)$. The source gives approximate inflection points $\boxed{(-0.28,0.69),\ (1.78,1.36)}$.

![[../assets/diagrams/ab_home_2-hw35-curve1.svg|Analytic graph of the first curve with its maximum and inflections]]

Generated from the stated function, with horizontal asymptotes $y=\pm1$, the maximum and both calculated inflection points marked.

## 2. $f(x)=\ln x/x$

**Student analysis:**

- Domain: $(0,\infty)$; $x$-intercept $1$, no $y$-intercept.
- Vertical asymptote $x=0$; horizontal asymptote $y=0$ as $x\to\infty$.
- No even or odd symmetry about the origin.

$$f'(x)=\frac{1-\ln x}{x^2},\qquad f''(x)=\frac{2\ln x-3}{x^3}.$$

The derivative vanishes at $x=e$; it is positive on $(0,e)$ and negative on $(e,\infty)$. The maximum is

$$\boxed{(e,1/e)\approx(2.71,0.36)}.$$

The second derivative changes from negative to positive at $x=e^{3/2}$, giving inflection point

$$\boxed{\left(e^{3/2},\frac3{2e^{3/2}}\right)\approx(4.48,0.33)}.$$

Concave down on $(0,e^{3/2})$; concave up on $(e^{3/2},\infty)$.

![[../assets/diagrams/ab_home_2-hw35-curve2.svg|Analytic graph of logarithm divided by x]]

Generated from $f(x)=\ln(x)/x$ on $x>0$, with its maximum and inflection marked. The vertical asymptote is $x=0$; the horizontal asymptote is $y=0$.

## 3. $f(x)=1/(x^2+x-2)$

**Student analysis:** Factor the denominator as $(x+2)(x-1)$.

- Domain: $(-\infty,-2)\cup(-2,1)\cup(1,\infty)$.
- Vertical asymptotes $x=-2,1$; horizontal asymptote $y=0$ at both infinities.
- No $x$-intercept; $y$-intercept $-1/2$.

$$f'(x)=\frac{-2x-1}{(x^2+x-2)^2},\qquad f''(x)=\frac{6(x^2+x+1)}{(x-1)^3(x+2)^3}.$$

The derivative vanishes at $x=-1/2$; neither asymptote is a critical number because the function is undefined there. The source's sign chart has $f'$ positive on $(-\infty,-2)$ and $(-2,-1/2)$, negative on $(-1/2,1)$ and $(1,\infty)$.

The written “Max” is $\boxed{(-1/2,-4/9)}$.

> [!note]
> This is a **local** maximum on the central branch. There is no absolute maximum over the full domain, since the exterior branches are unbounded above near their vertical asymptotes.

The numerator of $f''$ is positive for all real $x$. Thus the curve is concave up on $(-\infty,-2)\cup(1,\infty)$ and concave down on $(-2,1)$. There are no inflection points, because concavity changes only across excluded points.

![[../assets/diagrams/ab_home_2-hw35-curve3.svg|Analytic three-branch rational graph with vertical asymptotes]]

Generated from the stated rational function, with separate branches at $x=-2$ and $x=1$ and the central local maximum marked.

## Original pages

[[../assets/HW3.5.pdf|Original handwritten pages (PDF)]]
