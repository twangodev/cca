# Homework 7 — logarithmic derivatives, motion and related rates

Reviewed transcription of four handwritten pages. [[../assets/HW_7.pdf|Original homework]]. Textbook statements are absent; only recorded data, work and answers are transcribed. Crossed-out attempts remain in the PDF.

## Section 3.6

| Question | Function | Recorded derivative |
| --- | --- | --- |
| 11 | $F(t)=(\ln t)^2\sin t$ | $(\ln t)^2\cos t+2\sin t\ln t/t$ |
| 12 | $h(x)=\ln(x+\sqrt{x^2-1})$ | $[1+x/\sqrt{x^2-1}]/[x+\sqrt{x^2-1}]$ |
| 21 | $y=\tan[\ln(ax+b)]$ | $\sec^2[\ln(ax+b)]\,a/(ax+b)$ |
| 30 | $f(x)=\ln(\ln(\ln x))$ | $1/[x\ln x\ln(\ln x)]$ |

### 44. Logarithmic differentiation of $y=x^{\cos x}$

$$
\ln y=\cos x\ln x,
\qquad\frac{y'}y=\frac{\cos x}x-\ln x\sin x,
$$

so

$$
y'=x^{\cos x}\left(\frac{\cos x}x-\ln x\sin x\right),\qquad x>0.
$$

### 52. Implicit equation $x^y=y^x$

Taking logarithms gives $y\ln x=x\ln y$. Differentiation gives

$$
\frac yx+\ln x\,y'=\frac xy\,y'+\ln y,
\qquad y'=\frac{\ln y-y/x}{\ln x-x/y}.
$$

The calculation assumes $x,y>0$ and a nonzero denominator.

## Section 3.7

### 4. Motion with position $s(t)=t^2e^{-t}$

(a) Product rule:

$$
v(t)=-t^2e^{-t}+2te^{-t}=e^{-t}t(2-t).
$$

(b) $v(1)=1/e$ feet/second.

(c) Setting $v=0$ gives $t=0,2$.

(d) The original sign table is negative on $(-\infty,0)$, positive on $(0,2)$, negative on $(2,\infty)$. For physical time $t\ge0$, positive motion is $(0,2)$.

(e) Original distance calculation: $|s(2)-s(0)|=4/e^2$ and $|s(6)-s(2)|=36/e^6$, with a boxed sum $(36+4e^4)/e^6$.

> [!correction] Return distance
> The second difference is $|36/e^6-4/e^2|=4/e^2-36/e^6$. Total distance on $[0,6]$ is therefore $8/e^2-36/e^6$.

(f) The original motion diagram marks $s=0$ at $t=0$, $s=4/e^2$ at $t=2$, and $s=36/e^6$ at $t=6$.

![[../assets/diagrams/ab_home_8-HW_7-particle-motion.svg|Exact particle positions and motion direction]]

Regenerated from the recorded positions $s(0)=0$, $s(2)=4/e^2$, and $s(6)=36/e^6$, with arrows for the outward and return portions of $s(t)=t^2e^{-t}$. Horizontal positions are scaled consistently.

(g) Product-rule acceleration at 1: $a(1)=-e^{-1}$.

(i) General acceleration:

$$
a(t)=e^{-t}(t^2-4t+2).
$$

Its zeros are $2\pm\sqrt2$. The recorded acceleration sign table is positive outside these zeros and negative between them. The original speed conclusions are “speeding up: $(0,2-\sqrt2)\cup(2+\sqrt2,\infty)$; slowing down: $(2-\sqrt2,2+\sqrt2)$.”

> [!correction] Speed depends on velocity and acceleration together
> For $t\ge0$, the particle speeds up on $(0,2-\sqrt2)\cup(2,2+\sqrt2)$ and slows down on $(2-\sqrt2,2)\cup(2+\sqrt2,\infty)$. Velocity changes sign at 2, so the acceleration-only sign table cannot decide speed over the entire interval.

The lettering skips (h) in the source; no missing answer is supplied.

### 8. Height $s(t)=-16t^2+80t$

(a) The vertex time is $-b/(2a)=80/32=5/2$, and the maximum height is $s(5/2)=100$ feet.

(b) Set $96=-16t^2+80t$:

$$
16(t^2-5t+6)=16(t-2)(t-3)=0,
$$

so the height is 96 at $t=2,3$. Since $s'(t)=-32t+80$, the recorded upward velocity is 16 ft/s and downward velocity is $-16$ ft/s.

## Section 3.9

### 2. Circle area

(a) $A=\pi r^2$, hence $dA/dt=2\pi r\,dr/dt$.

(b) The work substitutes $r=30$ and $dr/dt=1$ to give $60\pi$ m²/s.

### 13. Plane and tracking station

Recorded data: altitude 1 mile; speed 500 (the speed unit is not written in the short data line). The requested quantity is the rate at which the distance from the plane to the station increases when that distance is 2 miles.

With horizontal distance $d$ and slant distance $y$,

$$
y^2=1^2+d^2,\quad d=\sqrt{4-1}=\sqrt3,\quad
2y\frac{dy}{dt}=2d\frac{dd}{dt}.
$$

The answer is $dy/dt=(\sqrt3/2)(500)=500\sqrt3/2$, in the same speed units as the supplied 500.

### 15. Streetlight and shadow

Recorded data: 15-foot pole; 6-foot man walking at 5 ft/s; 40 feet away. (b) The requested moving point is the tip of the shadow.

The original sketch labels $x$ as shadow length and $y$ as distance from the person to the pole. Similar triangles give

$$
\frac x6=\frac{x+y}{15},\quad15x=6(x+y),\quad3x=2y.
$$

Therefore $dx/dt=(2/3)(dy/dt)$, and the tip speed is $dx/dt+dy/dt=10/3+5=25/3$ ft/s.

The student's later lines reverse the ratio and report $dx/dt=(3/2)(5)=15/2$, then tip speed $25/2$ ft/s.

> [!correction] Ratio reversal
> Differentiating $3x=2y$ gives $3x'=2y'$, so the corrected tip speed is $25/3$ ft/s. The original $25/2$ result comes from reversing $2/3$ to $3/2$.

![[../assets/diagrams/ab_home_8-HW_7-shadow-triangle.svg|Similar triangles for the shadow length and pole distance]]

Regenerated similar triangles preserving the source’s $x$ for shadow length and $y$ for person-to-pole distance, with heights 6 ft and 15 ft. Generic horizontal lengths illustrate the ratio without replacing the recorded 40-ft datum.

### 21. Triangle area

The written work uses $A=\tfrac12bh$, $A=100$, $h=10$, giving $b=20$. Differentiating and using $A'=2$ gives

$$
2=\frac12(bh'+hb'),\quad4=20h'+10b'.
$$

The next line substitutes $h'=1$: $4=20+10b'$, so $b'=-16/10=-8/5$ cm/min, the original boxed answer. The numerical height rate is visible through this substitution; the complete original prompt is absent.

## Additional true/false sketch

Original answer: False. The paired drawings show a function with a jump and its absolute value with a continuous-looking curve near $a$.

![[../assets/diagrams/ab_home_8-HW_7-absolute-value-counterexample.svg|Paired schematic function and absolute value]]

Qualitative reconstruction of the student’s paired sketches: a jump from a negative branch to a positive branch at $a$, with the absolute-value drawing joining continuously there. No formula or missing true/false statement is supplied.

The original statement is not included, so no further conclusion is inferred.
