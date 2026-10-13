# FRQ 31: a separable differential equation

Reviewed against the single page of [[../../assets/FRQ31.pdf|the original worksheet]].

Let $f(1)=4$, with slope at every point $(x,y)$ on its graph given by

$$\frac{dy}{dx}=\frac{3x^2+1}{2y}.$$

## (a) Find the slope at $x=1$.

**Original work:**

$$f'(1)=\frac{3(1)^2+1}{2(4)}=\boxed{\frac12}.$$

## (b) Find the tangent at $x=1$ and use it to estimate $f(1.2)$.

**Original work:**

$$y-4=\frac12(x-1),\qquad f(1.2)\approx4+\frac12(1.2-1)=\boxed{4.1}.$$

## (c) Solve the differential equation with $f(1)=4$.

**Original work:**

$$
2y\,dy=(3x^2+1)\,dx,
\qquad y^2=x^3+x+C.
$$

The initial condition gives

$$4^2=1^3+1+C\implies C=14.$$

From $y=\pm\sqrt{x^3+x+14}$, the work chooses the positive branch:

$$\boxed{f(x)=\sqrt{x^3+x+14}}.$$

**Review clarification:** Use the interval containing $x=1$ on which $x^3+x+14>0$. At a zero of the radicand, the differential equation's denominator would vanish.

## (d) Use the exact solution to find $f(1.2)$.

**Original work:**

$$f(1.2)=\sqrt{(1.2)^3+1.2+14}.$$

The boxed decimal is written approximately **$4.1147$**.

> [!warning] Correction: numerical evaluation
> The radicand is $16.928$, so $f(1.2)\approx4.114365$, or $4.114$ to three decimal places. The exact expression and choice of branch are correct.

Related: [[FRQ32|a domain restriction]], [[FRQ33|choosing a negative branch]], [[FRQ34-35|more separable equations]].
