# Homework 4.3 — Fundamental Theorem of Calculus

James Ding's two handwritten solution pages, including his sketches. Textbook prompts/graphs not copied into the source are unavailable. [[../assets/HW4.3.pdf|Original pages]].

## 8, 12, and 16 — Differentiate accumulation functions

**8.** $g(x)=\int_1^x\cos(t^2)\,dt$, so $g'(x)=\cos(x^2)$.

**12.** $R(y)=\int_y^2t^3\sin t\,dt=-\int_2^yt^3\sin t\,dt$, so $R'(y)=-y^3\sin y$.

**16.** $y=\int_0^{x^4}\cos^2\theta\,d\theta$, hence $y'=4x^3\cos^2(x^4)$.

## 20, 24, 28, 32, and 36 — Evaluate

**20.** $\int_{-1}^1x^{100}\,dx=[x^{101}/101]_{-1}^1=2/101$.

**24.** $\int_1^8x^{-2/3}\,dx=[3x^{1/3}]_1^8=3(2)-3=3$.

**28.**

$$\int_0^4(4-t)\sqrt t\,dt=4\int_0^4\sqrt t\,dt-\int_0^4t^{3/2}\,dt$$

$$=\left[\frac83t^{3/2}\right]_0^4-\left[\frac25t^{5/2}\right]_0^4=\frac{64}3-\frac{64}5=\frac{128}{15}.$$

**32.** $\int_{\pi/4}^{\pi/3}\csc^2\theta\,d\theta=[-\cot\theta]_{\pi/4}^{\pi/3}=1-\sqrt3/3$.

**36.** $\int_1^{18}\sqrt{3/z}\,dz=[2\sqrt{3z}]_1^{18}=6\sqrt6-2\sqrt3$.

## 40 — Cubic area

![[../assets/diagrams/ab-home-6-cubic-area.svg|cubic area]]

Regenerated from the written integrand and integration bounds; shading marks the region used in the integral.

$$\int_0^1x^3\,dx=\left[\frac{x^4}4\right]_0^1=\frac14.$$

## 44 — Decaying curve

![[../assets/diagrams/ab-home-6-decaying-area.svg|decaying area]]

Regenerated from the written integrand and integration bounds; shading marks the region used in the integral.

Original estimate: $0.4$.

$$\int_1^6x^{-4}\,dx=\left[-\frac1{3x^3}\right]_1^6=\frac{215}{648}\approx0.33179.$$

## 48 — Signed cosine area

![[../assets/diagrams/ab-home-6-cosine-area.svg|cosine area]]

Regenerated from $\cos x$ on $[\pi/6,2\pi]$. Blue and red shading distinguish positive and negative signed area.

$$\int_{\pi/6}^{2\pi}\cos x\,dx=[\sin x]_{\pi/6}^{2\pi}=-\frac12.$$

Original explanation: $\int_0^{2\pi}\cos x\,dx$ includes an extra $1/2$ compared with the integral starting at $\pi/6$; the full-period signed integral is zero.

## 52 — Discontinuity

Original observation: $\sec^2x$ is discontinuous on $[0,\pi]$.

> [!note] Clarification
> The singularity is at $x=\pi/2$. The ordinary FTC evaluation across it is invalid; the improper integral diverges.

## 56 — Both endpoints vary

$$g(x)=\int_{\tan x}^{x^2}\frac1{\sqrt{2+t^4}}\,dt.$$

The source splits at zero, but then boxes

$$g'(x)=\frac{\sec^2x}{\sqrt{2+\tan^4x}}+\frac{2x}{\sqrt{2+x^8}}.$$

> [!warning] Sign correction
> The lower endpoint contributes with a minus sign:
> $$g'(x)=-\frac{\sec^2x}{\sqrt{2+\tan^4x}}+\frac{2x}{\sqrt{2+x^8}}.$$

## 60 — Concavity of an accumulation function

$F(x)=\int_1^xf(t)\,dt$, $F'(x)=f(x)$, $F''(x)=f'(x)$. The original answer identifies $(-1,1)$, where the supplied graph presumably has $f'(x)<0$. That graph and the exact question are not included.

## 62 — Nested accumulation

$$f(x)=\int_0^{\sin x}\sqrt{1+t^2}\,dt,\qquad g(y)=\int_3^yf(x)\,dx.$$

$$g'(y)=f(y),\qquad g''(y)=f'(y)=\sqrt{1+\sin^2y}\cos y,$$

$$g''(\pi/6)=\frac{\sqrt{15}}4.$$

## 66 — Graph interpretation

**a.** Original local minima: $4,8$; local maxima: $2,6$.

**b.** Original answer: $2$. The corresponding question is missing.

**c.** $g''(x)=f'(x)$; original intervals where $f'$ is negative: $(1,3)\cup(5,7)\cup(9,10)$.

**d.**

![[../assets/diagrams/ab-home-6-accumulation-schematic.svg|accumulation schematic]]

Qualitative vector redraw of the student’s rising, oscillating sketch. Neither a formula nor numerical heights are inferred; the missing given graph still prevents verification.

The underlying given graph is absent, so the graph-dependent conclusions cannot be independently verified.

## 68 — Square-root area

$$\int_0^1\sqrt x\,dx=\left[\frac23x^{3/2}\right]_0^1=\frac23.$$
