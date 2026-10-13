# Sample vector problems — questions 9–12

Continues [[ws-sample-vector-problems-2|questions 5–8]].

## 9. Length from a dot product

**Question:** $u\cdot u=5$. What is the length of $u$?

**Student work:**

$$u_1^2+u_2^2=5,\qquad\lVert u\rVert=\sqrt{u_1^2+u_2^2}=\boxed{\sqrt5}.$$

## 10. Angle between vectors

**Question:** $u=\langle4,3\rangle$ and $v=\langle3,5\rangle$.

**Student work:** The diagram identifies each direction angle relative to the positive horizontal axis.

$$\beta+\theta=\tan^{-1}\left(\frac53\right)=59.036^\circ,\qquad\theta=\tan^{-1}\left(\frac34\right)=36.8699^\circ.$$

$$\beta=(\beta+\theta)-\theta=59.036-36.8699=\boxed{22.1663^\circ}.$$

## 11. Orthogonality

**Question:** Are $u=\langle2,-3\rangle$ and $v=\langle6,4\rangle$ orthogonal?

**Student work:**

$$\langle2,-3\rangle\cdot\langle6,4\rangle=2(6)+(-3)(4)=12-12=\boxed0.$$

“They are orthogonal!”

## 12. Projection and orthogonal decomposition

**Question.** Find the projection of $u=\langle3,-5\rangle$ onto $v=\langle6,2\rangle$. Write $u$ as the sum of two orthogonal vectors, one of which is $\operatorname{proj}_v u$.

**Student work:**

$$
\begin{aligned}
\operatorname{proj}_v u
 &=\frac{u\cdot v}{\lVert v\rVert^2}v\\
 &=\frac{3(6)+(-5)(2)}{6^2+2^2}\langle6,2\rangle\\
 &=\frac8{40}\langle6,2\rangle
 =\left\langle\frac65,\frac25\right\rangle.
\end{aligned}
$$

$$u-\operatorname{proj}_v u=\langle3,-5\rangle-\left\langle\frac65,\frac25\right\rangle=\left\langle\frac95,-\frac{27}5\right\rangle.$$

$$\boxed{u=\left\langle\frac65,\frac25\right\rangle+\left\langle\frac95,-\frac{27}5\right\rangle}.$$
![[assets/precalc-5-ws-sample-vector-problems-3-q12-projection.svg|ws sample vector problems 3 q12 projection]]

Vectors plotted from the exact components, with $\operatorname{proj}_v u=(6/5,2/5)$ and the orthogonal residual drawn head to tail.

## Original work

[[../../assets/ws-sample-vector-problems-3.jpg|Original photographed page]]
