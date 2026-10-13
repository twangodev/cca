# FRQ 37: a particle with exponential-trigonometric velocity

Reviewed against the single page of [[../../assets/FRQ37.pdf|the original worksheet]].

For $0\le t\le6$, a particle moves along the $x$-axis with

$$v(t)=2\sin\left(e^{t/4}\right)+1,\qquad x(0)=2.$$

Its position function is not explicitly given.

> [!warning] Correction to the printed acceleration
> The source prints $a(t)=\tfrac12e^{t/4}(e^{t/4})$, omitting the cosine. Differentiating the given velocity yields
> $$a(t)=v'(t)=\frac12e^{t/4}\cos\left(e^{t/4}\right).$$
> The velocity model is used consistently in the reviewed computations below. The student's negative acceleration evaluation also indicates that the intended formula included a cosine.

## (a) Is speed increasing or decreasing at $t=5.5$? Explain.

**Original work:**

$$v(5.5)\approx-0.453,\qquad a(5.5)\approx-1.2585.$$

Original explanation: “Speed is increasing, as it's increasingly speeding up in the negative direction.”

> [!warning] Correction to the acceleration decimal
> With the derivative of the velocity, $a(5.5)\approx-1.358511$. The original conclusion remains correct: velocity and acceleration have the same negative sign, so speed increases.

## (b) Find average velocity on $[0,6]$.

**Original work:**

$$\frac16\int_0^6\left[2\sin\left(e^{t/4}\right)+1\right]\,dt\approx\boxed{1.949}.$$

## (c) Find total distance traveled on $[0,6]$.

**Original work:**

$$\int_0^6|v(t)|\,dt\approx\boxed{12.573}.$$

## (d) Find position when the particle changes direction.

The prompt states that there is exactly one direction change on $[0,6]$.

**Original work:**

$$2\sin\left(e^{t/4}\right)+1=0.$$

The written turning time is approximately **$5.188$**, followed by an integral from $0$ to that time and a boxed value approximately **$14.1547$**. The integral line does not explicitly add the initial position $2$.

> [!warning] Correction: turning time and position
> On this interval, the zero occurs at $e^{t/4}=7\pi/6$, so
> $$t_*=4\ln(7\pi/6)\approx5.195522.$$
> The position includes the initial value:
> $$x(t_*)=2+\int_0^{t_*}v(t)\,dt\approx2+12.134770=\boxed{14.134770}.$$
> The original turning time and final decimal are inaccurate; the displayed integral alone represents displacement rather than position.

Related: [[FRQ39|another particle-motion problem]], [[FRQ27-28|velocity tables]].
