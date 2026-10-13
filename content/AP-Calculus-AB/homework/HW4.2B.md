# Homework 4.2B — Integral properties and geometric areas

James Ding's handwritten work. The copied expressions are included; the textbook graph for problem 34 is absent. [[../assets/HW4.2B.pdf|Original page]].

## 28 — Integral of $x^2$

First assume $a=0$:

$$\int_0^b x^2\,dx=\lim_{n\to\infty}\sum_{i=1}^n\frac bn\left(\frac{bi}n\right)^2=\lim_{n\to\infty}\frac{b^3}{n^3}\frac{n(n+1)(2n+1)}6=\frac{b^3}3.$$

Then

$$\int_a^b x^2\,dx=\int_a^0x^2\,dx+\int_0^bx^2\,dx=-\frac{a^3}3+\frac{b^3}3=\frac{b^3-a^3}3.$$

## 34 — Areas from a missing graph

**a.** $\int_0^2g(x)\,dx=\frac12(2)(4)=4$.

**b.** $\int_2^6g(x)\,dx=-\frac12\pi(2)^2=-2\pi$.

**c.** $\int_0^7g(x)\,dx=\int_0^2g+\int_2^6g+\int_6^7g=4-2\pi+1/2=9/2-2\pi$.

The triangular and semicircular areas are the student's written interpretation; no source graph is available to verify them.

## 35–40 — Evaluate geometrically

**35.**

$$\int_{-1}^2(1-x)\,dx=\int_{-1}^1(1-x)\,dx+\int_1^2(1-x)\,dx=2-\frac12=\frac32.$$

**36.**

$$\int_0^6\left(\frac x3-2\right)\,dx+\int_6^9\left(\frac x3-2\right)\,dx=-6+\frac32=-\frac92.$$

**37.**

$$\int_{-3}^0(1+\sqrt{9-x^2})\,dx=3+\frac14\pi(3)^2=3+\frac{9\pi}4.$$

**38.**

$$\int_{-5}^5(x-\sqrt{25-x^2})\,dx=0-\frac12\pi(5)^2=-\frac{25\pi}2.$$

**39.**

$$\int_{-4}^3\left|\frac x2\right|\,dx=\int_{-4}^0\left|\frac x2\right|\,dx+\int_0^3\left|\frac x2\right|\,dx=4+\frac94=\frac{25}4.$$

**40.** The page writes

$$\int_0^{1/2}(2x-1)\,dx+\int_{1/2}^1(2x-1)\,dx=\frac14+\frac14=\frac12.$$

> [!warning] Signed-area correction
> As written, the first integral is $-1/4$, and the sum is $0$. The answer $1/2$ is the **geometric area**, obtained from $\int_0^1|2x-1|\,dx$. The original prompt is absent, so its requested interpretation cannot be established.

## 42 — Reversed limits

$$\int_\pi^0\sin^4\theta\,d\theta=-\int_0^\pi\sin^4\theta\,d\theta=-\frac{3\pi}8.$$

## 44 — Linearity

$$\int_2^5(1+3x^4)\,dx=3+3\int_2^5x^4\,dx=3+3(618.6)=1858.8.$$
