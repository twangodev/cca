# 2018 review: free-response working

[[AP-Physics-1/Review/index|Review archive]] · [Original student answer sheet](2018-review-frq.pdf)

> [!note] Scope of this record
> These are the student’s recorded answers and working, not an official answer key. The source contains no question prompts. Original choices and reasoning are preserved; substantive corrections are labeled separately. References to unprovided graphs, circuits, or choices cannot be fully checked from this answer sheet alone.

## 1. Spacecraft in a circular orbit

**A. Original force diagram:**

![[AP-Physics-1/Review/assets/physics-1-spacecraft-gravity.svg|spacecraft gravity]]

Vector redraw of the original circular orbit, orbital radius R, and inward gravitational force on the spacecraft. No orbital scale is supplied.

Gravity points toward Earth’s center.

**B.I. Original derivation, with notation cleaned:**

$$
v=\frac{2\pi R}{T},\qquad F=ma_R=\frac{mv^2}{R},\qquad v=\sqrt{\frac{FR}{m}},
$$

$$
\sqrt{\frac{FR}{m}}=\frac{2\pi R}{T},\qquad
T=\frac{2\pi R}{\sqrt{FR/m}}.
$$

The source uses a lowercase $g$ for the gravitational constant in $F=gM_Em/R^2$. Using the conventional symbol $G$:

$$
F=\frac{GM_Em}{R^2},\qquad
T=\frac{2\pi R}{\sqrt{GM_E/R}}=2\pi\sqrt{\frac{R^3}{GM_E}}.
$$

**B.II. Original answer:** Equal. Spacecraft mass $m$ cancels from the period expression, so it has no effect in this approximation.

**C. Original answer:** Since $v=2\pi R/T$, increasing radius increases velocity.

> [!correction] Period also changes with orbital radius
> For circular gravitational orbits around the same Earth, $T$ is not fixed. The speed is $v=\sqrt{GM_E/R}$, so a larger radius gives a **smaller** orbital speed. See [OpenStax: satellites and Kepler’s laws](https://openstax.org/books/college-physics-ap-courses-2e/pages/6-6-satellites-and-keplers-laws-an-argument-for-simplicity).

## 2. Resistivity of dough

**A.I. Original linearization:**

$$
y=mx,\qquad R=\frac{\rho L}{A},\qquad RA=\rho L.
$$

Plot $RA$ vertically and $L$ horizontally. The slope is $\rho$.

**A.II. Original plot:**

![[AP-Physics-1/Review/assets/physics-1-dough-resistivity-schematic.svg|dough resistivity schematic]]

Schematic redraw of the student’s RA-versus-L graph. The four dots reproduce approximate positions read from the grid; their original measurement table is absent. The straight line represents the student’s stated approximate slope 0.4 Ω·m, not a new fit to recovered measurements.

**A.III. Original result:** Slope $=2/5$. The source calls the dough’s “resistance” approximately $0.4\,\Omega\cdot\mathrm m$.

> [!correction] Resistivity units
> This slope estimates **resistivity**, $\rho\approx0.4\,\Omega\cdot\mathrm m$, rather than resistance. Resistance has units $\Omega$.

**B. Original answer:** No. The resistivity of the dough itself will not change. The source then says “wire resistivity changes because of the cross-sectional area.”

> [!correction] Geometry changes resistance
> For the same material at the same temperature, changing cross-sectional area changes $R=\rho L/A$, not the material’s resistivity $\rho$. See [OpenStax: resistivity and resistance](https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance).

**C. Original experiment:** Use a thermometer, meter stick or calipers, a controllable heating/cooling surface, a constant power source, and a lightbulb. Make dough wires with the same length and cross-sectional area. Heat or cool each to a specified temperature and record it. Connect each wire to the source and bulb. A brighter bulb suggests lower dough resistance; a dimmer bulb suggests higher resistance.

> [!note] Measurement limitation
> Bulb brightness is a qualitative indicator whose interpretation depends on the circuit and source. To quantify resistance, measure the dough’s own potential difference and series current; keep dimensions and source conditions controlled.

## 3. Torque slowing a rotating object

**A.I. Original angular-velocity graph:**

![[AP-Physics-1/Review/assets/physics-1-constant-torque-angular-velocity.svg|constant torque angular velocity]]

Qualitative redraw of the student’s linear decrease from ω₀ to zero at t₁.

It falls linearly from $\omega_0$ at $t=0$ to zero at $t=t_1$.

**A.II. Original angular-acceleration graph:**

![[AP-Physics-1/Review/assets/physics-1-constant-angular-acceleration.svg|constant angular acceleration]]

Qualitative redraw of the student’s constant negative angular acceleration. Its magnitude is not supplied.

It is a constant negative value.

**B. Original derivation:**

$$
\alpha=\frac{\Delta\omega}{\Delta t}=-\frac{\omega_0}{t_1},\qquad
\sum\tau=I\alpha,
$$

$$
I=\frac{\sum\tau}{\alpha}
 =\frac{\tau_0}{-\omega_0/t_1}
 =-\frac{t_1\tau_0}{\omega_0}.
$$

> [!correction] Torque sign versus magnitude
> $I$ must be positive. The final expression is valid if $\tau_0$ is the **signed negative** torque. If $\tau_0$ denotes the positive torque magnitude, use $\sum\tau=-\tau_0$, giving $I=t_1\tau_0/\omega_0$.

**C.I. Original modified angular-velocity graph:**

![[AP-Physics-1/Review/assets/physics-1-changing-torque-angular-velocity.svg|changing torque angular velocity]]

Qualitative redraw of the student’s straight decrease through t₁/2 followed by a flattening curve that remains positive at t₁. No post-midpoint torque formula is supplied, so the curve is a schematic, not an inferred equation.

It matches the initial straight-line decrease through $t_1/2$, then flattens and remains positive at $t_1$.

**C.II. Original modified angular-acceleration graph:**

![[AP-Physics-1/Review/assets/physics-1-changing-angular-acceleration.svg|changing angular acceleration]]

Qualitative redraw of the student’s constant negative angular acceleration until t₁/2, then an increase toward zero. No magnitude or post-midpoint function is supplied.

It is initially constant and negative, then approaches zero after $t_1/2$.

**D. Original answer:** Equation 2 better represents the torque because it contains $t+\frac12t_1$, which the source interprets as time after the midpoint. Equation 1 contains $t-\frac12t_1$, interpreted as before the midpoint.

> [!correction] Shifted time needs the actual equation
> $t-\frac12t_1$ measures elapsed time **since** the midpoint and is positive after it; $t+\frac12t_1$ does not by itself mean “after the midpoint.” Neither complete candidate equation is included, so the choice of equation 2 cannot be certified.

## 4. Traveling transverse wave

**A.I. Original velocity arrows:**

![[AP-Physics-1/Review/assets/physics-1-wave-velocity-arrows.svg|wave velocity arrows]]

Velocity-arrow schematic preserving P at a trough with v = 0 and Q at the descending equilibrium crossing with upward velocity. The horizontal arrow preserves rightward wave propagation.

P is at a trough and labeled $v=0$. Q has an upward arrow. The wave travels right.

**A.II. Original acceleration arrows:**

![[AP-Physics-1/Review/assets/physics-1-wave-acceleration-arrows.svg|wave acceleration arrows]]

Acceleration-arrow schematic preserving the upward acceleration at trough P and zero acceleration at equilibrium point Q. The wave travels right.

P has an upward acceleration arrow; Q is labeled $a=0$ at equilibrium.

**B.I. Original statement:** At $t=T/4$, the wave translates right by “1 unit.”

![[AP-Physics-1/Review/assets/physics-1-translated-wave-profile.svg|translated wave profile]]

Regenerated profile from the visible 8 cm amplitude, 24 cm wavelength, and trough at x = 0; the original marked dots, rightward direction, and open endpoint are preserved. This reproduces the supplied drawing; it does not invent an absent initial profile.

The drawn wave has amplitude $8\,\mathrm{cm}$ and wavelength $24\,\mathrm{cm}$.

> [!note] Interpreting the translation
> For a right-traveling wave, one quarter-period corresponds to $\lambda/4$, or $6\,\mathrm{cm}$ for the wavelength drawn here. The source does not define the “unit” in its sentence.

**B.II. Original marked-point drawing:**

![[AP-Physics-1/Review/assets/physics-1-marked-wave-point.svg|marked wave point]]

Regenerated profile from the visible 8 cm amplitude, 24 cm wavelength, and trough at x = 0; the original marked dots, rightward direction, and open endpoint are preserved. P is marked at the descending equilibrium crossing x = 18 cm.

**C. Original arithmetic:**

$$
(8\,\mathrm{cm}\times2\,\mathrm{cm})\times2\,\mathrm{cm}=32\,\mathrm{cm}.
$$

> [!correction] Dimensional inconsistency
> Multiplying three lengths gives volume units, not length. The written result $32\,\mathrm{cm}$ cannot follow from that expression. The missing question is needed to identify the intended quantity; no replacement solution is inferred from the arithmetic alone.

## 5. Mass–spring period

**A. Original calculation:**

$$
T=2\pi\sqrt{\frac{m}{k}},\qquad
T_{PQ}=2\pi\sqrt{\frac{3m}{k}},\qquad
T_P=2\pi\sqrt{\frac{m}{k}},
$$

$$
\frac{T_{PQ}}{T_P}=\sqrt3.
$$

**B. Original answer:** Equal. The source says total system energy stays constant once the block is dropped and uses $W=\frac12kA^2$ to conclude $k$ and $A$ remain constant.

> [!note] The event being compared is missing
> For an ideal oscillator, energy measured relative to its equilibrium is $E=\frac12kA^2$. Energy conservation during later motion does not by itself establish that amplitude stays the same across adding or dropping another block; the collision, new equilibrium, and comparison conditions matter. The question is absent, so the “equal” answer remains unverified.
