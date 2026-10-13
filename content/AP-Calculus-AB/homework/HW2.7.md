# Homework 2.7 — Motion and rates of change

Reviewed handwritten work, pages 1–3. Full textbook prompts and some original graphs are missing. Available calculations and answers are retained below. Related: [[HW2.8A|Related rates]], [[HW2.9|Differentials]].

## 4. Motion with $f(t)=9t/(t^2+9)$

**(a) Student work:**

$$v(t)=f'(t)=9\frac{t^2+9-2t^2}{(t^2+9)^2}=\frac{9(9-t^2)}{(t^2+9)^2}.$$

**(b)** $v(1)=9(8)/100=\boxed{0.72\text{ ft/s}}$.

**(c)** $v(t)=0$ gives $t=\pm3$. With $t\ge0$, $\boxed{t=3\text{ s}}$.

**(d)** $v(t)>0$ when $-3<t<3$; for $t\ge0$, this is $\boxed{[0,3)\text{ s}}$.

**(e)** The source computes distance over $0\le t\le6$ by

$$|f(3)-f(0)|+|f(6)-f(3)|=\boxed{\frac95\text{ ft}}.$$

**(f)** Original direction sketch marks $t=0$, position $0$, and $t=3$, position $1.5$:

![[../assets/diagrams/ab_home_4-hw27-4-direction.svg|Particle direction and turnaround position]]

Regenerated direction diagram from the written formula: position rises from $0$ to $1.5$ ft by $t=3$ s, then decreases toward $0$.

**(g) Student work:**

$$
a(t)=v'(t)=9\frac{(t^2+9)^2(-2t)-(9-t^2)\,2(t^2+9)(2t)}{(t^2+9)^4}
=\boxed{\frac{18t(t^2-27)}{(t^2+9)^3}}.
$$

At $t=1$, $a(1)=-117/250=\boxed{-0.468\text{ ft/s}^2}$.

**(h) Regenerated position, velocity and acceleration plots:**

![[../assets/diagrams/ab_home_4-hw27-4-position.svg|Particle position over six seconds]]

Exact position plot from the written formula over $0\le t\le6$, marking the maximum $(3,1.5)$.

![[../assets/diagrams/ab_home_4-hw27-4-velocity.svg|Particle velocity over six seconds]]

Exact velocity plot from the written derivative, with the reversal at $t=3$ s.

![[../assets/diagrams/ab_home_4-hw27-4-acceleration.svg|Particle acceleration and its corrected zero crossing]]

Exact acceleration plot from the written derivative. Its positive-time zero is $t=3\sqrt3\approx5.196$ s; the rough source sketch places the crossing nearer $6$. This is a labeled correction to the drawing, preserving the original formula and answers.

**(i)** Slowing down: $(0,3)\cup(3\sqrt3,\infty)$. Speeding up: $(3,3\sqrt3)$.

## 6. Speeding up and slowing down from graphs

**Original answers, both (a) and (b):** Slowing down on $(0,1)\cup(2,3)$; speeding up on $(1,2)\cup(3,4)$.

> [!warning]
> The problem's graphs are absent from this answer sheet, so these intervals cannot be checked against them.

## 8. Projectile height $s(t)=-16t^2+80t$

**(a) Student work:** The vertex occurs at $t=-80/(2(-16))=2.5$. Then $s(2.5)=\boxed{100\text{ ft}}$.

**(b)** $v(t)=-32t+80$. Set $s(t)=96$:

$$-16t^2+80t-96=-16(t-2)(t-3)=0.$$

At $t=2,3$, the velocities are $\boxed{16\text{ ft/s}}$ and $\boxed{-16\text{ ft/s}}$ respectively.

## 13. Circle area $A(r)=\pi r^2$

**(a) Student work:**

| Interval | Written secant calculation | Result |
| --- | --- | --- |
| $2$ to $3$ | $9\pi-4\pi$ (interval length $1$) | $5\pi$ |
| $2$ to $2.5$ | $(2.5^2\pi-2^2\pi)/(2.5-2)$ | $9\pi/2$ |
| $2$ to $2.1$ | $(2.1^2\pi-2^2\pi)/(2.1-2)$ | $41\pi/10$ |

**(b)** $A'(r)=2\pi r$, so $A'(2)=\boxed{4\pi}$.

**(c)**

$$\Delta A=\pi(r+\Delta r)^2-\pi r^2=\pi(2r\Delta r+(\Delta r)^2).$$

The source then writes $\lim_{\Delta r\to0}\Delta A=2\pi r\Delta r$, labeling $2\pi r$ as the circumference.

> [!correction]
> The limit of $\Delta A$ itself is $0$. The intended derivative statement is $\lim_{\Delta r\to0}\Delta A/\Delta r=2\pi r$; the differential is $dA=2\pi r\,dr$, and $\Delta A\approx2\pi r\Delta r$ for small $\Delta r$.

## 14. Area of an expanding circle

![[../assets/diagrams/ab_home_4-hw27-14-circle.svg|Expanding circle and radial rate]]

Vector schematic of the circle, radius $r$, and the given outward radial rate $dr/dt=60$ cm/s. No numerical radius is assumed.

**Student work:** $dr/dt=60\text{ cm/s}$, $A=\pi r^2$, and $dA/dt=2\pi r\,dr/dt$. The written answers are **(a)** $120\pi$, **(b)** $360\pi$, **(c)** $600\pi$; their units are $\text{cm}^2/\text{s}$ from the displayed setup. The radii specified by the textbook are not on this sheet.

**Original remark:** “The rate that the area increases by increases as time increases.”

## 20. Gravitational force $F(r)=GmM/r^2$

**(a) Student work:**

$$\frac{dF}{dr}=-2GmM r^{-3}.$$

It describes the rate of change of the magnitude of gravitational force with radius. The negative sign indicates weaker force as radius increases.

**(b)** The source starts with a rate magnitude of $2$ at $r=20{,}000$ and computes a magnitude of $16$ at $r=10{,}000$, concluding “increases by $8\times$.” The signed derivative remains negative; the magnitude scales as $r^{-3}$. The original physical units and full question are missing.

## 24. $x(t)=a^2kt/(akt+1)$

**(a) Student work:**

$$x'=\frac{(akt+1)a^2k-a^2kt(ak)}{(akt+1)^2}=\boxed{\frac{a^2k}{(akt+1)^2}}.$$

**(b)**

$$a-x=\frac{a}{akt+1},\qquad x'=k\left[a-\frac{a^2kt}{akt+1}\right]^2=\boxed{k(a-x)^2}.$$

## 30. Marginal cost

**(a) Original answer:** $C'(100)$ represents the rate of change of the price at $q=100$.

**(b) Original answer:** $C'(100)=0.13$, while the cost for the 101st item is $97.1303$. “This means it costs $0.13$ more to produce another item.”

> [!note]
> If $C$ denotes total production cost, $C'(100)$ is marginal **cost**, not price. The written $97.1303$ cannot be verified without the missing cost formula; it may refer to total cost at $101$ rather than the cost of the 101st item alone.

## 34. Wave-speed derivative

**Student work:** For $v(r)=2\sqrt{Dr}$ with $D$ constant,

$$\frac{dv}{dr}=2\cdot\frac12(Dr)^{-1/2}D=\boxed{\frac{D}{\sqrt{Dr}}}.$$

The written interpretation is “Represents the rate of change of wave speed at $r$.” The symbols are handwritten; the physical definitions of $D$ and $r$ are not supplied.

## 36. Population balance

**(a) Original answer:** $0$ (the subquestion is absent).

**(b) Student work:**

$$0.05\left(1-\frac{P(t)}{10{,}000}\right)P(t)-0.04P(t)=0,$$

$$P(t)\left(0.01-\frac{5}{1{,}000{,}000}P(t)\right)=0.$$

Thus $\boxed{P(t)=0\text{ or }2000}$ at equilibrium.

**(c)** Replacing the removal coefficient by $0.05$ gives

$$-\frac{5}{1{,}000{,}000}P(t)^2=0.$$

**Original conclusion:** “Only at $0$ — it's unsustainable.”

## Original pages

[[../assets/HW2.7.pdf|Original handwritten pages (PDF)]]
