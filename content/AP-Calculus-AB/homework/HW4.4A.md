# Homework 4.4A — Integration practice

James Ding's handwritten solutions, reviewed against the original page. Crossed-out attempts are omitted; retained steps and answers are transcribed. [[../assets/HW4.4A.pdf|Original page]].

## Indefinite integrals

**6.** $\int\sqrt[4]{x^5}\,dx=\int x^{5/4}\,dx=\frac49x^{9/4}+C$.

**8.**

$$\int(v^6-2v^5-v^3+2/7)\,dv=\frac{v^7}7-\frac{v^6}3-\frac{v^4}4+\frac{2v}7+C.$$

**10.**

$$\int\sqrt t(t^2+3t+2)\,dt=\int(t^{5/2}+3t^{3/2}+2t^{1/2})\,dt$$

$$=\frac27t^{7/2}+\frac65t^{5/2}+\frac43t^{3/2}+C.$$

**12.** $\int(v^2+1+v^{-2})\,dv=v^3/3+v-v^{-1}+C$.

**14.**

$$\int\sec t(\sec t+\tan t)\,dt=\int\sec^2t\,dt+\int\sec t\tan t\,dt=\tan t+\sec t+C.$$

**16.** $\int\frac{\sin2x}{\sin x}\,dx=\int2\cos x\,dx=2\sin x+C$, on intervals where the original integrand is defined.

## Definite integrals

**25.**

$$\int_0^\pi(4\sin\theta-3\cos\theta)\,d\theta=[-4\cos\theta-3\sin\theta]_0^\pi=8.$$

**27.**

$$\int_1^4\frac{4+6u}{\sqrt u}\,du=[8u^{1/2}+4u^{3/2}]_1^4=8+28=36.$$

**33.**

$$\int_0^{\pi/4}\frac{1+\cos^2\theta}{\cos^2\theta}\,d\theta=\int_0^{\pi/4}(\sec^2\theta+1)\,d\theta$$

$$=[\tan\theta+\theta]_0^{\pi/4}=1+\frac\pi4.$$

**37.**

$$\int_0^1(\sqrt[4]{x^5}+\sqrt[5]{x^4})\,dx=\left[\frac49x^{9/4}\right]_0^1+\left[\frac59x^{9/5}\right]_0^1=1.$$

**39.**

$$\int_2^5|x-3|\,dx=\int_2^3-(x-3)\,dx+\int_3^5(x-3)\,dx$$

$$=\left[-\frac{x^2}2+3x\right]_2^3+\left[\frac{x^2}2-3x\right]_3^5=\frac12+2=\frac52.$$

**41.**

$$\int_{-1}^2(x-2|x|)\,dx=\int_{-1}^0(x+2x)\,dx+\int_0^2(x-2x)\,dx$$

$$=\left[\frac32x^2\right]_{-1}^0+\left[-\frac{x^2}2\right]_0^2=-\frac32-2=-\frac72.$$
