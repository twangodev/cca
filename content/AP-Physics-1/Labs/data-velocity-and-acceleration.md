# Velocity and acceleration — spreadsheet data

Companion to [[lab-velocity-and-acceleration|Velocity and Acceleration Lab Report]]. The headings below retain the original spreadsheet labels, even where the calculation under a label is incorrect.

## Table 1

| Time (s) | Position (m) | Original “velocity” (m/s) |
| --- | --- | --- |
| 2.1 | .075 | 0.03571428571 |
| 2.15 | .102 | 0.04744186047 |
| 2.2 | .129 | 0.05863636364 |
| 2.25 | .156 | 0.06933333333 |
| 2.3 | .182 | 0.07913043478 |
| 2.35 | .209 | 0.08893617021 |
| 2.4 | .236 | 0.09833333333 |
| 2.45 | .262 | 0.1069387755 |
| 2.5 | .289 | 0.1156 |
| 2.55 | .315 | 0.1235294118 |
| 2.6 | .341 | 0.1311538462 |
| 2.65 | .368 | 0.1388679245 |
| 2.7 | .394 | 0.1459259259 |
| 2.75 | .42 | 0.1527272727 |
| 2.8 | .446 | 0.1592857143 |
| 2.85 | .472 | 0.1656140351 |

![[assets/physics-3-velocity-table1-position-and-quotient.svg]]

Both original series, regenerated from Table 1 on separate unit-labeled panels. The original “velocity” series is the quotient $x/t$, not the slope of position versus time.

![[assets/physics-3-velocity-table1-position-time.svg]]

Table 1 position readings and the original rounded fit, regenerated as a numeric time plot.

Original position fit: $x=0.529t-1.04$.

> [!warning] Calculation correction
> The “velocity” column contains $x/t$, not $\Delta x/\Delta t$. The nearly straight position–time graph has a velocity of about $0.529\,\mathrm{m/s}$; the increasing quotient does not establish acceleration.

## Table 2

| Time (s) | Position (m) | Velocity (m/s) | Original “acceleration” (m/s²) |
| --- | --- | --- | --- |
| .7 | .051 | .003 | 0.004285714286 |
| .75 | .051 | .011 | 0.01466666667 |
| .8 | .052 | .022 | 0.0275 |
| .85 | .053 | .037 | 0.04352941176 |
| .9 | .056 | .048 | 0.05333333333 |
| .95 | .058 | .054 | 0.05684210526 |
| 1 | .061 | .068 | 0.068 |
| 1.05 | .065 | .077 | 0.07333333333 |
| 1.1 | .069 | .083 | 0.07545454545 |
| 1.15 | .073 | .093 | 0.08086956522 |
| 1.2 | .078 | .107 | 0.08916666667 |
| 1.25 | .084 | .118 | 0.0944 |
| 1.3 | .09 | .124 | 0.09538461538 |
| 1.35 | .096 | .138 | 0.1022222222 |
| 1.4 | .104 | .148 | 0.1057142857 |
| 1.45 | .111 | .154 | 0.1062068966 |

![[assets/physics-3-velocity-table2-combined-quotients.svg]]

All three original Table 2 series, regenerated in separate panels so each has the appropriate units. The third remains the recorded $v/t$ quotient, not measured acceleration.

![[assets/physics-3-velocity-table2-velocity-categorical.svg]]

Faithful reconstruction of the original category-index chart. The fit uses zero-based category index $n$, not time in seconds. A numeric-time fit appears below.

> [!warning] Calculation correction
> The “acceleration” column contains $v/t$. Average acceleration is $\Delta v/\Delta t$. A numeric fit to the recorded velocities gives $a\approx0.2041\,\mathrm{m/s^2}$. The printed trendline $0.0102x+0.00376$ uses equally spaced category indices, not time in seconds.

## Table 2: position versus squared time

| Time² (s²) | Position (m) |
| --- | --- |
| .49 | .051 |
| .5625 | .051 |
| .64 | .052 |
| .7225 | .053 |
| .81 | .056 |
| .9025 | .058 |
| 1 | .061 |
| 1.1025 | .065 |
| 1.21 | .069 |
| 1.3225 | .073 |
| 1.44 | .078 |
| 1.5625 | .084 |
| 1.69 | .09 |
| 1.8225 | .096 |
| 1.96 | .104 |
| 2.1025 | .111 |

![[assets/physics-3-velocity-table2-position-time-squared.svg]]

Left: the original category-index graph and printed fit. Right: the same measurements placed at their actual squared times, with the numeric least-squares fit described below. No measurements are altered.

The printed fit is $0.00403x+0.0418$. Its $x$ is a category index. A numeric least-squares fit to $t^2$ instead has slope $0.03809\,\mathrm{m/s^2}$. Interpreting that slope as $a/2$ would additionally require zero initial velocity at the chosen time origin, which these readings do not establish.

## Table 2: velocity versus time

The spreadsheet repeats Table 2's time and velocity columns for this chart:

| Time (s) | Velocity (m/s) |
| --- | --- |
| .7 | .003 |
| .75 | .011 |
| .8 | .022 |
| .85 | .037 |
| .9 | .048 |
| .95 | .054 |
| 1 | .068 |
| 1.05 | .077 |
| 1.1 | .083 |
| 1.15 | .093 |
| 1.2 | .107 |
| 1.25 | .118 |
| 1.3 | .124 |
| 1.35 | .138 |
| 1.4 | .148 |
| 1.45 | .154 |

![[assets/physics-3-velocity-table2-velocity-time.svg]]

The repeated velocity readings, now on a numeric time axis with the corrected fit already discussed above. The slope is approximately $0.2041\,\mathrm{m/s^2}$. The original printed category-index fit is preserved in the preceding chart and source PDF.

The report preserves its original conclusions and labels the distinction between increasing velocity and increasing acceleration.

## Original document

[Printable original](data-velocity-and-acceleration.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
