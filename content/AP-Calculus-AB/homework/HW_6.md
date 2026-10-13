# Homework 6 — trigonometric and implicit derivatives

Reviewed against all four handwritten pages. [[../assets/HW_6.pdf|Original homework]]. The textbook questions are absent. Expressions and original final answers are retained; substantive errors are labeled separately.

## Section 3.1 — question 64

$f(x)=x^2+x$, so the slope at $x$ is $2x+1$. A tangent passing through $(2,-3)$ satisfies

$$
f(x)+3=(2x+1)(x-2),\qquad
0=x^2-4x-5=(x-5)(x+1).
$$

Thus $x=-1,5$. The original tangent lines are $y=-x-1$ and $y=11x-25$.

## Section 3.3

### 14. Quotient rule

$$
\frac d{dt}\frac{\sin t}{1+\tan t}
=\frac{(1+\tan t)\cos t-\sin t\sec^2t}{(1+\tan t)^2}.
$$

### 16. Product rule

For $te^t\cot t$, the work gives

$$
\frac d{dt}(te^t\cot t)
=-te^t\csc^2t+\cot t\,(te^t+e^t).
$$

### 20. Proving the cosine derivative

$$
\frac d{dx}\cos x
=\lim_{h\to0}\frac{\cos(x+h)-\cos x}h
=\cos x\lim_{h\to0}\frac{\cos h-1}h
-\sin x\lim_{h\to0}\frac{\sin h}h
=-\sin x.
$$

The student expands $\cos(x+h)$ with the angle-addition identity before applying the two limits.

### 22. Tangent to $e^x\cos x$

$y'=e^x(-\sin x)+e^x\cos x$. At $(0,1)$ the slope is 1, so $y=x+1$.

### 44. Product of sine limits

$$
\lim_{x\to0}\frac{\sin3x\sin5x}{x^2}
=\lim_{x\to0}\frac{\sin3x}x\frac{\sin5x}x=3\cdot5=15.
$$

### 47. Rationalizing with a trigonometric identity

$$
\lim_{\theta\to0}\frac{\cos\theta-1}{2\theta^2}
=\lim_{\theta\to0}\frac{-\sin^2\theta}{2\theta^2(\cos\theta+1)}=-\frac14.
$$

## Section 3.4

| Question | Function | Recorded derivative |
| --- | --- | --- |
| 8 | $(1+x+x^2)^{99}$ | $99(1+x+x^2)^{98}(2x+1)$ |
| 12 | $\cos^2\theta$ | $-2\cos\theta\sin\theta$ |
| 18 | $(x^2+1)^3(x^2+2)^6$ | $(x^2+1)^3[6(x^2+2)^5(2x)]+(x^2+2)^6[3(x^2+1)^2(2x)]$ |
| 21 | $\sqrt{x/(x+1)}$ | $\tfrac12(x/(x+1))^{-1/2}[(x+1)-x]/(x+1)^2$ |
| 28 | $e^{t/(t-1)}$ | $e^{t/(t-1)}[(t-1)-t]/(t-1)^2$ |

> [!correction] Product-rule factor in question 18
> In the handwritten boxed result the first factor appears as $(x^2+1)$ rather than $(x^2+1)^3$. The preceding product-rule line retains the cube; the table records that complete factor.

### 42. Nested square roots

For $\sqrt{x+\sqrt{x+\sqrt x}}$, the student's chained derivative is

$$
\frac12\left(x+\sqrt{x+\sqrt x}\right)^{-1/2}
\left[1+\frac12(x+\sqrt x)^{-1/2}\left(1+\frac12x^{-1/2}\right)\right].
$$

### 45. A nested trigonometric expression

$y=\cos\sqrt{\sin(\tan\pi x)}$. The work gives

$$
y'=-\sin\sqrt{\sin(\tan\pi x)}\cdot\frac12[\sin(\tan\pi x)]^{-1/2}
\cdot\cos(\tan\pi x)\cdot\sec^2(\pi x)\cdot\pi.
$$

### 49. First and second derivatives

$y=\sqrt{1-\sec t}$. The original first derivative is

$$
y'=\frac12(1-\sec t)^{-1/2}(-\sec t\tan t).
$$

The second derivative is written in product-rule form:

$$
y''=\frac12(1-\sec t)^{-1/2}[-\sec t\sec^2t-\sec t\tan^2t]
-\sec t\tan t\left[\frac12\left(-\frac12\right)(1-\sec t)^{-3/2}(-\sec t\tan t)\right].
$$

These formulas apply where the real function is differentiable and its denominators are nonzero.

### 66. Short answers

(a) $-1$; (b) $-2$. The omitted prompt prevents further checking.

## Section 3.5

### 3. Differentiating $\sqrt x+\sqrt y=1$

(a) Implicit differentiation gives

$$
\frac1{2\sqrt x}+\frac{y'}{2\sqrt y}=0,\qquad
y'=-\frac{\sqrt y}{\sqrt x}.
$$

(b) Solve $\sqrt y=1-\sqrt x$, so $y=(1-\sqrt x)^2=x-2\sqrt x+1$. Differentiating gives $y'=1-1/\sqrt x$.

(c) The student substitutes into the implicit derivative, initially gets the wrong sign in scratch work, then ends with the checked result $1-1/\sqrt x$.

> [!note] Branch restriction
> The original equation requires $0\le x\le1$, with $\sqrt y=1-\sqrt x\ge0$. The derivative comparison applies for $0<x<1$.

### 19. Implicit trigonometric equation

The written equation is $\sin(xy)=\cos(x+y)$. The original work expands its right side as $\cos x\cos y+\sin x\sin y$ and records

$$
y'=\frac{-\cos x\sin y-\cos y\sin x-\sin x\cos y-\sin y\cos x}{\sin(xy)}.
$$

> [!correction] Angle identity and chain rule
> $\cos(x+y)=\cos x\cos y-\sin x\sin y$, and the derivative of $\sin(xy)$ is $\cos(xy)(y+xy')$. Differentiating the equation directly gives
> $$y'=\frac{-\sin(x+y)-y\cos(xy)}{x\cos(xy)+\sin(x+y)},$$
> where the denominator is nonzero. The original recorded formula above is preserved for comparison.

### 31. An implicit quartic curve

$$
2(x^2+y^2)^2=25(x^2-y^2).
$$

The work differentiates to

$$
4(x^2+y^2)(2x+2yy')=25(2x-2yy').
$$

Collecting terms gives

$$
y'=\frac{-8x^3-8xy^2+50x}{8x^2y+8y^3+50y}.
$$

At $(3,1)$ the original slope is $-9/13$.

> [!correction] Final denominator
> The handwritten collected denominator ends in $+50$; differentiation of $25(-y^2)$ supplies $50y$. This does not change the recorded slope at $y=1$.

### 43. Horizontal tangents on the same curve

Set the numerator $-8x^3-8xy^2+50x$ to zero. The written answers are $x=\pm5\sqrt3/4$ and $y=\pm5/4$ (all four sign combinations on the curve).

The student also expands the curve as

$$
2x^4+4x^2y^2+2y^4=25x^2-25y^2
$$

and records a real branch solved for $y$:

$$
y=\pm\frac{\sqrt{5\sqrt{16x^2+25}-4x^2-25}}2.
$$

Remark: the algebra of solving for $y$ was worked on scratch paper. No additional scratch pages are included.
