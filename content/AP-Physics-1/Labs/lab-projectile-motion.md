# Projectile Motion Lab

AP Physics 1 · California Crosspoint High School · Mr. Darrell Yee.

Use [PhET Projectile Motion](https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_en.html) to vary initial height, launch angle, speed, and other factors. Change initial variables and measure range and time in the air. The source calls this a “Flash program” although its linked address is the HTML simulation.

The original measurements and answers are retained. Review calculations below assume no air resistance and $g=9.8\,\mathrm{m/s^2}$ unless stated otherwise.

## Horizontal launch

### Investigation 1.1: horizontal launch speed versus time

Set launch angle to 0° and platform height to a nonzero value. Vary launch speed between 0 and 30 m/s, taking at least five points **including 0 m/s**. Record height, flight time, and range.

- Constant: nonzero cannon height.
- Variable: launch speed.
- Measurements: time and range.

Recorded cannon height: **5 m**.

| Launch speed (m/s) | Flight time (s) | Range (m) |
| --- | --- | --- |
| 5 | 1 | 5 |
| 10 | 1 | 10 |
| 15 | 1 | 15 |
| 20 | 1 | 20 |
| 25 | 1 | 25 |

> [!note] Unfinished requirement
> The requested 0 m/s trial is absent. No extra trial has been invented.

**Question:** How does horizontal velocity affect flight time?

**Original answer:** It does not affect time of flight at all. Flight time always remains the same.

**Question:** How does horizontal velocity affect range? If two balls launch from the same height with one twice the other's velocity, compare their ranges.

**Original answer:** Horizontal velocity directly translates to horizontal range. If Ball B launches at twice Ball A's velocity, B's final position (horizontal range) will be twice A's.

These answers apply to horizontal launch from the same height without drag.

### Investigation 2: height versus time

Set angle to 0° and fix horizontal speed. Use at least five heights; record flight time and range.

- Constants: launch speed and horizontal angle.
- Variable: nonzero height.
- Measurements: time and range.

Recorded speed: **15 m/s**; angle: **0°**.

| Cannon height (m) | Flight time (s) | Range (m) |
| --- | --- | --- |
| 5 | 1.01 | 15.14 |
| 8 | 1.28 | 19.16 |
| 10 | 1.43 | 21.42 |
| 13 | 1.63 | 24.42 |
| 15 | 1.75 | 26.23 |

**Question:** How does height affect flight time? Is the mathematical relation linear, quadratic, or cubic? Which kinematic equation explains it?

**Original answer:** Increasing height increases flight time. The relationship is quadratic. The best equation is $x=x_0+v_0t+at^2/2$. Because it contains $t^2$, the relationship is quadratic.

> [!warning] Dependent-variable correction
> For a horizontal launch, $h=gt^2/2$ is quadratic **in time**. Flight time as a function of height is $t=\sqrt{2h/g}$, a square-root relation.

**Question:** How does height affect range despite the same initial speed and angle? Explain.

**Original answer:** Cannon height is the independent variable; time depends on it. Horizontal range depends on time, and more time means greater range, so range depends on cannon height.

## Ground-level launch

### Investigation 3: angle versus time

Set initial height to 0. Vary angle and speed; round values to the nearest whole number. Use a calculator for velocity components.

- Constant: height.
- Variables: launch angle and speed.
- Measurements: time, peak height, and range.

**Original recorded table:**

| Case | Angle (°) | Launch speed (m/s) | Horizontal component (m/s) | Vertical component (m/s) | Flight time (s) | Peak height (m) | Range (m) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 30 | 30 | 26 | 10 | 3 | 11 | 80 |
| 2 | 35 | 26 | 21 | 10 | 3 | 11 | 65 |
| 3 | 70 | 16 | 5 | 10 | 3 | 12 | 17 |

> [!warning] Component calculation correction
> The vertical column should use $v_{0y}=v_0\sin\theta$. The three values are approximately 15.000, 14.913, and 15.035 m/s, each rounding to **15**, not 10. The horizontal values from $v_0\cos\theta$ agree with the recorded rounding. The measured flight times and heights are consistent with roughly 15 m/s upward speed.

#### Hang time

**Question:** Rank the cases by hang time.

**Original answer:** They are all the same.

**Question:** Which velocity component affects hang time?

**Original answer:** The vertical component.

**Question:** Use recorded component data to explain the results.

**Original answer:** All three vertical components are the same, so their flight times are the same.

The recorded whole-second times tie; the corrected unrounded components produce small differences.

#### Peak height

**Question:** Rank the cases by peak height.

**Original answer:** Case 3 has the largest recorded peak; Cases 1 and 2 have the same peak.

**Question:** Which velocity component affects peak height?

**Original answer:** The vertical component.

**Question:** Use recorded component data to explain the results.

**Original answer:** All vertical components are the same, but Case 3's peak is 1 m higher due to rounding. Without rounding it would be around 11.52 m, close to Case 1's 11.47 m.

> [!note] Review
> The components are only approximately equal. With $H=v_{0y}^2/(2g)$, the calculated heights are about 11.48, 11.35, and 11.53 m, consistent with the recorded whole-meter values. The originally listed 10 m/s components would not yield these heights.

#### Range

**Question:** Rank the cases by range.

**Original answer:** Case 1 > Case 2 > Case 3.

**Question:** Both components affect range. Explain each effect.

**Original answer:** The horizontal component never changes, but it determines distance traveled in a given time. The vertical component sets air time, which affects range. Both therefore affect range.

**Question:** Use recorded component data to explain the range results.

**Original answer:** Since vertical components are about the same, horizontal components determine the different ranges. Case 1 has the greatest horizontal component and range; Case 2 is between Cases 1 and 3; Case 3 has the least horizontal component and range.

### Investigation 4: mass

Set speed and angle constant and initial height to 0. Vary mass and record time and range.

Recorded initial speed: **15 m/s**; angle: **45°**.

| Mass (kg) | Flight time (s) | Range (m) |
| --- | --- | --- |
| 1 | 2.87 | 14.74 |
| 5 | 2.87 | 14.74 |
| 10 | 2.87 | 14.74 |
| 15 | 2.87 | 14.74 |
| 30 | 2.87 | 14.74 |

**Question:** How did mass affect time and range? Explain the physics.

**Original answer:** Without air resistance there is no change in the vertical component. With no change in vertical component, initial speed, and angle, the horizontal component remains constant too, so flight time and range remain constant.

> [!warning] Interpretation and setup discrepancy
> Mass does not change gravitational acceleration when drag is absent; vertical **velocity** still changes during flight. The equal readings show mass independence, but their values do not match the stated 15 m/s, 45°, zero-height setup: that ideal setup gives about **2.16 s** and **22.96 m**. The source does not establish which setting or measurement was wrong; retain its table rather than substituting calculated values.

## Vertical launch

### Investigation 5: hang time

Set angle to 90° and initial height to 0. Vary launch speed and record time to peak and total flight time.

| Launch speed (m/s) | Time to peak (s) | Flight time (s) |
| --- | --- | --- |
| 5 | 0.51 | 1.02 |
| 10 | 1.02 | 2.04 |
| 15 | 1.53 | 3.06 |
| 20 | 2.04 | 4.08 |
| 25 | 2.55 | 5.1 |

**Question:** Relate launch speed to time to peak. How can you easily estimate it? For example, how long for a vertical launch at 128 m/s?

**Original answer:** Greater launch velocity increases time to peak “in a quadratic manner.” Time depends on launch velocity. Use $t=v_0/g$, where $t$ is time to peak, $v_0$ is initial velocity, and $g$ is gravity. Rounding $g$ to about $10\,\mathrm{m/s^2}$ gives around 13 seconds for 128 m/s. Divide initial velocity by gravity.

> [!warning] Relationship correction
> The original equation and estimate are sound, but $t_{\rm peak}=v_0/g$ is **linear** in launch speed, not quadratic. [Projectile motion reference](https://openstax.org/books/college-physics-2e/pages/3-4-projectile-motion).

## Original document

[Printable original](lab-projectile-motion.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
