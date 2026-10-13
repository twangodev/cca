# Homework 2.8A — Related rates

Reviewed handwritten work, page 1. The original textbook prompts are missing; the setup, substitutions and results available on the page are recorded here. Related: [[HW2.8B|More related rates]].

## 2. Circle area

**Student work:** $A=\pi r^2$ gives

$$\frac{dA}{dt}=2\pi r\frac{dr}{dt}.$$

At $r=30$, $dr/dt=1$:

$$\boxed{\frac{dA}{dt}=60\pi\text{ m}^2/\text{s}}.$$

## 3. Square area

**Student work:** $A=s^2$, so $dA/dt=2s\,ds/dt$. With $s^2=16$, $s=4$, and $ds/dt=6$:

$$\boxed{\frac{dA}{dt}=48\text{ cm}^2/\text{s}}.$$

## 4. Rectangle area

**Student work:** $A=\ell w$ gives

$$\frac{dA}{dt}=\ell\frac{dw}{dt}+w\frac{d\ell}{dt}=(20)(3)+(10)(8)=\boxed{140\text{ cm}^2/\text{s}}.$$

## 5. Cylinder volume

**Student work:** Holding $r$ constant, $V=\pi r^2h$ gives

$$\frac{dh}{dt}=\frac{1}{\pi r^2}\frac{dV}{dt}=(3)\frac{1}{25\pi}=\boxed{\frac3{25\pi}\text{ m/min}}.$$

## 6. Sphere volume

**Student work:** $V=\frac43\pi r^3$ gives $dV/dt=4\pi r^2\,dr/dt$. The sheet uses $r=80/2=40$ and $dr/dt=4$:

$$\boxed{\frac{dV}{dt}=4\pi(40)^2(4)=25{,}600\pi\text{ mm}^3/\text{s}}.$$

> [!warning]
> The original question is needed to check whether the rate $4$ refers to radius or diameter. The written calculation treats it as a radius rate.

## 12. $xy=8$

**Student work:**

$$x\frac{dy}{dt}+y\frac{dx}{dt}=0,\qquad 4(-3)+2\frac{dx}{dt}=0.$$

$$\boxed{\frac{dx}{dt}=6\text{ cm/s}}.$$

## 16. Separation of moving objects

**Student work:** $a^2+b^2=c^2$ gives

$$\frac{dc}{dt}=\frac{a\,da/dt+b\,db/dt}{c}.$$

The initial motion sketch shows a separation of $150$. After four hours the sketch labels the legs $10$ and $100$, with hypotenuse $10\sqrt{101}$:

![[../assets/diagrams/ab-home-5-hw2-8a-16.svg|hw2 8a 16]]

Schematic redraw of the initial separation and the labeled right triangle after four hours. Diagram proportions are not measurements.

$$\frac{dc}{dt}=\frac{10(-35)+100(25)}{10\sqrt{101}}=\boxed{\frac{215}{\sqrt{101}}\text{ km/h}}.$$

## 18. Similar triangles

![[../assets/diagrams/ab-home-5-hw2-8a-18.svg|hw2 8a 18]]

Schematic redraw preserving the source labels, including $x-12$ on the outer base segment; not to scale.

**Student work:**

$$\frac2x=\frac{s}{12},\qquad xs=24,\qquad s=\frac{24}{x}.$$

$$\frac{ds}{dt}=-\frac{24}{x^2}\frac{dx}{dt}=-\frac{24}{64}(1.6)=\boxed{-0.6\text{ m/s}}.$$

> [!warning] Original labeling inconsistency
> The sketch labels its two base segments $x$ and $x-12$, whereas the written proportion $2/x=s/12$ treats the larger triangle's whole base as $12$. Those labels do not support that proportion as written. The redraw preserves the labels and the original calculation; the missing prompt is needed to resolve the intended geometry.

## 20. Baseball-field distances

**Redrawn source diagrams (not to scale):**

![[../assets/diagrams/ab-home-5-hw2-8a-20-first.svg|hw2 8a 20 first]]

Schematic redraw preserving the first-leg distance $d$, remaining distance $s$, 90-foot side lengths, and direction of motion.
![[../assets/diagrams/ab-home-5-hw2-8a-20-second.svg|hw2 8a 20 second]]

Schematic redraw preserving the second-leg distance and direction of motion. The diagram is not to scale.

**(a) Student work:** $s^2+90^2=d^2$ gives $s\,ds/dt=d\,dd/dt$. At $s=45$, $d=45\sqrt5$, $ds/dt=-24$:

$$\boxed{\frac{dd}{dt}=-\frac{24}{\sqrt5}=-\frac{24\sqrt5}{5}\text{ ft/s}}.$$

**(b) Original remark:** “Same as a, but velocity is positive.” The answer is

$$\boxed{\frac{dd}{dt}=\frac{24\sqrt5}{5}\text{ ft/s}}.$$

## Original pages

[[../assets/HW2.8A.pdf|Original handwritten pages (PDF)]]
