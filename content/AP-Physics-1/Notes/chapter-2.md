# Chapter 2 — One-dimensional motion

[[index|Physics notes]] · [[chapter-3|Next: vectors and projectile motion]]

> [!note] Reviewed transcription
> Reviewed against the complete one-page [[chapter-2.pdf|original notes]]. Several equations already have broken symbols in the PDF; standard notation is used below. The calculation in the worked example is readable, but its separate “Given” acceleration line is not.

## 2-1: Reference frames and displacement

A **reference frame** is the perspective used to describe motion. On a train moving at 50 mph, a person sitting still moves at 50 mph relative to the Earth, but is at rest relative to the train.

**Displacement** is the change from starting position to ending position:

$$
\Delta x=x_f-x_i.
$$

Vectors have magnitude and direction. $\Delta$ means “change in.”

> [!correction] Position and distance
> The original labels displacement “distance traveled − starting distance.” Use **final position − initial position** instead. Total distance traveled includes the entire path and need not equal the magnitude of displacement.

## 2-2: Average velocity

**Speed** describes how far an object travels in a time interval, regardless of direction:

$$
\text{average speed}=\frac{\text{total distance traveled}}{t_f-t_i}.
$$

**Average velocity** uses displacement:

$$
\bar v=\frac{\Delta x}{\Delta t}=\frac{x_f-x_i}{t_f-t_i}.
$$

Speed is nonnegative. Velocity includes direction as well as magnitude; in one dimension its sign indicates direction.

## 2-3: Instantaneous velocity

Instantaneous velocity is the limit of average velocity over an increasingly short time interval:

$$
v=\lim_{\Delta t\to0}\frac{\Delta x}{\Delta t}.
$$

Instantaneous speed is the magnitude of instantaneous velocity. An object can have approximately constant velocity over a sufficiently short interval.

## 2-4: Acceleration

$$
\bar a=\frac{\Delta v}{\Delta t}=\frac{v_f-v_i}{t_f-t_i},
\qquad
 a=\lim_{\Delta t\to0}\frac{\Delta v}{\Delta t}.
$$

Acceleration tells how quickly velocity changes; velocity tells how quickly position changes.

**Deceleration** means that speed is decreasing. It does not necessarily mean acceleration is negative: an object slows when velocity and acceleration point in opposite directions.

## 2-5: Motion with constant acceleration

Let $t$ mean elapsed time, measured from the initial instant. The original reminder distinguishes the instant when a stopwatch starts from total elapsed time $t_f-t_i$.

| Find | Equation |
| --- | --- |
| Acceleration | $a=(v-v_0)/t$ |
| Final velocity | $v=v_0+at$ |
| Final position | $x=x_0+v_0t+\frac12at^2$ |
| Velocity without time | $v^2=v_0^2+2a(x-x_0)$ |
| Average velocity | $\bar v=(v_0+v)/2$ |

The variables are initial velocity $v_0$, final velocity $v$, displacement $\Delta x$, acceleration $a$, and elapsed time $t$. With enough independent information (often three of these quantities), choose the relevant equations to find the others.

### Original worked example

The object starts from rest, $v_0=0$, and $t=6.0\,\mathrm{s}$. The written substitution is:

$$
v=\left(4.0\,\frac{\mathrm m}{\mathrm{s}^2}\right)(6.0\,\mathrm s)
=24\,\frac{\mathrm m}{\mathrm s}.
$$

> [!warning] Source limitation
> The separate “Given: $a=\dots$” line has corrupted characters. The $4.0$ value above comes from the legible calculation, not a reconstruction of that line.

## 2-7: Falling objects

Without air resistance, objects near Earth's surface fall with approximately the same acceleration regardless of weight, size, or shape. **Free fall** means gravity is the only force acting.

The magnitude is $g\approx9.8\,\mathrm{m/s^2}$; its sign depends on the coordinate direction chosen.

## 2-8: Graphical analysis

A sketch is approximate; a graph is precise. Conventionally, the horizontal axis is the independent variable and the vertical axis the dependent variable.

For position versus time:

- Constant position: $v=0$, so $a=0$.
- A straight sloped line: constant velocity, so $a=0$.
- A curved line: the slope, and therefore velocity, changes.

Velocity changes if displacement per unit time changes or direction changes. Acceleration describes that velocity change.

For a velocity–time graph, acceleration is the slope. The original “linearizing graphs” reminder lists horizontal axis $t^2$ and vertical axis $v$.

> [!correction] Linearization depends on the relation
> For **constant acceleration**, $v=v_0+at$ is linear against $t$, not generally against $t^2$. Position is linear against $t^2$ when $v_0=0$. The original axis reminder should not be applied to every motion graph. See [OpenStax: constant-acceleration motion](https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration).
