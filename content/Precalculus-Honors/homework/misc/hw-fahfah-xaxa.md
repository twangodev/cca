# Difference quotient and tangent line homework

[[Precalculus-Honors/assets/hw-fahfah-xaxa.jpg|Original page]]

Original title: “FAH-FAH & XA-XA,” questions 4, 9, 12, 16, 20, 24. The textbook prompts are absent; the functions and evaluation points below are recoverable from the substituted expressions. Student work uses

$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h.
$$

## 4. $f(x)=5-2x$, $a=-3$

**Student work:**

$$
\lim_{h\to0}\frac{[5-2(-3+h)]-[5-2(-3)]}{h}
=\lim_{h\to0}\frac{-2h}{h}=-2.
$$

> [!note] Intermediate sign correction
> One original expansion writes $5+6-2h+11$ in the numerator. Subtracting $f(-3)=11$ requires $5+6-2h-11$. The final answer is correct.

## 9. $f(x)=5/(x+2)$, $a=3$

**Student work:**

$$
\lim_{h\to0}\frac{5/(5+h)-1}{h}
=\lim_{h\to0}\frac{5-(5+h)}{h(5+h)}
=\lim_{h\to0}\frac{-h}{h(h+5)}
=\lim_{h\to0}\frac{-1}{h+5}=-\frac15.
$$

## 12. $f(x)=4x^2-3$, $a=-1$

**Student work:**

$$
\lim_{h\to0}\frac{[4(-1+h)^2-3]-[4(-1)^2-3]}h
=\lim_{h\to0}\frac{4(h^2-2h+1)-3-1}h
=\lim_{h\to0}\frac{4h^2-8h}h
=\lim_{h\to0}(4h-8)=-8.
$$

Boxed tangent line: $y-1=-8(x+1)$.

![[assets/precalc_1-parabola-tangent.svg|parabola tangent]]

Regenerated from the written function and tangent equation, with the point of tangency $(-1,1)$ marked.

## 16. $f(x)=1/x^2$, $a=-1$

**Student work:**

$$
\lim_{h\to0}\frac{1/(-1+h)^2-1}{h}
=\lim_{h\to0}\frac{1-(-1+h)^2}{h(-1+h)^2}
=\lim_{h\to0}\frac{-h^2+2h}{h(h-1)^2}
=\lim_{h\to0}\frac{-h+2}{(h-1)^2}=2.
$$

Boxed tangent line: $y-1=2(x+1)$.

> [!note] Intermediate notation correction
> The source briefly adds an extra square to $(h^2-2h+1)$ and drops the square on $(h-1)$ in later lines. The displayed chain above corrects those slips; the source's final derivative and tangent line are correct.

![[assets/precalc_1-reciprocal-square-tangent.svg|reciprocal square tangent]]

Regenerated from the written function and tangent equation, with the point of tangency $(-1,1)$ marked.

## 20. $f(x)=2-3x+x^2$, $a=-1$

**Student work:**

$$
\lim_{h\to0}\frac{[2-3(-1+h)+(-1+h)^2]-6}{h}
=\lim_{h\to0}\frac{[2+3-3h+h^2-2h+1]-6}{h}
=\lim_{h\to0}\frac{h^2-5h}{h}
=\lim_{h\to0}(h-5)=-5.
$$

## 24. $f(x)=x/(2-x)$, $a=-3$

**Student work:**

$$
\lim_{h\to0}\frac{(-3+h)/(5-h)+3/5}{h}
=\lim_{h\to0}\frac{-2h}{5h(h-5)}
=\lim_{h\to0}\frac{-2}{5(h-5)}=\frac2{25}.
$$

Several abandoned computations are crossed out and cannot be read reliably; the final uncrossed work is preserved above.
