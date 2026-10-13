# Augmented matrix homework

[[Precalculus-Honors/assets/hw-augmented-matrix.jpg|Original page]]

Student solutions to three systems. See [[hw-inverse-matrices|the same systems solved with inverse matrices]]. Matrices below use row-reduction arrows; their entries are transcribed from the student work. A crossed-out trial matrix in question 3 is omitted.

## 1. Two variables

**System:** $x-2y=5$, $2x-3y=10$.

**Student work:**

$$
\left[\begin{array}{rr|r}1&-2&5\\2&-3&10\end{array}\right]
\longrightarrow\left[\begin{array}{rr|r}1&-2&5\\0&1&0\end{array}\right]
\longrightarrow\left[\begin{array}{rr|r}1&0&5\\0&1&0\end{array}\right].
$$

$$
\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}5\\0\end{bmatrix},\qquad(x,y)=(5,0).
$$

## 2. Three variables

**System:**

$$
x+y+z=-1,\qquad3x+5y+4z=2,\qquad3x+6y+5z=0.
$$

**Student work:**

$$
\left[\begin{array}{rrr|r}1&1&1&-1\\3&5&4&2\\3&6&5&0\end{array}\right]
\longrightarrow\left[\begin{array}{rrr|r}1&1&1&-1\\3&5&4&2\\0&1&1&-2\end{array}\right]
\longrightarrow\left[\begin{array}{rrr|r}1&0&0&1\\3&5&4&2\\0&1&1&-2\end{array}\right]
$$

$$
\longrightarrow\left[\begin{array}{rrr|r}1&0&0&1\\0&5&4&-1\\0&1&1&-2\end{array}\right]
\longrightarrow\left[\begin{array}{rrr|r}1&0&0&1\\0&1&0&7\\0&1&1&-2\end{array}\right]
\longrightarrow\left[\begin{array}{rrr|r}1&0&0&1\\0&1&0&7\\0&0&1&-9\end{array}\right].
$$

$$
(x,y,z)=(1,7,-9).
$$

## 3. Four variables

**System:**

$$
\begin{aligned}
a-2b-c-2d&=0,\\3a-5b-2c-3d&=1,\\2a-5b-2c-5d&=-1,\\-a+4b+4c+11d&=2.
\end{aligned}
$$

**Student work:**

$$
\left[\begin{array}{rrrr|r}1&-2&-1&-2&0\\3&-5&-2&-3&1\\2&-5&-2&-5&-1\\-1&4&4&11&2\end{array}\right]
\longrightarrow\left[\begin{array}{rrrr|r}1&-2&-1&-2&0\\0&1&1&3&1\\2&-5&-2&-5&-1\\-1&4&4&11&2\end{array}\right]
$$

$$
\longrightarrow\left[\begin{array}{rrrr|r}1&-2&-1&-2&0\\0&1&1&3&1\\0&-1&0&-1&-1\\-1&4&4&11&2\end{array}\right]
\longrightarrow\left[\begin{array}{rrrr|r}1&-2&-1&-2&0\\0&1&1&3&1\\0&-1&0&-1&-1\\0&2&3&9&2\end{array}\right]
$$

$$
\longrightarrow\left[\begin{array}{rrrr|r}1&-2&-1&-2&0\\0&1&1&3&1\\0&0&1&2&0\\0&2&3&9&2\end{array}\right]
\longrightarrow\left[\begin{array}{rrrr|r}1&0&1&4&2\\0&1&1&3&1\\0&0&1&2&0\\0&2&3&9&2\end{array}\right]
$$

$$
\longrightarrow\left[\begin{array}{rrrr|r}1&0&1&4&2\\0&1&1&3&1\\0&0&1&2&0\\0&0&1&3&0\end{array}\right]
\longrightarrow\left[\begin{array}{rrrr|r}1&0&0&2&2\\0&1&0&1&1\\0&0&1&2&0\\0&0&0&1&0\end{array}\right]
$$

$$
\longrightarrow\left[\begin{array}{rrrr|r}1&0&0&2&2\\0&1&0&1&1\\0&0&1&0&0\\0&0&0&1&0\end{array}\right]
\longrightarrow\left[\begin{array}{rrrr|r}1&0&0&0&2\\0&1&0&1&1\\0&0&1&0&0\\0&0&0&1&0\end{array}\right]
\longrightarrow\left[\begin{array}{rrrr|r}1&0&0&0&2\\0&1&0&0&1\\0&0&1&0&0\\0&0&0&1&0\end{array}\right].
$$

$$
(a,b,c,d)=(2,1,0,0).
$$
