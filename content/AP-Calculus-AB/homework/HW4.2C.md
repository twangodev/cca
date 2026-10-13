# Homework 4.2C — Bounds and integral properties

Reviewed transcription of James Ding's handwritten page. Missing textbook data are flagged rather than reconstructed. [[../assets/HW4.2C.pdf|Original page]].

## 48 — Subtract adjacent integrals

$$\int_2^8f(x)\,dx-\int_2^4f(x)\,dx=\int_4^8f(x)\,dx=1.4.$$

The identities are visible; the supplied values establishing $1.4$ are not on the page.

## 50 — Piecewise-linear area

![[../assets/diagrams/ab-home-6-piecewise-area.svg|piecewise area]]

Regenerated from the visible graph and written areas. The rising segment ends at $(5,5)$, consistent with its $2(3+5)/2=8$ trapezoid area.

$$\int_0^5f(x)\,dx=\int_0^3f(x)\,dx+\int_3^5f(x)\,dx=9+8=17.$$

## 52 — Maximum value

Original answer: $F(2)$. “All other values are negative, and $F(2)=0$.” The definition/graph of $F$ is absent, so this comparison cannot be checked.

## 58 — Bounds for a sine integral

For $\pi/6\le x\le\pi/3$,

$$\sin\frac\pi6\le\sin x\le\sin\frac\pi3,\qquad \frac12\le\sin x\le\frac{\sqrt3}2.$$

Integrating these constant bounds gives

$$\frac\pi{12}\le\int_{\pi/6}^{\pi/3}\sin x\,dx\le\frac{\pi\sqrt3}{12}.$$

The source accidentally leaves an integral symbol on the final constant upper bound; the scalar bound is written correctly above.

## 60 — Bounds for a rational integral

$$\int_0^3\frac1{x+4}\,dx.$$

Original intermediate line: $1/4\le f(x)\le1/4$ on $[0,3]$. Boxed result:

$$\frac37\le\int_0^3\frac1{x+4}\,dx\le\frac34.$$

> [!warning] Correction
> The intermediate lower bound is $1/7$, not $1/4$, because $1/(x+4)$ decreases from $1/4$ to $1/7$. The boxed integral bounds are correct.

## 66 — Comparison with $x$

The work records $\int_a^b x\,dx=(b^2-a^2)/2$, then compares $x\sin x$ with $x$ on $[0,\pi/2]$:

$$\int_0^{\pi/2}x\sin x\,dx\le\int_0^{\pi/2}x\,dx=\frac{(\pi/2)^2}2=\frac{\pi^2}8.$$

An earlier handwritten general comparison line uses $\ge$ between $\int f$ and $\int g$ without defining $f,g$. The applicable comparison here follows from $0\le x\sin x\le x$.

## 74 — Unworked expression

$$\int_0^1\frac1{1+x^2}\,dx.$$

No answer is present in the source.
