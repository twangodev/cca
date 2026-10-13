# Homework 1.4: Secant slopes and instantaneous rates

Original completed source: [HW1.4.pdf](../assets/HW1.4.pdf).

These two handwritten pages contain answers and calculations, rather than the textbook's full questions. Numbering follows the submitted work. Missing prompts and tables have not been reconstructed.

## 2. Heart-rate estimates

**Original computations:**

| Part | Calculation | Written answer |
| --- | --- | --- |
| a | $(2948-2530)/(42-36)$ | $69.667$ bpm |
| b | $(2948-2661)/(42-38)$ | $71.75$ bpm |
| c | $(2948-2806)/(42-40)$ | $71$ bpm |
| d | $(3080-2948)/(44-42)$ | $66$ bpm |

**Original comment:** “Patient's heartrate decreases after 42 minutes pretty steeply. Something could be going on.” The final estimate after $t=42$ is “around 66 bpm?”

> [!note] Missing context
> The cumulative-measurement table and exact question are absent. The quotients are transcribed faithfully; the comment describes the estimated heart rate, while the listed cumulative numbers themselves continue increasing.

## 4. Cosine secants and tangent

The written function is $f(x)=\cos(\pi x)$.

### (a) Secant slopes

| Subpart | Quotient | Original answer |
| --- | --- | --- |
| i | $[f(0.5)-f(0)]/(0.5-0)$ | $-2$ |
| ii | $[f(0.5)-f(0.4)]/(0.5-0.4)$ | $-3.090169$ |
| iii | $[f(0.5)-f(0.49)]/(0.5-0.49)$ | $-3.141075$ |
| iv | $[f(0.5)-f(0.499)]/(0.5-0.499)$ | $-3.141587$ |
| v | $[f(1)-f(0.5)]/(1-0.5)$ | $-2$ |
| vi | $[f(0.6)-f(0.5)]/(0.6-0.5)$ | $-3.090169$ |
| vii | $[f(0.51)-f(0.5)]/(0.51-0.5)$ | $-3.141075$ |
| viii | $[f(0.501)-f(0.5)]/(0.501-0.5)$ | $-3.141587$ |

### (b) Estimated limiting slope

**Original answer:** $-\pi$.

### (c) Tangent equation

**Original answer:** $y=-\pi(x-0.5)$.

### (d) Sketch

![[../assets/diagrams/ab-home-7-hw14-cosine-secant-tangent.svg|Cosine with secants and tangent]]

Generated from the stated function and tangent equation. Representative secants show the limiting slope; the table above retains all eight original quotients.

## 6. Quadratic position function

The written function is $f(t)=10t-1.86t^2$.

| Subpart | Average-rate quotient | Original answer |
| --- | --- | --- |
| a.i | $[f(2)-f(1)]/(2-1)$ | $4.42$ m/s |
| a.ii | $[f(1.5)-f(1)]/(1.5-1)$ | $5.35$ m/s |
| a.iii | $[f(1.1)-f(1)]/(1.1-1)$ | $6.094$ m/s |
| a.iv | $[f(1.01)-f(1)]/(1.01-1)$ | $6.2614$ m/s |
| a.v | $[f(1.001)-f(1)]/(1.001-1)$ | $6.27814$ m/s |

**(b) Original estimate:** “Around 6.28.” This agrees with $f'(1)=10-3.72=6.28$ m/s.

## 8. Trigonometric position function

The written function is $f(t)=2\sin(\pi t)+3\cos(\pi t)$; the sheet uses $x$ for the function variable in its heading.

| Subpart | Average-rate quotient | Original answer |
| --- | --- | --- |
| a.i | $[f(2)-f(1)]/(2-1)$ | $6$ cm/s |
| a.ii | $[f(1.1)-f(1)]/(1.1-1)$ | $-4.712$ cm/s |
| a.iii | $[f(1.01)-f(1)]/(1.01-1)$ | $-6.314$ cm/s |
| a.iv | $[f(1.001)-f(1)]/(1.001-1)$ | $-6.268$ cm/s |

**(b) Original estimate:** “Around $-6.27$.”

> [!warning] Correction to subpart a.iii
> The quotient at $t=1.01$ is $-6.134120\ldots$ cm/s; the handwritten $-6.314$ transposes digits. The instantaneous rate is $f'(1)=-2\pi\approx-6.283185$ cm/s, so the final estimate is approximate.

Related: [[HW1.5B|Numerical limits]] and [[../exams/derivative-practice|Derivative practice]].
