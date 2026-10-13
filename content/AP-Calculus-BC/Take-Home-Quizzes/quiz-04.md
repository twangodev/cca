# Interesting Derivative and Areas

This take-home quiz you will take a look at an interesting property in math that involves derivatives and areas.

Consider the function $f(x) = \frac{1}{x}$. (For the duration of this quiz, just consider the function in the first quadrant only.)

1. Find the equation of the tangent line to $f(x)$ at the point $x = a$. (where $x > 0$).
2. Call the point of tangency $A$, the point where the tangent line intersects the y-axis $B$, and the point where the tangent line intersects the x-axis $C$.
    1. What are the coordinates of point $B$ and point $C$?
    2. Find the ratio of the length $\overline{AC}$ to $\overline{BC}$.
    3. How does the point $x = a$ relate to what you found in 2.b?
3. What is the area of the right triangle with vertices $B$, $C$, and the origin? How does the point of tangency relate to what you found?
4. What is the area of the rectangle with its bottom-left vertex at the origin and a top-right vertex at $A$? What is the ratio of the area of the rectangle to the area of the triangle? As before, how does the point of tangency relate to what you found?
5. A more interesting question is whether the properties that we saw in the previous question holds when the power changes. Consider the function $f(x) = \frac{1}{x^2}$. Repeat #1-4 (call them 5a, 5b, etc.) for this function. What does the point of tangency do in 5b? What about the ratios of areas in 5d?
6. Now generalize this by using $f(x) = \frac{1}{x^n}$ and repeating #1-4 (call it 6a, 6b, etc.) What does the point of tangency do in 6b? What about the ratios of areas in 6d?

## Solutions
Reviewed handwritten work follows. [[../assets/take-home-quiz-4.pdf|Original PDF]] (two written pages and one blank page).

## Handwritten solutions

Throughout, $a>0$ and the generalized exponent $n>0$. Let $A$ be the point of tangency, $B$ the $y$-intercept, $C$ the $x$-intercept, and $O=(0,0)$.

### 1–2. Tangent to $1/x$

$$f'(x)=-1/x^2,\qquad y-\frac1a=-\frac1{a^2}(x-a).$$

Setting $x=0$ gives $B=(0,2/a)$; setting $y=0$ gives $C=(2a,0)$.

![[assets/calculus-bc-reciprocal-geometry.svg|Reciprocal tangent, intercept triangle, rectangle, and distance triangle]]

Generated from $y=1/x$ and its tangent equation. The left panel uses normalized coordinates $X=x/a$, $Y=ay$, making the same geometry apply to every $a>0$. Green shows triangle $BOC$ and blue shows the rectangle; the small length triangle on the right has hypotenuse $AC$. Original labels and distances are retained in the equations below.

The two distance calculations in the source are

$$AC=\sqrt{a^2+\frac1{a^2}}=\frac{\sqrt{a^4+1}}a,$$

$$BC=\sqrt{4a^2+\frac4{a^2}}=\frac{2\sqrt{a^4+1}}a.$$

Hence $AC:BC=1:2$. The source notes that $A=(a,1/a)$ is the midpoint of $BC$, independent of $a$.

### 3–4. Triangle and rectangle

$$[BOC]=\frac12(2a)(2/a)=2,$$

while the rectangle from $O$ to $A$ has area $a(1/a)=1$. The rectangle-to-triangle ratio is **$1:2$**, independent of the point of tangency.

The rectangle and both original reciprocal distance triangles are consolidated in the vector figure above.

### 5a–b. Tangent to $1/x^2$

$$f'(x)=-2/x^3,\qquad y-\frac1{a^2}=-\frac2{a^3}(x-a).$$

At $x=0$, $y=3/a^2$, and at $y=0$, $x=3a/2$:

$$B=(0,3/a^2),\qquad C=(3a/2,0).$$

The distance calculations are

$$AC=\sqrt{\frac1{a^4}+\frac{a^2}4},\qquad BC=3\sqrt{\frac1{a^4}+\frac{a^2}4}.$$

Thus $AC:BC=1:3$, and $BA$ is twice $AC$.

![[assets/calculus-bc-inverse-square-geometry.svg|Inverse-square tangent, intercept triangle, rectangle, and length triangle]]

Generated from $y=1/x^2$ and its tangent, using $X=x/a$ and $Y=a^2y$. The original small and large distance triangles are represented by the labeled length triangle and the intercept triangle in this combined figure.

### 5c–d. Areas for the inverse square

$$[BOC]=\frac12\left(\frac{3a}2\right)\left(\frac3{a^2}\right)=\frac9{4a},$$

$$[\text{rectangle}]=a\cdot\frac1{a^2}=\frac1a.$$

These areas depend on $a$, but their ratio is constant: **$4:9$**. With tangency coordinate $x$, the area functions are $9/(4x)$ and $1/x$.

### 6a–b. Tangent to $1/x^n$

$$f'(x)=-\frac n{x^{n+1}},\qquad y-\frac1{a^n}=-\frac n{a^{n+1}}(x-a).$$

At $x=0$, $y=(n+1)/a^n$. At $y=0$,

$$\frac{n+1}{a^n}=\frac{nx}{a^{n+1}},\qquad x=\frac{a(n+1)}n=a+\frac an.$$

Therefore

$$B=\left(0,\frac{n+1}{a^n}\right),\qquad C=\left(\frac{a(n+1)}n,0\right).$$

The source computes

$$AC=\sqrt{\frac1{a^{2n}}+\frac{a^2}{n^2}},\qquad BC=(n+1)\sqrt{\frac1{a^{2n}}+\frac{a^2}{n^2}}.$$

Thus **$AC:BC=1:(n+1)$**. The source says “$BC$ is $n+1$ times larger than $AC$,” meaning $BC=(n+1)AC$.

![[assets/calculus-bc-inverse-power-triangles.svg|Symbolic inverse-power small and whole intercept triangles]]

Symbolic schematics preserve the original general-case labels; their displayed shapes are not a choice of $a$ or $n$. The small triangle has legs $a/n$ and $1/a^n$, and the whole triangle has legs $a(n+1)/n$ and $(n+1)/a^n$. Thus every whole-triangle length is $(n+1)$ times the corresponding small-triangle length.

### 6c–d. General areas

$$[BOC]=\frac12\frac{a(n+1)}n\frac{n+1}{a^n}=\frac{(n+1)^2}{2na^{n-1}},$$

$$[\text{rectangle}]=a\cdot\frac1{a^n}=a^{1-n}.$$

The rectangle-to-triangle ratio is **$2n:(n+1)^2$**, independent of $a$. With tangency coordinate $x$, write the area functions as $(n+1)^2/(2nx^{n-1})$ and $x^{1-n}$ (the original descriptions use $A(x)$ but leave $a$ on the right).

Related: [[quiz-09|Volume ratios]].
