# Homework 1.5B: Numerical and infinite limits

Original completed source: [HW1.5B.pdf](../assets/HW1.5B.pdf).

This page contains submitted calculations. Where the original textbook question is absent, only the actual written function, table, or answer is transcribed.

## 22. Numerical limit of a difference quotient

The written function is

$$
f(h)=\frac{(2+h)^5-32}{h}.
$$

| $h$ | Original table value |
| --- | --- |
| $-0.5$ | $48.8125$ |
| $-0.1$ | $72.3901$ |
| $-0.01$ | $79.20399$ |
| $-0.001$ | $79.92004$ |
| $-0.0001$ | $79.992$ |
| $0.0001$ | $80.008$ |
| $0.001$ | $80.08004$ |
| $0.01$ | $80.80401$ |
| $0.1$ | $88.4101$ |
| $0.5$ | $131.3125$ |

**Original comment:** “Most likely approaches 80 when $x=0$.”

**Original conclusion:**

$$
\lim_{h\to0}\frac{(2+h)^5-32}{h}=\boxed{80}.
$$

The limit concerns approaching zero; the quotient is undefined at zero itself.

## 30. Left-hand rational limit

**Original work:**

$$
\lim_{x\to5^-}\frac{x+1}{x-5}
=\frac{6}{0^-}=-\infty.
$$

## 32. Left-hand radical limit

**Original work:**

$$
\lim_{x\to3^-}\frac{\sqrt x}{(x-3)^5}
=\frac{\sqrt3}{0^-}=-\infty.
$$

## 34. Two-sided infinite limit

**Original work:** Both sides of

$$
\lim_{x\to0}\frac{x-1}{x^2(x+2)}
$$

give $-1/0^+=-\infty$, so the written answer is $\boxed{-\infty}$.

## 36. Cotangent near pi

**Original work:**

$$
\lim_{x\to\pi^-}\cot x
=\lim_{x\to\pi^-}\frac1{\tan x}
=\frac1{0^-}=\boxed{-\infty}.
$$

## 38. Canceled rational expression

**Original work:**

$$
\lim_{x\to2^-}\frac{x^2-2x}{x^2-4x+4}
=\lim_{x\to2^-}\frac{x(x-2)}{(x-2)^2}
=\lim_{x\to2^-}\frac{x}{x-2}
=\boxed{-\infty}.
$$

## 44. Numerical table

**(a) Original table:** The formula for $h(x)$ is not included.

| $x$ | $h(x)$ |
| --- | --- |
| $1$ | $0.5574$ |
| $0.5$ | $0.3704$ |
| $0.1$ | $0.3346$ |
| $0.05$ | $0.33386$ |
| $0.01$ | $0.3333$ |
| $0.005$ | $0.3333$ |

**(b) Original answer:** $1/3$.

The table supports that numerical estimate but the exact limit cannot be independently established without the missing formula.

## 48. Relativistic mass expression

**Original work:**

$$
\lim_{v\to c^-}\frac{m_0}{\sqrt{1-v^2/c^2}}
=\frac{m_0}{\sqrt{0^+}}=\boxed{\infty}.
$$

This conclusion assumes positive $m_0$ and positive $c$, as in the physical model.

Related: [[HW1.4|Difference quotients]] and [[HW1.6B|One-sided limits and squeeze theorem]].
