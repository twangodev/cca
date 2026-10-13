# FRQ 33: slope field, linear approximation, and branch choice

Reviewed against the single page of [[../../assets/FRQ33.pdf|the original worksheet]].

Given

$$\frac{dy}{dx}=-\frac{2x}{y}.$$

## (a) Sketch the slope field at the twelve indicated points.

**Regenerated slope field:**

![[../../assets/diagrams/ab_exam_1-frq33-slope-field.svg|Frq33 slope field]]

Generated slope field using $dy/dx=-2x/y$ at exactly the twelve indicated points. No segments are added at $y=0$, where the equation is undefined.

**Review of the plotted slopes:**

| $y$ | Slope at $x=-1$ | Slope at $x=0$ | Slope at $x=1$ |
| --- | --- | --- | --- |
| 2 | 1 | 0 | −1 |
| 1 | 2 | 0 | −2 |
| −1 | −2 | 0 | 2 |
| −2 | −1 | 0 | 1 |

## (b) Find a tangent at $(1,-1)$ and estimate $f(1.1)$.

Let $f$ be the solution with $f(1)=-1$.

**Original work:**

$$f'(1)=\frac{-2(1)}{-1}=2,\qquad y+1=2(x-1).$$

Therefore

$$f(1.1)\approx-1+2(0.1)=\boxed{-0.8}.$$

## (c) Find the particular solution with $f(1)=-1$.

**Original work:**

$$\int y\,dy=\int-2x\,dx,\qquad \frac12y^2=-x^2+C.$$

Substitution gives

$$\frac12=-1+C\implies C=\frac32,$$

so

$$y^2=-2x^2+3,\qquad y=\pm\sqrt{-2x^2+3}.$$

The original boxed final line drops the minus sign inside the radical and reads

$$\boxed{y=-\sqrt{2x^2+3}}.$$

> [!warning] Correction: retain the negative quadratic term
> The correct branch satisfying $f(1)=-1$ is
> $$\boxed{f(x)=-\sqrt{3-2x^2}}.$$
> Its maximal initial-value interval is $(-\sqrt{3/2},\sqrt{3/2})$, excluding endpoints where $y=0$ and the differential equation is undefined. The original boxed expression would give $f(1)=-\sqrt5$, contradicting the initial condition.

Related: [[FRQ32|slope fields and domains]], [[FRQ34-35|square-root branch selection]].
