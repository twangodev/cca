# Circuits Lab — build and observe

Simulation: [PhET Circuit Construction Kit: DC Virtual Lab](https://phet.colorado.edu/sims/html/circuit-construction-kit-dc-virtual-lab/latest/circuit-construction-kit-dc-virtual-lab_en.html).

The original observations below assume identical bulbs and a 9 V source.

## 1. Three bulbs in series

Build a series circuit with three bulbs and a 9 V source; label the bulbs 1, 2, and 3.

### a. Compare their brightness

**Original answer:** The brightness of each bulb is the same.

### b. Disconnect one bulb by detaching a connecting wire. What happens?

**Original answer:** If one bulb is disconnected, the whole circuit stops.

### c. Remove a bulb and reconnect, then remove another. How does brightness change?

**Original answer:** By taking out one bulb and reconnecting, the bulb gets brighter by 1.5× (voltage increases by 1.5×). When you take out another one, the bulb gets the maximum voltage output from the source.

> [!note] Brightness correction
> In an ideal equal-resistance model, going from three bulbs to two increases each bulb's voltage from 3 V to 4.5 V. Power scales as $V^2/R$, so it rises by 2.25×, not 1.5×. Real bulb resistance changes with temperature; brightness is not a linear voltmeter.

### d. Add a wire to turn off only one bulb. Where does it go, and why? Draw the circuit

![[assets/physics-3-circuits-bulb-bypass.svg]]

Circuit schematic of the simulation: three series bulbs, with a wire directly bridging the third bulb’s terminals. The bypass gives that bulb zero potential difference in the ideal-wire model; physical wire bends and UI current arrows are omitted.

**Original answer:** This causes the bulb to turn off because electricity typically likes to take the easiest path. The wire's resistance is $0\,\Omega$, causing the bulb's current to be 0 A.

> [!note] Explanation correction
> The wire bridges the bulb's two terminals. An ideal wire makes their potential difference zero, so no current passes through the bulb. Current can divide between paths; the terminal voltage explains the bypass.

## 2. Three bulbs in parallel

Build a parallel circuit with three bulbs and a 9 V source; label them 4, 5, and 6.

### a. Compare their brightness

**Original answer:** Each bulb has the same brightness and should be at its brightest.

### b. Disconnect one bulb. What happens?

**Original answer:** The other bulbs still shine at the same intensity.

### c. Remove one bulb, then another. How does brightness change?

**Original answer:** Taking out another light bulb has no effect.

### d. Compare bulbs 4–6 with bulbs 1–3

**Original answer:** Bulbs 4, 5, and 6's brightness is not affected when another bulb is removed. Bulbs 1, 2, and 3 get brighter when another series bulb is removed. Bulbs 4, 5, and 6 shine at maximum brightness, so they are brighter than 1, 2, and 3.

## 3. One bulb parallel to a two-bulb series branch

Build one bulb, 7, in parallel with two series bulbs, 8 and 9.

### a. Compare their brightness

**Original answer:** Bulb 7 is brighter than both 8 and 9.

### b. Disconnect bulb 7, then bulb 8. What happens?

**Original answer:** Literally nothing happens except that 9 may be turned off when you disconnect 8.

> [!note] Clarification
> Disconnecting 7 turns off 7 and leaves the 8–9 branch operating. Disconnecting 8 opens that branch, so both 8 and 9 turn off while 7 remains lit, for an ideal voltage source.

## 4. One bulb in series with a two-bulb parallel branch

Build bulb 10 in series with parallel bulbs 11 and 12.

### a. Compare their brightness

**Original answer:** Bulb 10 is brightest; 11 and 12 are equal.

### b. Disconnect bulb 10, then bulb 11. What happens?

**Original answer:** Disconnecting 10's wire means 11 and 12 will not work. Disconnecting 11 increases 12's brightness and decreases 10's.

The original observation agrees with the ideal equal-resistance circuit. [Series and parallel circuit reference](https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel).

## Original document

[Printable original](lab-intro-to-circuits.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
