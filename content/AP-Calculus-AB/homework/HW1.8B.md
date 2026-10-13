# HW 1.8B — Domains, continuity, and the IVT

Handwritten homework, reviewed against every source page. [[../assets/HW1.8B.pdf|Original pages]]. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 26. $G(x)=\frac{x^2+1}{2x^2-x-1}$

**Original work.** Solve $(2x+1)(x-1)=0$, obtaining $x=-1/2,1$. Being rational, $G$ is continuous on

$$(-\infty,-1/2)\cup(-1/2,1)\cup(1,\infty).$$

## 28. $h(x)=\frac{\sin x}{x+1}$

The source explains that numerator and denominator are continuous and the denominator vanishes only at $-1$. The intervals of continuity are

$$(-\infty,-1)\cup(-1,\infty).$$

## 30. $B(x)=\frac{\tan x}{\sqrt{4-x^2}}$ (additional work)

The numerator is continuous where defined. The denominator requires $4-x^2>0$ because it is in a denominator; tangent also excludes $\pm\pi/2$ in this interval. The original answer is

$$(-2,-\pi/2)\cup(-\pi/2,\pi/2)\cup(\pi/2,2).$$

> [!tip] Clarification
> The source says the square-root composition is continuous everywhere. It is continuous on its real domain; for this quotient the denominator must also be nonzero.

## 32. $F(x)=\sin(\cos(\sin x))$

Each sine and cosine function is continuous everywhere. By composition, $F$ is continuous on $\mathbb R$.

## 34. $y=\tan\sqrt x$

**Original answer:** discontinuities at $(\pi/2+\pi k)^2$ and when $x<0$.

![[../assets/diagrams/ab-home-5-hw1-8b-tangent-square-root.svg|hw1 8b tangent square root]]

Plot generated from $y=\tan\sqrt{x}$, showing the first two vertical asymptotes.

> [!tip] Domain clarification
> Negative $x$ are outside the real domain. On $[0,\infty)$, the excluded points are $(\pi/2+k\pi)^2$ for integers $k\ge0$. The function is continuous wherever it is defined, including right-continuity at $0$.

## 36. $\lim_{x\to\pi}\sin(x+\sin x)$

Both the sum and the composition are continuous, so

$$\lim_{x\to\pi}\sin(x+\sin x)=\sin(\pi+\sin\pi)=\sin\pi=0.$$

## 40. Piecewise sine and cosine

$$ f(x)=\begin{cases}\sin x,&x<\pi/4,\\\cos x,&x\ge\pi/4.\end{cases}$$

The source checks continuity within each piece, then checks $\sin(\pi/4)=\cos(\pi/4)$. Thus $f$ is continuous on $(-\infty,\infty)$.

## 42. Piecewise graph

![[../assets/diagrams/ab-home-5-hw1-8b-piecewise-42.svg|hw1 8b piecewise 42]]

Schematic redraw preserving the source branches and the open/filled endpoints at $x=4$. Only that labeled horizontal location is calibrated; the remaining shape has no supplied formula or scale.

**Original answer:** “Discontinuous at 4, right.” The textbook prompt is absent; the sketch and this wording are preserved without reconstructing the requested one-sided classification.

## 45. Choose $c$ for continuity

$$ f(x)=\begin{cases}cx^2+2x,&x<2,\\x^3-cx,&x\ge2.\end{cases}$$

Both polynomial pieces are continuous. They must agree at the joining point:

$$4c+4=8-2c,\qquad6c=4,\qquad c=\frac23.$$

## 50. Two IVT sketches (additional work)

![[../assets/diagrams/ab-home-5-hw1-8b-ivt-sketches.svg|hw1 8b ivt sketches]]

Qualitative redraw of both source sketches. The dashed line is an intermediate height; the disconnected strokes and their endpoint markings are preserved. No formula is inferred.

The source contains two sketches with filled endpoints at heights $1$ and $3$ and a dashed intermediate horizontal line. The full question and a readable written conclusion are absent; several lines below are crossed out.

## 54. Show a root of $f(x)=x-\sqrt x-2/x$ lies in $(2,3)$

The source checks continuity on $[2,3]$ and opposite endpoint signs:

$$f(2)=1-\sqrt2<0,\qquad f(3)=3-\sqrt3-\frac23>0.$$

By the intermediate value theorem, at least one root lies in $(2,3)$.

## 56. Show a root of $f(x)=x^2-x-\sin x$ lies in $(1,2)$

The function is continuous on $[1,2]$ and

$$f(1)=1-1-\sin1<0,\qquad f(2)=4-2-\sin2>0.$$

Therefore at least one root lies in $(1,2)$ by the IVT.
