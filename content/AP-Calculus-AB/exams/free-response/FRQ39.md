# FRQ 39: motion along the vertical axis

Reviewed against the single page of [[../../assets/FRQ39.pdf|the original worksheet]].

A particle moves on the $y$-axis with velocity

$$v(t)=\frac{e^{t-2}}{2t^2+3}-4,\qquad1\le t\le11.$$

At $t=1$ the particle is $3$ units above the origin.

## (a) When is the particle moving down?

**Original work:** Solve the velocity inequality and test $t=1$, which gives a negative value. The written interval is **$(0,8.34)$**.

> [!warning] Correction: respect the time domain
> The unique velocity zero on $[1,11]$ is $t_*\approx8.343795$. The particle moves down for $1\le t<t_*$, or on the open interior interval $(1,8.343795)$. Time $0$ is outside the given domain, and moving down requires $v<0$, not $v\le0$.

## (b) What is its position when farthest south?

**Original work:** A minimum occurs at approximately $t=8.34$, with boxed position **$-20.7717$**. An unfinished antiderivative/position line appears beside the answer.

**Reviewed completion of the position notation:**

$$y(t)=3+\int_1^t v(u)\,du.$$

Velocity changes from negative to positive at $t_*$, so the minimum position on $[1,11]$ is

$$y(t_*)\approx\boxed{-20.771724\text{ units}}.$$

The original numerical answer is correct.

## (c) When is the average velocity twice the instantaneous velocity on $[2,8]$?

**Original work:**

$$\bar v=\frac16\int_2^8v(t)\,dt\approx-3.281.$$

Set $2v(t)=\bar v$, so $v(t)\approx-1.64$. The original boxed time is

$$\boxed{t\approx7.6449}.$$

Using the unrounded average, $\bar v\approx-3.281272$, gives $t\approx7.644978$, consistent with the written answer.

## (d) Find total distance traveled on $[1,11]$.

**Original work:** An absolute-velocity integral is written with the absolute-value bars extending around the differential. Its final answer is **$49.302$**.

**Reviewed notation:**

$$
\int_1^{11}|v(t)|\,dt
=-\int_1^{t_*}v(t)\,dt+\int_{t_*}^{11}v(t)\,dt
\approx\boxed{49.302\text{ units}}.
$$

Related: [[FRQ37|speed, distance, and direction changes]].
