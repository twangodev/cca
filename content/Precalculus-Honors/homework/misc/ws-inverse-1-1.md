# Inverse trigonometry worksheet 1 — page 1

[[Precalculus-Honors/assets/ws-inverse-1-1.jpg|Original page]]

Student work, questions 1–6. Continue with [[ws-inverse-1-2|questions 7–10]]. All exact angles are in radians. Inverse sine, cosine and tangent use their principal values.

## 1. Basic inverse values

| Part | Student calculation |
| --- | --- |
| a | $\arcsin0=0$ |
| b | $\arccos(-1)=\pi$ |
| c | $\arctan0=0$ |

## 2. Functions of their inverses

| Part | Student calculation |
| --- | --- |
| a | $\sin(\arcsin(2/3))=2/3$ |
| b | $\cos(\arccos(-1/3))=-1/3$ |
| c | $\tan(\arctan(-9))=-9$ |

## 3. Inverses of function values

**a.** $\arcsin(\sin(2\pi/3))=\arcsin(\sqrt3/2)=\pi/3$.

**b.** $\arccos(\cos(4\pi/3))=\arccos(-1/2)=2\pi/3$.

**c.** $\arctan(\tan(7\pi/6))=\arctan(\sqrt3/3)=\pi/6$.

## 4. Values from reference triangles

| Part | Expression | Student's triangle sides | Student answer |
| --- | --- | --- | --- |
| a | $\cot(\arcsin(-2/5))$ | hypotenuse 5, vertical $-2$, horizontal $\sqrt{21}$ | $-\sqrt{21}/2$ |
| b | $\sec(\arctan(7/4))$ | legs 4 and 7, hypotenuse $\sqrt{65}$ | $\sqrt{65}/4$ |
| c | $\csc(\arccos(1/5))$ | horizontal 1, hypotenuse 5, vertical $\sqrt{24}$ | $5\sqrt{24}/24=5\sqrt6/12$ |

> [!note] Inverse notation clarification
> The source rewrites the angles using $\cot^{-1}$, $\sec^{-1}$, or $\csc^{-1}$. These inverse angles need not equal the original angle under every principal-range convention. The triangle ratios above establish the final answers directly without relying on those extra inverse-angle equalities.

## 5. Addition and subtraction identities

**a. Question:** $\sin(\arcsin(1/2)+\arccos0)$.

**Student work:**

$$
\sin\left(\frac\pi6+\frac\pi2\right)=\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}.
$$

**b. Question:** $\cos(\arctan(-3/4)-\arcsin(4/5))$.

**Student work:** Let $x=\arctan(-3/4)$ and $y=\arcsin(4/5)$. The reference triangles give

$$
\cos x=\frac45,\quad\sin x=-\frac35,\quad\sin y=\frac45,\quad\cos y=\frac35.
$$

$$
\cos(x-y)=\cos x\cos y+\sin x\sin y=\frac45\frac35+\left(-\frac35\right)\frac45=0.
$$

**c. Question:** $\tan(\arctan(4/3)+\arccos(8/17))$.

**Student work:** Let $x=\arctan(4/3)$ and $y=\arccos(8/17)$. The second reference triangle has sides 8, 15, 17, so $\tan y=15/8$.

$$
\tan(x+y)=\frac{\tan x+\tan y}{1-\tan x\tan y}
=\frac{4/3+15/8}{1-(4/3)(15/8)}
=\frac{77/24}{-3/2}=-\frac{77}{36}.
$$

One intermediate handwritten fraction appears as $15/6$; the intended triangle ratio is $15/8$, matching the subsequent arithmetic and final answer.

## 6. More angle combinations

**a. Question:** $\sin(\arcsin(5/13)-\arccos(-3/5))$.

**Student work:** For $x=\arcsin(5/13)$, use $\sin x=5/13$ and $\cos x=12/13$. For $y=\arccos(-3/5)$ in quadrant II, use $\cos y=-3/5$ and $\sin y=4/5$.

$$
\sin(x-y)=\sin x\cos y-\cos x\sin y
=\frac5{13}\left(-\frac35\right)-\frac{12}{13}\frac45
=-\frac{15}{65}-\frac{48}{65}=-\frac{63}{65}.
$$

**b. Question:** $\cos(\arcsin(4/5)+\arctan(3/4))$.

**Student work:** $\cos x=3/5$, $\sin x=4/5$, $\cos y=4/5$, $\sin y=3/5$.

$$
\cos(x+y)=\cos x\cos y-\sin x\sin y=\frac35\frac45-\frac45\frac35=0.
$$

**c. Question:** $\tan(\arccos(1/2)-\arcsin(-1/2))$.

**Student answer:** Undefined.

> [!note] Intermediate sign correction
> The source writes $\tan(\pi/3-\pi/6)$ and then $\tan(\pi/2)$. Since $\arcsin(-1/2)=-\pi/6$, the correct substitution is $\tan(\pi/3-(-\pi/6))=\tan(\pi/2)$, which is undefined. The final answer is correct.
