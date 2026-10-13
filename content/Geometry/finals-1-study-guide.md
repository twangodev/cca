---
title: "Finals 1 Study Guide"
---

# Finals 1 Study Guide

Chapters 1–5 · Geometry

Related: [[c1-review-hw|Chapter 1 Review Homework]] · [[cheat-sheet|Chapters 6–10 Cheat Sheet]] · [Original study guide PDF](finals-1-study-guide.pdf)

This guide reorganizes the complete 21-page personal study guide by chapter and lesson. The source's textbook theorem numbers, construction steps, and proof references are retained. Corrections to the original notes are labeled where they change mathematical meaning. Bare numbering without content has been omitted.

The construction and theorem diagrams below are schematic: their drawn sizes do not supply measurements. The point-to-line distance graph uses the stated coordinates exactly.

## Chapter 1: Basics of Geometry

### 1.1 Points, lines, and planes

The basic **undefined terms** are:

- **Point:** has no dimension; represented by a dot.
- **Line:** has one dimension and extends without end in both directions; a drawing uses two arrowheads.
- **Plane:** has two dimensions and extends without end; a drawing resembles a flat floor or wall.

**Defined terms:**

- **Segment $\overline{AB}$:** endpoints $A$ and $B$ and all points between them. $\overline{AB}$ and $\overline{BA}$ name the same segment.
- **Ray $\overrightarrow{AB}$:** endpoint $A$, point $B$, and all points beyond $B$ on that side of $A$.
- **Opposite rays:** rays with a common endpoint that extend in opposite directions along the same line.
- **Collinear points:** lie on the same line.
- **Coplanar points:** lie in the same plane.
- **Intersection:** the set of points that figures have in common.

### 1.2 Measuring and constructing segments

The **Ruler Postulate** lets points on a line be matched with real-number coordinates. The distance between two such points is $|x_2-x_1|$. On a vertical coordinate line, use the difference of the $y$-coordinates instead.

The **Segment Addition Postulate** gives $AB+BC=AC$ when $B$ is between $A$ and $C$. Conversely, for distinct collinear points, that equality establishes that $B$ is between $A$ and $C$.

**Congruent segments** have equal lengths.

To copy $\overline{AB}$:

1. Draw a line segment longer than $\overline{AB}$ and label point $C$ on it.
2. Set the compass width to $AB$.
3. Place the compass at $C$ and mark $D$ on the new segment. Then $CD=AB$.

![[assets/geometry_1-copying-a-segment.svg]]

*The compass transfers the length $AB$ to $CD$.*

### 1.3 Midpoint and distance formulas

A **midpoint** divides a segment into two congruent segments. A **segment bisector** is a point, ray, line, segment, or plane that intersects a segment at its midpoint.

For endpoints $(x_1,y_1)$ and $(x_2,y_2)$:

$$
M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right),
\qquad d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$

The source's folding construction:

1. Draw $\overline{AB}$ on paper.
2. Fold the paper so that $B$ lies on top of $A$.
3. Label the midpoint $M$ at the fold's intersection with the segment. Compare $AM$, $MB$, and $AB$: $AM=MB=\frac12AB$.

![[assets/geometry_1-folding-a-segment-bisector.svg]]

*The fold passes through $M$, with $AM=MB$.*

### 1.4 Perimeter and area in the coordinate plane

A **polygon** is a closed plane figure formed by three or more line segments, joined only at their endpoints. A **convex** polygon has no line containing one of its sides that also passes through the polygon's interior. A **concave** polygon is not convex.

> [!correction] Polygon definition
> The original says “$>3$ line segments,” which would exclude triangles. The minimum is **three**.

| Figure | Perimeter | Area |
| --- | --- | --- |
| Triangle | $a+b+c$ | $\frac12bh$ |
| Square | $4s$ | $s^2$ |
| Rectangle | $2l+2w$ | $lw$ |

The height $h$ of the triangle is perpendicular to the base $b$. Coordinate distances supply the side lengths when needed.

### 1.5 Measuring and constructing angles

An **angle** consists of two rays with a common endpoint, the **vertex**. Its interior is the region between its sides; its exterior is outside that interior.

| Angle | Measure |
| --- | --- |
| Acute | $0^\circ<\theta<90^\circ$ |
| Right | $90^\circ$ |
| Obtuse | $90^\circ<\theta<180^\circ$ |
| Straight | $180^\circ$ |

> [!correction] Acute angle
> The original wording includes $0^\circ$. A zero angle is not acute; an acute angle has a strictly positive measure.

The **Protractor Postulate** matches rays on one side of a line with real numbers from $0$ to $180$ to measure angles.

### 1.6 Pairs of angles

- **Complementary angles:** their measures sum to $90^\circ$.
- **Supplementary angles:** their measures sum to $180^\circ$.
- **Adjacent angles:** share a vertex and a side, with no common interior points.
- **Linear pair:** adjacent angles whose noncommon sides are opposite rays.
- **Vertical angles:** nonadjacent angles formed by two intersecting lines; their sides form two pairs of opposite rays.

## Chapter 2: Reasoning and proofs

### 2.1 Conditional statements

| Form | Symbolic statement |
| --- | --- |
| Conditional | $p\to q$ |
| Converse | $q\to p$ |
| Inverse | $\neg p\to\neg q$ |
| Contrapositive | $\neg q\to\neg p$ |

A **biconditional** uses “if and only if” and combines a conditional with its converse.

> [!correction] Inverse versus contrapositive
> The original words say “negating both” for the inverse, but its written symbols are $\neg q\to\neg p$. Those symbols describe the **contrapositive**. The inverse keeps the order and negates both parts: $\neg p\to\neg q$. See the [publisher's conditional statements lesson](https://static.bigideasmath.com/protected/content/ipe/fl23/fl23_geometry_ipe_02_01.pdf).

The four source truth tables are combined below. Here T means true and F means false.

| $p$ | $q$ | $\neg p$ | $\neg q$ | $p\to q$ | $q\to p$ | $\neg p\to\neg q$ | $\neg q\to\neg p$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T | T | F | F | T | T | T | T |
| T | F | F | T | F | T | T | F |
| F | T | T | F | T | F | F | T |
| F | F | T | T | T | T | T | T |

**Perpendicular lines** intersect to form a right angle.

### 2.2 Inductive and deductive reasoning

- **Conjecture:** an unproven statement based on observations.
- **Inductive reasoning:** looking for patterns and making conjectures.
- **Counterexample:** a specific case in which a conjecture fails.
- **Deductive reasoning:** using facts, definitions, accepted properties, and laws of logic to establish a statement.

**Law of Detachment:** if $p\to q$ is true and $p$ is true, then $q$ is true.

**Law of Syllogism:** if $p\to q$ and $q\to r$ are true, then $p\to r$ is true.

### 2.3 Postulates and diagrams

| Number | Postulate |
| --- | --- |
| 2.1 Two Point | Exactly one line passes through two distinct points. |
| 2.2 Line-Point | A line contains at least two points. |
| 2.3 Line Intersection | Two distinct intersecting lines meet in exactly one point. |
| 2.4 Three Point | Exactly one plane passes through three noncollinear points. |
| 2.5 Plane-Point | A plane contains at least three noncollinear points. |
| 2.6 Plane-Line | If two points lie in a plane, the line containing them lies in the plane. |
| 2.7 Plane Intersection | The intersection of two distinct intersecting planes is a line. |

The original examples name the line through $A,B$ as $\ell$; the intersection of $m,n$ as $C$; the plane through $D,E,F$ as $R$; and the intersection of planes $S,T$ as $\ell$.

![[assets/geometry_1-point-line-plane-postulates.svg]]

*The named points, lines, and planes illustrate the postulates in the table.*

### 2.4 Algebraic reasoning

**Distributive property:**

$$
a(b+c)=ab+ac,\qquad a(b-c)=ab-ac.
$$

| Property | Real numbers | Segment lengths | Angle measures |
| --- | --- | --- | --- |
| Reflexive | $a=a$ | $AB=AB$ | $m\angle A=m\angle A$ |
| Symmetric | $a=b\Rightarrow b=a$ | $AB=CD\Rightarrow CD=AB$ | $m\angle A=m\angle B\Rightarrow m\angle B=m\angle A$ |
| Transitive | $a=b$ and $b=c\Rightarrow a=c$ | $AB=CD$ and $CD=EF\Rightarrow AB=EF$ | $m\angle A=m\angle B$ and $m\angle B=m\angle C\Rightarrow m\angle A=m\angle C$ |

### 2.5 Proving statements about segments and angles

- **Proof:** a logical argument using deductive reasoning to show that a statement is true.
- **Two-column proof:** numbered statements paired with their reasons in a logical order.
- **Theorem:** a statement that can be proved.

### 2.6 Proving geometric relationships

| Result | Statement | Source proof reference |
| --- | --- | --- |
| Right Angles Theorem | All right angles are congruent. | Not given in the notes |
| 2.4 Congruent Supplements | Angles supplementary to the same angle, or to congruent angles, are congruent. | Example 2, p. 107; Exercise 20, p. 113 |
| 2.5 Congruent Complements | Angles complementary to the same angle, or to congruent angles, are congruent. | Exercise 19, p. 112; Exercise 22, p. 113 |
| 2.6 Vertical Angles Congruence | Vertical angles are congruent. | Example 3, p. 108 |
| Postulate 2.8 Linear Pair | Angles forming a linear pair are supplementary. | Not given in the notes |

The source examples give $\angle1\cong\angle3$ for congruent supplements, $\angle4\cong\angle6$ for congruent complements, $\angle1\cong\angle3$ and $\angle2\cong\angle4$ for vertical angles, and $m\angle1+m\angle2=180^\circ$ for a linear pair.

#### Three proof formats: symmetry of angle congruence

Given $\angle1\cong\angle2$, prove $\angle2\cong\angle1$ (Theorem 2.2).

| Statement | Reason |
| --- | --- |
| $\angle1\cong\angle2$ | Given |
| $m\angle1=m\angle2$ | Definition of congruent angles |
| $m\angle2=m\angle1$ | Symmetric Property of Equality |
| $\angle2\cong\angle1$ | Definition of congruent angles |

A **flowchart proof** puts these same four statements in connected boxes, with the reasons below each box.

$$
\begin{aligned}
\angle1\cong\angle2
&\Longrightarrow m\angle1=m\angle2,\\
m\angle2=m\angle1
&\Longrightarrow\angle2\cong\angle1.
\end{aligned}
$$

The equality on the second line follows from the Symmetric Property of Equality; the arrows use the definition of congruent angles.

A **paragraph proof** expresses the same reasoning in prose: the given angle congruence gives equality of measures; symmetry reverses that equality; the definition of congruent angles gives the desired conclusion.

## Chapter 3: Parallel and perpendicular lines

### 3.1 Pairs of lines and angles

- **Parallel lines:** coplanar lines that do not intersect.
- **Skew lines:** noncoplanar lines that do not intersect.
- **Parallel planes:** planes that do not intersect.

A **transversal** intersects two or more lines. The source's angle-pair examples are:

| Pair | Position | Diagram example |
| --- | --- | --- |
| Corresponding | Same relative position at each intersection | $\angle2,\angle6$ |
| Alternate interior | Between the lines, on opposite sides of the transversal | $\angle4,\angle5$ |
| Alternate exterior | Outside the lines, on opposite sides of the transversal | $\angle1,\angle8$ |
| Consecutive interior | Between the lines, on the same side of the transversal | $\angle3,\angle5$ |

![[assets/geometry_1-transversal-angle-pairs.svg]]

*Angle-pair names depend on position; these lines are not assumed parallel.*

**Parallel Postulate 3.1:** through a point not on a line, exactly one line is parallel to that line.

**Perpendicular Postulate 3.2:** in a plane, through a point not on a line, exactly one line is perpendicular to that line.

### 3.2 Parallel lines and transversals

When two parallel lines are cut by a transversal:

| Theorem | Relationship | Source examples and proof reference |
| --- | --- | --- |
| 3.1 Corresponding Angles | Corresponding angles are congruent. | $\angle2\cong\angle6$, $\angle3\cong\angle7$; Exercise 36, p. 180 |
| 3.2 Alternate Interior Angles | Alternate interior angles are congruent. | $\angle3\cong\angle6$, $\angle4\cong\angle5$; Example 4, p. 134 |
| 3.3 Alternate Exterior Angles | Alternate exterior angles are congruent. | $\angle1\cong\angle8$, $\angle2\cong\angle7$; Exercise 15, p. 136 |
| 3.4 Consecutive Interior Angles | Consecutive interior angles are supplementary. | $\angle3,\angle5$ and $\angle4,\angle6$; Exercise 16, p. 136 |

The angle numbers refer to the source's textbook diagrams, whose labeling varies between examples.

### 3.3 Proofs with parallel lines

For two lines cut by a transversal, each condition below proves that the lines are parallel:

| Converse | Condition | Source proof reference |
| --- | --- | --- |
| 3.5 Corresponding Angles Converse | Corresponding angles are congruent. | Exercise 36, p. 180 |
| 3.6 Alternate Interior Angles Converse | Alternate interior angles are congruent. | Example 2, p. 140 |
| 3.7 Alternate Exterior Angles Converse | Alternate exterior angles are congruent. | Exercise 11, p. 142 |
| 3.8 Consecutive Interior Angles Converse | Consecutive interior angles are supplementary. | Exercise 12, p. 142 |

**Theorem 3.9, Transitive Property of Parallel Lines:** coplanar lines parallel to the same line are parallel to each other. The source writes $p\parallel q$ and $q\parallel r$, so $p\parallel r$. Proof references: Exercise 39, p. 144; Exercise 48, p. 162.

#### Construct a parallel line through $P$

1. Draw point $P$ and line $m$. Choose $Q$ on $m$ and draw $\overline{QP}$.
2. Draw an arc centered at $Q$ crossing $QP$ and $m$, and label the intersections $A,B$. With the same compass setting, draw an arc centered at $P$ and label its intersection with $QP$ as $C$.
3. Measure the chord $AB$. With that compass setting and center $C$, mark the intersection $D$ on the arc around $P$.
4. Draw line $PD$. The copied corresponding angles make $PD\parallel m$.

![[assets/geometry_1-constructing-parallel-lines.svg]]

*Copying chord $AB$ to $CD$ copies the corresponding angle, giving $PD\parallel m$.*

### 3.4 Proofs with perpendicular lines

The **distance from a point to a line** is the length of the perpendicular segment from the point to the line.

The source diagram has $A(-3,3)$, $B(-1,-3)$, $D(2,0)$, and $C(1,-1)$. The perpendicular segment $AC$ measures the distance **from $A$ to line $BD$**.

![[assets/geometry_1-point-to-line-distance.svg]]

*The perpendicular segment $AC$ meets line $BD$ at $C(1,-1)$.*

> [!correction] Distance description
> The source says “the length of $AC$ is the distance from $BD$.” A point must be specified: it is the distance **from $A$ to line $BD$**.

#### Construct a perpendicular from $P$ to line $m$

1. Center a compass at $P$ and draw an arc intersecting $m$ twice, at $A,B$.
2. Draw equal-radius arcs centered at $A,B$ that intersect at $Q$ on the opposite side of $m$ from $P$.
3. Draw line $PQ$; it is perpendicular to $m$.

![[assets/geometry_1-constructing-a-perpendicular.svg]]

*Equal-radius arcs meet at $Q$; line $PQ$ is perpendicular to $m$.*

#### Construct the perpendicular bisector of $\overline{AB}$

1. Center a compass at $A$ with a radius greater than half of $AB$, and draw an arc.
2. Keep that radius and draw an arc centered at $B$. The two arcs meet above and below the segment.
3. Draw the line through both intersections. It is perpendicular to $AB$ and crosses it at midpoint $M$, so $AM=MB$.

![[assets/geometry_1-constructing-a-perpendicular-bisector.svg]]

*The two compass-arc intersections determine the perpendicular bisector through $M$.*

| Theorem | Statement | Source proof reference |
| --- | --- | --- |
| 3.10 Linear Pair Perpendicular | Lines forming a linear pair of congruent angles are perpendicular. | Exercise 13, p. 153 |
| 3.11 Perpendicular Transversal | In a plane, a transversal perpendicular to one of two parallel lines is perpendicular to the other. | Example 2 and Question 2, p. 150 |
| 3.12 Lines Perpendicular to a Transversal | In a plane, lines perpendicular to the same line are parallel. | Exercise 14, p. 153; Exercise 47, p. 162 |

Source examples: $\angle1\cong\angle2\Rightarrow g\perp h$; $h\parallel k$ and $j\perp h\Rightarrow j\perp k$; $m\perp p$ and $n\perp p\Rightarrow m\parallel n$.

### 3.5 Equations of parallel and perpendicular lines

#### Partition a directed segment

To divide the directed segment from $A$ to $B$ in ratio $a:b$:

1. Add the ratio parts: $a+b$.
2. Use the fraction $\frac{a}{a+b}$ of the directed distance from the first point.
3. Find the horizontal run and vertical rise separately.
4. Multiply both by that fraction.
5. Add the scaled run to the first $x$-coordinate and the scaled rise to the first $y$-coordinate.

This is the source's procedure written with explicit ratio notation:

$$
P=A+\frac{a}{a+b}(B-A).
$$

Theorems **3.13** and **3.14**:

- Distinct nonvertical lines are parallel exactly when their slopes are equal. Any two distinct vertical lines are parallel. Source proof: p. 439; Exercise 41, p. 444.
- Two nonvertical lines are perpendicular exactly when $m_1m_2=-1$. Horizontal and vertical lines are perpendicular. Source proof: p. 440; Exercise 42, p. 444.

## Chapter 4: Transformations

### 4.1 Translations

A **vector** has an initial point $P$ and a terminal point $Q$. Its component form records its horizontal and vertical components. The source example moves **5 units right and 3 units up**, so $\overrightarrow{PQ}=\langle5,3\rangle$.

![[assets/geometry_1-translation-vector.svg]]

*The vector has horizontal component $5$ and vertical component $3$.*

A **translation** moves every point the same distance in the same direction:

$$
(x,y)\mapsto(x+a,y+b).
$$

For images $P',Q'$, $PP'=QQ'$ and the directed displacement segments are parallel or collinear.

![[assets/geometry_1-translation-of-a-figure.svg]]

*Both endpoints move by the same vector $\langle a,b\rangle$.*

**Translation Postulate 4.1:** a translation is a rigid motion.

**Composition Theorem 4.1:** a composition of two or more rigid motions is a rigid motion. Source proof: Exercise 35, p. 180.

### 4.2 Reflections

A **reflection** uses a line as a mirror.

| Mirror | Coordinate rule |
| --- | --- |
| $x$-axis | $(a,b)\mapsto(a,-b)$ |
| $y$-axis | $(a,b)\mapsto(-a,b)$ |
| $y=x$ | $(a,b)\mapsto(b,a)$ |
| $y=-x$ | $(a,b)\mapsto(-b,-a)$ |

**Reflection Postulate 4.2:** a reflection is a rigid motion.

A figure has **line symmetry** if a reflection maps it onto itself. The mirror line is its **line of symmetry**.

#### Find a shortest route via a line

Reflect $B$ across line $m$ to obtain $B'$. Draw $AB'$ and let $C$ be its intersection with $m$. Since $BC=B'C$, the route length $AC+BC$ equals $AC+B'C=AB'$. The straight segment $AB'$ gives the minimum, so park at $C$ to minimize the combined distance both people walk.

![[assets/geometry_1-minimum-distance-by-reflection.svg]]

*The reflected point $B'$ makes the shortest broken route $AC+CB$ equal to the straight length $AB'$.*

### 4.3 Rotations

A **rotation** turns a figure around a fixed **center of rotation**. Its angle is formed by rays from the center to a point and its image.

Counterclockwise rotations about the origin:

| Angle | Rule |
| --- | --- |
| $90^\circ$ | $(a,b)\mapsto(-b,a)$ |
| $180^\circ$ | $(a,b)\mapsto(-a,-b)$ |
| $270^\circ$ | $(a,b)\mapsto(b,-a)$ |

![[assets/geometry_1-rotation-coordinate-rules.svg]]

*The four symbolic points show the coordinate rules for counterclockwise rotation about the origin.*

**Rotation Postulate 4.3:** a rotation is a rigid motion.

### 4.4 Congruence and transformations

**Congruent figures** can be mapped onto each other by a rigid motion or a composition of rigid motions. A **congruence transformation** is another name for such a motion or composition.

**Theorem 4.2, Reflections in Parallel Lines:** reflection in $k$, followed by reflection in parallel line $m$, is a translation perpendicular to both lines through twice their separation. If their distance is $d$, then $AA''=2d$. Source proof: Exercise 31, p. 206.

![[assets/geometry_1-reflections-in-parallel-lines.svg]]

*Reflecting first in $k$, then in $m$, moves each point by $2d$ perpendicular to the mirrors.*

**Theorem 4.3, Reflections in Intersecting Lines:** reflection in $k$, followed by reflection in $m$ intersecting $k$ at $P$, is a rotation about $P$. The angle of rotation is twice the angle between the lines, with its direction determined by the order of reflections. The source diagram writes $m\angle BPB''=2x^\circ$. Source proof: Exercise 31, p. 250.

![[assets/geometry_1-reflections-in-intersecting-lines.svg]]

*Reflecting first in $k$, then in $m$, rotates $B$ to $B''$ about $P$ through $2x^\circ$.*

### 4.5 Dilations

A **dilation** enlarges or reduces a figure relative to a **center of dilation**. The **scale factor** is the ratio of corresponding image and preimage lengths.

For a dilation centered at the origin:

$$
(x,y)\mapsto(kx,ky).
$$

The source construction uses scale factor $2$:

1. Draw $\triangle PQR$ and choose a center $C$ outside the triangle. Draw rays from $C$ through the vertices.
2. On ray $CP$, locate $P'$ with $CP'=2CP$. Locate $Q',R'$ the same way.
3. Connect $P',Q',R'$.

![[assets/geometry_1-constructing-a-dilation.svg]]

*The image vertices lie on the same rays from $C$, at twice their original distances.*

### 4.6 Similarity and transformations

A **similarity transformation** is a dilation or a composition of rigid motions and dilations. **Similar figures** have the same shape, though their sizes may differ.

## Chapter 5: Congruent triangles

### 5.1 Angles of triangles

| By sides | Meaning |
| --- | --- |
| Scalene | No congruent sides |
| Isosceles | At least two congruent sides |
| Equilateral | Three congruent sides |

| By angles | Meaning |
| --- | --- |
| Acute | Three acute angles |
| Right | One right angle |
| Obtuse | One obtuse angle |
| Equiangular | Three congruent angles |

**Interior angles** are the three angles inside the triangle. An **exterior angle** forms a linear pair with the interior angle at that vertex.

![[assets/geometry_1-triangle-interior-exterior-angles.svg]]

*Each exterior angle forms a linear pair with its adjacent interior angle.*

| Result | Statement | Source proof reference |
| --- | --- | --- |
| 5.1 Triangle Sum | $m\angle A+m\angle B+m\angle C=180^\circ$ | p. 234; Exercise 53, p. 238 |
| 5.2 Exterior Angle | An exterior angle equals the sum of the two nonadjacent interior angles; source example $m\angle1=m\angle A+m\angle B$. | Exercise 42, p. 237 |
| Corollary 5.1 | The acute angles of a right triangle are complementary. | Exercise 41, p. 237 |

### 5.2 Congruent polygons

**Corresponding parts** are sides or angles matched by the congruence transformation. If all corresponding sides and angles are congruent, the polygons are congruent.

**Theorem 5.3, Properties of Triangle Congruence:**

- Reflexive: $\triangle ABC\cong\triangle ABC$.
- Symmetric: $\triangle ABC\cong\triangle DEF\Rightarrow\triangle DEF\cong\triangle ABC$.
- Transitive: $\triangle ABC\cong\triangle DEF$ and $\triangle DEF\cong\triangle JKL\Rightarrow\triangle ABC\cong\triangle JKL$.

Source proof reference: BigIdeasMath.com.

**Theorem 5.4, Third Angles:** if two corresponding pairs of angles of two triangles are congruent, then their third angles are congruent. Example: $\angle A\cong\angle D$ and $\angle B\cong\angle E$ give $\angle C\cong\angle F$. Source proof: Exercise 19, p. 244.

### 5.3 Triangle congruence by SAS

**Theorem 5.5, Side-Angle-Side:** two corresponding pairs of sides and the **included** angles determine congruent triangles. Source proof: p. 246.

The source example is $\overline{AB}\cong\overline{DE}$, $\angle A\cong\angle D$, and $\overline{AC}\cong\overline{DF}$, hence $\triangle ABC\cong\triangle DEF$.

To copy a triangle using SAS:

1. Construct $\overline{DE}\cong\overline{AB}$.
2. At $D$, with side $DE$, construct an angle congruent to $\angle A$.
3. On its other ray, mark $F$ with $DF=AC$.
4. Draw $\triangle DEF$. SAS proves it congruent to $\triangle ABC$.

![[assets/geometry_1-copying-a-triangle-sas.svg]]

*The construction copies two sides and their included angle; the third side completes $\triangle DEF$.*

### 5.4 Equilateral and isosceles triangles

| Result | Statement | Source proof reference |
| --- | --- | --- |
| 5.6 Base Angles | Congruent sides have congruent opposite angles. $\overline{AB}\cong\overline{AC}\Rightarrow\angle B\cong\angle C$. | p. 252 |
| 5.7 Base Angles Converse | Congruent angles have congruent opposite sides. $\angle B\cong\angle C\Rightarrow\overline{AB}\cong\overline{AC}$. | Exercise 27, p. 275 |
| Corollary 5.2 | An equilateral triangle is equiangular. | Exercise 37, p. 258; Exercise 10, p. 353 |
| Corollary 5.3 | An equiangular triangle is equilateral. | Exercise 39, p. 258 |

Construct an equilateral triangle:

1. Copy $\overline{AB}$.
2. Draw an arc centered at $A$ with radius $AB$.
3. Draw an arc centered at $B$ with radius $AB$, intersecting the first at $C$.
4. Connect $A,B,C$. Since $AB=AC$ and $AB=BC$, transitivity gives $AC=BC$, so the triangle is equilateral.

![[assets/geometry_1-constructing-an-equilateral-triangle.svg]]

*Both compass arcs have radius $AB$, giving $AB=AC=BC$.*

### 5.5 Triangle congruence by SSS and HL

**Theorem 5.8, Side-Side-Side:** three corresponding pairs of congruent sides determine congruent triangles.

The source example is $\overline{AB}\cong\overline{DE}$, $\overline{BC}\cong\overline{EF}$, and $\overline{AC}\cong\overline{DF}$, so $\triangle ABC\cong\triangle DEF$.

**Theorem 5.9, Hypotenuse-Leg:** right triangles with congruent hypotenuses and one pair of congruent corresponding legs are congruent. The source example uses $AB=DE$, $AC=DF$, and $m\angle C=m\angle F=90^\circ$. Source proof: Exercise 38, p. 470; BigIdeasMath.com.

To copy a triangle using SSS:

1. Construct $\overline{DE}\cong\overline{AB}$.
2. With center $D$ and radius $AC$, draw an arc.
3. With center $E$ and radius $BC$, draw an arc meeting it at $F$.
4. Draw $\triangle DEF$. SSS proves the triangles congruent.

![[assets/geometry_1-copying-a-triangle-sss.svg]]

*Arcs with radii $AC$ and $BC$ locate $F$ after copying $AB$ to $DE$.*

### 5.6 Triangle congruence by ASA and AAS

**Theorem 5.10, Angle-Side-Angle:** two corresponding pairs of congruent angles and their **included side** determine congruent triangles. Source example: $\angle A\cong\angle D$, $\overline{AC}\cong\overline{DF}$, and $\angle C\cong\angle F$. Source proof: p. 270.

**Theorem 5.11, Angle-Angle-Side:** two corresponding pairs of congruent angles and a corresponding **nonincluded side** determine congruent triangles. Source example: $\angle A\cong\angle D$, $\angle C\cong\angle F$, and $\overline{BC}\cong\overline{EF}$. Source proof: p. 271.

To copy a triangle using ASA:

1. Construct $\overline{DE}\cong\overline{AB}$.
2. At $D$, with side $DE$, copy $\angle A$.
3. At $E$, with side $ED$, copy $\angle B$.
4. Name the intersection of the two constructed rays $F$. ASA gives $\triangle ABC\cong\triangle DEF$.

![[assets/geometry_1-copying-a-triangle-asa.svg]]

*Copied endpoint angles meet at $F$ after copying the included side $AB$ to $DE$.*

The original's “Summary of all triangle congruence theorems” repeats this ASA construction rather than supplying a separate summary. The repeated construction is merged here. The covered criteria are SAS, SSS, HL, ASA, and AAS.

### 5.7 Using congruent triangles

The original says “Use corresponding parts to prove congruent triangles.” That can describe identifying the information needed for a congruence criterion. Once congruence is established, use **corresponding parts of congruent triangles are congruent (CPCTC)** to prove a corresponding side or angle congruent.

> [!correction] Order of a congruent-triangle argument
> Establish triangle congruence using a valid criterion before invoking CPCTC. Knowing only one pair of corresponding parts is congruent does not prove the triangles congruent.

The source's angle-copy construction:

1. To copy $\angle A$, draw a segment beginning at $D$. Draw an arc centered at $A$ intersecting the original angle's sides at $B,C$. With the same radius, draw an arc centered at $D$, meeting the new segment at $E$.
2. With center $E$ and radius $BC$, mark $F$ where it meets the arc centered at $D$.
3. Draw ray $DF$; the construction copies $\angle A$ as $\angle D$.

![[assets/geometry_1-copying-an-angle.svg]]

*Equal compass radii and matching chords $BC=EF$ produce congruent angles at $A$ and $D$.*

The source points to “Example 4” for the proof that $\angle D\cong\angle A$; that example itself is not included in the archive.

### 5.8 Coordinate proofs

Place geometric figures in a coordinate plane to prove a geometric statement. The notes suggest placing a useful vertex at the origin. The final definition in the original stops after the word “prove”; no missing example or conclusion has been invented.
