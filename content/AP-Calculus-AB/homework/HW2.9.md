# Homework 2.9 — Linear approximations and differentials

Reviewed handwritten work, pages 1–2. Full textbook prompts are absent; the available functions, substitutions, work and answers are retained. Related: [[HW2.7|Rates of change]].

## 3. Linearize $f(x)=\sqrt{x}$ at $a=4$

**Student work:** $f'(x)=1/(2\sqrt{x})$, $f'(4)=1/4$, $f(4)=2$:

$$\boxed{L(x)=2+\frac14(x-4)}.$$

## 8. Linearize $f(x)=(1+x)^{-3}$ at $a=0$

**Student work:** $f'(x)=-3(1+x)^{-4}$, $f'(0)=-3$, $f(0)=1$, so $\boxed{L(x)=1-3x}$.

The sheet writes $|(1+x)^3-(1-3x)|<0.1$ and gives $\boxed{-0.1162<x<0.144}$.

> [!correction]
> The exponent in the error comparison must remain **negative**: $|(1+x)^{-3}-(1-3x)|<0.1$. The stated bounds are approximate bounds for this intended comparison near $0$.

## 12. Differentials

**(a) Student work:** For $y=(1+2u)/(1+3u)$,

$$y'=\frac{2(1+3u)-3(1+2u)}{(1+3u)^2}=-\frac1{(1+3u)^2},\qquad \boxed{dy=-\frac{du}{(1+3u)^2}}.$$

**(b)** For $y=\theta^2\sin2\theta$,

$$y'=2\theta^2\cos2\theta+2\theta\sin2\theta,\qquad \boxed{dy=2\theta(\theta\cos2\theta+\sin2\theta)\,d\theta}.$$

## 13. More differentials

**(a) Student work:** For $y=\tan\sqrt t$,

$$\boxed{dy=\frac{\sec^2\sqrt t}{2\sqrt t}\,dt}.$$

**(b)** For $y=(1-v^2)/(1+v^2)$,

$$y'=\frac{(1+v^2)(-2v)-(1-v^2)(2v)}{(1+v^2)^2}=-\frac{4v}{(1+v^2)^2},\qquad \boxed{dy=-\frac{4v}{(1+v^2)^2}\,dv}.$$

## 16. $y=\cos\pi x$

**(a) Student work:** $\boxed{dy=-\pi\sin\pi x\,dx}$.

**(b)** The written substitution is $dy=-\pi\sin(\pi/3)(-0.02)$; the boxed decimal reads approximately $0.5441$.

> [!correction]
> This substitution equals $0.01\pi\sqrt3\approx\boxed{0.05441}$, a factor of ten smaller than the written decimal.

## 18. $y=(x+1)/(x-1)$

**(a) Student work:**

$$y'=\frac{(x-1)-(x+1)}{(x-1)^2}=-\frac2{(x-1)^2},\qquad \boxed{dy=-\frac2{(x-1)^2}\,dx}.$$

**(b)** At $x=2$, $dx=0.05$, $\boxed{dy=-0.1}$.

## 22. Actual change versus differential

**Student work:** For $f(x)=x^3$ at $x=1$, $\Delta x=dx=0.5$:

$$\Delta y=f(1.5)-f(1)=1.5^3-1=\boxed{2.375},$$

$$dy=3x^2dx=3(1)^2(0.5)=\boxed{1.5}.$$

![[../assets/diagrams/ab_home_2-hw29-change-differential.svg|Cubic function and its tangent illustrating actual change and differential]]

Generated from $f(x)=x^3$ and its tangent $L(x)=1+3(x-1)$. At $x=1.5$, the plotted vertical changes are $\Delta y=2.375$ and $dy=1.5$.

## 23. Approximate $1.999^4$

**Student work:** For $f(x)=x^4$, $a=2$, $f'(2)=32$, $f(2)=16$:

$$L(x)=16+32(x-2),\qquad \boxed{L(1.999)=15.968}.$$

## 24. Approximate $1/4.002$

**Student work:** For $f(x)=1/x$, $a=4$, $f'(4)=-1/16$, $f(4)=1/4$:

$$L(x)=\frac14-\frac1{16}(x-4).$$

The sheet boxes $L(4.002)\approx0.2498$.

> [!correction]
> The exact linear estimate is $\boxed{0.249875}$, which rounds to $0.2499$ to four decimal places.

## 26. Approximate $\sqrt{100.5}$

**Student work:** At $a=100$, $f'(100)=1/20$, $f(100)=10$:

$$L(x)=10+\frac1{20}(x-100),\qquad \boxed{L(100.5)=10.025}.$$

## 32. Circle-area change and relative change

**(a) Student work:** $f(x)=\pi x^2$ at $a=24$ gives

$$L(x)=576\pi+48\pi(x-24),\qquad L(24.2)\approx1837.72.$$

The sheet labels $1837.72-\pi(24)^2\approx\boxed{30.1593\text{ cm}^2}$ as “Error.”

**(b)** It computes

$$\frac{1837.72-\pi(24)^2}{\pi(24)^2}\approx\boxed{0.01667=1.667\%}.$$

> [!correction]
> These quantities estimate the **change from the original area**, not the error of the linear approximation. The exact differential is $dA=9.6\pi\approx30.1593\text{ cm}^2$ and $dA/A=1/60$. At radius $24.2$, the linearization underestimates the actual area by $\pi(0.2)^2=0.04\pi\approx0.1257\text{ cm}^2$.

## 34. Hemisphere-volume differential

**Student work:** $V=\frac23\pi r^3$, so $dV=2\pi r^2dr$. At $r=25$, $dr=0.05$:

$$\boxed{dV=196.35\text{ cm}^3\text{ (approximately)}}.$$

## 36. Height from an angle

**(a) Student work:** $\sin\theta=20/h$, hence $h=20\csc\theta$ and

$$dh=-20\csc\theta\cot\theta\,d\theta.$$

At $\theta=\pi/6$, with angular error $d\theta=\pm\pi/180$:

$$\boxed{|dh|\approx1.2092}.$$

**(b)** The relative error is $|dh|/(20/\sin(\pi/6))\approx\boxed{0.03023=3.023\%}$. The source's length unit is not written.

## 38. Differential of a fourth-power relation

**Student work:** The page writes $dF=4kR^3dR$, adds “$4$ as coefficient,” and substitutes $dR=0.05$:

$$\boxed{dF=0.2kR^3}.$$

The original physical relation and units are absent.

## 42. Linearization from a given derivative

**(a) Student work:** The sheet gives $f'(x)=\sqrt{x^2+5}$, $f(2)=-4$ and $f'(2)=3$:

$$L(x)=-4+3(x-2),$$

$$\boxed{L(1.95)=-4.15},\qquad\boxed{L(2.05)=-3.85}.$$

**(b) Original explanation:** “Too big. Square root tangents are always too long.”

> [!correction]
> Here the square root is **$f'$**, not $f$. Since $f''(x)=x/\sqrt{x^2+5}>0$ near $2$, $f$ is concave up there, and both tangent-line estimates are **too small**.

## Original pages

[[../assets/HW2.9.pdf|Original handwritten pages (PDF)]]
