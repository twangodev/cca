# Algebra 2 Final Reference Sheet

This is the reviewed Markdown counterpart of the original two-page print reference.
[Original printable sheet](cheat-sheet.pdf) — it retains the source's uncorrected formulas; use the reviewed notes for corrections.

## Functions and algebra

- Direct variation: $y=kx$. Inverse variation: $y=k/x$, $x\ne0$.
- Rational graph: $y=a/(x-h)+k$, $a\ne0$; asymptotes $x=h$ and $y=k$.
- $a/b\pm c/d=(ad\pm bc)/(bd)$ for nonzero denominators.
- Complete the square: $x^2+bx=(x+b/2)^2-(b/2)^2$.

Details: [[lectures/rational-functions|Rational functions]] and [[lectures/polynomial-methods|Polynomial methods]].

## Sequences

$$
a_n=a_1+(n-1)d,\quad S_n=\frac{n(a_1+a_n)}2,
$$

$$
a_n=a_1r^{n-1},\quad S_n=a_1\frac{1-r^n}{1-r}\ (r\ne1),\quad
S_\infty=\frac{a_1}{1-r}\ (|r|<1).
$$

Details: [[lectures/sequences-and-series|Sequences and series]].

## Trigonometry

$$
\sin^2\theta+\cos^2\theta=1,\quad
1+\tan^2\theta=\sec^2\theta,\quad
1+\cot^2\theta=\csc^2\theta.
$$

For $a\sin(b(x-h))+k$: amplitude $|a|$, period $2\pi/|b|$, phase shift $h$, midline $k$. Tangent/cotangent period is $\pi/|b|$.

Details, domains, special angles, and sum/difference identities: [[lectures/trigonometry|Trigonometry]].

## Probability and statistics

$$
P(A^c)=1-P(A),\quad P(A\cup B)=P(A)+P(B)-P(A\cap B),
$$

$$
P(A\cap B)=P(A)P(B\mid A),\quad
{}_nP_r=\frac{n!}{(n-r)!},\quad
\binom nr=\frac{n!}{r!(n-r)!},
$$

$$
P(X=k)=\binom nkp^k(1-p)^{n-k},\qquad z=\frac{x-\mu}{\sigma}.
$$

Normal-distribution intervals: approximately 68%, 95%, and 99.7% within one, two, and three standard deviations. Random sampling supports population inference; random assignment supports causal comparisons. $1/\sqrt n$ is only the qualified proportion-margin shortcut described in the statistics note.

Details: [[lectures/probability|Probability]] and [[lectures/statistics|Statistics]].

## Conics

Ellipse: $c^2=a^2-b^2$; hyperbola: $c^2=a^2+b^2$.
For $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$, a negative, zero, or positive discriminant $B^2-4AC$ suggests ellipse, parabola, or hyperbola respectively, subject to real/nondegenerate checks.

Equations, vertices, foci, and diagrams: [[additional-topics|Conic sections]].
