---
title: CW 5.3 — Cylindrical Shells
---

# CW 5.3 — Cylindrical Shells

Original handwritten work: [CW 5.3](../assets/CW5.3.pdf).
Related: [[solids-of-revolution|Washer-method classwork]].

> [!note] Source coverage
> This sheet contains worked items **3–7**, with sketches and integrals but no
> printed assignment prompts. The expressions below transcribe the surviving
> work; the integral setups indicate rotation about the vertical axis. Crossed-out
> scratch work remains in the original. Items 1–2 are not on this page.

## 3

![[../assets/diagrams/ab_exam_1-shell-region-3.svg|Shell region 3]]

Reconstructed from the surviving integral: $0\le x\le1$, $0\le y\le x^{1/3}$, rotated about $x=0$. The bold slice shows shell height; the sketch of the three-dimensional solid remains in the original PDF.

**Student work:**

$$
\begin{aligned}
V&=\int_0^1 2\pi x\,x^{1/3}\,dx
=2\pi\int_0^1 x^{4/3}\,dx\\
&=2\pi\left[\frac37 x^{7/3}\right]_0^1
=2\pi\left(\frac37\right)=\boxed{\frac{6\pi}{7}}.
\end{aligned}
$$

## 4

![[../assets/diagrams/ab_exam_1-shell-region-4.svg|Shell region 4]]

Reconstructed from the surviving integral: $1\le x\le2$, $0\le y\le x^3$, rotated about $x=0$. The bold slice shows shell height; the original PDF retains the three-dimensional sketch.

**Student work:**

$$
\begin{aligned}
V&=\int_1^2 2\pi x\,x^3\,dx
=2\pi\int_1^2 x^4\,dx\\
&=2\pi\left[\frac15 x^5\right]_1^2
=\boxed{\frac{62\pi}{5}}.
\end{aligned}
$$

## 5

![[../assets/diagrams/ab_exam_1-shell-region-5.svg|Shell region 5]]

Reconstructed from the surviving integral: $0\le x\le2$, $0\le y\le x^2$, rotated about $x=0$. The bold slice shows shell height; the original PDF retains the three-dimensional sketch.

**Student work:**

$$
\begin{aligned}
V&=\int_0^2 2\pi x\,x^2\,dx
=2\pi\int_0^2 x^3\,dx\\
&=2\pi\left[\frac14 x^4\right]_0^2
=2\pi(4)=\boxed{8\pi}.
\end{aligned}
$$

## 6

![[../assets/diagrams/ab_exam_1-shell-region-6.svg|Shell region 6]]

Analytic redraw of the region between $y=4x-x^2$ and $y=x$. **Corrected intersection label:** $(3,3)$, as explained below. The original handwritten label is preserved in the source PDF.

**Student work:**

$$
\begin{aligned}
V&=\int_0^3 2\pi x\bigl[(4x-x^2)-x\bigr],dx\\
&=2\pi\int_0^3 x(3x-x^2)\,dx
=2\pi\int_0^3(3x^2-x^3)\,dx\\
&=2\pi\left[x^3-\frac14 x^4\right]_0^3
=2\pi\left(\frac{27}{4}\right)=\boxed{\frac{27\pi}{2}}.
\end{aligned}
$$

> [!note] Sketch label
> The handwritten intersection label in item 6 appears to read $(3,1)$. The
> curves used in the work, $y=4x-x^2$ and $y=x$, actually meet at $(3,3)$
> (as well as the origin). The $x$-bound 3 and volume calculation are correct.

## 7

![[../assets/diagrams/ab_exam_1-shell-region-7.svg|Shell region 7]]

Analytic redraw of the region between $y=6x-2x^2$ and $y=x^2$, meeting at $(2,4)$. The marked vertical slice represents a cylindrical shell about $x=0$.

**Student work:**

$$
\begin{aligned}
V&=\int_0^2 2\pi x\bigl[(6x-2x^2)-x^2\bigr],dx\\
&=2\pi\int_0^2 x(6x-3x^2)\,dx
=6\pi\int_0^2(2x^2-x^3)\,dx\\
&=6\pi\left[\frac23 x^3-\frac14 x^4\right]_0^2
=6\pi\left(\frac43\right)=\boxed{8\pi}.
\end{aligned}
$$
