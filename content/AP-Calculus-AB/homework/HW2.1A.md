# HW 2.1A — Derivatives from first principles

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed. [[../assets/HW2.1A.pdf|Original pages]].

## 3. Tangent to $f(x)=4x-x^2$ at $(1,3)$

**Original work, method i:**

$$
m=\lim_{x\to1}\frac{4x-x^2-3}{x-1}=\lim_{x\to1}\frac{-(x-1)(x-3)}{x-1}=\lim_{x\to1}(-x+3)=2.
$$

**Method ii:** the source expands

$$
\lim_{h\to0}\frac{4(h+1)-(h+1)^2-3}{h}.
$$

Its later lines read $(h^2+2h)/h$ and $h+2$, yielding $2$.

> [!tip] Correction
> The numerator is $-h^2+2h$, so the simplified expression is $-h+2$. The limiting slope remains $2$.

**b.** Tangent: $y-3=2(x-1)$.

**c.** Regenerated curve and tangent:

![[../assets/diagrams/ab-home-6-tangent-parabola.svg|tangent parabola]]

Regenerated from the stated parabola and tangent equation; the marked point is $(1,3)$.

## 6. Tangent to $f(x)=x^3-3x+1$ at $(2,3)$

$$
m=\lim_{h\to0}\frac{(h+2)^3-3(h+2)+1-3}{h}=\lim_{h\to0}\frac{h^3+6h^2+9h}{h}=9.
$$

Original tangent: $y-3=9(x-2)$.

## 7. Tangent to $f(x)=\sqrt x$ at $(1,1)$

Rationalize the numerator:

$$
m=\lim_{h\to0}\frac{\sqrt{h+1}-1}{h}=\lim_{h\to0}\frac1{\sqrt{h+1}+1}=\frac12.
$$

Original tangent: $y-1=\frac12(x-1)$.

## 10. $f(x)=1/\sqrt x$

**a. Original derivative computation:**

$$
\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{1/\sqrt{x+h}-1/\sqrt x}{h}\\
&=\lim_{h\to0}\frac{\sqrt x-\sqrt{x+h}}{h\sqrt x\sqrt{x+h}}\\
&=\lim_{h\to0}\frac{x-(x+h)}{h\sqrt x\sqrt{x+h}(\sqrt x+\sqrt{x+h})}\\
&=-\frac1{2x\sqrt x},\quad x>0.
\end{aligned}
$$

**b. Original tangent lines:**

- At $(1,1)$: $m=-1/2$, $y-1=-\frac12(x-1)$.
- At $(4,1/2)$: $m=-1/16$, $y-\frac12=-\frac1{16}(x-4)$.

**c.** The first sketch is crossed out; the revised sketch is reconstructed from the written function and tangents:

![[../assets/diagrams/ab-home-6-reciprocal-root-tangents.svg|reciprocal root tangents]]

Regenerated from $f(x)=1/\sqrt{x}$ and the two written tangent lines; the crossed-out first sketch is not reproduced.

## 14. Motion with $s(t)=10t-1.86t^2$

**a. Velocity at $t=1$:**

$$
\lim_{h\to0}\frac{10(h+1)-1.86(h+1)^2-8.14}{h}=\lim_{h\to0}(-1.86h+6.28)=6.28\text{ m/s}.
$$

**b. General velocity:**

$$
v(t)=\lim_{h\to0}\frac{10(t+h)-1.86(t+h)^2-(10t-1.86t^2)}h=10-3.72t.
$$

**c. Nonzero return time:** $0=t(10-1.86t)$, giving $t=10/1.86\approx5.376\text{ s}$; the source excludes the initial time $t=0$.

**d. Velocity at return:** $10-3.72(10/1.86)=-10\text{ m/s}$.

## 16. Position $f(t)=\tfrac12t^2-6t+23$

**a. Original average rates:**

| Interval | Difference quotient | Result |
| --- | --- | --- |
| $[4,8]$ | $[f(8)-f(4)]/(8-4)$ | $0$ |
| $[6,8]$ | $[f(8)-f(6)]/(8-6)$ | $1$ |
| $[8,10]$ | $[f(10)-f(8)]/(10-8)$ | $3$ |
| $[8,12]$ | $[f(12)-f(8)]/(12-8)$ | $4$ |

**b. Instantaneous velocity at $8$:**

$$
\lim_{h\to0}\frac{\tfrac12(h+8)^2-6(h+8)+23-7}{h}=\lim_{h\to0}(\tfrac12h+2)=2\text{ ft/s}.
$$

**c. Regenerated secant and tangent graph:**

![[../assets/diagrams/ab-home-6-position-secant-tangent.svg|position secant tangent]]

Regenerated from the stated position function, four interval slopes, and instantaneous slope $2$ at $t=8$.

## 22. Reading a value and slope

**Original answers:** $f(4)=3$ and $f'(4)=(3-2)/(4-0)=1/4$. The underlying graph is not included on these pages.

## 28. Tangent from a difference quotient

The written computation uses $g(1)=-1$ and the numerator $(h+1)^4-2+1$:

$$
g'(1)=\lim_{h\to0}\frac{(h+1)^4-1}{h}=\lim_{h\to0}(h^3+4h^2+6h+4)=4.
$$

Original tangent: $y+1=4(x-1)$. The complete textbook statement is absent.

## 34. $f(x)=1/x^2$

$$
\begin{aligned}f'(x)&=\lim_{h\to0}\frac{1/(x+h)^2-1/x^2}{h}\\&=\lim_{h\to0}\frac{-2xh-h^2}{hx^2(x+h)^2}\\&=\lim_{h\to0}\frac{-2x-h}{x^2(x+h)^2}=-\frac2{x^3},\quad x\ne0.\end{aligned}
$$

## 36. $f(x)=4/\sqrt{1-x}$

The source rationalizes with $4\sqrt{1-x}+4\sqrt{1-x-h}$:

$$
\begin{aligned}f'(x)&=\lim_{h\to0}\frac{4/\sqrt{1-x-h}-4/\sqrt{1-x}}h\\&=\lim_{h\to0}\frac{16h}{h\sqrt{1-x}\sqrt{1-x-h}(4\sqrt{1-x}+4\sqrt{1-x-h})}\\&=\frac{16}{(1-x)(8\sqrt{1-x})}=\frac2{(1-x)\sqrt{1-x}},\quad x<1.\end{aligned}
$$
