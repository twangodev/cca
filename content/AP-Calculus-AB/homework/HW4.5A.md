# Homework 4.5A — Substitution in indefinite integrals

Reviewed handwritten solutions by James Ding. The surviving algebra and boxed answers are preserved; substantive errors are labeled below. [[../assets/HW4.5A.pdf|Original two pages]].

## 10 — Trigonometric square root

$$\int\sin t\sqrt{1+\cos t}\,dt.$$

Let $u=1+\cos t$, $du=-\sin t\,dt$:

$$-\int\sqrt u\,du=-\frac23u^{3/2}+C=-\frac23(1+\cos t)^{3/2}+C.$$

## 12 — Scaled angle

For $\int\sec^2(2\theta)\,d\theta$, let $u=2\theta$, $d\theta=du/2$:

$$\frac12\int\sec^2u\,du=\frac12\tan(2\theta)+C.$$

## 14 — Polynomial substitution

For $\int y^2(4-y^3)^{2/3}\,dy$, let $u=4-y^3$, $du=-3y^2\,dy$:

$$-\frac13\int u^{2/3}\,du=-\frac15u^{5/3}+C=-\frac15(4-y^3)^{5/3}+C.$$

## 16 — Square-root angle

For $\int\frac{\sin\sqrt x}{\sqrt x}\,dx$, let $u=\sqrt x$, $dx=2\sqrt x\,du$:

$$\int2\sin u\,du=-2\cos\sqrt x+C.$$

The source's intermediate $2\cos u+C$ lacks a minus sign; the final boxed answer has the correct minus sign.

## 18 — Nested trigonometric function

For $\int\sin x\sin(\cos x)\,dx$, let $u=\cos x$, $du=-\sin x\,dx$:

$$-\int\sin u\,du=\cos u+C=\cos(\cos x)+C.$$

The source's isolated differential rearrangement misses the minus sign, but the subsequent integral and final answer use it correctly.

## 20 — Linear square root

For $\int x\sqrt{x+2}\,dx$, let $u=x+2$, $x=u-2$, $du=dx$:

$$\int(u-2)\sqrt u\,du=\int(u^{3/2}-2u^{1/2})\,du$$

$$=\frac25(x+2)^{5/2}-\frac43(x+2)^{3/2}+C.$$

## 22 — Reciprocal angle

For $\int\cos(\pi/x)x^{-2}\,dx$, let $u=\pi/x$, $du=-\pi x^{-2}\,dx$:

$$-\frac1\pi\int\cos u\,du=-\frac1\pi\sin(\pi/x)+C.$$

## 24 — Tangent square root

For $\int\frac1{\cos^2t\sqrt{1+\tan t}}\,dt$, let $u=1+\tan t$, $du=\sec^2t\,dt$:

$$\int u^{-1/2}\,du=2\sqrt{1+\tan t}+C.$$

## 26 — Trigonometric simplification

The source simplifies $\sec^2x/\tan^2x$ to $1/\sin^2x$ and boxes

$$\int\frac{\sec^2x}{\tan^2x}\,dx=-\cot^2x+C.$$

> [!warning] Correction
> Since $\int\csc^2x\,dx=-\cot x+C$, the exponent $2$ on the boxed cotangent must be removed.

## 28 — Quadratic times a square root

For $\int x^2\sqrt{2+x}\,dx$, let $u=2+x$, $x=u-2$:

$$\int(u-2)^2\sqrt u\,du=\int(u^{5/2}-4u^{3/2}+4u^{1/2})\,du.$$

Original boxed answer:

$$\frac27(2+x)^{7/2}-\frac85(2+x)^{5/2}+8(2+x)^{3/2}+C.$$

> [!warning] Coefficient correction
> The last coefficient should be $8/3$, because $\int4u^{1/2}\,du=(8/3)u^{3/2}$. Thus the corrected answer is
> $$\frac27(2+x)^{7/2}-\frac85(2+x)^{5/2}+\frac83(2+x)^{3/2}+C.$$

## 30 — Cubic times a square root

For $\int x^3\sqrt{x^2+1}\,dx$, let $u=x^2+1$, $x^2=u-1$, $du=2x\,dx$:

$$\frac12\int(u-1)\sqrt u\,du=\int\left(\frac12u^{3/2}-\frac12u^{1/2}\right)\,du$$

$$=\frac15(x^2+1)^{5/2}-\frac13(x^2+1)^{3/2}+C.$$
