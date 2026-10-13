# Homework 5.2B — washer volumes

Original handwritten work by James Ding. The textbook prompts and complete axis descriptions are missing; preserve the written setups and sketches rather than reconstructing them. [Original two-page homework](../assets/HW5.2B.pdf).

## Page 1

### 8

$y=6-x^2$ meets $y=2$ at $x=\pm2$.

$$V=\pi\int_{-2}^2[(6-x^2)^2-2^2]dx=\pi\left[\frac{x^5}{5}-4x^3+32x\right]_{-2}^2=\frac{384\pi}{5}.$$

### 10

$x=2-y^2$, $x=y^4$. Intersections satisfy $2-y^2=y^4$, giving $y=\pm1$.

$$V=\pi\int_{-1}^1[(2-y^2)^2-(y^4)^2]dy=\pi\left[4y-\frac43y^3+\frac15y^5-\frac19y^9\right]_{-1}^1=\frac{248\pi}{45}.$$

### 12

Source labels: $y=x^3$, $y=1$, rotation line $y=-3$, and boundary $x=1$. Written work:

$$V=\pi\int_1^2[(x^3+3)^2-4^2]dx=\pi\int_1^2(x^6+6x^3-7)dx=\pi\left[\frac{x^7}{7}+\frac32x^4-7x\right]_1^2=\frac{471\pi}{14}.$$

The upper bound $2$ is in the integral, although not separately explained in the handwritten labels.

### 14

Source labels: $y=\cos x$, $y=\sin x$, and $x=\pi/4$.

$$V=\pi\int_0^{\pi/4}[(1+\cos x)^2-(1+\sin x)^2]dx.$$

The original expansion contains a $+2\sin x$ term, but the next antiderivative and final answer correspond to the correct negative sign:

$$V=\pi\left[\frac12\sin2x+2\sin x+2\cos x\right]_0^{\pi/4}=\pi\left(2\sqrt2-\frac32\right).$$

> [!warning] Intermediate correction
> Expanding the squared radii gives $\cos^2x-\sin^2x+2\cos x-2\sin x$. The original final answer is correct despite the intermediate sign error.

### 16

$$
\begin{aligned}
V&=\pi\int_0^1[(1+\sqrt y)^2-(1+y^2)^2]dy\\
&=\pi\int_0^1(-y^4-2y^2+y+2\sqrt y)dy\\
&=\pi\left[-\frac15y^5-\frac23y^3+\frac12y^2+\frac43y^{3/2}\right]_0^1=\frac{29\pi}{30}.
\end{aligned}
$$

### 18

$$
\begin{aligned}
V&=\pi\int_0^2[(4-1)^2-(2-1)^2]dy+\pi\int_2^4[(4-1)^2-(y-1)^2]dy\\
&=16\pi+\pi\left[-\frac{y^3}{3}+y^2+8y\right]_2^4\\
&=16\pi+\frac{28\pi}{3}=\frac{76\pi}{3}.
\end{aligned}
$$

## Page 2

### 32

Original numerical evaluations:

$$\text{(a)}\quad\pi\int_{-\pi/2}^{\pi/2}(\cos^2x)^2dx\approx3.7011.$$

$$\text{(b)}\quad\pi\int_{-\pi/2}^{\pi/2}[1-(1-\cos^2x)^2]dx\approx6.1685.$$

These equal $3\pi^2/8$ and $5\pi^2/8$, respectively.

### 34(a)

For $y=x^2$ and $x^2+y^2=1$, the source obtains $y=\sqrt{1-x^2}$ and

$$x^4+x^2-1=0,\qquad a=\sqrt{\frac{-1+\sqrt5}{2}}.$$

$$V=\pi\int_{-a}^{a}[(\sqrt{1-x^2})^2-(x^2)^2]dx\approx3.544.$$

### 34(b)

The source records $y=(-1+\sqrt5)/2$ and uses the shifted horizontal-axis setup

$$V=\pi\int_{(-1+\sqrt5)/2}^1(1-\sqrt y)^2dy+\pi\int_0^{(-1+\sqrt5)/2}y^2dy\approx0.995.$$

> [!warning] Setup uncertainty and correction
> The absent prompt does not identify the rotation axis. The written second radius-squared term is $y^2$, while the first uses a radius $1-\sqrt y$. If this is the same region rotated about $x=1$, the second term should instead be $(1-\sqrt y)^2-(1-\sqrt{1-y^2})^2$; the written setup cannot be treated as a verified volume for that rotation. The written integral evaluates to approximately $0.264407$, not $0.995$. Retain the original answer pending the actual prompt.

Related: [[HW5.2A.md|disk volumes]], [[HW5.2C.md|shifted-axis volume practice]].

## Original sketches and visual work

These crops preserve the source diagrams and any visual annotations that accompany the transcribed work. The printable PDF remains linked above.

![[../assets/diagrams/hw5-2b-problem-8-washer-region.jpg|problem 8 washer region]]

![[../assets/diagrams/hw5-2b-problem-14-trigonometric-washers.jpg|problem 14 trigonometric washers]]

![[../assets/diagrams/hw5-2b-problem-10-y-axis-washers.jpg|problem 10 y axis washers]]

![[../assets/diagrams/hw5-2b-problem-16-shifted-axis-region.jpg|problem 16 shifted axis region]]

![[../assets/diagrams/hw5-2b-problem-12-cubic-washers.jpg|problem 12 cubic washers]]

![[../assets/diagrams/hw5-2b-problem-18-piecewise-washers.jpg|problem 18 piecewise washers]]

