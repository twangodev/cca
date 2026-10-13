# Rolling Race Lab — revised report

AP Physics 1 · California Crosspoint High School · Mr. Darrell Yee.

This is the more complete report. [[lab-rolling-race|The earlier version]] shares the hypotheses, experiment, and original non-SI inertia values, but asks different discussion questions. Both versions' answers are preserved.

## Hypothesis

### 1. Small wood disk versus plastic hoop: which wins, and why? Explain without calculation

**Original answer:** I personally think the small wood disk. The hoop will have a higher moment of inertia, causing it to be harder to turn. Because of this, it will probably accelerate slower, causing it to—

*The sentence ends unfinished in both source versions.*

### 2. Small wood disk versus large wood disk: which wins, and why? Explain without calculation

**Original answer:** I personally think the small wooden disk because it is lighter. The lighter the object, the easier it would be to accelerate. The two objects probably have the same density.

## Experiment

**Question:** What were the race results?

| Race | Recorded result |
| --- | --- |
| Small disk vs. plastic hoop | Small disk |
| Small disk vs. large disk | Equal |

## Calculations

### 1. Calculate each moment of inertia in kg·m²

Small disk: $S$; hoop: $H$; large disk: $L$.

**Original work:**

$$I_S=\tfrac12mr^2=426.657\,\mathrm{g\,cm^2}=0.000042\,\mathrm{kg\,m^2}.$$

$$I_H=mr^2=778.799\,\mathrm{g\,cm^2}=0.000078\,\mathrm{kg\,m^2}.$$

$$I_L=\tfrac12mr^2=1664.2\,\mathrm{g\,cm^2}=0.000166\,\mathrm{kg\,m^2}.$$

> [!note] Precision review
> $1\,\mathrm{g\,cm^2}=10^{-7}\,\mathrm{kg\,m^2}$. The fuller conversions are $4.26657\times10^{-5}$, $7.78799\times10^{-5}$, and $1.6642\times10^{-4}\,\mathrm{kg\,m^2}$. The small-disk value in the original is truncated. Individual masses and radii are not recorded, so the starting numerical inertias cannot be independently checked.

### 2. Derive final velocity for each object

**Prompt:** Objects start at rest and travel the same distance. The one with greater final velocity must have had greater linear acceleration and taken less time. Determine a final-velocity formula for all three.

**Original work:**

$$mgh=\tfrac12mv^2+\tfrac12I\omega^2,\qquad \omega=\frac vr,$$

$$mgh=\tfrac12mv^2+\tfrac12I\frac{v^2}{r^2}.$$

For any object, in terms of $I$:

$$v=\sqrt{\frac{2ghmr^2}{mr^2+I}}.$$

Using the inertia coefficient $k$, where $I=kmr^2$:

$$v=\sqrt{\frac{2ghmr^2}{mr^2+kmr^2}}=\sqrt{\frac{2gh}{1+k}}.$$

These equations assume rolling without slipping and negligible energy loss.

## Discussion

### 1.a. The large disk has greater inertia. How does that affect its rolling compared with the small disk?

**Original answer:** It does not affect velocity. This is because $mr^2$ cancels out. Both have the same inertia coefficient.

### 1.b. How can the large disk still have the same linear acceleration?

**Original answer:** $mr^2$ cancels out, and both have the same inertia coefficient. Because the change in linear velocity is the same, so is linear acceleration.

> [!note] Clarification
> Uniform disks have $k=1/2$, so they have the same acceleration on the same ramp. Equal velocity change implies equal average acceleration only when the time interval is also equal.

### 2. Given two rolling objects, how could you predict the race winner without equations?

**Original answer:** Whichever has the greater moment of inertia (or greater inertia coefficient). You can tell by seeing which is harder to move.

> [!warning] Ordering correction
> With the same ramp and rolling assumptions, the **smaller** coefficient $k=I/(mr^2)$ wins. A uniform disk beats a thin hoop; both uniform disks tie regardless of their mass and radius. Comparing absolute $I$ alone is insufficient. [Rolling-motion reference](https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion).

### 3. Where would a block sliding with negligible friction place compared with the three rolling objects? Explain without equations

**Original answer:** The block comes first. All potential energy becomes linear kinetic energy. The other objects also roll, so some kinetic energy is rotational, leaving less for linear motion.

## Original document

[Printable original](lab-rolling-race-v2.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
