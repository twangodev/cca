# HW 2.3B — Product and quotient rules

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 26. $B(u)=(u^3+1)(2u^2-4u-1)$

**Original product-rule answer:**

$$B'(u)=(u^3+1)(4u-4)+(2u^2-4u-1)(3u^2).$$

## 28. $J(v)=(v^3-2v)(v^{-4}+v^{-2})$

$$J'(v)=(v^3-2v)(-4v^{-5}-2v^{-3})+(v^{-4}+v^{-2})(3v^2-2),\quad v\ne0.$$

## 30. $h(t)=\frac{6t+1}{6t-1}$

$$h'(t)=\frac{(6t-1)6-(6t+1)6}{(6t-1)^2}=-\frac{12}{(6t-1)^2}.$$

## 32. $y=\frac1{t^3+2t^2-1}$

$$y'=\frac{(t^3+2t^2-1)0-(3t^2+4t)}{(t^3+2t^2-1)^2}=\frac{-3t^2-4t}{(t^3+2t^2-1)^2}.$$

## 34. $y=\frac{(u+2)^2}{1-u}$

The source expands the numerator before applying the quotient rule:

$$y'=\frac{(1-u)(2u+4)-(u^2+4u+4)(-1)}{(1-u)^2}=\frac{(1-u)(2u+4)+(u^2+4u+4)}{(1-u)^2}.$$

## 36. $y=\frac{\sqrt x}{2+x}$

$$y'=\frac{(2+x)(\tfrac12x^{-1/2})-\sqrt x}{(x+2)^2},\quad x>0.$$

## 38. $y=\frac{cx}{1+cx}$

Treating $c$ as a constant,

$$y'=\frac{(1+cx)c-cx\cdot c}{(1+cx)^2}=\frac{c+c^2x-c^2x}{(1+cx)^2}=\frac c{(1+cx)^2}.$$

## 40. $A(v)=v^{2/3}(2v^2+1-v^{-2})$

$$A'(v)=v^{2/3}(4v+2v^{-3})+(2v^2+1-v^{-2})\left(\frac23v^{-1/3}\right),\quad v\ne0.$$

## 42. $F(t)=\frac{At}{Bt^2+Ct^3}$

Treating $A,B,C$ as constants, the source gives

$$F'(t)=\frac{(Bt^2+Ct^3)A-At(2Bt+3Ct^2)}{(Bt^2+Ct^3)^2}.$$

## 44. $f(x)=\frac{ax+b}{cx+d}$

Treating $a,b,c,d$ as constants,

$$f'(x)=\frac{(cx+d)a-(ax+b)c}{(cx+d)^2}=\frac{ad-bc}{(cx+d)^2}.$$

All quotient formulas retain the original restrictions that denominators must be nonzero.

## 52. Tangent to $y=2x^3-x^2+2$ at $x=1$

$$y'=6x^2-2x,\qquad y'(1)=4,\qquad y(1)=3.$$

Original tangent: $y-3=4(x-1)$.

## 58. Tangent and normal to $y=\frac{\sqrt x}{x+1}$ at $x=4$

$$y'=\frac{(x+1)(\tfrac12x^{-1/2})-\sqrt x}{(x+1)^2},\qquad y'(4)=\frac{5(1/4)-2}{25}=-\frac3{100}.$$

Original lines:

- Tangent: $y-0.4=-\frac3{100}(x-4)$.
- Normal: $y-0.4=\frac{100}3(x-4)$.

## 64. Position, velocity, and acceleration

**a. Original formulas:**

$$s(t)=t^4-2t^3+t^2-t,$$

$$v(t)=4t^3-6t^2+2t-1,\qquad a(t)=12t^2-12t+2.$$

**b.** $a(1)=12-12+2=2\text{ m/s}^2$.

**c.** An initial sketch is crossed out. The revised original sketch overlays $s$, $v$, and $a$. The following plot uses the written formulas rather than the approximate sketch; the original sketch remains in the PDF.

![[../assets/diagrams/ab-home-3-hw2-3b-motion-sketches-64.svg|Graphs regenerated from the written formulas; vertical units are m, m/s, and m/s² respectively]]

Graphs regenerated from the written formulas; vertical units are m, m/s, and m/s² respectively.

## 66. Species–area model

$$S(A)=0.882A^{0.842},\qquad S'(A)=(0.882)(0.842)A^{-0.158}=0.742644A^{-0.158}.$$

The source obtains

$$S'(100)=0.742644(100)^{-0.158}\approx0.358741$$

and explains this as the rate of change of tree species with area at $A$ square meters. Its handwritten unit is written in the reverse order, “sq/species.”

> [!tip] Unit correction
> If $S$ counts species and $A$ is in square meters, the derivative's units are **species per square meter**. At $A=100$, the model predicts about $0.359$ additional species per additional square meter.

## 70. Combining functions at $x=4$

The substitutions in the source use $f(4)=2$, $g(4)=5$, $f'(4)=6$, and $g'(4)=-3$. The original data table is absent.

**a.** $h=3f+8g$:

$$h'(4)=3f'(4)+8g'(4)=18-24=-6.$$

**b.** $h=fg$:

$$h'(4)=f(4)g'(4)+f'(4)g(4)=2(-3)+6(5)=24.$$

**c.** $h=f/g$:

$$h'(4)=\frac{g(4)f'(4)-f(4)g'(4)}{g(4)^2}=\frac{5(6)-2(-3)}{25}=\frac{36}{25}.$$

**d.** $h=g/(f+g)$:

$$h'(4)=\frac{(2+5)(-3)-5(6-3)}{(2+5)^2}=-\frac{36}{49}.$$

## Original pages

[[../assets/HW2.3B.pdf|Original handwritten pages (PDF)]]
