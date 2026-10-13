# Homework 5.2C — disks and washers about shifted axes

James Ding's handwritten work. Textbook questions are not supplied. [Original one-page homework](../assets/HW5.2C.pdf). Each row preserves the actual written integral and final result; sketches appear below.

| Problem | Written integral | Antiderivative used | Original result |
| --- | --- | --- | --- |
| 19 | $\pi\int_0^1x^2dx$ | $\pi x^3/3$ | $\pi/3$ |
| 20 | $\pi\int_0^1(1-y^2)dy$ | $\pi(y-y^3/3)$ | $2\pi/3$ |
| 21 | $\pi\int_0^1(1-y)^2dy$ | $\pi(y^3/3-y^2+y)$ | $\pi/3$ |
| 22 | $\pi\int_0^1[1-(1-x)^2]dx$ | $\pi(-x^3/3+x^2)$ | $2\pi/3$ |
| 23 | $\pi\int_0^1[1-(\sqrt[4]x)^2]dx$ | $\pi(x-2x^{3/2}/3)$ | $\pi/3$ |
| 24 | $\pi\int_0^1y^4dy$ | $\pi y^5/5$ | $\pi/5$ |
| 25 | $\pi\int_0^1[1-(1-y^4)^2]dy$ | $\pi(-y^9/9+2y^5/5)$ | $13\pi/45$ |
| 26 | $\pi\int_0^1(1-\sqrt[4]x)^2dx$ | $\pi(x-8x^{5/4}/5+2x^{3/2}/3)$ | $\pi/15$ |
| 27 | $\pi\int_0^1[(\sqrt[4]x)^2-x^2]dx$ | $\pi(2x^{3/2}/3-x^3/3)$ | $\pi/3$ |
| 28 | $\pi\int_0^1[y^2-(y^4)^2]dy$ | $\pi(y^3/3-y^9/9)$ | $2\pi/9$ |
| 29 | $\pi\int_0^1[(1-y^4)^2-(1-y)^2]dy$ | $\pi(y^2-y^3/3-2y^5/5+y^9/9)$ | $17\pi/45$ |
| 30 | $\pi\int_0^1[(1-x)^2-(1-\sqrt[4]x)^2]dx$ | $\pi(-x^2+x^3/3+8x^{5/4}/5-2x^{3/2}/3)$ | $4\pi/15$ |

The small fourth-root notation in 23 and 30 is consistent with the clearly written expansions and antiderivatives. All evaluations above match the supplied work.

## Unfinished problem notes

- **40:** “$x=y^2$ from $[-1,1]$, around $x=1$.” No integral or answer is supplied.
- **42:** “$y=\sqrt x$ from $[1,4]$ about $y=3$. This is the top portion.” Crossed-out text precedes the readable curve label. No finished setup or answer is supplied.

Related: [[HW5.2A.md|disks]], [[HW5.2B.md|washers]], [[HW5.2D.md|cross-sectional volumes]].

## Generated disk and washer sections

These diagrams use the radii explicitly written in the integrals. Each is a **meridian section** through the rotation axis: the horizontal coordinate is the integration variable, and $\rho$ is signed radial distance from that axis. Blue boundaries show the outer radius $R$; dashed orange boundaries show the inner radius $r$. Rotating the shaded section about $\rho=0$ gives the disk or washer solid. This coordinate choice shows shifted-axis cases without guessing missing textbook coordinates. The student's perspective sketches remain in the linked PDF.

### Problem 19

$R=x$, $r=0$, $0\le x\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem19.svg|Generated meridian section for problem 19]]

### Problem 20

$R=1$, $r=y$, $0\le y\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem20.svg|Generated meridian section for problem 20]]

### Problem 21

$R=1-y$, $r=0$, $0\le y\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem21.svg|Generated meridian section for problem 21]]

### Problem 22

$R=1$, $r=1-x$, $0\le x\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem22.svg|Generated meridian section for problem 22]]

### Problem 23

$R=1$, $r=x^{1/4}$, $0\le x\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem23.svg|Generated meridian section for problem 23]]

### Problem 24

$R=y^2$, $r=0$, $0\le y\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem24.svg|Generated meridian section for problem 24]]

### Problem 25

$R=1$, $r=1-y^4$, $0\le y\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem25.svg|Generated meridian section for problem 25]]

### Problem 26

$R=1-x^{1/4}$, $r=0$, $0\le x\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem26.svg|Generated meridian section for problem 26]]

### Problem 27

$R=x^{1/4}$, $r=x$, $0\le x\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem27.svg|Generated meridian section for problem 27]]

### Problem 28

$R=y$, $r=y^4$, $0\le y\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem28.svg|Generated meridian section for problem 28]]

### Problem 29

$R=1-y^4$, $r=1-y$, $0\le y\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem29.svg|Generated meridian section for problem 29]]

### Problem 30

$R=1-x$, $r=1-x^{1/4}$, $0\le x\le1$.

![[../assets/diagrams/ab_home_2-hw52c-problem30.svg|Generated meridian section for problem 30]]

