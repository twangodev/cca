# Trigonometric Ratios, Graphs, and Identities

## Right triangles and coordinates

For an acute angle in a right triangle,

| Function | Side ratio | Reciprocal |
| --- | --- | --- |
| $\sin\theta$ | Opposite / hypotenuse | $1/\csc\theta$ |
| $\cos\theta$ | Adjacent / hypotenuse | $1/\sec\theta$ |
| $\tan\theta$ | Opposite / adjacent | $1/\cot\theta$ |
| $\csc\theta$ | Hypotenuse / opposite | $1/\sin\theta$ |
| $\sec\theta$ | Hypotenuse / adjacent | $1/\cos\theta$ |
| $\cot\theta$ | Adjacent / opposite | $1/\tan\theta$ |

For a terminal-side point $(x,y)$ and $r=\sqrt{x^2+y^2}>0$,

$$
\sin\theta=\frac yr,\quad \cos\theta=\frac xr,\quad \tan\theta=\frac yx,
\quad \csc\theta=\frac ry,\quad \sec\theta=\frac rx,\quad \cot\theta=\frac xy.
$$

Each denominator must be nonzero. The **unit circle** is $x^2+y^2=1$.

## Special angles

| Angle | Sine | Cosine | Tangent | Cosecant | Secant | Cotangent |
| --- | --- | --- | --- | --- | --- | --- |
| $30^\circ$ | $1/2$ | $\sqrt3/2$ | $\sqrt3/3$ | $2$ | $2\sqrt3/3$ | $\sqrt3$ |
| $45^\circ$ | $\sqrt2/2$ | $\sqrt2/2$ | $1$ | $\sqrt2$ | $\sqrt2$ | $1$ |
| $60^\circ$ | $\sqrt3/2$ | $1/2$ | $\sqrt3$ | $2\sqrt3/3$ | $2$ | $\sqrt3/3$ |

## Angles, radians, and sectors

An angle in **standard position** has its vertex at the origin and initial side on the positive $x$-axis. **Coterminal angles** have the same terminal side and differ by an integer multiple of $2\pi$ or $360^\circ$.

One radian subtends an arc equal in length to its radius.

$$
\text{Radians}=\text{Degrees}\cdot\frac{\pi}{180},\qquad
\text{Degrees}=\text{Radians}\cdot\frac{180}{\pi}.
$$

For a central angle $\theta$ in **radians**, arc length and sector area are

$$
s=r\theta,\qquad A=\frac12r^2\theta.
$$

For $0\le\theta<2\pi$, reference angles in quadrants II, III, and IV are $\pi-\theta$, $\theta-\pi$, and $2\pi-\theta$. In degrees, replace $\pi$ with $180^\circ$ and $2\pi$ with $360^\circ$.

| Quadrant | Positive functions |
| --- | --- |
| I | All six |
| II | Sine and cosecant |
| III | Tangent and cotangent |
| IV | Cosine and secant |

Quadrantal angles lie on the axes, where some functions are undefined.

## Graphs and domains

| Function | Domain | Range | Period |
| --- | --- | --- | --- |
| $\sin x$, $\cos x$ | All real $x$ | $[-1,1]$ | $2\pi$ |
| $\tan x$ | Exclude $\pi/2+k\pi$ | All real values | $\pi$ |
| $\cot x$ | Exclude $k\pi$ | All real values | $\pi$ |
| $\sec x$ | Exclude $\pi/2+k\pi$ | $(-\infty,-1]\cup[1,\infty)$ | $2\pi$ |
| $\csc x$ | Exclude $k\pi$ | $(-\infty,-1]\cup[1,\infty)$ | $2\pi$ |

Here $k$ is any integer.

For $y=a\sin(b(x-h))+k$ or $y=a\cos(b(x-h))+k$, with $a,b\ne0$:

- Amplitude: $|a|$.
- Period: $2\pi/|b|$.
- Midline: $y=k$.
- Phase shift: $h$.
- Range: $[k-|a|,k+|a|]$.
- Frequency: the reciprocal of the period, $|b|/(2\pi)$.

A **sinusoid** is a sine or cosine curve with scaling and translations. To model a periodic situation, identify amplitude, midline, period, and phase from the data.

For graphing, transform each parent-curve point $(u,v)$ to $(h+u/b,k+av)$. Five quarter-period points give a useful sketch. Factoring the argument first prevents confusing $bx-c$ with $b(x-c)$: its phase shift is $c/b$.

For $a\tan(bx)$ or $a\cot(bx)$, the period is $\pi/|b|$. Vertical asymptotes occur at the excluded domain values after scaling: $x=(\pi/2+j\pi)/b$ for tangent and $x=j\pi/b$ for cotangent.

> [!note] Review corrections
> A transformed graph must include horizontal scaling by $1/b$, not just translations. The secant/cosecant range is $y\le-1$ **or** $y\ge1$, not a chained inequality. Periods use $|b|$.

## Fundamental identities

An identity holds wherever both sides are defined.

$$
\csc\theta=\frac1{\sin\theta},\quad \sec\theta=\frac1{\cos\theta},\quad
\cot\theta=\frac1{\tan\theta},
$$

$$
\tan\theta=\frac{\sin\theta}{\cos\theta},\quad
\cot\theta=\frac{\cos\theta}{\sin\theta},
$$

$$
\sin^2\theta+\cos^2\theta=1,\quad
1+\tan^2\theta=\sec^2\theta,\quad
1+\cot^2\theta=\csc^2\theta.
$$

Cofunction identities:

$$
\sin\left(\frac\pi2-\theta\right)=\cos\theta,\quad
\cos\left(\frac\pi2-\theta\right)=\sin\theta,\quad
\tan\left(\frac\pi2-\theta\right)=\cot\theta.
$$

Negative-angle identities:

$$
\sin(-\theta)=-\sin\theta,\quad
\cos(-\theta)=\cos\theta,\quad
\tan(-\theta)=-\tan\theta.
$$

## Sum and difference formulas

$$
\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta,
$$

$$
\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta,
$$

$$
\tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}.
$$

Related: [[transformations|Graph transformations]], [[../additional-topics|Conics]], and [[../cheat-sheet|Final reference sheet]].
