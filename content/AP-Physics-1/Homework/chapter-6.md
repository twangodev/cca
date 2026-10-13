# Chapter 6 — work, energy and power

[[AP-Physics-1/Homework/index|Homework index]] · [Original student submission](chapter-6.pdf)

> [!note] Source scope
> This is a transcription of the student submission. The assignment questions and many referenced diagrams are absent from the source; their wording has not been reconstructed. Numbering and original answers are preserved. Review callouts identify substantive corrections or limits.

## Question 1 — stopping an arrow

Using $K=\tfrac12mv^2$, $W=\Delta K$ and $W=FD$ (magnitudes):

$$
FD_{A1}=\frac12mv_{A1}^2,\qquad
FD_{A2}=\frac12m(2v_{A1})^2.
$$

$$
D_{A1}=\frac{mv_{A1}^2}{2F},\qquad
D_{A2}=\frac{4mv_{A1}^2}{2F}=4D_{A1}.
$$

The new stopping distance is four times the original, assuming the same constant opposing force.

## Question 2 — equal additional work

$$
A\to B:\quad FD=\frac12mv_1^2,
$$

$$
B\to C:\quad FD=\frac12mv_2^2-\frac12mv_1^2.
$$

Substituting the first expression:

$$
\frac12mv_1^2=\frac12mv_2^2-\frac12mv_1^2,
\qquad 2v_1^2=v_2^2,
\qquad v_2=\sqrt2\,v_1.
$$

It is less than $2v_1$ because $\sqrt2<2$.

## Question 3 — accelerating box

The original introduces $F=ma$, $x=x_0t+\tfrac12at^2$, and $W=FD$.

$$
D=\frac12(2)(7)^2=49\,\mathrm m,\qquad
F=(5)(2)=10\,\mathrm N,
$$

$$
W=FD=490\,\mathrm J.
$$

> [!tip] Position formula correction
> For constant acceleration, $x=x_0+v_0t+\tfrac12at^2$. The numerical working assumes the box starts from rest.

## Question 4 — launch speed

Original listed values: $F=100\,\mathrm N$, $D=78\,\mathrm{cm}=0.78\,\mathrm m$, $m=88\,\mathrm g=0.088\,\mathrm{kg}$.

Original substitution and result:

$$
110(0.78)=\frac12(0.088)v^2,
\qquad 171.6=0.088v^2,
$$

$$
v^2=1950,\qquad v=5\sqrt{78}\approx44.1588\,\mathrm{m/s}.
$$

> [!warning] Inconsistent force
> The values line says $100\,\mathrm N$, while the calculation uses $110\,\mathrm N$. The latter gives $44.16\,\mathrm{m/s}$; $100\,\mathrm N$ gives approximately $42.10\,\mathrm{m/s}$. The missing question is needed to choose between them.

## Question 5

**A.** $2200\,\mathrm J$.

**B.** $1600\,\mathrm J$.

## Questions 6–8 — rankings

| Question | Answer |
| --- | --- |
| 6 | $B>C=D>A$ |
| 7 | $C>B>A=D$ |
| 8 | $D>A=B>C$ |

## Question 9 — signs

| Part | Answer |
| --- | --- |
| A | Greater than zero |
| B | Must be zero |
| C | Less than zero |
| D | Less than zero |
| E | Greater than zero |

## Question 10 — balloons thrown in different directions

**Original answer:** The one thrown vertically upward hits the ground with the greatest velocity. On returning past the launch point it has the original speed without air resistance. The original argues that throwing upward puts all energy into vertical motion, while throwing horizontally gives no initial vertical velocity and the least impact speed.

> [!tip] Correction — impact speed
> With the same initial **speed** and launch height, all directions give the same impact speed without drag: $v_f^2=v_0^2+2g\Delta h$. Direction changes the trajectory and flight time, not that final speed. See [OpenStax, gravitational potential energy](https://openstax.org/books/college-physics/pages/7-3-gravitational-potential-energy).

## Question 11 — falling onto a spring

### A — speed before contact

Using $W=\Delta K$, $W=FD$, $U_g=mgy$ and $K=\tfrac12mv^2$:

$$
\frac12mv_2^2=\frac12mv_1^2+mgh_1,
$$

$$
\frac{65}{2}v_2^2=\frac{65(5)^2}{2}+65(9.8)(3).
$$

Original result: $v_2=9.154\,\mathrm{m/s^2}$.

### B — compression

The source's introductory formula list writes $U_s=kx^2$, but its working uses the correct half factor:

$$
\frac12mv_2^2+mgh_2=\frac12kh_2^2,
$$

$$
\frac{65(9.154)^2}{2}+65(9.8)h_2
=\frac{6.2\times10^4}{2}h_2^2,
\qquad h_2=0.306\,\mathrm m.
$$

> [!tip] Units and spring-energy correction
> Speed is $9.154\,\mathrm{m/s}$, and elastic potential energy is $U_s=\tfrac12kx^2$. The source's displayed energy balance yields approximately $0.3069\,\mathrm m$ using unrounded speed.

## Question 12 — projectile energy

Using $K=\tfrac12mv^2$ and $U_g=mgy$:

$$
v_x=v\cos\theta=130.815,\qquad v_y=v\sin\theta=130.815.
$$

$$
\frac12mv_y^2+mgh=\frac12mv_{2y}^2,
\qquad \frac12v_y^2+gh=\frac12v_{2y}^2.
$$

Original result: $v_{2y}=149.354\,\mathrm{m/s^2}$. The horizontal component does not change.

Original final expression: $v=\sqrt{v_x^2+v_y^2}=198.543\,\mathrm{m/s^2}$.

> [!tip] Notation and unit correction
> Both velocity results have units $\mathrm{m/s}$. The final magnitude uses the **final** vertical component: $\sqrt{v_x^2+v_{2y}^2}\approx198.54\,\mathrm{m/s}$. Initial height and launch values are absent, so the vertical numerical result cannot be independently checked from this submission alone.

## Question 13 — equal drop heights

The same, by conservation of energy:

$$
mgh=\frac12mv^2\quad\Rightarrow\quad gh=\frac12v^2.
$$

Height is the same for both people, and $g$ is constant, so their speeds are equal under the same initial-motion and no-drag assumptions.

## Question 14 — spring and offset

### A — original working

Using $U_g=mgy$ and $U_s=\tfrac12kx^2$, the source assumes $x=y=h$:

$$
mgh=\frac{53}{2}h^2,\qquad
h\approx0.9245\,\mathrm m=92.4\,\mathrm{cm}.
$$

The source writes $107.4\,\mathrm{cm}=92.4\,\mathrm{cm}+15\,\mathrm{cm}$ (offset), then gives **104.4 cm** as its final answer.

> [!warning] Offset inconsistency
> The written addition is $107.4\,\mathrm{cm}$, not $104.4\,\mathrm{cm}$. The missing diagram also prevents checking whether the drop height and spring extension should be equal when an offset exists; neither value should be treated as a verified final solution.

### B — elastic energy

$$
U_s=\frac12(53)(0.9245)^2=22.6496\,\mathrm J\approx22.65\,\mathrm J.
$$

## Question 15 — energy forms

| Part | Original answer |
| --- | --- |
| A | $U_s$ |
| B | $U_s$ and $K$ |
| C | $K$ |
| D | $U_g$ |

## Question 16 — work with friction

$$
F_{\mathrm{fr}}=\mu_kF_N=\mu_kmg=323.4\,\mathrm N,
$$

$$
FD=\frac12mv_1^2,
\qquad (350\,\mathrm N)(15\,\mathrm m)=\frac12(110\,\mathrm{kg})v_1^2,
$$

$$
v_1=9.77\,\mathrm{m/s}.
$$

Then:

$$
(F-F_{\mathrm{fr}})D=\frac12mv_2^2-\frac12mv_1^2,
\qquad v_2=10.1345\,\mathrm{m/s}.
$$

> [!note] Source limitation
> The first step ignores friction and the second includes it. This could describe separate surface segments, but that condition is not supplied. The final source unit $\mathrm{m/s^2}$ is corrected to speed units above.

## Question 17 — falling ball

### A

$$
mgy=\frac12mv^2,
\qquad (0.145)(9.8)(13)=\frac{0.145}{2}v^2,
$$

$$
v\approx15.962\,\mathrm{m/s}.
$$

### B

Using $W=FD$, $U_g=mgy$ and $W=\Delta K$:

$$
mgy-\frac12mv^2=FD,\qquad F=1.064\,\mathrm N.
$$

The speed needed for this second calculation is not given in the source. Reusing the no-drag speed from part A would make the left side zero, so it cannot verify $1.064\,\mathrm N$.

## Question 18 — car power on an incline

Original force balance:

$$
0=F_C-(F_{\mathrm{fr}}+mg\sin\theta),
\qquad \theta=\sin^{-1}\left(\frac{F_C-F_{\mathrm{fr}}}{mg}\right).
$$

$$
mg=(1200)(9.8)=11760\,\mathrm N.
$$

The source calls the following quantity $W_C$, but its units are power:

$$
P_C=(120)(746)=89520\,\mathrm{J/s},
\qquad F_C=\frac{P_C}{v}=\frac{89520}{20.8}=4303.85\,\mathrm N.
$$

$$
\theta=\sin^{-1}\left(\frac{4303.85-650}{11760}\right)\approx18.1^\circ.
$$

> [!tip] Notation correction
> The original writes $F_C=W_C/D$ while dividing power by speed. The correct relation is $P=Fv$ for aligned force and velocity. The numerical calculation is consistent with this relation.

## Question 19 — average power

Using $K=\tfrac12mv^2$, $W=\Delta K$ and $P=W/t$:

$$
P=\frac{\tfrac12mv^2}{t}
=\frac{\tfrac12(7.3\,\mathrm{kg})(14\,\mathrm{m/s})^2}{1.5\,\mathrm s}
=476.933\,\mathrm W.
$$

The work–energy relationship used throughout is reviewed in [OpenStax, kinetic energy and the work–energy theorem](https://openstax.org/books/college-physics/pages/7-2-kinetic-energy-and-the-work-energy-theorem).
