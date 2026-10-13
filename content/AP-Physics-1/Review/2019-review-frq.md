# 2019 review: free-response working

[[AP-Physics-1/Review/index|Review archive]] · [Original student answer sheet](2019-review-frq.pdf)

> [!note] Scope of this record
> These are the student’s recorded answers and working, not an official answer key. The source contains no question prompts. Original choices and reasoning are preserved; substantive corrections are labeled separately. References to unprovided graphs, circuits, or choices cannot be fully checked from this answer sheet alone.

## 1. Unequal hanging masses

**A. Original work–energy derivation:**

$$
F=3mg-mg=2mg,\qquad W=Fd=2mgd,
$$

$$
2mgd=\frac12Mv^2=\frac12(4m)v^2=2mv^2,
$$

$$
gd=v^2,\qquad v=\sqrt{gd}.
$$

**B. Original answer:**

$$
W=Fd=0d=0\,\mathrm J.
$$

The sheet does not identify which force or system this zero-work claim refers to.

**C. Original answer:** $a_{\mathrm{com}}$ is less than $g$ because the left side causes negative acceleration of the system. The source compares this to a parachute slowing a falling block, with the smaller mass $m$ “pulling it back.”

> [!note] Acceleration needs a definition
> For an ideal Atwood setup with masses $m$ and $3m$, the individual acceleration magnitude is $g/2$. The center of mass also involves the opposite directions of their motions; it is not the same quantity as either mass’s acceleration. The original conclusion $a_{\mathrm{com}}<g$ is retained, but the missing prompt prevents checking its sign convention or requested explanation.

## 2. Ferris-wheel motion

**A.I. Original period:** $120\,\mathrm s$.

**A.II. Original speed calculation:**

$$
v=\frac{D}{T}=\frac{2\pi r}{T}=\frac{2\pi(30)}{120}\approx1.5708.
$$

If the radius is $30\,\mathrm m$, this speed is $1.5708\,\mathrm{m/s}$; the source omits units in its final value.

**B.I. Original force diagram:**

![[AP-Physics-1/Review/assets/physics_2-2019-review-frq-ferris-wheel-force-diagram.svg]]

*Redraw of the original normal-force and gravitational-force directions. Arrow lengths are schematic.*

The normal force points up and gravity points down.

**B.II. Original answer:** Up. The source says that after the block passes the midway point, centripetal force starts pulling up and is “transferred as normal force.”

**C. Original force calculation:**

$$
F=F_G+F_C,\qquad F_C=ma_R=\frac{mv^2}{r}=\frac{m_bv_b^2}{R},
$$

$$
F=m_bg+\frac{m_bv_b^2}{R}=m_b\left(g+\frac{v_b^2}{R}\right).
$$

**D. Original answer:** Greater. It says the force is composed of normal and centripetal force, with the normal force equal to weight.

> [!correction] Centripetal is the net radial force
> There is no separate centripetal force to transfer or add to the normal force. At the **bottom**, the actual forces satisfy $N-m_bg=m_bv_b^2/R$, so $N=m_b(g+v_b^2/R)>m_bg$. The part C formula matches that bottom-of-wheel normal force, while part D’s statement $N=m_bg$ is inconsistent with it. At other positions use the radial components of the actual forces. See [OpenStax: centripetal force](https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force).

## 3. Testing a spring

**A.I. Original idea:** Use conservation of energy to test the spring.

**A.II. Original relation:**

$$
kx^2=mv^2.
$$

**B. Original measurements:**

| Quantity | Symbol | Equipment |
| --- | --- | --- |
| Launch velocity | $v$ | Speed gun |
| Compression distance | $x$ | Meter stick |
| Block mass | $m$ | Scale |

Attach the spring horizontally to a wall. Point the speed gun at the opposite end. Compress it by $x$ using a block of known mass, release the block, and record launch velocity.

**C. Original analysis:** Solve for $k$ using the measured mass, launch velocity, and compression. Repeat a couple hundred times. If the calculated spring constant changes significantly over the tests, the company’s claim is false.

> [!note] Experimental model
> $k=mv^2/x^2$ assumes the initial spring energy becomes the block’s kinetic energy with negligible friction, spring-mass effects, and other losses. Repeated estimates should be compared with measurement uncertainty before concluding that $k$ changes.

**D.I. Original data plot:**

![[AP-Physics-1/Review/assets/physics_2-2019-review-frq-spring-length-data.svg]]

*Schematic comparison only: both lines begin near 25 cm, and A rises more steeply than B. Original plotted measurements are not transcribed as exact values or refitted; consult the linked source graph for its data points.*

[Original graph/diagram crop](assets/2019-review-frq-spring-length-data.jpg).

It plots spring length in centimeters against hanging mass in grams for springs A and B. Both start near $25\,\mathrm{cm}$; A’s fitted line is steeper. The linked original plot remains the data record; the SVG reproduces the comparison schematically without inventing exact numerical measurements for its drawn points.

**D.II. Original answer:** The period is the same in both cases because

$$
T=2\pi\sqrt{\frac{m}{k}}
$$

depends on mass and spring constant, not initial displacement or amplitude.

> [!note] Which cases share $k$?
> Amplitude independence applies to the **same ideal linear oscillator**. If this comparison instead refers to springs A and B in the graph, their slopes indicate different $k$, so their periods need not be equal. The sheet does not include the comparison prompt.

## 4. Sound in a tube

**A.I. Original period calculation:**

$$
T_0=\frac1{f_0}=\frac1{v/\lambda}
=\frac1{340/(2L)}
=\frac1{340/(2\times0.3)}
\approx0.001765\,\mathrm s.
$$

The calculation assumes $\lambda=2L$, $L=0.3\,\mathrm m$, and $v=340\,\mathrm{m/s}$. The tube’s end conditions are not shown.

**A.II. Original pressure graph at Z:**

![[AP-Physics-1/Review/assets/physics_2-2019-review-frq-pressure-oscillation.svg]]

*Normalized sinusoidal redraw over two periods, starting at $P_0$ and rising. Amplitude is schematic; the source specifies no pressure amplitude.*

Pressure oscillates sinusoidally about $P_0$ through two periods, starting at $P_0$ and initially increasing.

**B. Original frequency spectrum:**

![[AP-Physics-1/Review/assets/physics_2-2019-review-frq-frequency-spectrum.svg]]

*Qualitative redraw with three labeled peaks. Widths, heights and peak spacing are schematic, not measured spectral data or a claim about harmonic ratios.*

Three peaks are labeled $f_0$, $f_1$, and $f_2$.

**C. Original answer:** Increase. Wavelength remains fixed, so increasing wave speed increases the fundamental frequency.
