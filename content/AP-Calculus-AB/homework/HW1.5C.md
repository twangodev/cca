# Homework 1.5C: Algebraic limit practice

Original completed source: [HW1.5C.pdf](../assets/HW1.5C.pdf).

Both handwritten pages are represented below. The calculations supply the expressions even though full textbook instructions are absent. Original answers are retained; corrected intermediate notation is identified where needed.

## 1. Even-power denominator

**Original work:**

$$
\lim_{x\to9}\frac{\sqrt x}{(x-9)^4}=\infty.
$$

The sheet separately checks the left and right limits: in each case the numerator approaches 3 and the denominator approaches $0^+$.

## 2. Rationalizing a square root

**Original work:**

$$
\lim_{x\to16}\frac{4-\sqrt x}{x-16}
=\lim_{x\to16}\frac{(4-\sqrt x)(4+\sqrt x)}{(x-16)(4+\sqrt x)}
=\lim_{x\to16}\frac{-1}{4+\sqrt x}
=\boxed{-\frac18}.
$$

## 3. Rationalizing another radical

**Original work:**

$$
\lim_{x\to0}\frac{1-\sqrt{1-x^2}}x
=\lim_{x\to0}\frac{x^2}{x(1+\sqrt{1-x^2})}
=\lim_{x\to0}\frac{x}{1+\sqrt{1-x^2}}
=\boxed0.
$$

## 4. Absolute value near 4

The source notes $|x|=x$ for $x\ge0$ and $|x|=-x$ for $x<0$.

**Original work:**

$$
\lim_{v\to4^+}\frac{4-v}{|4-v|}
=\lim_{v\to4^+}\frac{4-v}{-(4-v)}
=\boxed{-1}.
$$

## 5. Factoring a removable discontinuity

**Original work:**

$$
\lim_{x\to-3}\frac{x^2-9}{x^2+2x-3}
=\lim_{x\to-3}\frac{(x-3)(x+3)}{(x+3)(x-1)}
=\lim_{x\to-3}\frac{x-3}{x-1}
=\frac{-6}{-4}=\boxed{\frac32}.
$$

## 6. Direct substitution

**Original work:**

$$
\lim_{x\to-3}\frac{x^2+2x-8}{x^4-16}
=\frac{9-6-8}{81-16}
=-\frac5{65}=\boxed{-\frac1{13}}.
$$

## 7. Combining two fractions

**Original work:**

$$
\lim_{x\to1}\left(\frac1{x-1}+\frac1{x^2-3x+2}\right)
=\lim_{x\to1}\frac{x^2-3x+2+x-1}{(x-1)(x^2-3x+2)}
$$

$$
=\lim_{x\to1}\frac{(x-1)^2}{(x-1)(x-1)(x-2)}
=\lim_{x\to1}\frac1{x-2}=\boxed{-1}.
$$

## 8. Factoring a fourth power

**Original work, with one intermediate exponent corrected:**

$$
\lim_{x\to1}\frac{x^4-1}{x^3+5x^2-6x}
=\lim_{x\to1}\frac{(x^2+1)(x+1)(x-1)}{x(x+6)(x-1)}
=\lim_{x\to1}\frac{(x^2+1)(x+1)}{x(x+6)}
=\boxed{\frac47}.
$$

> [!note] Intermediate notation correction
> The source's first factored denominator is written as $x(x^3+5x-6)$; factoring out $x$ should give $x(x^2+5x-6)$. Its following factorization and final answer are correct.

## 9. Expanding a cube

**Original work:**

$$
\lim_{h\to0}\frac{(h-1)^3+1}{h}
=\lim_{h\to0}\frac{h^3-3h^2+3h}{h}
=\lim_{h\to0}(h^2-3h+3)=\boxed3.
$$

## 10. Graph construction

![[../assets/diagrams/ab_home_2-hw15c-problem10.svg|Reconstructed piecewise sketch with an asymptote at two]]

Schematic reconstruction preserving the holes at $(0,1)$ and $(0,-2)$, the filled value $(0,-1)$, and the branches on either side of $x=2$. Curve shapes are visual guides, not inferred formulas.

The source has a graph but no written conditions for question 10. Its visible features are reconstructed without inventing a formula or prompt; the original sketch remains in the linked PDF.

Related: [[HW1.6A|Limit laws and algebra]] and [[HW1.6B|One-sided limits]].
