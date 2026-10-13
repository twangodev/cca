# FRQ 40: implicit differentiation and tangent lines

Reviewed against the single page of [[../../assets/FRQ40.pdf|the original worksheet]].

Consider the curve

$$x^2+4xy+y^2=-12.$$

## (a) Find $dy/dx$ in terms of $x$ and $y$.

**Original work:**

$$2x+4\left(y+x\frac{dy}{dx}\right)+2y\frac{dy}{dx}=0.$$

Therefore

$$\boxed{\frac{dy}{dx}=-\frac{2x+4y}{4x+2y}=-\frac{x+2y}{2x+y}}.$$

The formula applies where $2x+y\ne0$.

## (b) Find all horizontal tangent lines.

**Original work:** A zero derivative requires $x+2y=0$, or $x=-2y$. Substituting into the curve,

$$4y^2-8y^2+y^2=-12\implies y^2=4\implies y=\pm2.$$

**Review clarification:** The requested lines are

$$\boxed{y=2\quad\text{and}\quad y=-2},$$

at $(-4,2)$ and $(4,-2)$ respectively. The derivative denominator is nonzero at both points.

## (c) Find the tangent at $(-4,14)$.

**Original work:**

$$\left.\frac{dy}{dx}\right|_{(-4,14)}=-\frac{-4+2(14)}{2(-4)+14}=-4.$$

The tangent is

$$\boxed{y-14=-4(x+4)}.$$

## (d) If $dy/dt=-1/2$ at $(-4,14)$, find $dx/dt$.

**Original work:** It uses the quotient of the time derivatives and concludes $dx/dt=1/8$.

**Reviewed notation for that calculation:**

$$\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt},\qquad -\frac12=-4\frac{dx}{dt},$$

so

$$\boxed{\frac{dx}{dt}=\frac18}.$$

## (e) Use the tangent to estimate $k$ at $(-4.01,k)$.

**Original work:**

$$k\approx14-4(-4.01+4)=\boxed{14.04}.$$

All final answers in this worksheet agree with the reviewed calculations; the added notes make the horizontal-line answer and derivative notation explicit.

Related: [[FRQ3|related rates and parallel tangents]], [[FRQ31|linear approximation]].
