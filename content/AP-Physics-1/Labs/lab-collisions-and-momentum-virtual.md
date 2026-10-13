# Collisions and Momentum Lab

AP Physics 1 · California Crosspoint High School · Mr. Darrell Yee.

Related: [[prelab-collisions-and-momentum|Prelab]].

## Objective

Predict and test the resulting motion when two objects collide in elastic and inelastic collisions.

## Procedure

1. Measure the masses of the carts and hexagonal masses.
2. For each case, measure the initial and final velocities. Arrange cart magnets to repel or attract for elastic and inelastic trials.

| Case | Interaction | Cart 1 | Cart 2 |
| --- | --- | --- | --- |
| 1 | Elastic collision | Blue with 4 masses | Blue with no masses, at rest |
| 2 | Inelastic collision | Blue with 2 masses | Blue with 2 masses, at rest |
| 3 | Explosion | Grey with no masses, at rest | Blue with 4 masses, at rest |

## Assignment 1: data

| Item | Mass |
| --- | --- |
| One hexagonal mass | 125 g |
| Blue cart | 315 g = 0.315 kg |
| Blue cart with 2 masses | 565 g = 0.565 kg |
| Blue cart with 4 masses | 815 g = 0.815 kg |
| Grey cart | 265 g = 0.265 kg |

| Case | Initial cart 1 (m/s) | Initial cart 2 (m/s) | Final cart 1 (m/s) | Final cart 2 (m/s) |
| --- | --- | --- | --- | --- |
| 1 | 0.496 | 0 | 0.159 | 0.668 |
| 2 | 0.873 | 0 | 0.412 | 0.412 |
| 3 | 0 | 0 | 0.859 | 0.276 |

> [!note] Direction missing from source table
> Case 3's positive entries are speed magnitudes. The exploding carts move in opposite directions; use opposite signs when summing momentum.

## Assignment 2: calculations

### a. Calculate theoretical final velocities in Case 1

**Original work**, solving a system of equations:

$$
\begin{aligned}
m_1v_1&=m_1v_1'+m_2v_2',\\
v_1-v_2&=-(v_1'-v_2')=-v_1'+v_2',\\
v_2'&=v_1-v_2+v_1',\\
m_1v_1&=m_1v_1'+m_2(v_1-v_2+v_1').
\end{aligned}
$$

$$v_1'=0.2195\,\mathrm{m/s},\qquad v_2'=0.7155\,\mathrm{m/s}.$$

These theoretical results differ from the recorded measured velocities; both sets are preserved.

### b. Calculate Case 2 velocities and Case 3 final momenta; compare the momenta

**Original work, Case 2:**

$$m_1v_1=(m_1+m_2)v,\qquad v=0.4365\,\mathrm{m/s}.$$

**Original work, Case 3:**

$$
p=mv,\qquad p_1'=m_1v_1'=0.2276\,\mathrm{kg\,m/s},\qquad
p_2'=m_2v_2'=0.2249\,\mathrm{kg\,m/s}.
$$

**Original explanation:** The momentums of the two carts theoretically should be the same and are around the same. The explosion releases an equal amount of energy to both carts, which means the momentum on both sides is the same. Because Cart 2 is heavier than Cart 1, its velocity would be less.

> [!warning] Momentum and energy correction
> With negligible external impulse, the initially stationary system has zero total momentum. The carts acquire approximately equal momentum **magnitudes in opposite directions**. Their kinetic energies need not be equal: $K=p^2/(2m)$, so the lighter cart has greater kinetic energy for equal momentum magnitude. The equal momentum comes from conservation, not equal energy release.

## Assignment 3: discussion questions

### a. Compare the forces and impulses during a collision

**Original answer:** The forces the two carts exert are the same. This is supported by Newton's third law, which states “For every action (force) in nature there is an equal and opposite reaction.” The impulses are also the same, as they have the same force and $\Delta p=F\Delta t$.

> [!note] Direction correction
> The forces and impulses have equal magnitudes and opposite directions. For varying contact force, impulse is the force–time integral.

### b. In which cases should kinetic energy be conserved?

**Original answer:** Case 1.

### c. In which cases should momentum be conserved?

**Original answer:** Cases 1 and 2.

> [!warning] Correction
> Total momentum is conserved in **all three cases**, including the explosion, when external impulse is negligible. Kinetic energy is conserved in the ideal elastic collision only. [Momentum reference](https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum).

## Original document

[Printable original](lab-collisions-and-momentum-virtual.pdf). Measurements and original answers are preserved; review notes label substantive corrections.
