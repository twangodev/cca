# Homework 3 — limit algebra and epsilon–delta proofs

Reviewed against all three handwritten pages. [[../assets/HW_3.pdf|Original homework]]. Textbook prompts are absent; original expressions, work and conclusions are transcribed. Crossed-out attempts are retained in the PDF.

## Section 2.3

| Question | Written expression and simplification | Original result |
| --- | --- | --- |
| 22 | $\displaystyle\lim_{u\to2}\frac{\sqrt{4u+1}-3}{u-2}=\lim_{u\to2}\frac4{\sqrt{4u+1}+3}$ (multiply by the conjugate) | $2/3$ |
| 26 | $\displaystyle\lim_{t\to0}\left(\frac1t-\frac1{t^2+t}\right)=\lim_{t\to0}\frac{(t+1)-1}{t(t+1)}=\lim_{t\to0}\frac1{t+1}$ | 1 |
| 28 | $\displaystyle\lim_{x\to2}\frac{x^2-4x+4}{x^4-3x^2-4}=\lim_{x\to2}\frac{x-2}{(x+2)(x^2+1)}$ | 0 |
| 44 | $\displaystyle\lim_{x\to-2}\frac{2-|x|}{2+x}=\lim_{x\to-2}\frac{2+x}{2+x}$, because $|x|=-x$ near $-2$ | 1 |

### 49. Absolute value in the denominator

$$
\lim_{x\to2}\frac{x^2+x-6}{|x-2|}
=\lim_{x\to2}\frac{(x+3)(x-2)}{|x-2|}.
$$

For $x>2$, $|x-2|=x-2$, giving right limit 5. For $x<2$, $|x-2|=-(x-2)$, giving left limit $-5$. (b) The two-sided limit does not exist.

### 55. Choosing a parameter

$$
\lim_{x\to-2}\frac{3x^2+ax+a+3}{x^2+x-2}.
$$

The denominator is $(x+2)(x-1)$. Synthetic division of the numerator by $x+2$ gives quotient $3x+(a-6)$ and remainder $-a+15$. Set the remainder to zero: $a=15$.

$$
\lim_{x\to-2}\frac{3x^2+15x+18}{(x+2)(x-1)}
=\lim_{x\to-2}\frac{3(x+3)}{x-1}=-1.
$$

## Squeeze theorem (numbered 38 on the first page)

If $2x\le g(x)\le x^4-x^2+2$, both bounding expressions tend to 2 as $x\to1$. Therefore $\lim_{x\to1}g(x)=2$.

## Section 2.4

### 3. A graphical delta for the square-root function

The sketch centers the epsilon window on $(4,2)$ with $\varepsilon=0.4$:

$$
\sqrt a=1.6\Rightarrow a=2.56,\qquad
\sqrt b=2.4\Rightarrow b=5.76.
$$

$\delta_1=|4-2.56|=1.44$, $\delta_2=|4-5.76|=1.76$. The smaller distance is 1.44. The boxed handwriting says $1.44>\delta$; any $0<\delta\le1.44$ suffices for the strict epsilon condition.

![[../assets/diagrams/ab-home-3-HW_3-epsilon-sketch.svg|Exact square-root graph with ε = 0.4 around (4, 2); the symmetric δ = 1.44 window is shaded]]

Exact square-root graph with ε = 0.4 around (4, 2); the symmetric δ = 1.44 window is shaded.

### Additional graph problem (heading is a person's name)

(a) DNE. (b) The sketch uses $\varepsilon=1$ and records $\delta=0.5$ (must be less than 0.9). (c) This does not prove $\lim_{x\to0}g(x)=-1$: the definition must work for every positive epsilon. The written counterexample uses $\varepsilon=0.5$, for which no delta puts the graph within the epsilon window.

![[../assets/diagrams/ab-home-3-HW_3-delta-counterexample.svg|Qualitative reconstruction of the source’s jumps, holes, and ε/δ annotations; curve shapes and unlabeled locations are schematic]]

Qualitative reconstruction of the source’s jumps, holes, and ε/δ annotations; curve shapes and unlabeled locations are schematic.

### 17. Proving $\lim_{x\to-3}(1-4x)=13$

Scratch work:

$$
|(1-4x)-13|=|-4(x+3)|=4|x+3|.
$$

Given $\varepsilon>0$, choose $\delta=\varepsilon/4$. If $0<|x+3|<\delta$, then

$$
|(1-4x)-13|=4|x+3|<4\delta=\varepsilon.
$$

Thus the limit is 13.

### 30. Proving $\lim_{x\to2}(x^2+2x-7)=1$

$$
|x^2+2x-8|=|x-2||x+4|.
$$

Assume $\delta\le1$. Then $|x-2|<1$ implies $1<x<3$, so $5<x+4<7$ and $|x+4|<7$. Choose

$$
\delta=\min\left(1,\frac\varepsilon7\right).
$$

For $0<|x-2|<\delta$,

$$
|x^2+2x-7-1|=|x-2||x+4|<7\delta\le\varepsilon.
$$

This is the student's proof with its bound written consistently; the handwritten scratch includes redundant inequalities.

### 41. Crossed-out answer

The entire sketch and answer are crossed out. The readable abandoned conclusion is that the limit at $a$ exists but $f(a)$ does not, followed by “False!” No replacement answer or original statement is present.

## Additional questions on page 3

### 1. Sum rule

Original answer: True. If $\lim_{x\to a}f(x)$ and $\lim_{x\to a}g(x)$ both exist, then

$$
\lim_{x\to a}(f(x)+g(x))=\lim_{x\to a}f(x)+\lim_{x\to a}g(x).
$$

### 2. Counterexample to the converse

Original answer: False. The two sketches show separate limits that do not exist, but a sum tending to $5+3=8$.

![[../assets/diagrams/ab-home-3-HW_3-sum-counterexample.svg|Qualitative reconstructions of the original f and g sketches, including jumps and labels 5 and 3; no formulas inferred]]

Qualitative reconstructions of the original f and g sketches, including jumps and labels 5 and 3; no formulas inferred.

> [!note] Omitted prompt
> The actual functions and question statement are not supplied. The intended fact is valid: existence of a sum's limit does not imply existence of both separate limits. The sketches are reconstructed without inventing formulas. They do not by themselves establish the claimed cancellation or a sum limit of 8; that original claim remains unverified.

### 3. An oscillating factor bounded by constants

$$
\lim_{x\to0}\sin^2x\sqrt{\ln\left(5+\sin\frac3x\right)}.
$$

The work uses

$$
-1\le\sin(3/x)\le1,\quad
4\le5+\sin(3/x)\le6,
$$

then applies the increasing functions $\ln$ and square root:

$$
\sin^2x\sqrt{\ln4}
\le\sin^2x\sqrt{\ln(5+\sin(3/x))}
\le\sin^2x\sqrt{\ln6}.
$$

Both bounds tend to zero, so the answer is 0 by the squeeze theorem.

### 4. Unequal bounds do not establish a limit

Original answer: False. The student notes that the squeeze theorem requires equal limits for the lower and upper bounds. The written attempt bounds an exponential of a cosine between $1/e$ and $e$, then multiplies the bounds by $x^2$. As $x\to1$, the resulting bounding limits are $1/e$ and $e$, which differ.

> [!note] Incomplete expression
> The cosine argument appears to be $3/(x-1)$; the question statement is absent. A line in the written inequality also omits $x^2$ from the middle expression. The conclusion that these particular bounds do not squeeze to one value is preserved without reconstructing a missing prompt.

### 5. Parabolic bounds

Let $f(x)=\tfrac12x^2$ and $h(x)=2x^2$. The sketch places $g$ between these parabolas. Both bounds tend to zero at $x=0$, so by the squeeze theorem $\lim_{x\to0}g(x)=0$.

![[../assets/diagrams/ab-home-3-HW_3-parabolic-bounds.svg|Exact parabolic bounds and the admissible region for unspecified g; no formula is assigned to g]]

Exact parabolic bounds and the admissible region for unspecified g; no formula is assigned to g.
