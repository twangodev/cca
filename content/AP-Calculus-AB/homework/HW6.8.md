# Homework 6.8 — limits and L'Hôpital's rule

James Ding's handwritten work. [Original one-page homework](../assets/HW6.8.pdf). “LH” in the source marks an application of L'Hôpital's rule.

### 10

$$\lim_{x\to-2}\frac{x^3+8}{x+2}=\lim_{x\to-2}(x^2-2x+4)=12.$$

Original comment: “Doesn't apply as factoring is faster.”

### 15

$$\lim_{t\to0}\frac{e^{2t}-1}{\sin t}\overset{\mathrm{LH}}=\lim_{t\to0}\frac{2e^{2t}}{\cos t}=2.$$

### 20

$$\lim_{x\to\infty}\frac{x+x^2}{1-2x^2}=\lim_{x\to\infty}\frac{1/x+1}{1/x^2-2}=-\frac12.$$

Original comment: “Infinite limit has faster shortcut.” Here the limit is taken **at infinity**; its value is finite.

### 25

$$
\begin{aligned}
\lim_{x\to0}\frac{\sqrt{1+2x}-\sqrt{1-4x}}x
&=\lim_{x\to0}\frac{6x}{x(\sqrt{1+2x}+\sqrt{1-4x})}\\
&=3.
\end{aligned}
$$

Original comment: “Derivative would be too complicated to find.” Rationalizing is the method actually used.

### 30

$$\lim_{x\to0}\frac{x-\sin x}{x-\tan x}\overset{\mathrm{LH}}=\lim_{x\to0}\frac{1-\cos x}{1-\sec^2x}\overset{\mathrm{LH}}=\lim_{x\to0}\frac{\sin x}{-2\sec^2x\tan x}=\lim_{x\to0}\frac{\cos^3x}{-2}=-\frac12.$$

### 35

$$\lim_{x\to0}\frac{\ln(1+x)}{\cos x+e^x-1}=\frac01=0.$$

### 40

Three applications of L'Hôpital's rule:

$$\lim_{x\to0}\frac{e^x-e^{-x}-2x}{x-\sin x}=\lim_{x\to0}\frac{e^x+e^{-x}-2}{1-\cos x}=\lim_{x\to0}\frac{e^x-e^{-x}}{\sin x}=\lim_{x\to0}\frac{e^x+e^{-x}}{\cos x}=2.$$

### 45

$$\lim_{x\to0}\sin5x\,\csc3x=\lim_{x\to0}\frac{\sin5x}{\sin3x}\overset{\mathrm{LH}}=\lim_{x\to0}\frac{5\cos5x}{3\cos3x}=\frac53.$$

### 50

Original work:

$$\lim_{x\to\pi/2}\cos x\,\sec5x=\lim_{x\to\pi/2}\frac{\cos x}{\cos5x}\overset{\mathrm{LH}}=\lim_{x\to\pi/2}\frac{-\sin x}{-5\sin5x}.$$

Original boxed answer: $-1/5$.

> [!warning] Sign correction
> Both minus signs cancel and $\sin(5\pi/2)=1$, so the limit is $1/5$.

Related: [[HW6.4.md|logarithmic derivatives]], [[HW6.6.md|inverse trigonometry]].
