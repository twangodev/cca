# Homework 1.7A: Epsilon-delta proofs

Original completed source: [HW1.7A.pdf](../assets/HW1.7A.pdf).

These three handwritten pages contain six proofs. The original scratch calculations are consolidated with their proofs below; crossed-out attempts are superseded by the final work. The sketches are regenerated below, with any corrected labels identified; the personal remark and original PDF are retained.

## 16. Linear limit at 4

**Written question:** Prove $\lim_{x\to4}(2x-5)=3$.

**Original scratch:**

$$
|(2x-5)-3|=|2x-8|=2|x-4|<\varepsilon
\quad\Longleftrightarrow\quad |x-4|<\frac\varepsilon2.
$$

**Original proof:** Given $\varepsilon>0$, choose $\delta=\varepsilon/2$. If $0<|x-4|<\delta$, then

$$
|(2x-5)-3|=2|x-4|<2\delta
=2\left(\frac\varepsilon2\right)=\varepsilon.
$$

Thus $\lim_{x\to4}(2x-5)=3$.

![[../assets/diagrams/ab_home_4-hw17a-16.svg|Epsilon delta intervals for the limit at 4]]

Regenerated from $f(x)=2x-5$: the symmetric input interval around $4$ maps to the output interval around $3$, with $\delta=\varepsilon/2$. The drawn width is illustrative, not a prescribed numerical $\varepsilon$.

## 18. Linear limit at negative two

**Written question:** Prove $\lim_{x\to-2}(3x+5)=-1$.

**Original scratch:**

$$
|(3x+5)+1|=|3x+6|=3|x+2|<\varepsilon
\quad\Longleftrightarrow\quad |x+2|<\frac\varepsilon3.
$$

**Original proof:** Given $\varepsilon>0$, choose $\delta=\varepsilon/3$. If $0<|x+2|<\delta$, then

$$
|(3x+5)+1|=3|x+2|<3\delta
=3\left(\frac\varepsilon3\right)=\varepsilon.
$$

Thus $\lim_{x\to-2}(3x+5)=-1$.

![[../assets/diagrams/ab_home_4-hw17a-18.svg|Corrected epsilon delta intervals at negative 2]]

Regenerated from $f(x)=3x+5$, centered at $(-2,-1)$, with symmetric intervals and $\delta=\varepsilon/3$; the interval width is illustrative.

> [!correction] Signs in the sketch labels
> The handwritten interval labels read $2\pm\delta$ and $1\pm\varepsilon$, despite the negative coordinates and the correct proof. The regenerated labels use $-2\pm\delta$ and $-1\pm\varepsilon$.

**Original remark:** “In the graph, segments don't look equal, but are supposed to be equal; my drawing skills suck.”

## 20. Linear limit at 10

**Written question:** Prove $\lim_{x\to10}(3-\tfrac45x)=-5$.

**Original scratch:**

$$
\left|\left(3-\frac45x\right)+5\right|
=\left|-\frac45x+8\right|
=\frac45|x-10|<\varepsilon
\quad\Longleftrightarrow\quad |x-10|<\frac{5\varepsilon}4.
$$

**Original proof:** Given $\varepsilon>0$, choose $\delta=5\varepsilon/4$. If $0<|x-10|<\delta$, then

$$
\left|\left(3-\frac45x\right)+5\right|
=\frac45|x-10|<\frac45\delta
=\frac45\left(\frac{5\varepsilon}4\right)=\varepsilon.
$$

Thus the desired limit is $-5$.

## 22. Rational expression with a hole

**Written question:** Prove

$$
\lim_{x\to-3/2}\frac{9-4x^2}{3+2x}=6.
$$

**Original scratch:** For $x\ne-3/2$,

$$
\left|\frac{9-4x^2}{3+2x}-6\right|
=\left|\frac{-(2x+3)(2x-3)}{3+2x}-6\right|
=|-2x-3|=2\left|x+\frac32\right|.
$$

Choose $\delta=\varepsilon/2$.

**Original proof:** If $0<|x+3/2|<\delta$, then

$$
\left|\frac{9-4x^2}{3+2x}-6\right|
=2\left|x+\frac32\right|
<2\delta=\varepsilon.
$$

Thus the limit equals 6. The punctured condition ensures that canceling $2x+3$ is valid.

## 24. Constant function

**Written question:** Prove $\lim_{x\to a}c=c$.

**Original scratch:** $|c-c|=0<\varepsilon$.

**Original proof:** Given $\varepsilon>0$, let $\delta>0$. If $0<|x-a|<\delta$, the sheet writes $|c-c|<\varepsilon$, followed by the line $0<\delta$, and concludes the limit is $c$.

> [!note] Proof notation correction
> The confirming line should be $|c-c|=0<\varepsilon$. Any positive $\delta$ works; the original $0<\delta$ is true but is not the output bound being proved.

## 25. Squared function at zero

**Written question:** Prove $\lim_{x\to0}x^2=0$.

**Original scratch:**

$$
|x^2|=|x||x|<M|x|<\varepsilon.
$$

The work sets $M=1$, assumes $\delta\le1$ and $\delta<\varepsilon$, and chooses $\delta=\min(1,\varepsilon)$ in its proof.

![[../assets/diagrams/ab_home_4-hw17a-25.svg|Absolute value bound used in the epsilon delta proof]]

Vector reconstruction of the original $|x|$ bound, with $M=1$ and $\delta\le1$. This is the auxiliary absolute-value graph used in the proof, rather than the graph of $x^2$.

**Original proof, with the inequality chain made explicit:** Given $\varepsilon>0$, choose $\delta=\min(1,\varepsilon)$. If $0<|x|<\delta$, then $|x|<1$ and $\delta\le\varepsilon$, so

$$
|x^2|=|x|^2<|x|\delta<\delta\le\varepsilon.
$$

Thus $\lim_{x\to0}x^2=0$.

> [!note] Strictness in the scratch assumption
> The chosen $\delta$ can equal $\varepsilon$; it need not be strictly less. The strict inequality $|x|<\delta$ supplies the strict output bound, so the final proof still works.

Related: [[HW1.6A|Limit calculations]] and [[HW1.6B|Squeeze theorem]].
