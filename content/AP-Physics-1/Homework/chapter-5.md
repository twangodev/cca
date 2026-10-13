# Chapter 5 — circular motion and gravitation

[[AP-Physics-1/Homework/index|Homework index]] · [Original student submission](chapter-5.pdf)

> [!note] Source scope
> This is a transcription of the student submission. The assignment questions and many referenced diagrams are absent from the source; their wording has not been reconstructed. Numbering and original answers are preserved. Review callouts identify substantive corrections or limits.

## Question 1 — gentler curve

Original answer begins: “No, the acceleration will not remain the same.” A gentler curve has a larger radius. With constant speed, larger radius gives smaller centripetal acceleration:

$$
a_R=\frac{v^2}{r}.
$$

## Question 2 — weightlessness on a Ferris wheel

Original result: approximately $10.9\,\mathrm{rev/min}$. At the top, apparent weightlessness requires $F_N=0$, so gravity provides the centripetal force:

$$
a_R=g=\frac{v^2}{r},\qquad
r=\frac d2,\qquad v\approx8.57\,\mathrm{m/s}.
$$

$$
v=\frac{C}{T}=\frac{\pi d}{T},\qquad
T\approx5.49,\qquad f=\frac1T\approx0.181\,\mathrm{rev/s}.
$$

Multiplying by $60\,\mathrm{s/min}$ gives approximately $10.9\,\mathrm{rev/min}$.

![[AP-Physics-1/Homework/assets/physics_2-chapter-5-ferris-wheel-weightlessness.svg]]

*Redraw of the original top-of-wheel sketch, including its upward normal-force arrow. At the limiting weightless speed used above, $F_N=0$, so that arrow has zero magnitude; it depicts the force direction, not a nonzero force in that limit.*

> [!tip] Unit correction
> The original labels $T$ as “rounds/T.” A period is a duration: here approximately $5.49\,\mathrm{s}$.

## Question 3 — tube exit

![[AP-Physics-1/Homework/assets/physics_2-chapter-5-tube-exit.svg]]

*Vector redraw of the curved tube and the original straight tangent exit path (top view).*

The original drawing shows a straight tangent after the ball exits the curved horizontal tube.

## Question 4 — ranking

Using $\Sigma F_R=ma_R$:

$$
3>1=4>2.
$$

## Question 5 — lowest point of a vertical circle

![[AP-Physics-1/Homework/assets/physics_2-chapter-5-bottom-circle-tension.svg]]

*Schematic redraw of the original: tension is toward the center, weight downward. Arrow lengths are schematic rather than measured forces.*

At the lowest point, tension must exceed weight because the net force points toward the center:

$$
T-mg=\frac{mv^2}{r}>0.
$$

The original says the tension must be “greater than the mass”; the comparison is with **weight**, a force.

## Question 6 — maximum speed

Original working uses $\Sigma F=ma_R=mv^2/r$, with $\Sigma F=75\,\mathrm N$, $m=0.45\,\mathrm{kg}$ and $r=1.3\,\mathrm m$.

Original result: $14.71\,\mathrm{m/s^2}$.

> [!tip] Units and force clarification
> The calculated **speed** is $\sqrt{75(1.3)/0.45}\approx14.72\,\mathrm{m/s}$. This treats $75\,\mathrm N$ as net inward force. If it instead denotes string tension in a vertical circle, gravity must be included; the question is absent.

## Question 7 — friction supplies centripetal force

![[AP-Physics-1/Homework/assets/physics_2-chapter-5-friction-circular-motion.svg]]

*Force-direction redraw: normal force upward, weight downward, static friction horizontally toward the center.*

Original derivation:

$$
F_{\mathrm{fr}}\leq\mu_sF_N,\qquad
F_{\mathrm{fr}}=\frac{mv^2}{r},
$$

$$
\mu_sF_N\geq\frac{mv^2}{r},\qquad
\frac{r\mu_sF_N}{m}\geq v^2.
$$

Using $F_N=mg$ and equality at the maximum:

$$
v_{\max}=\sqrt{\mu_sgr}.
$$

> [!tip] Force correction
> The original briefly writes $F_N=ma$. Here the vertical normal force is $mg$, while horizontal static friction supplies the radial acceleration.

## Question 8 — apple and Earth

**A. Original answer:** Yes, the apple exerts a force on Earth, “just that it's extremely small and not visible to us.”

**B. Original explanation:** In an Earth-fixed reference frame, Earth's motion is not visible. Earth's mass is nearly $4\times10^{22}$ times the mass of a typical $150\,\mathrm g$ apple. The source concludes: “Because the mass is larger, the force is going to be greater.”

> [!tip] Correction — equal forces, different accelerations
> Apple and Earth exert equal-magnitude gravitational forces on each other. Earth's much larger mass makes its acceleration much smaller, $a=F/m$; it does not receive a smaller force. See [OpenStax, Newton's third law](https://openstax.org/books/college-physics/pages/4-4-newtons-third-law-of-motion-symmetry-in-forces).

## Question 9 — elevator forces

### A

![[AP-Physics-1/Homework/assets/physics_2-chapter-5-elevator-forces.svg]]

*Schematic force directions; magnitudes depend on the acceleration, as recorded in the four-case table below.*

### B — four cases

The four cases below transcribe the source panel’s force comparisons; $F_N$ points upward and $mg$ downward in each case.

| Elevator motion | Original force comparison |
| --- | --- |
| Downward at constant speed | $F_N=mg$ |
| Accelerating downward | $F_N<mg$ |
| Accelerating upward | $F_N>mg$ |
| Upward at constant speed | $F_N=mg$ |

## Question 10 — halving separation

$$
F=G\frac{m_1m_2}{r^2},\qquad
F'=G\frac{m_1m_2}{(0.5r)^2}
=4G\frac{m_1m_2}{r^2}=4F.
$$

The gravitational force is four times as large for unchanged masses and half the center-to-center separation.

## Question 11 — field sketch

![[AP-Physics-1/Homework/assets/physics_2-chapter-5-gravitational-field.svg]]

*Faithful redraw of the original inward gravitational-field arrows. Positions and arrow lengths are schematic, not measured field strengths.*

Every arrow in the original, including the bottom-row arrows, points toward the central mass.

> [!note] Field direction
> A gravitational field around an isolated spherical mass points **toward** the mass everywhere outside it. The original drawing follows this rule, including its bottom row. See [OpenStax, Newton's universal law of gravitation](https://openstax.org/books/college-physics/pages/6-5-newtons-universal-law-of-gravitation).

## Question 12 — Kepler's second law

Original explanation: equal areas of sectors are swept in equal periods of time. Farther from the Sun, the arc traveled in that time is smaller; closer to the Sun, it is larger, indicating a change in speed. One intervening sentence in the source says the arc is smaller “if the distance is smaller,” contradicting the surrounding explanation.

> [!tip] Clarification
> Equal areas are swept in equal times along an orbit, which is generally an ellipse, rather than necessarily a circle. Orbital speed is greater near the Sun and smaller farther away. The contradictory “distance is smaller” sentence should read **distance is larger**. See [NASA, Kepler's laws](https://science.nasa.gov/solar-system/orbits-and-keplers-laws/).
