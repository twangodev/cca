# Derivatives from a Different Perspective

Typically, the derivative of a function is defined as:

$$\lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

This definition assumes the method of picking some horizontal distance, $h$, and using the new x-coordinate (which is $x + h$) to find the new y-coordinate (which is $f(x + h)$), creating a secant line, and then computing the slope. When $h \to 0$, then we can find the value/equation of the slope of the tangent line (i.e., the derivative)

1. Copy the image below (the equation of the graph does not matter, as long as it is "curvy"), and then label $x$, $x + h$, $f(x)$, $f(x + h)$, $h$, and the secant line.

    Now we are going to consider a different perspective, which is instead of using a fixed horizontal distance of $h$, we will use a fixed **vertical** distance of $h$. The horizontal distance between points will be now called $k$. Then we will still have $h \to 0$, which we will then use a limit, along with a new equation for the derivative, to find derivatives.

2. Make another copy of the diagram above and now label $x$, $x + k$, $f(x)$, $h$, $f(x) + h$, and the secant line.
3. Using algebra show that $k = f^{-1}(f(x) + h) - x$.
4. Now that we know $k$, use a limit to define a new equation for the derivative of a function in terms of $h$, $x$, and $f(x)$.
5. Use your new definition of the derivative to find the derivative of the following:
    1. $f(x) = \sqrt{x}$
    2. $f(x) = \frac{1}{x}$
6. Now consider the function $f(x) = x^2$. Using your new definition of the derivative get to a place of evaluating the derivative up to the point where you get a $\sqrt{x^2}$.
    1. What is $\sqrt{x^2}$ precisely equal to? 
    2. What, then becomes a difficulty when considering the derivative of $x^2$ if we consider when $x$ is a negative value? What is a way to resolve this issue?

## Solution
Reviewed handwritten work follows. [[../assets/take-home-quiz-2.pdf|Original PDF]] (two written pages and two blank pages).

## Handwritten work

### 1–2. Horizontal and vertical steps

![[assets/calculus-bc-horizontal-secant.svg|Horizontal-step secant with rise from f(x) to f(x+h)]]

![[assets/calculus-bc-vertical-secant.svg|Vertical-step secant with rise h and horizontal displacement k]]

These vector diagrams preserve the student's labels and secant construction. The curve is illustrative: the prompt explicitly says its equation does not matter. The points and secant lie on the same drawn curve, rather than representing measured coordinates or a newly assigned function.

> [!correction]
> The original prompt for question 2 labels the second horizontal coordinate $x+h$. It should be $x+k$: $h$ is now a vertical distance and $k$ is horizontal.

### 3–4. Inverse-function definition

Given $f(x+k)=f(x)+h$, applying the chosen inverse branch gives

$$f^{-1}(f(x)+h)=x+k,$$

and therefore $k=f^{-1}(f(x)+h)-x$. The handwritten check ends with “$k=k$ ✓.”

The derivative is then

$$
\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{f(x+k)-f(x)}{x+k-x}\\
&=\lim_{h\to0}\frac{h}{f^{-1}(f(x)+h)-x}.
\end{aligned}
$$

This requires an inverse branch continuous near the point, so the horizontal displacement approaches zero with $h$.

### 5a. $f(x)=\sqrt x$

The inverse is $f^{-1}(y)=y^2$ for $y\geq0$.

$$
\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{h}{(\sqrt x+h)^2-x}\\
&=\lim_{h\to0}\frac{h}{2h\sqrt x+h^2}\\
&=\lim_{h\to0}\frac1{2\sqrt x+h}=\frac1{2\sqrt x}.
\end{aligned}
$$

> [!correction]
> The original boxes the derivative for $x\in[0,\infty)$. Its finite derivative formula holds for **$x>0$**. At zero there is no finite ordinary derivative; the right-hand slopes grow without bound.

### 5b. $f(x)=1/x$

Here $f^{-1}(y)=1/y$ on either nonzero branch. Since

$$
\frac1{1/x+h}=\frac{x}{1+hx},\qquad
\frac{x}{1+hx}-x=\frac{-hx^2}{1+hx},
$$

we get

$$
\begin{aligned}
f'(x)&=\lim_{h\to0}\frac{h}{1/(1/x+h)-x}\\
&=\lim_{h\to0}-\frac{1+hx}{x^2}=-\frac1{x^2},\qquad x\ne0.
\end{aligned}
$$

### 6. $f(x)=x^2$ and inverse branches

The original solves $y=x^2$ as $x=\pm\sqrt y$, then substitutes

$$\lim_{h\to0}\frac h{\pm\sqrt{x^2+h}-x}.$$

**(a)** $\sqrt{x^2}=|x|$. The source notes that squaring guarantees a nonnegative value.

**(b)** The source chooses the positive branch for nonnegative original $x$ and the negative branch for negative original $x$. Rationalization gives

$$
\begin{aligned}
x>0:\quad
\lim_{h\to0}\frac h{\sqrt{x^2+h}-x}
&=\lim_{h\to0}(\sqrt{x^2+h}+x)=|x|+x=2x,\\
x<0:\quad
\lim_{h\to0}\frac h{-\sqrt{x^2+h}-x}
&=\lim_{h\to0}-(\sqrt{x^2+h}-x)=-(|x|-x)=2x.
\end{aligned}
$$

Personal explanation: “I would say the difficulty when considering a negative value of x is realizing $f^{-1}(x)=-\sqrt x$. From there, it's just a matter of evaluating the limit.”

> [!correction]
> $\pm\sqrt y$ is not one inverse **function**; it denotes two branches after restricting the domain of squaring. Choose the branch using the sign of the original input $x$, not the sign of the inverse's argument $y$ (which is nonnegative). At $x=0$ the positive-branch vertical-step limit is one-sided in $h\geq0$ and gives zero; the ordinary horizontal-step definition also gives $f'(0)=0$. See [OpenStax on inverse functions](https://openstax.org/books/calculus-volume-1/pages/1-4-inverse-functions).

Related: [[quiz-03|Higher-order finite differences]] and [[../Review/cheatsheet|Inverse-function derivative]].
