# Average and instantaneous velocity practice

Reviewed against both original pages. [[../../assets/Practice-Velocity.pdf|Printable worksheet and original work]]. Related: [[Practice-Particle|Particle motion practice]].

## 1. Falling rock

A rock breaks loose from a tall cliff. A dense object dropped from rest near Earth's surface falls $s(t)=16t^2$ feet in its first $t$ seconds.

**(a) Question:** Find average velocity for the first two seconds.

**Original answer:**

$$
\frac{s(2)-s(0)}{2-0}=\frac{16(4)}2=32\text{ ft/s}.
$$

**(b) Question:** Find instantaneous velocity at $t=2$.

**Original work:**

$$
\lim_{h\to0}\frac{16(2+h)^2-16(2)^2}h
=\lim_{h\to0}\frac{16h^2+64h}h
=\lim_{h\to0}(16h+64)=64\text{ ft/s}.
$$

The displacement coordinate here counts distance fallen positively.

## 2. Ball thrown upward

The initial velocity is 40 ft/s; height is $s(t)=40t-16t^2$ feet.

**(a) Question:** Find average velocity for intervals beginning at $t=2$ and lasting the listed times.

| Duration (s) | Original interval | Original average velocity (ft/s) |
| --- | --- | --- |
| 0.5 | $[2,2.5]$ | $-32$ |
| 0.1 | $[2,2.1]$ | $-25.6$ |
| 0.05 | $[2,2.05]$ | $-24.8$ |
| 0.01 | $[2,2.01]$ | $-24.16$ |

Each uses $[s(2+\Delta t)-s(2)]/\Delta t$.

**(b) Question:** Estimate instantaneous velocity at 2.

**Original answer:** $-24$ ft/s.

## 3. Draining tank

A tank initially holds 1,000 gallons and drains in half an hour. The table records remaining volume:

| $t$ (min) | 5 | 10 | 15 | 20 | 25 | 30 |
| --- | --- | --- | --- | --- | --- | --- |
| $V$ (gal) | 694 | 444 | 250 | 111 | 28 | 0 |

**Question:** For $P=(15,250)$, find the secant slopes $PQ$ when $Q$ has $t=5,10,20,25,30$.

| $t$ for $Q$ | Original calculation | Original slope (gal/min) |
| --- | --- | --- |
| 5 | $(250-694)/(15-5)$ | $-44.4$ |
| 10 | $(250-444)/(15-10)$ | $-38.8$ |
| 20 | $(111-250)/(20-15)$ | $-27.8$ |
| 25 | $(28-250)/(25-15)$ | $-22.2$ |
| 30 | $(0-250)/(30-15)$ | $-16.667$ |

The last answer is a rounded value of $-50/3$.

## 4. Tangent line

**Question:** Find the tangent to $y=x^3+3x$ at $x=1$.

**Original work:** Let $f(x)=x^3+3x$; $f(1)=4$.

$$
m=\lim_{h\to0}\frac{(1+h)^3+3(1+h)-4}h
=\lim_{h\to0}\frac{h^3+3h^2+6h}h
=\lim_{h\to0}(h^2+3h+6)=6.
$$

Original boxed line: $y-4=6(x-1)$.
