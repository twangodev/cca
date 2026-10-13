---
title: FRQ 2 — Evaporating Water in a Cone
---

# FRQ 2 — Evaporating Water in a Cone

Original completed worksheet: [FRQ 2](../../assets/FRQ2.pdf).

A container is an open right circular cone, 10 cm high and 10 cm in diameter at
its opening. The water depth $h$ changes at the constant rate
$dh/dt=-3/10$ cm/hr. Recall $V=\frac13\pi r^2h$.

![[../../assets/diagrams/ab-exam-2-cone.svg|Cone dimensions and similar triangles]]

Generated dimensioned schematic: cone height 10 cm, opening diameter 10 cm, water radius $r$, and depth $h$. The water level is illustrative; $r/h=1/2$.

## (a) Volume at h = 5

**Question:** Find the volume of water when $h=5$ cm. Indicate units.

**Student work:** Similar triangles give $r/h=5/10$, so $r=h/2$. Therefore

$$
V=\frac13\pi\left(\frac52\right)^2(5)
=\boxed{\frac{125\pi}{12}\text{ cm}^3}.
$$

## (b) Rate of volume change

**Question:** Find $dV/dt$ when $h=5$ cm. Indicate units.

**Student work:**

$$
\begin{aligned}
V&=\frac13\pi\left(\frac h2\right)^2h=\frac{\pi h^3}{12},\\
\frac{dV}{dt}&=\frac{\pi}{12}\cdot3h^2\frac{dh}{dt}
=\frac\pi4h^2\frac{dh}{dt},\\
\left.\frac{dV}{dt}\right|_{h=5}
&=\frac\pi4(5)^2\left(-\frac3{10}\right)
=-\frac{75\pi}{40}=\boxed{-\frac{15\pi}{8}\text{ cm}^3/\text{hr}}.
\end{aligned}
$$

## (c) Proportionality to exposed water area

**Question:** Show that the volume's rate of change due to evaporation is directly
proportional to the exposed surface area of the water. What is the constant of
proportionality?

**Student work:** The exposed water surface is the circle of area $\pi r^2$.

$$
\begin{aligned}
\frac{dV}{dt}&=\frac\pi4h^2\left(-\frac3{10}\right)
=-\frac{3\pi}{40}h^2\\
&=-\frac{3\pi}{40}(2r)^2=-\frac3{10}\pi r^2.
\end{aligned}
$$

The signed constant is $\boxed{-3/10\text{ cm/hr}}$. If “evaporation rate” means
the positive magnitude of volume lost, its constant is $3/10$ cm/hr.
