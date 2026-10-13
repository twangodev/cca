# HW 1.7B — Epsilon–delta proofs

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 26. Prove $\lim_{x\to0}x^3=0$

**Original work.** Factor $|x^3|=|x||x^2|$ and bound $|x^2|$ by $M=1$ when $|x|<1$.

![[../assets/diagrams/ab_home_8-hw1-7b-cubic-bound-sketch.svg|26. Bound the squared factor]]

Analytic plot of the factor $x^2$. On $-1<x<1$, $0\le x^2<1$, giving $M=1$.

Choose $\delta=\min(1,\varepsilon)$. If $0<|x|<\delta$, then

$$|x^3|=|x||x^2|<|x^2|\delta\le\delta\le\varepsilon.$$

Thus the limit is $0$. The handwritten proof writes $\delta=\varepsilon$ in its last comparison.

> [!tip] Correction
> With a minimum, use $\delta\le\varepsilon$, rather than asserting equality. The strict inequality earlier in the chain proves the required result.

## 28. Prove $\lim_{x\to-6^+}\sqrt[8]{6+x}=0$

**Original work.** The scratch work reduces $|\sqrt[8]{6+x}|<\varepsilon$ to $|6+x|<\varepsilon^8$. Given $\varepsilon>0$, choose $\delta=\varepsilon^8$. If $-6<x<-6+\delta$, then

$$0<x+6<\delta,\qquad |\sqrt[8]{6+x}-0|<\sqrt[8]{\delta}=\varepsilon.$$

This proves the one-sided limit.

## 29. Prove $\lim_{x\to2}(x^2-4x+5)=1$

**Original work.** Factor the difference as $|(x-2)^2|$. The scratch graph labels $M=1$ and assumes $\delta\le1$; the later proof contains crossed-out bound calculations and an unclear denominator in its choice of $\delta$.

![[../assets/diagrams/ab_home_8-hw1-7b-square-bound-sketch.svg|29. Bound the distance from two]]

Analytic plot of $|x-2|$, the V-shaped factor in the original scratch work. On $1<x<3$ the factor is less than $M=1$; crossed-out scratch lines remain in the PDF.

> [!tip] Reviewed proof
> A clear choice consistent with the scratch work is $\delta=\min(1,\varepsilon)$. If $0<|x-2|<\delta$, then
> $$|(x^2-4x+5)-1|=|x-2|^2<|x-2|<\delta\le\varepsilon.$$
> The overwritten denominator in the original is not treated as a reliable transcription.

## 30. Prove $\lim_{x\to2}(x^2+2x-7)=1$

**Original work.** Factor $|x^2+2x-8|=|x-2||x+4|$. Assuming $|x-2|<1$ gives $1<x<3$, hence $5<x+4<7$ and a bound $M=7$.

![[../assets/diagrams/ab_home_8-hw1-7b-polynomial-bound-sketch.svg|30. Bound the distance from negative four]]

Analytic plot of $|x+4|$. On $1<x<3$, the source’s bound is $5<x+4<7$, so $M=7$.

Choose $\delta=\min(1,\varepsilon/7)$. Then

$$|(x^2+2x-7)-1|=|x-2||x+4|<7\delta\le\varepsilon.$$

> [!tip] Correction
> The source's intermediate equality $7\delta=7(\varepsilon/7)$ should be an inequality when $\delta$ is a minimum. Its side calculation also omits $+4$ in the line intended to read $5<x+4<7$.

## 32. Prove $\lim_{x\to2}x^3=8$

**Original work.** Factor

$$|x^3-8|=|x-2||x^2+2x+4|.$$

![[../assets/diagrams/ab_home_8-hw1-7b-cubic-at-two-bound.svg|32. Reviewed upper bound of nineteen]]

Analytic plot of $x^2+2x+4$, with vertex $(-1,3)$ and bounds on $1<x<3$. This figure uses the explicitly reviewed upper bound $M=19$; the original conflicting $M=7$ label is discussed below.

The sketch labels the vertex of $x^2+2x+4$ as $(-1,3)$; a nearby $M=7$ label conflicts with the subsequent bound $19$. The proof uses $\delta=\min(1,\varepsilon/19)$. For $|x-2|<1$, $1<x<3$, so

$$7<x^2+2x+4<19,\qquad |x^3-8|<19\delta\le\varepsilon.$$

> [!tip] Correction
> The upper bound is $M=19$, not $7$; $7$ is a lower bound on this interval. As above, replace the handwritten equality involving the minimum with $19\delta\le\varepsilon$.

## 41. Solve $\frac1{(x+3)^4}>10{,}000$

**Original work.**

$$ (x+3)^4<\frac1{10{,}000},\qquad |x+3|<\frac1{\sqrt[4]{10{,}000}}=\frac1{10}.$$

> [!tip] Domain clarification
> The original reciprocal is undefined at $x=-3$. The equivalent condition is $0<|x+3|<1/10$.
