# GitHub Markdown Syntax Guide

A complete reference for everything GitHub-flavored Markdown supports.
This file doubles as a live demo — view it rendered on GitHub.

## Table of Contents

- [Headings](#headings)
- [Text Formatting](#text-formatting)
- [Lists](#lists)
- [Links & Images](#links--images)
- [Code](#code)
- [Tables](#tables)
- [Blockquotes & Alerts](#blockquotes--alerts)
- [Collapsible Sections](#collapsible-sections)
- [Footnotes](#footnotes)
- [Diagrams](#diagrams)
- [Badges](#badges)
- [Task Lists](#task-lists)
- [Escaping & HTML](#escaping--html)
- [Special References](#special-references)

---

## Headings

```markdown
# H1
## H2
### H3
#### H4
##### H5
###### H6
```

**Rendered:**

# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

> [!TIP]
> Always leave a blank line before and after headings for reliable rendering.

---

## Text Formatting

| Syntax              | Result                |
|---------------------|-----------------------|
| `**bold**`          | **bold**              |
| `*italic*`          | *italic*              |
| `***bold italic***` | ***bold italic***     |
| `~~strikethrough~~` | ~~strikethrough~~     |
| `` `inline code` `` | `inline code`         |
| `==highlight==`     | ==not supported==     |

You can also use `_underscores_` for _italic_ and `__double__` for __bold__.

---

## Lists

### Unordered

```markdown
- Item one
- Item two
  - Nested item
  - Another nested
- Item three
```

- Item one
- Item two
  - Nested item
  - Another nested
- Item three

### Ordered

```markdown
1. First
2. Second
   1. Nested
   2. Nested
3. Third
```

1. First
2. Second
   1. Nested
   2. Nested
3. Third

### Mixed & Loose Lists

```markdown
- Bullet with **bold** and `code`

1. Numbered item

- [ ] Task item (see Task Lists)
```

- Bullet with **bold** and `code`

1. Numbered item

- [ ] Task item (see Task Lists)

> [!NOTE]
> Use `-` for bullets (GitHub also accepts `*` and `+` but `-` is standard).

---

## Links & Images

### Links

```markdown
[Link text](https://example.com)
[Relative link](./other-file.md)
[Anchor link](#section-name)
[Link with title](https://example.com "Hover text")
```

[Example](https://example.com) · [This file](./markdown-syntax.md) ·
[Back to top](#table-of-contents)

Autolinks work without syntax: https://github.com

### Images

```markdown
![Alt text](https://via.placeholder.com/150 "Optional title")
```

Relative image paths also work: `![diagram](./images/diagram.png)`

> [!IMPORTANT]
> Image alt text is required for accessibility — describe the image,
> don't just say "image".

---

## Code

### Inline code

```markdown
Use `const` for variables that aren't reassigned.
```

Use `const` for variables that aren't reassigned.

### Fenced code blocks with syntax highlighting

````markdown
```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```
````

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

```python
def greet(name):
    return f"Hello, {name}!"
```

```bash
npm install && npm start
```

```json
{ "status": "ok", "version": "0.1.0" }
```

### Diff highlighting

```diff
- const oldValue = 10;
+ const newValue = 20;
  const unchanged = true;
```

### Indented code block (4 spaces)

    This is also code
    spanning multiple lines

---

## Tables

```markdown
| Left | Center | Right |
|:-----|:------:|------:|
| a    | b      | c     |
| 1    | 2      | 3     |
```

| Left | Center | Right |
|:-----|:------:|------:|
| a    | b      | c     |
| 1    | 2      | 3     |

> [!TIP]
> You don't need to align the pipes perfectly — GitHub parses them anyway.
> Alignment colons (`:---`, `:--:`, `---:`) control text alignment.

---

## Blockquotes & Alerts

### Basic blockquote

```markdown
> This is a blockquote.
> It can span multiple lines.
>
> > And nest inside another.
```

> This is a blockquote.
> It can span multiple lines.
>
> > And nest inside another.

### GitHub Alerts

Five special alert types using `> [!TYPE]`:

```markdown
> [!NOTE]
> Useful information that users should know.

> [!TIP]
> Helpful advice for doing things better.

> [!IMPORTANT]
> Key information users need to know.

> [!WARNING]
> Urgent info that needs immediate attention.

> [!CAUTION]
> Advises about risks or negative outcomes.
```

> [!NOTE]
> Useful information that users should know.

> [!TIP]
> Helpful advice for doing things better.

> [!IMPORTANT]
> Key information users need to know.

> [!WARNING]
> Urgent info that needs immediate attention.

> [!CAUTION]
> Advises about risks or negative outcomes.

---

## Collapsible Sections

Uses HTML `<details>` and `<summary>`:

```markdown
<details>
<summary>Click to expand</summary>

Hidden content goes here — markdown **works** inside.

- Lists too
- And code:

```js
const hidden = true;
```

</details>
```

<details>
<summary>Click to expand — example content</summary>

Hidden content goes here — markdown **works** inside.

- Lists too
- And code:

```js
const hidden = true;
```

</details>

---

## Footnotes

```markdown
Here's a sentence with a footnote.[^1]

[^1]: This is the footnote text.
```

Here's a sentence with a footnote.[^1]

[^1]: This is the footnote text.

Multiple footnotes: `[^longnote]` for longer explanations that would
interrupt the flow.

---

## Diagrams

GitHub renders **Mermaid** diagrams natively:

````markdown
```mermaid
graph LR
    A[Client] --> B[Server]
    B --> C{Router}
    C --> D[Handler]
    D --> E[JSON Response]
```
````

```mermaid
graph LR
    A[Client] --> B[Server]
    B --> C{Router}
    C --> D[Handler]
    D --> E[JSON Response]
```

Other supported types: `sequenceDiagram`, `classDiagram`, `pie`,
`flowchart`, `erDiagram`, `gantt`.

---

## Badges

HTML `<img>` shields.io badges are the standard:

```markdown
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18-green)
```

![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18-green)

### Dynamic badges (real data)

```markdown
![Build](https://github.com/phoenixdev100/apibase/actions/workflows/ci.yml/badge.svg)
![Last commit](https://img.shields.io/github/last-commit/phoenixdev100/apibase)
```

---

## Task Lists

```markdown
- [x] Completed task
- [ ] Incomplete task
- [ ] Another pending item
```

- [x] Completed task
- [ ] Incomplete task
- [ ] Another pending item

> [!NOTE]
> Task lists render as interactive checkboxes in issues and PRs.
> In regular markdown files they're display-only.

---

## Escaping & HTML

### Escaping special characters

Use `\` before special chars: `\*not italic\*`, `\`backtick\``, `\# not a heading`

\*not italic\* · \`backtick\` · \# not a heading

### Inline HTML

GitHub allows a safe subset:

```markdown
<kbd>Ctrl</kbd> + <kbd>C</kbd> to copy
<details>...</details>
<sub>subscript</sub> and <sup>superscript</sup>
```

<kbd>Ctrl</kbd> + <kbd>C</kbd> to copy ·
<sub>subscript</sub> and <sup>superscript</sup>

### Emoji

GitHub supports `:emoji_code:` shortcodes:

`:rocket:` → :rocket: · `:tada:` → :tada: · `:bug:` → :bug: ·
`:sparkles:` → :sparkles: · `:memo:` → :memo:

---

## Special References

These only work inside GitHub (not standalone markdown viewers):

| Syntax        | Result                              |
|---------------|-------------------------------------|
| `@username`   | @phoenixdev100 (mention/notify)     |
| `#123`        | #123 (links to issue/PR)            |
| `owner/repo#123` | cross-repo issue link            |
| `GH-123`      | alternative issue reference         |
| `user/repo@sha` | commit permalink                  |

## Horizontal Rules

```markdown
---
***
___
```

---

***

___

---

## Quick Reference Card

| Feature         | Syntax                          |
|-----------------|---------------------------------|
| Bold            | `**text**`                      |
| Italic          | `*text*`                        |
| Code            | `` `code` ``                    |
| Code block      | ` ```lang `                    |
| Link            | `[text](url)`                   |
| Image           | `![alt](url)`                   |
| Table           | `| a | b |`                       |
| Quote           | `> quote`                       |
| Alert           | `> [!NOTE]`                     |
| Task            | `- [ ] item`                    |
| Footnote        | `[^1]` + `[^1]: text`           |
| Details         | `<details><summary>`            |
| Mermaid         | ` ```mermaid `                  |
| Strikethrough   | `~~text~~`                      |
| Heading         | `#` through `######`             |
| Emoji           | `:name:`                        |
| Mention         | `@user`                         |
| Issue ref       | `#123`                          |
