# Embeds

This page exercises the richer embed components.

## Vega-Lite chart

A `vegalite` fenced block becomes a `<VegaLite>` component rendered with
vega-embed:

```vegalite
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "description": "A simple bar chart.",
  "data": {
    "values": [
      {"category": "A", "value": 28},
      {"category": "B", "value": 55},
      {"category": "C", "value": 43},
      {"category": "D", "value": 91}
    ]
  },
  "mark": "bar",
  "encoding": {
    "x": {"field": "category", "type": "nominal"},
    "y": {"field": "value", "type": "quantitative"}
  }
}
```

## Desmos (raw HTML iframe)

Desmos graphs are authored as raw `<iframe>` HTML in the markdown. Raw HTML must
pass through untouched:

<iframe
	src="https://www.desmos.com/calculator"
	width="100%"
	height="400"
	style="border: 1px solid #ccc; border-radius: 8px;"
	title="Desmos calculator"
></iframe>

## Kotlin Playground

A `kotlin` fence is highlighted by Shiki and progressively upgraded into a
runnable editor by the Kotlin Playground enhancement:

```kotlin
fun main() {
    val sum = (1..10).sum()
    println("Sum is $sum")
}
```
