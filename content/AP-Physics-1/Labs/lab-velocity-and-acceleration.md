# Velocity and Acceleration Lab Report

James Ding · California Crosspoint Academy · AP Physics 1 · Mr. Yee · September 9, 2020.

## Data

### Table 1

| Time (s) | Position (m) |
| --- | --- |
| 2.1 | .075 |
| 2.15 | .102 |
| 2.2 | .129 |
| 2.25 | .156 |
| 2.3 | .182 |
| 2.35 | .209 |
| 2.4 | .236 |
| 2.45 | .262 |
| 2.5 | .289 |
| 2.55 | .315 |
| 2.6 | .341 |
| 2.65 | .368 |
| 2.7 | .394 |
| 2.75 | .42 |
| 2.8 | .446 |
| 2.85 | .472 |

### Table 2

| Time (s) | Position (m) | Velocity (m/s) |
| --- | --- | --- |
| .7 | .051 | .003 |
| .75 | .051 | .011 |
| .8 | .052 | .022 |
| .85 | .053 | .037 |
| .9 | .056 | .048 |
| .95 | .058 | .054 |
| 1 | .061 | .068 |
| 1.05 | .065 | .077 |
| 1.1 | .069 | .083 |
| 1.15 | .073 | .093 |
| 1.2 | .078 | .107 |
| 1.25 | .084 | .118 |
| 1.3 | .09 | .124 |
| 1.35 | .096 | .138 |
| 1.4 | .104 | .148 |
| 1.45 | .111 | .154 |

See [[data-velocity-and-acceleration|the spreadsheet]] for the original calculated quotient columns and additional graphs.

## Analysis: Part 1

![[AP-Physics-1/Labs/assets/physics-1-velocity-table1-position-time.svg|velocity table1 position time]]

Regenerated from all 16 recorded Table 1 positions. The fitted slope is the approximately constant velocity; no additional readings are supplied.

The reviewed numeric fit is

$$
x(t)\approx (0.529294\,\mathrm{m/s})t-1.035253\,\mathrm m.
$$

![[AP-Physics-1/Labs/assets/physics-1-velocity-table1-position-quotient.svg|velocity table1 position quotient]]

The original two series are regenerated from Table 1 on separate, correctly labeled axes. The red series remains the student’s position/time quotient, not a measured instantaneous velocity.

**Original analysis:** In Figure 1, the velocity has an increasing trend. We know this because we can calculate velocity using $v=\Delta d/\Delta t$. In Figure 2, velocity is graphed, and we can see that velocity is increasing. If velocity was constant, the position would be increasing at a constant rate of about $0.529\,\mathrm{m/s}$. We know this because of the slope in the position/time graph. If the velocity was not constant, then the velocity would be increasing in this situation.

> [!warning] Correction
> Figure 1 is nearly straight: position increases at approximately constant velocity. Figure 2's red points are $x/t$, not the slope $\Delta x/\Delta t$, so their increase does not show increasing velocity. The actual interval slopes are about $0.52$–$0.54\,\mathrm{m/s}$.

## Analysis: Part 2A

![[AP-Physics-1/Labs/assets/physics-1-velocity-table2-position-time-squared.svg|velocity table2 position time squared]]

Regenerated from Table 2 with a numeric squared-time axis. The source spreadsheet used equally spaced category labels; this corrected axis and fit do not alter the recorded positions.

**Original analysis:** The acceleration has an increasing trend. We can see in Figure 3, the acceleration trend is going up. We can calculate the trend using $a=v/t$. If the acceleration was constant, the acceleration would be about $0.0381\,\mathrm{m/s^2}$. We know this because on the first second, we can determine acceleration using $a=v/t$. If acceleration was not constant, then acceleration would be increasing over time in this situation.

> [!warning] Correction
> Figure 3 graphs position, not acceleration. Use $a=\Delta v/\Delta t$, not $v/t$ unless the initial velocity and time origin justify that special case. A numeric fit of position versus $t^2$ gives slope $0.03809\,\mathrm{m/s^2}$; that is not itself acceleration. The form $x=x_0+v_0t+\tfrac12at^2$ includes the initial-velocity term. The printed graph trendline instead uses category indices.

## Analysis: Part 2B

![[AP-Physics-1/Labs/assets/physics-1-velocity-table2-velocity-time.svg|velocity table2 velocity time]]

Regenerated from all 16 recorded velocities using time in seconds. The numeric slope is approximately 0.20415 m/s²; the source’s category-index equation remains recorded below.

**Original analysis:** The acceleration has an increasing trend because the velocity is increasing as shown in Figure 4. If acceleration was constant, it would still be about $0.0381\,\mathrm{m/s^2}$ (the same as Part 2A because it is the same problem). If acceleration is not constant, then it would be increasing over time in this situation (same as Part 2B).

> [!warning] Correction
> Increasing velocity means positive acceleration, not necessarily increasing acceleration. A numeric least-squares fit gives $v\approx0.20415t-0.13915$, with approximately constant acceleration $0.20415\,\mathrm{m/s^2}$. The chart's $0.0102x+0.00376$ is fitted to evenly spaced category numbers; dividing its slope by the $0.05\,\mathrm s$ interval gives approximately $0.204\,\mathrm{m/s^2}$.

## Original document

[Printable original](lab-velocity-and-acceleration.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
