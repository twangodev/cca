# HW 2.5A — Chain rule

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 7. $F(x)=(5x^6+2x^3)^4$

Original answer:

$$
F'(x)=4(5x^6+2x^3)^3(30x^5+6x^2).
$$

## 9. $f(x)=\sqrt{5x+1}$

The source rewrites the root as a power:

$$
f'(x)=\frac12(5x+1)^{-1/2}\cdot5=\frac52(5x+1)^{-1/2},\quad x>-\frac15.
$$

## 11. $A(t)=\frac1{(\cos t+\tan t)^2}$

$$
A(t)=(\cos t+\tan t)^{-2},
$$

$$
A'(t)=-2(\cos t+\tan t)^{-3}[-\sin t+\sec^2t].
$$

## 13. $f(\theta)=\cos(\theta^2)$

$$
f'(\theta)=-\sin(\theta^2)\cdot2\theta=-2\theta\sin(\theta^2).
$$

## 17. Product of powered expressions

$$
f(x)=(2x-3)^4(x^2+x+1)^5.
$$

The source applies the product and chain rules:

$$
\begin{aligned}
f'(x)&=(2x-3)^4\,5(x^2+x+1)^4(2x+1)\\
&\quad +(x^2+x+1)^5\,4(2x-3)^3\cdot2\\
&=(2x-3)^3(x^2+x+1)^4[5(2x-3)(2x+1)+8(x^2+x+1)]\\
&=(2x-3)^3(x^2+x+1)^4(28x^2-12x-7).
\end{aligned}
$$

A side reminder reads “$y=u^5$, $u=x^2+x+1$.” Several attempted simplifications are crossed out.

## 21. $g(u)=\left(\frac{u^3-1}{u^3+1}\right)^8$

The source applies the chain rule and computes the inner quotient derivative. One intermediate line incorrectly writes factors resembling $3u$ and $2u$, but the later line and final answer use $6u^2/(u^3+1)^2$.

> [!tip] Correction to the intermediate line
> Both derivatives $d(u^3\pm1)/du$ equal $3u^2$. Therefore
> 

$$
\frac{d}{du}\frac{u^3-1}{u^3+1}=\frac{(u^3+1)(3u^2)-(u^3-1)(3u^2)}{(u^3+1)^2}=\frac{6u^2}{(u^3+1)^2}.
$$

The original final result is correct:

$$
g'(u)=8\left(\frac{u^3-1}{u^3+1}\right)^7\frac{6u^2}{(u^3+1)^2}=\frac{48u^2(u^3-1)^7}{(u^3+1)^9},\quad u\ne-1.
$$

## 33. $y=\sin\sqrt{1+x^2}$

$$
\begin{aligned}y'&=\cos\sqrt{1+x^2}\cdot\frac12(1+x^2)^{-1/2}\cdot2x\\&=x\cos\sqrt{1+x^2}\,(1+x^2)^{-1/2}.\end{aligned}
$$

## 41. $y=\sqrt{x+\sqrt x}$

$$
y'=\frac12(x+\sqrt x)^{-1/2}\left(1+\frac12x^{-1/2}\right),\quad x>0.
$$

The derivative formulas involving tangent also retain the restrictions of their original functions and nonzero denominators.
