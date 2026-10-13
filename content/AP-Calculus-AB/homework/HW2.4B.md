# HW 2.4B — Trigonometric limits and higher derivatives

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 32. Product and quotient involving $f$

The substitutions use $f(\pi/3)=4$ and $f'(\pi/3)=-2$; the original givens are not on this page.

**a.** $g(x)=f(x)\sin x$:

$$
g'(x)=f(x)\cos x+\sin x\,f'(x),
$$

$$
g'(\pi/3)=4\cos(\pi/3)-2\sin(\pi/3)=2-\sqrt3.
$$

**b.** $h(x)=\cos x/f(x)$:

$$
h'(x)=\frac{-f(x)\sin x-\cos x\,f'(x)}{f(x)^2}.
$$

The source substitutes

$$
h'(\pi/3)=\frac{-4\sin(\pi/3)+2\cos(\pi/3)}{16}
$$

but its boxed answer reads $(-2\sqrt3-1)/16$.

> [!tip] Correction
> Since $2\cos(\pi/3)=1$, the correct result is $(1-2\sqrt3)/16$. The substituted expression was correct; the final sign on $1$ was wrong.

## 34. Horizontal tangents to $y=\frac{\cos x}{2+\sin x}$

$$
y'=\frac{(2+\sin x)(-\sin x)-\cos^2x}{(2+\sin x)^2}=\frac{-1-2\sin x}{(2+\sin x)^2}.
$$

The source sets the numerator to zero, obtaining $\sin x=-1/2$, hence

$$
x=\frac{7\pi}6+2\pi k\quad\text{or}\quad x=\frac{11\pi}6+2\pi k,\qquad k\in\mathbb Z.
$$

## 40. $\lim_{x\to0}\frac{\sin x}{\sin(\pi x)}$

The source uses the standard sine limit and its reciprocal:

$$
\lim_{x\to0}\frac{\sin x}{x}\frac{\pi x}{\sin(\pi x)}\frac1\pi=1\cdot1\cdot\frac1\pi=\frac1\pi.
$$

## 42. $\lim_{\theta\to0}\frac{\cos\theta-1}{\sin\theta}$

Original factorization:

$$
\lim_{\theta\to0}\frac{\cos\theta-1}{\theta}\frac{\theta}{\sin\theta}=0\cdot1=0.
$$

## 44. $\lim_{x\to0}\frac{\sin3x\sin5x}{x^2}$

$$
\lim_{x\to0}\frac{\sin3x}{3x}\frac{\sin5x}{5x}\,15=15.
$$

## 46. $\lim_{x\to0}\csc x\sin(\sin x)$

$$
\lim_{x\to0}\frac{\sin(\sin x)}{\sin x}=1.
$$

## 48. $\lim_{x\to0}\frac{\sin(x^2)}x$

$$
\lim_{x\to0}\frac{\sin(x^2)}{x^2}\,x=1\cdot0=0.
$$

## 50. $\lim_{x\to1}\frac{\sin(x-1)}{x^2+x-2}$

The source factors the denominator and shifts the standard sine limit right by $1$:

$$
\lim_{x\to1}\frac{\sin(x-1)}{x-1}\frac1{x+2}=1\cdot\frac13=\frac13.
$$

## 52. Higher derivatives of $f(x)=x\sin x$

**Original successive derivatives:**

$$
\begin{aligned}
f'(x)&=x\cos x+\sin x,\\
f''(x)&=-x\sin x+2\cos x,\\
f'''(x)&=-x\cos x-3\sin x,\\
f^{(4)}(x)&=x\sin x-4\cos x,\\
f^{(5)}(x)&=x\cos x+5\sin x,\\
f^{(6)}(x)&=-x\sin x+6\cos x.
\end{aligned}
$$

The source observes that the trigonometric pattern repeats after four derivatives, while the coefficient increases. Since $35\bmod4=3$, its final answer is

$$
f^{(35)}(x)=-x\cos x-35\sin x.
$$
