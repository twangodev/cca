---
title: FRQ 1 — Differentiation
---

# FRQ 1 — Differentiation

Original completed worksheet: [FRQ 1](../../assets/FRQ1.pdf).

The twice-differentiable function $f$ is defined for all real numbers and satisfies

$$
f(0)=2,\qquad f'(0)=-4,\qquad f''(0)=3.
$$

## (a) Derivatives of g

**Question:** $g(x)=e^{ax}+f(x)$, where $a$ is a constant. Find $g'(0)$ and
$g''(0)$ in terms of $a$. Show all work.

**Student work:**

$$
\begin{aligned}
g'(x)&=e^{ax}\frac{d}{dx}(ax)+f'(x)=ae^{ax}+f'(x),\\
g'(0)&=ae^0+f'(0)=\boxed{a-4},\\
g''(x)&=ae^{ax}\cdot a+f''(x)=a^2e^{ax}+f''(x),\\
g''(0)&=a^2e^0+f''(0)=\boxed{a^2+3}.
\end{aligned}
$$

## (b) Product rule and tangent line

**Question:** $h(x)=\cos(kx)f(x)$, where $k$ is constant. Find $h'(x)$ and an
equation of the tangent line to the graph of $h$ at $x=0$.

**Student work:**

$$
\begin{aligned}
h'(x)&=f(x)\frac{d}{dx}\cos(kx)+\cos(kx)f'(x)\\
&=-k\sin(kx)f(x)+\cos(kx)f'(x),\\
h'(0)&=-k\sin(0)f(0)+\cos(0)f'(0)=0+1(-4)=-4,\\
h(0)&=\cos(0)f(0)=2.
\end{aligned}
$$

The tangent line is $\boxed{y-2=-4x}$.
