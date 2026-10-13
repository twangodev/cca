# Homework 4 — continuity and the intermediate value theorem

Reviewed transcription of four handwritten pages. [[../assets/HW_4.pdf|Original homework]]. Missing textbook prompts are not reconstructed. Crossed-out attempts remain in the source.

## Section 2.3

### 30. Rationalizing a numerator

$$
\lim_{x\to-4}\frac{\sqrt{x^2+9}-5}{x+4}
=\lim_{x\to-4}\frac{x^2-16}{(x+4)(\sqrt{x^2+9}+5)}
=\lim_{x\to-4}\frac{x-4}{\sqrt{x^2+9}+5}
=-\frac45.
$$

### 32. Difference quotient

$$
\lim_{h\to0}\frac{1/(x+h)^2-1/x^2}{h}
=\lim_{h\to0}\frac{x^2-(x+h)^2}{x^2(x+h)^2h}
=\lim_{h\to0}\frac{-2x-h}{x^2(x+h)^2}
=-\frac2{x^3},\quad x\ne0.
$$

## Section 2.4 — question 32

Prove $\lim_{x\to2}x^3=8$. The work factors

$$
|x^3-8|=|x-2||x^2+2x+4|.
$$

Assume $\delta\le1$: then $1<x<3$, so $7<x^2+2x+4<19$. Choose $\delta=\min(1,\varepsilon/19)$. If $0<|x-2|<\delta$,

$$
|x^3-8|<19|x-2|<19\delta\le\varepsilon.
$$

This preserves the student's proof and bound $M=19$.

## Section 2.5

### 3. Discontinuities from an omitted graph

Original entries: $x=-4$ (undefined at $a(-4)$); $x=-2,2,4$ (left and right limits unequal).

### 7 and 18. Constructed graphs

![[../assets/diagrams/ab_home_1-hw-4-continuity-schematics.svg|Reconstructed continuity sketches]]

Qualitative redraws preserving the hole at $x=3$, the open and closed branches at $x=5$, and the two-sided divergence plus isolated value at $x=-2$. Unlabeled heights and curve shapes are schematic; no missing formula is supplied.

For 18 the written explanation identifies a discontinuity at $x=-2$ because the one-sided behavior differs from the function value. The full question and conditions for the constructed graph are absent.

### 23. Removable discontinuity

$$
f(x)=\frac{x^2-x-2}{x-2}
=\frac{(x-2)(x+1)}{x-2}=x+1\quad(x\ne2).
$$

The original boxed answer is $x+1$. The restriction matters: the original rational function is undefined at 2.

### 36. Continuity of a composition

Let $f(x)=\sin x$ and $g(x)=x+\sin x$. By continuity,

$$
\lim_{x\to\pi}\sin(x+\sin x)=\sin(\pi+\sin\pi)=0.
$$

### 42. One-sided continuity

Original answer: “4, left.”

![[../assets/diagrams/ab_home_1-hw-4-one-sided-continuity.svg|Left-continuity schematic at x equals 4]]

Schematic redraw retaining a closed left-branch endpoint and open right-branch endpoint at $x=4$. The branch heights are not specified by the source.

### 46. Piecewise continuity — conflicting signs in the source

The initial function is written approximately as

$$
f(x)=\begin{cases}
\dfrac{x^4-1}{x-2},&x<2,\\
ax^2+bx+3,&2\le x<3,\\
2x-a+b,&x\ge3.
\end{cases}
$$

The student's subsequent work instead factors the first numerator as $(x+2)(x-2)$ and obtains a left limit of 4. The later equations also change $+bx$ to $-bx$:

$$
4=4a-2b+3,\qquad9a-3b+3=6-a+b.
$$

From these latter equations: $2b=4a-1$, $10a-4b=3$, hence $a=1/2$ and $b=1/2$ (the original boxed answers).

> [!correction] The original formula and the work disagree
> $x^4-1$ does not factor as $(x+2)(x-2)$; that factorization belongs to $x^2-4$. With the numerator literally written as $x^4-1$, no finite choice of $a,b$ makes the function continuous at 2. If the intended numerator was $x^2-4$ and the middle branch was $ax^2-bx+3$, the original $a=b=1/2$ is correct. If the intended middle branch was $ax^2+bx+3$ instead, continuity gives $a=1/3$, $b=-1/6$. The missing textbook prompt is needed to decide which version was intended.

### 52. Using the intermediate value theorem

Given $f$ continuous on $[1,5]$, with the only solutions of $f(x)=6$ at $x=1,4$, and $f(2)=8$, the student concludes $f(3)>6$.

Reason: $f(3)=6$ is ruled out. If $f(3)<6$, continuity and $f(2)=8$ would force another solution of $f(x)=6$ between 2 and 3, contradicting the stated list.

### 53. A root of $x^4+x-3$

$f(1)=-1$ and $f(2)=15$. Since the polynomial is continuous and zero lies between these values, the intermediate value theorem gives a root in $(1,2)$.

> [!correction] What guarantees the root
> The handwritten explanation cites $f(1)\ne f(2)$. Unequal values alone do not guarantee a zero; the opposite signs and continuity do.

### 69. A number one greater than its cube

$x^3+1=x$ is equivalent to $F(x)=x^3-x+1=0$. The student records $F(-2)=-9$ and $F(1)=1$, then invokes the intermediate value theorem.

> [!correction] Substitution at $-2$
> $F(-2)=-8-(-2)+1=-5$, rather than $-9$. Its sign is still negative, so the existence argument with $F(1)=1$ remains valid.

## Additional true/false work

### 1. Quotient counterexample

Original answer: False. The proposed functions are

$$
g(x)=\begin{cases}\dfrac{x^2+4x+4}{x+2},&x\ne-2,\\1,&x=-2,\end{cases}
\qquad f(x)=1.
$$

The student claims $\lim_{x\to-2}f(x)/g(x)=-1/2$ and marks it “Exists!”

> [!correction] This proposed counterexample fails
> For $x\ne-2$, $g(x)=x+2$, so $f(x)/g(x)=1/(x+2)$. Its two-sided limit at $-2$ does not exist. The original statement is absent, so no replacement true/false answer is asserted.

### 2. Recovering a limit by subtraction

Original conclusion: True. The work rewrites

$$
f(x)-(f(x)+g(x))=-g(x).
$$

If the limits of $f$ and $f+g$ exist, the limit of $-g$ exists, and therefore the limit of $g$ exists as well. A crossed-out graph attempt is not used in the final argument.

### 3. Product counterexample

Original answer: False. The sketches show separate functions with opposite jumps near $a$, while their product approaches $-b^2$.

![[../assets/diagrams/ab_home_1-hw-4-product-counterexample.svg|Opposite jumps and product limit schematic]]

Qualitative redraw of the opposite jumps and product sketch. The one-sided values approach $\pm b$ in opposite orders, so the product approaches $-b^2$ from both sides. The isolated product value is retained schematically; its exact height and the values of $f(a)$ and $g(a)$ are not supplied.

### 4. Continuity is required for the intermediate value theorem

Original answer: False. “Function needs to be continuous for this to be true, according to IVT.” The student draws a sample where an intermediate height is attained and a discontinuous sample where it is skipped.

![[../assets/diagrams/ab_home_1-hw-4-ivt-schematics.svg|Reconstructed intermediate-height examples]]

Qualitative redraws of the student’s “sample true” and “sample false”: an intermediate height is attained on the left and skipped on the right. Both source sketches include a discontinuity; the left drawing is an example of attaining a height, not an application of the continuity hypothesis of IVT. Unreadable axis-height labels are not assigned numerical values.
