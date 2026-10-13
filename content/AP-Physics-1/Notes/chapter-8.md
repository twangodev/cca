# Chapter 8 — Rotational motion

January 25, 2021, 8:47 AM.

[[index|Physics notes]] · [[chapter-6|Work and energy]] · [[chapter-11|Oscillations and waves]]

> [!note] Reviewed transcription
> Reviewed against the complete one-page [[chapter-8.pdf|original]]. Many mathematical glyphs are damaged in the PDF itself. Standard notation below restores the identifiable relations; the ambiguous satellite row is retained as an uncertainty rather than guessed.

## I. Angular quantities

The **axis of rotation** is the line about which the points of a rigid body rotate. A **radian** is the angle subtended by an arc whose length equals the radius:

$$\theta=\frac{\ell}{r},\qquad360^\circ=2\pi\,\mathrm{rad}.$$

| Quantity | Average | Instantaneous |
| --- | --- | --- |
| Angular velocity | $\bar\omega=\Delta\theta/\Delta t$ | $\omega=\lim_{\Delta t\to0}\Delta\theta/\Delta t$ |
| Angular acceleration | $\bar\alpha=\Delta\omega/\Delta t$ | $\alpha=\lim_{\Delta t\to0}\Delta\omega/\Delta t$ |

For a point a distance $r$ from a fixed axis:

$$v=r\omega,\qquad a_c=\frac{v^2}{r}=\omega^2r,\qquad a_t=r\alpha.$$

The source calls $a_c$ “rotational acceleration”; this is specifically the **radial/centripetal acceleration**, distinct from tangential acceleration.

## II. Constant angular acceleration

Use radians in these angular equations.

| Angular | Corresponding linear |
| --- | --- |
| $\omega=\omega_0+\alpha t$ | $v=v_0+at$ |
| $\theta=\theta_0+\omega_0t+\frac12\alpha t^2$ | $x=x_0+v_0t+\frac12at^2$ |
| $\omega^2=\omega_0^2+2\alpha(\theta-\theta_0)$ | $v^2=v_0^2+2a(x-x_0)$ |
| $\bar\omega=(\omega+\omega_0)/2$ | $\bar v=(v+v_0)/2$ |

> [!correction] Displacement in the squared-velocity equations
> The original omits initial-position terms in the third row. Use angular or linear **displacement**, or set the corresponding initial position to zero explicitly. The last row is an average, not the instantaneous final velocity.

## III. Rolling without slipping

For a rolling wheel:

$$v_{\mathrm{center}}=r\omega.$$

## IV. Torque

The **lever arm** is the perpendicular distance from the rotation axis to the force's line of action. Torque magnitude is:

$$\tau=rF_\perp=rF\sin\theta.$$

Its direction follows $\vec\tau=\vec r\times\vec F$. Here $\theta$ is the angle between $\vec r$ and $\vec F$. See [OpenStax: torque](https://openstax.org/books/university-physics-volume-1/pages/10-6-torque).

## V. Rotational dynamics and inertia

For a point mass at fixed radius, $I=mr^2$, giving $\tau=mr^2\alpha$. For a rigid body rotating about a fixed axis:

$$\sum\tau=I\alpha.$$

## VI. Solving rotational-dynamics problems

This heading appears in the source without further notes or a worked example.

## VII. Rotational kinetic energy

$$K_{\mathrm{rotation}}=\frac12I\omega^2.$$

For an object that translates and rotates:

$$K_{\mathrm{total}}=\frac12mv_{\mathrm{center}}^2+\frac12I_{\mathrm{center}}\omega^2.$$

For constant torque acting through angular displacement:

$$W=\tau\,\Delta\theta.$$

## VIII. Angular momentum and conservation

Total angular momentum about a chosen origin remains constant when net **external torque** about that origin is zero.

## IX. Vector direction

The **right-hand rule** gives the direction of angular velocity: curl the right-hand fingers in the rotation direction; the thumb points along $\vec\omega$.

For rotation about a suitable fixed symmetry axis:

$$L=I\omega.$$

For a particle about an origin:

$$\vec L=\vec r\times m\vec v.$$

For constant net torque:

$$\Delta\vec L=\vec\tau_{\mathrm{net}}\Delta t.$$

> [!correction] Angular momentum is not linear momentum
> The source's damaged line appears to equate $I\omega$, $mv$, and $\tau\Delta t$. $mv$ is **linear** momentum; angular impulse equals the **change** in angular momentum. See [OpenStax: angular momentum](https://openstax.org/books/university-physics-volume-1/pages/11-2-angular-momentum).

## Arc length and units

$$\ell=r\theta=\pi d\frac{\theta_{\mathrm{degrees}}}{360^\circ}.$$

| Quantity | Unit |
| --- | --- |
| Angular velocity $\omega$ | $\mathrm{rad/s}$ |
| Angular acceleration $\alpha$ | $\mathrm{rad/s^2}$ |
| Torque $\tau$ | $\mathrm{N\,m}$ |
| Moment of inertia $I$ | $\mathrm{kg\,m^2}$ |

## Moment of inertia table

The original heading says “Momentum of Inertia”; the quantity is **moment of inertia**.

| Object | Axis | Variables | Moment of inertia |
| --- | --- | --- | --- |
| Thin hoop | Central axis perpendicular to hoop's plane | Radius $r$ | $mr^2$ |
| Hoop/cylindrical shell, source's diameter row | Central diameter; source includes axial width | Radius $r$, width $w$ | $\frac12mr^2+\frac1{12}mw^2$ |
| Solid cylinder | Central longitudinal axis | Radius $r$ | $\frac12mr^2$ |
| Hollow cylinder | Central longitudinal axis | Inner radius $r_1$, outer radius $r_2$ | $\frac12m(r_1^2+r_2^2)$ |
| Uniform solid sphere | Through center | Radius $r$ | $\frac25mr^2$ |
| Long uniform rod | Through center, perpendicular to rod | Length $\ell$ | $\frac1{12}m\ell^2$ |
| Long uniform rod | Through end, perpendicular to rod | Length $\ell$ | $\frac13m\ell^2$ |
| Rectangular thin plate | Through center, perpendicular to plate | Length $\ell$, width $w$ | $\frac1{12}m(\ell^2+w^2)$ |
| “Satellite” | Source says “Through end” | Source says “Radius: $r$” | Printed as a damaged $mr^{\dots}$ expression; not reliably readable |

> [!clarification] Shape and axis matter
> The source's second row includes $mw^2/12$ even though it is labeled “thin hoop.” That extra term applies when axial width is included (a thin cylindrical shell); an ideal planar hoop has $w=0$. The satellite row lacks enough geometry and readable notation to choose a formula. See [OpenStax: calculating moments of inertia](https://openstax.org/books/university-physics-volume-1/pages/10-5-calculating-moments-of-inertia).

## Linear–angular relations

| Linear | Quantity | Angular | Relation |
| --- | --- | --- | --- |
| Arc displacement $s$ | Displacement | $\theta$ | $s=r\theta$ |
| Tangential speed $v$ | Velocity | $\omega$ | $v=r\omega$ |
| Tangential acceleration $a_t$ | Acceleration | $\alpha$ | $a_t=r\alpha$ |
