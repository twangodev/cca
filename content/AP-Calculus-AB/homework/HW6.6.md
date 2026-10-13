# Homework 6.6 — inverse trigonometry

James Ding's handwritten work. [Original two-page homework](../assets/HW6.6.pdf). The expressions and work are present; any additional textbook instructions are not.

## Page 1 — exact values

- **6(a):** $\tan^{-1}(\tan(3\pi/4))=\tan^{-1}(-1)=-\pi/4$.
- **6(b):** $\cos(\sin^{-1}(1/2))=\cos(\pi/6)=\sqrt3/2$.
- **8:** $\csc(\cos^{-1}(3/5))=5/4$, using a $3$–$4$–$5$ triangle.
- **10:** $\cos(\tan^{-1}2+\tan^{-1}3)$ uses the sum identity and triangles with adjacent sides $1$:
  $$\frac1{\sqrt5}\frac1{\sqrt{10}}-\frac2{\sqrt5}\frac3{\sqrt{10}}=\frac{-5}{\sqrt{50}}=-\frac{\sqrt2}{2}.$$
- **14:** Let $\theta=\cos^{-1}x$. Since $\cos\theta=x$ and $\sin\theta=\sqrt{1-x^2}$,
  $$\sin(2\cos^{-1}x)=2x\sqrt{1-x^2}.$$

The intermediate arithmetic in 10 drops a minus sign on one line; the original boxed negative answer is correct.

## Page 1 — derivatives

### 22

$$\frac d{dx}\tan^{-1}(x^2)=\frac{2x}{1+x^4}.$$

### 24

$$\frac d{dx}\cos^{-1}(\sqrt x)=-\frac1{\sqrt{1-x}}\frac1{2\sqrt x}=-\frac1{2\sqrt x\sqrt{1-x}}.$$

### 26

$$\frac d{dt}\sin^{-1}(1/t)=-\frac1{t^2\sqrt{1-1/t^2}}=-\frac1{\lvert t\rvert\sqrt{t^2-1}}.$$

The absolute value in the original boxed result is necessary; the finite derivative requires $\lvert t\rvert>1$.

### 28

$$\frac d{dt}\cos^{-1}(\sin^{-1}t)=-\frac1{\sqrt{1-(\sin^{-1}t)^2}\sqrt{1-t^2}}.$$

The handwritten final denominator accidentally uses $x$ for its last variable. Both factors here refer to $t$. The real function requires $\lvert\sin^{-1}t\rvert\le1$; its finite derivative requires the strict inequality.

### 30

$$\frac d{dx}\tan^{-1}\sqrt{\frac{1-x}{1+x}}=-\frac1{2(x+1)\sqrt{(1-x)/(1+x)}}.$$

The work differentiates the square root by the chain and quotient rules. For $-1<x<1$, this also equals $-1/[2\sqrt{1-x^2}]$.

## Page 2

### 32

$$\frac d{dx}\tan^{-1}(x-\sqrt{1+x^2})=\frac{1-x(1+x^2)^{-1/2}}{1+(x-\sqrt{1+x^2})^2}.$$

### 34

$$f(x)=\tan^{-1}(x/a)+\ln\sqrt{\frac{x-a}{x+a}}.$$

The first attempt at differentiating the logarithmic square root is crossed out. The restarted work uses the chain and quotient rules and obtains

$$f'(x)=\frac a{a^2+x^2}+\frac a{(x-a)(x+a)}.$$

This assumes $a\ne0$ and the original logarithm's argument is positive.

### 40 — tangent line

$$y=3\cos^{-1}(x/2),\qquad y'=-\frac3{2\sqrt{1-(x/2)^2}}.$$

At $x=1$, $y=\pi$ and $y'=-\sqrt3$. Original tangent line:

$$y-\pi=-\sqrt3(x-1).$$

### 44 — limit

$$\lim_{x\to\infty}\cos^{-1}\left(\frac{1+x^2}{1+2x^2}\right)=\cos^{-1}(1/2)=\frac\pi3.$$

Related: [[HW6.4.md|logarithmic differentiation]], [[HW6.8.md|limits]].

## Reference triangles

These vector diagrams reproduce the reference triangles and side labels used above. The printable PDF remains linked above.

![[../assets/diagrams/ab-home-3-hw6-6-problem-8-reference-triangle.svg|Reference triangle with the source’s exact side lengths]]

Reference triangle with the source’s exact side lengths.

![[../assets/diagrams/ab-home-3-hw6-6-problem-10-first-triangle.svg|Reference triangle with the source’s exact side lengths]]

Reference triangle with the source’s exact side lengths.

![[../assets/diagrams/ab-home-3-hw6-6-problem-10-second-triangle.svg|Reference triangle with the source’s exact side lengths]]

Reference triangle with the source’s exact side lengths.

