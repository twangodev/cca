---
title: FRQ 16 — Concert Arrivals and Waiting Time
---

# FRQ 16 — Concert Arrivals and Waiting Time

Original completed worksheet: [FRQ 16](../../assets/FRQ16.pdf).

The arrival rate is $R(t)=1380t^2-675t^3$ people/hour for $0\le t\le2$ hours.
The auditorium is empty when the doors open at $t=0$. The doors close and the
concert starts at $t=2$.

## (a) Number attending

**Question:** How many people are in the auditorium when the concert begins?

**Student work:**

$$\int_0^2(1380t^2-675t^3)\,dt=\boxed{980\text{ people}}.$$

## (b) Maximum arrival rate

**Question:** When is the rate of entry a maximum? Justify.

**Student work:**

$$R'(t)=2760t-2025t^2=0$$

has solutions $t=0$ and $\boxed{t=184/135}$ hours. The sign chart changes from
positive to negative at the latter value, so the arrival rate is largest there.

> [!note] Domain of the sign chart
> The original also tests a negative time. Only the interval $0\le t\le2$ belongs
> to the arrival model; the interior maximum occurs at approximately 1.363 hours.

## (c) Wait time of arrivals after one hour

**Question:** The total wait time adds each person's wait from entry until the
concert begins. If $w(t)$ models the total wait time for those entering before
$t$ and $w'(t)=(2-t)R(t)$, find $w(2)-w(1)$.

**Student work:**

$$
w(2)-w(1)=\int_1^2(2-t)(1380t^2-675t^3)\,dt
=\boxed{\frac{775}{2}\text{ person-hours}}.
$$

## (d) Average wait

**Question:** On average, how long does a person wait? Include everyone entering
after the doors open and use the total-wait model from part (c).

**Student work:**

$$
\int_0^2(2-t)(1380t^2-675t^3)\,dt=760\text{ person-hours}.
$$

Divide by the 980 attendees:

$$\frac{760}{980}=\frac{38}{49}\approx\boxed{0.775\text{ hours}}.$$

> [!note] Units of the average
> Dividing person-hours by people gives an average time in **hours**. Using more
> digits, this is approximately 0.7755 hours (46.53 minutes).
