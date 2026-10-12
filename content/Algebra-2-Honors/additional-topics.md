# Ellipses, Hyperbolas, and Translated Conics

Conic sections arise from intersecting a plane with a double-napped cone. The notes below combine the additional-topic diagrams and the corresponding final-review tables.

## Ellipses

An ellipse has a constant **sum** of distances to two foci. Let $a>b>0$ denote the semimajor and semiminor lengths; $c^2=a^2-b^2$.

![[assets/ellipse-horizontal.jpg|Ellipse with horizontal major axis]]
![[assets/ellipse-vertical.jpg|Ellipse with vertical major axis]]

| Orientation | Equation | Vertices | Co-vertices | Foci |
| --- | --- | --- | --- | --- |
| Horizontal | $x^2/a^2+y^2/b^2=1$ | $(\pm a,0)$ | $(0,\pm b)$ | $(\pm c,0)$ |
| Vertical | $x^2/b^2+y^2/a^2=1$ | $(0,\pm a)$ | $(\pm b,0)$ | $(0,\pm c)$ |

The major axis joins the vertices; the minor axis joins the co-vertices. In these standard forms the larger denominator identifies the major-axis direction.

## Hyperbolas

A hyperbola has a constant **absolute difference** of distances to two foci. Its transverse axis joins the vertices. Let $a,b>0$; $c^2=a^2+b^2$.

![[assets/hyperbola-horizontal.jpg|Hyperbola with horizontal transverse axis]]
![[assets/hyperbola-vertical.jpg|Hyperbola with vertical transverse axis]]

| Orientation | Equation | Vertices | Foci | Asymptotes |
| --- | --- | --- | --- | --- |
| Horizontal | $x^2/a^2-y^2/b^2=1$ | $(\pm a,0)$ | $(\pm c,0)$ | $y=\pm(b/a)x$ |
| Vertical | $y^2/a^2-x^2/b^2=1$ | $(0,\pm a)$ | $(0,\pm c)$ | $y=\pm(a/b)x$ |

The positive squared term identifies the transverse-axis direction after writing the equation with right-hand side $1$.

## Translation to center or vertex (h, k)

Replace $x$ by $x-h$ and $y$ by $y-k$.

| Conic | Horizontal axis | Vertical axis |
| --- | --- | --- |
| Circle | $(x-h)^2+(y-k)^2=r^2$ | Same equation |
| Parabola | $(y-k)^2=4p(x-h)$ | $(x-h)^2=4p(y-k)$ |
| Ellipse | $(x-h)^2/a^2+(y-k)^2/b^2=1$ | $(x-h)^2/b^2+(y-k)^2/a^2=1$ |
| Hyperbola | $(x-h)^2/a^2-(y-k)^2/b^2=1$ | $(y-k)^2/a^2-(x-h)^2/b^2=1$ |

For parabolas, $(h,k)$ is the vertex and $p\ne0$ determines the direction and vertex-to-focus distance. For the other listed standard forms it is the center.

> [!warning] Correction to the additional-topic table
> The original vertical-parabola cell repeats the horizontal equation. A vertical parabola uses **$(x-h)^2=4p(y-k)$**.

## Classification

For $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$, inspect $B^2-4AC$:

| Discriminant | Nondegenerate conic type |
| --- | --- |
| Negative | Ellipse, including a circle when $B=0$ and $A=C\ne0$ |
| Zero | Parabola |
| Positive | Hyperbola |

The discriminant alone does not establish a real, nondegenerate curve: the equation can instead describe a point, lines, or no real points. Complete squares or otherwise inspect the full equation.

Related: [[lectures/polynomial-methods|Completing the square]], [[lectures/transformations|Translations]], and [[final-notes|Final review]].
