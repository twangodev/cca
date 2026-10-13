# De Moivre's theorem exam — page 1

[[Precalculus-Honors/assets/exam-demoires-theorem-1.jpg|Original page]]

James Ding · April 7, 2022. Student work for questions 1–6. The separate exam question sheet is not present; question 4 contains only a computation.

Continue with [[exam-demoires-theorem-2|questions 7–8]].

## 1. Polar form of $\sqrt2-\sqrt2i$

**Student work:**

$$
r=\sqrt{(\sqrt2)^2+(-\sqrt2)^2}=\sqrt4=2.
$$

$$
\cos\theta=\frac{\sqrt2}{2},\qquad\sin\theta=-\frac{\sqrt2}{2}.
$$

Quadrant IV gives $\theta=7\pi/4$, so the boxed answer is

$$
2\left(\cos\frac{7\pi}{4}+i\sin\frac{7\pi}{4}\right).
$$

## 2. Product

$$
z=3\left(\cos\frac{2\pi}{9}+i\sin\frac{2\pi}{9}\right),\qquad w=5\left(\cos\frac\pi9+i\sin\frac\pi9\right).
$$

**Student work:**

$$
zw=15\left(\cos\left(\frac{2\pi}{9}+\frac\pi9\right)+i\sin\left(\frac{2\pi}{9}+\frac\pi9\right)\right)
=15\left(\cos\frac\pi3+i\sin\frac\pi3\right)
=15\left(\frac12+\frac{i\sqrt3}{2}\right)\approx7.5+12.9904i.
$$

## 3. $(-1+i\sqrt3)^{12}$

**Student work:** $r=\sqrt{(-1)^2+(\sqrt3)^2}=2$. Since $\cos\theta=-1/2$ and $\sin\theta=\sqrt3/2$, the angle lies in quadrant II and $\theta=2\pi/3$.

$$
\left[2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right)\right]^{12}
=2^{12}\left(\cos\left(12\cdot\frac{2\pi}{3}\right)+i\sin\left(12\cdot\frac{2\pi}{3}\right)\right)
=4096(\cos8\pi+i\sin8\pi)=4096(1+0i)=4096.
$$

## 4. Computation with $2^{1/4}$

**Student work:**

$$
2^{1/4}\approx1.18921,
$$

$$
1.18921\left(\cos\frac{7\pi}{4}+i\sin\frac{7\pi}{4}\right)
\approx0.840896-0.840896i.
$$

> [!note] Missing prompt
> The page does not state the original question or whether additional roots were requested. One handwritten intermediate line omits $i$ before the sine value; the final complex answer includes it.

## 5. $z^3=-2+2i$

**Student work:**

$$
r=\sqrt{(-2)^2+2^2}=2\sqrt2,\qquad
\cos\theta=-\frac2{2\sqrt2}=-\frac{\sqrt2}{2},\quad
\sin\theta=\frac2{2\sqrt2}=\frac{\sqrt2}{2}.
$$

Quadrant II: $\theta=3\pi/4$.

$$
z^3=2\sqrt2\left(\cos\frac{3\pi}{4}+i\sin\frac{3\pi}{4}\right).
$$

Writing $z=v(\cos\theta+i\sin\theta)$ gives

$$
v^3=2\sqrt2,\quad v=\sqrt2,\quad 3\theta=\frac{3\pi}{4}+2\pi k,\quad
\theta=\frac\pi4+\frac{2\pi k}{3}.
$$

$$
z=\sqrt2\left[\cos\left(\frac\pi4+\frac{2\pi k}{3}\right)+i\sin\left(\frac\pi4+\frac{2\pi k}{3}\right)\right].
$$

| $k$ | Student's root |
| --- | --- |
| 0 | $1+i$ |
| 1 | $-1.366+0.366i$ |
| 2 | $0.366-1.366i$ |

Student remark: “matches mult. choice.” The multiple-choice options are absent.

> [!note] Notation correction
> In one intermediate line the original writes $v^3(\cos3\theta+\sin3\theta)$. The sine term must be $i\sin3\theta$; the root formula and answers already use complex numbers correctly.

## 6. Quotient

Using the $z,w$ from question 2:

$$
\frac zw=\frac35\left(\cos\left(\frac{2\pi}{9}-\frac\pi9\right)+i\sin\left(\frac{2\pi}{9}-\frac\pi9\right)\right)
=\frac35\left(\cos\frac\pi9+i\sin\frac\pi9\right)\approx0.563816+0.205212i.
$$
