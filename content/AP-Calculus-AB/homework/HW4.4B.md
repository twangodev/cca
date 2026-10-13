# Homework 4.4B — Net change and motion

James Ding's handwritten solutions. The textbook prompts and data tables are absent, so interpretations and estimates retain the scope of the written work. [[../assets/HW4.4B.pdf|Original page]].

## 49 — Charge

$I(t)=Q'(t)$. The source writes $\int_a^bI(t)\,dt=Q(t)$ and labels it “Total charge from a to b.”

> [!warning] Correction
> The definite integral is the **change** in charge, $Q(b)-Q(a)$, not $Q(t)$. Whether this equals total charge delivered depends on the meaning of $Q$ and the sign of the current.

## 50 — Bee population

Original expression: $100+\int_0^{15}n'(t)\,dt$, interpreted as the total number of bees after 15 weeks. The source simplifies it to $100+n(t)$.

> [!warning] Endpoint correction
> The expression equals $100+n(15)-n(0)$. If $n(0)=100$, this is $n(15)$.

## 52 — Height change

$\int_3^5f'(x)\,dx$: original interpretation, “Total height change from 3 to 5 miles.” The definition of $f$ is absent.

## 54 — Units

For $a(x)$ measured in lb/ft and $x$ in feet, the source records derivative units $(\mathrm{lb/ft})(1/\mathrm{ft})=\mathrm{lb/ft^2}$ and integral units

$$\int_2^8a(x)\,dx:\quad (\mathrm{lb/ft})(\mathrm{ft})=\mathrm{lb}.$$

The source's final boxed handwritten unit resembles “lb”; it is a unit statement, not a numerical value of 16.

## 56 — Displacement and total distance

**a.**

$$\int_2^4(t^2-2t-3)\,dt=\left[\frac{t^3}3-t^2-3t\right]_2^4=\frac23.$$

**b.** For $|t^2-2t-3|$, the zeros satisfy $(t-3)(t+1)=0$, so the sign change in $[2,4]$ is at $t=3$:

$$-\int_2^3(t^2-2t-3)\,dt+\int_3^4(t^2-2t-3)\,dt=4.$$

## 58 — Acceleration and displacement

**a.** $a(t)=2t+3$, hence $v(t)=t^2+3t+C$. The work uses $v(0)=-4$, giving $C=-4$ and $v(t)=t^2+3t-4$.

**b.** The page writes

$$\int_0^3v(t)\,dt=\left[\frac{t^3}3+\frac{3t^2}2-4t\right]_0^3$$

and boxes $3/2\ \mathrm m$.

> [!warning] Arithmetic correction
> The displayed displacement is $9+13.5-12=10.5=21/2\ \mathrm m$, not $3/2\ \mathrm m$. This is signed displacement; total distance would require splitting where $v(t)=0$.

## 60 — Volume change

$$\int_0^{10}(200-4t)\,dt=[200t-2t^2]_0^{10}=1800\ \mathrm L.$$

## 62 — Rate estimates

**a.** Original lower estimate: $2+10+24+36+46+54$, boxed as $116$ tons. Upper estimate: $10+24+36+46+54+60=224$ tons.

> [!warning] Arithmetic correction
> The displayed lower sum is $172$ tons, not $116$. Without the original rate table, the chosen sample values and interval width cannot be checked independently.

**b.** Original midpoint estimate: $2(10+36+54)=200$ tons.

## 64 — Volume estimate

Written midpoint change: $1500+1750+750-700=3300\ \mathrm L$. Initial volume $25000\ \mathrm L$ gives $25000+3300=28300\ \mathrm L$.
