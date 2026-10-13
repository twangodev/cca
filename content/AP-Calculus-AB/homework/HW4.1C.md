# Homework 4.1C — Riemann sums

Printed worksheet with James Ding's handwritten answers, reviewed across both pages. [[../assets/HW4.1C.pdf|Printable original worksheet]]. Related: [[HW4.1A.md]] and [[HW4.1B.md]].

## 1 — Leaking oil tanker

Oil leaks from a damaged tanker at an increasing hourly rate:

| Time (h) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Leakage (gal/h) | 50 | 70 | 97 | 136 | 190 | 265 | 369 | 516 | 720 |

**a. Estimate the total leaked after five hours, above and below.** Original answers:

$$L_5=50+70+97+136+190=543\ \mathrm{gal},$$

$$R_5=70+97+136+190+265=758\ \mathrm{gal}.$$

**b. Estimate the total leaked after eight hours, above and below.**

$$L_8=L_5+265+369+516=1693\ \mathrm{gal},$$

$$R_8=R_5+369+516+720=2363\ \mathrm{gal}.$$

**c. After eight hours the rate remains 720 gal/h. Starting with 25,000 gallons, how many more hours until empty in the worst and best cases?**

Original worst-case result: $(25000-2363)/720\approx31.44$ hours. Original best-case result: $(25000-1693)/720\approx32.37$ hours.

> [!note] Numerator clarification
> The best-case value is $32.3708\ldots$ hours, so $32.37$ is correct. The worst-case value is $31.4403\ldots$ hours. The numerator on that line appears as $2367$ in the handwriting, whereas the established upper estimate is $2363$; use $2363$.

## 2 — Motorcycle distance

Readings are taken every 12 seconds:

| Time (s) | 0 | 12 | 24 | 36 | 48 | 60 |
| --- | --- | --- | --- | --- | --- | --- |
| Velocity (ft/s) | 30 | 28 | 25 | 22 | 24 | 27 |

**a. Use beginning velocities:** $12(30+28+25+22+24)=1548\ \mathrm{ft}$.

**b. Use ending velocities:** $12(28+25+22+24+27)=1512\ \mathrm{ft}$.

## 3 — Express as a limit; do not evaluate

**a.** $f(x)=x^2+\sqrt{1+2x}$ on $[4,7]$.

$$\lim_{n\to\infty}\sum_{i=1}^n\frac3n\left[\left(4+\frac{3i}n\right)^2+\sqrt{1+2\left(4+\frac{3i}n\right)}\right].$$

**b.** Printed function: $g(x)=1-x^9$ on $[2,5]$. The handwritten answer uses exponent $2$:

$$\lim_{n\to\infty}\sum_{i=1}^n\frac3n\left[1-\left(2+\frac{3i}n\right)^2\right].$$

> [!warning] Correction
> For the printed function replace the exponent $2$ with $9$. Since $g$ is negative throughout $[2,5]$, that sum gives a **signed integral**. Geometric area requires the negative of that integral. The worksheet's generic “area under the graph” wording also needs that distinction.

**c.** $h(x)=\sin(3\pi x)$ on $[0,1]$:

$$\lim_{n\to\infty}\sum_{i=1}^n\frac1n\sin\frac{3\pi i}n.$$

> [!note] Signed area
> This answer is the signed integral. For geometric area use $|\sin(3\pi i/n)|$, because the function changes sign on the interval.

**d.** $y=x^5$ from $0$ to $2$:

$$\lim_{n\to\infty}\sum_{i=1}^n\frac2n\left(\frac{2i}n\right)^5.$$

**e.** $y=x^4+5x^2+x$ from $2$ to $7$:

$$\lim_{n\to\infty}\sum_{i=1}^n\frac5n\left[\left(2+\frac{5i}n\right)^4+5\left(2+\frac{5i}n\right)^2+2+\frac{5i}n\right].$$

## 4 — Describe the plane regions

| Part | Printed expression | Original region description |
| --- | --- | --- |
| a | $\lim_{n\to\infty}\sum_{i=1}^n\frac3n\sqrt{1+3i/n}$ | Under $\sqrt x$ on $[1,4]$ |
| b | $\lim_{n\to\infty}\sum_{i=1}^n\frac\pi{2n}\sin\frac{i\pi}{2n}$ | Under $\sin x$ on $[0,\pi/2]$ |
| c | $(\sqrt{2+1/n}+\sqrt{2+2/n}+\cdots+\sqrt{2+n/n})(1/n)$ | Under $\sqrt x$ on $[2,3]$ |
| d | $\lim_{n\to\infty}\sum_{i=1}^n\frac8n\ln(2+8i/n)$ | Under $\ln x$ on $[2,10]$ |

Part c is a finite Riemann sum as printed; its limit as $n\to\infty$ gives the area described.
