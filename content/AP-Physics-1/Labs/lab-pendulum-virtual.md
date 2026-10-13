# Pendulum Lab

AP Physics 1 · California Crosspoint High School · Mr. Darrell Yee.

## Objective

Determine which factors affect a pendulum's period.

## 1. Hypothesis

**Question:** What factors do you anticipate will affect the period?

**Original answer:** Increasing mass and amplitude.

## 2. Data

Control trials hold mass, angle, and length constant. Cases 2–3 vary mass; 4–5 vary angle; 6–9 vary length.

| Case | Mass (kg) | Angle (°) | Length (m) | Time for 5 cycles (s) | Period (s) |
| --- | --- | --- | --- | --- | --- |
| Control: case 1, trial 1 | .200 | 45 | .25 | 5.31 | 1.062 |
| Control: case 1, trial 2 | .200 | 45 | .25 | 5.43 | 1.086 |
| Case 2 | .100 | 45 | .25 | 5.4 | 1.08 |
| Case 3 | .500 | 45 | .25 | 5.35 | 1.07 |
| Case 4 | .200 | 15 | .25 | 5.13 | 1.026 |
| Case 5 | .200 | 30 | .25 | 4.97 | .994 |
| Case 6 | .200 | 45 | .15 | 3.91 | .782 |
| Case 7 | .200 | 45 | .20 | 4.71 | .942 |
| Case 8 | .200 | 45 | .30 | 5.8 | 1.16 |
| Case 9 | .200 | 45 | .35 | 6.2 | 1.24 |

The source leaves “Average Period for Control (s)” blank. Its arithmetic mean is $(1.062+1.086)/2=1.074\,\mathrm s$, which appears later as the control graph point.

## 3. Results and discussion

### a.i. What affects the period? Do results support the hypothesis?

**Original answer:** No. Mass does not have an effect on the pendulum. Only length affects the period.

> [!note] Qualification
> The ideal simple-pendulum period does not depend on bob mass. The approximation $T=2\pi\sqrt{L/g}$ applies to small amplitudes; period increases at larger amplitudes. These trials include 45°, so “only length” is too broad. [Pendulum reference](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums).

### a.ii. Do the results agree with $T=2\pi\sqrt{L/g}$? Explain

**Original answer:** Yes. As we can see in the equation, the only variable terms are length. Greater length means greater period. Cases 2–5 are relatively similar. From Case 6 to Case 9, length increases, causing period to increase.

The comparison assumes constant $g$ and the small-angle model. The differing measured times are retained.

### b.i. Plot period squared versus length for the averaged control and four length cases; label quantities and units

![[AP-Physics-1/Labs/assets/physics-1-pendulum-points-reviewed.svg|pendulum points reviewed]]

Recorded plot coordinates are redrawn in blue; the red cross separately marks the corrected squared control period. The source’s other plotted values were rounded.

| Length (m) | Original plotted y | Reviewed $T^2$ (s²) |
| --- | --- | --- |
| 0.15 | 0.6115 | 0.611524 |
| 0.20 | 0.8874 | 0.887364 |
| 0.25 | 1.074 | 1.153476 |
| 0.30 | 1.3456 | 1.3456 |
| 0.35 | 1.5376 | 1.5376 |

> [!warning] Control-point correction
> The original graph uses the unsquared mean period $1.074$ at $L=0.25\,\mathrm m$. The required ordinate is $(1.074)^2=1.153476\,\mathrm{s^2}$. The correct axes are length in meters and period squared in seconds squared.

### b.ii. Draw a best-fit line and label its slope

![[AP-Physics-1/Labs/assets/physics-1-pendulum-fits-reviewed.svg|pendulum fits reviewed]]

The dashed line reproduces the student’s stated equation. The solid line uses the five squared periods from the recorded timing data; the original and reviewed datasets are shown separately. No new measurements or error bars are introduced.

Original line: $y=4.62078x-0.059672$.

A numeric fit using the corrected five $T^2$ values is $T^2\approx4.620776L-0.0480812$. Because the corrected point lies at the mean length of this symmetric five-point set, its correction changes the intercept, not the least-squares slope.

### b.iii. Use the slope to find gravitational acceleration; show work

**Original work:**

$$T=2\pi\sqrt{\frac Lg},\qquad T^2=\frac{4\pi^2L}{g}.$$

Because length is the input, write it as $y=mx+b$, with $b$ irrelevant as only the slope is used.

$$
T^2=\frac{4\pi^2}{g}L,\qquad m=\frac{4\pi^2}{g},\qquad
4.62078=\frac{4\pi^2}{g},\qquad g=8.54367\,\mathrm{m/s^2}.
$$

> [!note] Model review
> The slope calculation is correct for the recorded fit. A nonzero intercept remains useful as a sign of possible systematic error; it is not physically meaningless. The 45° length trials also fall outside the best small-angle regime, so their fitted $g$ is an estimate under an approximation.

### b.iv. Find percent error using $9.8\,\mathrm{m/s^2}$ as the actual value; show work

**Original work:**

$$E=\frac{|g_A-g_E|}{g_A},\qquad E=\frac{|9.8-8.54|}{9.8}=0.1285=12.85\%.$$

Using the unrounded fitted $8.543677$ gives approximately 12.82%; the original 12.85% uses the rounded $8.54$.

## Original document

[Printable original](lab-pendulum-virtual.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
