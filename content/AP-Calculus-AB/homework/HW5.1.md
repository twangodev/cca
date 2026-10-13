# Homework 5.1 — area between curves

Handwritten work by James Ding. The textbook questions are not included: the integrals and drawings below are the available work, not reconstructed prompts. See the [original two-page homework](../assets/HW5.1.pdf).

## Page 1

### 5

![[../assets/diagrams/ab_home_4-hw51-5.svg|Regenerated shaded region for problem 5]]

Regenerated from the written functions $9-x^2$ and $x+1$, shading the stated interval $-1\le x\le2$.

Original work:

$$
\begin{aligned}
\int_{-1}^{2}[(9-x^2)-(x+1)]\,dx
&=\int_{-1}^{2}(-x^2-x+8)\,dx\\
&=\left[-\frac{x^3}{3}-\frac{x^2}{2}+8x\right]_{-1}^{2}
=\frac{39}{2}.
\end{aligned}
$$

### 9

![[../assets/diagrams/ab_home_4-hw51-9.svg|Regenerated shaded region for problem 9]]

Regenerated from $\sqrt{x+3}$ and $(x+3)/2$, shading the region between their intersections at $x=-3$ and $x=1$.

$$
\begin{aligned}
\int_{-3}^{1}\left[\sqrt{x+3}-\frac{x+3}{2}\right]dx
&=\left[\frac23(x+3)^{3/2}-\frac{x^2}{4}-\frac{3x}{2}\right]_{-3}^{1}\\
&=\frac43.
\end{aligned}
$$

The written substitution is $u=x+3$, $du=dx$.

> [!note] Substitution notation
> The source retains the old $x$ limits after changing to $u$. The $u$ limits would be $0$ and $4$; the final evaluation after returning to $x$ is correct.

### 10

![[../assets/diagrams/ab_home_4-hw51-10.svg|Regenerated shaded region for problem 10]]

Regenerated from $\sin x$ and $2x/\pi$. Both source-shaded lobes are shown; the original integral below evaluates only the right lobe.

Original work integrates one lobe:

$$
\int_0^{\pi/2}\left(\sin x-\frac{2x}{\pi}\right)dx
=\left[-\cos x-\frac{x^2}{\pi}\right]_0^{\pi/2}
=1-\frac\pi4.
$$

> [!warning] Area correction
> The drawing shades both the negative and positive lobes, between $-\pi/2$ and $\pi/2$. Their total area is twice the written answer: $2-\pi/2$. The written answer is correct for the right lobe alone. The absent textbook prompt prevents confirming which area was requested.

### 14

![[../assets/diagrams/ab_home_4-hw51-14.svg|Regenerated shaded region for problem 14]]

Regenerated from $4x-x^2$ and $x^2$, with the region between $x=0$ and $x=2$ shaded.

Intersections: $x^2=4x-x^2$, so $2x(x-2)=0$, giving $x=0,2$.

$$
\int_0^2(4x-2x^2)dx
=2\left[x^2-\frac{x^3}{3}\right]_0^2
=\frac83.
$$

### 16

![[../assets/diagrams/ab_home_4-hw51-16.svg|Regenerated shaded region for problem 16]]

Regenerated from $2-\cos x$ and $\cos x$, shading the written interval $0\le x\le2\pi$.

$$
\int_0^{2\pi}[(2-\cos x)-\cos x]dx
=\int_0^{2\pi}(2-2\cos x)dx
=2[x-\sin x]_0^{2\pi}=4\pi.
$$

### 18

![[../assets/diagrams/ab_home_4-hw51-18.svg|Regenerated shaded region for problem 18]]

Regenerated from $\sqrt{x-1}$ and $x-1$, shading the written interval $1\le x\le2$.

The line is $x-y=1$, or $y=x-1$.

$$
\int_1^2[\sqrt{x-1}-(x-1)]dx
=\left[\frac23(x-1)^{3/2}-\frac{x^2}{2}+x\right]_1^2
=\frac16.
$$

The source uses $u=x-1$ for the square-root integral; its $u$ limits should be $0,1$, not $1,2$.

### 20

![[../assets/diagrams/ab_home_4-hw51-20.svg|Regenerated shaded region for problem 20]]

Two explicitly distinguished redraws of the written curves: the left follows the source shading, which appears below both curves down to the $x$ axis; the right illustrates a conditional between-curves interpretation. The missing textbook prompt determines which region was requested.

The source rewrites $x=y^4$ as $y=\sqrt[4]{x}$ and calculates

$$
\begin{aligned}
\int_0^2[\sqrt{2-x}-\sqrt[4]{x}]dx
&=\left[-\frac23(2-x)^{3/2}-\frac45x^{5/4}\right]_0^2\\
&=\frac{4\sqrt2}{3}-\frac{8\sqrt[4]2}{5}.
\end{aligned}
$$

> [!warning] Area correction
> The curves cross at $(1,1)$, so the written result is a signed difference. **If the requested region is between the curves** over $0\le x\le2$, split at $1$ and reverse the subtraction in the second integral:
>
> $$
> A=\int_0^1[\sqrt{2-x}-\sqrt[4]x]dx+\int_1^2[\sqrt[4]x-\sqrt{2-x}]dx=\frac{4\sqrt2-4}{3}+\frac{8\sqrt[4]2-8}{5}.
> $$

> [!correction] Clarifying the source shading
> The prior review called the between-curves result the area of the drawing. On reinspection, the original hatch marks appear below the lower curve and above the $x$ axis. **If that shading is intended**, its area is instead
>
> $$
> A=\int_0^1\sqrt[4]x\,dx+\int_1^2\sqrt{2-x}\,dx=\frac45+\frac23=\frac{22}{15}.
> $$
>
> Both possibilities are labeled in the redraw; the absent textbook prompt prevents selecting one as the requested answer.

## Page 2

### 22

![[../assets/diagrams/ab_home_4-hw51-22.svg|Regenerated shaded region for problem 22]]

Regenerated from $y=x$ and $y=x^3$, preserving both shaded lobes on $[-1,1]$. Their areas add even though their signed differences cancel.

Original answer:

$$\int_{-1}^1(x-x^3)dx=0.$$

“Because $x-x^3$ is odd, $\int_{-1}^1(x-x^3)dx$ must be 0 by definition.”

> [!warning] Area correction
> Oddness gives a zero signed integral. The drawing shades both lobes, whose total area is $2\int_0^1(x-x^3)dx=1/2$.

### 26

![[../assets/diagrams/ab_home_4-hw51-26.svg|Regenerated shaded region for problem 26]]

Regenerated from $y=x$ and $y=3x-x^2$, with the written interval $2\le x\le3$ shaded.

$$
\int_2^3[x-(3x-x^2)]dx
=\int_2^3(x^2-2x)dx
=\left[\frac{x^3}{3}-x^2\right]_2^3=\frac43.
$$

### 28

![[../assets/diagrams/ab_home_4-hw51-28.svg|Regenerated shaded region for problem 28]]

Regenerated from $y=2x^2$, $y=x^2/4$, and $y=3-x$, preserving the piecewise upper boundary and split at $x=1$.

The line is $x+y=3$, or $y=-x+3$. Original split:

$$
\begin{aligned}
A&=\int_0^1\left(2x^2-\frac{x^2}{4}\right)dx+\int_1^2\left(-x+3-\frac{x^2}{4}\right)dx\\
&=\left[\frac{7x^3}{12}\right]_0^1+\left[-\frac{x^3}{12}-\frac{x^2}{2}+3x\right]_1^2\\
&=\frac7{12}+\frac{11}{12}=\frac32.
\end{aligned}
$$

### 50

Original population calculation:

$$
\begin{aligned}
\int_0^{10}[(2200+52.3t+0.74t^2)-(1460+28.8t)]dt
&=\int_0^{10}(0.74t^2+23.5t+740)dt\\
&=\left[\frac{0.74t^3}{3}+\frac{23.5t^2}{2}+740t\right]_0^{10}\\
&\approx8822.
\end{aligned}
$$

“Represents the change in population which accounts for birth/deaths.” The handwritten rate coefficient in the second parentheses is small; $28.8$ is consistent with the clearly written difference $23.5$. The original prompt and units are absent. The unrounded value is $8821\frac23$.
