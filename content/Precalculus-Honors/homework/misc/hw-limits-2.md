# Limits homework 2

[[Precalculus-Honors/assets/hw-limits-2.jpg|Original page]]

Student calculations for questions 19–28 and an answer list for question 38. Angles in the trigonometric limits are in radians.

## 19–23. Algebraic limits

**19.**

$$
\lim_{x\to1}\frac{x-1}{x^2-1}
=\lim_{x\to1}\frac{x-1}{(x+1)(x-1)}
=\lim_{x\to1}\frac1{x+1}=\frac12.
$$

**20.**

$$
\lim_{t\to2}\frac{t^2-3t+2}{t^2-4}
=\lim_{t\to2}\frac{(t-1)(t-2)}{(t+2)(t-2)}
=\lim_{t\to2}\frac{t-1}{t+2}=\frac14.
$$

**21.**

$$
\lim_{x\to0}\frac{5x^3+8x^2}{3x^4-16x^2}
=\lim_{x\to0}\frac{x^2(5x+8)}{x^2(3x^2-16)}
=\lim_{x\to0}\frac{5x+8}{3x^2-16}=-\frac12.
$$

**22.**

$$
\lim_{x\to0}\frac{1/(2+x)-1/2}{x}
=\lim_{x\to0}\frac{-x}{2x(x+2)}
=\lim_{x\to0}\frac{-1}{2(x+2)}=-\frac14.
$$

A previous boxed answer is crossed out; $-1/4$ is the final answer.

**23. Student work:**

$$
\lim_{x\to0}\frac{(2+x)^3-8}{x}
=\lim_{x\to0}\frac{x^3+6x^2+12x}{x}=12.
$$

> [!note] Intermediate power correction
> The original subsequently writes $x(x^3+6x+12)$ and $x^3+6x+12$. Dividing the numerator by $x$ gives $x^2+6x+12$. The final limit of 12 remains correct.

## 24–28. Trigonometric limits

**24.**

$$
\lim_{x\to0}\frac{\sin2x}{x}
=\lim_{x\to0}\left(2\frac{\sin x}{x}\cos x\right)=2\cdot1\cdot1=2.
$$

**25.**

$$
\lim_{x\to0}\frac{\sin x}{2x^2-x}
=\lim_{x\to0}\frac{\sin x/x}{2x-1}=-1.
$$

The student jumps directly from $\sin x/[x(2x-1)]$ to $1/(2x-1)$ in the limit; $\sin x/x\to1$ justifies the result.

**26.**

$$
\lim_{x\to0}\frac{x+\sin x}{x}
=\lim_{x\to0}\left(\frac xx+\frac{\sin x}{x}\right)=1+1=2.
$$

**27.**

$$
\lim_{x\to0}\frac{\sin^2x}{x}
=\lim_{x\to0}\left(\frac{\sin x}{x}\sin x\right)=1\cdot0=0.
$$

**28.**

$$
\begin{aligned}
\lim_{x\to0}\frac{3\sin4x}{\sin3x}
&=\lim_{x\to0}\frac{6\sin2x\cos2x}{\sin2x\cos x+\cos2x\sin x}\\
&=\lim_{x\to0}\frac{12\sin x\cos x\cos2x}{2\sin x\cos^2x+\cos2x\sin x}\\
&=\lim_{x\to0}\frac{12\cos x\cos2x}{2\cos^2x+\cos2x}=4.
\end{aligned}
$$

## 38. True/false answers

| Part | Student answer |
| --- | --- |
| a | T |
| b | F |
| c | F |
| d | T |
| e | T |
| f | T |
| g | T |
| h | T |
| i | T |

The statements for question 38 are not present, so this answer list cannot be checked.
