# Exponentials and logarithms worksheet — page 1

[[Precalculus-Honors/assets/ws-exponentials-and-logarithms-1.jpg|Original page]]

Printed questions with James Ding's handwritten work. Continue with [[ws-exponentials-and-logarithms-2|questions 5–8]] and [[ws-exponentials-and-logarithms-3|questions 9–12]].

## 1. Solve $4^{5x+2}=70$

**Student work:**

$$
\log(4^{5x+2})=\log70,\quad(5x+2)\log4=\log70,
$$

$$
5x+2=\frac{\log70}{\log4},\quad5x=\frac{\log70}{\log4}-2,\quad
x=\frac{\log70}{5\log4}-\frac25.
$$

## 2. Solve $4^x=3^{2x+1}$

**Student work:**

$$
\log(4^x)=\log(3^{2x+1}),\quad x\log4=(2x+1)\log3,
$$

$$
x\log4=2x\log3+\log3,\quad x(\log4-2\log3)=\log3,
$$

$$
x=\frac{\log3}{\log4-2\log3}\approx-1.355.
$$

## 3. Solve $\ln(\ln x)=2$

**Student work:** $\ln x=e^2$, followed by the boxed answer $x=ee^2$ (the handwriting places the second $e^2$ beside the first $e$ rather than clearly raising it).

> [!note] Correction
> Exponentiating $\ln x=e^2$ gives $x=e^{e^2}$, not $e\cdot e^2$. The nested exponential is the correct solution; it satisfies the original domain $x>1$.

## 4. Solve $\log_3x+\log_3(x+2)=1$

**Student work:**

$$
\log_3(x(x+2))=1,\quad3=x^2+2x,\quad0=x^2+2x-3.
$$

The original then incorrectly writes $(x-3)(x+1)=0$, lists $x=3,-1$, excludes $-1$, and boxes $x=3$.

> [!note] Correction
> The correct factorization is $(x+3)(x-1)=0$, giving $x=-3$ or $x=1$. The separate logarithms require $x>0$, so the valid solution is **$x=1$**. Substitution gives $\log_31+\log_33=0+1=1$.
