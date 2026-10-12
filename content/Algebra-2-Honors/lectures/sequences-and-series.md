# Sequences and Series

A **sequence** is an ordered list of terms, indexed by position. Its domain is the set of allowed indices and its range is the set of term values. A **series** adds sequence terms.

## Summation notation

In $\sum_{i=m}^{n}a_i$, $i$ is the index, $m$ is the lower limit, $n$ is the upper limit, and $a_i$ gives the term being added.

$$
\sum_{i=1}^{n}1=n,\qquad
\sum_{i=1}^{n}i=\frac{n(n+1)}2,\qquad
\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6.
$$

## Arithmetic sequences

The consecutive difference $d=a_{n+1}-a_n$ is constant.

$$
a_n=a_1+(n-1)d,\qquad a_n=a_{n-1}+d\quad(n\ge2).
$$

The sum of the first $n$ terms is

$$
S_n=\frac{n(a_1+a_n)}2.
$$

## Geometric sequences

The consecutive ratio $r=a_{n+1}/a_n$ is constant wherever this ratio is defined.

$$
a_n=a_1r^{n-1},\qquad a_n=ra_{n-1}\quad(n\ge2).
$$

For $r\ne1$,

$$
S_n=a_1\frac{1-r^n}{1-r}.
$$

If $r=1$, then $S_n=na_1$. For an infinite geometric series with $|r|<1$,

$$
S=\frac{a_1}{1-r}.
$$

A **partial sum** adds a finite initial segment of an infinite series.
An **explicit rule** gives a term from its index; a **recursive rule** gives it from previous terms and must include initial values.

> [!note] Review corrections
> The recursive geometric rule uses $a_{n-1}$, not $a_n-1$. Adding geometric terms produces a geometric **series**, not another definition of a sequence. Recursive rules require starting values as well as a recurrence.

Related: [[probability|Binomial coefficients]], [[../notes|Course notes]], and [[../final-notes|Final review]].
