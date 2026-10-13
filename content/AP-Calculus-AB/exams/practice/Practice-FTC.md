# Fundamental theorem of calculus — exam practice

Reviewed against the single original page. [[../../assets/Practice-FTC.pdf|Printable worksheet and original work]]. Questions and original answers are kept separate. See also [[Practice-Integrals|Integral practice]].

## Questions

Find a general indefinite integral:

1. $\int(\cos x-2\sin x)\,dx$.
2. $\int x(1+2x^4)\,dx$.
3. $\int[x^2+1+1/(x^2+1)]\,dx$.

Use FTC part 1 to find the derivative:

4. $h(x)=\int_1^xt^2\sin t\,dt$.
5. $F(x)=\int_x^5\tan\theta\,d\theta$.
6. $y=\int_{e^{2x}}^0\sin^3t\,dt$.

Evaluate using FTC part 2 where applicable:

7. $\int_0^1x^2\,dx$.
8. $\int_{-4}^2 2/x^6\,dx$.
9. $\int_{-e^2}^{-e}3/x\,dx$.
10. $\int_{-1}^3|2x-x^2|\,dx$.

## Original student answers

1. $2\cos x+\sin x+C$.
2. Expand to $x+2x^5$; answer $x^2/2+x^6/3+C$. An earlier power is crossed out.
3. $x^3/3+x+\tan^{-1}x+C$.
4. Only $x^2$ is circled; no sine factor is written.
5. Reverse the integral limits: $-\int_5^x\tan\theta\,d\theta$; derivative $-\tan x$.
6. Reverse the limits to $-\int_0^{e^{2x}}\sin^3t\,dt$; derivative $-\sin^3(e^{2x})\,2e^{2x}$.
7. Antiderivative $x^3/3$, result $1/3$.
8. Earlier FTC substitution is crossed out; final answer $\infty$.
9. Antiderivative $3\ln|x|$, result $-3$.
10. Zeros at 0 and 2. The work splits the integral:

$$
\int_{-1}^0(-2x+x^2)\,dx+
\int_0^2(2x-x^2)\,dx+
\int_2^3(-2x+x^2)\,dx
=\frac43+\frac43+\frac43=4.
$$

The respective antiderivatives written are $-x^2+x^3/3$ and $x^2-x^3/3$.

## Review notes

> [!correction] Question 4
> FTC retains the entire integrand at the upper limit: $h'(x)=x^2\sin x$. The original $x^2$ omits $\sin x$.

> [!note] Question 8 is improper
> The integrand has a singularity at zero. Both positive one-sided improper integrals diverge, so the result is divergence to $+\infty$, not a finite FTC evaluation across zero. The student's final infinity is consistent with that behavior.

> [!note] Domain for question 5
> The derivative formula holds on intervals where the defining tangent integral exists; an integral crossing a tangent pole requires an improper-integral analysis.
