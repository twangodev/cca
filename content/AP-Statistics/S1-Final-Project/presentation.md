# Hand Size vs. Typing Speed — Presentation

James Ding, Ellie Ku, Hannah Li · Semester 1 final project

The 13 original slides are transcribed below. Population and method figures have been rebuilt as vectors. Typing scatter plots now show a **separate check of the archived CSV data**, with the historical slide charts linked beside them; the [[s1-report|report]] explains the sample mismatch and preserves the original reported results.

## Slide 1: Title

Hand Size vs Typing Speed

![[assets/presentation-typing-hands.jpg|Hands typing on a keyboard]]

## Slide 2: Intro

Hypothesis: People with larger hands tend to type faster.

![[assets/presentation-due-tomorrow-meme.jpg|“Due tomorrow” due, do tomorrow]]

## Slide 3: Confounding variables

- Familiarity: typing faster on a keyboard they are familiar with.
- Personal laptop: provided by the student.
- School laptop: Lenovo 300e 2nd Gen 81M9 R91339FX.

![[assets/presentation-school-laptop.jpg|School laptop]]

## Slide 4: Sample space

- Stratified random sample by grade and gender, intended to represent the school population.
- Random-number generator to choose students.
- Convenience sample, mainly juniors and seniors.
- Randomized surveyors to minimize response bias.

![[assets/statistics-s1-population.svg|High-school population composition from reported percentages]]

Rebuilt from the report’s stated population shares, without inferring counts. F and M retain the original gender labels.

![[assets/statistics-s1-stratified.svg|Stratified sampling: selected people ringed]]

Illustrative strata reproduce the original diagram: two of six red individuals and three of nine blue individuals selected. These are demonstration counts, not this project’s actual allocation.

> [!warning] Review correction
> The initial stratified selection and the convenience supplement are distinct sampling methods. Combining them does not yield a random representative sample; nonresponse and replacements matter.

## Slide 5: Tools

Monkeytype, using a 30-second timed test.

![[assets/presentation-monkeytype-test.jpg|Monkeytype test interface]]

## Slide 6: Typing statistics

| Statistic | Definition used in the presentation |
| --- | --- |
| WPM | Characters in correctly typed words, including spaces, divided by 5 and normalized to 60 seconds |
| Raw WPM | Calculated like WPM but includes incorrect words |
| Accuracy | Percentage of correctly pressed keys |
| Consistency | Based on variation in raw WPM; coefficient of variation mapped to 0–100, with closer to 100% better |

![[assets/presentation-monkeytype-results.jpg|Example Monkeytype result: 66 WPM, 96% accuracy, raw 68, 70% consistency, 30 seconds]]

## Slide 7: Methods

Measure hand length, hand span, and thumb length in centimeters; collect typing performance with Monkeytype.

![[assets/statistics-s1-hand-measurements.svg|Schematic of hand length, span and thumb length]]

Measurement schematic, not to scale: wrist crease to middle-finger tip (length), pinky tip to thumb tip (span), and thumb crease to thumb tip (thumb length). [[assets/presentation-hand-measurements.jpg|Original annotated hand photograph]].

## Slide 8: Unexpected difficulties

- Time constraints.
- Nonresponse.
- Replacing people who were unavailable.

![[assets/presentation-time-constraints.jpg|Clock illustrating time constraints]]

![[assets/presentation-sampling-bias-meme.jpg|Conducting a proper survey versus response, nonresponse, voluntary response, convenience and undercoverage biases]]

## Slide 9: Hand length and WPM

![[assets/statistics-s1-csv-length-wpm-combined.svg|Average WPM versus hand length, archived CSV]]

**Archived-data check:** this vector plot uses 44 complete participants (29 stratified-selection records plus 15 convenience records). Its fitted line is recomputed from the archived fields and differs from the historical slide. [[assets/presentation-hand-length-wpm.jpg|Historical slide chart]]. The equation below is the **original slide’s reported fit**, not the fit in the rebuilt plot.

The chart displays $\widehat{\mathrm{WPM}}=-0.8(\text{average hand length})+89.4$ and $r^2=0.002$.

## Slide 10: Hand length and accuracy

![[assets/statistics-s1-csv-length-accuracy-combined.svg|Average accuracy versus hand length, archived CSV]]

**Archived-data check:** this vector plot uses 44 complete participants (29 stratified-selection records plus 15 convenience records). Its fitted line is recomputed from the archived fields and differs from the historical slide. [[assets/presentation-hand-length-accuracy.jpg|Historical slide chart]]. The equation below is the **original slide’s reported fit**, not the fit in the rebuilt plot.

The chart displays $\widehat{\mathrm{accuracy}}=-0.76(\text{average hand length})+104.7$ and $r^2=0.025$.

> [!warning] Review correction
> Both fitted slopes are negative, so $r$ is negative: about $-0.045$ for WPM and $-0.158$ for accuracy. Small $r^2$ describes little **linear** explanatory power; it does not prove randomness or no possible relationship.

## Slide 11: Personal vs. control

Original slide statements:

- As expected, people did better on their personal laptops.
- The line $y=x$ is graphed.

![[assets/statistics-s1-csv-control-personal-composite.svg|Archived-CSV personal versus control accuracy, consistency and WPM]]

**Archived-data check:** 44 complete participants; $y=x$ is the identity line in each panel. [[assets/presentation-personal-control-comparison.jpg|Historical three-panel slide chart]]. The slide’s original statements above are retained; sample membership is not assumed identical.

> [!note] Reading the plots
> The horizontal axis is the control score and the vertical axis is the personal score. Points above $y=x$ have higher personal scores. These plots alone do not establish a statistically significant or causal advantage.

## Slide 12: Conclusions

Original student conclusions:

- No correlation :(
- Typing speed is a learned skill, not a natural one.
- People with smaller hands can sometimes type faster than people with bigger hands.

> [!warning] Review correction
> The study found little linear association for the hand-size measures examined. Practice was not measured or assigned, so the learned-skill explanation remains a hypothesis rather than a demonstrated cause.

## Slide 13: Question 2 and closing

When should you ask a question if you are confused about something?

1. When there is a quiz coming up.
2. **The first moment you are confused** — the original slide marks this answer correct.
3. End of the quarter.
4. You should not ask.

Thank You :)

The closing slide juxtaposes “Crippling Depression” with “Linear Regression ($Y=a+bX$)” and includes sampling jokes:

![[assets/presentation-regression-meme-upper.jpg|Upper panel of the original regression meme]]

![[assets/presentation-regression-meme-lower.jpg|Lower panel of the original regression meme]]

![[assets/presentation-assumptions-meme.jpg|Assume SRS; sample size less than 0.1 of population; box plot shows heavy skewness and outliers]]

The last assumption-meme panel says “you may proceed with caution.”

![[assets/presentation-randomly-selected-meme.jpg|When you get randomly selected]]

[Original printable slides](presentation.pdf) · [[s1-report|Full report]] · [[index|Project data and index]]
