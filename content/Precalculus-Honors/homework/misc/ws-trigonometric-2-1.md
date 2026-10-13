# Trigonometry worksheet 2 — questions 1–8

Continue with [[ws-trigonometric-2-2|questions 9–10]].

> [!note] Solution interval
> The original worksheet prompt is missing. The finite answer lists suggest $0\le\theta<2\pi$, but that interval is not written on this page. Corrections below state explicitly when they use it.

## 1. $\sec(\theta/2)=\cos(\theta/2)$

**Original work:** After subtracting, the work changes the argument to $\theta$:

$$\frac1{\cos\theta}-\cos\theta=0,\qquad1-\cos^2\theta=0,\qquad\cos^2\theta=1.$$

The boxed answer is $\boxed{0,\pi}$, checked using $\sec0=\cos0$ and $\sec\pi=\cos\pi$.

> [!warning] Half-angle correction
> Keep $\theta/2$ throughout: $\cos^2(\theta/2)=1$, hence $\theta=2\pi k$, $k\in\mathbb Z$. On $0\le\theta<2\pi$, the answer is only **0**. The original $\pi$ does not satisfy the original equation.

## 2. $2\sin(\theta/3)+\sqrt3=0$

**Student work:**

$$\sin\frac\theta3=-\frac{\sqrt3}{2},\qquad\frac\theta3=\frac{4\pi}3,\frac{5\pi}3,\qquad\theta=4\pi,5\pi.$$

The boxed conclusion is **“No solution.”**

> [!note] Interval qualification
> “No solution” is correct on $0\le\theta<2\pi$. Without an interval, solutions are $\theta=4\pi+6\pi k$ or $5\pi+6\pi k$.

## 3. $\tan3\theta+1=\sec3\theta$

**Original work:**

$$\frac{\sin3\theta+\cos3\theta}{\cos3\theta}=\frac1{\cos3\theta},\qquad\sin3\theta+\cos3\theta=1.$$

Squaring gives

$$\sin^23\theta+2\sin3\theta\cos3\theta+\cos^23\theta=1,$$

so $2\cos3\theta\sin3\theta=0$. The work lists candidates from $\cos3\theta=0$ as $\theta=\pi/6,\pi/2$, marking them extraneous, and candidates from $\sin3\theta=0$ as $\theta=0,\pi/3$, marking $\pi/3$ extraneous. The final box is $\boxed{\theta=0}$.

> [!warning] Missing-period correction
> $\cos3\theta=0$ is outside the original domain. With $\sin3\theta=0$, the original equation also requires $\cos3\theta=1$, so $\theta=2\pi k/3$. On $0\le\theta<2\pi$, the complete answer is **$0,2\pi/3,4\pi/3$**.

## 4. $1-2\sin\theta=\cos2\theta$

**Student work:**

$$
\begin{aligned}
1-2\sin\theta&=1-2\sin^2\theta,\\
\sin^2\theta-\sin\theta&=0,\\
\sin\theta(\sin\theta-1)&=0.
\end{aligned}
$$

From $\sin\theta=0$ or $1$, the written answer is $\boxed{\theta=0,\pi/2,\pi}$.

## 5. $\sin2\theta\cos\theta-\cos2\theta\sin\theta=\sqrt3/2$

**Student work:**

$$\sin(2\theta-\theta)=\frac{\sqrt3}{2},\qquad\sin\theta=\frac{\sqrt3}{2},\qquad\boxed{\theta=\frac\pi3,\frac{2\pi}3}.$$

## 6. $\tan(\theta/2)-\sin\theta=0$

**Student work:**

$$\frac{\sin\theta}{1+\cos\theta}=\sin\theta,$$

$$\sin\theta=\sin\theta+\sin\theta\cos\theta,\qquad\sin\theta\cos\theta=0.$$

Candidates are $0,\pi,\pi/2,3\pi/2$. The work correctly rejects $\pi$ as extraneous and boxes $\boxed{0,\pi/2,3\pi/2}$.

## 7. $\sin3\theta-\sin6\theta=0$

**Student work:**

$$
\begin{aligned}
2\cos\left(\frac{3\theta+6\theta}{2}\right)\sin\left(\frac{3\theta-6\theta}{2}\right)&=0,\\
-2\cos\left(\frac{9\theta}{2}\right)\sin\left(\frac{3\theta}{2}\right)&=0.
\end{aligned}
$$

The two branches give

$$\theta=\frac\pi9+\frac{2\pi k}{9},\qquad\theta=\frac{2\pi k}{3}.$$

The first branch is correctly listed above the box as $\pi/9,\pi/3,5\pi/9,7\pi/9,\pi,11\pi/9,13\pi/9,15\pi/9,17\pi/9$. The second gives $0,2\pi/3,4\pi/3$.

**Original final box**, in written order:

$$0,\frac\pi9,\frac\pi3,\frac{5\pi}3,\frac{2\pi}3,\frac{7\pi}9,\pi,\frac{11\pi}9,\frac{13\pi}9,\frac{15\pi}9,\frac{4\pi}3,\frac{17\pi}9.$$

> [!warning] Final-list correction
> The early $5\pi/3$ in that box should be **$5\pi/9$**, as the preceding branch calculation shows. $15\pi/9=5\pi/3$ already appears later.

## 8. $\cos2\theta-\cos4\theta=0$

**Student work:**

$$-2\sin\left(\frac{2\theta+4\theta}{2}\right)\sin\left(\frac{2\theta-4\theta}{2}\right)=0.$$

This gives $\sin3\theta=0$ or $\sin\theta=0$, hence the written final answer

$$\boxed{\theta=0,\frac\pi3,\frac{2\pi}3,\pi,\frac{4\pi}3,\frac{5\pi}3}.$$

## Crossed-out work for question 9

The bottom-middle section attempts $\sin\theta=\cos\theta+1/2$, then crosses out its work. Legible parts include squaring, a quadratic in $\cos\theta$, approximate trial angles near 1.146 and 2.717, and a crossed-out final pair near 1.146 and 3.565. The revised work is preserved in [[ws-trigonometric-2-2|question 9 on the next page]].

## Original work

[[../../assets/ws-trigonometric-2-1.jpg|Original photographed page]]
