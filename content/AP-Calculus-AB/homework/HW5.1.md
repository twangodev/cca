# Homework 5.1 — area between curves

Handwritten work by James Ding. The textbook questions are not included: the integrals and drawings below are the available work, not reconstructed prompts. See the [original two-page homework](../assets/HW5.1.pdf).

## Page 1

### 5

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

Original work integrates one lobe:

$$
\int_0^{\pi/2}\left(\sin x-\frac{2x}{\pi}\right)dx
=\left[-\cos x-\frac{x^2}{\pi}\right]_0^{\pi/2}
=1-\frac\pi4.
$$

> [!warning] Area correction
> The drawing shades both the negative and positive lobes, between $-\pi/2$ and $\pi/2$. Their total area is twice the written answer: $2-\pi/2$. The written answer is correct for the right lobe alone. The absent textbook prompt prevents confirming which area was requested.

### 14

Intersections: $x^2=4x-x^2$, so $2x(x-2)=0$, giving $x=0,2$.

$$
\int_0^2(4x-2x^2)dx
=2\left[x^2-\frac{x^3}{3}\right]_0^2
=\frac83.
$$

### 16

$$
\int_0^{2\pi}[(2-\cos x)-\cos x]dx
=\int_0^{2\pi}(2-2\cos x)dx
=2[x-\sin x]_0^{2\pi}=4\pi.
$$

### 18

The line is $x-y=1$, or $y=x-1$.

$$
\int_1^2[\sqrt{x-1}-(x-1)]dx
=\left[\frac23(x-1)^{3/2}-\frac{x^2}{2}+x\right]_1^2
=\frac16.
$$

The source uses $u=x-1$ for the square-root integral; its $u$ limits should be $0,1$, not $1,2$.

### 20

The source rewrites $x=y^4$ as $y=\sqrt[4]{x}$ and calculates

$$
\begin{aligned}
\int_0^2[\sqrt{2-x}-\sqrt[4]{x}]dx
&=\left[-\frac23(2-x)^{3/2}-\frac45x^{5/4}\right]_0^2\\
&=\frac{4\sqrt2}{3}-\frac{8\sqrt[4]2}{5}.
\end{aligned}
$$

> [!warning] Area correction
> The curves cross at $(1,1)$, so this is a signed difference, not their total shaded area. For the region shown from $x=0$ to $2$, split at $1$ and reverse the subtraction in the second integral:
> $$A=\int_0^1[\sqrt{2-x}-\sqrt[4]x]dx+\int_1^2[\sqrt[4]x-\sqrt{2-x}]dx=\frac{4\sqrt2-4}{3}+\frac{8\sqrt[4]2-8}{5}.$$

## Page 2

### 22

Original answer:

$$\int_{-1}^1(x-x^3)dx=0.$$

“Because $x-x^3$ is odd, $\int_{-1}^1(x-x^3)dx$ must be 0 by definition.”

> [!warning] Area correction
> Oddness gives a zero signed integral. The drawing shades both lobes, whose total area is $2\int_0^1(x-x^3)dx=1/2$.

### 26

$$
\int_2^3[x-(3x-x^2)]dx
=\int_2^3(x^2-2x)dx
=\left[\frac{x^3}{3}-x^2\right]_2^3=\frac43.
$$

### 28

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

## Original sketches and visual work

These crops preserve the source diagrams and any visual annotations that accompany the transcribed work. The printable PDF remains linked above.

![[../assets/diagrams/hw5-1-problem-5-region.jpg|problem 5 region]]

![[../assets/diagrams/hw5-1-problem-10-two-lobes.jpg|problem 10 two lobes]]

![[../assets/diagrams/hw5-1-problem-18-region.jpg|problem 18 region]]

![[../assets/diagrams/hw5-1-problem-9-region.jpg|problem 9 region]]

![[../assets/diagrams/hw5-1-problem-14-parabolas.jpg|problem 14 parabolas]]

![[../assets/diagrams/hw5-1-problem-20-crossing-curves.jpg|problem 20 crossing curves]]

![[../assets/diagrams/hw5-1-problem-16-trigonometric-region.jpg|problem 16 trigonometric region]]

![[../assets/diagrams/hw5-1-problem-22-odd-lobes.jpg|problem 22 odd lobes]]

![[../assets/diagrams/hw5-1-problem-26-region.jpg|problem 26 region]]

![[../assets/diagrams/hw5-1-problem-28-piecewise-region.jpg|problem 28 piecewise region]]

