---
title: FRQ 23 — Squirrel Motion
---

# FRQ 23 — Squirrel Motion

Original completed worksheet: [FRQ 23](../../assets/FRQ23.pdf).
Related: [[FRQ20-21|Runner and car velocity graphs]].

A squirrel starts at building $A$ at $t=0$ and travels along a straight wire
connected to building $B$. For $0\le t\le18$, its velocity follows this graph:

![[../../assets/diagrams/ab-exam-2-squirrel-velocity.svg|Supplied piecewise-linear squirrel velocity]]

Regenerated from the seven labeled vertices in the supplied graph, with straight segments between them. No physical units were added.

The worksheet does not specify physical distance/time units, so numerical
answers below use the graph's units.

## (a) Changes of direction

**Question:** When, for $0<t<18$, does the squirrel change direction? Give a reason.

**Student response:** $\boxed{t=9,\ 15}$, because the velocity changes sign at
these times.

## (b) Farthest from building A

**Question:** For $0\le t\le18$, when is the squirrel farthest from $A$, and how
far away is it?

**Student work:** The positive area up to $t=9$ is 140. Later the position changes
by $-50+25$, giving $140-50+25=115$ at $t=18$. The boxed maximum is
$\boxed{t=9}$, at a distance of $\boxed{140\text{ units}}$.

The student sketches the signed areas; the integral never carries the squirrel
past $A$, so the maximum position is also the maximum distance from $A$.

## (c) Total distance

**Question:** Find the total distance traveled on $0\le t\le18$.

**Student work:** Add the magnitudes of the positive and negative graph areas:

$$140+50+25=\boxed{215\text{ units}}.$$

A crossed-out earlier number remains in the original; the final boxed number is
215.

## (d) Acceleration, velocity, and position

**Question:** Write $a(t)$, $v(t)$, and the distance $x(t)$ from $A$ for $7<t<10$.

**Student work:** The velocity slope is

$$a(t)=\frac{v(10)-v(7)}{10-7}=\frac{-10-20}{3}=\boxed{-10}.$$

Using the point $(9,0)$,

$$v(t)-0=-10(t-9),\qquad\boxed{v(t)=-10t+90}.$$

The position is found from $x(7)+\int_7^t v(u)\,du$. The boxed formula is

$$\boxed{x(t)=-5t^2+90t-265},\qquad7<t<10.$$

**Check:** $x(7)=120$, from the first triangle and rectangle, so integrating the
velocity gives exactly this constant. Since the position remains positive on
this interval, $x(t)$ also equals distance from building $A$ here; it is not the
cumulative total distance traveled.
