# Inverse trigonometry worksheet 2

[[Precalculus-Honors/assets/ws-inverse-2.jpg|Original page]]

Student calculations in radians. Here $\operatorname{arccot}$ uses range $(0,\pi)$; $\operatorname{arcsec}$ uses $[0,\pi]\setminus\{\pi/2\}$; $\operatorname{arccsc}$ uses $[-\pi/2,0)\cup(0,\pi/2]$.

## 1. Exact inverse values

| Part | Expression | Original answer |
| --- | --- | --- |
| a | $\arccos(1/2)$ | $2\pi/3$ |
| b | $\operatorname{arccsc}(1)=\arcsin1$ | $\pi/2$ |
| c | $\operatorname{arccsc}(-2)=\arcsin(-1/2)$ | $-\pi/6$ |
| d | $\arccos(\sqrt3/2)$ | $\pi/6$ |
| e | $\operatorname{arccot}(-1)$ | $3\pi/4$ |
| f | $\operatorname{arccot}(\sqrt3)=\arctan(\sqrt3/3)$ | $\pi/6$ |

For e, the student first records $\arctan(-1)=-\pi/4$ in quadrant IV, then moves to quadrant II for the final answer.

> [!note] Correction to 1a
> $\arccos(1/2)=\pi/3$, since $\cos(\pi/3)=1/2$. The original $2\pi/3$ has cosine $-1/2$.

## 2. Decimal values

| Part | Expression | Original decimal answer |
| --- | --- | --- |
| a | $\arccos(-0.1298)$ | 1.70096 |
| b | $\operatorname{arccot}(4.2317)=\arctan(1/4.2317)$ | 0.232055 |
| c | $\arccos(0.1598)$ | 1.41031 |
| d | $\operatorname{arccot}(1.0578)=\arctan(1/1.0578)$ | 0.757317 |
| e | $\operatorname{arccsc}(-10.9856)=\arcsin(-1/10.9856)$ | -0.091154 |
| f | $\operatorname{arcsec}(9.4455)$ | 1.46473 |

> [!note] Reciprocal correction to 2f
> The source writes $\arccos(9.4455)$ as an intermediate step, which has no real value. The correct step is $\arccos(1/9.4455)$; it agrees with the final decimal answer.

## 3. Compositions

**a.** $\sin(\arccos(-\sqrt3/2))=\sin(5\pi/6)=1/2$.

**b.** $\arcsin(\sin(5\pi/6))=\arcsin(1/2)=\pi/6$.

**c.** $\arccos(\tan(2\pi/3))=\arccos(-\sqrt3)$: original answer “No solution.”

**d.** $\arccos(\tan(-\pi/3))=\arccos(-\sqrt3)$: original answer “No solution.”

**e.** $\arcsin(\cos(2\pi/3))=\arcsin(-1/2)=-\pi/6$.

**f.** $\arctan(\sin(\pi/6))=\arctan(1/2)\approx0.463648$.

For c and d, “No solution” means the expression is **undefined over the reals**: an arccosine argument must lie between $-1$ and 1.

## 4. Additional expressions

**a.** $\operatorname{arccsc}(2.3083)=\arcsin(1/2.3083)\approx0.449105$.

**b.** $\arctan(-\pi/3)\approx-0.808449$.

**c.** $\operatorname{arcsec}(-2.9071)\approx1.92195$.

**d.** $\sec(\arccos(2/3)+\arcsin(2/3))$.

Student work lets $x=\arccos(2/3)$ and $y=\arcsin(2/3)$ and constructs triangles with legs 2 and $\sqrt5$, hypotenuse 3:

$$
\sec(x+y)=\frac1{\cos x\cos y-\sin x\sin y}=\frac10.
$$

Original answer: “No solution.” The expression is undefined because $x+y=\pi/2$.

> [!note] Intermediate denominator correction
> One handwritten substitution uses $\sqrt5/2$ instead of $\sqrt5/3$ for a sine/cosine ratio. Both products still cancel in that line, but the correct hypotenuse is 3.

**e.** $\sec(\arcsin x)$.

Student sets $y=\arcsin x$ and draws a right triangle with hypotenuse 1, vertical side $x$, and horizontal side $z=\sqrt{1-x^2}$:

$$
\sec(\arcsin x)=\frac1{\sqrt{1-x^2}}=\frac{\sqrt{1-x^2}}{1-x^2}.
$$

The original answer is correct for $-1<x<1$; at $x=\pm1$ secant is undefined.

**f.** $\sin(\operatorname{arcsec}x)$.

Student sets $y=\operatorname{arcsec}x$, draws a triangle with adjacent side 1 and hypotenuse $x$, sets $z=\sqrt{x^2-1}$, and boxes $\sqrt{x^2-1}/x$.

> [!note] Correction for negative inputs
> The drawn triangle assumes $x\ge1$. For the arcsecant range stated above, the full real domain is $|x|\ge1$ and sine is nonnegative. The general result is **$\sqrt{x^2-1}/|x|$**. The original formula is valid on $x\ge1$ but has the wrong sign when $x\le-1$.
