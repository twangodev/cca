# Homework 2.6B — Higher implicit derivatives and tangent lines

Reviewed handwritten work, pages 1–3. These pages contain solutions without the full textbook questions. Related: [[HW2.6A|Implicit differentiation]].

## 36. $x^2+xy+y^2=3$

**Student work:**

$$2x+xy'+y+2yy'=0,\qquad y'=\frac{-2x-y}{x+2y}.$$

Applying the quotient rule again,

$$
y''=\frac{(x+2y)(-2-y')-(-2x-y)(1+2y')}{(x+2y)^2}.
$$

Substitute $y'=(-2x-y)/(x+2y)$ and combine over a common denominator:

$$
y''=\frac{-3y(x+2y)+(2x+y)(x+2y)-(2x+y)(4x+2y)}{(x+2y)^3}
=\boxed{\frac{-6x^2-6xy-6y^2}{(x+2y)^3}}.
$$

Crossed-out algebra in the source is superseded by this final line.

## 38. $x^3-y^3=7$

**Student work:**

$$3x^2-3y^2y'=0,\qquad y'=\frac{x^2}{y^2}.$$

$$
y''=\frac{2xy^2-2x^2yy'}{y^4}
=\frac{2xy^2-2x^4/y}{y^4}
=\boxed{\frac{2xy^3-2x^4}{y^5}}.
$$

## 40. $x^2+xy+y^3=1$, at $x=1$

**Student work:** $1+y+y^3=1$ gives $y=0$. Differentiate successively and evaluate at $(1,0)$:

$$2x+xy'+y+3y^2y'=0\quad\Longrightarrow\quad y'=-2.$$

$$2+xy''+2y'+3y^2y''+6y(y')^2=0\quad\Longrightarrow\quad y''=2.$$

$$
xy'''+3y''+3y^2y'''+18yy'y''+6(y')^3=0.
$$

At $(1,0)$, $y'''+6-48=0$, so

$$\boxed{y'''=42}.$$

The source contains several crossed-out attempts before these retained calculations.

## 58. Normal line to $x^2-xy+y^2=3$

**Original student work:** The page copies the derivative $(-2x-y)/(x+2y)$ from problem 36, evaluates it at $(-1,1)$ to obtain $1$, and writes the normal line

$$y-1=-(x+1),\qquad y=-x.$$

Substitute into the actual curve:

$$x^2-x(-x)+(-x)^2=3\quad\Longrightarrow\quad 3x^2=3.$$

The known intersection is $(-1,1)$; the other is $\boxed{(1,-1)}$.

> [!correction]
> Problem 58 has a minus sign in $-xy$, unlike problem 36. Its derivative is
> $$y'=\frac{y-2x}{2y-x}.$$
> It still equals $1$ at $(-1,1)$, so the normal line and other intersection written in the source are correct despite the copied derivative.

**Reconstructed curve:**

![[../assets/diagrams/ab_home_1-hw2-6b-normal-line.svg|Curve and normal line]]

Exact plot of $x^2-xy+y^2=3$ and its normal $y=-x$, with both intersections marked.

## 60. Tangents to $x^2+4y^2=36$ through $(12,3)$

**Student work:** $2x+8yy'=0$ gives $y'=-x/(4y)$. Let $(a,b)$ be a tangency point. A tangent through $(12,3)$ obeys

$$b-3=-\frac{a}{4b}(a-12).$$

Rearranging and using $a^2+4b^2=36$ gives

$$12(a+b)=36,\qquad b=3-a.$$

Then

$$a^2+4(3-a)^2=36\quad\Longrightarrow\quad a(5a-24)=0.$$

The source finds $a=0,24/5$, calculates $b^2=9$ and $81/25$, and writes $b=3,9/5$. Its final lines are

$$\boxed{y=3},\qquad\boxed{y-3=\frac23(x-12)}.$$

> [!correction]
> For $a=24/5$, the equation $b=3-a$ requires $b=-9/5$, not $9/5$. The slope is therefore $-(24/5)/(4(-9/5))=2/3$. The final two tangent equations in the source are correct; its intermediate sign for the second tangency point is not.

## Original pages

[[../assets/HW2.6B.pdf|Original handwritten pages (PDF)]]
