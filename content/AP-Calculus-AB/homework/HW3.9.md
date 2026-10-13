# Homework 3.9 — Antiderivatives and motion

Transcribed from James Ding's two handwritten pages. Textbook prompts are absent; initial conditions below are recorded only where the work establishes them. [[../assets/HW3.9.pdf|Original pages]].

## 12 and 14 — General antiderivatives

**12.** $f(x)=\sqrt[3]{x^2}+x\sqrt x=x^{2/3}+x^{3/2}$.

$$F(x)=\frac35x^{5/3}+\frac25x^{5/2}+C.$$

The source checks $F'(x)=f(x)$.

**14.** $g(x)=(5-4x^3+2x^6)/x^6=5x^{-6}-4x^{-3}+2$.

$$G(x)=-x^{-5}+2x^{-2}+2x+C.$$

The source checks $G'(x)=g(x)$.

## 30 — Initial value

$f'(x)=5x^4-3x^2+4$, hence $f(x)=x^5-x^3+4x+C$. Substituting $x=-1$, $f(-1)=2$ gives $-4+C=2$, so

$$f(x)=x^5-x^3+4x+6.$$

## 36 — Two integrations

$f''(x)=8x^3+5$. The written condition $f'(1)=8$ gives

$$f'(x)=2x^4+5x+C,\qquad 2+5+C=8,\qquad C=1.$$

Then $f(x)=\frac25x^5+\frac52x^2+x+C$. The written substitution $f(1)=0$ gives $C=-39/10$:

$$f(x)=\frac25x^5+\frac52x^2+x-\frac{39}{10}.$$

## 42 — Three integrations

$f^{(3)}(x)=\cos x$. The work uses $f''(0)=3$, then integration constants $3$ and $1$ on the next two integrations:

$$f''(x)=\sin x+3,\quad f'(x)=-\cos x+3x+3,\quad f(x)=-\sin x+\frac32x^2+3x+1.$$

The prompts specifying the last two constants are not on the page.

## 44 — Tangency to $y=-x$

$f'(x)=x^3$, so $f(x)=x^4/4+C$. For tangent slope $-1$, $x^3=-1$, so $x=-1$. Setting $f(-1)=-(-1)=1$ gives $C=3/4$:

$$f(x)=\frac{x^4}{4}+\frac34.$$

## 48 — Sketch

![[../assets/diagrams/ab-home-5-hw3-9-48.svg|hw3 9 48]]

Qualitative redraw preserving the source curve rising from the horizontal axis, flattening near a maximum, then decreasing and leveling off above the axis. No function or scale is inferred.

No function, scale, or problem statement accompanies this sketch.

## 56 — Acceleration, velocity, and position

$a(t)=3\cos t-2\sin t$. Integration gives $v(t)=3\sin t+2\cos t+C$. The work uses $v(0)=4$, so $C=2$.

Integrating again and using $s(0)=0$ gives

$$v(t)=3\sin t+2\cos t+2,\qquad s(t)=-3\cos t+2\sin t+2t+3.$$

## 62 — Two balls

The written formulas are

$$v_A=-32t+48,\quad v_B=-32t+24,\quad s_A=-16t^2+48t,\quad s_B=-16t^2+24t.$$

Original conclusion: the balls never pass each other except when $t=0$. Indeed, $s_A-s_B=24t$. The original launch conditions are not supplied.

## 66 — Density antiderivative

$\rho(x)=1/\sqrt x=x^{-1/2}$. The uncrossed work gives $P(x)=2x^{1/2}$ and the boxed value $P(1)=2$. The prompt and any reference point for accumulated mass are absent.

## 70 — Initial velocity for a height of 200

The source writes $a(x)=-16$, $v(x)=-16x+C$, and $s(x)=-8x^2+Cx$. At maximum height $v=0$, so $x=C/16$. Substitution gives

$$200=-8\left(\frac C{16}\right)^2+C\left(\frac C{16}\right)=\frac{C^2}{32}.$$

Boxed original result: $C=80\ \mathrm{ft/s}$ (positive launch velocity). Here the source uses $x$ as the time variable; the original units and acceleration convention cannot be checked without the prompt.
