---
title: FRQ 13 — Sand Removal and Pumping
---

# FRQ 13 — Sand Removal and Pumping

Original completed worksheet: [FRQ 13](../../assets/FRQ13.pdf).
Related: [[FRQ14-15|Tank and lake rates]] and [[FRQ17-18-19|Other in/out-rate problems]].

The tide removes sand from Alameda Beach at rate

$$R(t)=2+5\sin\left(\frac{4\pi t}{25}\right),$$

and a pumping station adds sand at rate

$$S(t)=\frac{15t}{1+3t}.$$

Both rates are in cubic yards per hour, with $0\le t\le6$ hours. At $t=0$ the
beach contains 2500 cubic yards of sand.

## (a) Sand removed

**Question:** How much sand does the tide remove during the six-hour period?
Indicate units.

**Student work:**

$$
\int_0^6\left[2+5\sin\left(\frac{4\pi t}{25}\right)\right],dt
\approx\boxed{31.8159\text{ cubic yards}}.
$$

## (b) Total sand

**Question:** Write an expression for $Y(t)$, the total cubic yards of sand on the
beach at time $t$.

**Student work:**

$$
Y(t)=2500+\int_0^t\left[-\left(2+5\sin\frac{4\pi x}{25}\right)
+\frac{15x}{1+3x}\right],dx.
$$

The faint minus sign before the removal term is retained: net change is
addition minus removal.

## (c) Net rate at four hours

**Question:** Find the rate at which the total amount of sand changes at $t=4$.

**Student work:** Evaluate $-R(t)+S(t)$ at $t=4$, giving about $-1.90$.
The rate is approximately $-1.90875$ cubic yards per hour; the sand amount is
decreasing at that time.

## (d) Minimum amount

**Question:** For $0\le t\le6$, when is the amount of sand a minimum? What is its
minimum value? Justify.

**Student work:** Set $S(t)-R(t)=0$, or $S(t)=R(t)$. The student records
$t\approx5.11$ and a sign chart changing from negative to positive. Substitution
into $Y$ gives $\boxed{2492.37}$ cubic yards.

> [!note] More precise critical time
> The critical time is $t\approx5.117865253$ hours. Thus $5.11$ is a truncated
> value; nearest hundredth is $5.12$. The net rate changes from negative to
> positive, and comparing the endpoint values gives the minimum
> $Y(t)\approx2492.369483$ cubic yards. This confirms the recorded sand amount.
