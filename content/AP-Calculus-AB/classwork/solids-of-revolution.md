---
title: Solids of Revolution
description: Ten washer-method setups for rotating regions bounded by a line and a parabola.
---

# Solids of Revolution

Original completed sheet: [Solids of revolution classwork](../assets/CW5.2.pdf).
Related: [[../exams/derivative-practice|Derivative exam practice]] and
[[../assignments|Assignments]].

## Regions and axes

![[../assets/diagrams/ab_exam_1-washer-regions.svg|Washer regions]]

Analytic redraw of the three original regions, with their boundary curves and rectangle vertices.

The rectangle has vertices $A=(0,0)$, $B=(2,0)$, $C=(2,4)$, and $D=(0,4)$.
The line is $y=2x$, and the parabola is $y=x^2$.

| Region | Vertical description | Horizontal description |
| --- | --- | --- |
| I | $2x\le y\le4$ | $0\le x\le y/2$ |
| II | $x^2\le y\le2x$ | $y/2\le x\le\sqrt y$ |
| III | $0\le y\le x^2$ | $\sqrt y\le x\le2$ |

The corresponding bounds are $0\le x\le2$ and $0\le y\le4$.
For washers, use $V=\pi\int(R^2-r^2)$ with radii measured from the axis of rotation.

## Integral setups

The numbering follows the original classwork. Setups below clarify the
handwritten work; crossed-out alternatives are retained in the linked sheet.

### 1. Rotate I about CD

The axis is $y=4$. Vertical slices form disks:

$$
V=\pi\int_0^2(4-2x)^2\,dx.
$$

### 2. Rotate I about AD

The axis is $x=0$. Horizontal slices form disks:

$$
V=\pi\int_0^4\left(\frac y2\right)^2\,dy.
$$

The sheet also attempts an $x$-integral using these $y$-bounds. The disk radius
$y/2$ and bounds $0$ to $4$ belong together in the horizontal-slice form above.

### 3. Rotate I about x = −1

Use outer radius $y/2+1$ and inner radius $1$:

$$
V=\pi\int_0^4\left[\left(\frac y2+1\right)^2-1\right]\,dy.
$$

> [!note] Clarified setup
> The handwritten alternative mixes $x$ and $y$ and has crossed-out terms.
> This version uses horizontal washers with both radii expressed in $y$.

### 4. Rotate II about BC

The axis is $x=2$. A horizontal washer has outer radius $2-y/2$ and inner
radius $2-\sqrt y$:

$$
V=\pi\int_0^4\left[\left(2-\frac y2\right)^2-(2-\sqrt y)^2\right]\,dy.
$$

This is a clarified washer setup; the sheet's partially crossed-out expression
does not consistently identify both radii.

### 5. Rotate II about CD

The axis is $y=4$:

$$
V=\pi\int_0^2\left[(4-x^2)^2-(4-2x)^2\right]\,dx.
$$

### 6. Rotate II about x = 4

$$
V=\pi\int_0^4\left[\left(4-\frac y2\right)^2-(4-\sqrt y)^2\right]\,dy.
$$

### 7. Rotate III about AB

The axis is $y=0$:

$$
V=\pi\int_0^2(x^2)^2\,dx.
$$

### 8. Rotate III about BC

The axis is $x=2$:

$$
V=\pi\int_0^4(2-\sqrt y)^2\,dy.
$$

### 9. Rotate III about CD

The axis is $y=4$:

$$
V=\pi\int_0^2\left[4^2-(4-x^2)^2\right]\,dx.
$$

### 10. Rotate I and II together about x = −2

The combined region is $0\le x\le\sqrt y$ for $0\le y\le4$.
Use outer radius $2+\sqrt y$ and inner radius $2$:

$$
V=\pi\int_0^4\left[(2+\sqrt y)^2-2^2\right]\,dy.
$$
