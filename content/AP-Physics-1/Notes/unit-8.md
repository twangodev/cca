# Unit 8 — Electricity and DC circuits

March 20, 2021, 9:06 PM.

[[index|Physics notes]]

> [!note] Reviewed transcription
> Reviewed against the complete one-page [[unit-8.pdf|original]]. Mathematical symbols and subscripts are damaged in the PDF. Standard notation is used where the intended relation is identifiable. The mixed bulb example has ambiguous labels and is preserved as original observations with a limitation.

## I. Chapter 16: Static electricity

Unlike charges attract; like charges repel. **Conservation of electric charge** means that a process creates no net charge: total charge is conserved.

### Induced charge and the electroscope

Under this heading, the source records **charging by conduction**: electrons transfer between contacting objects, which can end with the same sign of charge. No separate account of induction or electroscope operation is supplied.

### Coulomb's law

$$
F=k\frac{|q_1q_2|}{r^2},\qquad
k\approx8.98\times10^9\,\mathrm{N\,m^2/C^2}.
$$

> [!note] Restored exponent
> The source's exponent and charge symbols have damaged glyphs; $10^9$ is the standard SI Coulomb constant, rather than the misleading characters in the PDF. See [OpenStax: Coulomb's law](https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law).

## II. Electric current

A circuit has a continuous conducting path connected between a battery's terminals. **Current** is charge flow per unit time; one ampere is one coulomb per second.

A **complete circuit** has a continuous path. An **open circuit** has a broken path, so no steady current passes through that break.

### Ohm's law, resistance, and resistivity

$$
V=IR.
$$

On an $I$-versus-$V$ graph for an ohmic resistor, the slope is:

$$
\frac{\Delta I}{\Delta V}=\frac1R.
$$

A **voltage drop** is a decrease in electric potential. For a uniform wire of length $\ell$, cross-sectional area $A$, and resistivity $\rho$:

$$
R=\rho\frac{\ell}{A}.
$$

### Electric power

$$
P=IV,\qquad1\,\mathrm W=1\,\mathrm{J/s}.
$$

For a resistor:

$$
P=IV=I^2R=\frac{V^2}{R}.
$$

The source's brightness reminder uses these relations: electrical power is the classroom indicator of bulb brightness.

## III. DC circuits

### EMF and terminal voltage

A source converts other forms of energy into electrical energy. **EMF** is energy supplied per unit charge, not a mechanical force. A source also has internal resistance.

For a discharging source of EMF $\mathcal E$ and internal resistance $r$:

$$
V_{\mathrm{terminal}}=\mathcal E-Ir.
$$

The source's damaged expression describes the source voltage minus its internal voltage drop.

### Series resistors

$$
I_{\mathrm{total}}=I_1=I_2,
$$

$$
R_{\mathrm{eq}}=R_1+R_2,\qquad
V_{\mathrm{total}}=V_1+V_2,
$$

$$
V_{\mathrm{total}}=I_{\mathrm{total}}R_{\mathrm{eq}}
=I_{\mathrm{total}}(R_1+R_2).
$$

Original change table, for the indicated quantity held fixed:

| Change | Voltage | Equivalent resistance | Total current |
| --- | --- | --- | --- |
| Voltage increased | Increases | Constant | Increases |
| Voltage decreased | Decreases | Constant | Decreases |
| Series resistor added | Constant | Increases | Decreases |
| Series resistor removed | Constant | Decreases | Increases |
| Current increased at fixed resistance | Increases | Constant | Increases |
| Current decreased at fixed resistance | Decreases | Constant | Decreases |

### Parallel resistors

$$
I_{\mathrm{total}}=I_1+I_2,
$$

$$
V_{\mathrm{total}}=V_1=V_2,
$$

$$
\frac1{R_{\mathrm{eq}}}=\frac1{R_1}+\frac1{R_2},\qquad
R_{\mathrm{eq}}=\frac{R_1R_2}{R_1+R_2}.
$$

> [!correction] Parallel voltage
> The original writes a voltage sum under “Parallel.” Branch voltages equal the source voltage; **currents** add. See [OpenStax: series and parallel resistors](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel).

| Change | Voltage | Equivalent resistance | Total current |
| --- | --- | --- | --- |
| Voltage increased | Increases | Constant | Increases |
| Voltage decreased | Decreases | Constant | Decreases |
| Parallel branch added | Constant | Decreases | Increases |
| Parallel branch removed | Constant | Increases | Decreases |
| Current increased at fixed resistance | Increases | Constant | Increases |
| Current decreased at fixed resistance | Decreases | Constant | Decreases |

### Original mixed series–parallel bulb example

The source describes one resistor in series with three parallel resistors. Its corrupted labels are represented here as $R_s$ (series bulb) and $R_a,R_b,R_c$ (parallel bulbs); no circuit diagram is present.

**Original recorded observations**, not general results:

| Source change | Series bulb $R_s$ | Parallel bulb $R_a$ | Parallel bulb $R_b$ | Parallel bulb $R_c$ |
| --- | --- | --- | --- | --- |
| No change | Brightest | Lowest | Lowest | Lowest |
| $R_s$ increased | Dimmer | Dimmer | Dimmer | Dimmer |
| Parallel-group resistance increased | Dimmer | Increases | Increases | Increases |
| Parallel-group resistance decreased | Increases | Dimmer | Dimmer | Dimmer |

> [!warning] Mixed-circuit assumptions are missing
> The source's parallel-group subscript is unclear, and it does not specify numerical resistances or exactly which bulbs change. The table cannot be used as a universal brightness rule. Calculate each bulb's $P=I^2R$ or $V^2/R$ after finding the circuit currents and voltages. Even increasing a bulb's own resistance can increase or decrease its power, depending on the rest of the circuit. The original observations remain above rather than being silently replaced with guessed results.

### Kirchhoff's rules

1. **Junction rule:** the sum of currents entering a junction equals the sum leaving it. Example: $I_1+I_2=I_3$.
2. **Loop rule:** potential changes around a closed loop sum to zero.

Original solving procedure:

1. Choose current directions and write junction equations.
2. Traverse loops consistently and write equations with total potential change zero.
3. Solve the equations as a system. If a current is negative, its actual direction is opposite to the assumed direction.

> [!clarification] Loop signs
> The source's “positive to negative” shortcut is incomplete. Across a resistor, traversing **with** the assumed current gives $-IR$, and traversing against it gives $+IR$. Across an ideal source, negative-to-positive gives $+\mathcal E$ and positive-to-negative gives $-\mathcal E$. See [OpenStax: Kirchhoff's rules](https://openstax.org/books/college-physics-2e/pages/21-3-kirchhoffs-rules).
