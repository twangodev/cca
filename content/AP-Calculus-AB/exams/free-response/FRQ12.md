---
title: FRQ 12 — Area and Square Cross Sections
---

# FRQ 12 — Area and Square Cross Sections

Original completed worksheet: [FRQ 12](../../assets/FRQ12.pdf).
Related: [[../../classwork/cylindrical-shells|Shell-method classwork]] and
[[../../classwork/solids-of-revolution|Washer-method classwork]].

![[../../assets/diagrams/ab_exam_1-frq12-region.svg|Frq12 region]]

Analytic redraw using the stated logarithm and line; the shaded region is $R$.

Let $R$ be the first-quadrant region bounded by the $x$-axis, $y=\ln x$, and
$y=5-x$.

## (a) Area

**Question:** Find the area of $R$.

**Student work:** The intersection is noted near $3.693$ (the handwritten digit in
the preliminary note is indistinct). The setup is

$$
A=\int_1^{3.693}\ln x\,dx+\int_{3.693}^{5}(5-x)\,dx.
$$

The recorded calculation is approximately $2.132+0.85$, with boxed area $2.98$.

> [!note] Numerical precision
> Let $b$ be the exact solution of $\ln b=5-b$. Then
> $b\approx3.693441359$ and $A\approx2.985804105$ square units. The recorded
> $2.98$ truncates the result; to the nearest hundredth it is $2.99$.

## (b) Square cross sections

**Question:** $R$ is the base of a solid whose cross sections perpendicular to the
$x$-axis are squares. Write, but do not evaluate, one or more integrals for its
volume.

**Student work:**

$$
V=\int_1^{2.693}(\ln x)^2\,dx+\int_{3.693}^{5}(5-x)^2\,dx.
$$

> [!warning] Correction to a bound
> The first upper bound is written as $2.693$ on the sheet. Both integrals must
> meet at the same intersection $b$:
> $$V=\int_1^b(\ln x)^2\,dx+\int_b^5(5-x)^2\,dx.$$

## (c) Horizontal area bisector

**Question:** The horizontal line $y=k$ divides $R$ into equal-area regions. Write,
but do not solve, an equation involving integrals whose solution gives $k$.

**Student work:**

$$
\frac{2.98}{2}=\int_0^k\bigl[(5-y)-e^y\bigr],dy.
$$

This uses the correct horizontal width: right boundary $x=5-y$ minus left
boundary $x=e^y$. For exact rather than rounded area, replace $2.98$ with $A$ from
part (a):

$$
\int_0^k(5-y-e^y)\,dy
=\frac12\left[\int_1^b\ln x\,dx+\int_b^5(5-x)\,dx\right].
$$
