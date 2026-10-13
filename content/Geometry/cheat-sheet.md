---
title: "Geometry Cheat Sheet: Chapters 6–10"
---

# Geometry Cheat Sheet: Chapters 6–10

A readable version of the one-page reference, with editable formulas, reconstructed vector diagrams, and substantive corrections labeled. Diagrams illustrate the stated relationships; their drawing coordinates are not additional problem data. Related: [[finals-1-study-guide|Finals 1 Study Guide: Chapters 1–5]].

[Original one-page PDF for printing](cheat-sheet.pdf)

## 6.1 Perpendicular and angle bisectors

**Perpendicular Bisector Theorem:** a point on the perpendicular bisector of a segment is equidistant from its endpoints. In the source diagram, $CA=CB$. The converse also holds: a point equidistant from the endpoints lies on their perpendicular bisector.

![[assets/geometry_2-perpendicular-bisector.svg|Perpendicular bisector]]

Reconstructed diagram: $P$ is the midpoint of $AB$, and $CP$ is perpendicular to $AB$.

**Angle-bisector distance theorem:** a point inside an angle and on its bisector is equidistant from the angle's sides. Distances are measured by perpendicular segments. In the source, $AD$ bisects $\angle BAC$, $BD\perp AB$, and $CD\perp AC$, so $BD=CD$. Conversely, an interior point equidistant from the sides lies on the angle bisector.

![[assets/geometry_2-angle-bisector-distance.svg|Angle bisector distance]]

Reconstructed diagram: the perpendicular distances $BD$ and $CD$ are equal when $AD$ bisects the angle.

This distance theorem differs from the **Triangle Angle Bisector Theorem** in section 8.4, which compares the segments into which an angle bisector divides the opposite side.

## 6.2 Bisectors of triangles

**Circumcenter Theorem:** a triangle's perpendicular bisectors meet at the **circumcenter**, which is equidistant from all three vertices. The source's blue lines are perpendicular bisectors; its red distances to the vertices are equal.

![[assets/geometry_2-circumcenter.svg|Circumcenter]]

Reconstructed diagram: $D,E,F$ are side midpoints, and $P$ is the circumcenter; $PA=PB=PC$.

**Incenter Theorem:** a triangle's angle bisectors meet at the **incenter**, which is equidistant from all three sides. The source's red lines are angle bisectors; the blue perpendicular distances to the sides are equal.

![[assets/geometry_2-incenter.svg|Incenter]]

Reconstructed diagram: the angle bisectors meet at $P$, with equal perpendicular distances $PD=PE=PF$.

## 6.3 Medians and altitudes

A **median** joins a vertex to the midpoint of the opposite side. The medians meet at the **centroid**.

The **Centroid Theorem** gives, on each median:

$$
\text{vertex-to-centroid distance}=\frac23\text{(median length)},
\qquad
\text{centroid-to-midpoint distance}=\frac13\text{(median length)}.
$$

![[assets/geometry_2-centroid.svg|Centroid]]

Reconstructed diagram: $D,E,F$ are side midpoints, and the three medians meet at $P$.

> [!correction] Centroid wording
> The original says $P$ is “$\frac23$ the way from the longer side” and “$\frac13$ away from the shorter side.” The distances are measured **along a median**, from the vertex and the opposite side's midpoint; triangle side lengths do not define this ratio. See the publisher's [Relationships Within Triangles chapter](https://static.bigideasmath.com/protected/content/pe/hs/hscc_geom_pe_06.pdf).

An **altitude** is a perpendicular segment from a vertex to the line containing its opposite side. The three lines containing the altitudes meet at the **orthocenter**.

> [!correction] Altitude definition
> The original says the altitude “runs through the angle.” It runs through the **vertex** and is perpendicular to the opposite side's line. The line, rather than only the side segment, is needed for obtuse triangles.

| Construction | Point of concurrency | Key property |
| --- | --- | --- |
| Perpendicular bisectors | Circumcenter | Equal distances to the three vertices |
| Angle bisectors | Incenter | Equal perpendicular distances to the three sides |
| Medians | Centroid | Each median is divided in a $2:1$ ratio, with the longer part adjacent to the vertex |
| Altitudes | Orthocenter | The three altitude lines concur |

![[assets/geometry_2-triangle-centers-summary.svg|Triangle centers summary]]

Reconstructed examples of the four triangle centers, retaining the summary’s center labels $P,I,R,O$.

## 6.4 Triangle Midsegment Theorem

A **midsegment** joins the midpoints of two triangle sides. The source marks the three midsegments in red.

![[assets/geometry_2-triangle-midsegments.svg|Triangle midsegments]]

Reconstructed diagram: $M,P,N$ are side midpoints; the three red segments are midsegments.

A midsegment is **parallel to the third side** and **half its length**.

![[assets/geometry_2-midsegment-half-length.svg|Midsegment half length]]

Reconstructed diagram: $D$ and $E$ are midpoints, so $DE\parallel AC$ and $DE=\frac12AC$.

> [!correction] Which side is halved?
> The source calls it “the longer side.” The relevant side is the **third side**, regardless of which side of the triangle is longest.

## 6.5 Indirect proofs and inequalities in one triangle

The original indirect-proof checklist is “assume the opposite; prove with the opposite; prove that it's wrong; state that the assumption is false.” More precisely:

1. Assume the negation of the desired conclusion.
2. Reason from that assumption and the given information.
3. Obtain a contradiction with a known fact or the given information.
4. Reject the assumption, establishing the desired conclusion.

**Triangle Larger Side Theorem:** within a triangle, the angle opposite a longer side is larger than the angle opposite a shorter side.

**Triangle Larger Angle Theorem:** conversely, a larger angle has a longer opposite side.

**Triangle Inequality Theorem:** the sum of any two side lengths exceeds the third:

$$
a+b>c,\qquad a+c>b,\qquad b+c>a.
$$

The original phrase “the side of the lengths” is a wording error; the theorem concerns the **sum** of lengths.

## 6.6 Inequalities in two triangles

**Hinge Theorem:** if two sides of one triangle are congruent to two corresponding sides of another, the triangle with the larger **included angle** has the longer third side.

The **converse** says that, under the same two-pair side congruence condition, the triangle with the longer third side has the larger included angle.

> [!correction] Hinge conditions
> The source's “two sides on a triangle are congruent” could describe an isosceles triangle. This theorem compares **two triangles**, requires **two corresponding pairs** of congruent sides, and compares their **included angles**. The [publisher's triangle relationships chapter](https://static.bigideasmath.com/protected/content/pe/hs/hscc_geom_pe_06.pdf) states these prerequisites.

## 7.1 Angles of polygons

For a convex $n$-gon, the interior-angle sum is:

$$
(n-2)\cdot180^\circ.
$$

For a quadrilateral, the sum is $360^\circ$.

The **Polygon Exterior Angles Theorem** gives a sum of $360^\circ$ when one exterior angle is taken at each vertex of a convex polygon, proceeding around it in the same direction.

> [!clarification] Exterior-angle convention
> The original says the exterior angles “always” sum to $360$. The theorem uses **one consistently oriented exterior angle per vertex**, rather than every possible angle outside the polygon.

## 7.2 Properties of parallelograms

For a parallelogram:

- Opposite sides are congruent.
- Opposite angles are congruent.
- Consecutive angles are supplementary.
- The diagonals bisect each other.

The original section title is “Properties of Polygons,” but these four statements specifically concern **parallelograms**.

## 7.3 Proving a quadrilateral is a parallelogram

Each of the following is sufficient:

- **Both pairs** of opposite sides are congruent.
- **Both pairs** of opposite angles are congruent.
- **One pair** of opposite sides is both parallel and congruent.
- The diagonals bisect each other.

> [!clarification] Quantifiers
> The source's converse statements omit some pair counts. The counts above are necessary: one pair of congruent opposite sides alone does not establish a parallelogram.

## 7.4 Special parallelograms

- **Rhombus:** a parallelogram with four congruent sides.
- **Rectangle:** a parallelogram with four right angles.
- **Square:** both a rectangle and a rhombus.

The source's corollaries:

- A quadrilateral is a rhombus exactly when it has four congruent sides.
- A quadrilateral is a rectangle exactly when it has four right angles.
- A quadrilateral is a square exactly when it is both a rhombus and a rectangle.

For a **parallelogram**:

- It is a rhombus exactly when its diagonals are perpendicular.
- It is a rhombus exactly when each diagonal bisects a pair of opposite angles.
- It is a rectangle exactly when its diagonals are congruent.

These diagonal characterizations retain the source's prerequisite that the figure is already a parallelogram.

## 7.5 Trapezoids and kites

Using the source's convention that a trapezoid has exactly one pair of parallel sides:

- An **isosceles trapezoid** has congruent pairs of base angles.
- Conversely, a trapezoid with a congruent pair of base angles is isosceles.
- A trapezoid is isosceles exactly when its diagonals are congruent.
- A trapezoid's **midsegment** is parallel to both bases and has length equal to the average of their lengths:

$$
m=\frac{b_1+b_2}{2}.
$$

For a **kite**:

- The diagonals are perpendicular.
- Exactly one pair of opposite angles is congruent under the source's kite convention (two pairs of adjacent congruent sides, with the pairs of different lengths).

> [!note] Definition convention
> Some texts include parallelograms as trapezoids or rhombi as kites. The source's “exactly one pair” kite statement uses the narrower convention, which excludes rhombi. This matches the [publisher's chapter 7 kite theorem](https://static.bigideasmath.com/protected/content/sj/hscc/geo_07_student_journal.pdf).

## 8.1 Similar polygons

If corresponding side lengths are in ratio $k$:

- The perimeters are in ratio $k$.
- The areas are in ratio $k^2$.

## 8.2 Triangle similarity by AA

**AA Similarity:** two corresponding pairs of congruent angles establish triangle similarity.

## 8.3 Triangle similarity by SSS and SAS

**SSS Similarity:** three corresponding pairs of proportional side lengths establish similarity.

**SAS Similarity:** two corresponding pairs of proportional side lengths and congruent **included angles** establish similarity.

These are similarity tests, distinct from the congruence tests in [[finals-1-study-guide#Chapter 5: Congruent triangles|Chapter 5]].

## 8.4 Proportionality theorems

- **Triangle Proportionality Theorem:** a line parallel to one triangle side and intersecting the other two divides those sides proportionally.
- **Converse:** a line dividing two sides proportionally is parallel to the third side.
- **Three Parallel Lines Theorem:** three parallel lines cut two transversals proportionally.
- **Triangle Angle Bisector Theorem:** an angle bisector divides the opposite side in the ratio of the other two side lengths. If $AD$ bisects $\angle A$ in $\triangle ABC$, with $D$ on $BC$, then:

$$
\frac{BD}{DC}=\frac{AB}{AC}.
$$

## 9.1 Pythagorean Theorem

For a right triangle with legs $a,b$ and hypotenuse $c$:

$$
a^2+b^2=c^2.
$$

A **Pythagorean triple** is a set of three positive integers satisfying this equation.

The **converse** says that a triangle satisfying it is a right triangle.

For any triangle, let $c$ be its **longest side**:

| Comparison | Triangle type |
| --- | --- |
| $c^2>a^2+b^2$ | Obtuse |
| $c^2=a^2+b^2$ | Right |
| $c^2<a^2+b^2$ | Acute |

> [!correction] Hypotenuse terminology
> The source calls the longest side a “hypotenuse” while classifying obtuse and acute triangles. Only a right triangle has a hypotenuse; for the inequalities, use the **longest side**.

## 9.2 Special right triangles

**$45^\circ$–$45^\circ$–$90^\circ$ triangle:** legs $x,x$ and hypotenuse $x\sqrt2$.

![[assets/geometry_2-special-right-triangle-45-45-90.svg|Special right triangle 45 45 90]]

Reconstructed diagram with the exact $1:1:\sqrt2$ side ratio.

**$30^\circ$–$60^\circ$–$90^\circ$ triangle:** short leg $x$, long leg $x\sqrt3$, hypotenuse $2x$.

![[assets/geometry_2-special-right-triangle-30-60-90.svg|Special right triangle 30 60 90]]

Reconstructed diagram with the exact $1:\sqrt3:2$ side ratio.

## 9.3 Similar right triangles and geometric means

An altitude to the hypotenuse of a right triangle produces two smaller right triangles similar to each other and to the original.

**Geometric Mean (Altitude):** if $CD$ is the altitude to hypotenuse $AB$:

$$
CD^2=AD\cdot DB.
$$

![[assets/geometry_2-right-triangle-altitude-mean.svg|Right triangle altitude mean]]

Reconstructed diagram: $\angle ACB=90^\circ$, and $CD$ is perpendicular to hypotenuse $AB$.

**Geometric Mean (Leg):** each leg squared equals the hypotenuse times the adjacent hypotenuse segment:

$$
AC^2=AD\cdot AB,\qquad CB^2=DB\cdot AB.
$$

![[assets/geometry_2-right-triangle-leg-mean.svg|Right triangle leg mean]]

Reconstructed diagram: each leg pairs with its adjacent segment on the hypotenuse.

## 9.4 Tangent ratio

For an acute angle in a right triangle:

$$
\tan\theta=\frac{\text{opposite}}{\text{adjacent}}.
$$

## 9.5 Sine and cosine ratios

$$
\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}},
\qquad
\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}}.
$$

## 9.6 Solving right triangles

To **solve a triangle** means to find every side length and angle measure. The source reminder is “Using Inverse”: use inverse trigonometric functions to recover acute angle measures from ratios.

## 9.7 Laws of sines and cosines

Use lowercase $a,b,c$ for side lengths opposite angles $A,B,C$.

**Area of a triangle:**

$$
K=\frac12bc\sin A=\frac12ac\sin B=\frac12ab\sin C.
$$

**Law of Sines:**

$$
\frac{\sin A}{a}=\frac{\sin B}{b}=\frac{\sin C}{c},
\qquad
\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}.
$$

**Law of Cosines:**

$$
\begin{aligned}
a^2&=b^2+c^2-2bc\cos A,\\
b^2&=a^2+c^2-2ac\cos B,\\
c^2&=a^2+b^2-2ab\cos C.
\end{aligned}
$$

## 10.1 Lines and segments associated with circles

The original sheet ends with these core definitions:

- **Chord:** a segment whose endpoints lie on a circle.
- **Diameter:** a chord containing the center of the circle.
- **Secant:** a line intersecting a circle at two points.
- **Tangent:** a line in the circle's plane intersecting the circle at exactly one point, the **point of tangency**.
- **Tangent rays and segments:** the tangent ray $\overrightarrow{AB}$ and tangent segment $\overline{AB}$ are also called tangents.
- **Tangent segments:** segments joining a point outside a circle to its points of tangency.
