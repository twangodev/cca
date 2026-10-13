# Chapter 3 — Vectors and projectile motion

October 3, 2020, 9:35 AM.

[[index|Physics notes]] · [[chapter-2|One-dimensional motion]] · [[chapter-4|Forces]]

> [!note] Reviewed transcription
> Reviewed against the complete one-page [[chapter-3.pdf|original]]. Its mathematical font corrupts subscripts, exponents, radicals, and fractions. Equations below use standard notation and an explicit sign convention rather than reproducing those broken glyphs.

## 3-1: Vectors and scalars

A **vector quantity** has magnitude and direction. A **scalar quantity** is described by a number and, where appropriate, units: mass, temperature, and time are examples.

## 3-2: Adding vectors graphically

In one dimension, signed arithmetic gives resultant displacement. In two dimensions, add vectors rather than adding their magnitudes:

$$
\vec D_{\mathrm{resultant}}=\vec D_1+\vec D_2+\vec D_3.
$$

- **Tail-to-tip method:** place the next vector's tail at the previous vector's tip.
- **Parallelogram method:** place both vectors at a shared starting point; the diagonal is the resultant.

## 3-3: Subtraction and multiplication by a scalar

A negative vector points in the opposite direction to the original vector. The source gives no additional worked example for scalar multiplication.

## 3-4: Components

$V_x$ and $V_y$ are signed scalar components along the coordinate axes. For an angle $\theta$ measured from the positive horizontal direction:

$$
V_x=V\cos\theta,\qquad V_y=V\sin\theta,
$$

$$
V=\sqrt{V_x^2+V_y^2},\qquad
\tan\theta=\frac{V_y}{V_x}.
$$

SOH CAH TOA and the Pythagorean theorem give these relations.

> [!tip] Direction
> The original uses $\tan^{-1}(V_y/V_x)$. Check the quadrant from the signs of both components; the ratio alone does not distinguish opposite directions. A two-argument inverse tangent, $\operatorname{atan2}(V_y,V_x)$, handles this.

## 3-5: Projectile motion

Assume no air resistance. This transcription takes **upward as positive**, so $a_y=-g$, with $g>0$. Horizontal acceleration is zero.

> [!correction] Coordinate notation and gravity
> The original uses $x$ for both vertical and horizontal calculations and writes “$+gt$.” Here vertical position is $y$ and gravitational acceleration is $-g$. This makes the original procedures consistent. See [OpenStax: projectile motion](https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion).

### Finding peak height

1. Use the vertical component to find the time when $v_y=0$:

   $$v_y=v_{0y}-gt,\qquad t_{\mathrm{peak}}=\frac{v_{0y}}g.$$

2. Substitute that time into the vertical position equation:

   $$y_{\mathrm{peak}}=y_0+v_{0y}t_{\mathrm{peak}}-\frac12gt_{\mathrm{peak}}^2.$$

### Finding total hang time

Solve the vertical position equation for the landing time:

$$
y_{\mathrm{landing}}=y_0+v_{0y}t-\frac12gt^2.
$$

If the chosen landing height is zero:

$$
0=-\frac12gt^2+v_{0y}t+y_0.
$$

Use the quadratic formula with coefficients $a=-g/2$, $b=v_{0y}$, $c=y_0$, and choose the physically relevant landing time. The quadratic coefficient $a$ here is not a new physical acceleration.

### Finding horizontal distance traveled

1. Find the flight time from vertical motion.
2. Substitute into horizontal motion:

   $$x=x_0+v_{0x}t.$$

The acceleration term vanishes because $a_x=0$.

> [!correction] Range versus path length
> The original calls this “total distance traveled.” It gives the horizontal displacement (range), not the length of the curved projectile path.

### Finding velocity after a given time

1. Find the vertical component: $v_y=v_{0y}-gt$.
2. Keep the horizontal component constant: $v_x=v_{0x}$.
3. Find magnitude: $v=\sqrt{v_x^2+v_y^2}$.
4. Find direction from $\tan\theta=v_y/v_x$, checking the quadrant.

The final answer gives magnitude and an angle relative to the horizontal. A downward-moving projectile has a direction **below** the horizontal, rather than always “above” as in the source's template.

## 3-6: Solving projectile problems

See the four procedures above.

## 3-7: Projectile motion is parabolic

“The title of this section explains this section very clearly.” This statement assumes the constant-gravity, no-air-resistance model above and a nonzero horizontal velocity.

## 3-8: Relative velocity

Original reminder: “Very similar to II” — use vector addition as in section 3-2. No separate worked relative-velocity problem appears in the source.
