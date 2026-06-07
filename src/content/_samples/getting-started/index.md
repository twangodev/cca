# Getting Started

This page exercises admonitions, math, code fences, tables, images with
`attr_list`, and a Mermaid diagram.

## Admonitions

!!! note "A note with a title"
    Admonition bodies are full markdown. This one has **bold**, `inline code`,
    and a nested list:

    - first item
    - second item

!!! warning
    A warning with no custom title (the kind is used as the title).

??? tip "Collapsible tip (closed by default)"
    This body is hidden until you expand it. Math works inside too: $a^2 + b^2 = c^2$.

???+ info "Collapsible info (open by default)"
    The `???+` marker renders an open `<details>`.

## Math

Inline math like $E = mc^2$ renders with KaTeX, as do display blocks:

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

## Code

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"


print(greet("CCA"))
```

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Highlighted with Shiki");
    }
}
```

## Tables

| Course | Calculator | Status |
| ------ | ---------- | ------ |
| AP Gov | Score      | Live   |
| AP CSA | Score      | Live   |

## Images with attr_list

![A placeholder image](/files/img/placeholder.png){: style="width:320px;border-radius:8px" }

The asset above points at `/files/...` (served from R2 later) and renders as a
normal image with the inline style applied.

## Mermaid

```mermaid
graph TD
    A[Markdown] --> B[Preprocess admonitions]
    B --> C[mdsvex + remark/rehype]
    C --> D[Svelte component]
    D --> E[Rendered doc page]
```
