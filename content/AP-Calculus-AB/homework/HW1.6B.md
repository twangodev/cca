# Homework 1.6B: Squeeze theorem and one-sided limits

Original completed source: [HW1.6B.pdf](../assets/HW1.6B.pdf).

All three handwritten pages are represented. Several graph-reading prompts are missing from the submitted answer sheet; their answers and drawings are retained without inventing questions.

## 38. Squeeze theorem near 1

**Given in the work:** $2x\le g(x)\le x^4-x^2+2$.

**Original reasoning:**

$$
\lim_{x\to1}2x=2,\qquad\lim_{x\to1}(x^4-x^2+2)=2.
$$

“Because the two limits above are equal, by squeeze theorem, we can conclude that”

$$
\boxed{\lim_{x\to1}g(x)=2}.
$$

## 40. Squeezing an oscillating expression

**Written target:**

$$
\lim_{x\to0^+}\sqrt x\left[1+\sin^2\left(\frac{2\pi}{x}\right)\right]=0.
$$

**Original work:**

$$
-1\le\sin\left(\frac{2\pi}{x}\right)\le1,
\qquad0\le\sin^2\left(\frac{2\pi}{x}\right)\le1,
$$

$$
\sqrt x\le\sqrt x\left[1+\sin^2\left(\frac{2\pi}{x}\right)\right]\le2\sqrt x.
$$

Both bounding limits as $x\to0^+$ are zero, so the squeeze theorem establishes the written target.

## 42. Absolute-value denominator

**Original work:**

$$
\lim_{x\to-6}\frac{2x+12}{|x+6|}.
$$

For $x<-6$, the expression is $2(x+6)/[-(x+6)]=-2$. For $x>-6$, it is $2(x+6)/(x+6)=2$.

**Original conclusion:** “Limit DNE because one-sided limits are not equal.” Repeated crossed-out attempts below the final solution contain no additional final answer.

## 44. Absolute-value numerator

**Original work:** Near $x=-2$, $|x|=-x$, so on either side,

$$
\frac{2-|x|}{2+x}=\frac{2+x}{2+x}=1\quad(x\ne-2).
$$

Thus

$$
\boxed{\lim_{x\to-2}\frac{2-|x|}{2+x}=1}.
$$

## 46. Right-hand reciprocal limit

**Original work:**

$$
\lim_{x\to0^+}\left(\frac1x-\frac1{|x|}\right)
=\lim_{x\to0^+}\left(\frac1x-\frac1x\right)=\boxed0.
$$

## 50. Piecewise function

**(a) Original work:**

$$
\lim_{x\to1^-}f(x)=\lim_{x\to1^-}(x^2+1)=2,
\qquad\lim_{x\to1^+}f(x)=\lim_{x\to1^+}(x-2)^2=1.
$$

**(b) Original answer:** “No.” The exact yes/no prompt is missing; the unequal one-sided limits show the two-sided limit at 1 does not exist.

**(c) Regenerated graph:**

![[../assets/diagrams/ab_home_8-hw16b-question50-graph.svg|Piecewise parabolic branches]]

Regenerated from the two expressions written in part (a). The left branch has the source’s open endpoint at $(1,2)$; the source does not clearly mark whether the right endpoint is included.

## 52. Graph-reading answers

**(a) Original answers:** i. $1$; ii. $1$; iii. $3$; iv. $-2$; v. $-1$; vi. DNE.

**(b) Reconstructed original sketch:**

![[../assets/diagrams/ab_home_8-hw16b-question52-graph.svg|Piecewise sketch with open and filled points]]

Faithful qualitative reconstruction of the student’s rising line, falling middle branch, separate filled point, and rising right branch. Curve shapes and unlabeled point coordinates are schematic; the missing prompt does not establish a formula.

The six requested expressions and graph-construction instructions are absent, so these numerical answers cannot be checked against their prompts.

## 54. Trigonometric graph exercise

**(a) Reconstructed original sketch:**

![[../assets/diagrams/ab_home_8-hw16b-question54-graph.svg|Reconstructed trigonometric sketch]]

Reconstruction of the visible sketch, without supplying its missing formula. The leftmost open endpoint has no readable coordinate. The source draws filled points on $y=0$ at $\pm\pi/2$, although part (c) excludes those inputs; that inconsistency is preserved rather than silently repaired.

**(b) Original answers:** i. $0$; ii. $0$; iii. $-1$; iv. DNE.

**(c) Original excluded points:**

$$
\frac\pi2+2\pi k,\qquad\frac{3\pi}2+2\pi k.
$$

The sheet combines these as “$\mathbb R$, except $\pi/2+\pi k$.” Here $k$ is an integer. The formula and exact part (c) question are missing.

## 56. A left-hand physical limit

**Original explanation:** “The left hand limit is necessary here as if it weren't, you'd have [unclear symbol before] $\sqrt{1-1}$, or 0. This wouldn't make sense as an equation. Also, no object in physics is possible (at least so far) to travel at the speed of light, or $c$.”

> [!warning] Review of the explanation
> The written radical fragment is unclear and does not establish the domain argument. If this refers to the mass expression in [[HW1.5B#48. Relativistic mass expression|homework 1.5B, question 48]], the denominator is $\sqrt{1-v^2/c^2}$: at $v=c$ it is zero, and for $v>c$ it is not real. The left-hand limit approaches from the allowed domain. The claim about “no object” is too broad; it is massive objects that cannot reach $c$, while light in vacuum travels at $c$. See [NASA on the speed of light](https://cosmicopia.gsfc.nasa.gov/qa_gp_sl.html) and [NASA on photons in vacuum](https://www.nasa.gov/solar-system/three-ways-to-travel-at-nearly-the-speed-of-light/).

## 60. Given quotient limit

**Given in the work:** $\lim_{x\to0}f(x)/x^2=5$.

**(a) Original work:**

$$
\lim_{x\to0}f(x)
=\left(\lim_{x\to0}x^2\right)\left(\lim_{x\to0}\frac{f(x)}{x^2}\right)
=0\cdot5=\boxed0.
$$

**(b) Original work:**

$$
\lim_{x\to0}\frac{f(x)}x
=\left(\lim_{x\to0}x\right)\left(\lim_{x\to0}\frac{f(x)}{x^2}\right)
=0\cdot5=\boxed0.
$$

## 61. Squeeze argument

**Original explanation:** “Because there are an infinite number of rational & irrational numbers, we use squeeze theorem.” The submitted bounds are

$$
0\le f(x)\le x^2,
$$

with 0 labeled “min value” and $x^2$ labeled “max possible value.” Both bounding limits are zero as $x\to0$, hence

$$
\boxed{\lim_{x\to0}f(x)=0}.
$$

> [!note] Reason for the theorem
> It is the shared limit of the two bounds that proves the result, rather than the number of rational or irrational inputs. The function's definition is absent; the displayed bounds are the actual written justification.

## 64. Rationalizing numerator and denominator

**Original work:**

$$
\lim_{x\to2}\frac{\sqrt{6-x}-2}{\sqrt{3-x}-1}
=\lim_{x\to2}\frac{[(6-x)-4](\sqrt{3-x}+1)}{[(3-x)-1](\sqrt{6-x}+2)}
$$

$$
=\lim_{x\to2}\frac{\sqrt{3-x}+1}{\sqrt{6-x}+2}
=\frac24=\boxed{\frac12}.
$$

Related: [[HW1.6A|Limit laws]] and [[HW1.7A|Epsilon-delta proofs]].
