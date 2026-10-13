# Chapter 11 — Oscillations and waves

February 18, 2021, 8:35 AM.

[[index|Physics notes]] · [[chapter-8|Rotation]] · [[chapter-12|Sound]]

> [!note] Reviewed transcription
> Reviewed against the complete one-page [[chapter-11.pdf|original]]. Standard notation restores identifiable equations with damaged glyphs. Repeated definitions and duplicated OCR equations are consolidated.

## I. Simple harmonic motion

**Periodic motion** repeats in cycles, as an object oscillates back and forth. A spring's **restoring force** points toward equilibrium:

$$F=-kx.$$

Force opposes displacement, and acceleration is not constant. **Simple harmonic motion (SHM)** occurs when restoring force is proportional to negative displacement. A **simple harmonic oscillator (SHO)** is a system that exhibits SHM.

| Term | Symbol | Meaning |
| --- | --- | --- |
| Displacement | $x$ | Signed position relative to equilibrium |
| Amplitude | $A$ | Greatest distance from equilibrium |
| Cycle | — | One complete back-and-forth movement |
| Period | $T$ | Time for one cycle |
| Frequency | $f$ | Cycles per second |

$$T=\frac1f=\frac{t}{N_{\mathrm{cycles}}}.$$

> [!clarification] Equilibrium
> The original equates equilibrium with the spring's natural length. This holds for the ideal **horizontal** spring with no other force along its motion. A vertical spring has a displaced equilibrium because gravity also acts.

## II. Energy in a spring–mass oscillator

For an ideal horizontal spring–mass system:

$$E=\frac12mv^2+\frac12kx^2.$$

At maximum displacement, the energy is all spring potential energy; at equilibrium, speed is greatest:

$$E=\frac12kA^2=\frac12mv_{\max}^2.$$

Thus the maximum-speed magnitude is:

$$v_{\max}=A\sqrt{\frac km}.$$

The source's “$\pm$” indicates the two directions of motion at equilibrium; it does not mean that speed has a negative magnitude or stays at its maximum throughout the cycle. See [OpenStax: oscillator energy](https://openstax.org/books/college-physics/pages/16-5-energy-and-the-simple-harmonic-oscillator).

The period is independent of amplitude in this ideal model:

$$T=2\pi\sqrt{\frac mk}.$$

## III. Simple pendulum

The model assumes a small massive bob, a lightweight cord, negligible friction, and negligible air resistance. The cord's mass is small compared with the bob's mass.

The restoring force is the tangential component of weight. With signed angle and arc displacement:

$$F_t=-mg\sin\theta.$$

For small angles (the original suggests less than about $15^\circ$), $\sin\theta\approx\theta$ in **radians**, and $x=L\theta$. Therefore:

$$F_t\approx-mg\theta=-\frac{mg}{L}x.$$

This resembles Hooke's law, $F=-kx$, with effective stiffness $mg/L$. Mass, gravity, and length are constants in this model.

$$T\approx2\pi\sqrt{\frac Lg}.$$

> [!correction] Restoring-force sign and approximation
> The original first gives $F=mg\sin\theta$ and $F=mg\theta$, then introduces a negative sign later. Those first expressions are magnitudes; the signed restoring force is negative relative to displacement. A pendulum is approximately an SHO only for small angles. See [OpenStax: the simple pendulum](https://openstax.org/books/college-physics-2e/pages/16-4-the-simple-pendulum).

## IV. Wave motion

A wave carries energy from place to place without requiring the medium to travel along with it.

- **Crest:** highest displacement.
- **Trough:** lowest displacement.
- **Amplitude:** equilibrium to crest or trough, not crest to trough.
- **Wavelength $\lambda$:** separation of successive corresponding crests or troughs.
- **Frequency and period:** cycles per second and seconds per cycle.

$$v=\frac{\lambda}{T}=\lambda f.$$

## V. Types of waves

**Mechanical waves** require a medium.

- **Transverse:** medium displacement is perpendicular to propagation.
- **Longitudinal:** medium displacement is parallel to propagation. A pressure graph's crests correspond to compressions and troughs to rarefactions.

**Electromagnetic waves** do not require a material medium. In increasing frequency, the original list is radio, microwave, infrared, visible, ultraviolet, X-ray, gamma ray.

## VI. Energy transported by waves

The source says that every particle in a wave undergoes SHM and gives an oscillator energy of $E=\frac12kA^2$.

> [!clarification] Model limitation
> Medium particles undergo SHM in an ideal **sinusoidal mechanical wave**. This does not describe every pulse or an electromagnetic wave as mechanical particle motion. The energy formula is for an oscillator with restoring constant $k$.

## VII. Interference

**Interference** occurs when waves overlap in the same region at the same time. The **superposition principle** adds their individual displacements.

- Constructive interference: displacements reinforce.
- Destructive interference: displacements oppose.
- Phase describes the relative stage of the cycles.

In-phase waves align corresponding crests and troughs; they need not have equal amplitude. A half-wavelength phase offset puts a crest opposite a trough. Equal amplitudes then cancel completely; unequal amplitudes leave a remainder.

> [!correction] Partial phase offsets
> The original says offsets other than half a wavelength are “partially destructive.” Depending on phase, interference can instead be partly constructive. A half-wavelength offset gives maximum opposition, and zero or a whole-wavelength offset gives reinforcement. See [OpenStax: superposition and interference](https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference).

## VIII. Resonance

An oscillating system has natural frequencies. **Forced vibration** is driven by an external periodic force. **Resonance** gives a large response when the driving frequency is near a natural frequency; damping limits the amplitude.

## IX. Standing waves

A **standing wave** has a stationary pattern rather than an apparently traveling pattern.

- **Node:** zero displacement amplitude from destructive interference.
- **Antinode:** greatest displacement amplitude from constructive interference.
- The source identifies a mode by its number of antinodes, as for a fixed-end string.
- **Resonant frequencies:** frequencies that support standing waves for the system's boundary conditions.
- **Fundamental:** lowest resonant frequency.
- **Overtones:** resonant frequencies above the fundamental.
- **Harmonics:** integer multiples of the fundamental.

> [!clarification] Harmonic sequence
> The source says every resonant frequency is a multiple of the lowest. That holds for ideal strings and certain ideal air columns; not every physical system has integer-spaced modes. See [[chapter-12|sound notes]] for full and odd-only harmonic sequences.
