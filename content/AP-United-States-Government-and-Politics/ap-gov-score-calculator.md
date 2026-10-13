---

hide:
  - toc
---
# AP US Government and Politics Score Calculator

> [!note] Practice-exam estimate
> The conversion chart and rubric are retained from the original practice material. They are not universal AP score cutoffs or a guarantee of an official exam result. The calculation gives the two sections 60 points each on this 120-point scale. Review changes: use the exact multiple-choice weight and reject out-of-range inputs.

When an AP Exam is administered, psychometric analysis determines the score ranges corresponding with each AP Exam score (5, 4, 3, 2, and 1) based on a composite score scale that combines and weights the exam parts. Due to minor variations in exam difficulty, the number of points corresponding with each AP Exam score can vary on different exams. Because this practice exam was never administered, AP has developed these estimated score ranges that teachers can use to approximate AP Exam scores. We caution that these ranges, and the resulting AP Exam scores, are only estimates, and student performance on this practice exam does not necessarily predict performance on a different exam.

## AP Score Conversion Chart

| Composite Score Range | AP Exam Score |
|-----------------------|---------------|
| 99-120                | 5             |
| 91-98                 | 4             |
| 73-90                 | 3             |
| 53-72                 | 2             |
| 0-52                  | 1             |

> [!note]
> Use this calculator to estimate your AP US Government and Politics score.
>
> **The Kotlin source is preserved below. Run it in a Kotlin environment; this page does not provide an embedded code runner.**

Enter your multiple-choice total and each free-response rubric total in the Kotlin source below, then run it in a Kotlin environment. This uses the original practice exam's 55-question and 3/4/4/6-point rubric; use it only for that matching practice exam.

```kotlin
import kotlin.math.round

fun main() {
    //sampleStart
    val mcqCorrect = 0 // Out of 55
    val frqQ1 = 0 // Out of 3
    val frqQ2 = 0 // Out of 4
    val frqQ3 = 0 // Out of 4
    val frqQ4 = 0 // Out of 6
    //sampleEnd

    require(mcqCorrect in 0..55 && frqQ1 in 0..3 && frqQ2 in 0..4 &&
            frqQ3 in 0..4 && frqQ4 in 0..6) { "Scores must be within the stated rubric ranges." }

    val weightedSection1Score = mcqCorrect * (60.0 / 55.0)
    val frqQ1Weighted = frqQ1 * 5.0
    val frqQ2Weighted = frqQ2 * 3.75
    val frqQ3Weighted = frqQ3 * 3.75
    val frqQ4Weighted = frqQ4 * 2.5

    val weightedSection2Score = frqQ1Weighted + frqQ2Weighted + frqQ3Weighted + frqQ4Weighted

    val compositeScore = round(weightedSection1Score + weightedSection2Score)

    val score = when {
        compositeScore >= 99 -> 5
        compositeScore >= 91 -> 4
        compositeScore >= 73 -> 3
        compositeScore >= 53 -> 2
        compositeScore >= 0 -> 1
        else -> 0
    }

    println("Your score is: $score")
    println("Your composite score is: $compositeScore")

}
```
