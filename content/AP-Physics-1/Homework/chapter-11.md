# Chapter 11 — oscillations, waves and sound

[[AP-Physics-1/Homework/index|Homework index]] · [Original student submission](chapter-11.pdf)

> [!note] Source scope
> This is a transcription of the student submission. The assignment questions and many referenced diagrams are absent from the source; their wording has not been reconstructed. Numbering and original answers are preserved. Review callouts identify substantive corrections or limits.

## Question 1 — equilibrium

Yes. At the center of a simple harmonic oscillator, acceleration is zero because it is at equilibrium.

## Question 2 — doubling maximum speed

$$
m=2\,\mathrm{kg},\qquad k=50\,\mathrm{N/m},\qquad A=0.04\,\mathrm m.
$$

$$
v=\pm A\sqrt{\frac km}=\pm0.2\,\mathrm{m/s}.
$$

$$
2|v|=(2A)\sqrt{\frac km}
=A\sqrt{\frac{k}{m/4}}=0.4\,\mathrm{m/s}.
$$

The amplitude can be doubled to $8\,\mathrm{cm}$. Alternatively, reduce the mass **to one-quarter** of its original value, $0.5\,\mathrm{kg}$. The source says “cut the mass by ¼” while giving $0.5\,\mathrm{kg}$; “to one-quarter” expresses the calculation correctly.

## Question 3 — pendulum length

Use a stopwatch to measure the period $T$:

$$
T=2\pi\sqrt{\frac Lg}=2\pi\sqrt{\frac L{9.8}}.
$$

Original final expression: $L=0.2482t^2$.

> [!tip] Notation clarification
> With $T$ in seconds and $L$ in meters, $L=gT^2/(4\pi^2)\approx0.2482T^2$. The timed interval must be one period (or total time divided by the number of complete oscillations). This is the small-angle pendulum approximation.

## Question 4 — spring oscillator

### A — force and acceleration

Using Hooke's law and Newton's second law:

$$
F=-kx=\pm10.2\,\mathrm N,\qquad a=\frac Fm=\pm2.55\,\mathrm{m/s^2}.
$$

### B — energy

$$
E=\frac12kA^2=0.306\,\mathrm J.
$$

### C — maximum speed

At equilibrium:

$$
\frac12mv^2=\frac12kA^2,\qquad v=\pm0.391\,\mathrm{m/s}.
$$

### D — speed away from equilibrium

$$
\frac12kA^2=\frac12kx^2+\frac12mv^2.
$$

The source writes a positive square root followed by a $\pm$ result. Including both possible directions:

$$
v=\pm\sqrt{\frac{k(A^2-x^2)}m}=\pm0.3387\,\mathrm{m/s}.
$$

The given oscillator parameters for question 4 are absent from the submission, so the numerical values cannot all be independently checked.

## Question 5 — labeled points

**A.** Assuming $A+$ is right: 0, 4, 8.

**B.** Assuming $A-$ is left: 2, 6.

**C.** Points 1, 3, 5, 7.

The referenced point diagram is not included.

## Question 6 — tripling energy

At equilibrium, the block moves at $0.2\,\mathrm{m/s}$:

$$
E=\frac12mv^2,\qquad 3E=\frac12m(\sqrt3\,v)^2.
$$

The new speed is approximately $0.346\,\mathrm{m/s}$.

## Question 7 — measured frequency

### A

$$
f=\frac{4.5}{0.8}=5.625\,\mathrm{Hz},\qquad
T=\frac1f\approx0.177\,\mathrm s.
$$

$$
T=2\pi\sqrt{\frac mk},\qquad m=0.1547\,\mathrm{kg}.
$$

The spring constant is not supplied in this submission, preventing an independent mass check.

### B

From part A: $T\approx0.177\,\mathrm s$.

### C

$f=5.625\,\mathrm{Hz}$.

## Question 8 — frequency and period

**A.** Frequency $0.16\,\mathrm{Hz}$; period $6.25\,\mathrm s$.

**B.** When frequency increases, period decreases: the wave “refreshes” more. The original says wavelength then decreases. When frequency decreases, period increases and wavelength increases.

> [!tip] Condition clarification
> $T=1/f$ always relates frequency and period. The inverse frequency–wavelength relationship $\lambda=v/f$ requires the same wave speed. See [OpenStax, waves](https://openstax.org/books/college-physics/pages/16-9-waves).

## Question 9

Around $6.2\,\mathrm m$.

## Question 10 — transverse and longitudinal sketches

### Transverse sketch — regenerated

![[AP-Physics-1/Homework/assets/physics-1-transverse-sine.svg|transverse sine]]

Regenerated from the stated $f(x)=\sin x$; the marked crest-to-crest separation is $2\pi$ in the graph’s coordinate units.

Equation: $f(x)=\sin x$.

### Student sketch labeled “Longitudinal” — regenerated

![[AP-Physics-1/Homework/assets/physics-1-sin-tan-original.svg|sin tan original]]

Regenerated from the student’s $\sin(\tan x)$ expression. The source’s “$\lambda$” bracket spans repeating intervals; dotted lines mark excluded points $x=\pi/2+k\pi$. Rapid oscillations near those points are sampled rather than assigned a value at the singularity. This preserves the original answer, not a corrected longitudinal-wave model.

Equation: $\sin(\tan x)$.

> [!tip] Physical-model correction
> A plotted sine or $\sin(\tan x)$ curve does not by itself distinguish transverse and longitudinal waves. These terms describe particle displacement perpendicular or parallel to propagation. The original “longitudinal” drawing is retained as the student's sketch; $\sin(\tan x)$ is undefined where $\tan x$ is undefined and is not a standard compression/rarefaction model. See [OpenStax, waves](https://openstax.org/books/college-physics/pages/16-9-waves).

## Question 11 — nodes and antinodes

Equation: $\sin x$.

![[AP-Physics-1/Homework/assets/physics-1-standing-wave-nodes.svg|standing wave nodes]]

Regenerated sine profile with the original node (N) and antinode (A) markings.

The source marks $N$ at zero crossings and $A$ at maxima/minima. These represent nodes and antinodes if the picture is a standing-wave amplitude profile, rather than an arbitrary traveling-wave snapshot.

## Question 12 — superposition

### First graph

![[AP-Physics-1/Homework/assets/physics-1-wave-superposition-schematic.svg|wave superposition schematic]]

Schematic redraw of the original in-phase curves and quarter-cycle markers. Their visible amplitudes have a 1:2:3 ratio, so the green curve is the sum of the red and blue curves. No wavelength or physical units are supplied.

The visible relationships between the original colored curves and marked points are preserved in the schematic.

### Second graph

![[AP-Physics-1/Homework/assets/physics-1-sine-cosine-superposition.svg|sine cosine superposition]]

Regenerated directly from the three stated functions; colors match the student’s graph.

- Green: $\sin x+\cos x$, the result.
- Red: $\sin x$.
- Blue: $\cos x$.

## Question 13 — standing-wave harmonics

**A.** The longest wavelength is the first harmonic:

$$
L=\frac\lambda2,\qquad\lambda=6\,\mathrm m.
$$

**B.** The second longest is the second harmonic:

$$
L=\lambda=3\,\mathrm m.
$$

**C.** Four nodes, counting the two ends, correspond to the third harmonic:

$$
f_n=\frac{nv}{2L},\qquad f_3=\frac{3v}{2L}=4\,\mathrm{Hz}.
$$

The wave speed is not included in the source, so the numerical frequency cannot be independently checked.

## Question 14 — beats

Original answer: image **b** has a greater beat period. Period is inversely related to frequency; greater frequency means smaller period. The source concludes that **a** is “further apart.”

> [!note] Missing figure
> The beat diagrams are not included. Beat frequency is the difference between the two frequencies, $f_b=|f_1-f_2|$. The larger beat period would mean the frequencies are closer together, but the image labels cannot be verified.

## Question 15 — moving whistle

Original answer: whichever point is moving fastest toward the ball has the greatest frequency. It identifies point C and says the whistle there has the greatest velocity when heading toward the whistle.

> [!warning] Missing setup
> The source's references to ball and whistle are ambiguous without the question. A Doppler shift depends on motion along the source–observer line, rather than total speed alone; point C cannot be checked here.

## Question 16 — common frequency from beats

$$
350\,\mathrm{Hz}\pm4\,\mathrm{Hz}=346\,\mathrm{Hz},\ 354\,\mathrm{Hz},
$$

$$
355\,\mathrm{Hz}\pm9\,\mathrm{Hz}=346\,\mathrm{Hz},\ 364\,\mathrm{Hz}.
$$

$346\,\mathrm{Hz}$ occurs in both lists.

## Question 17 — pipe harmonics

Assume sound speed $343\,\mathrm{m/s}$ and length $1.12\,\mathrm m$.

### A — one closed end

$$
f_n=\frac{nv}{4L}\quad(n=1,3,5,\ldots).
$$

$$
f_1=\frac{343}{4(1.12)}=76.5625\,\mathrm{Hz},
\qquad f_3=\frac{3(343)}{4(1.12)}\approx229.688\,\mathrm{Hz}.
$$

### B — two open ends

$$
f_n=\frac{nv}{2L},
$$

$$
f_1=\frac{343}{2(1.12)}=153.125\,\mathrm{Hz},
\qquad f_3=\frac{3(343)}{2(1.12)}=459.375\,\mathrm{Hz}.
$$

The original formulas determine these inferred boundary conditions; the question itself is absent. The odd-harmonic restriction in A has been made explicit.

## Question 18 — shortening a vibrating string

### A

$$
f_1=\frac v{2L},\qquad330\,\mathrm{Hz}=\frac v{2(0.73\,\mathrm m)},
\qquad v=481.8\,\mathrm{m/s}.
$$

Solve for non-vibrating length $d$:

$$
440\,\mathrm{Hz}=\frac{481.8\,\mathrm{m/s}}{2(0.73\,\mathrm m-d)},
\qquad d=0.1825\,\mathrm m.
$$

The non-vibrating length is $0.1825\,\mathrm m$.

### B

$$
L=0.73-0.1825=0.5475\,\mathrm m,
\qquad\lambda_1=2L=1.095\,\mathrm m.
$$

## Question 19 — Doppler effect

**A. Original answer:** The apparent frequency is higher than the actual frequency because of the Doppler effect.

**B. Original answer:** The apparent frequency starts increasing compared with the original actual frequency.

The source–observer motion is absent, so these direction-dependent statements cannot be independently checked.
