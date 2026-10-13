# Rolling Race Lab — earlier report

AP Physics 1 · California Crosspoint High School · Mr. Darrell Yee.

The two hypothesis questions and their answers, including the unfinished first answer, and the experimental results are identical to [[lab-rolling-race-v2#hypothesis|the revised report's hypotheses]] and [[lab-rolling-race-v2#experiment|experiment]]. They are transcribed there once. This page preserves the earlier version's calculations and different discussion answers.

## Calculations

### 1. Calculate the moments of inertia of all three objects

Small disk: $S$; hoop: $H$; large disk: $L$.

**Original work:**

$$I_S=\tfrac12mr^2=426.657\,\mathrm{g\,cm^2},$$

$$I_H=mr^2=778.799\,\mathrm{g\,cm^2},$$

$$I_L=\tfrac12mr^2=1664.2\,\mathrm{g\,cm^2}.$$

The earlier version does not convert units. See [[lab-rolling-race-v2#calculations|the revised calculation]] for SI values and the missing mass/radius limitation.

### 2. Determine final-velocity formulas

**Prompt:** Objects start from rest and travel the same distance. Greater final velocity means greater linear acceleration and shorter travel time. Determine a formula for all three objects.

Required data recorded: mass, radius, moment of inertia, and height.

**Original work:**

$$
\begin{aligned}
mgh&=\tfrac12mv^2+\tfrac12I\omega^2,\\
\omega&=v/r,\\
mgh&=\tfrac12mv^2+\tfrac12I(v^2/r^2),\\
v&=\sqrt{\frac{2ghmr^2}{mr^2+I}}.
\end{aligned}
$$

## Discussion

### 1. What role does moment of inertia play in the race?

**Original answer:** The greater the moment of inertia, the less the final velocity. Final velocity is inversely related to moment of inertia in the equation.

> [!note] Qualification
> Compare $I/(mr^2)$, not absolute $I$, when mass and radius differ. Even for fixed $m,r$, the formula is not the simple inverse proportionality $v\propto1/I$.

### 2. How can the large disk have greater inertia but the same linear acceleration?

**Original answer:** In both equations, mass and radius cancel, leaving only $\sqrt{2\times9.8}$. The moment-of-inertia equation is simply $\tfrac12mr^2$.

> [!warning] Formula correction
> Substituting $I=\tfrac12mr^2$ gives $v=\sqrt{4gh/3}$, not $\sqrt{2\times9.8}$. Height remains in the expression.

### 3. Given three objects, how could you determine the winner?

**Original answer:** Calculate final velocity. The greatest final velocity (that is, the greatest change in linear acceleration) would win.

> [!note] Wording correction
> Under the stated constant-ramp, rest-start conditions, higher final velocity corresponds to greater constant linear acceleration, not a “change in acceleration.”

### 4. How would a block sliding down a frictionless ramp of the same dimensions compare? Explain without equations

**Original answer:** With no friction, the block slides at the same speed as any other object of the same dimensions. Their kinetic energies are the same, and rotational kinetic energy must be zero because no friction causes turning.

> [!warning] Correction
> The sliding block beats the rolling disks and hoop: it puts all its lost gravitational energy into translation. The rollers retain some as rotation. The revised report corrects this answer. [Rolling-motion reference](https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion).

## Original document

[Printable original](lab-rolling-race.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
