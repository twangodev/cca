# 8: Sampling Variability and Sampling Distributions

After collecting and analyzing data, **inference** uses sample evidence to learn about populations, including proportions, means, or differences.

## Parameters and estimates

A population proportion is $p$; a sample estimate is $\hat p=x/n$. A complete, accurate census gives the population value.

> [!warning] Review correction
> The original notes stated $p\ne\hat p$. A sample proportion **can equal** the population proportion by chance. Sampling variability describes how estimates differ across random samples; bias is a separate systematic issue.

## Sampling distribution

A **sample distribution** describes the observations in one sample. A **sampling distribution** describes a statistic across repeated samples of the same size selected using the same sampling method.

Conceptually consider all possible samples or many simulated repetitions; trillions of actual samples are not necessary to define it.

## Estimators

An **estimator** is a rule or formula for estimating a population parameter. An unbiased estimator has a sampling-distribution mean equal to the true parameter; individual estimates can still differ from it.

For an SRS with approximately independent observations:

$$
E(\hat p)=p,\qquad \sigma_{\hat p}=\sqrt{\frac{p(1-p)}n},
$$

$$
E(\bar X)=\mu,\qquad \sigma_{\bar X}=\frac{\sigma}{\sqrt n}.
$$

The 10% condition ($n\le0.1N$) supports treating sampling without replacement as approximately independent. An approximately normal sampling distribution needs additional conditions; larger $n$ alone does not eliminate selection bias.

Related: [[inference|Inference methods]] · [[chapter-1|Sampling design]]
