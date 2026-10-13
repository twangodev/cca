---
title: FRQ 22 — Reading a Derivative Graph
---

# FRQ 22 — Reading a Derivative Graph

Original completed worksheet: [FRQ 22](../../assets/FRQ22.pdf).

Let $f$ be defined on $[-5,5]$, with $f(1)=3$. The graph of $f'$ consists of two
semicircles and two line segments:

![[../../assets/diagrams/ab_exam_1-frq22-derivative.svg|Frq22 derivative]]

Exact redraw of the supplied semicircles and line segments. The arcs have radii 1 and 2, respectively.

The upper semicircle runs from $(-5,0)$ to $(-3,0)$, centered at $(-4,0)$.
The lower semicircle runs from $(-3,0)$ to $(1,0)$, centered at $(-1,0)$.
The line segments join $(1,0)$ to $(2,2)$ to $(5,-1)$.

## 1. Relative maxima

**Question:** For $-5<x<5$, find all values of $x$ where $f$ has a relative maximum.
Justify.

**Student work:** A maximum occurs where $f'$ changes from positive to negative.
The boxed answer is $\boxed{x=-3,\ 4}$.

## 2. Inflection points

**Question:** For $-5<x<5$, find all $x$ where the graph of $f$ has an inflection
point. Justify.

**Student work:** The sheet says “when $f''<0$, or DNE” and boxes
$\boxed{x=-4,\ -1,\ 2}$, noting an undefined derivative at 2.

> [!warning] Correction to the criterion
> An inflection point requires a **change of concavity**, not merely $f''<0$ or an
> undefined second derivative. Here $f'$ changes between increasing and
> decreasing at $x=-4,-1,2$, so the student's three locations are correct.

## 3. Positive slope and concave up

**Question:** Find every interval where $f$ is concave up and has positive slope.
Explain.

**Student work:** Intersect the conditions $f''>0$ and $f'>0$:

$$
\begin{aligned}
f'\text{ increasing: }&(-5,-4)\cup(-1,2),\\
f'>0:\quad&(-5,-3)\cup(1,4),\\
\text{intersection: }&\boxed{(-5,-4)\cup(1,2)}.
\end{aligned}
$$

## 4. Absolute minimum

**Question:** Find the absolute minimum of $f$ on $[-5,5]$. Explain.

**Student work:** The student lists the derivative zeros $-3,1,4$ and compares
$x=1$ and the two endpoints. Since $f(1)=3$ and the endpoint values are larger,
the boxed conclusion is **absolute minimum 3 at $x=1$**.

**Reviewed area comparison:** The derivative graph gives

$$
\begin{array}{c|ccccc}
x&-5&-3&1&4&5\\\hline
f(x)&3+\frac{3\pi}{2}&3+2\pi&3&6&\frac{11}{2}
\end{array}
$$

These are the endpoints and all stationary candidates. The values confirm the
student's minimum. The candidates $-3$ and 4 are relative maxima, so they cannot
supply the minimum here.
