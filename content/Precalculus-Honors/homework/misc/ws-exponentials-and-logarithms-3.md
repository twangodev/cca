# Exponentials and logarithms worksheet — page 3

[[Precalculus-Honors/assets/ws-exponentials-and-logarithms-3.jpg|Original page]]

Continues [[ws-exponentials-and-logarithms-2|page 2]].

## 9. Solve $\log_2x=\log_x2$

**Student work:**

$$
\frac{\log x}{\log2}=\frac{\log2}{\log x},\quad
(\log x)^2=(\log2)^2,\quad\log x=\pm\log2.
$$

The positive branch gives $x=2$; the negative branch gives $\log x=\log(2^{-1})$, so $x=1/2$.

Both satisfy $x>0$ and $x\ne1$, required by the logarithm with base $x$.

## 10. Solve $3(\ln x)^2-\ln(x^2)-8=0$

**Student work:**

$$
3(\ln x)^2-2\ln x-8=0.
$$

Let $u=\ln x$:

$$
3u^2-2u-8=(u-2)(3u+4)=0,\qquad u=2,-\frac43.
$$

The original then writes $\ln x=2$ or $-4/3$, but records final values $x=e^2$ and $x=e^{4/3}$.

> [!note] Correction
> Preserve the negative sign when exponentiating: the solutions are **$x=e^2$ and $x=e^{-4/3}$**. The equation already requires $x>0$ because of $\ln x$.

## 11. Solve $a\ln x+\ln B=0$

**Student work:**

$$
a\ln x=-\ln B,\qquad\ln x=-\frac1a\ln B=\ln(B^{-1/a}),\qquad x=B^{-1/a}.
$$

The first handwritten line appears as $a(\ln x+\ln B)=0$; the later steps correctly use the printed equation.

> [!note] Parameter clarification
> This answer assumes $a\ne0$ and $B>0$. If $a=0$, every $x>0$ solves the equation when $B=1$; no real solution exists when $B>0$ and $B\ne1$. A real logarithm of $B$ requires $B>0$.

## 12. Solve $y=Ae^{kx}$ for $x$

**Student work:**

$$
\frac yA=e^{kx},\qquad\ln\frac yA=kx,\qquad x=\frac{\ln(y/A)}k.
$$

A mark before the logarithm appears crossed out; the boxed answer is the quotient above.

> [!note] Parameter clarification
> This formula assumes $A\ne0$, $k\ne0$, and $y/A>0$. If $k=0$, the equation reduces to $y=A$; if $A=0$, it reduces to $y=0$. In either matching case every real $x$ is a solution.
