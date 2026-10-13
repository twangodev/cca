# Homework 5.2D — volume formulas and cross sections

James Ding's handwritten work, with the textbook prompts absent. [Original two-page homework](../assets/HW5.2D.pdf). Related: [[HW5.2A.md|disk practice]] and [[HW5.2B.md|washer practice]].

## Page 1

### 47 — cone

Radius at $x$: $rx/h$.

$$V=\pi\int_0^h\left(\frac rhx\right)^2dx=\frac{\pi r^2}{h^2}\left[\frac{x^3}{3}\right]_0^h=\frac13\pi r^2h.$$

### 48 — frustum

$$y=\frac{R-r}{h}x+r.$$

With $u=(R-r)x/h+r$, $du=(R-r)dx/h$:

$$V=\pi\int_0^h\left(\frac{R-r}{h}x+r\right)^2dx=\frac{\pi h}{3(R-r)}(R^3-r^3)=\frac{\pi h}{3}(R^2+Rr+r^2).$$

> [!note] Substitution bounds
> The original temporarily keeps $0,h$ as bounds on a $u$ integral. Correct $u$ bounds are $r,R$. The final formula is correct; at $R=r$ it reduces to the cylinder formula without using the division by $R-r$.

### 54 — square cross sections across a circular base

$$x^2+y^2=r^2,\quad s=2y=2\sqrt{r^2-x^2},\quad A=s^2=4(r^2-x^2).$$

$$V=\int_{-r}^r4(r^2-x^2)dx=8\int_0^r(r^2-x^2)dx=8\left[r^2x-\frac{x^3}{3}\right]_0^r=\frac{16r^3}{3}.$$

### 56 — equilateral-triangle cross sections

$$A=\frac{\sqrt3}{4}a^2=\frac{\sqrt3}{4}(1-x)^2.$$

$$V=\frac{\sqrt3}{4}\int_0^1(x^2-2x+1)dx=\frac{\sqrt3}{4}\left[\frac{x^3}{3}-x^2+x\right]_0^1=\frac{\sqrt3}{12}.$$

### 57 — square cross sections

$$A=(1-x)^2,\qquad V=\int_0^1(1-x)^2dx=\left[\frac{x^3}{3}-x^2+x\right]_0^1=\frac13.$$

### 58 — square cross sections

The sketch labels $x=\sqrt{1-y}$. The source uses $s=2\sqrt{1-y}$, $A=4(1-y)$.

$$V=4\int_0^1(1-y)dy=4[y-y^2/2]_0^1=2.$$

### 59 — triangular cross sections

The source uses $b=h=1-x^2$, giving

$$A=\frac12(1-x^2)^2.$$

$$V=\frac12\int_{-1}^1(1-2x^2+x^4)dx=\int_0^1(1-2x^2+x^4)dx=\left[x-\frac23x^3+\frac15x^5\right]_0^1=\frac8{15}.$$

## Page 2

### 60 — circular cross sections

The source labels $x=\sqrt{2-y}$ and writes “$r=2\sqrt{2-y}$,” then uses

$$A=\frac\pi4(2\sqrt{2-y})^2,\qquad V=\pi\int_0^2(2-y)dy=\pi[2y-y^2/2]_0^2=2\pi.$$

> [!warning] Radius label correction
> The factor $\pi/4$ means $2\sqrt{2-y}$ is the **diameter**, not the radius. The radius used in the actual integral is $\sqrt{2-y}$; the final integral and answer are consistent with that interpretation.

### 62(a) — triangular cross sections with fixed height

$$x^2+y^2=r^2,\quad b=2y=2\sqrt{r^2-x^2},\quad A=\frac12bh=h\sqrt{r^2-x^2}.$$

Original final setup, not evaluated:

$$V=\int_{-r}^rh\sqrt{r^2-x^2}\,dx=2h\int_0^r\sqrt{r^2-x^2}\,dx.$$

### 63(a) — torus setup

$$(x-R)^2+y^2=r^2,\qquad x=R\pm\sqrt{r^2-y^2}.$$

The source writes the positive branch while deriving the radii; both branches occur in its washer integral:

$$V=\pi\int_{-r}^{r}[(R+\sqrt{r^2-y^2})^2-(R-\sqrt{r^2-y^2})^2]dy.$$

By symmetry this becomes twice the integral over $[0,r]$.

### 63(b) — torus evaluation

$$V=8\pi R\int_0^r\sqrt{r^2-y^2}\,dy=2\pi^2r^2R.$$

The handwritten antiderivative is

$$\frac12y\sqrt{r^2-y^2}+\frac12\sin^{-1}(y/r),$$

but the following evaluation uses an $r^2$ multiplier on the inverse sine.

> [!warning] Intermediate correction
> The correct antiderivative is $\frac12[y\sqrt{r^2-y^2}+r^2\sin^{-1}(y/r)]$. This produces the original correct final result. The usual non-self-intersecting torus interpretation assumes $R\ge r>0$.

## Regenerated diagrams and editable charts

The diagrams below use the written equations and dimensions; qualitative drawings are labeled as schematics. Original visual work remains available in the linked printable PDF.

![[../assets/diagrams/ab-home-6-cone.svg|cone]]

Vector schematic of the solid and the radii used in the written volume formula; dimensions are symbolic and the perspective is illustrative.

![[../assets/diagrams/ab-home-6-frustum.svg|frustum]]

Vector schematic of the solid and the radii used in the written volume formula; dimensions are symbolic and the perspective is illustrative.

![[../assets/diagrams/ab-home-6-triangle-equilateral.svg|triangle equilateral]]

Regenerated base $0\le y\le1-x$, $0\le x\le1$, and the cross section specified by the written area formula.

![[../assets/diagrams/ab-home-6-circle-square-sections.svg|circle square sections]]

Regenerated from the written circle equation and square side length. This separates the base and cross section rather than copying the original perspective sketch.

![[../assets/diagrams/ab-home-6-triangle-square.svg|triangle square]]

Regenerated base $0\le y\le1-x$, $0\le x\le1$, and the cross section specified by the written area formula.

![[../assets/diagrams/ab-home-6-parabolic-square-base.svg|parabolic square base]]

Regenerated from the written boundary and cross-section length. The full symmetric base follows the integral setup; the source sketches for 58 and 60 show only the right-hand boundary.

![[../assets/diagrams/ab-home-6-parabolic-triangle-base.svg|parabolic triangle base]]

Regenerated from the written boundary and cross-section length. The full symmetric base follows the integral setup; the source sketches for 58 and 60 show only the right-hand boundary.

![[../assets/diagrams/ab-home-6-parabolic-circle-base.svg|parabolic circle base]]

Regenerated from the written boundary and cross-section length. The full symmetric base follows the integral setup; the source sketches for 58 and 60 show only the right-hand boundary.

