# Particle motion practice

Reviewed against the single original page. [[../../assets/Practice-Particle.pdf|Printable worksheet and original work]]. Related: [[Practice-Velocity|Velocity practice]].

A particle moves along a line with position

$$
s(t)=t^3-12t^2+36t,\qquad t\ge0,
$$

where $t$ is in seconds and $s$ in meters.

## Questions

1. Find the displacement during the first two seconds.
2. Find the average velocity during the first four seconds.
3. Find the instantaneous velocity at $t=4$.
4. When is the particle stationary?
5. When does it move in the positive direction?
6. When does it move in the opposite direction?
7. Draw a motion diagram.
8. How long until the particle returns to its starting position?
9. Find the total distance traveled in the first five seconds. The handwritten annotation changes “five” to “7”.

## Original work and answers

1. $s(2)-s(0)=32-0=32$ m.
2. $[s(4)-s(0)]/4=4$ m/s.
3. $v(t)=3t^2-24t+36$, so $v(4)=-12$ m/s.
4. $3t^2-24t+36=0$, or $(t-2)(t-6)=0$: $t=2,6$.
5. $s'(t)>0$ on $[0,2)\cup(6,\infty)$.
6. Negative motion on $(2,6)$.
7. The original diagram shows travel to the right until $t=2$, return until $t=6$, and subsequent rightward travel.

![[../../assets/diagrams/ab_exam_1-particle-motion.svg|Particle motion]]

Reconstructed motion diagram from the stated position function: $s(0)=s(6)=0$ and $s(2)=32$ meters. Arrows indicate direction on the three time intervals, rather than a velocity scale.

8. $t^3-12t^2+36t=t(t-6)^2=0$; first positive return time is 6 seconds.
9. The written setup is

$$
|s(7)-s(6)|+|s(6)-s(2)|+|s(2)-s(0)|=71.
$$

## Review of question 9

> [!note] Printed and annotated intervals differ
> The original 71 m answer correctly follows the handwritten seven-second version: $7+32+32=71$. For the printed five-second version, the distance is $|s(2)-s(0)|+|s(5)-s(2)|=32+27=59$ m. Both versions are recorded rather than silently changing the assignment.
