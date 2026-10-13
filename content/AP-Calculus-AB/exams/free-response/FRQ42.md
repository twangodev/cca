# FRQ 42: Draining a coffeepot

Original completed source: [FRQ42.pdf](../../assets/FRQ42.pdf).

A cylindrical coffeepot has radius 5 inches. Coffee depth $h$ (in inches) depends on time $t$ (seconds). Its volume changes at

$$
\frac{dV}{dt}=-5\pi\sqrt h,\qquad V=\pi r^2h.
$$

![[../../assets/diagrams/ab-exam-2-coffeepot.svg|Cylinder radius and variable coffee depth]]

Generated dimensioned schematic with radius 5 in and variable coffee depth $h$; the drawn cylinder height and fill level are illustrative.

## (a) Differential equation

**Question:** Show that $dh/dt=-\sqrt h/5$.

**Original work:**

$$
\frac{dV}{dt}=\pi r^2\frac{dh}{dt},
\qquad -5\pi\sqrt h=25\pi\frac{dh}{dt},
\qquad \boxed{\frac{dh}{dt}=-\frac{\sqrt h}{5}}.
$$

## (b) Depth as a function of time

**Question:** Given $h(0)=17$, solve the equation for $h(t)$.

**Original work:**

$$
\int\frac1{\sqrt h}\,dh=-\int\frac15\,dt,
\qquad 2\sqrt h=-\frac t5+C.
$$

Since $C=2\sqrt{17}$,

$$
\sqrt h=-\frac t{10}+\sqrt{17},
\qquad \boxed{h(t)=\left(\sqrt{17}-\frac t{10}\right)^2}.
$$

> [!note] Physical interval
> This draining solution applies for $0\le t\le10\sqrt{17}$. Extending the squared formula beyond the emptying time would make the depth rise and would no longer solve the stated draining equation. After emptying, the physical depth remains zero.

## (c) Emptying time

**Question:** At what time is the coffeepot empty?

**Original work:**

$$
0=\left(-\frac t{10}+\sqrt{17}\right)^2,
\qquad \boxed{t=10\sqrt{17}\text{ seconds}}.
$$

Related: [[FRQ41|Funnel related rates]].
