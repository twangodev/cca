# Maximum and minimum worksheet — page 1

[[Precalculus-Honors/assets/ws-maximum-minimum-1.jpg|Original page]]

**Directions:** Find the maximum or minimum of the following functions (questions 1–4). Question 5 asks for a point minimizing a sum of squared distances.

## 1. $f(x)=3x^2-12x+5$

**Student work:**

$$-\frac b{2a}=\frac{12}{2(3)}=2,\qquad3(2)^2-12(2)+5=-7.$$

Boxed answer: **minimum $-7$**, attained at $x=2$.

## 2. $f(x)=x^4-4x^2+2$

**Student work:** Let $u=x^2$. Then $f=u^2-4u+2$, and its vertex is at $u=-b/(2a)=4/2=2$. The student writes $x^2=2$, $x=\sqrt2$, and boxes **minimum $-2$**.

> [!note] Correction and clarification
> The handwritten substitution line reads $(\sqrt2)^4+4(\sqrt2)+2=-2$, which does not match the function. The correct calculation is $(\sqrt2)^4-4(\sqrt2)^2+2=4-8+2=-2$. Both $x=\sqrt2$ and $x=-\sqrt2$ attain that minimum.

## 3. $f(x)=\sqrt{x^4-4x^2+2}$

**Student answer:** “Min is 0.”

This minimum is correct on the real domain, where the radicand is nonnegative. No further student calculation is present.

## 4. $f(x)=\sqrt{9-x^2}$

**Student answers:** Minimum 0; maximum 3.

![[assets/precalc_4-maximum-semicircle.svg|Maximum semicircle]]

Upper semicircle regenerated from $y=\sqrt{9-x^2}$; extrema occur at the marked points.

The real domain is $[-3,3]$: the minimum occurs at $x=\pm3$ and the maximum at $x=0$.

## 5. Minimize a sum of squared distances

**Question:** Find $P=(x,0)$ on the $x$-axis minimizing the sum of the squared distances from $P$ to $(0,0)$ and to $(3,2)$.

![[assets/precalc_4-minimum-distances.svg|Minimum distances]]

Distance diagram regenerated from the stated points, showing the minimizing point $P=(3/2,0)$ established by the written calculation.

**Student work:** Let the sum be $S$ (the handwritten capital $S$ resembles a 5).

$$s_1^2+s_2^2=S,$$

$$x^2+\left(\sqrt{(x-3)^2+(0-2)^2}\right)^2=S,$$

$$x^2+(x-3)^2+4=S,\qquad x^2+x^2-6x+9+4=S,$$

$$2x^2-6x+13=S,\qquad-\frac b{2a}=\frac32.$$

The boxed coordinate calculation is $x=3/2$.

> [!note] Answer clarification
> The requested point is **$P=(3/2,0)$**. The expression $S$ is the quantity being minimized, rather than the fixed number 5.
