# FRQs 7–8: Area and volume

Original completed source: [FRQ7-8.pdf](../../assets/FRQ7-8.pdf).

Related: [[../../classwork/solids-of-revolution|Solids of revolution]] and [[FRQ9-10-11|More area and volume practice]].

## FRQ 7: Parabolic region

The region is bounded by $y=x^2$ and $y=9$.

![[../../assets/diagrams/frq7-area-sketch.png|Student sketch of the region between the parabola and y equals 9]]

### (a) Area

**Question:** Find the area.

**Original work:**

$$
\int_{-3}^3(9-x^2)\,dx
=2\int_0^3(9-x^2)\,dx
=2\left[9x-\frac{x^3}{3}\right]_0^3
=2(27-9)=\boxed{36}.
$$

### (b) Revolution about the x-axis

**Question:** Find the generated volume.

![[../../assets/diagrams/frq7-revolution-sketch.png|Student sketch of the solid and its central gap]]

**Original work:**

$$
V=\pi\int_{-3}^3(9^2-x^4)\,dx
=2\pi\left[81x-\frac{x^5}{5}\right]_0^3
=2\pi\left(243-\frac{243}{5}\right)
=\boxed{\frac{1944\pi}{5}}.
$$

### (c) Revolution about a higher horizontal line

**Question:** A number $w>9$ makes the volume about $y=w$ equal the volume in (b). Write, without solving, an integral equation for $w$.

![[../../assets/diagrams/frq7-shifted-axis-sketch.png|Student sketch of rotation about an axis above the region]]

**Original answer:**

$$
\boxed{\pi\int_{-3}^3\left[(w-x^2)^2-(w-9)^2\right]dx=\frac{1944\pi}{5}}.
$$

## FRQ 8: Exponential and cosine region

Let $R$ be the first-quadrant region enclosed by $y=e^{-x^2}$, $y=1-\cos x$, and the $y$-axis.

![[../../assets/diagrams/frq8-region.png|Original first-quadrant region bounded by exponential and cosine curves]]

### (a) Area

**Question:** Find the area of $R$.

**Original work:** The curves intersect at approximately $(0.942,0.412)$, and

$$
\int_0^{0.942}\left[e^{-x^2}-(1-\cos x)\right]dx\approx\boxed{0.590962}.
$$

### (b) Revolution about the x-axis

**Question:** Find the generated volume.

**Original written setup and answer:**

$$
\int_0^{0.942}\left[(e^{-x^2})^2-(1-\cos x)^2\right]dx\approx1.74661.
$$

> [!warning] Correction: missing factor of pi
> The handwritten integral omits $\pi$, but the numerical answer includes it. With the unrounded intersection $a\approx0.941944$, the correct setup is
> $$V=\pi\int_0^a\left[e^{-2x^2}-(1-\cos x)^2\right]dx\approx1.746614.$$

### (c) Square cross sections

**Question:** $R$ is the base of a solid whose cross sections perpendicular to the $x$-axis are squares. Find its volume.

**Original work:**

$$
V=\int_0^{0.942}\left[e^{-x^2}-(1-\cos x)\right]^2dx\approx\boxed{0.461069}.
$$

> [!note] Numerical review
> Using the unrounded intersection gives $V\approx0.461064$. The original setup is correct; its last few decimal places differ slightly.
