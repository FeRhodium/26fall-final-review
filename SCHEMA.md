# CUHK-SZ Final Review Site — Course Data Schema (`SCHEMA.md`)

This document defines the exact JavaScript contract for per-course deep-review data files loaded by `final-review/site/index.html`:

- `final-review/site/data/course_3120.js` → `window.COURSE_MODULES["CSC3120"]`
- `final-review/site/data/course_3150.js` → `window.COURSE_MODULES["CSC3150"]`
- `final-review/site/data/course_4010.js` → `window.COURSE_MODULES["CSC4010"]`
- `final-review/site/data/course_4120.js` → `window.COURSE_MODULES["CSC4120"]`

> **Hard Compatibility Rule:** The site MUST work via direct `file://` double-click AND HTTP/GitHub Pages. Every `course_*.js` file is loaded via a classic `<script src="data/course_XXXX.js"></script>` tag (NOT ES modules, NOT `fetch()`). Do NOT use `import` / `export`.

---

## 1. File Envelope & Registration

Wrap the module inside an IIFE (or direct assignment) that initializes `window.COURSE_MODULES`:

```js
(function () {
  window.COURSE_MODULES = window.COURSE_MODULES || {};
  window.COURSE_MODULES["CSC4010"] = {
    code: "CSC4010",
    meta: { /* ... */ },
    specialSection: { /* ... */ },
    topics: [ /* ... */ ],
    quizBank: [ /* ... */ ],
    flashcards: [ /* ... */ ],
    cheatSheet: { /* ... */ },
    checklist: [ /* ... */ ]
  };
})();
```

---

## 2. Critical Authoring Rules (Math, Code, Links, Escaping)

### 2.1 LaTeX / KaTeX Backslash Escaping (IMPORTANT!)
In JavaScript strings and regular template literals, `\f`, `\t`, `\n`, `\r`, `\b`, `\v` are interpreted as control characters (e.g., `"\frac"` becomes form-feed + `"rac"`, `"\text"` becomes tab + `"ext"`!).
- **Recommended:** Use **`String.raw`** tagged template literals for any string containing LaTeX:
  ```js
  explanation: String.raw`若 $L \in \mathbf{NP}$ 且 $A \le_p L$，则由归约传递性得 $\text{SAT} \le_p L$。`
  ```
  *(Note: inside ``String.raw`...` ``, write literal newlines for paragraphs, do NOT end the string with a lone trailing `\`, and avoid unescaped backticks `` ` `` or `${`.)*
- **Alternative:** In normal double-quoted strings, **always double-escape every backslash**: `"$\\frac{1}{2} \\cdot \\theta(n)$"`.
- **Math delimiters supported by offline KaTeX auto-render:**
  - Inline math: `$ ... $` or `\(...\)`
  - Display math: `$$ ... $$` or `\[...\]`
  - Inside `formulas: [{ latex: "..." }]`, provide **pure LaTeX without outer `$$`** (the renderer wraps it in display math automatically, and strips outer `$$` if accidentally included).

### 2.2 Inline Formatting (`RichText` fields)
Fields marked **`RichText`** support lightweight Markdown + KaTeX:
- Paragraphs separated by blank lines (`\n\n`)
- Bullet lists starting with `- ` at the start of a line
- `**bold**`, `*italic*`, `` `inline code` `` (use inline code for identifiers, Agda tokens, C functions)
- Links: `[展示文本](../data/CSC4010/...)` or `[External](https://...)`
- Math `$ ... $` and `$$ ... $$` are protected **before** Markdown parsing, so `_` and `*` inside math are never mangled.
- Do NOT put raw HTML tags in `RichText` fields (HTML is escaped for safety).

### 2.3 Code Blocks & Agda Unicode
Code objects have the shape:
```js
{
  lang: "agda" | "c" | "python" | "pseudocode" | "bash" | "text",
  title: "可选标题，如 Progress Theorem in Agda",
  content: String.raw`progress : ∀ {M A} → ∅ ⊢ M ⦂ A → Progress M`
}
```
- The site includes a built-in offline syntax highlighter supporting **Agda Unicode** (`∀`, `ℕ`, `≡`, `∎`, `⊢`, `→`, `λ`, `Σ`, `⊎`, `⊥`, `⟨`, `⟩`, `⦂`, `′`, `₁`, `₂`), **C**, **Python**, **Pseudocode**, and **Bash**.
- Put raw UTF-8 Unicode characters directly in `content` (ensure UTF-8 encoding).

### 2.4 Local File & External Reference Links (`RefLink`)
Every `refs` array contains objects of shape:
```js
{
  label: "L24 Space Complexity (Annotated)",
  path: "../data/CSC4010/bb/Lecture_24.pdf", // Relative to final-review/site/
  url: "https://..."                          // Optional external URL (if no local path, or both)
}
```
- `path` **MUST** be relative to `final-review/site/` (i.e. start with `../data/`). Only point to files that actually exist in `final-review/data/`.
- Never include `</script>` verbatim inside any JS string (split as `<\/script>` if ever needed).

---

## 3. Exact Schema Specification

### 3.1 `meta` (Required)
```ts
meta: {
  title: string,           // English course title, e.g. "Operating System"
  zhTitle: string,         // Chinese title, e.g. "操作系统"
  instructor: string,      // e.g. "Yunming Xiao"
  examSummary: string,     // One-line schedule & format summary
  weightNote: string,      // Weighting / hurdle / midterm-shift rule
  formatNote: string,      // Computer lab / closed-book / calculator / cheat sheet
  scopeNote: string,       // Included & excluded scope
  strategy: RichText[],    // 3–5 concrete high-yield exam strategy tips
  priorityTags?: string[], // Ordered filter labels shown as pills in Tab 1 (defaults auto-inferred)
  quickJump?: {            // Optional Overview card quick-jump CTA
    label: string,         // e.g. "Quiz 4 专项备考"
    targetHash: string     // e.g. "#course/CSC4010/quiz4"
  }
}
```

### 3.2 `specialSection` (Recommended — Rendered as a Prominent Panel at Top of Tab 1)
Used for high-stakes course-specific callouts:
- `CSC4010`: `id: "quiz4"`, `alertLevel: "urgent"`, `ctaQuizTag: "Quiz 4"` (enables direct deep-link `#course/CSC4010/quiz4`)
- `CSC3120`: `id: "practice-list"`, Official Final Practice List & Review Sessions
- `CSC3150`: `id: "sample-paper"`, Spring 2026 Sample Paper, L26 Review & A4 xv6
- `CSC4120`: `id: "hurdle-scope"`, W9–W13 Scope (incl. W9 Greedy overlap), 20% Hurdle & Closed-Book Calculator Strategy

```ts
specialSection?: {
  id: string,              // Slug for deep-linking: #course/<CODE>/<id>
  badge: string,           // Short badge, e.g. "Dec 15 紧急专项"
  title: string,           // Panel heading
  subtitle?: string,       // Optional subheading / date / logistics note
  alertLevel?: "urgent" | "warn" | "info", // Visual accent (default "info")
  summary: RichText,       // Concise framing paragraph
  highlights: RichText[],  // Key takeaway bullets
  ctaQuizTag?: string,     // Optional: adds a button jumping to Tab 2 Quiz filtered by this tag
  items?: Array<{          // Optional structured cards inside the special panel
    title: string,
    tag?: string,
    detail: RichText,
    formula?: string,      // Pure LaTeX (display math)
    code?: CodeBlock,
    refs?: RefLink[]
  }>
}
```
*(You may also pass `specialSections: [...]` as an array if a course needs multiple pinned highlight panels; both `specialSection` and `specialSections` are supported.)*

### 3.3 `topics` (Required — Tab 1: 考纲与精讲)
Each topic is a major lecture module / chapter containing expandable concept cards.

```ts
topics: Array<{
  id: string,              // Unique slug within course, e.g. "w9-greedy"
  title: string,           // e.g. "Week 9 · 贪心算法与 MST (Greedy)"
  subtitle?: string,       // e.g. "L17–L18 · 含 Midterm 2 重叠考点"
  priority: "must" | "quiz4" | "high" | "review" | "optional",
    // Display mapping:
    //   "must"     -> 必考
    //   "quiz4"    -> Quiz 4
    //   "high"     -> 高频
    //   "review"   -> 回顾
    //   "optional" -> 选学
  tags: string[],          // Filter tags, e.g. ["必考", "Quiz 4", "空间复杂度"]
  weightHint?: string,     // e.g. "极高 · 必考证明" or "选学 · 标星可跳过"
  summary: RichText,       // 1–3 sentence big-picture framing
  refs?: RefLink[],        // Topic-level lecture slides / notes / code links
  concepts: Array<{
    id: string,            // Globally unique slug, e.g. "4120-cut-property"
    title: string,         // Concept heading (Chinese or bilingual)
    enTerm?: string,       // English canonical term badge, e.g. "Cut Property"
    importance?: "core" | "high" | "detail" | "optional", // default "core"
    explanation: RichText, // Clear Chinese intuition + formal precision + KaTeX
    formulas?: Array<{
      label?: string,      // e.g. "Savitch 定理"
      latex: string,       // Pure LaTeX (no outer $$)
      note?: RichText      // Optional short reading note
    }>,
    code?: CodeBlock,      // Single code block
    codes?: CodeBlock[],   // Or multiple code blocks (both supported)
    table?: {              // Optional comparison / summary table
      caption?: string,
      headers: string[],
      rows: RichText[][]   // Cells support inline Markdown + $LaTeX$
    },
    pitfalls?: RichText[], // Common exam traps / misconceptions
    workedExample?: WorkedExample,     // Single collapsible worked example
    workedExamples?: WorkedExample[],  // Or multiple worked examples
    refs?: RefLink[]
  }>
}>
```

Where `WorkedExample` is:
```ts
{
  title: string,           // e.g. "例题：证明 Vertex Cover 2-近似"
  problem: RichText,       // Problem statement
  steps: RichText[],       // Numbered step-by-step derivation
  answer?: RichText,       // Optional final boxed conclusion
  code?: CodeBlock         // Optional Agda / C / Python solution code
}
```

### 3.4 `quizBank` (Required — Tab 2: 互动自测)
Supports 4 interactive question types:
- `"tf"` — True / False (crucial for CSC4120 & conceptual traps across all courses)
- `"mcq"` — Multiple Choice (single correct index)
- `"short"` — Short Answer (user writes or thinks, reveals model answer + self-grades)
- `"proof"` — Proof / Agda Derivation / Algorithm Design (reveals structured proof steps + rubric + self-grades)

```ts
quizBank: Array<{
  id: string,              // Unique across entire site, e.g. "4120-tf-01"
  type: "tf" | "mcq" | "short" | "proof",
  tags: string[],          // e.g. ["T/F Traps", "W12 Complexity"] or ["Quiz 4", "Crypto"]
  difficulty?: "basic" | "medium" | "hard",
  question: RichText,
  code?: CodeBlock,        // Optional code snippet accompanying the question
  // Answer fields by type:
  options?: string[],      // Required for "mcq" (2–6 choices; RichText supported)
  answer: boolean | number | RichText,
    // "tf"    -> true or false
    // "mcq"   -> 0-based index into options (e.g. 0, 1, 2, 3)
    // "short" -> RichText model answer
    // "proof" -> RichText proof / derivation outline
  rubric?: RichText[],     // Optional grading checkpoints for "short" / "proof"
  explanation: RichText,   // Detailed explanation shown after submit/reveal
  trap?: RichText,         // Optional pitfall callout explaining the common wrong intuition
  topicId?: string         // Optional topic.id for "回到知识点" jump link
}>
```

### 3.5 `flashcards` (Required — Tab 2: 3D 翻面闪卡)
```ts
flashcards: Array<{
  id: string,              // Unique across entire site, e.g. "4010-fc-01"
  tags: string[],          // e.g. ["Quiz 4", "Space Complexity"]
  front: RichText,         // Prompt, theorem name, Agda type, or command
  hint?: RichText,         // Optional brief hint on the front face
  back: RichText           // Concise theorem statement, invariant, proof idea, or tactic
}>
```

### 3.6 `cheatSheet` (Required — Tab 3: 速查卡 & A4 打印模式)
Optimized for both on-screen cramming and `@media print` (standard & A4 compact 2-column print).

```ts
cheatSheet: {
  title: string,           // e.g. "CSC4010 一页 A4 手写速查卡蓝图"
  subtitle?: string,       // Exam aid reminder / printing guidance
  printTip?: string,       // Optional tip shown in UI banner
  sections: Array<{
    title: string,         // Section card title
    badge?: string,        // Optional tag, e.g. "Quiz 4" / "必背"
    items?: Array<{
      label: string,       // Short key/theorem/tactic name (supports $LaTeX$)
      value: RichText,     // Concise formula/rule/definition
      note?: RichText      // Optional tiny caveat
    }>,
    table?: {
      headers: string[],
      rows: RichText[][]
    },
    code?: CodeBlock,
    bullets?: RichText[]
  }>
}
```

### 3.7 `checklist` (Required — Tab 4: 掌握清单 & Overview Progress Bar)
Checklist completion directly powers each course's progress bar on the Overview dashboard (`localStorage`).

```ts
checklist: Array<{
  group: string,           // e.g. "Week 9 · 贪心算法与 MST"
  priority?: "must" | "quiz4" | "high" | "optional",
  items: Array<{
    id: string,            // Unique across entire site, e.g. "4120-chk-01"
    text: RichText,        // Concrete verifiable skill ("能独立写出 Cut Property 交换论证")
    hint?: string,         // Optional slide/HW reference
    topicId?: string       // Optional topic.id for quick jump
  }>
}>
```

---

## 4. Minimal Complete Example

```js
(function () {
  window.COURSE_MODULES = window.COURSE_MODULES || {};
  window.COURSE_MODULES["CSC4010"] = {
    code: "CSC4010",
    meta: {
      title: "Introduction to Theoretical Computer Science",
      zhTitle: "理论计算机科学导论",
      instructor: "Aditi Dudeja",
      examSummary: "Tue Dec 22, 2026 · 18:30–20:30 (2h) · Venue TBA",
      weightNote: "Final 30% · 4 Quizzes drop lowest = 40% (Quiz 4: Dec 15) · Midterm 30%",
      formatNote: "Midterm 允许 1 页单面手写 A4 速查纸；Final 政策待公告确认",
      scopeNote: "全学期（可计算性、时间复杂度、电路/Cook-Levin、空间复杂度、密码学）",
      strategy: [
        String.raw`**12 月 15 日前优先攻克 Quiz 4**：空间复杂度（Savitch / NL / $\mathbf{L}$）与密码学（OWF / PRG / PRF）占 40% Quiz 总分关键权重。`,
        String.raw`**12 月 16 日前归还已批改 Midterm 与 Quizzes** 给任课老师。`
      ],
      priorityTags: ["Quiz 4", "必考", "高频", "回顾"],
      quickJump: { label: "Quiz 4 专项备考", targetHash: "#course/CSC4010/quiz4" }
    },
    specialSection: {
      id: "quiz4",
      badge: "Dec 15 · 优先专项",
      title: "CSC4010 Quiz 4 专项备考",
      subtitle: "预计日期：Tue Dec 15, 2026 · 紧接 L24–L28 与 PS9",
      alertLevel: "urgent",
      summary: String.raw`Quiz 4 覆盖空间复杂度后半段与密码学基础，是期末前最紧迫的高权重测评。`,
      highlights: [
        String.raw`掌握 **Savitch 定理** $\text{NSPACE}(s(n)) \subseteq \text{DSPACE}(s(n)^2)$ 的递归中点构造。`,
        String.raw`掌握 **单向函数 (OWF)** 与 **伪随机生成器 (PRG)** 的不可区分性定义与归约套路。`
      ],
      ctaQuizTag: "Quiz 4",
      items: [
        {
          title: "STCON 与 NL-Completeness",
          tag: "必考归约",
          detail: String.raw`构型图（Configuration Graph）顶点数至多 $2^{O(\log n)} = \text{poly}(n)$，对数空间归约需**边生成边输出**。`,
          formula: String.raw`\text{STCON} \in \mathbf{NL}\text{-complete}, \quad \mathbf{NL} = \mathbf{coNL}`
        }
      ]
    },
    topics: [
      {
        id: "space-complexity",
        title: "空间复杂度 · Savitch 与对数空间",
        subtitle: "L18–L24 · Quiz 4 & Final 核心",
        priority: "quiz4",
        tags: ["Quiz 4", "必考", "空间复杂度"],
        weightHint: "极高 · 几乎必出定理证明或复杂度类包含关系",
        summary: String.raw`空间资源可复用，导致非确定性仅带来平方开销（Savitch），并产生 $\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE}$ 核心层级。`,
        refs: [{ label: "Lecture 24 (BB)", path: "../data/CSC4010/bb/Lecture_24.pdf" }],
        concepts: [
          {
            id: "4010-savitch",
            title: "Savitch 定理",
            enTerm: "Savitch's Theorem",
            importance: "core",
            explanation: String.raw`对于任意空间可构造函数 $s(n) \ge \log n$，非确定性空间可用确定性空间的平方模拟。核心思想是分治判断构型图上是否存在长度 $\le 2^k$ 的路径，每层递归仅需保存一个中点构型 $c_{\text{mid}}$，复用同一段工作带空间。`,
            formulas: [
              {
                label: "定理陈述",
                latex: String.raw`\text{NSPACE}(s(n)) \subseteq \text{DSPACE}\big(s(n)^2\big) \quad (s(n) \ge \log n)`,
                note: String.raw`直接推论：$\mathbf{NPSPACE} = \mathbf{PSPACE}$。`
              }
            ],
            pitfalls: [
              String.raw`必须满足 $s(n) \ge \log n$（否则连构型索引/计数器都放不下）。`,
              String.raw`Savitch 给出的是确定性**空间** $O(s(n)^2)$，但**时间**是 $2^{O(s(n)^2)}$，不能由此推出 $\mathbf{P}=\mathbf{NP}$！`
            ],
            workedExample: {
              title: "例题：计算 REACH(u, v, k) 的空间复杂度",
              problem: String.raw`构型图有 $N = 2^{O(s(n))}$ 个节点，验证从 $u$ 到 $v$ 是否存在长度 $\le 2^k$ 的路径。`,
              steps: [
                String.raw`递归深度最大为 $k = \lceil \log_2 N \rceil = O(s(n))$。`,
                String.raw`每一层递归仅需记录当前 $(u, v, k)$ 及枚举中的中点 $w$，耗费 $O(s(n))$ 空间。`,
                String.raw`先递归检查 $\text{REACH}(u, w, k-1)$，完成后**释放并复用**该子调用空间，再检查 $\text{REACH}(w, v, k-1)$。`
              ],
              answer: String.raw`总空间为深度 $\times$ 每层空间 $= O(s(n)) \cdot O(s(n)) = O(s(n)^2)$。`
            }
          }
        ]
      }
    ],
    quizBank: [
      {
        id: "4010-q01",
        type: "tf",
        tags: ["Quiz 4", "空间复杂度", "T/F Traps"],
        difficulty: "medium",
        question: String.raw`由 Savitch 定理 $\mathbf{NPSPACE} = \mathbf{PSPACE}$ 可以推出 $\mathbf{L} = \mathbf{NL}$。`,
        answer: false,
        explanation: String.raw`Savitch 定理对 $s(n) = \log n$ 仅给出 $\mathbf{NL} \subseteq \text{DSPACE}(\log^2 n)$，而 $\log^2 n$ 严格大于 $O(\log n)$。$\mathbf{L} \stackrel{?}{=} \mathbf{NL}$ 仍是著名未解问题。`,
        trap: String.raw`平方运算在多项式类 $\mathbf{PSPACE}$ 下封闭（$(n^k)^2 = n^{2k}$），但在对数空间下不封闭（$(\log n)^2 \neq O(\log n)$）！`,
        topicId: "space-complexity"
      }
    ],
    flashcards: [
      {
        id: "4010-fc01",
        tags: ["Quiz 4", "空间复杂度"],
        front: String.raw`写出核心复杂度类包含链（从 $\mathbf{L}$ 到 $\mathbf{EXPTIME}$），并标出哪些严格包含已证明。`,
        hint: "提示：结合空间层级定理与时间层级定理",
        back: String.raw`$\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE} = \mathbf{NPSPACE} \subseteq \mathbf{EXPTIME}$。已证严格包含：$\mathbf{L} \subsetneq \mathbf{PSPACE}$（Space Hierarchy）与 $\mathbf{P} \subsetneq \mathbf{EXPTIME}$（Time Hierarchy）。`
      }
    ],
    cheatSheet: {
      title: "CSC4010 一页 A4 速查卡蓝图",
      subtitle: "单面 A4 手写参考 · 聚焦核心定义、包含链与归约模板",
      sections: [
        {
          title: "复杂度类层级与空间定理",
          badge: "Quiz 4",
          items: [
            { label: "Savitch", value: String.raw`$\text{NSPACE}(s) \subseteq \text{DSPACE}(s^2)$ ($s \ge \log n$)` },
            { label: "Immerman–Szelepcsényi", value: String.raw`$\text{NSPACE}(s) = \text{coNSPACE}(s) \implies \mathbf{NL} = \mathbf{coNL}$` }
          ]
        }
      ]
    },
    checklist: [
      {
        group: "Quiz 4 · 空间复杂度与密码学",
        priority: "quiz4",
        items: [
          { id: "4010-chk-01", text: String.raw`能手写 Savitch 递归算法并解释为何空间为 $O(s(n)^2)$`, topicId: "space-complexity" }
        ]
      }
    ]
  };
})();
```

---

## 5. Pre-Submission Checklist for Course Specialists

Before finishing your `final-review/site/data/course_XXXX.js`:
1. Run `node --check final-review/site/data/course_XXXX.js` — MUST exit `0`.
2. Verify all IDs (`topic.id`, `concept.id`, `quiz.id`, `flashcard.id`, `checklistItem.id`) are unique and prefixed with the course number (e.g. `3120-...`, `4120-...`).
3. Verify every `path` in `refs` starts with `../data/` and exists on disk.
4. Check all LaTeX strings for accidental single-backslash escapes (`\f`, `\t`, `\n`, `\r`, `\b`) — prefer ``String.raw`...` ``.
5. Do NOT touch `index.html`, `styles/`, `js/`, `vendor/`, or `live_data.js`.
