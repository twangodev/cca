# 2015 review: free-response working

[[AP-Physics-1/Review/index|Review archive]] · [Original student answer sheet](2015-review-frq.pdf)

> [!note] Scope of this record
> These are the student’s recorded answers and working, not an official answer key. The source contains no question prompts. Original choices and reasoning are preserved; substantive corrections are labeled separately. References to unprovided graphs, circuits, or choices cannot be fully checked from this answer sheet alone.

## 1. Two hanging blocks

**A. Original force diagrams:**

![[assets/physics-3-2015-review-frq-atwood-force-diagrams.svg]]

Reconstructed original force diagrams, preserving the source’s smaller weight arrow for block 1 and larger weight arrow for block 2. Arrow lengths indicate the original qualitative comparison, not measured forces.

**B. Original derivation:**

$$
F=ma,\qquad \sum F=m_2g-m_1g,
$$

$$
a=\frac{\sum F}{m_1+m_2}=\frac{g(m_2-m_1)}{m_1+m_2}.
$$

**C. Original answer:** The magnitude of acceleration should be smaller. The new equation was written as

$$
a=\frac{g(m_1+m_2)}{m_1+m_2+m_3},
$$

and because mass is inversely related to acceleration, acceleration will decrease.

> [!correction] Driving force versus total mass
> Part B uses the weight difference $g(m_2-m_1)$, not the sum. If adding $m_3$ increases only the inertial mass and does not change the driving force, the numerator remains $g(m_2-m_1)$. The actual placement of $m_3$ is not supplied, so the answer sheet alone does not establish the new system equation.

## 2. Current and voltage across a bulb

**A. Original setup:**

![[assets/physics-3-2015-review-frq-bulb-test-circuit.svg]]

Reconstructed original battery–resistor–bulb test circuit, preserving terminal labels $P_2$ (left) and $P_1$ (right). No meter connections have been added to the original setup.

Build the circuit as shown. The bulb goes between $P_1$ and $P_2$. Use a multimeter to measure and record the “amp difference” from $P_1$ to $P_2$. Do the same again for voltage.

**B.I. Original reasoning:** A difference in current across $P_1$ and $P_2$ tests whether different numbers of electrons enter and leave the bulb. The difference should be approximately zero in ideal conditions.

**B.II. Original reasoning:** The voltage difference represents the electric potential-energy difference. An operating bulb should have a nonzero voltage difference.

**C.I.** Replace the constant power source with a variable power source.

**C.II.** Adjust the source and record voltage and current at $P_1$ and $P_2$.

**D. Original answer:** With a normal lightbulb, voltage is proportional to current. With a non-ohmic lightbulb, current is not proportional to voltage because resistance changes.

> [!correction] Meter connections and bulb behavior
> Measure current with an ammeter **in series** at each location; measure potential difference with a voltmeter **in parallel** across the bulb. In steady state, charge does not continually accumulate in the bulb, so entering and leaving currents match. Voltage is energy difference **per unit charge**. A filament bulb is commonly non-ohmic as its temperature changes; linear $V$ versus $I$ requires approximately constant resistance. See [OpenStax: Ohm’s law](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law).

## 3. Spring launch and friction

**A.I. Original first energy sketch:**

![[assets/physics-3-2015-review-frq-kinetic-energy-sketch.svg]]

Qualitative vector reconstruction of the original straight-line sketch; vertical energy values and the requested energy label are unspecified. This preserves the drawn answer without imposing a spring-energy formula.

**A.II. Original second energy sketch:**

![[assets/physics-3-2015-review-frq-spring-energy-sketch.svg]]

Qualitative vector reconstruction of the original straight-line sketch; vertical energy values and the requested energy label are unspecified. This preserves the drawn answer without imposing a spring-energy formula.

The first sketch rises from zero at $-D$ to a peak at zero, then decreases to zero at $3D$. The second sketch decreases from a positive value at $-D$ to zero at zero and stays zero afterwards. The answer sheet does not state the requested energy labels; these are preserved as drawn rather than treated as verified functional shapes.

**B.I. Original reasoning:** The student was right that compressing the spring twice as much gives the block more energy and lets it slide farther. Spring potential energy is proportional to displacement squared:

$$
U_s=\frac12kx^2.
$$

More potential energy gives more kinetic energy, a higher launch speed, and a farther stopping position.

**B.II. Original reasoning:** The claim that the block travels twice its original distance is false. Doubling $x$ quadruples the spring energy.

**C. Original working:**

$$
F_{\mathrm{fr}}=\mu F_N,\qquad \frac12kx^2=F_{\mathrm{fr}}D,
$$

$$
\frac12kD^2=\mu F_N(3D),
$$

$$
\frac12k(2D)^2=\mu F_N(3D)\times2^2,
$$

$$
4kD=12\mu F_ND,\qquad kD=3\mu F_ND.
$$

The original conclusion says: “The distance has increased by 3 times.” It then states that the new distance is $12D$ if the original distance was $3D$ and the compression doubled.

> [!correction] Distance factor and algebra
> The written intermediate simplifications are not valid. Under the stated constant-friction work model, $d=\frac{kx^2}{2\mu F_N}$, so doubling compression multiplies the **frictional stopping distance** by four: $3D\to12D$. That is an increase **of** $9D$, or three original distances, but a final distance **four times** the original. The missing prompt is needed to distinguish frictional travel from the block’s absolute coordinate or any friction-free spring region.

**D. Original explanation:** Doubling the spring displacement increases potential energy, requiring more frictional work and a greater block displacement. The student was right about both increases but missed that stopping distance is proportional to compression squared.

## 4. Two falling spheres

**A. Original force diagrams:**

![[assets/physics-3-2015-review-frq-sphere-force-diagrams.svg]]

Reconstructed original gravity-only force diagrams. Equal drawn arrow lengths are retained as a schematic; they do not establish equal masses or equal force magnitudes.

**B. Original horizontal-velocity graph:**

![[assets/physics-3-2015-review-frq-sphere-horizontal-velocities.svg]]

Qualitative reconstruction: A has zero horizontal velocity; B has constant positive horizontal velocity. No numerical time or velocity is supplied.

Sphere A has zero horizontal velocity; sphere B has a constant positive horizontal velocity.

**C. Original reasoning:** The spheres reach the ground together because the vertical component of force is identical. Both accelerate downward at gravity, originally written as $9.8\,\mathrm{m/s}$. Horizontal motion of sphere B does not affect its vertical motion because the components are perpendicular.

> [!correction] Acceleration, force, and units
> Gravitational acceleration is approximately $9.8\,\mathrm{m/s^2}$. The spheres have the same downward **acceleration**, while their forces $m_Ag$ and $m_Bg$ need not match if their masses differ. Equal fall times also require equal initial heights and vertical velocities, with air resistance neglected.

## 5. Standing waves on a string

**A. Original answer:** For the fundamental frequency,

$$
f=\frac{v}{2L},\qquad v=\sqrt{\frac{F_T}{m/\ell}},\qquad F_T=Mg.
$$

Since $L$ and the tension are constant, wave speed must change between strings, so their linear mass densities must differ.

**B. Original working:** The source writes the reciprocal of the frequency formula but still labels it $f$:

$$
f=\frac{1}{v/(2L)}=\frac{1}{\sqrt{F_T/(m/\ell)}/(2L)}
 =\frac{2L}{\sqrt{f/(m/\ell)}}.
$$

Original conclusion: “No, this is not linear.” It says linear functions follow $y=mx+b$, whereas this follows $y=\sqrt{x}$.

> [!correction] Frequency versus period
> $1/f$ is the period $T$, not the frequency. With $\mu=m/\ell$, the valid formulas are $f=\frac{1}{2L}\sqrt{F_T/\mu}$ and $T=2L\sqrt{\mu/F_T}$. For fixed $L$ and $F_T$, frequency varies as $\mu^{-1/2}$ and period as $\mu^{1/2}$. The last source numerator printed as $f$ should be the tension $F_T$. The missing prompt prevents identifying which proposed graph was being tested.

**C. Original standing-wave diagram:**

![[assets/physics-3-2015-review-frq-standing-wave-string.svg]]

Schematic reconstruction of the two-loop standing wave, oscillator, pulley, and hanging block. The opposed curves show the string’s two extreme shapes, not two strings. Length, amplitude, and block mass are unspecified.

The oscillator is labeled $f_D=700\,\mathrm{Hz}$; the sketch shows two loops, a pulley, and a hanging block. No additional calculation was recorded.
