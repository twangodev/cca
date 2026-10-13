# FRQ 43: Fuel consumption

Original completed source: [FRQ43.pdf](../../assets/FRQ43.pdf).

Fuel consumption rate $R(t)$, in gallons per minute, is twice differentiable and strictly increasing. Time $t$ is measured in minutes.

| $t$ | 0 | 30 | 40 | 50 | 70 | 90 |
| --- | --- | --- | --- | --- | --- | --- |
| $R(t)$ | 20 | 30 | 40 | 55 | 65 | 70 |

![[../../assets/diagrams/ab_exam_1-frq43-fuel-schematic.svg|Frq43 fuel schematic]]

The six marked points reproduce the table exactly. The connecting curve is a qualitative redraw of the supplied sketch, not a recovered formula for $R(t)$; use the table for numerical calculations.

## (a) Approximate derivative

**Question:** Approximate $R'(45)$ from the table, showing computation and units.

**Original work:**

$$
R'(45)\approx\frac{55-40}{50-40}=1.5\text{ gallons/minute}^2.
$$

## (b) Second derivative

**Question:** The rate of fuel consumption is increasing fastest at $t=45$. What is $R''(45)$? Explain.

**Original answer:** $R''(45)=0$. “Max must have $R''(45)$ of 0, as that would result in the critical point.”

The derivative $R'$ attains a maximum at the interior time 45, so its derivative $R''$ is zero there.

## (c) Left Riemann sum

**Question:** Approximate $\int_0^{90}R(t)\,dt$ with the five table subintervals. Is the approximation less than the integral? Explain.

**Original work:**

$$
30(20)+10(30)+10(40)+20(55)+20(65)=3750\text{ gallons}.
$$

“Because $R(t)$ is increasing, left Riemann sum would result in an under[estimate].”

## (d) Accumulated consumption

**Question:** For $0<b\le90$, explain $\int_0^bR(t)\,dt$ and give its units.

**Original answer:** It is the amount of fuel consumed on $[0,b]$, in gallons.

## (e) Average-rate expression

**Printed question:** Explain $\frac1b\int_0^{90}R(t)\,dt$ in terms of consumption and give its units.

**Original answer:** “Average rate of fuel consumption on $[0,b]$,” in gallons/minute.

> [!warning] Printed expression and answer disagree
> The printed upper limit is **90**, while the answer describes the average on $[0,b]$. That average is $\frac1b\int_0^bR(t)\,dt$. As printed, the expression is total consumption over 90 minutes divided by $b$ minutes; it is the average over $[0,90]$ only when $b=90$. Both readings are preserved rather than silently changing the question.
