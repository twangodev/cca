# Homework 8 — related rates, linearization and extrema

Reviewed against all five handwritten pages. [[../assets/HW_8.pdf|Original homework]]. The textbook prompts are absent; recorded dimensions, equations and conclusions are preserved, with uncertainty noted where needed.

## Section 3.9

### 29. A trapezoidal trough

The sketches show a cross-section with top width 80, bottom width 30 and height 50; the volume calculation converts these dimensions to meters and uses trough length 10 m. Let $h$ be water depth and $b$ the added half-width:

$$
80-2a=30\Rightarrow a=25,\qquad\frac{50}{25}=\frac hb\Rightarrow b=\frac h2.
$$

After conversion to meters, the student's volume is

$$
V=\frac12[0.3+(0.3+2b)]10h
=10h(0.3+h/2)=3h+5h^2.
$$

Thus $V'=(3+10h)h'$. At $h=0.3$ and $V'=0.2$,

$$
0.2=6h'\Rightarrow h'=1/30\text{ m/min}.
$$

![[../assets/diagrams/ab-home-6-trough-similar-triangles.svg|trough similar triangles]]

Regenerated from the recorded centimeter dimensions and similar-triangle construction. Water depth is schematic; the calculation converts lengths to meters.

### 44. Angle in a right triangle

The sketch uses fixed horizontal distance 3 and opposite side $s$, so $\tan\theta=s/3$. The work takes $\theta'=4(2\pi)=8\pi$ and evaluates at $\tan\theta=1/3$:

$$
s'=3\sec^2\theta\,\theta'=24\pi\left(1+\frac19\right)=\frac{80\pi}3\text{ km/min}.
$$

### 50. Distance between clock-hand tips

The sketch labels hand lengths 8 and 4 mm. By the cosine rule,

$$
s^2=8^2+4^2-2(8)(4)\cos\theta.
$$

At $\theta=\pi/6$, $s=\sqrt{80-32\sqrt3}$. The recorded angular difference rate is $\theta'=\pi/6-2\pi=-11\pi/6$ per hour. Differentiate:

$$
2ss'=64\sin\theta\,\theta',\qquad
s'=\frac{16}{\sqrt{80-32\sqrt3}}\left(-\frac{11\pi}6\right).
$$

The original boxed numerator is $-176\pi$, without the factor 6.

> [!correction] Final multiplication
> With the recorded angular rate, the corrected rate is $-88\pi/[3\sqrt{80-32\sqrt3}]$ mm/hour. The sign assumes the angle is decreasing at the instant represented by the sketch; the omitted prompt is needed to establish that instant independently.

## Section 3.10 — linearization

### 2. Sine at $a=\pi/6$

$$
L(x)=f(a)+f'(a)(x-a)=\sin\frac\pi6+\cos\frac\pi6\left(x-\frac\pi6\right)
=\frac12+\frac{\sqrt3}2\left(x-\frac\pi6\right).
$$

### 26. Approximating $\sqrt{100.5}$

For $f(x)=\sqrt x$, $f(100)=10$ and $f'(100)=1/20$:

$$
L(x)=10+\frac1{20}(x-100),\qquad L(100.5)=10+\frac1{40}=10.025.
$$

Student conclusion: $\sqrt{100.5}$ is a little less than 10.025. The sketch illustrates the tangent above the concave-down curve.

### 28. Approximating $\cos29^\circ$

$29^\circ=29\pi/180$ radians. Linearize cosine at $\pi/6$:

$$
L(x)=\frac{\sqrt3}2-\frac12\left(x-\frac\pi6\right),\qquad
L\left(\frac{29\pi}{180}\right)=\frac{\sqrt3}2+\frac\pi{360}.
$$

Student conclusion: $\cos29^\circ$ is a little less than this value, consistent with the tangent lying above the curve near 30°.

## Section 4.1

### 6. Extrema from an omitted graph

Original entries: no absolute maximum; local maxima $(3,4),(6,3)$; local minimum $(2,2)$; absolute minimum $(4,1)$. A second local-minimum entry is crossed out.

### 7 and 10. Constructed graphs

![[../assets/diagrams/ab-home-6-extrema-schematics.svg|extrema schematics]]

Qualitative redraws of the student’s two constructed graphs, preserving the visible endpoint dots, turning points, and flattening. Only the source’s $x$ labels are numerical; no $y$ values or formulas are assigned.

### 41. Critical numbers of $f(\theta)=2\cos\theta+\sin^2\theta$

$$
f'(\theta)=-2\sin\theta+2\sin\theta\cos\theta=2\sin\theta(\cos\theta-1).
$$

The derivative has no undefined points. Zeros occur when $\sin\theta=0$ or $\cos\theta=1$; the combined original answer is $\theta=\pi k$, $k\in\mathbb Z$.

### 44. Critical number of $f(x)=x^{-2}\ln x$

Domain $x>0$.

$$
f'(x)=x^{-3}-2x^{-3}\ln x=x^{-3}(1-2\ln x).
$$

The factor $x^{-3}$ is never zero; $\ln x=1/2$, giving $x=e^{1/2}$.

### 51. Absolute extrema on $[-2,3]$

$$
f(x)=3x^4-4x^3-12x^2+1,\qquad
f'(x)=12x(x-2)(x+1).
$$

Critical numbers: $-1,0,2$. The recorded evaluations are $f(-1)=-4$, $f(0)=1$, $f(2)=-31$, and endpoint $f(-2)=33$. The endpoint value at 3 is handwritten unclearly.

> [!note] Verified endpoint
> Direct substitution gives $f(3)=28$. This leaves the student's final answers unchanged: absolute maximum $(-2,33)$ and absolute minimum $(2,-31)$.

## Section 4.2

### 25. A lower bound

The sketch starts from $f(1)=10$ and illustrates a minimum slope 2 over three units. The written calculation is $2(3)=6$, $10+6=16$, giving minimum possible value $f(4)=16$.

### Additional mean value theorem examples

The written derivative identifies the function as $f(x)=1/(x-1)$.

A. On $[2,3]$ the average slope is $(0.5-1)/(3-2)=-1/2$. Solve

$$
-\frac1{(c-1)^2}=-\frac12\Rightarrow(c-1)^2=2.
$$

The original answer $c=1+\sqrt2$ lies in $(2,3)$; the other algebraic root does not.

B. On $[-1,2]$, the average slope is $(1+0.5)/3=1/2$. The student observes that $f'(x)$ is negative everywhere it exists, so no such $c$ exists. The explanation notes the vertical asymptote at $x=1$; the final phrase “MVT holds” is misleading.

> [!correction] Hypothesis fails
> The mean value theorem does not apply on $[-1,2]$ because the function is not continuous at 1. The absence of $c$ is therefore consistent with the theorem.

## Following questions on page 5

### 1. Critical numbers depend on the function's domain

$f(x)=x^{2/3}$ has domain $\mathbb R$ and derivative $\tfrac23x^{-1/3}$, undefined at 0, so 0 is a critical number.

$g(x)=x^{-2/3}=1/x^{2/3}$ has domain $x\ne0$ and derivative $-\tfrac23x^{-5/3}$. It has no critical numbers: 0 is outside its domain. Original conclusion: False (the statement itself is absent).

### 2. Short entry

Only $f(x)=\sin x$ is written. No original prompt or further work is included.

### 3. Existence and uniqueness of a root

The equation is

$$
(x-20)^{101}+(x-20)^5+x-20=e.
$$

Set $F(x)=(x-20)^{101}+(x-20)^5+x-20-e$. It is a continuous polynomial. The student's work notes $F(0)<0$ and $F(50)>0$, so IVT gives at least one root in $(0,50)$.

For uniqueness, suppose two roots $a<b$. By Rolle's theorem some $c\in(a,b)$ must satisfy $F'(c)=0$. But

$$
F'(x)=101(x-20)^{100}+5(x-20)^4+1>0
$$

for every real $x$. This contradiction proves exactly one solution. The student calls the even-power terms “even degree polynomial +1; never =0.”
