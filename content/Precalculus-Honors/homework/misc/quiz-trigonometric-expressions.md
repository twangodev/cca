# Quiz — simplifying trigonometric expressions

[[Precalculus-Honors/assets/quiz-trigonometric-expressions.jpg|Original page]]

**Directions:** Simplify questions 1–4 and prove the identity in question 5. The worked chains preserve the student's uncrossed solutions. Cancellations apply only on the original expressions' domains.

## 1. Difference of fourth powers

**Question:** $\displaystyle\frac{\sin^4x-\cos^4x}{\sin^2x-\cos^2x}$.

**Student work:**

$$
\frac{(\sin^2x-\cos^2x)(\sin^2x+\cos^2x)}{\sin^2x-\cos^2x}=1.
$$

> [!note] Domain clarification
> The result equals 1 where $\sin^2x\ne\cos^2x$; cancellation does not define the original expression at its zero denominators.

## 2. Reciprocal identity

**Question:** $(1-\cos\theta)(1+\sec\theta)\cos\theta$.

**Student work:**

$$
(1-\cos\theta)\left(1+\frac1{\cos\theta}\right)\cos\theta
=(1-\cos\theta)(1+\cos\theta)
=1-\cos^2\theta=\sin^2\theta.
$$

Original domain: $\cos\theta\ne0$.

## 3. Quotient identity

**Question:** $\displaystyle1-\frac{\sin^2\alpha}{\tan^2\alpha}$.

**Student work:**

$$
1-\frac{\sin^2\alpha}{\sin^2\alpha/\cos^2\alpha}=1-\cos^2\alpha=\sin^2\alpha.
$$

Original domain: $\sin\alpha\ne0$ and $\cos\alpha\ne0$.

## 4. Negative cotangent

**Question:** $\displaystyle\frac{\sin\beta\cos\beta}{\cos^2\beta-1}$.

**Student work:**

$$
\cos^2\beta-1=-\sin^2\beta,
$$

$$
\frac{\sin\beta\cos\beta}{-\sin^2\beta}=\frac{\cos\beta}{-\sin\beta}=-\cot\beta.
$$

Original domain: $\sin\beta\ne0$.

## 5. Prove an identity

**Question:**

$$
1-\frac{\sin^2\theta}{1+\cot\theta}-\frac{\cos^2\theta}{1+\tan\theta}=\sin\theta\cos\theta.
$$

**Student work:**

$$
1+\cot\theta=\frac{\sin\theta+\cos\theta}{\sin\theta},\qquad
1+\tan\theta=\frac{\cos\theta+\sin\theta}{\cos\theta}.
$$

$$
\begin{aligned}
1-\frac{\sin^3\theta}{\sin\theta+\cos\theta}-\frac{\cos^3\theta}{\sin\theta+\cos\theta}
&=1-\frac{\sin^3\theta+\cos^3\theta}{\sin\theta+\cos\theta}\\
&=1-\frac{(\sin\theta+\cos\theta)(\sin^2\theta-\sin\theta\cos\theta+\cos^2\theta)}{\sin\theta+\cos\theta}\\
&=1-\sin^2\theta+\sin\theta\cos\theta-\cos^2\theta\\
&=1-(\sin^2\theta+\cos^2\theta)+\sin\theta\cos\theta\\
&=\sin\theta\cos\theta.
\end{aligned}
$$

The source includes crossed-out attempts and a final check mark.

> [!note] Domain clarification
> The identity applies where $\sin\theta\ne0$, $\cos\theta\ne0$, and $\sin\theta+\cos\theta\ne0$, so every original quotient is defined.
