# Chapters 16–19 — electricity and circuits

[[AP-Physics-1/Homework/index|Homework index]] · [Original student submission](chapter-16-19.pdf)

> [!note] Source scope
> This is a transcription of the student submission. The assignment questions and many referenced diagrams are absent from the source; their wording has not been reconstructed. Numbering and original answers are preserved. Review callouts identify substantive corrections or limits.

## Question 1 — electron and proton

Original answer: the particles attract with equal forces, “just like magnets.” It compares electrons to a magnet's negative side and protons to its positive side.

> [!tip] Correction — electric charge
> Electrons and protons have opposite **electric charges**, so their interaction is electrostatic. Magnetic north and south poles are not positive and negative electric charges. See [OpenStax, electric charge and electric field](https://openstax.org/books/college-physics/pages/18-introduction-to-electric-charge-and-electric-field).

## Question 2 — accelerations

The forces have the same magnitude, but the proton has greater mass, so the electron accelerates faster: $a=F/m$.

## Question 3 — Ohm's law

“Nope.” With $V=IR$, doubling $V$ while keeping $R$ constant doubles $I$. Voltage is directly proportional to current for fixed resistance.

## Question 4 — resistance and wire diameter

$$
R=\frac{\rho L}{A},\qquad A=\frac\pi4d^2.
$$

For the same resistivity and length, four times the resistance requires one-quarter the area:

$$
4R=\frac{\rho L}{A/4},\qquad
\frac A4=\frac\pi4\left(\frac d2\right)^2.
$$

Wire A's diameter must be one-half of wire B's diameter.

Original closing sentence: “wire A's diameter must be wire A's radius.”

> [!tip] Reference correction
> The intended comparison is with **wire B's radius**: $d_A=d_B/2=r_B$. A wire's diameter is twice its own radius.

## Question 5 — stretched wire

With constant volume, doubling the length halves the cross-sectional area:

$$
R=\frac{\rho L}{A},\qquad
R'=\frac{\rho(2L)}{A/2}=4R.
$$

Resistance becomes four times as large, assuming unchanged resistivity.

## Question 6 — $25\,\mathrm W$ and $100\,\mathrm W$ bulbs

### Original calculation

| Bulb | Power | Current | Resistance |
| --- | --- | --- | --- |
| A | $25\,\mathrm W$ | $0.208\,\mathrm A$ | $576.923\,\Omega$ |
| B | $100\,\mathrm W$ | $0.833\,\mathrm A$ | $144.058\,\Omega$ |

Using $P=IV$ and $V=IR$, the $100\,\mathrm W$ bulb has smaller resistance than the $25\,\mathrm W$ bulb at the same rated voltage.

> [!tip] Rounding clarification
> These numbers imply $120\,\mathrm V$. Directly using $R=V^2/P$ gives $576\,\Omega$ and $144\,\Omega$; the small differences in the original come from rounded intermediate currents.

## Question 7 — resistance and energy per minute

**A.** Using $V=IR$, $R=20\,\Omega$.

**B.** Using $P=IV$, $P=7.2\,\mathrm W$. The source writes its conversion as $7.2\,\mathrm W\times(1\,\mathrm J/1\,\mathrm s)\times(60\,\mathrm s/1\,\mathrm m)=432\,\mathrm{J/m}$.

> [!tip] Unit correction
> Here “m” means **minute**, not meter. $7.2\,\mathrm{J/s}$ over $60\,\mathrm s$ transfers $432\,\mathrm J$, or $432\,\mathrm{J/min}$. The original extra $\mathrm{J/s}$ factor is not a unit conversion for watts.

## Question 8 — ranking

$B=E>C=D>A=F$.

## Question 9 — eight series bulbs

**A.**

$$
V_n=\frac{110\,\mathrm V}{8}=13.75\,\mathrm V.
$$

The source labels this divided voltage $V_T$; $V_n$ distinguishes a single bulb's voltage from total voltage.

**B.** In a series circuit, $I_T=I_n$:

$$
R_n=\frac{V_n}{I_T}=\frac{13.75\,\mathrm V}{0.5\,\mathrm A}=27.5\,\Omega,
$$

$$
P_n=I_TV_n=6.875\,\mathrm W.
$$

## Question 10 — parallel pair in series with a resistor

### A — equivalent resistance

Let $R_P$ be the parallel combination of $820\,\Omega$ and $680\,\Omega$, and $R_R$ the right-hand $470\,\Omega$ resistor. The source initially calls the latter $R_S$; it is consistently $R_R$ here.

$$
\frac1{R_P}=\frac1{820\,\Omega}+\frac1{680\,\Omega},
\qquad R_P\approx371.73\,\Omega.
$$

Treating the parallel combination as one equivalent resistor:

$$
R_T=R_P+R_R=841.73\,\Omega.
$$

### B — current

$$
V_T=I_TR_T,\qquad I_T=0.014\,\mathrm A.
$$

### C — voltage drops

Let $V_L$, $V_M$ and $V_R$ denote the drops across the $820\,\Omega$, $680\,\Omega$ and $470\,\Omega$ resistors.

$$
I_T=I_P=I_R,\qquad V_R=I_RR_R=6.58\,\mathrm V.
$$

The left and middle resistors are parallel, so their voltage drops are equal:

$$
V_P=V_L=V_M=V_T-V_R=5.42\,\mathrm V.
$$

> [!tip] Rounding clarification
> The source uses $0.014\,\mathrm A$ as a rounded current. For the implied $12\,\mathrm V$ source, unrounded current is about $0.014256\,\mathrm A$, giving $V_R\approx6.700\,\mathrm V$ and $V_P\approx5.300\,\mathrm V$.

## Question 11 — closing a switch

All three resistors have resistance $R$.

### A — equivalent resistance

Open:

$$
R_T=R_1+R_3=2R.
$$

Closed:

$$
R_T=R_1+\frac{R_2R_3}{R_2+R_3}=R+\frac R2=\frac32R.
$$

Equivalent resistance decreases by $R/2$ when switch S closes.

### B — currents

Open: $I_T=I_1=I_3$.

Closed: $I_T=I_1=I_2+I_3$.

Original conclusion: currents increase except $I_3$, which decreases.

### C — voltages

Open: $V_T=V_1+V_3$.

Closed: $V_T=V_1+V_2=V_1+V_3$.

Original conclusion: $V_2=V_3$; $V_2$ increases, $V_3$ decreases, and $V_1$ increases.

### D — total power

Both states have $P_T=I_TV_T$. The original concludes: “Because $I_T$ increases, the power increases when S is open.”

> [!tip] Switch-state correction
> At fixed source voltage, closing S lowers equivalent resistance and increases total current and total power: $P_T=V_T^2/R_T$. The original sentence should say power increases when S is **closed**. The resistor relationships follow [OpenStax, resistors in series and parallel](https://openstax.org/books/college-physics/pages/21-1-resistors-in-series-and-parallel).

## Question 12 — nested resistor network

![[AP-Physics-1/Homework/assets/physics-1-nested-resistor-network.svg|nested resistor network]]

Vector redraw of the original battery, terminals, junctions A/B/C, and six-resistor topology. Individual resistance values are not supplied.

The diagram has $R_1$ in series with a network consisting of $R_2$ parallel to $R_3+(R_4\parallel(R_5+R_6))$.

### Original reductions

$$
\frac1{R_{P456}}=\frac1{R_4}+\frac1{R_5+R_6},
\qquad R_{P456}=1.86\,\mathrm{k\Omega}.
$$

The source's next line writes $R_{23P456}=1/R_2+1/(R_3+R_{P456})$ and reports $R_{23P456}=1.74\,\mathrm{k\Omega}$.

> [!tip] Reciprocal correction
> For the parallel reduction, the left side must be $1/R_{23P456}$:
> $$\frac1{R_{23P456}}=\frac1{R_2}+\frac1{R_3+R_{P456}}.$$
> The source does not include the individual resistor values, so the reported numerical reductions cannot be independently checked.

Then:

$$
R_T=R_1+R_{23P456}=2.8\,\mathrm{k\Omega}+1.74\,\mathrm{k\Omega}=4.54\,\mathrm{k\Omega}.
$$

## Question 13 — junction and loop equations

$$
I_1=I_2+I_3.
$$

Assume $I_2$ flows right.

Loop 1, $V_1\to R_2\to R_1\to V_1$:

$$
9\,\mathrm V-(18\,\Omega)I_2-(22\,\Omega)I_1=0.
$$

Loop 2, $V_3\to R_2\to V_3$:

$$
6\,\mathrm V+(18\,\Omega)I_2=0.
$$

Original solutions:

$$
I_1=\frac{15}{22}\,\mathrm A,\qquad
I_2=-\frac13\,\mathrm A,\qquad I_3=\frac{66}{66}\,\mathrm A.
$$

The original labels both $I_1\approx0.68\,\mathrm A$ and $I_2\approx0.33\,\mathrm A$ with leftward arrows. $I_2$'s negative sign means it actually flows left relative to its assumed rightward direction; the reference direction for $I_1$ is not supplied.

> [!tip] Arithmetic correction
> The written equations give $I_3=I_1-I_2=15/22+1/3=67/66\,\mathrm A\approx1.015\,\mathrm A$, not $66/66\,\mathrm A$.

## Question 14 — adding another parallel bulb

Adding a bulb in parallel decreases total resistance and increases total current. The series bulb $R_1$ becomes brighter, with a larger voltage drop. Consequently, the parallel bulbs have a smaller voltage drop and become dimmer.

This explanation assumes a fixed source voltage, a series bulb $R_1$, and the remaining bulbs in parallel. The source's full circuit diagram is absent.
