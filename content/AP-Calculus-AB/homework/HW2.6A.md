# Homework 2.6A — Implicit differentiation

Reviewed handwritten work, pages 1–2. The textbook's full instructions are absent; the equations, numbered calculations and diagrams below are present in the answer sheet. Related work: [[HW2.6B|Second derivatives and normals]].

## 8. $x^3-xy^2+y^3=1$

**Student work:** Differentiate implicitly:

$$
0=3x^2-(2xyy'+y^2)+3y^2y',\qquad
-3x^2+y^2=(-2xy+3y^2)y'.
$$

$$
\boxed{y'=\frac{-3x^2+y^2}{-2xy+3y^2}}.
$$

## 12. $\cos(xy)=1+\sin y$

**Student work:**

$$
-\sin(xy)(xy'+y)=\cos y\,y',\qquad
-y\sin(xy)=(\cos y+x\sin(xy))y'.
$$

The original boxed answer is $-y\sin(xy)/(\cos y+\sin(xy))$.

> [!correction]
> The final denominator dropped the factor $x$ that appears in the preceding line. The corrected derivative is
> $$y'=-\frac{y\sin(xy)}{\cos y+x\sin(xy)}.$$

## 16. $xy=\sqrt{x^2+y^2}$

**Student work:**

$$
xy'+y=\frac{x+yy'}{\sqrt{x^2+y^2}},
$$

$$
x\sqrt{x^2+y^2}\,y'+y\sqrt{x^2+y^2}=x+yy',
$$

$$
\boxed{y'=\frac{y\sqrt{x^2+y^2}-x}{y-x\sqrt{x^2+y^2}}}.
$$

## 20. $\tan(x-y)=y/(1+x^2)$

**Student work:**

$$
\sec^2(x-y)(1-y')=\frac{(1+x^2)y'-2xy}{(1+x^2)^2},
$$

$$
(1+x^2)^2\sec^2(x-y)+2xy
=\bigl((1+x^2)+(1+x^2)^2\sec^2(x-y)\bigr)y'.
$$

$$
\boxed{y'=\frac{(1+x^2)^2\sec^2(x-y)+2xy}{(1+x^2)+(1+x^2)^2\sec^2(x-y)}}.
$$

A crossed-out denominator is replaced by this boxed answer in the source.

## 26. $\sin(x+y)=2x-2y$

**Student work:**

$$
\cos(x+y)(1+y')=2-2y',\qquad
y'=\frac{2-\cos(x+y)}{\cos(x+y)+2}.
$$

At $(\pi,\pi)$, $y'=1/3$; the tangent line is

$$\boxed{y-\pi=\frac13(x-\pi)}.$$

## 29. $x^2+2xy+4y^2=12$

**Student work:**

$$
2x+2(xy'+y)+8yy'=0,\qquad
y'=\frac{-2x-2y}{2x+8y}.
$$

At $(2,1)$, the slope is $-1/2$:

$$\boxed{y-1=-\frac12(x-2)}.$$

## 30. $x^{2/3}+y^{2/3}=4$

**Student work:**

$$
\frac{2}{3\sqrt[3]{x}}+\frac{2}{3\sqrt[3]{y}}y'=0,\qquad
y'=-\frac{\sqrt[3]{y}}{\sqrt[3]{x}}.
$$

At $(-3\sqrt3,1)$, $y'=1/\sqrt3$:

$$\boxed{y-1=\frac1{\sqrt3}(x+3\sqrt3)}.$$

## 32. $y^2(y^2-4)=x^2(x^2-5)$

**Student work:** Product rule gives

$$
y^2(2yy')+(y^2-4)(2yy')=x^2(2x)+(x^2-5)(2x),
$$

$$y'=\frac{4x^3-10x}{4y^3-8y}.$$

The sheet then sets the slope to $0$ and gives the tangent $\boxed{y=-2}$. The corresponding point is not explicitly written; the full textbook instruction is missing.

## 34. $y^2=x^3+3x^2$

**(a) Student work:** $2yy'=3x^2+6x$, so $y'=(3x^2+6x)/(2y)$. At $(1,-2)$ the slope is $-9/4$:

$$\boxed{y+2=-\frac94(x-1)}.$$

**(b) Student work:** $3x^2+6x=x(3x+6)=0$ gives $x=0,-2$. The sheet excludes $x=0$ because the derivative formula is undefined there, and identifies the horizontal tangencies as

$$\boxed{(-2,2)\text{ and }(-2,-2)}.$$

> [!note]
> At the origin the displayed formula is $0/0$; this alone is not a general test for the absence of a tangent. Here $y=\pm x\sqrt{x+3}$ locally has branch slopes $\pm\sqrt3$ at the origin, so neither branch has a horizontal tangent there.

**(c) Reconstructed graph:**

![[../assets/diagrams/ab-home-7-hw26a-implicit-curve.svg|Implicit curve with horizontal and point tangents]]

Generated from $y^2=x^3+3x^2$, including the horizontal tangencies and the tangent at $(1,-2)$.

## Original pages

[[../assets/HW2.6A.pdf|Original handwritten pages (PDF)]]
