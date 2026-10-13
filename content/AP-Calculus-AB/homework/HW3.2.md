# Homework 3.2 — Rolle's theorem and the mean value theorem

Reviewed handwritten work, pages 1–3. The full textbook prompts are absent. Statements below preserve the mathematical assumptions visible in the solutions; corrections identify where the original reasoning needed a qualification. Related: [[HW3.1|Extrema]], [[HW3.3A|Derivative tests]].

## 6. $f(x)=x^3-2x^2-4x+2$ on $[-2,2]$

**Student work:** A polynomial is continuous on $[-2,2]$ and differentiable on $(-2,2)$. The sheet records the endpoint comparison, differentiates to $f'(x)=3x^2-4x-4$, and applies Rolle's theorem:

$$0=3x^2-4x-4,\qquad\boxed{x=\frac{2\pm4}{3}}.$$

> [!correction]
> Both endpoint values are $f(-2)=f(2)=-6$. Of the two solutions $2$ and $-2/3$, only $\boxed{c=-2/3}$ lies in the open interval required by Rolle's theorem; $2$ is an endpoint.

## 12. $f(x)=x^3-3x+2$ on $[-2,2]$

**Student work:** The polynomial satisfies the continuity and differentiability hypotheses. The secant slope is

$$m=\frac{f(2)-f(-2)}4=1.$$

By the mean value theorem, solve $1=3c^2-3$:

$$\boxed{c=\pm\frac2{\sqrt3}}.$$

Both values lie in $(-2,2)$.

## 16. $f(x)=x^3-2x$ on $[-2,2]$

**Student work:** The polynomial satisfies the hypotheses; the secant slope is $m=(f(2)-f(-2))/4=2$. Since $f'(x)=3x^2-2$,

$$2=3c^2-2\quad\Longrightarrow\quad\boxed{c=\pm\frac2{\sqrt3}\approx\pm1.1547}.$$

**Original sketch and comment:** “Secant lines are parallel with tangent.”

![[../assets/diagrams/ab-home-3-hw3-2-16-secant-tangents.svg|Exact cubic, endpoint secant, and parallel tangents at c = ±2/√3]]

Exact cubic, endpoint secant, and parallel tangents at c = ±2/√3.

## 19. Existence and uniqueness of a root

**Student work:** $f(0)=1$ and $f(-\pi/3)<0$. Continuity and the intermediate value theorem give at least one root between these arguments.

For uniqueness, suppose $a\ne b$ are roots. The mean value theorem gives some $c$ between them with

$$f'(c)=\frac{f(b)-f(a)}{b-a}=0.$$

The page gives $f'(x)=-\sin x+2$, so $f'(c)=0$ would require $\sin c=2$, impossible because $-1\le\sin c\le1$. Therefore there is at most one root; combined with existence, exactly one.

The original formula for $f$ is not written, so its endpoint signs cannot be independently verified from this sheet.

## 21. At most one root on $[-2,2]$

**Student work:** Suppose distinct roots $a,b$ lie in the assigned interval. A polynomial is continuous and differentiable, so the mean value theorem gives $f'(c)=0$ between them. The page gives

$$f'(x)=3x^2-15.$$

But $f'(c)=0$ requires $c=\pm\sqrt5$, both outside $[-2,2]$. This contradiction shows there is at most one root **in that interval**. The original polynomial's constant term is absent, so existence is not established here.

## 25. Lower bound for $f(4)$

**Student work:** With $f'(x)\ge2$ on $(1,4)$ and $f(1)=10$, the mean value theorem yields

$$2\le\frac{f(4)-10}{3},\quad 6\le f(4)-10,\quad\boxed{f(4)\ge16}.$$

**Original conclusion:** $16$ is the smallest possible $f(4)$.

> [!note]
> This application also needs continuity on the closed interval $[1,4]$, including its endpoints, and differentiability in the open interval. A derivative bound on the open interval alone does not establish endpoint continuity. Under those hypotheses, equality is achieved by $f(x)=10+2(x-1)$.

## 26. Bounds for $f(8)-f(2)$

**Student work:** With $3\le f'(x)\le5$ on $(2,8)$,

$$f'(c)=\frac{f(8)-f(2)}6,\qquad\boxed{18\le f(8)-f(2)\le30}.$$

This uses the usual mean value theorem hypotheses on $[2,8]$.

## 27. Incompatible endpoint values and derivative bound

**Student work:** The sheet gives $f'(x)\le2$ on $(0,2)$, $f(0)=-1$, $f(2)=4$. Applying the mean value theorem,

$$2\ge\frac{f(2)+1}{2},\qquad 4\ge f(2)+1,\qquad 3\ge f(2),$$

contradicting $f(2)=4$. **Original conclusion:** No such function exists.

> [!note]
> The conclusion is valid for functions continuous on $[0,2]$ and differentiable on $(0,2)$. Those closed-interval continuity assumptions are needed; endpoint jumps would invalidate the theorem's use.

## 34. Average acceleration

**Student work:** The speed changes from $30$ to $50$ during $1/6$ hour, so

$$\frac{50-30}{1/6}=120.$$

The original conclusion is that there exists a time when acceleration is $120$.

> [!note]
> With speed in miles per hour and time in hours, the acceleration unit is $\text{mi}/\text{h}^2$. The conclusion follows when velocity is continuous over the time interval and differentiable inside it. The source's phrase “the acceleration of a car always exists” is not a general physical guarantee of those hypotheses.

## 36. At most one fixed point

**Student work:** Suppose $a\ne b$ are fixed points, so $f(a)=a$ and $f(b)=b$. By the mean value theorem,

$$f'(c)=\frac{b-a}{b-a}=1.$$

This contradicts the given condition $f'(x)\ne1$, proving at most one fixed point on an interval where the theorem's hypotheses hold.

## Original pages

[[../assets/HW3.2.pdf|Original handwritten pages (PDF)]]
