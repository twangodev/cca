# Homework 2.8B — Geometry and related rates

Reviewed handwritten work, pages 1–3. Full textbook questions are missing; the numbered work, geometry sketches and original answers are retained. Related: [[HW2.8A|Related rates]].

## 22. Right-triangle rate

![[../assets/diagrams/ab_home_1-hw2-8b-22-triangle.svg|Right triangle with legs 8 and 1]]

Reconstructed from the labeled sides $8$, $1$, and $\sqrt{65}$; the unresolved rate sign is discussed below.

**Student work:** $a^2+b^2=c^2$ implies $a a'+b b'=c c'$. At $a=8$, $b=1$, $c=\sqrt{65}$, the sheet writes $8a'+0=\sqrt{65}(1)$, then boxes

$$
a'=-\frac{\sqrt{65}}8\text{ m/s}.
$$

> [!correction]
> The displayed substitution with $c'=+1$ gives **positive** $a'=\sqrt{65}/8$. The boxed negative result would require $c'=-1$. Because the original prompt is absent, the sign of the given hypotenuse rate cannot be resolved from this sheet.

## 23. Separation rate

![[../assets/diagrams/ab_home_1-hw2-8b-23-motion.svg|Separation geometry]]

Schematic redraw of the source geometry: the vertical separation is $100+140=240$ and the horizontal separation is $100$. Dashed lines show the separation and its right-triangle construction.

**Student work:** $a a'+b b'=c c'$. At the shown instant, $a=240$, $a'=25+35=60$, $b'=0$, $c=260$:

$$
c'=\frac{240\cdot60}{260}=\boxed{\frac{720}{13}\text{ km/h}}.
$$

## 27. Filling a trapezoidal trough

![[../assets/diagrams/ab_home_1-hw2-8b-27-trough.svg|Trapezoidal trough cross-section]]

Full trough cross-section, with source dimensions in centimeters.
![[../assets/diagrams/ab_home_1-hw2-8b-27-water.svg|Water cross-section]]

Schematic water cross-section showing the two extra widths $b$ and depth $h$. The calculation below converts lengths to meters.
![[../assets/diagrams/ab_home_1-hw2-8b-27-similarity.svg|Similar triangles in the trough]]

Similar-triangle construction giving $b/h=25/50=1/2$.

**Student work:** The full cross-section has top width $80$, bottom width $30$, height $50$, so $80-2a=30$ gives $a=25$. Similarity gives $25/50=b/h$, hence $b=h/2$.

Converting the base width to $0.3$ m and using trough length $10$ m:

$$
V=\frac{0.3+(0.3+2b)}2h(10)=5h^2+3h.
$$

$$
\frac{dV}{dt}=(10h+3)\frac{dh}{dt}.
$$

At $h=0.3$, $dV/dt=0.2$:

$$
0.2=6\frac{dh}{dt},\qquad\boxed{\frac{dh}{dt}=\frac1{30}\text{ m/min}}.
$$

## 29. Filling a cone

![[../assets/diagrams/ab_home_1-hw2-8b-29-cone.svg|Cone radius and height]]

Cone geometry reconstructed from the written relation $r=h/2$; the perspective drawing is schematic.

**Student work:** $r=h/2$ gives

$$
V=\frac13\pi r^2h=\frac\pi{12}h^3,\qquad \frac{dV}{dt}=\frac\pi4h^2\frac{dh}{dt}.
$$

At $h=10$, $dV/dt=30$:

$$
\boxed{\frac{dh}{dt}=\frac6{5\pi}\text{ ft/min}}.
$$

## 30. Angle of elevation

![[../assets/diagrams/ab_home_1-hw2-8b-30-elevation.svg|Angle of elevation triangle]]

Reconstructed elevation triangle with the source lengths and horizontal motion of $8$ ft/s.

**Student work:** $x^2+100^2=200^2$, so $x=100\sqrt3$. Also $\sin\theta=1/2$, hence $\theta=\pi/6$.

$$
\tan\theta=\frac{100}{x},\qquad \sec^2\theta\,\theta'=-\frac{100}{x^2}x'.
$$

With $x'=8$:

$$
\theta'=-\frac{100}{(100\sqrt3)^2}\cos^2\frac\pi6(8)=-\frac1{50}.
$$

The source labels the answer $-1/50\text{ ft/s}$.

> [!correction]
> This is an **angle** rate: $\boxed{-1/50\text{ rad/s}}$, not feet per second.

## 31. Equilateral triangle area

![[../assets/diagrams/ab_home_1-hw2-8b-31-equilateral.svg|Equilateral triangle with altitude]]

Equilateral triangle with side $s$, altitude $h$, and half-base $s/2$.

**Student work:**

$$
h^2+(s/2)^2=s^2,\quad h=\frac{\sqrt3}{2}s,\quad A=\frac{\sqrt3}{4}s^2.
$$

$$
\frac{dA}{dt}=\frac{\sqrt3}{2}s\frac{ds}{dt}=\frac{\sqrt3}{2}(30)(10)=\boxed{150\sqrt3\text{ cm}^2/\text{min}}.
$$

## 33. Right-triangle dimensions when $c'=0$

![[../assets/diagrams/ab_home_1-hw2-8b-33-triangle.svg|Triangle with changing legs]]

Source geometry and rates, with the leftward motion increasing the horizontal leg $a$ and downward motion decreasing $b$; $c$ is fixed.

**Student work:** $a a'+b b'=c c'$. With $a=3$, $a'=0.2$, $b'=-0.15$, $c'=0$:

$$
3(0.2)+b(-0.15)=0\quad\Longrightarrow\quad b=4.
$$

Then $c=\sqrt{3^2+4^2}=\boxed5$.

## 39. Parallel resistances

**Student work:**

$$
\frac1R=\frac1{R_1}+\frac1{R_2},
$$

$$
-R^{-2}R'=-R_1^{-2}R_1'-R_2^{-2}R_2',
$$

$$
\boxed{R'=\frac{R_1^{-2}R_1'+R_2^{-2}R_2'}{R^{-2}}}.
$$

The original numeric answer is $\boxed{107/810\text{ }\Omega/\text{s}}$. The resistance values and rates used to obtain it are not written on the page, so that number cannot be checked.

## 41. Law of cosines with a changing angle

**Student work:**

$$
c=\sqrt{A^2+B^2-2AB\cos\theta},\qquad
c'=\frac{AB\sin\theta\,\theta'}{\sqrt{A^2+B^2-2AB\cos\theta}}.
$$

The sheet substitutes $A=12$, $B=15$, $\theta=\pi/3$ and $\theta'=2^\circ/\text{min}=\pi/90\text{ rad/min}$, then boxes $\pi\sqrt7/21\text{ m/min}$.

**Arithmetic check:** These substitutions give $c=\sqrt{189}=3\sqrt{21}$ and

$$
c'=\frac{180(\sqrt3/2)(\pi/90)}{3\sqrt{21}}=\boxed{\frac{\pi\sqrt7}{21}\text{ m/min}}.
$$

The original result is retained; the expanded calculation makes its arithmetic explicit.

## 45. Changing viewing angle

![[../assets/diagrams/ab_home_1-hw2-8b-45-viewing.svg|Viewing angle geometry]]

Right-triangle construction for $\tan\theta=5/a$.

**Student work:** $\sin(\pi/3)/5=\sin(\pi/6)/a$, so $a=5/\sqrt3$. With $\tan\theta=5/a$,

$$
\sec^2\theta\,\theta'=-5a^{-2}a',\qquad a'=-\frac{\sec^2\theta\,\theta'}{5a^{-2}}.
$$

At $\theta=\pi/3$ and $\theta'=-\pi/6$:

$$
\boxed{a'=\frac{10\pi}{9}\text{ km/min}}.
$$

## 46. Circular motion

![[../assets/diagrams/ab_home_1-hw2-8b-46-circle.svg|Circular motion and 6-8-10 triangle]]

Schematic circle construction and the source $6$–$8$–$10$ triangle at the given instant.

**Student work:** $\sin\theta=h/10$, so $h=10\sin\theta$ and $h'=10\cos\theta\,\theta'$. Using $\cos\theta=8/10$, $\theta'=\pi$:

$$
\boxed{h'=8\pi\text{ m/min}}.
$$

## 48. Law of cosines with changing sides

![[../assets/diagrams/ab_home_1-hw2-8b-48-sides.svg|Triangle with 45-degree included angle]]

Reconstructed triangle with source side labels $a=3/4$, $b=1/2$, and included angle $45^\circ$; these labels alone do not determine the missing side rates.

**Student work:** $c=\sqrt{a^2+b^2-2ab\cos\theta}$. Holding $\theta=\pi/4$ constant,

$$
c'=\frac{2aa'+2bb'-2(\sqrt2/2)(ab'+ba')}{2\sqrt{a^2+b^2-2ab\cos\theta}}.
$$

The original boxed answer is $\boxed{\sqrt{13-6\sqrt2}\text{ mi/h}}$. The sketch marks distances $3/4$ and $1/2$; the side rates and time are not written, so the numerical substitution cannot be reconstructed reliably. Crossed-out attempts are superseded by the formula above.

## Original pages

[[../assets/HW2.8B.pdf|Original handwritten pages (PDF)]]
