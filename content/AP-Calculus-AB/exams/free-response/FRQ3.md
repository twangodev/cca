# FRQ 3: differentiation and related rates

Reviewed against the single page of [[../../assets/FRQ3.pdf|the original worksheet]]. Original answers are preserved, with substantive corrections labeled below.

## 1. A bomber's sighting angle

A bombardier sights a target on the ground directly ahead. The bomber flies $2$ miles above the ground at $240$ mph. How fast must the sighting instrument turn when the angle between the bomber's path and the line of sight is $30^\circ$?

![[../../assets/diagrams/ab-exam-2-bomber-triangle.svg|Bomber sighting triangle with altitude and speed]]

Generated dimensioned schematic of the original triangle, with the sighting angle $\theta$, horizontal distance $x$, 2-mile altitude, and approach speed 240 mph.

**Original work:** Let $x$ be the horizontal distance to the target and $\theta$ the sighting angle.

$$\tan\theta=\frac2x,\qquad \tan30^\circ=\frac2x\implies x=2\sqrt3.$$

Differentiating gives

$$\sec^2\theta\frac{d\theta}{dt}=-2x^{-2}\frac{dx}{dt}.$$

The work substitutes $dx/dt=-240$ but drops that negative sign in the next fraction. The boxed original answer is **$30$ degrees/hour**.

> [!warning] Correction: angular units and the distance sign
> $$\frac{d\theta}{dt}=\frac{-2(-240)}{(2\sqrt3)^2\sec^2(\pi/6)}=30\text{ radians/hour}.$$
> The angle increases as the bomber approaches the target. Trigonometric differentiation uses radians, so $30$ is a radian rate, not a degree rate. Equivalently, the instrument turns at $\frac1{120}\text{ rad/s}$, or approximately $1718.87^\circ/\text{hour}$.

## 2. A draining conical funnel

Water runs out of a conical funnel at $1\text{ in}^3/\text{s}$. The funnel has radius $4$ inches and altitude $8$ inches. Find the rate at which the water level drops when it is $2$ inches from the top.

![[../../assets/diagrams/ab-exam-2-funnel.svg|Conical funnel dimensions and water depth]]

Generated schematic using the stated radius 4 in and altitude 8 in. A water level 2 in below the top gives $h=6$ in; similar triangles give $r/h=4/8$.

**Original work:** Similar triangles give

$$\frac48=\frac rh,\qquad r=\frac h2.$$

Consequently,

$$V=\frac13\pi r^2h=\frac\pi{12}h^3,\qquad \frac{dV}{dt}=\frac\pi4h^2\frac{dh}{dt}.$$

At $h=6$, the original substitution uses $dV/dt=1$ and concludes

$$\boxed{\frac{dh}{dt}=\frac1{9\pi}\text{ in/s}}.$$

> [!warning] Correction: draining decreases volume and height
> The signed rate is $dV/dt=-1$, giving $dh/dt=-1/(9\pi)\text{ in/s}$. The **rate of dropping**, expressed as a positive magnitude, is $1/(9\pi)\text{ in/s}$. The original boxed magnitude is correct, but the signed derivative is negative.

## 3. Vertical lines joining points with parallel tangents

Find the vertical lines meeting

$$y=x^3+2x^2-4x+5\quad\text{and}\quad3y=2x^3+9x^2-3x-3$$

at points where the respective tangents are parallel.

**Original work:** The slopes are

$$y_1'=3x^2+4x-4,\qquad 3y_2'=6x^2+18x-3,\qquad y_2'=2x^2+6x-1.$$

Equating them,

$$
3x^2+4x-4=2x^2+6x-1
\implies x^2-2x-3=0
\implies(x-3)(x+1)=0.
$$

The original final answers are the vertical lines

$$\boxed{x=-1\quad\text{and}\quad x=3}.$$

Related: [[FRQ40|implicit differentiation and tangents]].
