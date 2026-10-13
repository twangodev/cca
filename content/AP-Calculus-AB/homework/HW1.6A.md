# Homework 1.6A: Limit laws and algebra

Original completed source: [HW1.6A.pdf](../assets/HW1.6A.pdf).

The three-page submission contains computations and answers. For question 2, the reference graphs of $f$ and $g$ are absent; the written numerical substitutions are retained as the student's work.

## 2. Combining limits from graphs

| Part | Written expression and work | Original answer |
| --- | --- | --- |
| a | $\lim_{x\to2}[f(x)+g(x)]=(-1)+2$ | $1$ |
| b | $\lim_{x\to0}[f(x)-g(x)]$; the sheet indicates the $g$ limit does not exist | DNE |
| c | $\lim_{x\to-1}f(x)g(x)=(1)(2)$ | $2$ |
| d | $\lim_{x\to3}f(x)/g(x)$; denominator limit marked “cannot be 0” | DNE |
| e | $\lim_{x\to2}x^2f(x)=(4)(2)$ | $8$ |
| f | $f(-1)+\lim_{x\to-1}g(x)=3+2$ | $5$ |

> [!warning] Limits cannot be checked from the missing graphs
> Part (a) substitutes $\lim_{x\to2}f(x)=-1$, while (e) substitutes 2 at the same point; these conflict. Also, a zero denominator limit alone does not establish that a quotient limit fails to exist: the numerator and one-sided behavior matter. These are preserved as original answers rather than treated as verified results.

## 4. Product law

**Original work:**

$$
\lim_{x\to-1}(x^4-3x)(x^2+5x+3)
=\left[\lim_{x\to-1}(x^4-3x)\right]\left[\lim_{x\to-1}(x^2+5x+3)\right]
=(4)(-1)=\boxed{-4}.
$$

## 6. Radical and power law

**Original work:**

$$
\lim_{u\to-2}\sqrt{u^4+3u+6}
=\left[\lim_{u\to-2}(u^4+3u+6)\right]^{1/2}
=\sqrt{16}=\boxed4.
$$

## 8. Quotient and power laws

**Original work:**

$$
\lim_{t\to2}\left(\frac{t^2-2}{t^3-3t+5}\right)^2
=\left(\frac{2}{7}\right)^2=\boxed{\frac4{49}}.
$$

The sheet applies the power and quotient laws before direct substitution; crossed-out fractions are superseded by the final answer.

## 10. Cancellation and domains

**(a) Original work:**

$$
\frac{x^2+x-6}{x-2}
=\frac{(x+3)(x-2)}{x-2}=x+3\quad (x\ne2).
$$

“Not the same (domains are not the same).”

**(b) Original explanation:** “Both functions approach the same value and will have the same graph (except for discontinuity for $\frac{x^2+x-6}{x-2}$).”

The original rational function has a hole at $(2,5)$; cancellation does not restore its missing domain point.

## 12. Removable rational discontinuity

**Original work:**

$$
\lim_{x\to-3}\frac{x^2+3x}{x^2-x-12}
=\lim_{x\to-3}\frac{x(x+3)}{(x-4)(x+3)}
=\lim_{x\to-3}\frac{x}{x-4}
=\boxed{\frac37}.
$$

## 14. Nonexistent two-sided limit

**Original work:**

$$
\lim_{x\to4}\frac{x^2+3x}{x^2-x-12}
=\lim_{x\to4}\frac{x}{x-4}.
$$

The right-hand limit is $+\infty$; the left-hand limit is $-\infty$. The boxed two-sided answer is **DNE**.

## 16. Factoring at negative one

**Original work:**

$$
\lim_{x\to-1}\frac{2x^2+3x+1}{x^2-2x-3}
=\lim_{x\to-1}\frac{(2x+1)(x+1)}{(x-3)(x+1)}
=\lim_{x\to-1}\frac{2x+1}{x-3}
=\boxed{\frac14}.
$$

## 18. Cubic difference quotient

**Original work:**

$$
\lim_{h\to0}\frac{(2+h)^3-8}{h}
=\lim_{h\to0}\frac{h^3+6h^2+12h}{h}
=\lim_{h\to0}(h^2+6h+12)=\boxed{12}.
$$

## 20. Fourth- and third-power difference

**Original work:**

$$
\lim_{t\to1}\frac{t^4-1}{t^3-1}
=\lim_{t\to1}\frac{(t^2+1)(t+1)(t-1)}{(t-1)(t^2+t+1)}
=\lim_{t\to1}\frac{(t^2+1)(t+1)}{t^2+t+1}
=\boxed{\frac43}.
$$

## 22. Rationalization

**Original work:**

$$
\lim_{u\to2}\frac{\sqrt{4u+1}-3}{u-2}
=\lim_{u\to2}\frac{4u-8}{(u-2)(\sqrt{4u+1}+3)}
=\lim_{u\to2}\frac4{\sqrt{4u+1}+3}
=\boxed{\frac23}.
$$

## 24. Reciprocal difference quotient

**Original work:**

$$
\lim_{h\to0}\frac{(3+h)^{-1}-3^{-1}}h
=\lim_{h\to0}\frac{-h}{3(3+h)h}
=\lim_{h\to0}\frac{-1}{3(3+h)}
=\boxed{-\frac19}.
$$

## 26. Difference of reciprocals

**Original work:**

$$
\lim_{t\to0}\left(\frac1t-\frac1{t^2+t}\right)
=\lim_{t\to0}\frac{t+1-1}{t(t+1)}
=\lim_{t\to0}\frac1{t+1}=\boxed1.
$$

## 28. Repeated root in the numerator

**Original work:**

$$
\lim_{x\to2}\frac{x^2-4x+4}{x^4-3x^2-4}
=\lim_{x\to2}\frac{(x-2)^2}{(x-2)(x+2)(x^2+1)}
=\lim_{x\to2}\frac{x-2}{(x+2)(x^2+1)}
=\boxed0.
$$

## 30. Radical at negative four

**Original work:**

$$
\lim_{x\to-4}\frac{\sqrt{x^2+9}-5}{x+4}
=\lim_{x\to-4}\frac{x^2-16}{(x+4)(\sqrt{x^2+9}+5)}
=\lim_{x\to-4}\frac{x-4}{\sqrt{x^2+9}+5}
=-\frac8{10}=\boxed{-\frac45}.
$$

## 32. Reciprocal-square difference quotient

**Original work:**

$$
\lim_{h\to0}\frac{\frac1{(x+h)^2}-\frac1{x^2}}h
=\lim_{h\to0}\frac{x^2-(x+h)^2}{x^2(x+h)^2h}
=\lim_{h\to0}\frac{-2xh-h^2}{x^2(x+h)^2h}
$$

$$
=\lim_{h\to0}\frac{-2x-h}{x^2(x+h)^2}
=\boxed{-\frac2{x^3}},\qquad x\ne0.
$$

Related: [[HW1.5C|Algebraic limit practice]] and [[HW1.6B|Squeeze theorem and one-sided limits]].
