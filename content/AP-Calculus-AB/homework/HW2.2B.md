# HW 2.2B — Derivatives, graphs, and differentiability

Handwritten homework, reviewed against every source page. Numbering follows the original; textbook prompts not written on these pages are not reconstructed.

## 14. Fuel economy

**a. Original answer:** $F'(v)$ represents the rate of change of fuel economy at a speed of $v$ miles per hour.

**b. Original derivative sketch:**

![[../assets/diagrams/ab_home_4-hw22b-14.svg|Qualitative derivative of fuel economy versus speed]]

Qualitative vector reconstruction of the original $F'(v)$ sketch, preserving its axis labels and zero crossing near $55$ mph. The height and shape do not establish an exact derivative formula.

**c. Original answer:** ideally drive about $55\text{ mph}$. The source graph for $F$ is not included; the derivative sketch crosses zero near this speed.

## 20. Sine and its derivative (graph question)

![[../assets/diagrams/ab_home_4-hw22b-20.svg|Sine and cosine derivative plots]]

Exact analytic plots of $\sin x$ and its derivative $\cos x$, corresponding to the two original sketches.

**Original observation:** $\frac{d}{dx}\sin x$ looks similar to $\cos x$.

## 20. Derivative of $mx+b$ (the source repeats this number)

$$
\lim_{h\to0}\frac{m(x+h)+b-(mx+b)}h=\lim_{h\to0}\frac{mh}h=m.
$$

Original domain: $\mathbb R$.

## 24. Derivative of $g(x)=1/\sqrt x$

The computation starts with

$$
\lim_{h\to0}\frac{1/\sqrt{x+h}-1/\sqrt x}{h}
$$

and multiplies by the conjugate sum of the reciprocal roots. The source then writes

$$
\frac{1/(x+h)-1/x}{h(1/\sqrt{x+h}+1/\sqrt x)},
$$

but loses the negative sign when combining the numerator. It eventually boxes $2x^{-3/2}$ and lists the domains of $g$ and $g'$ as $(0,\infty)$.

> [!tip] Correction
> Since $x-(x+h)=-h$, the numerator is negative. Also $\sqrt x/(2x^2)=\tfrac12x^{-3/2}$, not $2x^{-3/2}$. The corrected derivative is
> 

$$
g'(x)=-\frac1{2x\sqrt x}=-\frac12x^{-3/2},\quad x>0.
$$

> The original domain statements are correct. Compare [[HW2.1A|the other first-principles calculation]].

## 36. Table of $W'$ estimates

| Temperature | $15.5$ | $17.7$ | $20.0$ | $22.4$ | $24.4$ |
| --- | --- | --- | --- | --- | --- |
| $W'$ | $-2.818$ | $-3.86$ | $-4.53$ | $-6.72$ | $-9.75$ |

**Original units:** grams per degree Celsius. The underlying data and the method of approximation are not included.

## 40. Locations of nondifferentiability

**Original answers:** $x=-1$, removable discontinuity; $x=2$, cusp. The original graph is absent.

## 42. Locations of nondifferentiability

**Original answers:** $x=-2$, cusp; $x=1$, discontinuity; $x=3$, cusp. The original graph is absent.

## 50. Matching position and derivatives

**Original answers:**

- **d** is position, because position is constantly increasing.
- **c** is velocity, because it becomes constant toward the end.
- **b** is acceleration, because it is zero when velocity is constant.
- **a** is jerk, the derivative of acceleration.

The referenced four graphs are not included, so the letter assignments cannot be independently checked.

## 62. Piecewise function near $x=4$

**a. Original one-sided computations:** the left piece used in the work is $5-x$; the right is $1/(5-x)$, with $f(4)=1$.

$$
\begin{aligned}
f'_-(4)&=\lim_{h\to0^-}\frac{5-(4+h)-1}h=\lim_{h\to0^-}\frac{-h}h=-1,\\
f'_+(4)&=\lim_{h\to0^+}\frac{1/(5-(4+h))-1}h
=\lim_{h\to0^+}\frac1{1-h}=1.
\end{aligned}
$$

**b. Original sketch:**

![[../assets/diagrams/ab_home_4-hw22b-62.svg|Linear and reciprocal pieces with asymptote at 5]]

Analytic redraw of the pieces visible in the calculations: $5-x$ to the left of $4$, and $1/(5-x)$ to the right, with $f(4)=1$. The original open endpoint at $0$ and asymptote at $5$ are preserved; the missing prompt is still needed to establish the full domain.

**c. Original listed points:** $x=0,5$.

**d. Original listed points:** $x=0,4,5$.

The subquestion wording is absent. The one-sided calculations show continuity but nondifferentiability at $4$; the sketch has a vertical asymptote at $5$.

## 64. Temperature sketches

**a. Original sketch:** temperature rises from about $68$ toward $90$ by around $t=60$.

**b. Original answer:** “It would probably change at a constant rate, until target temp is met.”

**c. Original proposed rate graph:** nearly horizontal at first, falling toward zero near $60$.

![[../assets/diagrams/ab_home_4-hw22b-64.svg|Qualitative temperature and rate sketches]]

Qualitative vector reconstructions of the two independently drawn student sketches. The temperature labels $68$, $90$ and time label $60$ come from the source; the rate panel is unscaled. These are neither measurements nor a jointly consistent inferred heating model.

> [!note] Qualitative model
> The upper temperature sketch has a changing slope, so an exactly constant rate would not match it. The absent prompt prevents identifying a specific heating model or claiming these as measured values.
