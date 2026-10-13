# FRQ 41: Funnel volume and related rates

Original completed source: [FRQ41.pdf](../../assets/FRQ41.pdf).

The inside of a 10-inch-high funnel has circular cross sections. Its radius at height $h$ is

$$
r(h)=\frac{3+h^2}{20},\qquad 0\le h\le10,
$$

with both measurements in inches.

![[../../assets/diagrams/ab_exam_1-frq41-funnel.svg|Frq41 funnel]]

Schematic funnel profile generated from the stated radius relation. The arrows show radius $r$ at a variable height $h$; the displayed cross-section height is illustrative, not an additional numerical datum. The oval rim indicates the circular opening in perspective.

## (a) Average radius

**Question:** Find the average value of the radius.

**Original work:**

$$
\frac1{10}\int_0^{10}\frac{3+h^2}{20}\,dh
=\frac{109}{60}\approx1.816\text{ inches}.
$$

## (b) Volume

**Question:** Find the volume of the funnel.

**Original work:**

$$
V=\pi\int_0^{10}\left(\frac{3+h^2}{20}\right)^2dh
=\frac{2201\pi}{40}\approx173.494.
$$

> [!warning] Correction: exact numerator
> The setup and decimal approximation are correct, but the handwritten exact numerator is 2201. Expanding the integrand gives $V=(\pi/400)(90+2000+20000)=2209\pi/40\approx173.494$ cubic inches. Thus 2201 should be 2209.

## (c) Change in liquid height

**Question:** Liquid is draining. When $h=3$, the surface radius is decreasing at $1/5$ inch per second. Find $dh/dt$ at that instant.

The original crosses out an attempted volume calculation, then differentiates the radius relation:

$$
\frac{dr}{dt}=\frac1{20}\left(2h\frac{dh}{dt}\right),
\qquad -\frac15=\frac3{10}\frac{dh}{dt},
\qquad \boxed{\frac{dh}{dt}=-\frac23\text{ inches/second}}.
$$

The handwritten variable in this final calculation resembles $v$; it represents radius, so it is written as $r$ here.

Related: [[FRQ42|Draining a cylindrical coffeepot]].
