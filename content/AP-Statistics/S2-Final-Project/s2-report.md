# Counting Accuracy with Random-Number Audio

> [!warning] Review correction
> This archive preserves the original report below, including its reported calculations. The sample is a **convenience sample**, not randomly selected; all participants received the audio, so it cannot establish the causal effect of audio against a no-audio control. The archived CSV contains 59 rows with an age, missing fields, and inconsistent error counts. Do not treat the reported tests as verified results.

Semester 2 final project report

By James Ding, Rahil Prakash, Amy Sun, & Christine Jin

May 26, 2023

## 2 Introduction

### 2.1 Overview

Counting numbers is a skill that has been introduced to us from a very young age. It serves as a cornerstone of mathematics and plays a crucial role in various aspects of our daily lives. Whether it's counting objects, tracking quantities, or performing calculations, the ability to count accurately is essential. Therefore, under normal circumstances, it's expected that every educated individual should have no problem with counting. The question is then, what circumstances could lead to issues with counting?

### 2.2 Expectations

We expect that by introducing external audio while an individual is counting, such as the playback of random numbers, there will be a potential for errors to occur, which can include stuttering, pausing, or slowing down. The number of errors could be influenced by the presence of auditory stimuli.

### 2.3 Objective

The objective of this project is to examine the relationship between which factor has a significance influence on counting accuracy while listening to external audio of random numbers. We aim to analyze the potential disruptions or distractions caused by auditory stimuli and their implications for counting performance.

### 2.4 Confounding Variables

#### 2.4.1 Cognitive Abilities

An individuals' cognitive abilities, such as working attention span, could influence their counting accuracy.

#### 2.4.2 Prior Numerical Skills and Knowledge

Participants' pre-existing numerical skills and familiarity with counting may impact their accuracy. Some individuals may have stronger counting abilities due to prior exposure to mathematical concepts, or training (including taking higher level math courses).

#### 2.4.3 Environmental Factors

The environment in which participants complete the task, such as noise level or distractions, can affect counting accuracy. It's essential to control these factors to ensure they do not confound the relationship between listening to random numbers and counting accuracy, and thus – we've had participants use headphones or other similar devices to minimize the effects of a noisy environment.

#### 2.4.4 Fatigue and Timing Effects

Participants' fatigue or the time of day when the experiment is conducted can impact counting accuracy. It is crucial to consider potential fatigue or timing effects and control for them during data analysis.

#### 2.4.5 Native Language

Different languages have unique counting systems and cultural influences that can potentially impact counting accuracy. To address this, we will include the participants' native language in our analysis. Controlling for native language allows us to isolate the effects of variations of total time and listening to random numbers on counting accuracy, independent of language differences.

## 3 Data Collection

### 3.1 Sample Space

The sample space for this study primarily consists of a convenience sample, specifically friends and acquaintances of high school students. Due to the practicality and accessibility of recruiting participants from within existing social networks, this convenience sampling approach was chosen for the study. While convenience sampling offers convenience and ease in participant recruitment, it is important to note that the sample may not be fully representative of the broader population.

Each student in the group, which consisted of two boys and two girls, was assigned to collect data from about 15 individuals, resulting in a total sample size about 60 people. This approach allows each student to have a consistent number of participants to gather data from, contributing to the overall sample size and diversity of the study. By combining the data collected from the 60 individuals and utilizing the diverse perspectives within the group, it allowed our group to collect data quickly and effectively, without introducing too much bias to one gender or age group.

### 3.2 Definition Of Terms

Estimated Error – Refers to the specific number that a participant anticipates making a mistake on during the counting task. In other words, it is the participant's self-prediction of the number at which they believe they might encounter difficulties, experience a lapse in accuracy, or encounter any challenges in the counting process.

Errors – Errors represent the numbers in the counting sequence where participants deviated from accuracy, which could include obvious instances of miscounting, slowing down, stuttering, or any other mistakes made during the task.

First Error Time – The amount of time, in seconds, until the first occurrence of an error

First Error — The first number people mess up on.

> [!warning] Review correction
> Sampling numbers **without replacement** makes successive selections dependent. Using a random-number generator does not by itself prove independence or remove participant-selection bias.

### 3.3 The Audio File

In this study, an approximately 1-minute audio file was utilized, recorded by James, to provide auditory stimuli during the counting task. The audio file was designed to have James recite the numbers 1-10 in increasing order initially, followed by random numbers. The random numbers within the range of 11-100 were generated using a random number generator, ensuring that each number was selected without replacement.

By incorporating this audio file, the study aimed to introduce a controlled and consistent audio distraction for all participants. The initial sequential numbers and subsequent random numbers provided a variation in the counting task, allowing for an examination of potential effects on counting accuracy. The use of a random number generator ensured that the random numbers presented in the audio file were unbiased and independent of any specific pattern or sequence.

## 4 Data Analysis

### 4.1 Data Distribution And Statistics

The figures below redraw the historical CODAP distributions as vectors. Numeric CSV columns reproduce the plotted age, estimated-error, first-error, total-time, and error-count distributions and their rounded statistics. Gender, first-error time, and the combined error-number distribution have the specific count limitations noted below; this is a reconstruction of the report, not a new analysis of a repaired dataset.

#### 4.1.1 Age Distribution

![[assets/statistics-s2-age-distribution.svg|Reconstructed age distribution: 59 observations]]

As shown in the dot plot by CODAP, the age is right skew, with most of the ages in the sample between 14-21 years old. There is one outlier who is 65 years old. The data from the random sample had a median of 21 years old, a mean of 26.47 years old, and a moderate standard deviation of 12.71 years.

#### 4.1.2 Gender Distribution

![[assets/statistics-s2-gender-distribution.svg|Reported gender frequencies: 28 female and 30 male]]

*The original chart reports 58 gender values. The archived CSV contains those 28 female and 30 male values (including one male entry with a leading space), plus one participant with a blank gender field.*

As shown in the chart by CODAP, there are 28 females and 30 males in our study. Females comprise of 48% of the sample, while males comprise of 52% of the sample.

#### 4.1.3 Estimated Error Distribution

![[assets/statistics-s2-estimated-error-distribution.svg|Reconstructed estimated first-error distribution: 59 observations]]

As shown in the dot plot by CODAP, the estimated number participants believed the first error would occur is unimodal with a large spread. The data from the sample has a median of 36, a mean of 36.64, and a large standard deviation of 20.47.

#### 4.1.4 First Error Distribution

![[assets/statistics-s2-first-error-distribution.svg|Reconstructed first-error distribution: 49 numeric observations]]

As shown in the dot plot by CODAP, the first error is right skew, with most errors occurring below 50. There are 3 outliers, 88, 89 and 89. The data from the sample has a median of 28, a mean of 35.5, and a large standard deviation of 23.1. It's also notable that there were 4 instances where the first error was at 13.

#### 4.1.5 First Error Time (seconds) Distribution

![[assets/statistics-s2-first-error-time-distribution.svg|Reconstructed first-error-time distribution: 57 numeric observations]]

*There are 57 numeric times in the archived CSV; they reproduce the visible dot stacks and reported rounded statistics. The original CODAP screenshot labels 58 cases. The extra case is not assigned an invented numeric time.*

As shown in the dot plot by CODAP, the first error time is right skew, with most of the errors occurring before 40 seconds. There are two outliers at 73 seconds (1 minute 13 seconds). Additionally, the data from the sample has a median of 26 seconds, a mean of 29.75 seconds, and a large standard deviation of 17.02 seconds.

#### 4.1.6 Total Time (seconds) Distribution

![[assets/statistics-s2-total-time-distribution.svg|Reconstructed total counting-time distribution: 59 observations]]

As shown in the dot plot by CODAP, the total time is slightly right skewed, with most of the data between 60 seconds (1 minute) and 93 seconds (1 minute 33 seconds). There are no outliers. Additionally, the data from this sample has a median of 80 seconds (1 minute 20 seconds), a mean of 82.1 seconds (1 minute 22 seconds), and a moderate standard deviation of 20.6 seconds.

#### 4.1.7 Error Count Distribution

![[assets/statistics-s2-error-count-distribution.svg|Reconstructed error-count distribution: 58 numeric observations]]

As shown in the dot plot by CODAP, the error count is slightly right skew, with the greatest number of errors being 3. There are no outliers. Additionally, the data from this sample has a median of 3 errors, a mean of 3.069 errors, and a moderate standard deviation of 1.756 errors.

#### 4.1.8 Error Distribution

![[assets/statistics-s2-error-number-distribution.svg|Reconstructed historical distribution of 169 counting errors]]

*The original figure plots 169 error occurrences, with three at the counting number 17. These historical frequencies reproduce the reported median 56, mean 53.7, and sample standard deviation 25.4. The CSV instead lists 170 occurrences, including a fourth 17; that additional occurrence is not silently added to this historical chart. Each dot is an error occurrence, so participants may contribute multiple dots.*

As shown in the dot plot by CODAP, the errors are almost everywhere, but some could argue that it is slightly bimodal. There are no outliers. Additionally, the data from this sample has a median of 56, mean of 53.7, and large standard deviation of 25.4.

### 4.2 Linear Regression

#### 4.2.1 Error Count vs. Age

![[assets/statistics-s2-age-versus-error-count.svg|Age versus error count: reconstructed scatterplot and positive-intercept trend line]]

Let $c$ be error count and $A$ be age in years. The original chart prints

$$
A=0.016c-26.5,\qquad r^2=0,
$$

but draws its line near positive 26.5 years.

> [!warning] Review correction
> The negative intercept in the chart annotation conflicts with the line actually drawn. The 58 archived numeric age/count pairs reproduce the visible scatterplot and give a least-squares intercept of approximately **+26.4845**, a slope of approximately **0.016287**, and $r^2\approx0.00000498$. The vector redraw therefore preserves the positive drawn line, $A=0.016c+26.5$, and labels the sign correction. The original printed equation and rounded $r^2$ are preserved above; overlapping points remain at their exact coordinates.

The regression line exhibits a negligible slope, and with an R-squared value of zero, it indicates that none of the data can be explained by the linear regression model. Consequently, it appears that there is no discernible relationship between age and the error count

#### 4.2.2 Error Count vs. First Error

![[assets/statistics-s2-first-error-reported-fit.svg|Historical reported first-error trend line; scatter data not inferred]]

The original chart reports the following line, where $F$ is the first counting number with an error:

$$
F=-1.5c+37.5,\qquad r^2=0.015.
$$

*This redraw shows only the reported trend line. Its historical scatterplot does not reproduce the available complete CSV pairs, and includes points at zero despite the missing first-error observations. No zero values or other missing pairings are inferred here. [[assets/s2-report-4-2-2-error-count-vs-first-error-1.jpg|Original scatterplot with reported fit]] retains those historical points.*

The regression line exhibits a negative slope, and which an R-squared value of 0.015, it indicates that only 1.5 percent of the data can be explained by the linear regression model. Consequently, it appears that there is no discernible relationship between first error and the mess up count.

#### 4.2.3 Error Count vs. First Error Time

![[assets/statistics-s2-first-error-time-reported-fit.svg|Historical reported first-error-time trend line; scatter data not inferred]]

The original chart reports the following line, where $T$ is the time to first error in seconds:

$$
T=-1.9c+35,\qquad r^2=0.04.
$$

*This redraw shows only the reported trend line. The original scatterplot includes zero times and its reported fit is not reproduced by the available complete CSV pairs. Missing times are not converted to zero or assigned to participants. [[assets/s2-report-4-2-3-error-count-vs-first-error-time-1.jpg|Original scatterplot with reported fit]] remains linked for the historical points.*

The regression line exhibits a negative slope, and which an R-squared value of 0.04, it indicates that only 4 percent of the data can be explained by the linear regression model. Consequently, it appears that there is no discernible relationship between First Error Time and mess up count

### 4.3 Hypothesis Testing

#### 4.3.1 Hypothesis Test for Difference in Mean of Estimated error and First Error

##### 4.3.1.1 Hypothesis

Let $d$ be estimated error minus first error for the same participant. The report's hypotheses are:

$$
H_0:\mu_d=0,\qquad H_a:\mu_d\ne0.
$$

##### 4.3.1.2 Conditions

- Samples are dependent (matched-pairs).  
- The number of samples is greater than 30 (60 > 30, met)

##### 4.3.1.3 Calculation

$$
t=\frac{-3.9-0}{22.6/\sqrt{60}}\approx-1.33669
$$

$$
p=0.186
$$

> [!warning] Review correction
> The displayed calculation reproduces $t\approx-1.337$ using $n=60$, but the report does not establish 60 complete matched pairs. Using only archived rows with numeric estimated and first-error values gives **49 complete pairs**, $\bar d\approx1.837$, $s_d\approx20.783$, $t\approx0.619$, and a two-sided $p\approx0.539$ (48 degrees of freedom), where $d=$ estimated error minus first error. This is a reproducibility check on incomplete data, not a repaired study. Do not infer a first-error value for participants with no error. See the [NIST paired-observation method](https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm).

##### 4.3.1.4 Conclusion

The obtained p-value of 0.186, exceeding the typical significance levels of 0.05, leads us to fail to reject the null hypothesis (H0). There is no convincing evidence that there is difference between the mean of estimated error and mean of first error.

### 4.4 Chi-Squared Tests

#### 4.4.1 Chi-Squared Test for Independence (Gender and Error Count)

A chi-squared independence test for gender and error count allows us to assess whether there is a significant relationship between these variables. A significant result indicates that there is evidence of a relationship between gender and error count, suggesting that gender may have an impact on counting accuracy.

##### 4.4.1.1 Hypothesis

**$H_0$:** Gender and error count are independent.

**$H_a$:** Gender and error count are dependent.

##### 4.4.1.2 Conditions

- All expected numbers are greater or equal to 5 (met, see table below).  
- People are chosen by random (met)

##### 4.4.1.3 Categories and Expected Values

| Error count | Male: observed (expected) | Female: observed (expected) |
| --- | --- | --- |
| $[0,4)$ | 16 (19.322) | 32 (18.678) |
| $[4,8)$ | 14 (10.678) | 7 (10.322) |

$$
\chi^2=\sum\frac{(O-E)^2}{E}=\frac{(16-19.322)^2}{19.322}+\cdots+\frac{(7-10.322)^2}{10.322}=3.26,\qquad df=1
$$

$$
p=0.07
$$

> [!warning] Review correction
> The **32** female observations printed in the first row make the table total 69 and contradict the stated female total 28. The displayed expected counts and $\chi^2\approx3.26$ instead correspond to **22** in that cell (59 observations); that is an inferred likely typo, not a verified correction to the CSV. With 32 literally retained, recalculating expectations gives $\chi^2\approx6.605$, $p\approx0.0102$; with 22, $\chi^2\approx3.265$, $p\approx0.0708$ (both Pearson tests without continuity correction). The archived CSV has additional missing error counts, so neither table is a reliable reconstruction. A convenience sample also fails the report’s claimed random-sampling condition. [NIST explains contingency-table testing](https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/chistest.htm).

##### 4.4.1.4 Results and Conclusion

The obtained p-value of 0.07, exceeding the typical significance levels of 0.05 and 0.01, leads us to fail to reject the null hypothesis (H0). Thus, there is compelling evidence to suggest that gender is not significantly associated with the total number of errors made during counting tasks.

> [!warning] Review correction
> Failing to reject independence does **not** supply compelling evidence that the variables are independent. A rounded $r^2$ near zero indicates little linear explanatory power in this sample, not proof of no relationship or no effect. Native-language claims are exploratory observations: no corresponding inferential calculation or adjustment is supplied. The original table of contents listed an age/error-count chi-square test, but the ten-page report contains no such test; none is invented here.

## 5 Discussion

In the data analysis, various distributions were examined, including age, gender, estimated error, first error, first error time, total time, and error count. The results showed no significant relationship between age and error count, indicating age does not impact counting accuracy. Similarly, there was no significant association between gender and error count, suggesting that gender is not a determining factor in counting accuracy. These findings provide insights into the factors influencing counting performance and contribute to our understanding of the research problem.

Several interesting findings emerged from the analysis. It was observed that most errors occurred either in the smaller numbers or at the larger numbers, with fewer mistakes in the middle. This bimodal pattern suggests a non-uniform distribution of errors, highlighting potential concentration points of difficulty in counting. In particular, the numbers 20, 23, 45, 63, 72, and 89 had the most occurrences of errors. Another notable observation is that individuals who have English as their native language tend to make their first error at a later point compared to those who do not have English as their native language. This finding suggests a potential relationship between native language and the timing of the initial error during the counting task.

## 6 Conclusion

In conclusion, this study found that gender and age were not significantly associated with counting accuracy. However, a notable finding was that individuals with English as their native language tended to make their first error at a later point compared to those with a different native language.

Additionally, it's interesting to see which numbers of people tend to make errors on. Building upon this study, future research could explore additional factors influencing counting accuracy, such as cognitive abilities or task-related variables. This study could also be considered a test to see how well individuals are able to focus and “tune” outside distractions out. If designing a new study to find a relationship, researchers could refine measurement methods, increase sample size, and control for potential confounding variables more effectively.

## Related material

[[index|Project hub]] · [[../chapter-4|Bivariate data]] · [[../inference|Inference methods]]

[Original printable report](s2-report.pdf)
