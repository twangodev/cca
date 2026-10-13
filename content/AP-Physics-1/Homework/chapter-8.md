# Chapter 8 — rotation and angular momentum

[[AP-Physics-1/Homework/index|Homework index]] · [Original student submission](chapter-8.pdf)

> [!note] Source scope
> This is a transcription of the student submission. The assignment questions and many referenced diagrams are absent from the source; their wording has not been reconstructed. Numbering and original answers are preserved. Review callouts identify substantive corrections or limits.

## Question 1 — signs

| Referenced figure | Angular velocity $\omega$ | Angular acceleration $\alpha$ |
| --- | --- | --- |
| Left | Positive | Positive |
| Middle | Negative | Negative |
| Right | Negative | Positive |

The referenced figures are absent from the submission.

## Question 2 — reversal

**A.** $\omega=0$ at the instant the direction changes.

**B.** $\alpha$ is negative: acceleration toward the right causes clockwise motion.

## Question 3 — angular velocity and acceleration graphs

![[AP-Physics-1/Homework/assets/physics-1-angular-velocity-acceleration-schematics.svg|angular velocity acceleration schematics]]

Qualitative redraw of the two student sketches: constant positive angular velocity, a decrease, then a lower constant value; zero acceleration surrounding a negative pulse. The source uses different horizontal scales and supplies no transition times or magnitudes, so these are separate uncalibrated sketches.

The first sketch is $\omega$ versus time; the second is $\alpha$ versus time.

## Question 4 — radius ranking

$$
v=r\omega,\qquad r=\frac v\omega.
$$

$$
B>C=D=F>A=E.
$$

## Question 5 — rolling ball diameter

The ball travels fifteen circumferences:

$$
3.5\,\mathrm m=15\pi d,\qquad d=0.0742\,\mathrm m.
$$

## Question 6 — rotating wheel

### A — angular velocity

$$
\frac{2500\,\mathrm{rev}}{1\,\mathrm{min}}
\frac{2\pi\,\mathrm{rad}}{1\,\mathrm{rev}}
\frac{1\,\mathrm{min}}{60\,\mathrm s}
=261.799\,\mathrm{rad/s}.
$$

### B — tangential speed and radial acceleration

$$
v=r\omega=\frac d2\omega=45.8148\,\mathrm{m/s},
$$

$$
a_R=\omega^2r=\frac d2\omega^2=11994.3\,\mathrm{m/s^2}.
$$

## Question 7 — increasing rotation rate

$$
240\,\mathrm{rev/min}\approx25.13\,\mathrm{rad/s},
\qquad360\,\mathrm{rev/min}\approx37.69\,\mathrm{rad/s}.
$$

$$
\alpha=1.93\,\mathrm{rad/s^2},
\qquad \theta=\theta_0+\omega_0t+\frac12\alpha t^2,
\qquad \theta=204.116\,\mathrm{rad}.
$$

$$
\frac{204.116}{2\pi}=32.4861\,\mathrm{rev},
\qquad s=32.4861\pi d=33.6792\,\mathrm m.
$$

The source uses $d$ for both travel distance and diameter; $s$ above distinguishes travel distance. The initial conditions needed to recheck all numbers are not supplied.

## Question 8 — connected wheels

**A.** Their tangential accelerations are equal, but their angular accelerations need not be:

$$
a_S=a_L,\qquad a_S=r_S\alpha_S=0.2088\,\mathrm{m/s^2},
$$

$$
\alpha_L=\frac{a_L}{r_L}=0.8352\,\mathrm{rad/s^2}.
$$

**B.**

$$
65\,\mathrm{rev/min}=6.806\,\mathrm{rad/s},
\qquad \omega=\omega_0+\alpha t,
$$

$$
t=\frac{\omega-\omega_0}{\alpha}=8.14895\,\mathrm s.
$$

## Question 9 — net force versus net torque

**A.** No. One person pushes downward on the left end of a bar and another pulls upward on the right. Equal opposite forces give zero net force but a nonzero torque, so the bar rotates.

**B.** No. Force parallel to the lever arm can give nonzero net force but zero torque about the chosen pivot. The original says only perpendicular force causes torque; more precisely, only the perpendicular **component** contributes.

## Question 10 — hollow versus solid spheres

“I'd rather just knock on them to see if they are hollow.” Alternatively, spin both at the same speed; the original proposes that the one still spinning at the end is hollow because its mass is farther from the axis, making it harder to slow down.

> [!note] Comparison conditions
> For equal mass and radius, the hollow sphere has greater moment of inertia. A spin-down comparison also needs the same resisting torque; unequal friction would invalidate the proposed test.

## Question 11 — key masses on a beam

Let $M$ be the mass of a key:

$$
\tau_L=6(2Mg)=12Mg,\qquad
\tau_R=5(3Mg)=15Mg.
$$

Because the right torque is greater, the beam rotates clockwise. The distance units behind 6 and 5 are not supplied in the submission.

## Question 12 — rolling energy

$$
mgh=\frac12mv^2+\frac12kmr^2\omega^2,
$$

$$
gh=\frac12v^2+\frac12kv^2
=v^2\left(\frac12+\frac k2\right),
$$

$$
v=\sqrt{\frac{gh}{\tfrac12k+\tfrac12}}.
$$

Original statement: “$k$ is inversely related to $v$.” Ranking: $A=C>B>D$.

> [!tip] Relationship clarification
> Here $I=kmr^2$ and rolling without slipping gives $\omega=v/r$. Speed decreases as $k$ increases, but $v$ is proportional to $1/\sqrt{1+k}$, not directly to $1/k$.

## Question 13 — Earth's angular velocity

Earth's rotation makes the Sun appear to rise in the east and set in the west. Viewed from above the North Pole, Earth rotates counterclockwise, so its angular-velocity vector points north.

The viewing direction has been made explicit; “counterclockwise” alone depends on the observer.

## Question 14 — rolling kinetic energy

$$
K=\frac12mv^2+\frac12I\omega^2,
\qquad \omega=\frac vr,
$$

$$
K=\frac12mv^2+\frac12I\frac{v^2}{r^2}=55.647\,\mathrm J.
$$

## Question 15 — changing moment of inertia

### A — original working

$$
\frac{1\,\mathrm{rev}}{2\,\mathrm s}\frac{2\pi\,\mathrm{rad}}{\mathrm{rev}}
=3.141\,\mathrm{rad/s},
$$

$$
\frac{3\,\mathrm{rev}}{1\,\mathrm s}\frac{2\pi\,\mathrm{rad}}{\mathrm{rev}}
=18.849\,\mathrm{rad/s}.
$$

Original conclusion: “The net kinetic energy should remain the same.” Original result: $I_f=0.7665\,\mathrm{kg\,m^2}$.

> [!tip] Conservation correction
> For an isolated rotating system changing its mass distribution, **angular momentum** is conserved: $I_i\omega_i=I_f\omega_f$. Kinetic energy can change as internal work is done. The final rotation rate is six times the initial rate, so angular-momentum conservation would require $I_f=I_i/6$; the initial inertia is absent, so $0.7665\,\mathrm{kg\,m^2}$ cannot be independently verified. See [OpenStax, angular momentum and its conservation](https://openstax.org/books/college-physics/pages/10-5-angular-momentum-and-its-conservation).

## Question 16

$B=C>A>D$.

## Question 17 — right-hand-rule drawing

![[AP-Physics-1/Homework/assets/physics-1-right-hand-rule-student-diagrams.svg|right hand rule student diagrams]]

Schematic redraw of the three original disk views, page-view rotation arrows, dashed axes, and axial arrows (a: right; b: down; c: upper right). The missing question supplies no additional direction labels.

The three original rotation sketches and axial arrows are preserved.

## Question 18 — angular momentum comparison

$$
L=I\omega,\qquad L_1=\frac12mr_1^2\omega_1,
$$

$$
L_2=\frac12mr_2^2\omega_2
=\frac12m(2r_1)^2\left(\frac12\omega_1\right)
=mr_1^2\omega_1=2L_1.
$$

Two times as large.

## Question 19

**A.** $I=mr^2=0.936\,\mathrm{kg\,m^2}$.

**B.** $\tau=r_\perp F=0.24\,\mathrm{N\,m}$.

The source writes the torque unit as “nM”; it is normalized to newton-meters.

## Question 20 — stopping a rotating object

### A — original working

$$
10300\,\mathrm{rev/min}=1078.61\,\mathrm{rad/s},
\qquad \tau=I\alpha=\frac12mr^2\alpha,
$$

$$
\alpha=99.186\,\mathrm{rad/s^2},
\qquad \omega^2=\omega_0^2+2\alpha\theta.
$$

The source substitutes:

$$
0=1078.61^2+2(99.186)\theta,
\qquad \theta=5864\,\mathrm{rad}\approx933.402\,\mathrm{rev}.
$$

### B — stopping time

$$
\omega=\omega_0+\alpha t,\qquad t=10.87\,\mathrm s.
$$

> [!tip] Deceleration sign correction
> If initial rotation is positive, stopping acceleration must be negative: $\alpha=-99.186\,\mathrm{rad/s^2}$. The source's positive-sign substitution cannot give a positive stopping angle. Using the negative sign gives about $5864\,\mathrm{rad}$ and $10.87\,\mathrm s$, consistent with its stated magnitudes.
