# Chapter 12 — Sound

February 25, 2021, 8:37 AM.

[[index|Physics notes]] · [[chapter-11|Oscillations and waves]]

> [!note] Reviewed transcription
> Reviewed against the complete one-page [[chapter-12.pdf|original]]. The original font damages several radicals and subscripts. Standard notation below restores the identifiable string and air-column equations.

## I. Characteristics of sound

Sound is a mechanical wave: it needs matter. In air, sound propagates longitudinally. Its speed depends on the material and its conditions; in air at $20^\circ\mathrm C$, it is approximately $343\,\mathrm{m/s}$.

Higher frequency generally gives a higher perceived pitch.

> [!correction] Density and pitch
> The original says “Denser means faster.” Sound speed depends on both elasticity and density; greater density alone does not imply greater speed. The source also calls pitch “directly proportional” to frequency: pitch is a perception rather than a simple linear quantity. See [OpenStax: speed of sound](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound).

## II. Graphs of sound

A **displacement graph** shows particle displacement relative to equilibrium. A **pressure graph** shows pressure variation relative to equilibrium pressure.

The source labels two graphs $f(s)=m$ and $f(x)=m$, then notes “Period: Wavelength” and “Wavelength: Node to Node, Antinode to Antinode.” No actual plotted graphs are supplied.

> [!correction] Time, position, and spacing
> On a time graph, one full cycle spans a period $T$. On a position graph, one full cycle spans a wavelength $\lambda$. Amplitude is midline to peak. For a standing wave, **adjacent** nodes or adjacent antinodes are $\lambda/2$ apart, not a full wavelength. Pressure nodes and displacement nodes are different locations. See [OpenStax: standing waves](https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance).

## III. Sources of sound

### String instruments

A string fixed at both ends can support standing waves. Its lowest resonant frequency is the fundamental. With string mass $m$, length $L$, tension $F_T$, and linear density $\mu=m/L$:

$$
v=\sqrt{\frac{F_T}{\mu}}=\sqrt{\frac{F_TL}{m}},
$$

$$
f_1=\frac{v}{\lambda_1}=\frac{v}{2L}
=\frac12\sqrt{\frac{F_T}{mL}}.
$$

The original reminders for raising the fundamental are increasing tension, decreasing length, and decreasing mass. These require the other relevant properties to be held fixed; for changing vibrating length on one string, linear density $\mu$ remains fixed rather than vibrating mass $m$.

For the first harmonic, **the length** $L$ is half a wavelength: $L=\lambda_1/2$.

### Wind instruments: open at both ends

Standing waves form in the air column. The source's “node–node” description refers to a **pressure graph**: an open end is approximately a pressure node and a displacement antinode.

For the first harmonic:

$$
\lambda_1=2L,\qquad v=\lambda f,\qquad f_1=\frac v{2L}.
$$

For all positive integer harmonic numbers $n$:

$$
L=\frac{n\lambda_n}{2},\qquad
f_n=\frac{nv}{2L}=nf_1,\qquad n=1,2,3,\ldots.
$$

Thus an open–open tube contains a whole number of **half wavelengths**: both even and odd harmonics are present.

### Wind instruments: closed at one end

On a pressure graph, the open end is a node and the closed end an antinode. On a displacement graph, these descriptions reverse.

$$
\lambda_1=4L,\qquad v=\lambda f,\qquad f_1=\frac v{4L}.
$$

Only odd harmonic numbers occur in this ideal model:

$$
L=\frac{n\lambda_n}{4},\qquad
f_n=\frac{nv}{4L}=nf_1,\qquad n=1,3,5,\ldots.
$$

A closed–open tube contains an odd number of **quarter wavelengths**. These formulas ignore end corrections. See [OpenStax: standing sound-wave modes](https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave).

## IV. Interference and beats

Two separated speakers emitting the same frequency can produce constructive interference at some locations (louder sound) and destructive interference at others (softer or absent sound), when their relative phase is stable.

Two similar but unequal frequencies alternate between reinforcement and opposition. These variations in loudness are **beats**. Their frequency is the number of amplitude maxima per second:

$$
f_{\mathrm{beat}}=|f_1-f_2|.
$$

## V. Doppler effect

The **Doppler effect** is an apparent frequency change due to relative motion between source and receiver.

### Original bug example

- A stationary bug bobs on water: ripples form equally spaced concentric circles, and observers on both sides see the same ripple frequency.
- A moving bug bobs: centers of successive circles shift in the direction of its motion.

## Medium-change reminder

When a wave crosses a stationary boundary into another medium, the frequency remains the same; wave speed and wavelength can change.
