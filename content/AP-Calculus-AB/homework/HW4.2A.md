# Homework 4.2A — Definite integrals from sums

Handwritten solutions; textbook prompts and supplied graphs are absent except for the expressions copied below. [[../assets/HW4.2A.pdf|Original page]].

## 6–8 — Estimates

**6a.** $R_6=-1.5+1.5+0.5-1+0.5=0$.

**6b.** $L_6=-1.5+1.5+0.5-1=-0.5$.

**6c.** $M_6=-1-1+1+1-0.5=-0.5$.

Some zero-height terms may be omitted in the written sums; the original graph is unavailable.

**7.** $L=4(-12-6-2+1+3)=-16$ (underestimate); $R=4(-6-2+1+3+8)=16$ (overestimate).

**8a.** $2(-0.6+0.9+1.8)=4.2$, greater than exact.

**8b.** $2(-3.4-0.6+0.9)=-6.2$, less than exact. The first decimal is somewhat overwritten; $-3.4$ agrees with the written result.

**8c.** $2(-2.1+0.3+1.4)=-1.6$, less than exact.

> [!warning] Arithmetic correction
> The displayed sum in 8c equals $-0.8$, not $-1.6$. Its comparison with the exact value cannot be checked without the graph.

## 10 — Midpoint sum

For $\int_0^1\sqrt{x^3+1}\,dx$, $n=5$, $\Delta x=1/5$, and $f(x)=\sqrt{x^3+1}$:

$$M_5=\frac15\left[f(1/10)+f(3/10)+f(5/10)+f(7/10)+f(9/10)\right]\approx1.1096.$$

## 18 and 20 — Expressions only

**18.** $\int_2^5 x\sqrt{1+x^3}\,dx$.

**20.** $\int_1^3\frac{x}{x^2+4}\,dx$.

No worked answer is present for either problem.

## 22 — Riemann-sum evaluation

$$\int_1^4(x^2-4x+2)\,dx=\lim_{n\to\infty}\frac3n\sum_{i=1}^n\left[\left(1+\frac{3i}n\right)^2-4\left(1+\frac{3i}n\right)+2\right].$$

Expanding gives $9i^2/n^2-6i/n-1$. Using $\sum i=n(n+1)/2$ and $\sum i^2=n(n+1)(2n+1)/6$:

$$\lim_{n\to\infty}\frac3n\left[\frac9{n^2}\frac{n(n+1)(2n+1)}6-\frac6n\frac{n(n+1)}2-n\right]$$

$$=\lim_{n\to\infty}\left[\frac{27(n+1)(2n+1)}{6n^2}-\frac{18(n+1)}{2n}-3\right]=9-9-3=-3.$$

## 24 — Cubic sum

$$\int_0^2(2x-x^3)\,dx=\lim_{n\to\infty}\frac2n\sum_{i=1}^n\left[\frac{4i}n-\frac{8i^3}{n^3}\right].$$

Using $\sum i^3=n^2(n+1)^2/4$:

$$\lim_{n\to\infty}\frac2n\left[\frac4n\frac{n(n+1)}2-\frac8{n^3}\frac{n^2(n+1)^2}4\right]$$

$$=\lim_{n\to\infty}\left[\frac{4(n+1)}n-\frac{4(n+1)^2}{n^2}\right]=4-4=0.$$
