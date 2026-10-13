# FRQ 29: sign tables and an integral function

Reviewed against the single page of [[../../assets/FRQ29.pdf|the original worksheet]].

The function $f$ is continuous on $[0,4]$ and twice differentiable except at $x=2$. DNE indicates a derivative does not exist.

| $x$ | 0 | $0<x<1$ | 1 | $1<x<2$ | 2 | $2<x<3$ | 3 | $3<x<4$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | −1 | Negative | 0 | Positive | 2 | Positive | 0 | Negative |
| $f'(x)$ | 4 | Positive | 0 | Positive | DNE | Negative | −3 | Negative |
| $f''(x)$ | −2 | Negative | 0 | Positive | DNE | Negative | 0 | Positive |

## (a) Find all relative extrema of $f$ on $(0,4)$ and classify them.

**Original work:** The derivative is zero or nonexistent at $x=1,2$. There is a relative maximum at $x=2$ because $f'$ changes from positive to negative.

**Review clarification:** $x=1$ is not an extremum: $f'$ is positive on both sides. There are no relative minima on $(0,4)$.

## (b) Sketch a function with all the characteristics of $f$.

**Reconstructed qualitative sketch:**

![[../../assets/diagrams/ab_exam_1-frq29-function-schematic.svg|Frq29 function schematic]]

Qualitative vector schematic of the original shape, with the four coordinates fixed by the table. The horizontal tangent at $x=1$ and the corner at $x=2$ are made explicit. This drawing supplies no function formula: the table, rather than measurements from the schematic, specifies the exact derivative and second-derivative values.

> [!note] Review of the sketch
> The required graph passes through $(0,-1)$, $(1,0)$, $(2,2)$, and $(3,0)$, with a horizontal tangent at $1$, a nondifferentiable maximum at $2$, and slope $-3$ at $3$. Concavity alternates down/up/down/up across the four open subintervals. The drawing is qualitative; the table fixes these exact conditions.

## (c) Find the relative extrema of $g$ on $(0,4)$.

Define

$$g(x)=\int_1^x f(t)\,dt.$$

**Original work:** Since $g'(x)=f(x)$, the candidate zeros are $x=1,3$. At $x=1$, $f$ changes from negative to positive, giving a relative minimum. At $x=3$, $f$ changes from positive to negative, giving a relative maximum.

> [!note] Review: existence of $g'$
> The handwritten candidate line says “zero or DNE.” Here $f$ is continuous, so $g'=f$ exists throughout $(0,4)$, including $x=2$. Only the zeros $1$ and $3$ are candidates.

## (d) Find all inflection points of $g$ on $(0,4)$.

**Original work:** Candidates for $f'=0$ or DNE are $x=1,2$; the sign changes at $2$.

**Reviewed notation:**

$$g'(x)=f(x),\qquad g''(x)=f'(x)\quad(x\ne2).$$

Thus $g$ is concave up on $(0,2)$ and concave down on $(2,4)$, with its only inflection point at $x=2$. At $x=1$, $f'$ remains positive on both sides, so there is no change in concavity. The value of $g(2)$ cannot be computed from this table alone.

Related: [[FRQ26-30|FRQ 30: concavity and a corner]], [[FRQ24-25|integral graphs]].
