# Inverse trigonometry worksheet 1 — page 2

[[Precalculus-Honors/assets/ws-inverse-1-2.jpg|Original page]]

Continues [[ws-inverse-1-1|questions 1–6]]. The student's reference triangles and substitution steps are rendered as sine/cosine/tangent ratios below. Crossed-out trials are omitted.

## 7. Double-angle expressions

**a.** $\sin(2\arccos(-3/5))$.

Let $x=\arccos(-3/5)$. Its quadrant-II triangle gives $\cos x=-3/5$ and $\sin x=4/5$.

$$
\sin2x=2\sin x\cos x=2\left(\frac45\right)\left(-\frac35\right)=-\frac{24}{25}.
$$

**b.** $\cos(2\arcsin(15/17))$.

The triangle has hypotenuse 17 and legs 8, 15, so

$$
\cos2x=\cos^2x-\sin^2x=\left(\frac8{17}\right)^2-\left(\frac{15}{17}\right)^2=-\frac{161}{289}.
$$

**c.** $\tan(2\arctan(3/4))$.

$$
\tan2x=\frac{2\tan x}{1-\tan^2x}
=\frac{2(3/4)}{1-(3/4)^2}=\frac{6/4}{7/16}=\frac{24}{7}.
$$

## 8. More double angles

**a.** $\sin(2\arctan(5/12))$.

The triangle has sides 5, 12, 13:

$$
\sin2x=2\sin x\cos x=2\left(\frac5{13}\right)\left(\frac{12}{13}\right)=\frac{120}{169}.
$$

**b.** $\cos(2\arccos(9/41))$.

The triangle has sides 9, 40, 41:

$$
\cos2x=\cos^2x-\sin^2x=\left(\frac9{41}\right)^2-\left(\frac{40}{41}\right)^2=-\frac{1519}{1681}.
$$

**c.** $\tan(2\arcsin(-8/17))$.

The quadrant-IV triangle gives $\tan x=-8/15$:

$$
\tan2x=\frac{2(-8/15)}{1-(-8/15)^2}=-\frac{240}{161}.
$$

## 9. Half angles

**a.** $\sin(\tfrac12\arcsin(-7/25))$.

The diagram uses vertical side $-7$, horizontal side 24, hypotenuse 25. Hence $\cos x=24/25$. The half angle is negative, so

$$
\sin\frac x2=-\sqrt{\frac{1-\cos x}{2}}
=-\sqrt{\frac{1-24/25}{2}}=-\frac{\sqrt2}{10}.
$$

> [!note] Ratio correction
> One original line writes $x=\arcsin(-3/25)$, inconsistent with the question and the 7–24–25 triangle. The work and final answer use $-7/25$.

**b.** $\cos(\tfrac12\arctan(8/15))$.

The triangle gives $\cos x=15/17$; the half angle is in quadrant I.

$$
\cos\frac x2=\sqrt{\frac{1+15/17}{2}}=\frac{4\sqrt{17}}{17}.
$$

**c.** $\tan(\tfrac12\arccos(3/5))$.

The triangle gives $\sin x=4/5$:

$$
\tan\frac x2=\frac{\sin x}{1+\cos x}=\frac{4/5}{1+3/5}=\frac12.
$$

## 10. More half angles

**a.** $\sin(\tfrac12\arccos(-3/5))$.

The original shows the general $\pm$ half-angle formula, then selects the positive root:

$$
\sin\frac x2=\sqrt{\frac{1-(-3/5)}2}=\frac{2\sqrt5}{5}.
$$

**b.** $\cos(\tfrac12\arcsin(12/13))$.

The triangle gives $\cos x=5/13$:

$$
\cos\frac x2=\sqrt{\frac{1+5/13}{2}}=\frac{3\sqrt{13}}{13}.
$$

**c.** $\tan(\tfrac12\arctan(40/9))$.

The triangle has sides 9, 40, 41:

$$
\tan\frac x2=\frac{\sin x}{1+\cos x}=\frac{40/41}{1+9/41}=\frac45.
$$

> [!note] Principal-angle clarification
> Some original intermediate lines identify a quadrant-II or quadrant-IV angle with an inverse function whose principal range differs. The ratios and signed half-angle results above preserve the final work while avoiding those invalid angle equalities. The displayed half-angle signs are fixed by the original inverse function's range.
