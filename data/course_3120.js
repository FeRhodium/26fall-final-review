/**
 * course_3120.js — CSC3120 (Principles of Programming Languages · Zachary Sisco)
 * Deep Final Review Content Module (CUHK-SZ Fall 2026)
 * Loaded via classic script tag (file:// & HTTP compatible; no ES modules).
 */
(function () {
  "use strict";

  // Template tag preserving raw LaTeX backslashes while turning \` into a real backtick.
  // Inside RichText: use \`...\` ONLY as paired inline-code delimiters (never put an extra backtick inside).
  // Inside CodeBlock.content: use \` freely for authentic Agda object-language constructors (`ℕ, `zero, `suc, ` "x").
  function r(strings) {
    var out = strings.raw[0];
    for (var i = 1; i < arguments.length; i++) {
      out += arguments[i] + strings.raw[i];
    }
    return out.replace(/\\`/g, "`");
  }

  window.COURSE_MODULES = window.COURSE_MODULES || {};

  window.COURSE_MODULES["CSC3120"] = {
    code: "CSC3120",

    /* ======================================================================
       1. COURSE METADATA & EXAM STRATEGY
       ====================================================================== */
    meta: {
      title: "Principles of Programming Languages",
      zhTitle: "编程语言原理",
      instructor: "Zachary Sisco",
      examSummary: "Sun Dec 20, 2026 · 13:30–16:30 (3h) · Teaching Complex C502 (TxC 502) · Seat 11",
      weightNote: "期末基线权重 40%；若有利于总评，最低一次期中成绩的 30% 自动并入期末（期末最高占 70%）",
      formatNote: "机房上机考试（Agda 2.8.0 + agda-stdlib v2.3；支持本地 Emacs / 内置网页编辑器）· 网络仅限白名单三站 · 禁止携带个人电子设备与计算器 · 考场提供草稿纸",
      scopeNote: "全学期累计：PLFA Part 1（Naturals–Lists，不含 Equality）与 PLFA Part 2（Lambda, Properties, DeBruijn, More[仅 Sums 与 Empty Type], Inference）；不含 Bisimulation 与 W13 安全专题",
      strategy: [
        r`**权重调整机制**：Midterm 1（均分 33.47 / 中位 24）与 Midterm 2（均分 39.2 / 中位 42）得分普遍偏低。最终成绩按 $\max(0.3 M_1 + 0.3 M_2 + 0.4 F,\; 0.3 \max(M_1, M_2) + 0.7 F)$ 计算，期末发挥直接决定总评。`,
        r`**复习优先级排序**：优先完成 **Midterm 2 后新增章节 \`Inference\`**（双向类型推导、\`uniq-↑\`、\`synthesize/inherit\`、\`bidirectional-products\`）以及 **Part 2 核心内容**（\`Properties\` 的 Progress/Preservation 与 4 组规则变更分析、\`DeBruijn\` 索引与替换、\`More\` 的 Sums 与 Empty 形式化），再系统回顾 Part 1 证明模式。`,
        r`**机房编译与提交规范**：每完成一步即按 \`C-c C-l\` 保持整页处于可编译状态；若某段报错，先恢复为 \`?\` 重新加载。**交卷前不得残留 \`?\` 或使用 \`postulate\`**（均不计为完整证明）。避免对 \`synthesize ∅ 2+2\` 直接执行 \`C-c C-n\`（不等证明展开后超过数万字符）。`,
        r`**三类阻塞目标（Stuck Goal）处理准则（Lecture 22）**：(1) 函数等待参数构造子时，对对应参数执行 \`C-c C-c\`；(2) \`suc\` 位于加法右侧等非最外层位置时，引入算术引理并配合 \`rewrite\`；(3) 出现参数结构更小的同型目标时，执行递归调用，若需根据返回值分类讨论则使用 \`with\`。`,
        r`**书面分析题（Text Part）作答要点**：针对 \`≤-antisym-cases\` 省略理由、排中律不可证性、\`∃¬-implies-¬∀\` 与 \`¬Any⇔All¬\` 逆命题反例、Subject Expansion 双反例、\`zap\`/\`foo\`/删 \`ξ-·₁\`/\`δ\` 规则性质变化及 Products 合成/继承归属，均需按“结论 — 反例或规则依据 — 原理说明”完整书写。`
      ],
      priorityTags: ["必考", "Inference", "Part 2", "高频", "Part 1", "回顾"],
      quickJump: { label: "官方练习清单与机房规范", targetHash: "#course/CSC3120/practice-list" }
    },

    /* ======================================================================
       2. SPECIAL SECTION: OFFICIAL FINAL PRACTICE LIST & AGDA LAB GUIDE
       ====================================================================== */
    specialSection: {
      id: "practice-list",
      badge: "官方考纲 · 最高 70% 权重",
      title: "官方 Final Practice List 完整分类与 Agda 机房操作规范",
      subtitle: "严格对照 Zachary Sisco 官方 final-practice-list.html · 含 Agda 2.8.0 交互命令与权重计算说明",
      alertLevel: "urgent",
      summary: r`Zachary Sisco 于 12 月 1 日公告确认：课程主页的 **Final Exam Practice Problems** 列表完整覆盖期末考察范围（*"This list fully covers what you should study for the final exam"*），W14（Part 1）与 W15（Part 2）机房复习课均从中选题演练。以下按章节汇总全部 \`recommended\`、\`practice\`、\`stretch\` 题目及书面分析题，并列出机房 Agda 2.8.0 标准命令流与评分规则。`,
      highlights: [
        r`**明确排除范围**：\`Equality\` 标注为 **None**（不单独考察自定义相等构造，仅需使用标准库 \`refl/cong/sym/rewrite\`）；\`More\` 限定为 **Sums 与 Empty Type only**（不含 Unit、Lists 及替代编码）；\`Bisimulation\` 与 W13 Thu 软件安全专题不在期末清单中。`,
        r`**白名单参考文档**：考场仅允许访问课程主页 \`mypage.cuhk.edu.cn/zsisco/csc3120\`、交互教材 \`csc3120.initial-algebra.net\`（校内镜像 \`csc3120-cuhk.initial-algebra.net\`）及 \`agda.readthedocs.io\`。`,
        r`**核心交互键位**：\`C-c C-l\` 加载编译 · \`C-c C-c\` 变量模式拆分 · \`C-c C-,\` 查看目标与上下文 · \`C-c C-.\` 对比目标类型与洞内表达式推断类型 · \`C-c C-r\` 自动细化构造子 · \`C-c C-a\` 简单项搜索 · \`C-c C-space\` 填入洞 · \`C-c C-n\` 规范化求值 · \`C-c C-d\` 查询类型。`,
        r`**高频易混淆 Unicode**：对象语言类型冒号必须输入 \`\:\` 得到 \`⦂\`（不得使用 ASCII 冒号 \`:\`）；单步归约 \`—→\` 为 \`\em\to\`；多步归约 \`—↠\` 为 \`\em\rr-\`；对象语言抽象为 \`\Gl-\` 得到 \`ƛ\`（区别于元语言 \`\lambda\` 得到 \`λ\`）。`,
        r`**3 小时时间规划建议**：前 10 分钟通读全卷区分证明题与书面分析题；约 70 分钟完成 Part 1 与书面题；约 80 分钟重点完成 Part 2（\`Inference\`、\`Properties\`、\`DeBruijn\`、\`More\`）；最后 20 分钟逐题执行 \`C-c C-l\`，核查无残留洞与 \`postulate\`。`
      ],
      ctaQuizTag: "Inference",
      items: [
        {
          title: "Part 1 清单（上）：Naturals · Induction · Relations（不含 Equality）",
          tag: "Part 1 基础",
          detail: r`- **Naturals**：\`_^_\` (recommended)；\`Bin\` (stretch，**仅要求定义 \`inc\`、\`to\`、\`from\`**)。
- **Induction**：\`+-swap\` (rec)、\`*-distrib-+\` (rec)、\`*-assoc\` (rec)、\`0∸n≡0\` (practice, L22 Q1)、\`∸-+-assoc\` (practice, L22 Q1)。
- **Relations**：\`<-trans\` (rec)、\`≤→<\` 与 \`<→≤\` (rec)、\`≤-antisym-cases\` (practice，**书面题**：为何可省略两个混合分支)、\`trichotomy\` (practice, L22 Q2)、\`o+o≡e\` (stretch，官方备注 *short despite the label*，采用 3 行互递归)。
- **Equality**：**None（明确排除）**。`,
          refs: [
            { label: "官方 final-practice-list", path: "../data/CSC3120/site/final-practice-list.html" },
            { label: "Lecture 22 Part 1 复习", path: "../data/CSC3120/plfa/Lecture22-live.html" },
            { label: "Midterm 1 模拟卷与解答", path: "../data/CSC3120/site/Midterm1-practice.html" }
          ]
        },
        {
          title: "Part 1 清单（下）：Isomorphism · Connectives · Negation · Quantifiers · Decidable · Lists",
          tag: "Part 1 逻辑与列表",
          detail: r`- **Isomorphism**：\`≃-implies-≲\` (prac)、\`_⇔_\` (prac，后续章节直接依赖)。
- **Connectives**：\`⊎-comm\` (rec)、\`⊥-identityˡ\` (rec)、\`⊎-weak-×\` (rec + **书面题**：与分配律的关系)、\`⊎×-implies-×⊎\` (prac + **书面题**：逆命题反例)。
- **Negation**：\`<-irreflexive\` (rec)、\`⊎-dual-×\` (rec + **书面题**：另一条 De Morgan 律是否成立同构及对应弱化关系)。
- **Quantifiers**：\`∀-distrib-×\` (rec)、\`∃-distrib-⊎\` (rec)、\`∃¬-implies-¬∀\` (rec + **书面题**)、\`⊎∀-implies-∀⊎\` (prac + **书面题**)、\`∃×-implies-×∃\` (prac + **书面题**)、\`∃-even-odd\` (prac, L22 Q3)、\`∃-+-≤\` (prac)。
- **Decidable**：\`_<?_\` (rec, L8 Q3)、\`iff-erasure\` (rec)、\`_≡ℕ?_\` (prac, L23 Q4)。
- **Lists**：\`reverse-++-distrib\` (rec)、\`reverse-involutive\` (rec)、\`foldr-++\` (rec)、\`Any-++-⇔\` (rec)、\`¬Any⇔All¬\` (rec + **书面题**：互换 All 与 Any 对偶是否成立)、\`map-++-distribute\` (prac)、\`map-Tree\` (prac)、\`fold-Tree\` (prac)、\`Any?\` (stretch, L9 Q4)。`,
          refs: [
            { label: "Lecture 23 逻辑与可判定性复习", path: "../data/CSC3120/plfa/Lecture23-live.html" },
            { label: "PLFA Lists", path: "../data/CSC3120/plfa/Lists.html" }
          ]
        },
        {
          title: "Part 2 清单（上）：Lambda 与 Properties（STLC 核心及 4 组规则变更 Quiz）",
          tag: "Part 2 核心",
          detail: r`- **Lambda**：\`mul\` (rec, L10 Q1)、\`⊢mul\` (rec)、\`mulᶜ\` (prac)、\`plus-example\` (prac, L11 Q1)、\`⊢mulᶜ\` (prac)、**Typing 末尾 5-判断 Quiz**（逐项给出可推导类型或证明不可类型化）。
- **Properties**：\`unstuck\` (rec, L14 Q3)、\`progress′\` (prac)、\`value?\` (prac)、\`progress-preservation\` (prac，**书面题**：准确陈述两大定理)、\`subject_expansion\` (prac + **双反例**：含 \`case\` 与不含 \`case\` 各一)、\`stuck\` (prac)、\`Canonical-≃\` (prac，**仅需两方向函数，跳过往返等式**)。
- **Properties 4 组规则变更 Quiz**（逐一判定 Determinism、Progress、Preservation 真假并构造反例）：\`zap\` (L13 Q4)、\`foo\`、删 \`ξ-·₁\` (L13 Q4)、\`δ\` 规则（自然数作函数，关键在于非停机函数）。`,
          refs: [
            { label: "PLFA Lambda", path: "../data/CSC3120/plfa/Lambda.html" },
            { label: "PLFA Properties", path: "../data/CSC3120/plfa/Properties.html" },
            { label: "W09 进展与保持讲义", path: "../data/CSC3120/site/w09-1103.html" }
          ]
        },
        {
          title: "Part 2 清单（下）：DeBruijn · More[仅 Sums/Empty] · Inference（MT2 后核心）",
          tag: "MT2 后新增",
          detail: r`- **DeBruijn**：\`mul\` (rec)、\`V¬—→\` (prac)。
- **More**：\`More\` (rec) — **仅限 Sums（和类型）与 Empty Type（空类型）两部分**。
- **Inference（Midterm 2 后唯一全新章节）**：
  - \`bidirectional-mul\` (rec)：为乘法项添加 \`↑\` 与 \`↓\` 标注。
  - \`inference-multiplication\` (rec)：调用 \`synthesize\` 推导并验证擦除结果与 \`DeBruijn.mul\` 定义相等。
  - \`bidirectional-products\` (rec + **书面题**：写出乘积双向规则，指出哪些乘积项合成、哪些继承)。
  - \`inference-products\` (rec，长题：**完成 \`synthesize\` 与 \`inherit\` 分支，官方明示跳过 erasure**)。`,
          refs: [
            { label: "PLFA Inference", path: "../data/CSC3120/plfa/Inference.html" },
            { label: "Lecture 18-19 交互页面", path: "../data/CSC3120/plfa/Lecture18-19-live.html" },
            { label: "Lecture 20 推导专题练习", path: "../data/CSC3120/plfa/Lecture20-live.html" }
          ]
        },
        {
          title: "Agda 2.8.0 机房交互命令规范（Emacs / Exam App）",
          tag: "机房操作",
          detail: r`考场支持本地编译（Exam App 内 Emacs 或内置网页编辑器）与课程服务器在线编译。标准交互命令流如下：`,
          code: {
            lang: "text",
            title: "Agda 交互命令与使用限制",
            content: r`C-c C-l       加载并类型检查当前文件（将 ? 转换为编号洞 {! !}）
C-c C-,       查看当前洞的目标类型 (Goal) 与局部上下文 (Context)
C-u C-c C-,   查看未经规范化展开的原始目标类型
C-c C-.       同时显示目标类型 (Goal) 与洞内表达式的推断类型 (Have)
C-c C-c       对左端变量做模式拆分 (Case Split)；若无匹配构造子则生成 ()
              注意：不能对普通 λ x → ? 的参数执行 C-c C-c，需移至等号左侧或改写为 λ{ ... }
              注意：在 Inference 中不要对 with 后的 Dec 结果执行 C-c C-c，需手写 yes / no
C-c C-r       自动细化 (Refine)：当目标仅匹配唯一构造子时自动填入并生成子洞
C-c C-space   用洞内表达式闭合当前洞（Agda 自动补充必要括号）
C-c C-a       自动搜索简单证明项 (Auto)
C-c C-n       规范化求值 (Normalize)，适用于 2 <? 4、type-of double、go 100 2+2
              警告：切勿对 synthesize ∅ 2+2 执行 C-c C-n（x≢y 证据展开超过 5 万字符）
C-c C-d       查询任意表达式的推断类型 (Deduce Type)`
          },
          refs: [
            { label: "Practice Exam 上机模板", path: "../data/CSC3120/plfa/PracticeExam.html" }
          ]
        },
        {
          title: "70% 权重计算规则与评分细则",
          tag: "评分规则",
          detail: r`- **总评计算示例**：设 $M_1 = 35, M_2 = 65, F = 85$。原方案总评为 $0.3(35)+0.3(65)+0.4(85)=64.0$；顺延方案总评为 $0.3(65)+0.7(85)=\mathbf{79.0}$，系统自动取较大值。
- **自动评测约束**：不得修改题干预置的 \`module Answer\` 签名及检查项。残留 \`?\` / \`{!!}\` 或借助 \`postulate\` 绕过证明均不视为完整解。
- **书面分析题评分结构**：(1) 明确给出结论（成立 / 不成立，或 Remains true / Becomes false）；(2) 给出最小反例或对应构造子与推导规则；(3) 阐明底层原理（定义相等与命题相等的差异、直觉主义构造性要求、值不可归约引理 \`V¬—→\` 等）。`,
          formula: r`\text{Course Score} = \max\Big(0.3 M_1 + 0.3 M_2 + 0.4 F,\;\; 0.3 \max(M_1, M_2) + 0.7 F\Big)`
        }
      ]
    },

    /* ======================================================================
       3. TOPICS (10 DEEP EXAM-READY MODULES COVERING ALL 14 IN-SCOPE CHAPTERS)
       ====================================================================== */
    topics: [
      /* --------------------------------------------------------------------
         TOPIC 1: PART 2 · INFERENCE (HIGHEST YIELD POST-MT2)
         -------------------------------------------------------------------- */
      {
        id: "3120-inference",
        title: "Part 2 · Inference：双向类型推导（Bidirectional Type Inference）",
        subtitle: "W12–W13 · L18–L20 & Tutorial 10 · Midterm 2 后唯一全新章节",
        priority: "must",
        tags: ["必考", "Inference", "Part 2"],
        weightHint: "极高 · Midterm 2 未考，期末核心章节",
        summary: r`综合全学期内容的核心章节：将带少量类型标注的原始语法项（对应 \`Lambda\` 风格）划分为**合成项 \`Term⁺\`（↑）**与**继承项 \`Term⁻\`（↓）**，构造同时具备**健全性（Soundness）**与**完备性（Completeness）**的可判定类型检查器 \`synthesize\` / \`inherit\`，再经由擦除函数 \`∥_∥\` 生成内蕴类型的 \`DeBruijn\` 项并直接求值。`,
        refs: [
          { label: "PLFA Inference", path: "../data/CSC3120/plfa/Inference.html" },
          { label: "W12 Tue 讲义 (L18)", path: "../data/CSC3120/site/w12-1124.html" },
          { label: "W12 Thu 讲义 (L19)", path: "../data/CSC3120/site/w12-1126.html" },
          { label: "W13 Tue 练习 (L20)", path: "../data/CSC3120/site/w13-1201.html" },
          { label: "Lecture 18-19 源码", path: "../data/CSC3120/plfa/agda/Lecture18-19-live.lagda.md" },
          { label: "Tutorial 10 双向推导", path: "../data/CSC3120/plfa/Tutorial10.html" }
        ],
        concepts: [
          {
            id: "3120-inf-modes",
            title: "合成（↑）与继承（↓）双判断、语法分流与标注规则",
            enTerm: "Synthesize (↑) vs Inherit (↓)",
            importance: "core",
            explanation: r`**问题与动机**：在 \`Lambda\` 的单判断 $\Gamma \vdash M : A$ 中，函数抽象 $\lambda x.\, N$ 无法直接转化为算法，因为仅凭输入 $\Gamma$ 与项本身无法唯一确定参数类型 $A$（例如 $\lambda x.\, x$ 对任意类型 $A$ 均满足 $A \Rightarrow A$）。

**双向模式定义**：将类型判断拆分为两个互递归判断，全语言仅在 $M \downarrow A$ 一处显式携带类型标注：
- **合成判断（Synthesize）** $\Gamma \vdash M \uparrow A$：$\Gamma$ 与 $M$ 为输入，$A$ 为输出，对应语法类 \`Term⁺\`。
- **继承判断（Inherit）** $\Gamma \vdash M \downarrow A$：$\Gamma$、$M$、$A$ 均为输入，算法判定 $M$ 是否满足预期类型 $A$，对应语法类 \`Term⁻\`。

**语法分流原则**：
- **变量与消除子的主项采用合成（\`Term⁺\`）**：变量由上下文查表输出类型；应用 $L \cdot M$ 中函数 $L$ 合成 $A \Rightarrow B$，参数 $M$ 继承 $A$，应用整体合成 $B$；\`case\` 的被匹配项 $L$ 合成 $\mathbb{N}$。
- **构造子、绑定器与消除子侧分支采用继承（\`Term⁻\`）**：$\lambda x.\, N$、$\mathsf{zero}$、$\mathsf{suc}\, M$、\`case\` 整体及其两分支、$\mu x.\, N$ 均由外部预期类型向下分解。
- **模式切换（Switching）**：$M \uparrow \in \text{Term}^-$ 用于在继承位置放置合成项（先合成 $A$，再检验 $A \equiv B$）；$M \downarrow A \in \text{Term}^+$ 用于在合成位置放置继承项（以标注类型 $A$ 检验 $M \downarrow A$，并输出 $A$）。`,
            formulas: [
              {
                label: "合成规则（Term⁺：⊢var, _·_, ⊢↓）",
                latex: r`\frac{\Gamma \ni x : A}{\Gamma \vdash x \uparrow A}\;(\vdash\!\mathsf{var}) \qquad \frac{\Gamma \vdash L \uparrow A \Rightarrow B \quad \Gamma \vdash M \downarrow A}{\Gamma \vdash L \cdot M \uparrow B}\;(\_\!\cdot\!\_) \qquad \frac{\Gamma \vdash M \downarrow A}{\Gamma \vdash (M \downarrow A) \uparrow A}\;(\vdash\!\downarrow)`
              },
              {
                label: "继承规则（Term⁻：⊢ƛ, ⊢zero, ⊢suc, ⊢case, ⊢μ, ⊢↑）",
                latex: r`\frac{\Gamma, x:A \vdash N \downarrow B}{\Gamma \vdash (\lambda x.\, N) \downarrow A \Rightarrow B} \quad \frac{\Gamma \vdash L \uparrow \mathbb{N} \quad \Gamma \vdash M \downarrow A \quad \Gamma, x:\mathbb{N} \vdash N \downarrow A}{\Gamma \vdash \mathsf{case}\;L\;[\mathsf{zero}\Rightarrow M \mid \mathsf{suc}\;x \Rightarrow N] \downarrow A} \quad \frac{\Gamma \vdash M \uparrow A \quad A \equiv B}{\Gamma \vdash (M \uparrow) \downarrow B}`
              }
            ],
            table: {
              caption: "Inference 全部九类语法项规则对照（Lecture 20 原表）",
              headers: ["语法项", "所属类型", "推导规则", "检查器动作（输入 → 输出/校验）"],
              rows: [
                ["变量 `x`", "`Term⁺`", "`⊢var` (代码作 `⊢` 加反引号)", "在 $\\Gamma$ 中 `lookup` 查出类型 $A$ 输出"],
                ["应用 `L · M`", "`Term⁺`", "`_·_`", "先合成 $L \\uparrow A \\Rightarrow B$，再令 $M \\downarrow A$，输出 $B$"],
                ["标注 `M ↓ A`", "`Term⁺`", "`⊢↓`", "令 $M \\downarrow A$，输出 $A$（唯一携带类型的项）"],
                ["抽象 `ƛ x ⇒ N`", "`Term⁻`", "`⊢ƛ`", "预期类型必为 $A \\Rightarrow B$；在 $\\Gamma, x:A$ 下检验 $N \\downarrow B$"],
                ["零构造子", "`Term⁻`", "`⊢zero`", "预期类型必为 $\\mathbb{N}$"],
                ["后继构造子", "`Term⁻`", "`⊢suc`", "预期类型必为 $\\mathbb{N}$；递归检验子项 $\\downarrow \\mathbb{N}$"],
                ["自然数分支 `case`", "`Term⁻`", "`⊢case`", "合成 $L \\uparrow \\mathbb{N}$；两分支各自继承 $A$（`suc` 分支扩充 $x:\\mathbb{N}$）"],
                ["递归 `μ x ⇒ N`", "`Term⁻`", "`⊢μ`", "在 $\\Gamma, x:A$ 下检验 $N \\downarrow A$"],
                ["向上切换 `M ↑`", "`Term⁻`", "`⊢↑`", "合成 $M \\uparrow A$，再用 `_≟Tp_` 校验 $A \\equiv B$"]
              ]
            },
            code: {
              lang: "agda",
              title: "Agda 互递归语法 Term⁺ / Term⁻ 与双向判断 _⊢_↑_ / _⊢_↓_",
              content: r`data Term⁺ : Set
data Term⁻ : Set

data Term⁺ where
  \`_                    : Id → Term⁺
  _·_                   : Term⁺ → Term⁻ → Term⁺
  _↓_                   : Term⁻ → Type → Term⁺

data Term⁻ where
  ƛ_⇒_                  : Id → Term⁻ → Term⁻
  \`zero                 : Term⁻
  \`suc_                 : Term⁻ → Term⁻
  \`case_[zero⇒_|suc_⇒_] : Term⁺ → Term⁻ → Id → Term⁻ → Term⁻
  μ_⇒_                  : Id → Term⁻ → Term⁻
  _↑                    : Term⁺ → Term⁻

data _⊢_↑_ : Context → Term⁺ → Type → Set
data _⊢_↓_ : Context → Term⁻ → Type → Set

data _⊢_↑_ where
  ⊢\` : ∀ {Γ A x} → Γ ∋ x ⦂ A → Γ ⊢ \` x ↑ A
  _·_ : ∀ {Γ L M A B} → Γ ⊢ L ↑ A ⇒ B → Γ ⊢ M ↓ A → Γ ⊢ L · M ↑ B
  ⊢↓ : ∀ {Γ M A} → Γ ⊢ M ↓ A → Γ ⊢ (M ↓ A) ↑ A

data _⊢_↓_ where
  ⊢ƛ    : ∀ {Γ x N A B} → Γ , x ⦂ A ⊢ N ↓ B → Γ ⊢ ƛ x ⇒ N ↓ A ⇒ B
  ⊢zero : ∀ {Γ} → Γ ⊢ \`zero ↓ \`ℕ
  ⊢suc  : ∀ {Γ M} → Γ ⊢ M ↓ \`ℕ → Γ ⊢ \`suc M ↓ \`ℕ
  ⊢case : ∀ {Γ L M x N A} → Γ ⊢ L ↑ \`ℕ → Γ ⊢ M ↓ A → Γ , x ⦂ \`ℕ ⊢ N ↓ A
        → Γ ⊢ \`case L [zero⇒ M |suc x ⇒ N ] ↓ A
  ⊢μ    : ∀ {Γ x N A} → Γ , x ⦂ A ⊢ N ↓ A → Γ ⊢ μ x ⇒ N ↓ A
  ⊢↑    : ∀ {Γ M A B} → Γ ⊢ M ↑ A → A ≡ B → Γ ⊢ (M ↑) ↓ B`
            },
            pitfalls: [
              r`**切换符号方向**：\`M ↑\` 将 \`Term⁺\` 转为 \`Term⁻\`（用于参数位、函数体或分支体出现变量/应用的情形）；\`M ↓ A\` 将 \`Term⁻\` 转为 \`Term⁺\`（用于函数位直接出现 \`ƛ\`/\`μ\` 或作为顶层 \`Term⁺\` 的情形）。`,
              r`**\`case\` 匹配位置不加 \`↑\`**：\`case\` 第一参数要求 \`Term⁺\`，变量直接填入即可；\`zero\`/\`suc\` 分支体要求 \`Term⁻\`，若直接返回变量 \`"m"\` 则必须写为 \`"m" ↑\`。`,
              r`**\`C-c C-r\` 在 \`M ↓ A\` 处无法自动识别**：需在洞内手动键入 \`⊢↓\` 后再按 \`C-c C-r\`。`
            ],
            workedExamples: [
              {
                title: "Lecture 20 Q1 & Q2：为 double 添加双向标注并手写推导 ⊢double",
                problem: r`将递归加倍函数 $\mu d.\, \lambda n.\, \mathsf{case}\;n\;[\mathsf{zero}\Rightarrow \mathsf{zero} \mid \mathsf{suc}\;m \Rightarrow \mathsf{suc}(\mathsf{suc}(d \cdot m))]$ 标注为 \`Term⁺\`，并写出 \`⊢double : ∅ ⊢ double ↑ ℕ ⇒ ℕ\`。`,
                steps: [
                  r`外层 \`μ\` 属于 \`Term⁻\`，为使其成为 \`Term⁺\`，在最外层添加 \`↓ (ℕ ⇒ ℕ)\`。`,
                  r`\`case\` 的 scrutinee 为变量 \`"n"\`（本身为 \`Term⁺\`），不加 \`↑\`；\`zero\` 分支为构造子（\`Term⁻\`），不加 \`↑\`。`,
                  r`\`suc\` 分支中，应用 \`"d" · ("m" ↑)\` 的参数位要求 \`Term⁻\`，故 \`"m"\` 加 \`↑\`；应用整体为 \`Term⁺\`，置于 \`suc\` 内部（要求 \`Term⁻\`），故外层再加 \`↑\`。`,
                  r`推导按语法由外向内应用 \`⊢↓ → ⊢μ → ⊢ƛ → ⊢case\`；\`"n"\` 查表得 \`Z\`；进入 \`suc "m"\` 分支后上下文为 \`∅, "d", "n", "m"\`，故 \`"d"\` 为 \`S′ (S′ Z)\`，\`"m"\` 为 \`Z\`；两处 \`⊢↑\` 的等式证据均为 \`refl\`。`
                ],
                code: {
                  lang: "agda",
                  title: "double 标注与推导及 bidirectional-mul（官方推荐练习）",
                  content: r`double : Term⁺
double = (μ "d" ⇒ ƛ "n" ⇒
            \`case \` "n" [zero⇒ \`zero
                        |suc "m" ⇒ \`suc (\`suc (\` "d" · (\` "m" ↑) ↑)) ])
          ↓ (\`ℕ ⇒ \`ℕ)

⊢double : ∅ ⊢ double ↑ \`ℕ ⇒ \`ℕ
⊢double = ⊢↓ (⊢μ (⊢ƛ (⊢case (⊢\` Z) ⊢zero
            (⊢suc (⊢suc (⊢↑ ((⊢\` (S′ (S′ Z))) · (⊢↑ (⊢\` Z) refl)) refl))))))

-- 官方推荐习题 bidirectional-mul（复用 Term⁺ 定义的 plus）
mul : Term⁺
mul = (μ "*" ⇒ ƛ "m" ⇒ ƛ "n" ⇒
         \`case (\` "m")
           [zero⇒ \`zero
           |suc "m" ⇒ (plus · (\` "n" ↑) · (\` "*" · (\` "m" ↑) · (\` "n" ↑) ↑)) ↑ ])
        ↓ (\`ℕ ⇒ \`ℕ ⇒ \`ℕ)`
                },
                answer: r`整个 \`mul\` 包含 4 个绑定器，仅需在最外层标注 1 处类型 \`↓ (ℕ ⇒ ℕ ⇒ ℕ)\`。`
              }
            ]
          },
          {
            id: "3120-inf-uniq",
            title: "合成唯一性 uniq-↑ 与可判定类型检查器（Soundness & Completeness）",
            enTerm: "Uniqueness of Synthesis, synthesize & inherit",
            importance: "core",
            explanation: r`**前提（唯一性定理 \`uniq-↑\`）**：若函数要从 $\Gamma, M$ 计算出唯一类型，合成判断必须满足功能性：$\Gamma \vdash M \uparrow A \land \Gamma \vdash M \uparrow B \implies A \equiv B$。相对地，**继承判断不满足 \`uniq-↓\`**（例如 $\lambda x.\, x \uparrow$ 可同时继承 $\mathbb{N}\Rightarrow\mathbb{N}$ 与 $(\mathbb{N}\Rightarrow\mathbb{N})\Rightarrow(\mathbb{N}\Rightarrow\mathbb{N})$）。

**检查器规范（使用 \`Dec\` 而非 \`Maybe\`）**：
- **\`yes\` 分支保证健全性（Soundness）**：返回合法推导树（\`synthesize\` 返回 $\langle A, \vdash M \rangle$，\`inherit\` 返回 $\vdash M$）。
- **\`no\` 分支保证完备性（Completeness）**：返回反驳函数 $\neg(\dots)$，从语义上证明**不存在任何合法推导**，排除恒返回错误的退化实现。

**关键辅助引理**：\`_≟Tp_\`（类型相等判定）、\`dom≡\` / \`rng≡\`（函数类型构造子单射性）、\`ℕ≢⇒\`、\`uniq-∋\`、\`uniq-↑\`、\`ext∋\`、\`lookup\`、\`¬arg\` 与 \`¬switch\`。其中 \`¬arg\` 和 \`¬switch\` 均利用 \`rewrite uniq-↑ ⊢M ⊢M′\` 将假设推导中的未知类型与已合成类型统一，从而导出矛盾。`,
            formulas: [
              {
                label: "合成检查器类型签名（健全性 + 完备性）",
                latex: r`\mathsf{synthesize} : \forall (\Gamma : \mathsf{Context})\,(M : \mathsf{Term}^+) \to \mathsf{Dec}\big(\exists[A]\; \Gamma \vdash M \uparrow A\big)`
              },
              {
                label: "继承检查器类型签名",
                latex: r`\mathsf{inherit} : \forall (\Gamma : \mathsf{Context})\,(M : \mathsf{Term}^-)\,(A : \mathsf{Type}) \to \mathsf{Dec}\big(\Gamma \vdash M \downarrow A\big)`
              }
            ],
            code: {
              lang: "agda",
              title: "uniq-↑、¬arg、¬switch 与 synthesize / inherit 核心实现（Lecture 19）",
              content: r`uniq-↑ : ∀ {Γ M A B} → Γ ⊢ M ↑ A → Γ ⊢ M ↑ B → A ≡ B
uniq-↑ (⊢\` ∋x)     (⊢\` ∋x′)      = uniq-∋ ∋x ∋x′
uniq-↑ (⊢L · ⊢M)   (⊢L′ · ⊢M′)   = rng≡ (uniq-↑ ⊢L ⊢L′)
uniq-↑ (⊢↓ ⊢M)     (⊢↓ ⊢M′)      = refl

¬arg : ∀ {Γ A B L M} → Γ ⊢ L ↑ A ⇒ B → ¬ Γ ⊢ M ↓ A → ¬ (∃[ B′ ] Γ ⊢ L · M ↑ B′)
¬arg ⊢L ¬⊢M ⟨ B′ , ⊢L′ · ⊢M′ ⟩ rewrite dom≡ (uniq-↑ ⊢L ⊢L′) = ¬⊢M ⊢M′

¬switch : ∀ {Γ M A B} → Γ ⊢ M ↑ A → A ≢ B → ¬ Γ ⊢ (M ↑) ↓ B
¬switch ⊢M A≢B (⊢↑ ⊢M′ A′≡B) rewrite uniq-↑ ⊢M ⊢M′ = A≢B A′≡B

synthesize : ∀ (Γ : Context) (M : Term⁺) → Dec (∃[ A ] Γ ⊢ M ↑ A)
inherit    : ∀ (Γ : Context) (M : Term⁻) (A : Type) → Dec (Γ ⊢ M ↓ A)

synthesize Γ (\` x) with lookup Γ x
... | no  ¬∃             = no (λ{ ⟨ A , ⊢\` ∋x ⟩ → ¬∃ ⟨ A , ∋x ⟩ })
... | yes ⟨ A , ∋x ⟩     = yes ⟨ A , ⊢\` ∋x ⟩
synthesize Γ (L · M) with synthesize Γ L
... | no  ¬∃             = no (λ{ ⟨ B , ⊢L · _ ⟩  → ¬∃ ⟨ _ ⇒ B , ⊢L ⟩ })
... | yes ⟨ \`ℕ , ⊢L ⟩    = no (λ{ ⟨ _ , ⊢L′ · _ ⟩ → ℕ≢⇒ (uniq-↑ ⊢L ⊢L′) })
... | yes ⟨ A ⇒ B , ⊢L ⟩ with inherit Γ M A
...   | no  ¬⊢M          = no (¬arg ⊢L ¬⊢M)
...   | yes ⊢M           = yes ⟨ B , ⊢L · ⊢M ⟩
synthesize Γ (M ↓ A) with inherit Γ M A
... | no  ¬⊢M            = no (λ{ ⟨ B , ⊢↓ ⊢M ⟩ → ¬⊢M ⊢M })
... | yes ⊢M             = yes ⟨ A , ⊢↓ ⊢M ⟩

inherit Γ (ƛ x ⇒ N) \`ℕ      = no (λ ())
inherit Γ (ƛ x ⇒ N) (A ⇒ B) with inherit (Γ , x ⦂ A) N B
... | no  ¬⊢N               = no (λ{ (⊢ƛ ⊢N) → ¬⊢N ⊢N })
... | yes ⊢N                = yes (⊢ƛ ⊢N)
inherit Γ (μ x ⇒ N) A with inherit (Γ , x ⦂ A) N A
... | no  ¬⊢N               = no (λ{ (⊢μ ⊢N) → ¬⊢N ⊢N })
... | yes ⊢N                = yes (⊢μ ⊢N)
inherit Γ (M ↑) B with synthesize Γ M
... | no  ¬∃                = no (λ{ (⊢↑ ⊢M _) → ¬∃ ⟨ _ , ⊢M ⟩ })
... | yes ⟨ A , ⊢M ⟩ with A ≟Tp B
...   | no  A≢B             = no (¬switch ⊢M A≢B)
...   | yes A≡B             = yes (⊢↑ ⊢M A≡B)`
            },
            pitfalls: [
              r`**不要在 \`with synthesize ...\` 后对 \`Dec\` 结果使用 \`C-c C-c\`**：标准库 \`Dec\` 拆分会展开内部构造子而非 \`yes\`/\`no\`。应手动写出 \`... | no ¬p = ?\` 与 \`... | yes p = ?\`，再在 \`no\` 的 \`λ{ d → ? }\` 中对 \`d\` 使用 \`C-c C-c\`。`,
              r`**\`synthesize Γ (L · M)\` 中 \`L\` 合成 \`ℕ\` 时必须调用 \`uniq-↑\`**：反驳函数面对任意假设推导 \`⊢L′ · ⊢M′\`（其中 \`⊢L′\` 给 \`L\` 合成某个 \`A ⇒ B\`），必须通过 \`uniq-↑ ⊢L ⊢L′\` 得出 \`ℕ ≡ A ⇒ B\`，再传给 \`ℕ≢⇒\` 导出 \`⊥\`。`,
              r`**避免直接对 \`synthesize ∅ 2+2\` 或 \`synthesize ∅ double\` 执行 \`C-c C-n\`**：每个 \`S\` 节点均携带完整字符串不等证据，规范化展开约 5 万字符会导致界面阻塞。应使用 \`type-of M\`，或以等式断言 \`_ : synthesize ∅ double ≡ yes ⟨ ℕ ⇒ ℕ , ⊢double ⟩; _ = refl\`（代码里 \`ℕ\` 带反引号前缀）检验。`
            ],
            workedExamples: [
              {
                title: "Lecture 19 Q2：分析 6 个 type-of 表达式的求值结果与拒绝分支",
                problem: r`判定下列 6 个表达式经 \`type-of\` 求值的结果（\`just A\` 或 \`nothing\`），若为 \`nothing\` 则定位触发 \`no\` 的检查器分支。`,
                steps: [
                  r`(a) \`type-of (twoᶜ ↓ Ch)\` → **\`just Ch\`**：\`twoᶜ\` 合法继承 \`(ℕ ⇒ ℕ) ⇒ ℕ ⇒ ℕ\`。`,
                  r`(b) \`type-of (twoᶜ ↓ ℕ)\` → **\`nothing\`**：在 \`inherit Γ (ƛ x ⇒ N) ℕ = no (λ ())\` 分支直接拒绝。`,
                  r`(c) \`type-of (plus · two)\` → **\`just (ℕ ⇒ ℕ)\`**：部分应用合法，\`plus\` 合成 \`ℕ ⇒ ℕ ⇒ ℕ\`，应用参数 \`two\` 后输出 \`ℕ ⇒ ℕ\`。`,
                  r`(d) \`type-of ((two ↓ ℕ) · two)\` → **\`nothing\`**：在 \`synthesize Γ (L · M)\` 的 \`yes ⟨ ℕ , ⊢L ⟩\` 分支通过 \`ℕ≢⇒ (uniq-↑ ...)\` 拒绝。`,
                  r`(e) \`type-of ((ƛ "x" ⇒ "y" ↑) ↓ ℕ ⇒ ℕ)\` → **\`nothing\`**：\`lookup\` 查找未绑定变量 \`"y"\` 返回 \`no\`，经变量规则、\`⊢↑\`、\`⊢ƛ\`、\`⊢↓\` 逐层向上传递。`,
                  r`(f) \`type-of ((ƛ "x" ⇒ "x" ↑) ↓ ℕ ⇒ ℕ ⇒ ℕ)\` → **\`nothing\`**：\`⇒\` 右结合使预期体类型为 \`ℕ ⇒ ℕ\`，而 \`"x"\` 合成 \`ℕ\`，在 \`inherit Γ (M ↑) B\` 中 \`A ≟Tp B\` 返回 \`no A≢B\` 后经 \`¬switch\` 拒绝。`
                ],
                answer: r`双向检查器的四类拒绝根因一一对应：构造子与预期类型不匹配、非函数被应用、变量未绑定、以及 \`⊢↑\` 处合成类型与预期类型不等。`
              }
            ]
          },
          {
            id: "3120-inf-erasure",
            title: "推导擦除到 DeBruijn（∥_∥）与 Agda 自身的双向推导",
            enTerm: "Erasure to DeBruijn & Agda Bidirectionality",
            importance: "high",
            explanation: r`**擦除机制（Erasure）**：双向推导树 $\Gamma \vdash M \uparrow A$ 与 $\Gamma \vdash M \downarrow A$ 包含内蕴类型项 \`DB._⊢_\` 的全部结构，以及三类冗余信息：**变量名、\`S\` 中的 \`x ≢ y\` 不等证据、\`⊢↓\` 与 \`⊢↑\` 模式切换节点**。擦除函数 \`∥_∥Cx\`、\`∥_∥∋\`、\`∥_∥⁺\`、\`∥_∥⁻\` 剥离这三类信息，输出可直接由 \`DB.run\` 求值的去布鲁因项。

**Agda 语言的双向类型推导特征（Lecture 19 §9）**：
1. **构造子支持重载**（例如 \`_·_\` 同为 \`Term⁺\`、\`_⊢_↑_\` 与 \`DB._⊢_\` 的构造子）：构造子通过继承获取类型，预期类型消解重载歧义。
2. **已定义标识符具有唯一类型**：变量采用合成模式，每个作用域内标识符仅对应单一类型。
3. **顶层函数通常需显式类型签名**：函数抽象采用继承模式；若右端表达式本身可合成类型（例如函数应用 \`answer = 6 * 7\`），Agda 可省略类型签名直接合成。`,
            code: {
              lang: "agda",
              title: "擦除函数 ∥_∥ 与端到端执行函数 go（Lecture 19）",
              content: r`∥_∥Cx : Context → DB.Context
∥ ∅ ∥Cx             = DB.∅
∥ Γ , x ⦂ A ∥Cx     = ∥ Γ ∥Cx DB., A

∥_∥∋ : ∀ {Γ x A} → Γ ∋ x ⦂ A → ∥ Γ ∥Cx DB.∋ A
∥ Z ∥∋              = DB.Z
∥ S x≢ ∋x ∥∋        = DB.S ∥ ∋x ∥∋

∥_∥⁺ : ∀ {Γ M A} → Γ ⊢ M ↑ A → ∥ Γ ∥Cx DB.⊢ A
∥_∥⁻ : ∀ {Γ M A} → Γ ⊢ M ↓ A → ∥ Γ ∥Cx DB.⊢ A

∥ ⊢\` ⊢x ∥⁺          = DB.\` ∥ ⊢x ∥∋
∥ ⊢L · ⊢M ∥⁺        = ∥ ⊢L ∥⁺ DB.· ∥ ⊢M ∥⁻
∥ ⊢↓ ⊢M ∥⁺          = ∥ ⊢M ∥⁻             -- 剥离 ⊢↓ 切换节点

∥ ⊢ƛ ⊢N ∥⁻          = DB.ƛ ∥ ⊢N ∥⁻
∥ ⊢zero ∥⁻          = DB.\`zero
∥ ⊢suc ⊢M ∥⁻        = DB.\`suc ∥ ⊢M ∥⁻
∥ ⊢case ⊢L ⊢M ⊢N ∥⁻ = DB.case ∥ ⊢L ∥⁺ ∥ ⊢M ∥⁻ ∥ ⊢N ∥⁻
∥ ⊢μ ⊢M ∥⁻          = DB.μ ∥ ⊢M ∥⁻
∥ ⊢↑ ⊢M refl ∥⁻     = ∥ ⊢M ∥⁺             -- 匹配 refl 统一 A ≡ B 后剥离 ⊢↑

-- 端到端流程：类型检查 → 推导擦除 → 限步求值 → Maybe ℕ
go : ℕ → Term⁺ → Maybe ℕ
go g M with synthesize ∅ M
... | no _                = nothing
... | yes ⟨ A ⇒ B , ⊢M ⟩  = nothing
... | yes ⟨ \`ℕ , ⊢M ⟩     = DB.run g ∥ ⊢M ∥⁺`
            },
            pitfalls: [
              r`**\`∥ ⊢↑ ⊢M refl ∥⁻ = ∥ ⊢M ∥⁺\` 必须模式匹配 \`refl\`**：\`⊢↑\` 的前提 \`⊢M\` 类型为 \`Γ ⊢ M ↑ A\`，而结论预期类型为 \`B\`，并携带等式 \`A ≡ B\`；必须将等式匹配为 \`refl\` 方可将 \`A\` 与 \`B\` 统一。`
            ],
            workedExample: {
              title: "Tutorial 9 Ex 3：对 λd. λe. e d 标注双向箭头、构造推导并擦除",
              problem: r`在预期类型 $A = \mathbb{N} \Rightarrow (\mathbb{N} \Rightarrow \mathbb{N}) \Rightarrow \mathbb{N}$ 下，将 $\lambda d.\, \lambda e.\, e \cdot d$ 写为 \`Term⁻\`，写出类型推导及擦除结果 \`∥ checked ∥⁻\`。`,
              steps: [
                r`外层两层 \`ƛ\` 采用继承模式，依次将 \`"d" ⦂ ℕ\` 与 \`"e" ⦂ ℕ ⇒ ℕ\` 压入上下文。`,
                r`函数位 \`"e"\` 为变量（\`Term⁺\`），直接合成 \`ℕ ⇒ ℕ\`；参数位要求 \`Term⁻\`，故 \`"d"\` 标注为 \`"d" ↑\`；应用整体为 \`Term⁺\`，置于内层 \`ƛ\` 体（要求 \`Term⁻\`）中，外层再加 \`↑\`。`,
                r`推导树为 \`⊢ƛ (⊢ƛ (⊢↑ (⊢var Z · ⊢↑ (⊢var (S′ Z)) refl) refl))\`（Agda 代码中 \`⊢var\` 写为 \`⊢\` 加反引号）。`,
                r`擦除去除变量名、\`S′\` 证据与两层 \`⊢↑\`，得到 \`DB.ƛ (DB.ƛ (DB.# 0 DB.· DB.# 1))\`，即 \`ƛ ƛ (# 0 · # 1)\`。`
              ],
              code: {
                lang: "agda",
                title: "Tutorial 9 Ex 3 参考解",
                content: r`term : Term⁻
term = ƛ "d" ⇒ ƛ "e" ⇒ ((\` "e" · (\` "d" ↑)) ↑)

-- 擦除结果 ≡ DB.ƛ (DB.ƛ (DB.# 0 DB.· DB.# 1))`
              }
            }
          },
          {
            id: "3120-inf-products",
            title: "核心扩展练习：bidirectional-products 与 inference-products",
            enTerm: "Bidirectional Typing & Inference for Products",
            importance: "core",
            explanation: r`**考纲要求**：官方 \`final-practice-list\` 将 **\`bidirectional-products\`** 与 **\`inference-products\`** 列为 recommended，书面部分明确要求写出乘积的双向推导规则并区分合成与继承归属，代码部分要求实现 \`synthesize\` 与 \`inherit\` 分支（跳过擦除）。

**合成与继承归属结论**：
- **乘积构造子（Pair）\`⟨ M , N ⟩\` 属于继承（\`Term⁻\`）**：预期类型必为 $A \times B$，拆分后分别检验 $M \downarrow A$ 与 $N \downarrow B$。
- **乘积消除子（Projections）\`proj₁ L\` 与 \`proj₂ L\` 属于合成（\`Term⁺\`）**：主项 $L$ 合成 $A \times B$，随后 \`proj₁ L\` 输出 $A$，\`proj₂ L\` 输出 $B$。
- *（若同时考虑 \`case× L [⟨ x , y ⟩⇒ N ]\`，同样遵循“主项合成、整体与分支继承”：$L \uparrow A \times B$，分支体 $N$ 在 $\Gamma, x:A, y:B$ 下继承 $C$，整体属于 \`Term⁻\`。）*`,
            formulas: [
              {
                label: "Products 双向推导三条规则（⊢⟨,⟩ 继承；⊢proj₁ 与 ⊢proj₂ 合成）",
                latex: r`\frac{\Gamma \vdash M \downarrow A \quad \Gamma \vdash N \downarrow B}{\Gamma \vdash \langle M, N \rangle \downarrow A \times B}\;(\vdash\langle,\rangle) \qquad \frac{\Gamma \vdash L \uparrow A \times B}{\Gamma \vdash \mathsf{proj}_1\,L \uparrow A}\;(\vdash\mathsf{proj}_1) \qquad \frac{\Gamma \vdash L \uparrow A \times B}{\Gamma \vdash \mathsf{proj}_2\,L \uparrow B}\;(\vdash\mathsf{proj}_2)`
              }
            ],
            code: {
              lang: "agda",
              title: "bidirectional-products 与 inference-products 核心 Agda 模板（跳过擦除）",
              content: r`-- 1. Type 增加 _\`×_ : Type → Type → Type，并补充 _≟Tp_ 与类型不等引理：
fst≡ : ∀ {A A′ B B′} → A \`× B ≡ A′ \`× B′ → A ≡ A′
fst≡ refl = refl

snd≡ : ∀ {A A′ B B′} → A \`× B ≡ A′ \`× B′ → B ≡ B′
snd≡ refl = refl

ℕ≢× : ∀ {A B} → \`ℕ ≢ A \`× B
ℕ≢× ()

⇒≢× : ∀ {A B C D} → (A ⇒ B) ≢ (C \`× D)
⇒≢× ()

-- 2. 语法扩展：
--   Term⁺ 新增：\`proj₁_ : Term⁺ → Term⁺   与   \`proj₂_ : Term⁺ → Term⁺
--   Term⁻ 新增：\`⟨_,_⟩  : Term⁻ → Term⁻ → Term⁻

-- 3. uniq-↑ 新增两行：
--   uniq-↑ (⊢proj₁ ⊢L) (⊢proj₁ ⊢L′) = fst≡ (uniq-↑ ⊢L ⊢L′)
--   uniq-↑ (⊢proj₂ ⊢L) (⊢proj₂ ⊢L′) = snd≡ (uniq-↑ ⊢L ⊢L′)

-- 4. synthesize 新增（以 \`proj₁ 为例，\`proj₂ 对称）：
synthesize Γ (\`proj₁ L) with synthesize Γ L
... | no  ¬∃             = no (λ{ ⟨ A , ⊢proj₁ ⊢L ⟩  → ¬∃ ⟨ A \`× _ , ⊢L ⟩ })
... | yes ⟨ \`ℕ , ⊢L ⟩    = no (λ{ ⟨ _ , ⊢proj₁ ⊢L′ ⟩ → ℕ≢× (uniq-↑ ⊢L ⊢L′) })
... | yes ⟨ _ ⇒ _ , ⊢L ⟩ = no (λ{ ⟨ _ , ⊢proj₁ ⊢L′ ⟩ → ⇒≢× (uniq-↑ ⊢L ⊢L′) })
... | yes ⟨ A \`× B , ⊢L ⟩ = yes ⟨ A , ⊢proj₁ ⊢L ⟩

-- 5. inherit 新增（构造子 \`⟨ M , N ⟩ 仅继承 A \`× B）：
inherit Γ \`⟨ M , N ⟩ \`ℕ      = no (λ ())
inherit Γ \`⟨ M , N ⟩ (A ⇒ B) = no (λ ())
inherit Γ \`⟨ M , N ⟩ (A \`× B) with inherit Γ M A
... | no  ¬⊢M                 = no (λ{ (⊢⟨ ⊢M , _ ⟩) → ¬⊢M ⊢M })
... | yes ⊢M with inherit Γ N B
...   | no  ¬⊢N               = no (λ{ (⊢⟨ _ , ⊢N ⟩) → ¬⊢N ⊢N })
...   | yes ⊢N                = yes (⊢⟨ ⊢M , ⊢N ⟩)`
            },
            pitfalls: [
              r`**原有分支必须补齐乘积类型的拒绝情况**：\`Type\` 新增 $A \times B$ 后，原有 \`synthesize Γ (L · M)\`、\`inherit Γ (ƛ x ⇒ N) (A × B)\`、\`inherit Γ zero (A × B)\`、\`inherit Γ (suc M) (A × B)\`、\`inherit Γ (case ...) A\` 以及 \`_≟Tp_\` 均须补充对应分支，否则覆盖性检查不通过。`,
              r`**\`L · M\` 与 \`case\` 中的反驳引理**：当 \`L\` 合成 $A \times B$ 时，需借助 \`×≢⇒ (uniq-↑ ⊢L ⊢L′)\` 或 \`ℕ≢× (uniq-↑ ⊢L′ ⊢L)\` 推出矛盾。`
            ]
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 2: PART 2 · MORE (SUMS & EMPTY TYPE ONLY)
         -------------------------------------------------------------------- */
      {
        id: "3120-more",
        title: "Part 2 · More：STLC 扩展（聚焦 Sums 与 Empty Type）",
        subtitle: "W11 · L17 · 官方清单限定 Sums 与 Empty，不含 Unit 与 Lists",
        priority: "must",
        tags: ["必考", "Part 2"],
        weightHint: "极高 · 官方限定 Sums 与 Empty 形式化",
        summary: r`掌握在内蕴类型语言（\`DeBruijn\` 风格）中引入新语言特性的 6 步标准流程。**严格按官方 \`final-practice-list\` 聚焦 Sums（和类型 $A \uplus B$）与 Empty Type（空类型 $\bot$）**，同时掌握 Lecture 17 对 \`let\` 与乘积规则变动的分析方法。`,
        refs: [
          { label: "PLFA More", path: "../data/CSC3120/plfa/More.html" },
          { label: "W11 Tue 讲义 (L17)", path: "../data/CSC3120/site/w11-1117.html" },
          { label: "Lecture 17 源码", path: "../data/CSC3120/plfa/agda/Lecture17-live.lagda.md" }
        ],
        concepts: [
          {
            id: "3120-more-recipe",
            title: "内蕴类型扩展的 6 步流程与规则变更分析",
            enTerm: "Intrinsic Extension Recipe",
            importance: "core",
            explanation: r`**考纲边界**：官方 \`final-practice-list\` 明确限定 \`More (recommended): the sums and empty type parts only\`，Unit（\`⊤\`）与 Lists（\`List A\`）不在期末清单内。

**内蕴语言扩展 6 步流程**（\`eval\` 保持不变）：
1. **\`Type\`**：新增类型构造子（如和类型 $A \uplus B$、空类型 $\bot$）。
2. **\`_⊢_\`**：将外蕴类型规则去除项与变量名，直接定义为内蕴项构造子。
3. **\`rename\`**：按项结构递归；每进入 1 个绑定器套一层 \`ext ρ\`（双绑定器如 \`case×\` 套 \`ext (ext ρ)\`）。
4. **\`subst\`**：按项结构递归；每进入 1 个绑定器套一层 \`exts σ\`（双绑定器套 \`exts (exts σ)\` 并定义双替换 \`_[_][_]\`）。
5. **\`Value\`**：仅为含合法值形态的类型新增构造子（\`let\` 与空类型 \`⊥\` 均无新值）。
6. **\`_—→_\` 与 \`progress\`**：为所有待求值子项补充 \`ξ\` 规则，为消除子匹配构造子值的情形补充 \`β\`（或 \`δ\`）规则，再于 \`progress\` 中逐项 \`with progress ...\` 完成归纳。`,
            table: {
              caption: "More 各语言特性 6 要素对照（标注 [考纲核心] 为官方清单指定范围）",
              headers: ["特性", "新类型", "新项构造子", "新值", "新绑定变量数"],
              rows: [
                ["**Sums [考纲核心]**", "$A \\uplus B$", "`inj₁ M`, `inj₂ N`, `case⊎ L M N`", "`inj₁ V`, `inj₂ W`", "`M` 绑 1 个 (`A`)，`N` 绑 1 个 (`B`)"],
                ["**Empty [考纲核心]**", "$\\bot$", "`case⊥ L`", "**无**", "0 个"],
                ["Let（L17 模板）", "无", "`let M N`", "无", "`N` 绑 1 个 (`A`)"],
                ["Products（L17 / Inf 用）", "$A \\times B$", "`⟨ M , N ⟩`, `proj₁ L`, `proj₂ L` / `case×`", "`⟨ V , W ⟩`", "`proj` 绑 0 个；`case×` 绑 2 个"],
                ["Unit / Lists（非清单）", "$\\top$ / `List A`", "`tt` / `[]`, `∷`, `caseL`", "`tt` / `[]`, `V ∷ W`", "0 个 / `caseL` 绑 2 个"]
              ]
            },
            workedExample: {
              title: "Lecture 17 Q3：两条规则变更分析（删 β-let 的 Value 前提 vs 修改 β-proj₁）",
              problem: r`(a) 若删去 \`β-let\` 的 \`Value V\` 前提（改为 \`let M N —→ N [ M ]\`），确定性与 Progress 如何变化？(b) 若将 \`β-proj₁\` 错写为返回第二分量 \`W\`，Agda 在内蕴风格下是否接受？在 \`Lambda\` 外蕴风格下三大性质如何变化？`,
              steps: [
                r`**(a) Determinism 变为 FALSE**：反例 \`let (con 2 * con 2) (# 0 * # 0)\` 可经 \`ξ-let δ-*\` 步进至 \`let (con 4) (# 0 * # 0)\`，也可直接经新 \`β-let\` 步进至 \`(con 2 * con 2) * (con 2 * con 2)\`。**Progress 保持 TRUE**（仅增加归约路径，未删除已有规则）。`,
                r`**(b) 内蕴风格下 Agda 编译阶段直接拒绝**：\`_—→_\` 的类型强制左右两项同属 \`Γ ⊢ A\`，而 \`proj₁ ⟨ V , W ⟩ : Γ ⊢ A\` 与 \`W : Γ ⊢ B\` 类型不一致，编译器报错 \`B != A of type Type\`，静态排除破坏 Preservation 的规则。`,
                r`**(b) 外蕴风格（Lambda）下**：\`_—→_\` 关联任意两项，定义本身可通过编译；**Determinism 与 Progress 保持 TRUE**，但 **Preservation 变为 FALSE**（例如 \`proj₁ ⟨ zero , ƛ x ⇒ x ⟩\` 由 \`ℕ\` 步进为函数类型）。`
              ]
            }
          },
          {
            id: "3120-more-sums",
            title: "Sums（和类型 A ⊎ B）完整形式化与 swap⊎",
            enTerm: "Sum Types Formalisation",
            importance: "core",
            explanation: r`**定义与类型规则**：和类型（Disjoint Sum / Tagged Union）$A \uplus B$ 对应逻辑析取，包含两个引入构造子（左注入 \`inj₁\`、右注入 \`inj₂\`）与一个消除子（\`case⊎\`）。\`case⊎ L M N\` 要求 $L : A \uplus B$，且在 $\Gamma, A$ 下 $M : C$、在 $\Gamma, B$ 下 $N : C$。

**求值规则（Call-by-Value）**：
- 注入构造子内部按 \`ξ-inj₁\` 与 \`ξ-inj₂\` 归约直至成为值 \`V-inj₁\` / \`V-inj₂\`。
- \`case⊎\` 首先通过 \`ξ-case⊎\` 将主项 $L$ 归约到值；若为 \`inj₁ V\` 则经 \`β-inj₁\` 执行单替换 \`M [ V ]\`，若为 \`inj₂ W\` 则经 \`β-inj₂\` 执行单替换 \`N [ W ]\`。`,
            formulas: [
              {
                label: "Sums 外蕴类型规则（⊎-I₁, ⊎-I₂, ⊎-E）",
                latex: r`\frac{\Gamma \vdash M : A}{\Gamma \vdash \mathsf{inj}_1\,M : A \uplus B} \qquad \frac{\Gamma \vdash N : B}{\Gamma \vdash \mathsf{inj}_2\,N : A \uplus B} \qquad \frac{\Gamma \vdash L : A \uplus B \quad \Gamma, x:A \vdash M : C \quad \Gamma, y:B \vdash N : C}{\Gamma \vdash \mathsf{case}_\uplus\,L\,[\mathsf{inj}_1\,x \Rightarrow M \mid \mathsf{inj}_2\,y \Rightarrow N] : C}`
              },
              {
                label: "Sums 核心 β 归约规则",
                latex: r`\frac{\mathsf{Value}\;V}{\mathsf{case}_\uplus\,(\mathsf{inj}_1\,V)\,[\mathsf{inj}_1\,x\Rightarrow M \mid \mathsf{inj}_2\,y\Rightarrow N] \longrightarrow M[x := V]} \qquad \frac{\mathsf{Value}\;W}{\mathsf{case}_\uplus\,(\mathsf{inj}_2\,W)\,[\mathsf{inj}_1\,x\Rightarrow M \mid \mathsf{inj}_2\,y\Rightarrow N] \longrightarrow N[y := W]}`
              }
            ],
            code: {
              lang: "agda",
              title: "Sums 在 DeBruijn 内蕴风格中的完整 6 步形式化",
              content: r`-- 1. Type 新增：_\`⊎_ : Type → Type → Type

-- 2. _⊢_ 新增：
\`inj₁  : ∀ {Γ A B} → Γ ⊢ A → Γ ⊢ A \`⊎ B
\`inj₂  : ∀ {Γ A B} → Γ ⊢ B → Γ ⊢ A \`⊎ B
case⊎  : ∀ {Γ A B C} → Γ ⊢ A \`⊎ B → Γ , A ⊢ C → Γ , B ⊢ C → Γ ⊢ C

-- 3. rename & subst 新增（M 与 N 各自绑定 1 个变量，均需 ext / exts）：
rename ρ (\`inj₁ M)      = \`inj₁ (rename ρ M)
rename ρ (\`inj₂ N)      = \`inj₂ (rename ρ N)
rename ρ (case⊎ L M N)  = case⊎ (rename ρ L) (rename (ext ρ) M) (rename (ext ρ) N)

subst σ (\`inj₁ M)       = \`inj₁ (subst σ M)
subst σ (\`inj₂ N)       = \`inj₂ (subst σ N)
subst σ (case⊎ L M N)   = case⊎ (subst σ L) (subst (exts σ) M) (subst (exts σ) N)

-- 4. Value 新增：
V-inj₁ : ∀ {Γ A B} {V : Γ ⊢ A} → Value V → Value (\`inj₁ {B = B} V)
V-inj₂ : ∀ {Γ A B} {W : Γ ⊢ B} → Value W → Value (\`inj₂ {A = A} W)

-- 5. _—→_ 新增：
ξ-inj₁  : ∀ {Γ A B} {M M′ : Γ ⊢ A} → M —→ M′ → \`inj₁ {B = B} M —→ \`inj₁ M′
ξ-inj₂  : ∀ {Γ A B} {N N′ : Γ ⊢ B} → N —→ N′ → \`inj₂ {A = A} N —→ \`inj₂ N′
ξ-case⊎ : ∀ {Γ A B C} {L L′ : Γ ⊢ A \`⊎ B} {M : Γ , A ⊢ C} {N : Γ , B ⊢ C}
        → L —→ L′ → case⊎ L M N —→ case⊎ L′ M N
β-inj₁  : ∀ {Γ A B C} {V : Γ ⊢ A} {M : Γ , A ⊢ C} {N : Γ , B ⊢ C}
        → Value V → case⊎ (\`inj₁ V) M N —→ M [ V ]
β-inj₂  : ∀ {Γ A B C} {W : Γ ⊢ B} {M : Γ , A ⊢ C} {N : Γ , B ⊢ C}
        → Value W → case⊎ (\`inj₂ W) M N —→ N [ W ]

-- 6. progress 新增：
progress (\`inj₁ M) with progress M
... | step M—→M′ = step (ξ-inj₁ M—→M′)
... | done VM    = done (V-inj₁ VM)
progress (\`inj₂ N) with progress N
... | step N—→N′ = step (ξ-inj₂ N—→N′)
... | done VN    = done (V-inj₂ VN)
progress (case⊎ L M N) with progress L
... | step L—→L′       = step (ξ-case⊎ L—→L′)
... | done (V-inj₁ VL) = step (β-inj₁ VL)
... | done (V-inj₂ VL) = step (β-inj₂ VL)

-- 示例：swap⊎（两分支中的 # 0 分别指向新绑定的 x : A 与 y : B）
swap⊎ : ∀ {Γ A B} → Γ ⊢ A \`⊎ B ⇒ B \`⊎ A
swap⊎ = ƛ (case⊎ (# 0) (\`inj₂ (# 0)) (\`inj₁ (# 0)))`
            },
            pitfalls: [
              r`**\`V-inj₁\` 与 \`ξ-inj₁\` 的隐式类型参数**：声明 \`Value (inj₁ {B = B} V)\`（代码里构造子带反引号前缀）时，另一侧类型 \`B\` 不在 \`V : Γ ⊢ A\` 中出现，必须在 \`∀ {Γ A B}\` 中声明并显式传 \`{B = B}\` 给 \`inj₁\`，否则产生未解元变量。`,
              r`**\`case⊎\` 三处 \`# 0\` 的绑定目标各不相同**：主项 \`L\` 中 \`# 0\` 指向外层 \`ƛ\` 参数 \`z : A ⊎ B\`；左分支 \`M\` 中 \`# 0\` 指向新绑定的 \`x : A\`；右分支 \`N\` 中 \`# 0\` 指向新绑定的 \`y : B\`。`
            ]
          },
          {
            id: "3120-more-empty",
            title: "Empty Type（空类型 ⊥）完整形式化与 ξ-case⊥ 必要性",
            enTerm: "Empty Type Formalisation",
            importance: "core",
            explanation: r`**定义与性质**：空类型 $\bot$ 对应逻辑假命题（爆炸原理 *ex falso quodlibet*）：
- **无引入规则**：因此没有任何 \`Value\` 构造子，也不存在 β 归约规则。
- **有消除规则 \`case⊥\`**：由 $\Gamma \vdash L : \bot$ 可推出任意类型 $\Gamma \vdash \mathsf{case}_\bot\,L\,[] : A$（对应 Agda 中的 \`⊥-elim\`）。
- **必须包含 1 条 \`ξ-case⊥\` 规则**：尽管空类型不存在闭合值，但因语言支持递归 \`μ\`，空类型存在闭合非停机项（如 $\mu x.\, x : \bot$）。若缺少 \`ξ-case⊥\`，闭合良类型项 \`case⊥ (μ x ⇒ x)\` 既非值又无法归约，将破坏 Progress。`,
            formulas: [
              {
                label: "Empty Type 类型规则与唯一归约规则（仅有 ξ，无 β）",
                latex: r`\frac{\Gamma \vdash L : \bot}{\Gamma \vdash \mathsf{case}_\bot\,L\,[] : A}\;(\bot\text{-E}) \qquad \frac{L \longrightarrow L'}{\mathsf{case}_\bot\,L\,[] \longrightarrow \mathsf{case}_\bot\,L'\,[]}\;(\xi\text{-}\mathsf{case}_\bot)`
              }
            ],
            code: {
              lang: "agda",
              title: "Empty Type 在 DeBruijn 内蕴风格中的完整形式化与 from⊎⊥",
              content: r`-- 1. Type 新增：\`⊥ : Type

-- 2. _⊢_ 新增（结果类型 A 任意，不绑定新变量）：
case⊥ : ∀ {Γ A} → Γ ⊢ \`⊥ → Γ ⊢ A

-- 3. rename & subst 新增：
rename ρ (case⊥ L) = case⊥ (rename ρ L)
subst  σ (case⊥ L) = case⊥ (subst σ L)

-- 4. Value：无新增构造子（空类型无值）

-- 5. _—→_ 新增（仅有 ξ 规则，无 β 规则）：
ξ-case⊥ : ∀ {Γ A} {L L′ : Γ ⊢ \`⊥} → L —→ L′ → case⊥ {A = A} L —→ case⊥ L′

-- 6. progress 新增（done 分支用荒谬模式 () 直接消去）：
progress (case⊥ L) with progress L
... | step L—→L′ = step (ξ-case⊥ L—→L′)
... | done ()

-- 示例：A ⊎ ⊥ ⇒ A（对应 Part 1 的 ⊥-identityʳ）
from⊎⊥ : ∀ {Γ A} → Γ ⊢ A \`⊎ \`⊥ ⇒ A
from⊎⊥ = ƛ (case⊎ (# 0) (# 0) (case⊥ (# 0)))`
            },
            pitfalls: [
              r`**空类型的归约规则数量**：Empty Type 共有 **1 条**归约规则（\`ξ-case⊥\`），而非 0 条。无 β 规则不等于无归约规则。`,
              r`**\`progress (case⊥ L)\` 中 \`done ()\` 的类型学依据**：前提给出 $L : \emptyset \vdash \bot$，而 \`Value\` 的所有构造子均不产生 $\bot$ 类型的项，Agda 自动判定 \`Value L\` 为空类型。`
            ]
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 3: PART 2 · DEBRUIJN
         -------------------------------------------------------------------- */
      {
        id: "3120-debruijn",
        title: "Part 2 · DeBruijn：内蕴类型项、去布鲁因索引与同时替换",
        subtitle: "W10 · L15–L16 & Tutorial 9 · 推导即项、内建 Preservation",
        priority: "must",
        tags: ["必考", "Part 2"],
        weightHint: "极高 · 重点掌握 DeBruijn.mul、V¬—→ 与索引换算",
        summary: r`从外蕴类型（先定义原始项再附加类型推导）转向内蕴类型（类型直接作为项数据类型的索引）：省略项与变量名，仅保留推导结构与去布鲁因索引（De Bruijn index）。结果是语法层面排除一切非法类型项，且 **Preservation 直接由 \`_—→_\` 的类型签名静态保证**。`,
        refs: [
          { label: "PLFA DeBruijn", path: "../data/CSC3120/plfa/DeBruijn.html" },
          { label: "W10 Tue 讲义 (L15)", path: "../data/CSC3120/site/w10-1110.html" },
          { label: "W10 Thu 讲义 (L16)", path: "../data/CSC3120/site/w10-1112.html" },
          { label: "Tutorial 9 绑定与替换精讲", path: "../data/CSC3120/plfa/Tutorial9.html" }
        ],
        concepts: [
          {
            id: "3120-db-intrinsic",
            title: "去布鲁因索引计数法、内蕴项构造与 # n 智能构造子",
            enTerm: "Intrinsic Typing & De Bruijn Indexing",
            importance: "core",
            explanation: r`**外蕴与内蕴表示对比**：
- 外蕴（\`Lambda\`）：\`Γ ∋ x ⦂ A\` 与 \`Γ ⊢ M ⦂ A\`；\`S\` 需携带 \`x ≢ y\` 处理变量遮蔽（Shadowing）。
- 内蕴（\`DeBruijn\`）：\`Γ ∋ A\` 与 \`Γ ⊢ A\`；上下文简化为类型列表 \`∅ | Γ , A\`；\`Z\` 指向最近绑定器（\`# 0\`），\`S\` 向外越过一层（\`# n\` 等价于 \`n\` 层 \`S\` 作用在 \`Z\` 上），消除变量名冲突与遮蔽，使 α-等价项在语法上严格同一。

**语法树路径计数规则（Tutorial 9）**：
1. 从变量出现节点出发，置初始计数为 $0$，沿语法树向上回溯至其绑定器，每越过一个绑定器计数加 $1$。
2. 若回溯至根节点仍未遇到绑定器（自由变量），则沿外部上下文 $\Gamma$ 从右向左（最新绑定在最右）继续计数。
3. 对同时绑定多个变量的模式（如 $\mathsf{let}\;(u, v) = P\;\mathsf{in}\;Q$ 或 \`case×\`），按从右向左顺序编号：$v$ 为 \`# 0\`，$u$ 为 \`# 1\`。`,
            code: {
              lang: "agda",
              title: "内蕴上下文、查表、项构造与官方推荐 DeBruijn.mul",
              content: r`data Context : Set where
  ∅   : Context
  _,_ : Context → Type → Context

data _∋_ : Context → Type → Set where
  Z  : ∀ {Γ A}   → Γ , A ∋ A
  S_ : ∀ {Γ A B} → Γ ∋ A → Γ , B ∋ A

data _⊢_ : Context → Type → Set where
  \`_    : ∀ {Γ A}   → Γ ∋ A → Γ ⊢ A
  ƛ_    : ∀ {Γ A B} → Γ , A ⊢ B → Γ ⊢ A ⇒ B
  _·_   : ∀ {Γ A B} → Γ ⊢ A ⇒ B → Γ ⊢ A → Γ ⊢ B
  \`zero : ∀ {Γ}     → Γ ⊢ \`ℕ
  \`suc_ : ∀ {Γ}     → Γ ⊢ \`ℕ → Γ ⊢ \`ℕ
  case  : ∀ {Γ A}   → Γ ⊢ \`ℕ → Γ ⊢ A → Γ , \`ℕ ⊢ A → Γ ⊢ A
  μ_    : ∀ {Γ A}   → Γ , A ⊢ A → Γ ⊢ A

-- 典型内蕴项（对任意 Γ 多态，便于嵌入其他绑定器内部）
twoᶜ : ∀ {Γ A} → Γ ⊢ ((A ⇒ A) ⇒ A ⇒ A)
twoᶜ = ƛ ƛ (# 1 · (# 1 · # 0))

plus : ∀ {Γ} → Γ ⊢ \`ℕ ⇒ \`ℕ ⇒ \`ℕ
plus = μ ƛ ƛ (case (# 1) (# 0) (\`suc (# 3 · # 0 · # 1)))
-- 上下文追踪：μ(+) → ƛ(m) → ƛ(n) → case suc(m′)
-- suc 分支上下文 = Γ, +, m, n, m′：# 0 = m′, # 1 = n, # 2 = m, # 3 = +

-- 官方推荐习题 DeBruijn.mul（上下文相同：# 0 = m′, # 1 = n, # 3 = *）
mul : ∀ {Γ} → Γ ⊢ \`ℕ ⇒ \`ℕ ⇒ \`ℕ
mul = μ ƛ ƛ (case (# 1) \`zero (plus · # 1 · (# 3 · # 0 · # 1)))`
            },
            pitfalls: [
              r`**Lecture 15 Q3 (e) 与 (f) 的类型检查边界**：\`ƛ ƛ # 1\`（返回第一参数）与 \`ƛ ƛ # 0\`（返回第二参数）在 $\emptyset \vdash \mathbb{N} \Rightarrow \mathbb{N} \Rightarrow \mathbb{N}$ 下均能通过类型检查。内蕴类型能静态拦截越界索引与类型错配，但不能阻止同类型变量间的索引偏差错误（off-by-one）。`,
              r`**相同索引在不同位置可指向不同绑定器**：在 \`pred = ƛ (case (# 0) zero (# 0))\` 中，第一处 \`# 0\` 指向外层 \`ƛ\` 参数 \`n\`，第二处 \`# 0\` 指向 \`suc\` 分支新绑定的前驱 \`m\`。`
            ],
            workedExample: {
              title: "Tutorial 9 Worked Example：Midterm 2 真题 plus-iter 索引计数",
              problem: r`给定 $\lambda m.\, \lambda n.\, \mathsf{iter}\;m\;[\mathsf{zero}\Rightarrow n \mid \mathsf{suc}\;r \Rightarrow \mathsf{suc}(r)]$，写出内蕴类型项（已知 \`iter : Γ ⊢ ℕ → Γ ⊢ A → Γ , A ⊢ A → Γ ⊢ A\`）。`,
              steps: [
                r`经过两层 \`ƛ\` 后上下文为 \`∅, m:ℕ, n:ℕ\`。`,
                r`\`iter\` 第一参数 $m$ 越过 $\lambda n$ 抵达 $\lambda m$，索引为 **\`# 1\`**；第二参数 $n$ 直接抵达 $\lambda n$，索引为 **\`# 0\`**。`,
                r`第三参数 \`suc\` 分支将上一步结果 $r$ 压入上下文（\`∅, m, n, r\`），故 $r$ 立即命中该绑定器，索引为 **\`# 0\`**。`
              ],
              code: {
                lang: "agda",
                title: "plus-iter 的内蕴 De Bruijn 定义",
                content: r`plus-iter : ∅ ⊢ \`ℕ ⇒ \`ℕ ⇒ \`ℕ
plus-iter = ƛ ƛ iter (# 1) (# 0) (\`suc (# 0))`
              }
            }
          },
          {
            id: "3120-db-rensub",
            title: "重命名（rename）、同时替换（subst）与变量捕获预防",
            enTerm: "Renaming & Simultaneous Substitution",
            importance: "core",
            explanation: r`**一般化优势**：相较 \`Properties\` 中仅允许替换闭合项的单变量替换，\`DeBruijn\` 的同时替换 \`subst\` 将源上下文 $\Gamma$ 的全部自由变量同时映射至目标上下文 $\Delta$ 中的任意开放项，并天然避免变量捕获（Capture-avoiding）。

**\`ext\` 与 \`exts\` 对比**：
- \`ext ρ\` 提升变量到变量的重命名映射 $\rho : \Gamma \ni A \to \Delta \ni A$：新绑定 \`Z ↦ Z\`，原有变量 \`S x ↦ S (ρ x)\`。
- \`exts σ\` 提升变量到项的替换映射 $\sigma : \Gamma \ni A \to \Delta \vdash A$：新绑定 \`Z ↦ # 0\`（即构造子作用于 \`Z\`），原有变量 \`S x ↦ rename S_ (σ x)\`。
- **\`rename S_\` 的必要性**：将含自由变量的开放项 $\sigma(x) : \Delta \vdash A$ 移入新绑定器 $B$ 的作用域（上下文变为 $\Delta, B$）时，\`rename S_\` 将 $\sigma(x)$ 中所有自由变量的索引统一加 $1$，防止它们与新绑定器的 \`# 0\` 混淆而发生变量捕获。`,
            code: {
              lang: "agda",
              title: "ext / rename、exts / subst 与单变量替换 _[_]",
              content: r`ext : ∀ {Γ Δ} → (∀ {A} → Γ ∋ A → Δ ∋ A) → (∀ {A B} → Γ , B ∋ A → Δ , B ∋ A)
ext ρ Z     = Z
ext ρ (S x) = S (ρ x)

rename : ∀ {Γ Δ} → (∀ {A} → Γ ∋ A → Δ ∋ A) → (∀ {A} → Γ ⊢ A → Δ ⊢ A)
rename ρ (\` x)        = \` (ρ x)
rename ρ (ƛ N)        = ƛ (rename (ext ρ) N)
rename ρ (L · M)      = (rename ρ L) · (rename ρ M)
rename ρ \`zero        = \`zero
rename ρ (\`suc M)     = \`suc (rename ρ M)
rename ρ (case L M N) = case (rename ρ L) (rename ρ M) (rename (ext ρ) N)
rename ρ (μ N)        = μ (rename (ext ρ) N)

exts : ∀ {Γ Δ} → (∀ {A} → Γ ∋ A → Δ ⊢ A) → (∀ {A B} → Γ , B ∋ A → Δ , B ⊢ A)
exts σ Z     = \` Z
exts σ (S x) = rename S_ (σ x)   -- 将替换项中的自由变量索引加 1，避免捕获

subst : ∀ {Γ Δ} → (∀ {A} → Γ ∋ A → Δ ⊢ A) → (∀ {A} → Γ ⊢ A → Δ ⊢ A)
subst σ (\` x)        = σ x
subst σ (ƛ N)        = ƛ (subst (exts σ) N)
subst σ (L · M)      = (subst σ L) · (subst σ M)
subst σ \`zero        = \`zero
subst σ (\`suc M)     = \`suc (subst σ M)
subst σ (case L M N) = case (subst σ L) (subst σ M) (subst (exts σ) N)
subst σ (μ N)        = μ (subst (exts σ) N)

-- 单变量替换：# 0 替换为 M，其余 # (n+1) 降为 # n
_[_] : ∀ {Γ A B} → Γ , B ⊢ A → Γ ⊢ B → Γ ⊢ A
_[_] N M = subst σ N
  where
  σ : ∀ {C} → Γ , B ∋ C → Γ ⊢ C
  σ Z     = M
  σ (S x) = \` x`
            },
            workedExample: {
              title: "Tutorial 9 Ex 4：在 λ 绑定器下演算 rename ρ 与 subst σ",
              problem: r`设源上下文 $\Gamma = (f:\mathbb{N}\to\mathbb{N},\; x:\mathbb{N})$，项 $M = \lambda h.\, h\,(f\,x) = \lambda.\,\#0\,(\#2\,\#1)$。目标 $\Delta_\rho = \Gamma, w:\mathbb{N}$ 且 $\rho = \mathsf{S}$；目标 $\Delta_\sigma = (y:\mathbb{N})$ 且 $\sigma(\#0) = \mathsf{suc}(\#0),\; \sigma(\#1) = \lambda.\,\mathsf{suc}(\#0)$。计算 \`rename ρ M\` 与 \`subst σ M\`。`,
              steps: [
                r`**\`rename ρ M\`**：进入 \`ƛ\` 后 \`ext ρ\` 保持绑定变量 \`# 0\` ($h$) 不变；\`# 2\` ($f$) 变为 \`S (S (S Z)) = # 3\`；\`# 1\` ($x$) 变为 \`S (S Z) = # 2\`，结果为 **\`ƛ (# 0 · (# 3 · # 2))\`**。`,
                r`**\`subst σ M\`**：进入 \`ƛ\` 后 \`exts σ\` 保持 \`# 0\` ($h$) 不变；对 \`# 2\` ($f$)，\`rename S_ (ƛ suc (# 0))\` 保持内层绑定 \`# 0\` 不变，仍为 \`ƛ suc (# 0)\`；对 \`# 1\` ($x$)，\`rename S_ (suc (# 0))\` 将自由变量 $y$ 从 \`# 0\` 提升为 **\`# 1\`**，结果为 **\`ƛ (# 0 · ((ƛ suc (# 0)) · suc (# 1)))\`**。`
              ]
            }
          },
          {
            id: "3120-db-progress",
            title: "内建 Preservation、V¬—→ 与限步求值器（eval / run）",
            enTerm: "Built-in Preservation, V¬—→ & Gas Evaluator",
            importance: "high",
            explanation: r`**类型签名与直接推论**：内蕴归约关系的签名为 \`data _—→_ : ∀ {Γ A} → (Γ ⊢ A) → (Γ ⊢ A) → Set\`，强制归约前后两项同属 \`Γ ⊢ A\`。由此直接得出三点简化：
1. **Preservation 无需另证**：归约关系在类型层面已强制保持类型。
2. **\`eval g L\` 无需调用 \`preserve\`**：每次经 \`progress L\` 获得 \`step L—→M\` 后，可直接递归调用 \`eval g M\`。
3. **\`toℕ : ∀ {V : ∅ ⊢ ℕ} → Value V → ℕ\` 仅需两分支**：因 \`V\` 的类型已限定为 $\mathbb{N}$，\`V-ƛ\` 分支自动不可达，仅需处理 \`V-zero\` 与 \`V-suc\`。`,
            code: {
              lang: "agda",
              title: "官方练习 DeBruijn.V¬—→ 与 —→¬V 及 toℕ / run",
              content: r`V¬—→ : ∀ {Γ A} {M N : Γ ⊢ A} → Value M → ¬ (M —→ N)
V¬—→ V-ƛ        ()
V¬—→ V-zero     ()
V¬—→ (V-suc VM) (ξ-suc M—→N) = V¬—→ VM M—→N

—→¬V : ∀ {Γ A} {M N : Γ ⊢ A} → M —→ N → ¬ (Value M)
—→¬V M—→N VM = V¬—→ VM M—→N

toℕ : ∀ {V : ∅ ⊢ \`ℕ} → Value V → ℕ
toℕ V-zero     = zero
toℕ (V-suc VV) = suc (toℕ VV)

run : ℕ → ∅ ⊢ \`ℕ → Maybe ℕ
run g M with eval g M
... | out-of-gas _ _    = nothing
... | terminates _ _ VN = just (toℕ VN)`
            },
            pitfalls: [
              r`**\`run g 2+2\` 的最小步数上限（gas）**：\`2+2\` 经 12 步归约得到数值 \`4\`，而 \`terminates\` 要求 \`length M—↠N < g\`（最终判定 \`done VL\` 构造 \`z<s\` 仍需 $g \ge 1$），因此使 \`run g 2+2\` 返回 \`just 4\` 的最小步数上限为 **$g = 13$**（\`run 12 2+2\` 返回 \`nothing\`）。`
            ]
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 4: PART 2 · PROPERTIES (PROGRESS, PRESERVATION & 4 QUIZZES)
         -------------------------------------------------------------------- */
      {
        id: "3120-properties",
        title: "Part 2 · Properties：类型安全、进展与保持及 4 组规则变更 Quiz",
        subtitle: "W09 · L13–L14 & Tutorial 6/10 · 证明推导与反例分析核心",
        priority: "must",
        tags: ["必考", "Part 2"],
        weightHint: "极高 · 4 组规则变更 Quiz、Subject Expansion 与 unstuck",
        summary: r`外蕴 STLC 的元理论核心：结合**进展（Progress）**与**保持（Preservation / Subject Reduction）**证明类型安全定理 *"Well-typed terms don't get stuck"*（\`wttdgs\`），并系统分析确定性 \`det\`、Subject Expansion 双反例及 4 组官方规则变更 Quiz。`,
        refs: [
          { label: "PLFA Properties", path: "../data/CSC3120/plfa/Properties.html" },
          { label: "W09 Tue 讲义 (Progress)", path: "../data/CSC3120/site/w09-1103.html" },
          { label: "W09 Thu 讲义 (Preservation)", path: "../data/CSC3120/site/w09-1105.html" },
          { label: "Lecture 13-14 源码", path: "../data/CSC3120/plfa/agda/Lecture13-14-live.lagda.md" },
          { label: "Tutorial 6 & 10", path: "../data/CSC3120/plfa/Tutorial10.html" }
        ],
        concepts: [
          {
            id: "3120-prop-progress",
            title: "进展定理（Progress）、典范形式（Canonical Forms）与 value?",
            enTerm: "Progress Theorem & Canonical Forms",
            importance: "core",
            explanation: r`**进展定理陈述（官方 \`progress-preservation\` 要求默写）**：
若 $\emptyset \vdash M : A$（闭合且良类型），则要么 $M$ 为值（\`Value M\`），要么存在 $N$ 使得 $M \longrightarrow N$。

**两项前提的必要性**：
- 缺少**良类型**：如 $\mathsf{zero} \cdot (\mathsf{suc}\;\mathsf{zero})$ 既非值亦无法归约（停滞项）。
- 缺少**闭合上下文（$\emptyset$）**：如在 $\emptyset, s : \mathbb{N}\Rightarrow\mathbb{N}$ 下 $s \cdot \mathsf{zero}$ 良类型，但在变量推导规则（\`⊢var\`）处自由变量无法消除且非值。

**典范形式引理（Canonical Forms）**：闭合良类型值的外形由其类型唯一决定——函数类型 $A \Rightarrow B$ 的值必为 $\lambda x.\, N$，自然数类型 $\mathbb{N}$ 的值必为 $\mathsf{zero}$ 或 $\mathsf{suc}\;V$。正因如此，\`progress\` 在应用 \`L · M\` 处当 \`L\` 为值时，Agda 仅需 \`done V-ƛ\` 一行即可完成覆盖。`,
            formulas: [
              {
                label: "Progress 与 Preservation 两大定理陈述",
                latex: r`\textbf{Progress:}\quad \emptyset \vdash M : A \;\implies\; \mathsf{Value}\;M \;\lor\; \exists N.\; M \longrightarrow N`
              },
              {
                label: "Preservation (Subject Reduction)",
                latex: r`\textbf{Preservation:}\quad \emptyset \vdash M : A \;\land\; M \longrightarrow N \;\implies\; \emptyset \vdash N : A`
              }
            ],
            code: {
              lang: "agda",
              title: "progress、value? 与 Canonical-≃ 两方向（官方清单练习）",
              content: r`progress : ∀ {M A} → ∅ ⊢ M ⦂ A → Progress M
progress (⊢\` ())
progress (⊢ƛ ⊢N)             = done V-ƛ
progress (⊢L · ⊢M) with progress ⊢L
... | step L—→L′             = step (ξ-·₁ L—→L′)
... | done V-ƛ with progress ⊢M
...   | step M—→M′           = step (ξ-·₂ V-ƛ M—→M′)
...   | done VM              = step (β-ƛ VM)
progress ⊢zero               = done V-zero
progress (⊢suc ⊢M) with progress ⊢M
... | step M—→M′             = step (ξ-suc M—→M′)
... | done VM                = done (V-suc VM)
progress (⊢case ⊢L ⊢M ⊢N) with progress ⊢L
... | step L—→L′             = step (ξ-case L—→L′)
... | done V-zero            = step β-zero
... | done (V-suc VL)        = step (β-suc VL)
progress (⊢μ ⊢M)             = step β-μ

-- 官方练习 value?（借助 progress 判定闭合良类型项是否为值）
value? : ∀ {A M} → ∅ ⊢ M ⦂ A → Dec (Value M)
value? ⊢M with progress ⊢M
... | done VM     = yes VM
... | step M—→N   = no (—→¬V M—→N)

-- 官方练习 Canonical-≃ 两方向（跳过往返恒等）
canonical-to : ∀ {V A} → Canonical V ⦂ A → (∅ ⊢ V ⦂ A) × Value V
canonical-to (C-ƛ ⊢N)   = ⟨ ⊢ƛ ⊢N , V-ƛ ⟩
canonical-to C-zero     = ⟨ ⊢zero , V-zero ⟩
canonical-to (C-suc CV) with canonical-to CV
... | ⟨ ⊢V , VV ⟩       = ⟨ ⊢suc ⊢V , V-suc VV ⟩

canonical-from : ∀ {V A} → (∅ ⊢ V ⦂ A) × Value V → Canonical V ⦂ A
canonical-from ⟨ ⊢ƛ ⊢N , V-ƛ ⟩        = C-ƛ ⊢N
canonical-from ⟨ ⊢zero , V-zero ⟩     = C-zero
canonical-from ⟨ ⊢suc ⊢V , V-suc VV ⟩ = C-suc (canonical-from ⟨ ⊢V , VV ⟩)`
            },
            pitfalls: [
              r`**\`progress′\`（返回类型 \`Value M ⊎ ∃[ N ] (M —→ N)\`）细节**：在 \`β-ƛ\` 分支中由于目标项不再由 \`step\` 隐式推断，需在模式匹配 \`⊢ƛ\` 时绑定函数体变量或以 \`⟨ _ , β-ƛ VM ⟩\` 构造依赖对，并用 \`inj₁\`/\`inj₂\` 包装结果。`
            ]
          },
          {
            id: "3120-prop-pres",
            title: "保持定理（Preservation）推导链与 unstuck / wttdgs 证明",
            enTerm: "Renaming, Substitution Lemma, Preservation & Type Safety",
            importance: "core",
            explanation: r`**外蕴 STLC 证明 Preservation 的三阶段推导结构**：
1. **重命名引理 \`rename\`**（上下文查找映射诱导类型推导映射）导出三条结构引理：
   - **\`weaken\`**：$\emptyset \vdash M : A \implies \Gamma \vdash M : A$（空上下文查找以 \`f ()\` 消去）。
   - **\`drop\`**：$\Gamma, x:A, x:B \vdash M : C \implies \Gamma, x:B \vdash M : C$（删去被内层同名 \`x\` 遮蔽的外层 \`x\`）。
   - **\`swap\`**：$x \not\equiv y \implies \Gamma, y:B, x:A \vdash M : C \implies \Gamma, x:A, y:B \vdash M : C$（交换相邻两个不同名绑定）。
2. **替换引理 \`subst\`**：$\emptyset \vdash V : A \land \Gamma, x:A \vdash N : B \implies \Gamma \vdash N[x:=V] : B$。在绑定器（\`⊢ƛ\` / \`⊢case\` / \`⊢μ\`）处使用与 \`_[_:=_]\` 一致的 \`with x ≟ y\`：同名遮蔽时调 \`drop\`，异名时先 \`swap\` 再递归。
3. **\`preserve\`**：对单步归约 $M \longrightarrow N$ 归纳。\`ξ\` 规则对步进子项递归；\`β-ƛ\` 与 \`β-suc\` 调用 \`subst\`；\`β-zero\` 直接返回 \`⊢M\`；**\`β-μ\` 调用 \`subst (⊢μ ⊢M) ⊢M\`**（尽管 \`μ x ⇒ M\` 非值，但 \`subst\` 仅要求被替换项闭合 \`∅ ⊢ V ⦂ A\`，不要求 \`Value V\`）。`,
            code: {
              lang: "agda",
              title: "官方推荐习题 unstuck、preserves 与 wttdgs 完整证明（Lecture 14 Q3）",
              content: r`Normal : Term → Set
Normal M = ∀ {N} → ¬ (M —→ N)

Stuck : Term → Set
Stuck M = Normal M × ¬ Value M

-- 1. 良类型闭合项不会停滞（由 progress 直接推出）
unstuck : ∀ {M A} → ∅ ⊢ M ⦂ A → ¬ (Stuck M)
unstuck ⊢M ⟨ norm , ¬val ⟩ with progress ⊢M
... | step M—→N = norm M—→N
... | done VM   = ¬val VM

-- 2. 多步归约保持类型（对 —↠ 归纳并调用单步 preserve）
preserves : ∀ {M N A} → ∅ ⊢ M ⦂ A → M —↠ N → ∅ ⊢ N ⦂ A
preserves ⊢M (M ∎)                  = ⊢M
preserves ⊢M (L —→⟨ L—→M ⟩ M—↠N)   = preserves (preserve ⊢M L—→M) M—↠N

-- 3. Well-typed terms don't get stuck（合并 preserves 与 unstuck）
wttdgs : ∀ {M N A} → ∅ ⊢ M ⦂ A → M —↠ N → ¬ (Stuck N)
wttdgs ⊢M M—↠N = unstuck (preserves ⊢M M—↠N)`
            }
          },
          {
            id: "3120-prop-subjexp",
            title: "Subject Expansion 不成立（双反例）与停滞项 Stuck 证明",
            enTerm: "Subject Expansion Counterexamples & Stuck Proof",
            importance: "core",
            explanation: r`**定义与结论**：Preservation 又称为 **Subject Reduction**（$\emptyset \vdash M : A \land M \longrightarrow N \implies \emptyset \vdash N : A$）。其逆命题 **Subject Expansion** 陈述为：
$$M \longrightarrow N \;\land\; \emptyset \vdash N : A \;\stackrel{?}{\implies}\; \emptyset \vdash M : A$$
**该命题为假（FALSE）**。原因在于单步归约可以丢弃未被求值但存在类型错误的分支或实参。

**官方清单要求的两个反例**：
1. **含 \`case\` 反例**：$M = \mathsf{case}\;\mathsf{zero}\;[\mathsf{zero}\Rightarrow \mathsf{zero} \mid \mathsf{suc}\;x \Rightarrow \mathsf{zero}\cdot\mathsf{zero}] \longrightarrow \mathsf{zero}$。归约结果 $\mathsf{zero} : \mathbb{N}$ 良类型，但原项未执行的 \`suc\` 分支包含非法应用 $\mathsf{zero}\cdot\mathsf{zero}$，原项不可类型化。
2. **不含 \`case\` 反例**：$M = (\lambda x.\,\mathsf{zero}) \cdot (\lambda y.\, y \cdot y) \longrightarrow \mathsf{zero}$。实参 $\lambda y.\, y \cdot y$ 属于 \`V-ƛ\` 值，故 CBV 下 \`β-ƛ\` 合法触发并将其丢弃，结果 $\mathsf{zero} : \mathbb{N}$ 良类型；但原项因实参为自应用 \`nope₂\` 而不可类型化。`,
            code: {
              lang: "agda",
              title: "官方练习 stuck（证明 `zero · `suc `zero 停滞）与 subject_expansion 反驳",
              content: r`-- 1. 证明 ill-typed 项 \`zero · \`suc \`zero 为停滞项 (Stuck)
stuck₁ : ∀ {N} → ¬ (\`zero · \`suc \`zero —→ N)
stuck₁ (ξ-·₁ ())
stuck₁ (ξ-·₂ _ (ξ-suc ()))

stuck-example : Stuck (\`zero · \`suc \`zero)
stuck-example = ⟨ stuck₁ , (λ ()) ⟩

-- 2. 证明 Subject Expansion 不成立（利用含 case 反例，无需 ∋-functional）
¬subject-expansion : ¬ (∀ {M N A} → M —→ N → ∅ ⊢ N ⦂ A → ∅ ⊢ M ⦂ A)
¬subject-expansion exp with exp {M = case \`zero [zero⇒ \`zero |suc "x" ⇒ \`zero · \`zero ]} β-zero ⊢zero
... | ⊢case _ _ (() · _)`
            },
            pitfalls: [
              r`**不含 \`case\` 的反例中，实参必须为值（Value）**：不可写作 \`(ƛ "x" ⇒ zero) · (zero · zero)\`，因 CBV 的 \`β-ƛ\` 要求实参先为 \`Value\`，而 \`zero · zero\` 非值，该项无法一步归约至 \`zero\`。必须使用 \`ƛ "y" ⇒ y · y\`（满足 \`V-ƛ\` 且无类型）。`
            ]
          },
          {
            id: "3120-prop-quizzes",
            title: "官方 4 组规则变更 Quiz（zap / foo / 删 ξ-·₁ / δ 规则）与确定性 det",
            enTerm: "Properties Rule-Mutation Quizzes & Determinism",
            importance: "core",
            explanation: r`**确定性证明 \`det : (M —→ M′) → (M —→ M″) → M′ ≡ M″\` 的结构**：共 18 条分支，归为三类：
1. 两侧为相同 \`ξ\` 规则：归纳假设配合 \`cong\` / \`cong₂\` / \`cong₄\`。
2. 一侧为 \`ξ\` 规则、另一侧要求同一子项为值：调用值不可归约引理 \`V¬—→\` 导出矛盾。
3. 两侧为相同 \`β\` 规则：直接返回 \`refl\`。

**两条常见结构限制**：
- 不能删除 5 条对称分支并以 \`det p q = sym (det q p)\` 替代：两个参数仅互换位置而未在结构上减小，终止性检查器予以拒绝。
- 若删除 \`ξ-·₂\` 的 \`Value V\` 前提，\`((ƛ x ⇒ x) · zero) · ((ƛ y ⇒ y) · zero)\` 将同时适用 \`ξ-·₁\` 与 \`ξ-·₂\`，确定性失效。

以下为官方 \`final-practice-list\` 指定的 **4 组规则变更 Quiz 完整判定表**：`,
            table: {
              caption: "PLFA Properties 4 组官方规则变更 Quiz 判定表",
              headers: ["规则变更", "Determinism", "Progress", "Preservation", "反例与受破坏的引理"],
              rows: [
                [
                  "**1. `zap`** (`M —→ zap`, `Γ ⊢ zap ⦂ A`)",
                  "**FALSE**",
                  "**TRUE**",
                  "**TRUE**",
                  "反例：`(ƛ \"x\" ⇒ x) · zero` 可经 `β-ƛ` 得 `zero`，也可经 `β-zap` 得 `zap`（且 `V¬—→` 失效：`zero —→ zap`）。`zap` 具有任意类型，故保持成立。"
                ],
                [
                  "**2. `foo`** (`(ƛ x ⇒ x) —→ foo`, `foo —→ zero`，无类型规则)",
                  "**FALSE**",
                  "**TRUE**",
                  "**FALSE**",
                  "确定性反例：`(ƛ \"x\" ⇒ x) · zero` 可经 `β-ƛ` 得 `zero`，也可经 `ξ-·₁ β-foo₁` 得 `foo · zero`（**`V¬—→` 失效**：值 `ƛ x ⇒ x` 可归约）。保持反例：`ƛ x ⇒ x` 具类型 `ℕ⇒ℕ`，但 `foo` 无类型规则。"
                ],
                [
                  "**3. 删除 `ξ-·₁`**",
                  "**TRUE**",
                  "**FALSE**",
                  "**TRUE**",
                  "反例：`plus · two · two` 或 `((ƛ x ⇒ x) · (ƛ y ⇒ y)) · zero`：闭合良类型且非值，因左子项非值，`ξ-·₂` 与 `β-ƛ` 均不适用，且 `ξ-·₁` 已删除，陷入停滞。"
                ],
                [
                  "**4. `δ` 规则**（自然数作函数：`i · m —→ n` 当 `fᵢ(m) —→* n`）",
                  "**TRUE**",
                  "**FALSE**",
                  "**TRUE**",
                  "反例（基于**非停机**）：取枚举中永不停机的函数索引 $k$（如 $f_k = \\lambda n.\\,\\mu x.\\,x$），则 $k \\cdot \\mathsf{zero}$ 闭合良类型 ($\\mathbb{N}$) 且非值，但 $f_k(0)$ 永不归约到数值 $n$，`δ` 不触发，陷入停滞。"
                ]
              ]
            },
            pitfalls: [
              r`**\`foo\` 的确定性判定**：不可仅孤立考察 \`ƛ x ⇒ x\`。由于 \`ƛ x ⇒ x\` 是值（\`V-ƛ\`），允许其归约直接破坏引理 **\`V¬—→\`**，使应用 \`(ƛ x ⇒ x) · zero\` 在 \`β-ƛ\` 与 \`ξ-·₁\` 之间产生两条不同归约路径，因此确定性为 **FALSE**。`,
              r`**\`zap\` 的 Progress 判定**：尽管 \`zap\` 本身不是值，但 \`β-zap\` 适用于任意项（包括 \`zap —→ zap\`），故 Progress 仍为 **TRUE**。`
            ]
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 5: PART 2 · LAMBDA (STLC BASICS)
         -------------------------------------------------------------------- */
      {
        id: "3120-lambda",
        title: "Part 2 · Lambda：简单类型 λ 演算语法、归约与外蕴类型",
        subtitle: "W07–W08 · L10–L12 & Tutorial 5 · 重点覆盖 mul / ⊢mul / 5-判断 Quiz",
        priority: "high",
        tags: ["高频", "Part 2"],
        weightHint: "高频 · STLC 基础符号与 5-判断 Quiz",
        summary: r`构建外蕴 STLC 的三个基础部分：项语法与 CBV 小步操作语义、带遮蔽约束的上下文查表 \`Γ ∋ x ⦂ A\` 与 7 条类型推导规则、以及不可类型化反驳证明（\`nope₁\`–\`nope₃\`）与官方 5-判断 Quiz。`,
        refs: [
          { label: "PLFA Lambda", path: "../data/CSC3120/plfa/Lambda.html" },
          { label: "W07 Thu 讲义 (L10)", path: "../data/CSC3120/site/w07-1022.html" },
          { label: "W08 Tue 讲义 (L11)", path: "../data/CSC3120/site/w08-1027.html" },
          { label: "W08 Thu 讲义 (L12)", path: "../data/CSC3120/site/w08-1029.html" },
          { label: "Tutorial 5 归约链练习", path: "../data/CSC3120/plfa/Tutorial5.html" }
        ],
        concepts: [
          {
            id: "3120-lam-syntax",
            title: "STLC 语法、值、替换与 Call-by-Value 归约链",
            enTerm: "STLC Syntax, Values, Substitution & Reduction",
            importance: "core",
            explanation: r`**对象语言与元语言区分**：\`ƛ "x" ⇒ N\`、\`L · M\` 是 Agda 数据类型 \`Term\` 的值，\`λ x → N\`、\`L M\` 是 Agda 元语言函数。
- **运算符优先级（由低到高）**：\`ƛ_⇒_\` / \`μ_⇒_\` (5) < \`_·_\` (7，**左结合** \`L · M · N = (L · M) · N\`) < \`suc\` (8) < 变量前缀反引号 (9)。
- **值定义（Value）**：共三种——\`V-ƛ\`（任意抽象，不对其函数体求值）、\`V-zero\`、\`V-suc\`（要求内层亦为值）。\`μ x ⇒ M\` 与自由变量均非值。
- **替换 \`N [ x := V ]\`**（前提：$V$ 闭合）：遇到同名绑定器（\`ƛ x\`、\`case ... |suc x\`、\`μ x\`）停止向内替换（遮蔽）；不同名时递归替换。
- **CBV 左到右归约**：先经 \`ξ-·₁\` 归约函数至值，再经 \`ξ-·₂\` 归约实参至值，最后经 \`β-ƛ\` 代入；\`case\` 先经 \`ξ-case\` 归约被匹配项，再命中 \`β-zero\` 或 \`β-suc\`；\`β-μ\` 执行 \`μ x ⇒ M —→ M [ x := μ x ⇒ M ]\`。`,
            code: {
              lang: "agda",
              title: "官方练习 mul、mulᶜ 与典型归约步骤",
              content: r`-- 1. 官方推荐 mul（基于 plus）
mul : Term
mul = μ "*" ⇒ ƛ "m" ⇒ ƛ "n" ⇒
        case \` "m"
          [zero⇒ \`zero
          |suc "m" ⇒ plus · \` "n" · (\` "*" · \` "m" · \` "n") ]

-- 2. 官方练习 Church 乘法 mulᶜ（无 μ 无 case）
-- Church 数 m = λ s z. s^m z；将 s 替换为 (n · s)，重复 m 次即 s^(m*n) z
mulᶜ : Term
mulᶜ = ƛ "m" ⇒ ƛ "n" ⇒ ƛ "s" ⇒ \` "m" · (\` "n" · \` "s")

-- 等价 η-展开写法（显式保留 z）：
mulᶜ′ : Term
mulᶜ′ = ƛ "m" ⇒ ƛ "n" ⇒ ƛ "s" ⇒ ƛ "z" ⇒ \` "m" · (\` "n" · \` "s") · \` "z"

-- 3. 典型一步归约：ξ-·₁ 进入函数位，ξ-·₂ 需先提供左端 Value 证据
-- 例：twoᶜ · sucᶜ · \`zero —↠ \`suc \`suc \`zero 的第 3 步：
--   sucᶜ · (sucᶜ · \`zero) —→⟨ ξ-·₂ V-ƛ (β-ƛ V-zero) ⟩ sucᶜ · \`suc \`zero`
            },
            pitfalls: [
              r`**\`plus · one · one\` 首步为 \`ξ-·₁ (ξ-·₁ β-μ)\`**：应用运算符左结合，\`plus · one · one = (plus · one) · one\`，\`plus\` 位于两层应用左侧，需嵌套两层 \`ξ-·₁\`。`,
              r`**替换遮蔽示例（sub₂）**：\`(ƛ "y" ⇒ x · (ƛ "x" ⇒ x)) [ "x" := zero ]\` 归约为 \`ƛ "y" ⇒ zero · (ƛ "x" ⇒ x)\`——仅替换外层自由出现的 \`"x"\`，内层被 \`ƛ "x"\` 遮蔽的 \`"x"\` 保持不变。`
            ]
          },
          {
            id: "3120-lam-typing",
            title: "上下文查表（Z / S / S′）、∋-functional 与类型推导",
            enTerm: "Context Lookup, Shadowing & Typing Derivations",
            importance: "core",
            explanation: r`**查表规则与词法遮蔽**：上下文 \`Γ\` 自左向右扩展，最新绑定位于最右端。查表判断 $\Gamma \ni x : A$ 中 \`S\` 规则要求前提 $x \not\equiv y$，强制实现**词法遮蔽（Lexical Shadowing）**：若上下文同时包含 \`"x" ⦂ ℕ ⇒ ℕ\` 与右侧较新的 \`"x" ⦂ ℕ\`，查表只能匹配较新的 \`"x" ⦂ ℕ\`，旧绑定不可见。

**功能性对比**：
- 查表判断满足 **\`∋-functional\`**：给定 $\Gamma$ 与 $x$，至多存在唯一类型 $A$ 使 $\Gamma \ni x : A$。
- 类型判断 \`_⊢_⦂_\` **不满足功能性**：例如 \`ƛ "x" ⇒ x\` 对任意类型 $A$ 均可推导 $A \Rightarrow A$。`,
            formulas: [
              {
                label: "STLC 外蕴类型核心规则（⊢var, ⊢ƛ, _·_, ⊢case, ⊢μ）",
                latex: r`\frac{\Gamma \ni x : A}{\Gamma \vdash x : A} \quad \frac{\Gamma, x:A \vdash N : B}{\Gamma \vdash \lambda x.\, N : A \Rightarrow B} \quad \frac{\Gamma \vdash L : A \Rightarrow B \quad \Gamma \vdash M : A}{\Gamma \vdash L \cdot M : B} \quad \frac{\Gamma, x:A \vdash M : A}{\Gamma \vdash \mu x.\, M : A}`
              }
            ],
            code: {
              lang: "agda",
              title: "∋-functional、⊢mul 与 ⊢mulᶜ（官方清单练习）",
              content: r`∋-functional : ∀ {Γ x A B} → Γ ∋ x ⦂ A → Γ ∋ x ⦂ B → A ≡ B
∋-functional Z        Z         = refl
∋-functional Z        (S x≢ _)  = contradiction refl x≢
∋-functional (S x≢ _) Z         = contradiction refl x≢
∋-functional (S _ ∋x) (S _ ∋x′) = ∋-functional ∋x ∋x′

-- 官方推荐 ⊢mul（⊢plus 对任意 Γ 多态，可直接置于绑定器下）
⊢mul : ∀ {Γ} → Γ ⊢ mul ⦂ \`ℕ ⇒ \`ℕ ⇒ \`ℕ
⊢mul = ⊢μ (⊢ƛ (⊢ƛ (⊢case (⊢\` (S′ Z)) ⊢zero
         (⊢plus · ⊢\` (S′ Z) · (⊢\` (S′ (S′ (S′ Z))) · ⊢\` Z · ⊢\` (S′ Z))))))

-- 官方练习 ⊢mulᶜ（Ch A = (A ⇒ A) ⇒ A ⇒ A）
⊢mulᶜ : ∀ {Γ A} → Γ ⊢ mulᶜ ⦂ Ch A ⇒ Ch A ⇒ Ch A
⊢mulᶜ = ⊢ƛ (⊢ƛ (⊢ƛ (⊢\` (S′ (S′ Z)) · (⊢\` (S′ Z) · ⊢\` Z))))`
            }
          },
          {
            id: "3120-lam-nonex",
            title: "不可类型化证明（nope）与官方 Typing 末尾 5-判断 Quiz",
            enTerm: "Untypability Proofs & Typing Quiz",
            importance: "high",
            explanation: r`**证明模式**：要证明 \`¬ (Γ ⊢ M ⦂ A)\`，假设存在类型推导并逐层模式拆分，直至出现构造子冲突（\`()\`），或经 \`∋-functional\` 导出循环类型等式 \`A ⇒ B ≡ A\`（由于 \`Type\` 为有限归纳树，无无限递归类型，再由辅助引理 \`impossible ()\` 导出 \`⊥\`）。`,
            table: {
              caption: "PLFA Lambda Typing 末尾 5-判断 Quiz 解答（官方清单指定）",
              headers: ["#", "待判定判断", "可推导类型 / 不可类型化依据"],
              rows: [
                ["1", "$\\emptyset, y:\\mathbb{N}\\Rightarrow\\mathbb{N}, x:\\mathbb{N} \\vdash y \\cdot x : A$", "**可推导：$A = \\mathbb{N}$**。推导：`⊢var (S′ Z) · ⊢var Z`"],
                ["2", "$\\emptyset, y:\\mathbb{N}\\Rightarrow\\mathbb{N}, x:\\mathbb{N} \\vdash x \\cdot y : A$", "**无解（`nope₃`）**。`x` 查表唯一类型为 $\\mathbb{N}$，不能作为函数类型 $B \\Rightarrow A$ 参与应用。"],
                ["3", "$\\emptyset, y:\\mathbb{N}\\Rightarrow\\mathbb{N} \\vdash \\lambda x.\\, y \\cdot x : A$", "**可推导：$A = \\mathbb{N} \\Rightarrow \\mathbb{N}$**。推导：`⊢ƛ (⊢var (S′ Z) · ⊢var Z)`"],
                ["4", "$\\emptyset, x:A \\vdash x \\cdot x : B$", "**无解（自应用）**。左端 `x` 需具类型 $A \\Rightarrow B$，右端 `x` 具类型 $A$；由 `∋-functional` 得 $A \\Rightarrow B \\equiv A$，在有限类型中无解。"],
                ["5", "$\\emptyset, x:A, y:B \\vdash \\lambda z.\\, x \\cdot (y \\cdot z) : C$", "**可推导（函数复合）**。任取 $T_1, T_2, T_3$，令 $A = T_2 \\Rightarrow T_3,\\; B = T_1 \\Rightarrow T_2,\\; C = T_1 \\Rightarrow T_3$（最简具体取值为 $A = B = C = \\mathbb{N} \\Rightarrow \\mathbb{N}$）。"]
              ]
            },
            code: {
              lang: "agda",
              title: "nope₁、nope₂ 与 nope₃ 不可类型化证明",
              content: r`nope₁ : ∀ {A} → ¬ (∅ ⊢ \`zero · \`suc \`zero ⦂ A)
nope₁ (() · _)

nope₂ : ∀ {A} → ¬ (∅ ⊢ ƛ "x" ⇒ \` "x" · \` "x" ⦂ A)
nope₂ (⊢ƛ (⊢\` ∋x · ⊢\` ∋x′)) = impossible (∋-functional ∋x ∋x′)
  where
  impossible : ∀ {A B} → ¬ (A ⇒ B ≡ A)
  impossible ()

nope₃ : ∀ {A} → ¬ (∅ , "y" ⦂ \`ℕ ⇒ \`ℕ , "x" ⦂ \`ℕ ⊢ \` "x" · \` "y" ⦂ A)
nope₃ (⊢\` (S x≢x _) · _) = x≢x refl`
            }
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 6: PART 1 · DECIDABLE & LISTS
         -------------------------------------------------------------------- */
      {
        id: "3120-dec-lists",
        title: "Part 1 · Decidable & Lists：可判定性、布尔擦除与列表归纳",
        subtitle: "W06–W07 · L08–L09, L23 & Tutorial 4 · 重点覆盖 _<?_、_≡ℕ?_、reverse 与 All/Any",
        priority: "high",
        tags: ["高频", "Part 1"],
        weightHint: "高频 · 可判定组合子与列表 De Morgan 律",
        summary: r`以 \`Dec A\` 统一计算性的布尔判断与证明性的类型证据，并将自然数结构归纳推广至多态列表 \`List A\`、高阶函数 \`map\` / \`foldr\` 及列表谓词 \`All\` / \`Any\` / \`_∈_\` 的可判定性。`,
        refs: [
          { label: "PLFA Decidable", path: "../data/CSC3120/plfa/Decidable.html" },
          { label: "PLFA Lists", path: "../data/CSC3120/plfa/Lists.html" },
          { label: "W06 Thu 讲义 (L08)", path: "../data/CSC3120/site/w06-1015.html" },
          { label: "W07 Tue 讲义 (L09)", path: "../data/CSC3120/site/w07-1020.html" },
          { label: "Lecture 23 复习 (Q4)", path: "../data/CSC3120/plfa/Lecture23-live.html" }
        ],
        concepts: [
          {
            id: "3120-dec-core",
            title: "Dec A 构造、布尔擦除 ⌊_⌋ 与 iff-erasure",
            enTerm: "Decidable Propositions & Boolean Erasure",
            importance: "core",
            explanation: r`**三种关系表示对比（Lecture 8）**：
- **布尔计算** \`m ≤ᵇ n : Bool\`：可由 Agda 自动计算 \`true\` / \`false\`，但不携带证明证据。
- **归纳证据** \`m ≤ n : Set\`：携带完整推导结构，但不会自动计算真假，需人工构造。
- **可判定类型** \`m ≤? n : Dec (m ≤ n)\`：同时具备可计算性与证据携带能力，返回 \`yes p\`（含正面证据 \`p : A\`）或 \`no ¬p\`（含反驳函数 \`¬p : A → ⊥\`）。

**布尔值与证据间的对应关系**：通过 \`T : Bool → Set\`（\`T true = ⊤\`，\`T false = ⊥\`）、擦除 \`⌊ yes _ ⌋ = true\` / \`⌊ no _ ⌋ = false\` 以及 \`toWitness\` / \`fromWitness\`（Proof by Reflection，亦即 \`S′\` 与 \`# n\` 的实现基础）相互转换。`,
            table: {
              caption: "布尔连接词与可判定组合子对应表（Lecture 8 §5）",
              headers: ["布尔运算", "可判定组合子", "`no` 分支构造反驳所需证据"],
              rows: [
                ["`_∧_`", "`_×-dec_`", "反驳 $A$，**或**反驳 $B$"],
                ["`_∨_`", "`_⊎-dec_`", "反驳 $A$，**且**反驳 $B$"],
                ["`not`", "`¬?`", "正面证据 $x : A$，配 `¬¬-intro x` 给出 $\\neg\\neg A$"],
                ["`_⊃_`", "`_→-dec_`", "正面证据 $x : A$ **且**反驳 $\\neg y : \\neg B$（`λ f → ¬y (f x)`）"],
                ["`_iff_`", "`_⇔-dec_`", "与 `(a →-dec b) ×-dec (b →-dec a)` 转换至 `_⇔_` 等价"]
              ]
            },
            workedExamples: [
              {
                title: "官方练习 _<?_（L8 Q3）、_≡ℕ?_（L23 Q4）与 iff-erasure",
                problem: r`实现严格小于判定 \`_<?_\`、自然数相等判定 \`_≡ℕ?_\` 及双向等价擦除定理 \`iff-erasure\`。`,
                steps: [
                  r`\`_<?_\`：\`zero <? zero = no λ()\`；\`zero <? suc n = yes z<s\`；\`suc m <? zero = no λ()\`；\`suc m <? suc n\` 使用 \`with m <? n\` 递归，\`no\` 分支调用 \`¬s<s\`。`,
                  r`\`_≡ℕ?_\`：\`zero ≡ℕ? zero = yes refl\`；\`zero/suc\` 与 \`suc/zero\` 均为 \`no λ()\`；\`suc/suc\` 使用 \`with m ≡ℕ? n\`，\`yes\` 分支调用 \`cong suc\`，\`no\` 分支调用 \`¬s≡s\`（\`¬s≡s ¬e refl = ¬e refl\`）。`,
                  r`\`iff-erasure\`：定义 \`b iff c = (b ⊃ c) ∧ (c ⊃ b)\` 与 \`_⇔-dec_\`，对 \`x y : Dec _\` 拆分 4 种 \`yes/no\` 组合，每行两侧定义相等，均由 \`refl\` 得证。`
                ],
                code: {
                  lang: "agda",
                  title: "_<?_、_≡ℕ?_ 与 iff-erasure 标准解答",
                  content: r`¬s<s : ∀ {m n : ℕ} → ¬ (m < n) → ¬ (suc m < suc n)
¬s<s ¬m<n (s<s m<n) = ¬m<n m<n

_<?_ : ∀ (m n : ℕ) → Dec (m < n)
zero  <? zero  = no (λ ())
zero  <? suc n = yes z<s
suc m <? zero  = no (λ ())
suc m <? suc n with m <? n
... | yes m<n  = yes (s<s m<n)
... | no  ¬m<n = no (¬s<s ¬m<n)

¬s≡s : ∀ {m n : ℕ} → ¬ (m ≡ n) → ¬ (suc m ≡ suc n)
¬s≡s ¬m≡n refl = ¬m≡n refl

_≡ℕ?_ : ∀ (m n : ℕ) → Dec (m ≡ n)
zero  ≡ℕ? zero  = yes refl
zero  ≡ℕ? suc n = no (λ ())
suc m ≡ℕ? zero  = no (λ ())
suc m ≡ℕ? suc n with m ≡ℕ? n
... | yes eq  = yes (cong suc eq)
... | no  ¬eq = no (¬s≡s ¬eq)

_iff_ : Bool → Bool → Bool
b iff c = (b ⊃ c) ∧ (c ⊃ b)

_⇔-dec_ : ∀ {A B : Set} → Dec A → Dec B → Dec (A ⇔ B)
yes a ⇔-dec yes b = yes (record { to = λ _ → b ; from = λ _ → a })
yes a ⇔-dec no ¬b = no (λ eq → ¬b (to eq a))
no ¬a ⇔-dec yes b = no (λ eq → ¬a (from eq b))
no ¬a ⇔-dec no ¬b = yes (record { to = λ a → ⊥-elim (¬a a) ; from = λ b → ⊥-elim (¬b b) })

iff-erasure : ∀ {A B : Set} (x : Dec A) (y : Dec B) → ⌊ x ⌋ iff ⌊ y ⌋ ≡ ⌊ x ⇔-dec y ⌋
iff-erasure (yes _) (yes _) = refl
iff-erasure (yes _) (no  _) = refl
iff-erasure (no  _) (yes _) = refl
iff-erasure (no  _) (no  _) = refl`
                }
              }
            ]
          },
          {
            id: "3120-lists-ind",
            title: "列表结构归纳（reverse / shunt / foldr / map）与二叉树 Tree",
            enTerm: "List Equational Induction & Trees",
            importance: "core",
            explanation: r`**结构对应**：列表归纳与自然数归纳在构造子与推理模式上严格平行——\`[]\` 对应 \`zero\`，\`x ∷ xs\` 对应 \`suc n\`，\`_++_\` 对应 \`_+_\`，\`cong (x ∷_)\` 对应 \`cong suc\`。
- **反转复杂度与泛化引理**：朴素 \`reverse\` 每次尾部拼接 \`[ x ]\` 耗时 $O(n^2)$；累加器版本 \`reverse′ xs = shunt xs []\` 耗时 $O(n)$。证明二者等价须先泛化累加器参数，证明 \`shunt-reverse : ∀ xs ys → shunt xs ys ≡ reverse xs ++ ys\`，不可直接对 \`shunt xs []\` 归纳。
- **折叠律 \`foldr-++\`**：\`foldr _⊗_ e\` 将所有 \`∷\` 替换为 \`_⊗_\`、将 \`[]\` 替换为 \`e\`，对 \`xs\` 归纳一步即可由 \`cong (x ⊗_)\` 得证。`,
            workedExample: {
              title: "官方练习 reverse-++-distrib、reverse-involutive、foldr-++ 与 Tree 算子",
              problem: r`证明列表反转分配律、反转对合律、\`foldr-++\`、\`map-++-distribute\`，并定义二叉树 \`map-Tree\` 与 \`fold-Tree\`。`,
              steps: [
                r`\`reverse-++-distrib\`：对 \`xs\` 归纳；基例 \`[]\` 使用 \`sym (++-identityʳ (reverse ys))\`；归纳步结合归纳假设与 \`++-assoc\`。`,
                r`\`reverse-involutive\`：对 \`xs\` 归纳；归纳步先应用 \`reverse-++-distrib (reverse xs) [ x ]\`，再结合 \`reverse [ x ] ≡ [ x ]\` 与归纳假设。`,
                r`\`foldr-++\` 与 \`map-++-distribute\`：对 \`xs\` 归纳，基例为 \`refl\`，归纳步单行 \`cong\` 闭合。`
              ],
              code: {
                lang: "agda",
                title: "Lists 核心证明与 Tree 高阶函数实现",
                content: r`reverse-++-distrib : ∀ {A : Set} (xs ys : List A)
  → reverse (xs ++ ys) ≡ reverse ys ++ reverse xs
reverse-++-distrib [] ys = sym (++-identityʳ (reverse ys))
reverse-++-distrib (x ∷ xs) ys =
  begin
    reverse (xs ++ ys) ++ [ x ]
  ≡⟨ cong (_++ [ x ]) (reverse-++-distrib xs ys) ⟩
    (reverse ys ++ reverse xs) ++ [ x ]
  ≡⟨ ++-assoc (reverse ys) (reverse xs) [ x ] ⟩
    reverse ys ++ (reverse xs ++ [ x ])
  ∎

reverse-involutive : ∀ {A : Set} (xs : List A) → reverse (reverse xs) ≡ xs
reverse-involutive [] = refl
reverse-involutive (x ∷ xs) =
  begin
    reverse (reverse xs ++ [ x ])
  ≡⟨ reverse-++-distrib (reverse xs) [ x ] ⟩
    [ x ] ++ reverse (reverse xs)
  ≡⟨ cong (x ∷_) (reverse-involutive xs) ⟩
    x ∷ xs
  ∎

foldr-++ : ∀ {A B : Set} (_⊗_ : A → B → B) (e : B) (xs ys : List A)
  → foldr _⊗_ e (xs ++ ys) ≡ foldr _⊗_ (foldr _⊗_ e ys) xs
foldr-++ _⊗_ e []       ys = refl
foldr-++ _⊗_ e (x ∷ xs) ys = cong (x ⊗_) (foldr-++ _⊗_ e xs ys)

map-++-distribute : ∀ {A B : Set} (f : A → B) (xs ys : List A)
  → map f (xs ++ ys) ≡ map f xs ++ map f ys
map-++-distribute f []       ys = refl
map-++-distribute f (x ∷ xs) ys = cong (f x ∷_) (map-++-distribute f xs ys)

data Tree (A B : Set) : Set where
  leaf : A → Tree A B
  node : Tree A B → B → Tree A B → Tree A B

map-Tree : ∀ {A B C D : Set} → (A → C) → (B → D) → Tree A B → Tree C D
map-Tree f g (leaf x)     = leaf (f x)
map-Tree f g (node l y r) = node (map-Tree f g l) (g y) (map-Tree f g r)

fold-Tree : ∀ {A B C : Set} → (A → C) → (C → B → C → C) → Tree A B → C
fold-Tree f g (leaf x)     = f x
fold-Tree f g (node l y r) = g (fold-Tree f g l) y (fold-Tree f g r)`
              }
            }
          },
          {
            id: "3120-lists-allany",
            title: "列表谓词 All / Any / _∈_、列表 De Morgan 律与 Any?",
            enTerm: "All, Any, ¬Any⇔All¬ & Any?",
            importance: "core",
            explanation: r`**定义**：\`All P xs\` 与 \`Any P xs\` 分别是有限列表上的全称与存在谓词。
- \`All P\` 的构造子为 \`[]\` 与 \`_∷_\`（与 \`List\` 重载，由类型区分），对应合取 \`×\`。
- \`Any P\` 的构造子为 \`here\`（首元素满足）与 \`there\`（尾列表存在元素满足），对应析取 \`⊎\`；成员关系定义为 \`x ∈ xs = Any (x ≡_) xs\`。

**书面分析题（官方 \`¬Any⇔All¬\` 追问）**：
\`(¬_ ∘ Any P) xs ⇔ All (¬_ ∘ P) xs\` 恒成立（对应 $\neg(A \lor B) \Leftrightarrow \neg A \land \neg B$）。若互换 \`All\` 与 \`Any\` 得到 \`¬ (All P xs) ⇔ Any (¬_ ∘ P) xs\`：
- 方向 \`Any (¬_ ∘ P) xs → ¬ (All P xs)\` **恒成立**（由单一反例元素即可推翻全称）。
- 逆方向 \`¬ (All P xs) → Any (¬_ ∘ P) xs\` **在直觉主义逻辑中一般不成立**（仅当额外给定 \`Decidable P\` 时成立）：仅知“并非所有元素均满足 $P$”无法构造性地指明具体哪一个元素不满足 $P$；当列表长度为 2 时，该命题退化为直觉主义下不成立的 De Morgan 律 $\neg(A \land B) \to \neg A \lor \neg B$。`,
            code: {
              lang: "agda",
              title: "官方练习 Any-++-⇔、¬Any⇔All¬ 与 Any?（Lecture 9 Q4）",
              content: r`Any-++-⇔ : ∀ {A : Set} {P : A → Set} (xs ys : List A)
  → Any P (xs ++ ys) ⇔ (Any P xs ⊎ Any P ys)
Any-++-⇔ xs ys = record { to = to′ xs ys ; from = from′ xs ys }
  where
  to′ : ∀ xs ys → Any P (xs ++ ys) → Any P xs ⊎ Any P ys
  to′ []       ys p         = inj₂ p
  to′ (x ∷ xs) ys (here px) = inj₁ (here px)
  to′ (x ∷ xs) ys (there p) with to′ xs ys p
  ... | inj₁ pxs = inj₁ (there pxs)
  ... | inj₂ pys = inj₂ pys

  from′ : ∀ xs ys → Any P xs ⊎ Any P ys → Any P (xs ++ ys)
  from′ []       ys (inj₂ pys)        = pys
  from′ (x ∷ xs) ys (inj₁ (here px))  = here px
  from′ (x ∷ xs) ys (inj₁ (there p))  = there (from′ xs ys (inj₁ p))
  from′ (x ∷ xs) ys (inj₂ pys)        = there (from′ xs ys (inj₂ pys))

¬Any⇔All¬ : ∀ {A : Set} {P : A → Set} (xs : List A)
  → (¬_ ∘ Any P) xs ⇔ All (¬_ ∘ P) xs
¬Any⇔All¬ xs = record { to = to′ xs ; from = from′ xs }
  where
  to′ : ∀ xs → ¬ Any P xs → All (¬_ ∘ P) xs
  to′ []       ¬any = []
  to′ (x ∷ xs) ¬any = (λ px → ¬any (here px)) ∷ to′ xs (λ pxs → ¬any (there pxs))

  from′ : ∀ xs → All (¬_ ∘ P) xs → ¬ Any P xs
  from′ []       []         ()
  from′ (x ∷ xs) (¬px ∷ ¬p) (here px)   = ¬px px
  from′ (x ∷ xs) (¬px ∷ ¬p) (there pxs) = from′ xs ¬p pxs

-- 官方 stretch 题 Any?（Lecture 9 Q4）
Any? : ∀ {A : Set} {P : A → Set} → Decidable P → Decidable (Any P)
Any? P? [] = no (λ ())
Any? P? (x ∷ xs) with P? x   | Any? P? xs
...                 | yes px | _        = yes (here px)
...                 | no ¬px | yes pxs  = yes (there pxs)
...                 | no ¬px | no ¬pxs  = no λ{ (here px) → ¬px px ; (there pxs) → ¬pxs pxs }`
            },
            pitfalls: [
              r`**\`¬Any⇔All¬\` 对宇宙多态的要求**：\`Any P : List A → Set\` 与 \`¬_ : Set → Set\` 涉及 \`Set\` 本身作为参数（位于 \`Set₁\` 层级），因此函数复合 \`_∘_\` 必须支持宇宙多态 \`Level\`（标准库 \`Function\` 默认支持）。`,
              r`**\`not-in : 3 ∉ [ 0 , 1 , 0 , 2 ]\` 的分支数**：需对长度为 $n$ 的列表逐位置排除 \`here ()\`、\`there (here ())\` 等，共需 $n$ 条（若元素非具体字面量则尾部另加 \`there^n ()\`）。`
            ]
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 7: PART 1 · QUANTIFIERS
         -------------------------------------------------------------------- */
      {
        id: "3120-quantifiers",
        title: "Part 1 · Quantifiers：全称 ∀ (Π)、存在 ∃ (Σ) 与不可逆命题",
        subtitle: "W04 · L07, L22 Q3, L23 Q3 & Tutorial 3 · 分配律、∃-even′ 与反例分析",
        priority: "high",
        tags: ["高频", "Part 1"],
        weightHint: "高频 · 3 组不可逆书面题、∃-even′ 与 ∃-+-≤",
        summary: r`全称量词 \`∀ (x : A) → B x\` 为依赖函数（$\Pi$ 类型，广义乘积），存在量词 \`∃[ x ] B x = Σ A B\` 为依赖对（$\Sigma$ 类型，广义和类型）。重点掌握见证顺序（Tutorial 3）、\`∃-even′\` 重写步骤（Lecture 22 Q3）及 3 组不可逆量词律的标准反例。`,
        refs: [
          { label: "PLFA Quantifiers", path: "../data/CSC3120/plfa/Quantifiers.html" },
          { label: "W04 Tue 讲义 (L07)", path: "../data/CSC3120/site/w04-0929.html" },
          { label: "Lecture 22 (Q3 ∃-even′)", path: "../data/CSC3120/plfa/Lecture22-live.html" },
          { label: "Lecture 23 (Q3 量词)", path: "../data/CSC3120/plfa/Lecture23-live.html" },
          { label: "Tutorial 3 量词顺序", path: "../data/CSC3120/plfa/Tutorial3.html" }
        ],
        concepts: [
          {
            id: "3120-quant-pisigma",
            title: "依赖对 ∃[ x ] B x 拆解、∃-even′ 重写与 ∃-+-≤",
            enTerm: "Existential Witnesses, ∃-even′ & ∃-+-≤",
            importance: "core",
            explanation: r`**定义与表示**：\`∃[ x ] B x\` 即依赖记录 \`Σ A B\`，包含见证 \`proj₁ : A\` 与依赖证据 \`proj₂ : B proj₁\`。在 Agda 目标缓冲区中，\`∃[ x ] B x\` 显示为 \`∃-syntax B\`，\`∀ x → B x\` 显示为 \`(x₁ : A) → B x₁\`。

**\`∃-even′\` 与 \`∃-even\` 的差异分析（Lecture 22 Q3）**：
- 使用 \`m * 2 ≡ n\` 时，\`suc m * 2\` 按乘法定义直接规范化为 \`2 + m * 2 = suc (suc (m * 2))\`，两层 \`suc\` 均位于最外层，可直接应用 \`even-suc (odd-suc ...)\`。
- 改为 \`2 * m ≡ n\` 时，\`2 * (suc m)\` 规范化为 \`suc m + (suc m + 0) = suc (m + suc (m + 0))\`，第二个 \`suc\` 停留在加法右操作数内部，必须插入 \`rewrite +-suc m (m + 0)\` 将其外提为 \`suc (suc (m + (m + 0)))\` 后再递归。`,
            workedExamples: [
              {
                title: "Lecture 22 Q3（∃-even′）、官方练习 ∃-+-≤ 与 MT1 Practice no-largest",
                problem: r`证明：(1) \`∃-even′ : ∀ {n} → ∃[ m ] (2 * m ≡ n) → even n\`；(2) \`∃-+-≤ : ∀ {y z} → y ≤ z ⇔ ∃[ x ] (x + y ≡ z)\`；(3) \`no-largest : ¬ (∃[ n ] (∀ m → m ≤ n))\`。`,
                steps: [
                  r`\`∃-even′\`：先拆分 \`eq\` 为 \`refl\`（将目标中的 \`n\` 替换为 \`2 * m\`），再拆分 \`m\`；在 \`suc m\` 分支添加 \`rewrite +-suc m (m + 0)\` 外提第二个 \`suc\`，随后递归调用 \`even-suc (odd-suc (∃-even′ ⟨ m , refl ⟩))\`。`,
                  r`\`∃-+-≤\`：左到右对 \`y ≤ z\` 归纳（\`z≤n\` 给出 \`⟨ z , +-identityʳ z ⟩\`；\`s≤s\` 递归后结合 \`+-suc\`）；右到左拆分 \`⟨ x , refl ⟩\` 后对 \`x\` 归纳。`,
                  r`\`no-largest\`：拆分得到 \`⟨ n , f ⟩\`，将 \`suc n\` 传入全称假设 \`f\` 得到 \`suc n ≤ n\`（即 \`n < n\`），交由 \`<-irreflexive\` 导出 \`⊥\`。`
                ],
                code: {
                  lang: "agda",
                  title: "∃-even′、∃-+-≤ 与 no-largest 完整解答",
                  content: r`∃-even′ : ∀ {n : ℕ} → ∃[ m ] (2 * m ≡ n) → even n
∃-even′ ⟨ zero  , refl ⟩ = even-zero
∃-even′ ⟨ suc m , refl ⟩ rewrite +-suc m (m + 0) =
  even-suc (odd-suc (∃-even′ ⟨ m , refl ⟩))

∃-+-≤ : ∀ {y z : ℕ} → y ≤ z ⇔ ∃[ x ] (x + y ≡ z)
∃-+-≤ = record { to = to′ ; from = from′ }
  where
  to′ : ∀ {y z} → y ≤ z → ∃[ x ] (x + y ≡ z)
  to′ {zero}  {z} z≤n       = ⟨ z , +-identityʳ z ⟩
  to′ (s≤s y≤z) with to′ y≤z
  ... | ⟨ x , eq ⟩          = ⟨ x , trans (+-suc x _) (cong suc eq) ⟩

  from′ : ∀ {y z} → ∃[ x ] (x + y ≡ z) → y ≤ z
  from′ ⟨ zero  , refl ⟩ = ≤-refl
  from′ ⟨ suc x , refl ⟩ = ≤-trans (from′ ⟨ x , refl ⟩) (n≤1+n _)

no-largest : ¬ (∃[ n ] (∀ (m : ℕ) → m ≤ n))
no-largest ⟨ n , f ⟩ = <-irreflexive (f (suc n))`
                }
              }
            ]
          },
          {
            id: "3120-quant-laws",
            title: "量词分配律与 3 组不可逆命题（书面反例汇总）",
            enTerm: "Quantifier Distributivity & Non-Invertible Converses",
            importance: "core",
            explanation: r`**可分配性规律**：\`∀\` 作为广义乘积在 \`×\` 上满足同构分配律，\`∃\` 作为广义和类型在 \`⊎\` 上满足同构分配律；交叉组合（\`⊎\` 与 \`∀\`、\`×\` 与 \`∃\`）以及 \`∃¬\` 与 \`¬∀\` 仅成立单向蕴含。`,
            table: {
              caption: "官方清单量词定律与逆命题反例汇总（Lecture 23 Q3）",
              headers: ["命题名称", "公式", "关系类型", "逆命题真假及反例/依据"],
              rows: [
                ["`∀-distrib-×`", "$(\\forall x.\\, B(x)\\times C(x)) \\simeq (\\forall x.\\, B(x))\\times(\\forall x.\\, C(x))$", "**同构**", "成立（若 `×` 非 `record`，`from∘to` 需 `∀-extensionality`；对 `record` 由定义 $\\eta$-相等直接 `refl`）。"],
                ["`∃-distrib-⊎`", "$(\\exists x.\\, B(x)\\uplus C(x)) \\simeq (\\exists x.\\, B(x))\\uplus(\\exists x.\\, C(x))$", "**同构**", "成立（双侧均无需外延性，拆分后由 `refl` 闭合）。"],
                ["`¬∃≃∀¬`", "$(\\neg\\exists x.\\, B(x)) \\simeq (\\forall x.\\, \\neg B(x))$", "**同构**", "成立（依赖对的柯里化同构）。"],
                ["`∃¬-implies-¬∀`", "$(\\exists x.\\, \\neg B(x)) \\to \\neg(\\forall x.\\, B(x))$", "**单向**", "**逆命题在直觉主义下不成立**：仅知“并非所有 $x$ 满足 $B$”无法构造出具体反例见证 $x_0$。"],
                ["`⊎∀-implies-∀⊎`", "$(\\forall x.\\, B(x)) \\uplus (\\forall x.\\, C(x)) \\to \\forall x.\\, (B(x)\\uplus C(x))$", "**单向**", "**逆命题在经典逻辑中亦假**：反例 $A=\\mathbb{N}, B=\\text{even}, C=\\text{odd}$；每个自然数非偶即奇，但既非全偶亦非全奇。"],
                ["`∃×-implies-×∃`", "$(\\exists x.\\, B(x)\\times C(x)) \\to (\\exists x.\\, B(x))\\times(\\exists x.\\, C(x))$", "**单向**", "**逆命题在经典逻辑中亦假**：反例 $B=\\text{even}, C=\\text{odd}$；存在偶数 $0$ 且存在奇数 $1$，但不存在同时为偶数与奇数的同一自然数。"]
              ]
            },
            code: {
              lang: "agda",
              title: "Lecture 23 Q3 与量词分配律参考代码",
              content: r`∃×-implies-×∃ : ∀ {A : Set} {B C : A → Set}
  → ∃[ x ] (B x × C x) → (∃[ x ] B x) × (∃[ x ] C x)
∃×-implies-×∃ ⟨ x , ⟨ bx , cx ⟩ ⟩ = ⟨ ⟨ x , bx ⟩ , ⟨ x , cx ⟩ ⟩

∃¬-implies-¬∀ : ∀ {A : Set} {B : A → Set}
  → ∃[ x ] (¬ B x) → ¬ (∀ x → B x)
∃¬-implies-¬∀ ⟨ x , ¬bx ⟩ ∀b = ¬bx (∀b x)

⊎∀-implies-∀⊎ : ∀ {A : Set} {B C : A → Set}
  → (∀ x → B x) ⊎ (∀ x → C x) → ∀ x → B x ⊎ C x
⊎∀-implies-∀⊎ (inj₁ f) x = inj₁ (f x)
⊎∀-implies-∀⊎ (inj₂ g) x = inj₂ (g x)

∀-distrib-× : ∀ {A : Set} {B C : A → Set}
  → (∀ x → B x × C x) ≃ (∀ x → B x) × (∀ x → C x)
∀-distrib-× = record
  { to      = λ f → ⟨ (λ x → proj₁ (f x)) , (λ x → proj₂ (f x)) ⟩
  ; from    = λ{ ⟨ g , h ⟩ x → ⟨ g x , h x ⟩ }
  ; from∘to = λ f → refl   -- 因 _×_ 为 record，具备定义 η-相等
  ; to∘from = λ p → refl
  }

∃-distrib-⊎ : ∀ {A : Set} {B C : A → Set}
  → (∃[ x ] (B x ⊎ C x)) ≃ (∃[ x ] B x) ⊎ (∃[ x ] C x)
∃-distrib-⊎ = record
  { to      = λ{ ⟨ x , inj₁ bx ⟩ → inj₁ ⟨ x , bx ⟩ ; ⟨ x , inj₂ cx ⟩ → inj₂ ⟨ x , cx ⟩ }
  ; from    = λ{ (inj₁ ⟨ x , bx ⟩) → ⟨ x , inj₁ bx ⟩ ; (inj₂ ⟨ x , cx ⟩) → ⟨ x , inj₂ cx ⟩ }
  ; from∘to = λ{ ⟨ x , inj₁ _ ⟩ → refl ; ⟨ x , inj₂ _ ⟩ → refl }
  ; to∘from = λ{ (inj₁ ⟨ _ , _ ⟩) → refl ; (inj₂ ⟨ _ , _ ⟩) → refl }
  }`
            }
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 8: PART 1 · CONNECTIVES & NEGATION
         -------------------------------------------------------------------- */
      {
        id: "3120-conn-neg",
        title: "Part 1 · Connectives & Negation：Curry–Howard 对应与直觉主义否定",
        subtitle: "W03 · L06, L23 Q1–Q2 & MT1 Practice · 类型代数、De Morgan 律与排中律",
        priority: "high",
        tags: ["高频", "Part 1"],
        weightHint: "高频 · ⊎-weak-×、⊎-dual-×、<-irreflexive 与排中律",
        summary: r`建立逻辑命题与类型构造子的 Curry–Howard 同构：乘积对应合取、和类型对应析取、单元对应真、空类型对应假、函数到空类型对应否定。掌握 \`record\` 定义 $\eta$-相等性质、直觉主义 De Morgan 律的左右不对称性以及排中律“不可证但不可反驳”的构造性论证。`,
        refs: [
          { label: "PLFA Connectives", path: "../data/CSC3120/plfa/Connectives.html" },
          { label: "PLFA Negation", path: "../data/CSC3120/plfa/Negation.html" },
          { label: "W03 Thu 讲义 (L06)", path: "../data/CSC3120/site/w03-0924.html" },
          { label: "Lecture 23 (Q1–Q2)", path: "../data/CSC3120/plfa/Lecture23-live.html" }
        ],
        concepts: [
          {
            id: "3120-ch-connectives",
            title: "Curry–Howard 对应、Record 定义 η-相等与连接词练习",
            enTerm: "Curry–Howard Correspondence & Connectives",
            importance: "core",
            explanation: r`**基数对应与类型代数**：设有限类型 $|A| = m, |B| = n$，则 $|A \times B| = m \cdot n$，$|A \uplus B| = m + n$，$|\top| = 1$，$|\bot| = 0$，$|A \to B| = n^m$。算术中的分配律与指数律均对应类型同构。

**\`record\` 与 \`data\` 的差异**：PLFA 以 \`record\` 定义 \`_×_\` 与 \`⊤\`，使 Agda 自动提供**定义 $\eta$-相等（Definitional $\eta$-equality）**——\`η-× w = refl\` 与 \`η-⊤ w = refl\` 无需模式拆分即可通过；若改用 \`data\` 定义则必须先拆分构造子。

**官方连接词书面追问**：
1. **\`⊎-weak-× : (A ⊎ B) × C → A ⊎ (B × C)\` 与分配律的关系**：先应用分配律 \`(A ⊎ B) × C ≃ (A × C) ⊎ (B × C)\` 的前向映射，再在 \`inj₁ ⟨ a , c ⟩\` 分支中通过 \`proj₁\` 丢弃 \`c\` 即得该弱化蕴含；因丢失信息 \`c\`，该映射不再构成同构。
2. **\`⊎×-implies-×⊎ : (A × B) ⊎ (C × D) → (A ⊎ C) × (B ⊎ D)\` 的逆命题**：**不成立**。最小反例取 $A = \top, B = \bot, C = \bot, D = \top$：右侧 $(\top \uplus \bot) \times (\bot \uplus \top)$ 非空（有元素 $\langle \mathsf{inj}_1\;\mathsf{tt}, \mathsf{inj}_2\;\mathsf{tt} \rangle$），左侧 $(\top \times \bot) \uplus (\bot \times \top)$ 为空。`,
            code: {
              lang: "agda",
              title: "官方练习 ⊎-comm、⊥-identityˡ、⊎-weak-× 与 ⊎×-implies-×⊎",
              content: r`⊎-comm : ∀ {A B : Set} → A ⊎ B ≃ B ⊎ A
⊎-comm = record
  { to      = λ{ (inj₁ a) → inj₂ a ; (inj₂ b) → inj₁ b }
  ; from    = λ{ (inj₁ b) → inj₂ b ; (inj₂ a) → inj₁ a }
  ; from∘to = λ{ (inj₁ _) → refl   ; (inj₂ _) → refl }
  ; to∘from = λ{ (inj₁ _) → refl   ; (inj₂ _) → refl }
  }

⊥-identityˡ : ∀ {A : Set} → ⊥ ⊎ A ≃ A
⊥-identityˡ = record
  { to      = λ{ (inj₁ ()) ; (inj₂ a) → a }
  ; from    = inj₂
  ; from∘to = λ{ (inj₁ ()) ; (inj₂ _) → refl }
  ; to∘from = λ _ → refl
  }

⊎-weak-× : ∀ {A B C : Set} → (A ⊎ B) × C → A ⊎ (B × C)
⊎-weak-× ⟨ inj₁ a , c ⟩ = inj₁ a
⊎-weak-× ⟨ inj₂ b , c ⟩ = inj₂ ⟨ b , c ⟩

⊎×-implies-×⊎ : ∀ {A B C D : Set} → (A × B) ⊎ (C × D) → (A ⊎ C) × (B ⊎ D)
⊎×-implies-×⊎ (inj₁ ⟨ a , b ⟩) = ⟨ inj₁ a , inj₁ b ⟩
⊎×-implies-×⊎ (inj₂ ⟨ c , d ⟩) = ⟨ inj₂ c , inj₂ d ⟩`
            }
          },
          {
            id: "3120-neg-intuitionistic",
            title: "直觉主义否定 ¬ A、De Morgan 律与排中律不可证性",
            enTerm: "Intuitionistic Negation, De Morgan & Excluded Middle",
            importance: "core",
            explanation: r`**定义**：\`¬ A\` 是函数类型 \`A → ⊥\` 的简写；证明 \`¬ A\` 即接收假设 \`x : A\` 并推导出 \`⊥\`（常借助荒谬模式 \`()\`）。

**排中律不可证性（MT1 Practice P2 书面原题）**：
- 构造 \`A ⊎ ¬ A\` 必须使用 \`inj₁\` 提供 $A$ 的证据，或使用 \`inj₂\` 提供函数 $A \to \bot$。对任意未知类型 $A$，上下文中既无 $A$ 的元素，亦无可拆分的构造子以推翻 $A$，故两者均不可构造。
- 尽管排中律不可证明，但其双重否定可证明（**不可反驳性**）：\`em-irrefutable : ∀ {A : Set} → ¬ ¬ (A ⊎ ¬ A)\`。

**直觉主义 De Morgan 律（官方 \`⊎-dual-×\` 书面题）**：
- **\`¬ (A ⊎ B) ≃ (¬ A) × (¬ B)\` 成立同构**（因涉及函数相等，\`to∘from\` 需函数外延性 \`extensionality\`）。
- **\`¬ (A × B) ≃ (¬ A) ⊎ (¬ B)\` 不成立**：在直觉主义逻辑下仅成立**单向蕴含** \`(¬ A) ⊎ (¬ B) → ¬ (A × B)\`（由 $A \land B$ 导致矛盾无法构造性地确定究竟是 $A$ 还是 $B$ 不成立）。`,
            code: {
              lang: "agda",
              title: "官方练习 ⊎-dual-×、<-irreflexive 与 em-irrefutable",
              content: r`-- Lecture 23 Q2：第一条 De Morgan 律（双方向函数）
⊎-dual-×-to : ∀ {A B : Set} → ¬ (A ⊎ B) → (¬ A) × (¬ B)
⊎-dual-×-to f = ⟨ (λ a → f (inj₁ a)) , (λ b → f (inj₂ b)) ⟩

⊎-dual-×-from : ∀ {A B : Set} → (¬ A) × (¬ B) → ¬ (A ⊎ B)
⊎-dual-×-from ⟨ ¬a , ¬b ⟩ (inj₁ a) = ¬a a
⊎-dual-×-from ⟨ ¬a , ¬b ⟩ (inj₂ b) = ¬b b

-- 第二条 De Morgan 律仅单向成立：
×-dual-⊎-weak : ∀ {A B : Set} → (¬ A) ⊎ (¬ B) → ¬ (A × B)
×-dual-⊎-weak (inj₁ ¬a) ⟨ a , _ ⟩ = ¬a a
×-dual-⊎-weak (inj₂ ¬b) ⟨ _ , b ⟩ = ¬b b

-- 官方推荐 <-irreflexive（适配 Data.Nat.Base 中 m < n = suc m ≤ n）
<-irreflexive : ∀ {n : ℕ} → ¬ (n < n)
<-irreflexive (s≤s n<n) = <-irreflexive n<n

-- 排中律不可反驳性
em-irrefutable : ∀ {A : Set} → ¬ ¬ (A ⊎ ¬ A)
em-irrefutable k = k (inj₂ (λ a → k (inj₁ a)))`
            },
            pitfalls: [
              r`**双重否定与三重否定**：\`¬ ¬ A → A\` 在直觉主义下一般不成立，但**三重否定消除 \`¬ ¬ ¬ A → ¬ A\` 恒成立**（\`λ ¬¬¬a a → ¬¬¬a (λ ¬a → ¬a a)\`）；任意经否定修饰的命题均满足稳定性（Stable）。`
            ]
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 9: PART 1 · ISOMORPHISM & RELATIONS (NOTE: EQUALITY EXCLUDED)
         -------------------------------------------------------------------- */
      {
        id: "3120-iso-rel",
        title: "Part 1 · Relations & Isomorphism（含 Equality 考纲排除说明）",
        subtitle: "W02–W03 · L03–L05, L22 Q2 & Tutorial 1–2 · 归纳关系、三分法与同构层次",
        priority: "review",
        tags: ["回顾", "Part 1"],
        weightHint: "回顾 · 重点掌握 <-trans、≤↔<、trichotomy、o+o≡e、_⇔_",
        summary: r`掌握推理规则到索引数据类型（\`_≤_\`、\`_<_\`、\`even\` / \`odd\`）的编码方式，以及类型关系三级层次（\`_≃_\` → \`_≲_\` → \`_⇔_\`）。**注意：官方 \`final-practice-list\` 已明确将 \`Equality\` 标注为 None（不单独考察自定义相等或 \`≤-Reasoning\`）**。`,
        refs: [
          { label: "PLFA Relations", path: "../data/CSC3120/plfa/Relations.html" },
          { label: "PLFA Isomorphism", path: "../data/CSC3120/plfa/Isomorphism.html" },
          { label: "W02 Tue 讲义 (L03)", path: "../data/CSC3120/site/w02-0915.html" },
          { label: "W03 Tue 讲义 (L05)", path: "../data/CSC3120/site/w03-0922.html" },
          { label: "Lecture 22 (Q2 trichotomy)", path: "../data/CSC3120/plfa/Lecture22-live.html" }
        ],
        concepts: [
          {
            id: "3120-rel-order",
            title: "归纳关系 _≤_ / _<_、序结构性质与 ≤-antisym-cases",
            enTerm: "Indexed Relations, Partial/Total Orders & Trichotomy",
            importance: "core",
            explanation: r`**索引数据类型编码**：规则名对应构造子名，前提对应构造子参数，结论对应索引结果类型。
- **参数（Parameter）vs 索引（Index）**：参数位于冒号 \`:\` 左侧，在所有构造子中保持统一（如 \`Total (m n : ℕ)\`）；索引位于冒号右侧，各构造子可分别约束其值（如 \`_≤_ : ℕ → ℕ → Set\`；\`_≡_\` 含一个参数与一个索引）。
- **序关系层次**：自反 + 传递构成**预序（Preorder）**；加反对称构成**偏序（Partial order）**；再加完全性构成**全序（Total order）**。

**官方书面题 \`≤-antisym-cases\`（Lecture 22）**：
在 \`≤-antisym : m ≤ n → n ≤ m → m ≡ n\` 中，两参数各有 \`z≤n\` 与 \`s≤s\` 两种构造子，但只需写出 \`(z≤n, z≤n)\` 与 \`(s≤s, s≤s)\` 即可通过覆盖性检查：若第一参数为 \`z≤n\`，其索引强制 \`m = zero\`，使第二参数类型变为 \`n ≤ zero\`，与 \`s≤s\` 的结果类型 \`suc _ ≤ suc _\` 发生构造子冲突（\`zero\` 与 \`suc\` 不交），故 \`(z≤n, s≤s _)\` 不可达；对称地 \`(s≤s _, z≤n)\` 亦不可达。`,
            code: {
              lang: "agda",
              title: "官方练习 <-trans、≤→< / <→≤ 与 Lecture 22 Q2 trichotomy",
              content: r`<-trans : ∀ {m n p : ℕ} → m < n → n < p → m < p
<-trans z<s       (s<s n<p) = z<s
<-trans (s<s m<n) (s<s n<p) = s<s (<-trans m<n n<p)

≤→< : ∀ {m n : ℕ} → suc m ≤ n → m < n
≤→< (s≤s z≤n)     = z<s
≤→< (s≤s (s≤s p)) = s<s (≤→< (s≤s p))

<→≤ : ∀ {m n : ℕ} → m < n → suc m ≤ n
<→≤ z<s       = s≤s z≤n
<→≤ (s<s m<n) = s≤s (<→≤ m<n)

-- Lecture 22 Q2：三分法 trichotomy（需通过 with 观察递归返回值）
data Trichotomy (m n : ℕ) : Set where
  less : m < n → Trichotomy m n
  same : m ≡ n → Trichotomy m n
  more : n < m → Trichotomy m n

trichotomy : ∀ (m n : ℕ) → Trichotomy m n
trichotomy zero    zero    = same refl
trichotomy zero    (suc n) = less z<s
trichotomy (suc m) zero    = more z<s
trichotomy (suc m) (suc n) with trichotomy m n
... | less m<n = less (s<s m<n)
... | same eq  = same (cong suc eq)
... | more n<m = more (s<s n<m)`
            }
          },
          {
            id: "3120-rel-evenodd",
            title: "互递归归纳关系：even / odd 与 o+o≡e 的 3 行证明",
            enTerm: "Mutually Recursive Relations (o+o≡e)",
            importance: "high",
            explanation: r`**定义方式**：\`even\` 与 \`odd\` 相互引用，须先声明两者的类型签名，再分别给出构造子（\`even-zero\`、\`even-suc\`、\`odd-suc\`）。

**证明思路**：官方清单将 \`o+o≡e\` 标注为 stretch 同时注明 *short despite the label*。引入伴随引理 \`e+o≡o\` 与之互递归，利用 \`_+_\` 对第一参数递归的定义展开，仅 3 条方程即可完成证明，无需任何算术引理。`,
            code: {
              lang: "agda",
              title: "官方清单 o+o≡e（3 行互递归证明）",
              content: r`o+o≡e : ∀ {m n : ℕ} → odd m  → odd n → even (m + n)
e+o≡o : ∀ {m n : ℕ} → even m → odd n → odd  (m + n)

o+o≡e (odd-suc em)  on = even-suc (e+o≡o em on)
e+o≡o even-zero     on = on
e+o≡o (even-suc om) on = odd-suc  (o+o≡e om on)`
            }
          },
          {
            id: "3120-iso-eq",
            title: "同构 _≃_、嵌入 _≲_、等价 _⇔_ 与 Equality 考纲边界",
            enTerm: "Isomorphism, Embedding, Equivalence & Equality Scope",
            importance: "high",
            explanation: r`**\`Equality\` 章节考纲边界**：官方 \`final-practice-list\` 明确将 \`Equality\` 标为 \`None\`，不单独考察自建 \`_≡_\`、Leibniz 相等或 \`≤-Reasoning\`；但标准库 \`refl/sym/trans/cong/subst/rewrite\` 以及**定义相等（Definitional）与命题相等（Propositional）**的区分贯穿全部章节。

**类型关系三级层次（Lecture 5）**：
- **同构 \`A ≃ B\`**（4 字段：\`to\`、\`from\`、\`from∘to\`、\`to∘from\`）：一一对应，构成**等价关系**（自反、对称、传递）。
- **嵌入 \`A ≲ B\`**（3 字段：去掉 \`to∘from\`）：多对一包含（如 \`Bool ≲ ℕ\`、\`ℕ ≲ Bin\`），构成**预序**（自反、传递，**不对称**）。
- **逻辑等价 \`A ⇔ B\`**（2 字段：仅 \`to\` 与 \`from\`）：只要求互相蕴含不要求往返恒等，构成等价关系，广泛用于 \`Lists\`。`,
            code: {
              lang: "agda",
              title: "官方清单 ≃-implies-≲ 与 _⇔_（含自反、对称、传递）",
              content: r`≃-implies-≲ : ∀ {A B : Set} → A ≃ B → A ≲ B
≃-implies-≲ A≃B = record
  { to      = _≃_.to A≃B
  ; from    = _≃_.from A≃B
  ; from∘to = _≃_.from∘to A≃B
  }

infix 0 _⇔_
record _⇔_ (A B : Set) : Set where
  field
    to   : A → B
    from : B → A
open _⇔_

⇔-refl : ∀ {A : Set} → A ⇔ A
⇔-refl = record { to = λ x → x ; from = λ x → x }

⇔-sym : ∀ {A B : Set} → A ⇔ B → B ⇔ A
⇔-sym A⇔B = record { to = from A⇔B ; from = to A⇔B }

⇔-trans : ∀ {A B C : Set} → A ⇔ B → B ⇔ C → A ⇔ C
⇔-trans A⇔B B⇔C = record
  { to   = λ a → to B⇔C (to A⇔B a)
  ; from = λ c → from A⇔B (from B⇔C c)
  }`
            }
          }
        ]
      },

      /* --------------------------------------------------------------------
         TOPIC 10: PART 1 · NATURALS & INDUCTION
         -------------------------------------------------------------------- */
      {
        id: "3120-nat-ind",
        title: "Part 1 · Naturals & Induction：自然数、截断减法与结构归纳",
        subtitle: "W01 · L01–L02, L22 Q1, PracticeExam & MT1 Practice · 算术归纳与等式推理",
        priority: "review",
        tags: ["回顾", "Part 1"],
        weightHint: "回顾 · 重点覆盖 _^_、Bin、+-swap、*-distrib-+、*-assoc、∸-+-assoc",
        summary: r`确立 Agda 证明的基础规范：理解结构递归、终止性检查与逻辑一致性的等价联系，严格区分定义相等与命题相等，熟练运用等式推理链 \`begin ... ≡⟨ ... ⟩ ... ∎\` 与 \`rewrite\` 完成自然数加乘与截断减法归纳证明。`,
        refs: [
          { label: "PLFA Naturals", path: "../data/CSC3120/plfa/Naturals.html" },
          { label: "PLFA Induction", path: "../data/CSC3120/plfa/Induction.html" },
          { label: "W01 Thu 讲义 (L02)", path: "../data/CSC3120/site/w01-0910.html" },
          { label: "Lecture 22 (Q1 ∸-+-assoc)", path: "../data/CSC3120/plfa/Lecture22-live.html" },
          { label: "PracticeExam 入门五题", path: "../data/CSC3120/plfa/PracticeExam.html" }
        ],
        concepts: [
          {
            id: "3120-nat-defs",
            title: "自然数递归、终止性检查、截断减法 _∸_ 与二进制 Bin",
            enTerm: "Naturals, Termination Checker, Monus & Bin",
            importance: "core",
            explanation: r`**终止性检查与逻辑一致性**：在 Curry–Howard 对应下，允许非终止递归（如 \`bad : ⊥; bad = bad\`）会使包括 \`⊥\` 在内的所有类型都被占据，彻底破坏逻辑一致性。因此 Agda 要求每次递归调用的参数均在结构上严格减小。

**各运算的模式匹配顺序（Lecture 22）**：
- \`_+_\` 与 \`_*_\`：按**第 1 个**参数拆分。
- \`_∸_\`（截断减法）：先按**第 2 个**参数拆分（\`m ∸ zero = m\`），当第 2 个参数为 \`suc n\` 时再按**第 1 个**参数拆分。

**二进制 \`Bin\`（官方清单限定仅 \`inc\`、\`to\`、\`from\`）**：采用低位在右的后缀构造子（\`_O\` 表 $2b$，\`_I\` 表 $2b+1$，\`⟨⟩\` 表空位串）。满足 \`from (to n) ≡ n\`，但因存在前导零冗余（如 \`⟨⟩ O O\` 与 \`⟨⟩ O\` 均表示 0），\`to (from b) ≡ b\` 不成立，故 \`ℕ ≲ Bin\` 仅为嵌入而非同构。`,
            code: {
              lang: "agda",
              title: "官方练习 _^_ 与 Bin（仅 inc / to / from）",
              content: r`infixr 8 _^_
_^_ : ℕ → ℕ → ℕ
m ^ zero  = 1
m ^ suc n = m * (m ^ n)

-- Bin：低位在右（如 ⟨⟩ I O I I = 1011₂ = 11）
data Bin : Set where
  ⟨⟩ : Bin
  _O : Bin → Bin
  _I : Bin → Bin

inc : Bin → Bin
inc ⟨⟩    = ⟨⟩ I
inc (b O) = b I
inc (b I) = (inc b) O

to : ℕ → Bin
to zero    = ⟨⟩ O
to (suc n) = inc (to n)

from : Bin → ℕ
from ⟨⟩    = zero
from (b O) = 2 * from b
from (b I) = 1 + 2 * from b`
            }
          },
          {
            id: "3120-ind-eq",
            title: "定义相等 vs 命题相等、等式推理链与算术归纳",
            enTerm: "Definitional vs Propositional Equality & Induction",
            importance: "core",
            explanation: r`**\`refl\` 适用条件（MT1 Practice P1 书面题）**：
\`refl\` 仅在等式两侧经 Agda 按定义规范化（Normalize）后得到**同一范式**时通过（**定义相等 / Definitional Equality**）。例如 \`0 + n ≡ n\` 与 \`1 + n ≡ suc n\` 均可由 \`refl\` 直接证明；而 \`n + 0 ≡ n\` 或 \`double (suc n) ≡ suc n + suc n\` 两侧均阻塞于自由变量 \`n\`，仅满足**命题相等（Propositional Equality）**，需结构归纳证明。

**两种等价证明风格**：
- **等式推理链（\`≡-Reasoning\`）**：\`begin a ≡⟨⟩ b ≡⟨ proof ⟩ c ∎\`，其中 \`≡⟨⟩\` 表示定义计算步，\`≡⟨ e ⟩\` 填入命题等式证据。
- **\`rewrite\` 写法**：\`f (suc n) rewrite ih | +-suc n n = refl\`，其中 \`rewrite e\`（\`e : a ≡ b\`）将目标中的 \`a\` 替换为 \`b\`。`,
            workedExample: {
              title: "官方 Induction 全部 5 题：+-swap、*-distrib-+、*-assoc、0∸n≡0 与 ∸-+-assoc",
              problem: r`写出 PLFA \`Induction\` 官方清单全部 5 道题的完整 Agda 证明。`,
              steps: [
                r`\`+-swap\`：无需归纳，依次串联 \`sym (+-assoc)\`、\`cong (_+ p) (+-comm m n)\` 与 \`+-assoc\`。`,
                r`\`*-distrib-+\`：对 \`m\` 归纳（\`_*_\` 匹配第一参数），\`suc m\` 分支结合归纳假设与 \`sym (+-assoc)\`。`,
                r`\`*-assoc\`：对 \`m\` 归纳，\`suc m\` 分支先应用 \`*-distrib-+\` 展开 \`(n + m * n) * p\`，再应用归纳假设。`,
                r`\`0∸n≡0\`：仅对 \`n\` 做一次模式拆分（无需归纳），两条分支均为 \`refl\`。`,
                r`\`∸-+-assoc\`（Lecture 22 Q1）：\`_∸_\` 优先匹配第二参数，故先拆 \`n\`；\`n = zero\` 为 \`refl\`；\`n = suc n\` 时表达式阻塞于 \`m\`，继续拆 \`m\`：\`m = zero\` 调用 \`0∸n≡0 p\`，\`m = suc m\` 递归调用 \`∸-+-assoc m n p\`，全程无需 \`rewrite\`。`
              ],
              code: {
                lang: "agda",
                title: "Induction 官方清单全部 5 题标准证明",
                content: r`+-swap : ∀ (m n p : ℕ) → m + (n + p) ≡ n + (m + p)
+-swap m n p =
  begin
    m + (n + p)
  ≡⟨ sym (+-assoc m n p) ⟩
    (m + n) + p
  ≡⟨ cong (_+ p) (+-comm m n) ⟩
    (n + m) + p
  ≡⟨ +-assoc n m p ⟩
    n + (m + p)
  ∎

*-distrib-+ : ∀ (m n p : ℕ) → (m + n) * p ≡ m * p + n * p
*-distrib-+ zero    n p = refl
*-distrib-+ (suc m) n p =
  begin
    p + (m + n) * p
  ≡⟨ cong (p +_) (*-distrib-+ m n p) ⟩
    p + (m * p + n * p)
  ≡⟨ sym (+-assoc p (m * p) (n * p)) ⟩
    (p + m * p) + n * p
  ∎

*-assoc : ∀ (m n p : ℕ) → (m * n) * p ≡ m * (n * p)
*-assoc zero    n p = refl
*-assoc (suc m) n p =
  begin
    (n + m * n) * p
  ≡⟨ *-distrib-+ n (m * n) p ⟩
    n * p + (m * n) * p
  ≡⟨ cong (n * p +_) (*-assoc m n p) ⟩
    n * p + m * (n * p)
  ∎

0∸n≡0 : ∀ (n : ℕ) → zero ∸ n ≡ zero
0∸n≡0 zero    = refl
0∸n≡0 (suc n) = refl

∸-+-assoc : ∀ (m n p : ℕ) → m ∸ n ∸ p ≡ m ∸ (n + p)
∸-+-assoc m       zero    p = refl
∸-+-assoc zero    (suc n) p = 0∸n≡0 p
∸-+-assoc (suc m) (suc n) p = ∸-+-assoc m n p`
              }
            }
          }
        ]
      }
    ],

    /* ======================================================================
       4. QUIZ BANK (26 HIGH-YIELD INTERACTIVE QUESTIONS)
       ====================================================================== */
    quizBank: [
      /* --- INFERENCE (7 questions) --- */
      {
        id: "3120-q01",
        type: "tf",
        tags: ["Inference", "Part 2"],
        difficulty: "medium",
        question: r`在 PLFA \`Inference\` 的双向类型系统中，不仅合成判断满足唯一性 \`uniq-↑\`，继承判断同样满足唯一性 \`uniq-↓ : Γ ⊢ M ↓ A → Γ ⊢ M ↓ B → A ≡ B\`。`,
        answer: false,
        explanation: r`**结论**：False。

**反例**：\`ƛ "x" ⇒ "x" ↑\` 可同时继承 \`ℕ ⇒ ℕ\` 与 \`(ℕ ⇒ ℕ) ⇒ (ℕ ⇒ ℕ)\` 等无穷多种类型。正因构造子与函数抽象具有多态性，双向系统才将其归入继承（\`↓\`）模式，由外部传入预期类型。`,
        trap: r`常见误判：误认为双向化使所有项都具有唯一类型。实际上仅 \`Term⁺\` 的合成判断 \`↑\` 满足唯一性（\`uniq-↑\`），\`Term⁻\` 的继承判断 \`↓\` 不满足唯一性。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q02",
        type: "mcq",
        tags: ["Inference", "Part 2"],
        difficulty: "medium",
        question: r`在 PLFA \`Inference\` 中，将 \`pred = λ n. case n [zero ⇒ zero | suc m ⇒ m]\` 标注为 \`Term⁻\` 时，下列哪一位置**必须**添加 \`↑\` 切换符？`,
        options: [
          r`仅 \`case\` 的被匹配变量 \`n\` 处`,
          r`仅 \`suc\` 分支的返回变量 \`m\` 处`,
          r`\`n\` 与 \`m\` 两处均须加 \`↑\``,
          r`\`zero\` 分支与 \`m\` 两处均须加 \`↑\``
        ],
        answer: 1,
        explanation: r`**依据**：\`Term⁻\` 中 \`case\` 的构造子类型为 \`Term⁺ → Term⁻ → Id → Term⁻ → Term⁻\`。被匹配项 \`n\` 要求 \`Term⁺\`，变量本身即属 \`Term⁺\`，故不加 \`↑\`；\`zero\` 为构造子属 \`Term⁻\`，不加 \`↑\`；唯独 \`suc\` 分支体要求 \`Term⁻\` 而放入了变量 \`m : Term⁺\`，必须写为 \`m ↑\`（Lecture 18 Q1 原题）。`,
        trap: r`常见失误：对所有变量一律加 \`↑\`。在 \`case\` 匹配位与应用 \`L · M\` 函数位 \`L\` 均要求 \`Term⁺\`，变量无需切换。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q03",
        type: "mcq",
        tags: ["Inference", "Part 2"],
        difficulty: "medium",
        question: r`扩展 \`Inference\` 以支持乘积类型（\`bidirectional-products\`）时，关于各乘积项归属 \`Term⁺\`（合成）或 \`Term⁻\`（继承）的正确划分是？`,
        options: [
          r`序对 \`⟨ M , N ⟩\` 合成（\`Term⁺\`），投影 \`proj₁ L\` / \`proj₂ L\` 继承（\`Term⁻\`）`,
          r`序对 \`⟨ M , N ⟩\` 与投影 \`proj₁ L\` / \`proj₂ L\` 全部合成（\`Term⁺\`）`,
          r`序对 \`⟨ M , N ⟩\` 继承（\`Term⁻\`），投影 \`proj₁ L\` / \`proj₂ L\` 合成（\`Term⁺\`）`,
          r`序对 \`⟨ M , N ⟩\` 与投影 \`proj₁ L\` / \`proj₂ L\` 全部继承（\`Term⁻\`）`
        ],
        answer: 2,
        explanation: r`**依据**：双向类型系统遵循“构造子继承、消除子主项合成”原则。序对 \`⟨ M , N ⟩\` 为构造子，继承 $A \times B$ 后将 $A, B$ 分发至 $M, N$（\`Term⁻\`）；投影 \`proj₁ L\` 与 \`proj₂ L\` 为消除子，主项 $L$ 合成 $A \times B$ 后分别输出 $A$ 与 $B$（\`Term⁺\`）。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q04",
        type: "short",
        tags: ["Inference", "Part 2"],
        difficulty: "medium",
        question: r`为何 \`synthesize\` 与 \`inherit\` 的返回类型设计为 \`Dec (...)\` 而非 \`Maybe (...)\`（成功返回推导，失败返回 \`nothing\` 或错误字符串）？请从健全性（Soundness）与完备性（Completeness）角度说明。`,
        answer: r`若返回 \`Maybe (∃[ A ] Γ ⊢ M ↑ A)\`，仅能保证**健全性（Soundness）**：当返回 \`just\` 时必存在合法推导；但无法保证**完备性（Completeness）**，因为恒返回 \`nothing\` 的退化函数也能通过类型检查。采用 \`Dec\` 后，\`no\` 分支必须提供反驳证明 \`¬ (∃[ A ] Γ ⊢ M ↑ A)\`（语义验证的错误信息），强制证明不存在任何合法推导，从而同时确立健全性与完备性。`,
        rubric: [
          r`指出 \`yes\` 分支携带合法推导对应 **Soundness（健全性）**`,
          r`指出 \`no\` 分支携带 \`→ ⊥\` 反驳证明对应 **Completeness（完备性）**`,
          r`说明若改用 \`Maybe\`，恒返回 \`nothing\` 的函数同样可通过类型检查`
        ],
        explanation: r`对应 Lecture 19 §5 与 PLFA \`Inference\` 核心设计原则：\`no\` 分支的反驳函数即 *semantically verified error message*。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q05",
        type: "mcq",
        tags: ["Inference", "Part 2"],
        difficulty: "hard",
        question: r`对 \`type-of ((ƛ "x" ⇒ "x" ↑) ↓ (ℕ ⇒ ℕ ⇒ ℕ))\`（Lecture 19 Q2(f)）求值，其结果及触发拒绝的检查器分支是什么？`,
        options: [
          r`\`just (ℕ ⇒ ℕ ⇒ ℕ)\`，类型检查通过`,
          r`\`nothing\`，在 \`inherit Γ (ƛ x ⇒ N) ℕ = no (λ ())\` 处被拒绝`,
          r`\`nothing\`，在 \`lookup\` 查找 \`"x"\` 失败时被拒绝`,
          r`\`nothing\`，在 \`inherit Γ (M ↑) B\` 中 \`A ≟Tp B\` 返回 \`no A≢B\` 后经 \`¬switch\` 被拒绝`
        ],
        answer: 3,
        explanation: r`**推导步骤**：类型箭头 \`⇒\` 右结合，故 \`ℕ ⇒ ℕ ⇒ ℕ = ℕ ⇒ (ℕ ⇒ ℕ)\`。外层 \`⊢ƛ\` 绑定 \`"x" ⦂ ℕ\`，继而检验函数体 \`"x" ↑\` 继承 \`B = ℕ ⇒ ℕ\`。进入 \`inherit Γ (M ↑) B\` 后，\`"x"\` 合成 \`A = ℕ\`，执行 \`ℕ ≟Tp (ℕ ⇒ ℕ)\` 返回 \`no\`，最终由 \`¬switch\` 拒绝。`,
        trap: r`常见误判：忽略 \`⇒\` 右结合。外层预期类型已是函数类型 \`ℕ ⇒ (ℕ ⇒ ℕ)\`，故不会在 \`⊢ƛ\` 的 \`ℕ\` 分支直接触发 \`λ ()\`。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q06",
        type: "tf",
        tags: ["Inference", "Part 2"],
        difficulty: "basic",
        question: r`在 \`Inference\` 的推导擦除 \`∥_∥⁺\` 与 \`∥_∥⁻\` 中，所有变量名、\`S\` 规则携带的 \`x ≢ y\` 证据以及 \`⊢↓\` / \`⊢↑\` 切换构造子都会被剥离，输出与 \`DeBruijn\` 相同的内蕴类型项。`,
        answer: true,
        explanation: r`**结论**：True。由定义 \`∥ ⊢↓ ⊢M ∥⁺ = ∥ ⊢M ∥⁻\`、\`∥ ⊢↑ ⊢M refl ∥⁻ = ∥ ⊢M ∥⁺\`、\`∥ S x≢ ∋x ∥∋ = DB.S ∥ ∋x ∥∋\`，擦除后满足 \`∥ ⊢2+2 ∥⁺ ≡ DB.2+2\`（由 \`refl\` 证明）。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q07",
        type: "proof",
        tags: ["Inference", "Part 2"],
        difficulty: "hard",
        question: r`补全引理 \`¬arg\` 的 Agda 证明，并解释为何在 \`synthesize Γ (L · M)\` 中当 \`L\` 合成 \`A ⇒ B\` 而 \`M\` 继承 \`A\` 失败时，不能直接将 \`¬⊢M\` 应用于假设推导 \`⟨ B′ , ⊢L′ · ⊢M′ ⟩\` 中的 \`⊢M′\`。`,
        code: {
          lang: "agda",
          title: "补全 ¬arg",
          content: r`¬arg : ∀ {Γ A B L M}
  → Γ ⊢ L ↑ A ⇒ B
  → ¬ Γ ⊢ M ↓ A
  → ¬ (∃[ B′ ] Γ ⊢ L · M ↑ B′)
¬arg ⊢L ¬⊢M ⟨ B′ , ⊢L′ · ⊢M′ ⟩ = ?`
        },
        answer: r`**证明**：\`¬arg ⊢L ¬⊢M ⟨ B′ , ⊢L′ · ⊢M′ ⟩ rewrite dom≡ (uniq-↑ ⊢L ⊢L′) = ¬⊢M ⊢M′\`。

**原因**：假设推导中 \`⊢L′\` 给 \`L\` 合成的是某个未知类型 \`A′ ⇒ B′\`，因此 \`⊢M′\` 的类型为 \`Γ ⊢ M ↓ A′\`，而非 \`¬⊢M\` 所需的 \`Γ ⊢ M ↓ A\`。必须先由 \`uniq-↑ ⊢L ⊢L′\` 得出 \`A ⇒ B ≡ A′ ⇒ B′\`，再由 \`dom≡\` 提取 \`A ≡ A′\` 并执行 \`rewrite\` 统一两者类型，随后 \`¬⊢M ⊢M′\` 方可通过类型检查。`,
        rubric: [
          r`指出 \`⊢M′ : Γ ⊢ M ↓ A′\` 与 \`¬⊢M : ¬ (Γ ⊢ M ↓ A)\` 的参数域 \`A′\` 与 \`A\` 尚未统一`,
          r`正确调用 \`uniq-↑ ⊢L ⊢L′\` 与 \`dom≡\``,
          r`使用 \`rewrite dom≡ (uniq-↑ ⊢L ⊢L′)\` 后给出 \`¬⊢M ⊢M′\``
        ],
        explanation: r`这是 \`uniq-↑\` 在检查器完备性证明中的核心作用（\`¬switch\` 同理调用 \`rewrite uniq-↑ ⊢M ⊢M′\`）。`,
        topicId: "3120-inference"
      },

      /* --- PART 2: PROPERTIES, DEBRUIJN, MORE, LAMBDA (9 questions) --- */
      {
        id: "3120-q08",
        type: "mcq",
        tags: ["Part 2", "Properties"],
        difficulty: "hard",
        question: r`在 PLFA \`Properties\` 的 **\`foo\` Quiz** 中，新增无类型规则的项 \`foo\` 以及两条归约规则 \`(ƛ x ⇒ x) —→ foo\` 与 \`foo —→ zero\`。关于 (Determinism, Progress, Preservation) 三项性质的真假判定，哪项正确？`,
        options: [
          r`(True, True, False)`,
          r`(False, True, False)`,
          r`(False, False, False)`,
          r`(True, False, False)`
        ],
        answer: 1,
        explanation: r`**结论**：(False, True, False)。

- **Determinism = False**：\`(ƛ "x" ⇒ "x") · zero\` 既可由 \`β-ƛ V-zero\` 归约至 \`zero\`，也可由 \`ξ-·₁ β-foo₁\` 归约至 \`foo · zero\`（因值 \`ƛ "x" ⇒ "x"\` 可归约，导致 \`V¬—→\` 失效）。
- **Progress = True**：未引入新良类型项，亦未删除原有归约规则。
- **Preservation = False**：\`∅ ⊢ ƛ "x" ⇒ "x" ⦂ ℕ ⇒ ℕ\` 步进至 \`foo\`，而 \`foo\` 不具备任何类型规则。`,
        trap: r`常见误判：误选 (True, True, False)。一旦允许某个 \`Value\` 继续归约（破坏 \`V¬—→\`），将该值置于应用左侧即会在 \`ξ-·₁\` 与 \`β-ƛ\` 之间引发非确定性。`,
        topicId: "3120-properties"
      },
      {
        id: "3120-q09",
        type: "mcq",
        tags: ["Part 2", "Properties"],
        difficulty: "medium",
        question: r`在 PLFA \`Properties\` 的 **\`δ\` 规则 Quiz**（将自然数 $i$ 解释为枚举中的第 $i$ 个可计算函数 $f_i : \mathbb{N}\to\mathbb{N}$，当 $f_i(m) \longrightarrow^* n$ 时定义 $i \cdot m \longrightarrow n$）中，哪项性质变为 FALSE？其根本原因是什么？`,
        options: [
          r`Determinism 变为 FALSE，因为不同自然数可能编码同一函数`,
          r`Preservation 变为 FALSE，因为 $f_i(m)$ 可能返回函数类型而非自然数`,
          r`Progress 变为 FALSE，因为枚举中包含永不停机的函数 $f_k$，使闭合良类型项 $k \cdot 0$ 陷入停滞`,
          r`三项性质均保持 TRUE`
        ],
        answer: 2,
        explanation: r`**结论**：Progress 变为 FALSE（Determinism 与 Preservation 保持 TRUE）。

**依据**：官方清单明确提示 *"The answer rests on non-termination."* 由于语言包含 \`μ\` 递归，枚举的 \`ℕ ⇒ ℕ\` 程序包含永不停机函数（如 $f_k = \lambda n.\,\mu x.\,x$）。于是 $k \cdot \mathsf{zero}$ 为闭合良类型项（类型 $\mathbb{N}$）且非值，但 $f_k(0)$ 永不归约到数值 $n$，\`δ\` 规则永不满足前提，故陷入停滞。`,
        topicId: "3120-properties"
      },
      {
        id: "3120-q10",
        type: "proof",
        tags: ["Part 2", "Properties"],
        difficulty: "medium",
        question: r`准确陈述 **Subject Expansion**（Preservation 的逆命题），并给出**两个**反例（官方清单要求：一个包含 \`case\`，一个不包含 \`case\`），说明后者为何满足 CBV 归约条件。`,
        answer: r`**Subject Expansion 陈述**：若 $M \longrightarrow N$ 且 $\emptyset \vdash N : A$，则 $\emptyset \vdash M : A$（此命题为 **FALSE**）。

- **含 \`case\` 反例**：$M = \mathsf{case}\;\mathsf{zero}\;[\mathsf{zero}\Rightarrow \mathsf{zero} \mid \mathsf{suc}\;x \Rightarrow \mathsf{zero}\cdot\mathsf{zero}] \longrightarrow \mathsf{zero}$。归约结果 $\mathsf{zero} : \mathbb{N}$ 良类型，但原项未选中的 \`suc\` 分支含非法应用 $\mathsf{zero}\cdot\mathsf{zero}$，原项不可类型化。
- **不含 \`case\` 反例**：$M = (\lambda x.\,\mathsf{zero}) \cdot (\lambda y.\, y \cdot y) \longrightarrow \mathsf{zero}$。实参 $\lambda y.\, y \cdot y$ 属于 \`V-ƛ\` 值，故 CBV 下 \`β-ƛ\` 合法触发并将其丢弃得到良类型项 $\mathsf{zero} : \mathbb{N}$；但原项因实参为自应用不可类型化。`,
        rubric: [
          r`正确陈述 Subject Expansion 方向（$M \longrightarrow N$ 且 $N$ 良类型 $\implies M$ 良类型）`,
          r`含 \`case\` 反例：在未执行分支中构造类型错误项`,
          r`不含 \`case\` 反例：以常函数丢弃一个**本身是 Value 但不可类型化**的实参（如 \`ƛ "y" ⇒ y · y\`），并指出满足 CBV 的 \`V-ƛ\` 条件`
        ],
        explanation: r`CBV 策略下 \`β-ƛ\` 要求实参必须为值（\`V-ƛ\`），不可将非值项 \`zero · zero\` 用作实参。`,
        topicId: "3120-properties"
      },
      {
        id: "3120-q11",
        type: "tf",
        tags: ["Part 2", "Properties"],
        difficulty: "medium",
        question: r`在 PLFA \`Properties\` 中，确定性定理 \`det : (M —→ M′) → (M —→ M″) → M′ ≡ M″\` 共有 18 行；可以删去其中 5 行对称分支，并在末尾添加 \`det p q = sym (det q p)\` 来简化证明。`,
        answer: false,
        explanation: r`**结论**：False。Agda 的终止性检查器（Termination Checker）会拒绝 \`det p q = sym (det q p)\`，因为递归调用仅交换了两参数顺序，没有任何参数在结构上严格减小。`,
        topicId: "3120-properties"
      },
      {
        id: "3120-q12",
        type: "mcq",
        tags: ["Part 2", "DeBruijn"],
        difficulty: "medium",
        question: r`在 \`DeBruijn\` 表示下，对于带名项 \`plus = μ "+" ⇒ ƛ "m" ⇒ ƛ "n" ⇒ case m [zero ⇒ n | suc "m′" ⇒ suc ("+" · m′ · n)]\`，\`suc\` 分支内变量 \`"+"\`、\`"m′"\`、\`"n"\` 对应的去布鲁因索引依次为？`,
        options: [
          r`\`# 3\`、\`# 0\`、\`# 1\``,
          r`\`# 2\`、\`# 0\`、\`# 1\``,
          r`\`# 3\`、\`# 1\`、\`# 0\``,
          r`\`# 0\`、\`# 3\`、\`# 2\``
        ],
        answer: 0,
        explanation: r`**推导步骤**：依次压入绑定器 \`μ(+)\` → \`ƛ(m)\` → \`ƛ(n)\` → \`case suc(m′)\`，\`suc\` 分支内上下文为 \`Γ , + , m , n , m′\`。从右向左自 0 编号得 \`m′ = # 0\`、\`n = # 1\`、旧 \`m = # 2\`、\`+ = # 3\`，故依次为 \`# 3, # 0, # 1\`。`,
        topicId: "3120-debruijn"
      },
      {
        id: "3120-q13",
        type: "short",
        tags: ["Part 2", "DeBruijn"],
        difficulty: "hard",
        question: r`在 \`DeBruijn\` 同时替换中，提升映射定义为 \`exts σ Z = # 0\`（变量构造子作用于 \`Z\`）及 \`exts σ (S x) = rename S_ (σ x)\`。为何在 \`S x\` 分支**必须**对 \`σ x\` 调用 \`rename S_\` 而不能直接返回 \`σ x\`？`,
        answer: r`基于类型与语义两方面原因：(1) **类型层面**：\`σ x\` 的类型为 \`Δ ⊢ A\`，而 \`exts σ\` 进入绑定器 \`B\` 后要求返回 \`Δ , B ⊢ A\`，\`rename S_\` 将上下文由 \`Δ\` 弱化至 \`Δ , B\`；(2) **语义层面**：\`rename S_\` 将 \`σ x\` 内全部自由变量的索引加 $1$，避免它们与新绑定器的 \`# 0\` 冲突而发生变量捕获（Variable Capture）。`,
        rubric: [
          r`说明目标上下文由 \`Δ\` 扩展为 \`Δ , B\`，\`σ x\` 类型不匹配`,
          r`指出 \`rename S_\` 将自由变量索引统一加 $1$ 以避免被新绑定器 \`# 0\` 捕获`
        ],
        explanation: r`对应 Lecture 16 的 \`M₅ [ M₆ ]\` 示例：\`(ƛ "x" ⇒ x · y)[y := x · zero]\` 替换后，自由变量 \`x\` 自动提升为 \`# 1\`，不被内层 \`ƛ\` 的 \`# 0\` 捕获。`,
        topicId: "3120-debruijn"
      },
      {
        id: "3120-q14",
        type: "tf",
        tags: ["Part 2", "More"],
        difficulty: "medium",
        question: r`在 PLFA \`More\` 中形式化空类型（Empty Type \`⊥\`）的操作语义时，因 \`⊥\` 无构造子与值，故其既无 β 归约规则，亦无 ξ 归约规则（共 0 条归约规则）。`,
        answer: false,
        explanation: r`**结论**：False。空类型 \`⊥\` 虽无值且无 β 归约规则，但**必须具备 1 条 ξ 归约规则**：\`ξ-case⊥ : L —→ L′ → case⊥ L —→ case⊥ L′\`。若缺少该规则，因语言含 \`μ\` 递归，闭合良类型项 \`case⊥ (μ x ⇒ x)\` 既非值亦无法归约，破坏 Progress。`,
        trap: r`常见误判：将“无值无 β”误认为“无任何归约规则”。仅无消除子版本的 Unit（\`⊤\`）为 0 条归约规则；Empty（\`⊥\`）含消除子 \`case⊥\`，必须配 \`ξ-case⊥\`。`,
        topicId: "3120-more"
      },
      {
        id: "3120-q15",
        type: "tf",
        tags: ["Part 2", "More"],
        difficulty: "basic",
        question: r`在 \`DeBruijn\` / \`More\` 的内蕴类型风格下，若误将 \`β-proj₁\` 写为 \`Value V → Value W → proj₁ ⟨ V , W ⟩ —→ W\`（返回第二分量），Agda 在类型检查 \`data _—→_\` 定义时会直接报错拒绝。`,
        answer: true,
        explanation: r`**结论**：True（Lecture 17 Q3(b) 原题）。内蕴 \`_—→_\` 强制左右两项同属 \`Γ ⊢ A\`，而 \`proj₁ ⟨ V , W ⟩ : Γ ⊢ A\` 与 \`W : Γ ⊢ B\` 类型不符，Agda 报错 \`B != A of type Type\`，静态排除违反 Preservation 的归约规则。`,
        topicId: "3120-more"
      },
      {
        id: "3120-q16",
        type: "mcq",
        tags: ["Part 2", "Lambda"],
        difficulty: "medium",
        question: r`在 PLFA \`Lambda\` 的 Typing 末尾 5-判断 Quiz 中，判断 $\emptyset, x:A, y:B \vdash \lambda z.\, x \cdot (y \cdot z) : C$ 的可推导条件是什么？`,
        options: [
          r`无解，因存在自应用循环类型`,
          r`仅当 $A = B = C = \mathbb{N}$ 时可推导`,
          r`当存在 $T_1, T_2, T_3$ 使 $A = T_2 \Rightarrow T_3,\; B = T_1 \Rightarrow T_2,\; C = T_1 \Rightarrow T_3$ 时可推导（函数复合）`,
          r`当 $A = T_1 \Rightarrow T_2,\; B = T_2 \Rightarrow T_3,\; C = T_1 \Rightarrow T_3$ 时可推导`
        ],
        answer: 2,
        explanation: r`**推导步骤**：设 $z : T_1$。先应用 $y \cdot z$，要求 $y : B = T_1 \Rightarrow T_2$ 且 $y \cdot z : T_2$；再应用 $x \cdot (y \cdot z)$，要求 $x : A = T_2 \Rightarrow T_3$ 且函数体具类型 $T_3$；加外层 $\lambda z$ 得 $C = T_1 \Rightarrow T_3$（注意选项 D 颠倒了 $A$ 与 $B$）。`,
        topicId: "3120-lambda"
      },

      /* --- PART 1 (6 questions) --- */
      {
        id: "3120-q17",
        type: "tf",
        tags: ["Part 1", "Induction"],
        difficulty: "basic",
        question: r`由于 \`_+_\` 对自然数的定义按第一参数模式匹配，\`0 + n ≡ n\` 与 \`1 + n ≡ suc n\` 均可直接用 \`refl\` 证明，而 \`n + 0 ≡ n\` 与 \`n + 1 ≡ suc n\` 不能仅靠 \`refl\` 证明。`,
        answer: true,
        explanation: r`**结论**：True。\`zero + n\` 与 \`suc zero + n\` 按定义分别规范化为 \`n\` 与 \`suc n\`，属定义相等，\`refl\` 直接通过；\`n + 0\` 与 \`n + 1\` 阻塞于自由变量 \`n\`，属命题相等，须结构归纳证明。`,
        topicId: "3120-nat-ind"
      },
      {
        id: "3120-q18",
        type: "short",
        tags: ["Part 1", "Relations"],
        difficulty: "medium",
        question: r`[官方书面题 \`≤-antisym-cases\`] 在 \`≤-antisym : ∀ {m n} → m ≤ n → n ≤ m → m ≡ n\` 中，仅写了 \`(z≤n, z≤n)\` 与 \`(s≤s m≤n, s≤s n≤m)\` 两分支，为何 Agda 允许省略 \`(z≤n, s≤s _)\` 与 \`(s≤s _, z≤n)\`？`,
        answer: r`当第一参数为 \`z≤n\` 时，其索引类型 \`zero ≤ n\` 强制 \`m = zero\`；代入第二参数 \`n ≤ m\` 后变为 \`n ≤ zero\`。而构造子 \`s≤s\` 的结果类型恒为 \`suc _ ≤ suc _\`，\`zero\` 与 \`suc _\` 为 \`ℕ\` 互不相交的构造子，无法统一，故 \`(z≤n, s≤s _)\` 在类型层面不可达。对称地，\`(s≤s _, z≤n)\` 强制 \`n = zero\` 与 \`suc _ ≤ suc _\` 冲突，亦不可达。`,
        rubric: [
          r`指出 \`z≤n\` 强制 \`m = zero\`（或 \`n = zero\`）`,
          r`指出另一参数类型变为 \`n ≤ zero\`，与 \`s≤s\` 结果 \`suc _ ≤ suc _\` 产生构造子冲突`
        ],
        explanation: r`Lecture 22 专题复习题：索引数据类型的构造子会反推约束隐式索引变量，覆盖性检查器自动剔除不可能组合。`,
        topicId: "3120-iso-rel"
      },
      {
        id: "3120-q19",
        type: "mcq",
        tags: ["Part 1", "Logic"],
        difficulty: "medium",
        question: r`在 Agda 直觉主义逻辑中，不使用任何 \`postulate\` 时，下列 4 个命题中哪一个**可以**直接证明？`,
        options: [
          r`\`∀ {A : Set} → A ⊎ ¬ A\``,
          r`\`∀ {A B : Set} → ¬ (A × B) → (¬ A) ⊎ (¬ B)\``,
          r`\`∀ {A : Set} → ¬ ¬ (A ⊎ ¬ A)\``,
          r`\`∀ {A : Set} {B : A → Set} → ¬ (∀ x → B x) → ∃[ x ] (¬ B x)\``
        ],
        answer: 2,
        explanation: r`**结论**：选 C。排中律（A）、第二条 De Morgan 律左到右（B）与 \`¬∀ → ∃¬\`（D）在直觉主义逻辑中均不可证；唯独排中律的双重否定 \`em-irrefutable : ¬ ¬ (A ⊎ ¬ A)\` 可直接构造为 \`λ k → k (inj₂ (λ a → k (inj₁ a)))\`（对应 Glivenko 定理）。`,
        topicId: "3120-conn-neg"
      },
      {
        id: "3120-q20",
        type: "proof",
        tags: ["Part 1", "Logic"],
        difficulty: "medium",
        question: r`判断下列两个逆命题是否成立；若不成立，请给出具体反例：

- (1) \`(A ⊎ C) × (B ⊎ D) → (A × B) ⊎ (C × D)\`（\`⊎×-implies-×⊎\` 的逆命题）
- (2) \`(∃[ x ] B x) × (∃[ x ] C x) → ∃[ x ] (B x × C x)\`（\`∃×-implies-×∃\` 的逆命题）`,
        answer: r`两者**均不成立（在经典逻辑中亦假）**。

- (1) 反例：取 $A = \top, B = \bot, C = \bot, D = \top$。前件 $(\top \uplus \bot) \times (\bot \uplus \top)$ 非空（有元素 $\langle \mathsf{inj}_1\;\mathsf{tt}, \mathsf{inj}_2\;\mathsf{tt} \rangle$），而后件 $(\top \times \bot) \uplus (\bot \times \top)$ 为空。
- (2) 反例：取 $A = \mathbb{N}$，$B(x) = \text{even } x$，$C(x) = \text{odd } x$。前件成立（$0$ 为偶数且 $1$ 为奇数，左右可分别提供不同见证），但后件要求存在同一个自然数 $x$ 同时为偶数与奇数，矛盾。`,
        rubric: [
          r`第 1 题给出使 \`A, D\` 非空而 \`B, C\` 为空（或对称）的具体类型赋值`,
          r`第 2 题指出左右见证 \`x₁, x₂\` 可互异，并给出 \`even\` / \`odd\` 等具体谓词反例`
        ],
        explanation: r`均为官方 \`final-practice-list\` 明确指定的书面分析题（Lecture 23 Q1 & Q3）。`,
        topicId: "3120-quantifiers"
      },
      {
        id: "3120-q21",
        type: "short",
        tags: ["Part 1", "Lists"],
        difficulty: "medium",
        question: r`[官方 \`¬Any⇔All¬\` 书面追问] 列表 De Morgan 律 \`(¬_ ∘ Any P) xs ⇔ All (¬_ ∘ P) xs\` 成立。若互换 \`All\` 与 \`Any\` 得 \`¬ (All P xs) ⇔ Any (¬_ ∘ P) xs\`，该命题是否成立？在什么附加条件下成立？`,
        answer: r`在直觉主义逻辑中**一般不成立**。

- 右到左 \`Any (¬_ ∘ P) xs → ¬ (All P xs)\` 恒成立（存在单一反例即可推翻全称 \`All\`）。
- 左到右 \`¬ (All P xs) → Any (¬_ ∘ P) xs\` **一般不成立**：仅知“并非所有元素满足 $P$”无法构造性地指明哪一个位置不满足 $P$（当列表长度为 2 时退化为不可证的 $\neg(A \land B) \to \neg A \lor \neg B$）。
- **充分附加条件**：若给定 \`Decidable P\`，则可对列表逐元素测试 \`P? x\` 定位反例，此时双方向均成立。`,
        rubric: [
          r`区分两个方向：\`Any (¬_ ∘ P) → ¬ All P\` 成立，逆方向一般不成立`,
          r`说明直觉主义下无法构造性定位具体反例元素`,
          r`指出在 \`Decidable P\` 前提下双方向均成立`
        ],
        explanation: r`综合考察 \`Negation\`、\`Decidable\` 与 \`Lists\` 三章联系的典型题目。`,
        topicId: "3120-dec-lists"
      },
      {
        id: "3120-q22",
        type: "proof",
        tags: ["Part 1", "Quantifiers"],
        difficulty: "medium",
        question: r`在 Lecture 22 Q3 中，证明 \`∃-even′ : ∀ {n : ℕ} → ∃[ m ] (2 * m ≡ n) → even n\`。解释为何将 \`m * 2\` 改为 \`2 * m\` 会增加证明步骤，并写出带 \`rewrite\` 的完整 Agda 证明。`,
        answer: r`**原因**：\`m * 2\` 在 \`suc m\` 处按定义规范化为 \`2 + m * 2 = suc (suc (m * 2))\`，两层 \`suc\` 均在最外层；而 \`2 * (suc m)\` 规范化为 \`suc m + (suc m + 0) = suc (m + suc (m + 0))\`，第二个 \`suc\` 位于加法右操作数内，需通过 \`rewrite +-suc m (m + 0)\` 外提。

\`∃-even′ ⟨ zero , refl ⟩ = even-zero\`

\`∃-even′ ⟨ suc m , refl ⟩ rewrite +-suc m (m + 0) = even-suc (odd-suc (∃-even′ ⟨ m , refl ⟩))\``,
        rubric: [
          r`指出 \`2 * suc m\` 展开后第二个 \`suc\` 位于加法右参数内`,
          r`先拆分 \`eq\` 为 \`refl\` 再对 \`m\` 归纳`,
          r`在 \`suc m\` 分支正确使用 \`rewrite +-suc m (m + 0)\`（或等价交换律引理）`
        ],
        explanation: r`对应 Lecture 22 三类阻塞目标的第二条准则：*a \`suc\` is in the wrong place → a lemma, with \`rewrite\`*。`,
        topicId: "3120-quantifiers"
      },

      /* --- AGDA LAB (4 questions) --- */
      {
        id: "3120-q23",
        type: "mcq",
        tags: ["Agda Lab", "Part 1"],
        difficulty: "basic",
        question: r`在机房 Emacs / Exam App 中编写 \`foo = λ x → {! !}\` 时，在洞内按 \`C-c C-c\` 试图拆分 \`x\` 会出现什么结果？标准处理方式是什么？`,
        options: [
          r`Agda 自动将其展开为多分支 \`λ{ ... }\``,
          r`\`C-c C-c\` 不能拆分普通 \`λ\` 绑定的变量；应将 \`x\` 移至等号左侧（\`foo x = ?\`）或手动改写为模式匹配 \`λ{ ... }\``,
          r`需先按 \`C-c C-r\` 方可对 \`λ\` 参数执行 \`C-c C-c\``,
          r`Agda 自动插入 \`with x\``
        ],
        answer: 1,
        explanation: r`**依据**：Lecture 23 明确说明 *"C-c C-c can split a variable on the left. It cannot split the variable of a plain λ."* 需要在 \`record\` 字段或匿名函数内拆分变量时，可改写为具名辅助函数在等号左侧拆分，或手写模式匹配 \`λ{ P₁ → ... ; P₂ → ... }\`。`,
        topicId: "3120-conn-neg"
      },
      {
        id: "3120-q24",
        type: "mcq",
        tags: ["Agda Lab", "Inference"],
        difficulty: "basic",
        question: r`完成 \`⊢double\` 推导后，下列哪项验证操作会展开约 5 万字符的字符串不等证明并导致编辑器阻塞，因此应当避免？`,
        options: [
          r`\`C-c C-n\` 求值 \`type-of double\``,
          r`\`C-c C-n\` 求值 \`go 100 (double · two)\``,
          r`\`C-c C-n\` 直接求值 \`synthesize ∅ double\``,
          r`写入 \`_ : synthesize ∅ double ≡ yes ⟨ ℕ ⇒ ℕ , ⊢double ⟩; _ = refl\`（代码里 \`ℕ\` 带反引号）后按 \`C-c C-l\``
        ],
        answer: 2,
        explanation: r`**依据**：Lecture 19 与 Lecture 20 均指出，\`synthesize\` 产出的推导在每个 \`S\` 节点均包含完整的字符串不等证据，对 \`synthesize ∅ double\` 或 \`synthesize ∅ 2+2\` 直接执行 \`C-c C-n\` 会展开近 5 万字符。应改用 \`type-of\`、\`go\` 或 \`refl\` 等式断言检验。`,
        topicId: "3120-inference"
      },
      {
        id: "3120-q25",
        type: "tf",
        tags: ["Agda Lab", "Part 2"],
        difficulty: "basic",
        question: r`在 Agda 中输入 STLC 类型判断 \`Γ ⊢ M ⦂ A\` 时，可用普通 ASCII 冒号 \`:\` 代替 Unicode 冒号 \`⦂\`（\`\:\`），两者语法等价。`,
        answer: false,
        explanation: r`**结论**：False。ASCII 冒号 \`:\` 是 Agda 元语言保留符号（用于类型签名 \`x : T\`），不可用作自定义中缀运算符的一部分；对象语言的类型冒号必须为 **Z Notation Type Colon \`⦂\` (U+2982)**，输入法为 \`\:\`。`,
        trap: r`常见编译错误：将 \`⦂\` 误输入为 ASCII \`:\`，会导致整行语法解析失败。`,
        topicId: "3120-lambda"
      },
      {
        id: "3120-q26",
        type: "mcq",
        tags: ["Agda Lab", "Part 1"],
        difficulty: "basic",
        question: r`在 Agda 交互模式下，洞内已写入候选表达式 \`{! cong suc (ih n) !}\`。若想在不关闭洞的前提下**同时查看目标类型（Goal）与洞内表达式的推断类型（Have）**以定位类型不匹配，应按哪组快捷键？`,
        options: [
          r`\`C-c C-,\`（Goal type and context）`,
          r`\`C-c C-.\`（Goal type, context, and inferred type of hole contents）`,
          r`\`C-c C-r\`（Refine）`,
          r`\`C-c C-a\`（Auto）`
        ],
        answer: 1,
        explanation: r`**依据**：\`C-c C-,\` 仅显示 Goal 与 Context；**\`C-c C-.\`** 额外显示洞内表达式的实际推断类型 \`Have: ...\`，便于逐项比对 \`Goal\` 与 \`Have\` 的差异。`,
        topicId: "3120-nat-ind"
      }
    ],

    /* ======================================================================
       5. FLASHCARDS (24 CRISP RECALL CARDS)
       ====================================================================== */
    flashcards: [
      {
        id: "3120-fc01",
        tags: ["Agda Lab"],
        front: r`Agda 交互模式六组核心洞命令：\`C-c C-l\`、\`C-c C-c\`、\`C-c C-,\`、\`C-c C-.\`、\`C-c C-r\`、\`C-c C-a\``,
        hint: "加载、拆分、查看 Goal、对比 Goal/Have、细化、搜索",
        back: r`- \`C-c C-l\`：Load & typecheck（加载并编译）
- \`C-c C-c\`：Case split（拆分左端变量；不可拆普通 \`λ\`）
- \`C-c C-,\`：查看 Goal 与 Context（加 \`C-u\` 查看未规范化目标）
- \`C-c C-.\`：同时对比 Goal 与洞内表达式的 Have 类型
- \`C-c C-r\`：Refine（自动填入唯一构造子或洞内函数并生成子洞）
- \`C-c C-a\`：Auto（自动搜索简单证明）；另有 \`C-c C-space\` 填洞、\`C-c C-n\` 求值、\`C-c C-d\` 查类型`
      },
      {
        id: "3120-fc02",
        tags: ["Agda Lab", "Part 2"],
        front: r`Part 2 高频 Unicode 输入法：\`ƛ\`、\`⇒\`、\`·\`、\`μ\`、\`⊢\`、\`⦂\`、\`∋\`、\`∅\`、\`Γ\`、\`—→\`、\`—↠\``,
        hint: "区分 ⦂ 与 ASCII 冒号，注意 —→ 的组合输入",
        back: r`\`\Gl-\`→\`ƛ\` · \`\=>\`→\`⇒\` · \`\cdot\`→\`·\` · \`\Gm\`→\`μ\` · \`\|-\`→\`⊢\` · \`\:\`→\`⦂\`（非 ASCII 冒号）· \`\ni\`→\`∋\` · \`\0\`→\`∅\` · \`\GG\`→\`Γ\` · \`\em\to\`→\`—→\` · \`\em\rr-\`→\`—↠\` · \`\Gx\`→\`ξ\` · \`\Gb\`→\`β\` · \`\'\`→\`′\``
      },
      {
        id: "3120-fc03",
        tags: ["Agda Lab", "Inference"],
        front: r`\`Inference\` 与 Part 1 逻辑高频 Unicode：\`↑\`、\`↓\`、\`⁺\`、\`⁻\`、\`∥\`、\`≡\`、\`⟨ ⟩\`、\`×\`、\`⊎\`、\`⊤\`、\`⊥\`、\`¬\`、\`∎\``,
        hint: "双向箭头、擦除符号、等式推理",
        back: r`\`\u\`→\`↑\` · \`\d\`→\`↓\` · \`\^+\`→\`⁺\` · \`\^-\`→\`⁻\` · \`\||\`→\`∥\` · \`\==\`→\`≡\` · \`\<\` \`\>\`→\`⟨ ⟩\` · \`\x\`→\`×\` · \`\u+\`→\`⊎\` · \`\top\`→\`⊤\` · \`\bot\`→\`⊥\` · \`\neg\`→\`¬\` · \`\qed\`→\`∎\` · \`\?=\`→\`≟\` · \`\::\`→\`∷\` · \`\in\`→\`∈\` · \`\inn\`→\`∉\` · \`\.-\`→\`∸\``
      },
      {
        id: "3120-fc04",
        tags: ["Agda Lab"],
        front: r`\`agda-stdlib\` v2.3 最常用的 6 组模块导入路径是什么？`,
        hint: "Equality, Nat, Product, Sum, Empty/Unit, Nullary/Decidable",
        back: r`- \`Relation.Binary.PropositionalEquality\` (\`_≡_\`, \`_≢_\`, \`refl\`, \`sym\`, \`trans\`, \`cong\`, \`≡-Reasoning\`)
- \`Data.Nat\` 与 \`Data.Nat.Properties\` (\`ℕ\`, \`_≤_\`, \`+-comm\`, \`+-suc\`, \`+-identityʳ\`)
- \`Data.Product\` (\`_×_\`, \`Σ\`, \`∃-syntax\`, \`proj₁\`, \`proj₂\`) renaming (\`_,_\` to \`⟨_,_⟩\`)
- \`Data.Sum\` (\`_⊎_\`, \`inj₁\`, \`inj₂\`)；\`Data.Unit\` (\`⊤\`, \`tt\`)；\`Data.Empty\` (\`⊥\`, \`⊥-elim\`)
- \`Relation.Nullary\` / \`Relation.Nullary.Negation\` (\`¬_\`, \`contradiction\`)
- \`Relation.Nullary.Decidable\` (\`Dec\`, \`yes\`, \`no\`, \`True\`, \`toWitness\`, \`False\`, \`toWitnessFalse\`)`
      },
      {
        id: "3120-fc05",
        tags: ["Part 1"],
        front: r`Lecture 22 总结的**三类阻塞目标（Stuck Goals）**及对应处理方法？`,
        hint: "等待构造子 / suc 位置错位 / 更小同型目标",
        back: r`- **函数等待构造子**（如 \`n + 0\` 或 \`m ∸ n\`）：使用 \`C-c C-c\` 拆分该函数正在匹配的参数。
- **\`suc\` 位于非最外层位置**（如 \`n + suc m\` 或 \`2 * suc m\`）：引入算术引理并配合 \`rewrite\`。
- **出现参数结构更小的同型目标**：执行递归调用；若需按递归返回值分类讨论则使用 \`with\`。`
      },
      {
        id: "3120-fc06",
        tags: ["Part 1"],
        front: r`何时 \`refl\` 可直接证明 \`a ≡ b\`？定义相等与命题相等的区别？`,
        hint: "Normal form",
        back: r`\`refl\` 仅在 \`a\` 与 \`b\` 经 Agda 按定义规范化后得到同一范式时成立（**定义相等 / Definitional Equality**，如 \`0 + n ≡ n\`）。若表达式阻塞于自由变量（如 \`n + 0 ≡ n\`），则仅成立**命题相等 / Propositional Equality**，需通过归纳与 \`cong\` / \`rewrite\` 证明。`
      },
      {
        id: "3120-fc07",
        tags: ["Part 1"],
        front: r`\`_+_\`、\`_*_\`、\`_∸_\` 分别优先模式匹配哪个参数？`,
        hint: "注意截断减法 _∸_ 的参数顺序",
        back: r`- \`_+_\` 与 \`_*_\`：优先匹配**第 1 个参数**。
- \`_∸_\`：先匹配**第 2 个参数**（\`m ∸ zero = m\`），当第 2 个参数为 \`suc n\` 时再匹配**第 1 个参数**。因此证明 \`∸-+-assoc\` 时须先拆 \`n\` 再拆 \`m\`。`
      },
      {
        id: "3120-fc08",
        tags: ["Part 1"],
        front: r`类型关系三级层次：\`A ≃ B\`（同构）、\`A ≲ B\`（嵌入）、\`A ⇔ B\`（等价）各自字段与序性质？`,
        hint: "4 字段 / 3 字段 / 2 字段",
        back: r`- \`A ≃ B\`：\`to\`, \`from\`, \`from∘to\`, \`to∘from\` — **等价关系**（一一对应）。
- \`A ≲ B\`：\`to\`, \`from\`, \`from∘to\`（不含 \`to∘from\`）— **预序**（多对一包含，不对称，如 \`Bool ≲ ℕ\`、\`ℕ ≲ Bin\`）。
- \`A ⇔ B\`：\`to\`, \`from\` — **等价关系**（逻辑双向蕴含）。`
      },
      {
        id: "3120-fc09",
        tags: ["Part 1"],
        front: r`为何 PLFA 采用 \`record\` 而非 \`data\` 定义 \`_×_\` 与 \`⊤\`？`,
        hint: "η-equality",
        back: r`Agda 对 \`record\` 自动提供**定义 $\eta$-相等（Definitional $\eta$-equality）**：\`η-× w : ⟨ proj₁ w , proj₂ w ⟩ ≡ w\` 与 \`η-⊤ w : tt ≡ w\` 均无需模式拆分，直接由 \`refl\` 证明；若用 \`data\` 定义则须拆分构造子。`
      },
      {
        id: "3120-fc10",
        tags: ["Part 1"],
        front: r`在直觉主义逻辑中，两条 De Morgan 律的可证性有何差异？`,
        hint: "¬(A ⊎ B) vs ¬(A × B)",
        back: r`- **\`¬ (A ⊎ B) ≃ (¬ A) × (¬ B)\`** 成立同构（\`to∘from\` 需函数外延性）。
- **\`¬ (A × B) ≃ (¬ A) ⊎ (¬ B)\`** 不成立。直觉主义下仅成立**单向蕴含** \`(¬ A) ⊎ (¬ B) → ¬ (A × B)\`（由 $A \land B$ 导致矛盾无法构造性地判定哪一侧不成立）。`
      },
      {
        id: "3120-fc11",
        tags: ["Part 1"],
        front: r`量词的 3 条单向蕴含律（逆命题均不成立）分别是哪三条？`,
        hint: "∃¬ / ⊎∀ / ∃×",
        back: r`- (1) \`∃[ x ] (¬ B x) → ¬ (∀ x → B x)\`（逆命题在直觉主义下不成立：无法构造反例见证）。
- (2) \`(∀ x → B x) ⊎ (∀ x → C x) → ∀ x → B x ⊎ C x\`（经典逻辑中亦假：反例 \`even\` / \`odd\`）。
- (3) \`∃[ x ] (B x × C x) → (∃[ x ] B x) × (∃[ x ] C x)\`（经典逻辑中亦假：两侧见证可互异）。`
      },
      {
        id: "3120-fc12",
        tags: ["Part 1"],
        front: r`\`Dec A\` 的定义是什么？它相对于 \`Bool\` 与 \`Set\` 的作用是什么？`,
        hint: "yes / no 与擦除 ⌊_⌋",
        back: r`\`data Dec (A : Set) : Set where yes : A → Dec A; no : ¬ A → Dec A\`。

结合了 \`Bool\` 的可计算性与 \`Set\` 的证据携带能力：\`yes\` 返回正面证据，\`no\` 返回反驳函数 \`A → ⊥\`，经擦除 \`⌊_⌋\` 可映射回 \`Bool\`。`
      },
      {
        id: "3120-fc13",
        tags: ["Part 1"],
        front: r`\`All P xs\` 与 \`Any P xs\` 的构造子与 De Morgan 关系是什么？`,
        hint: "[] / _∷_ vs here / there",
        back: r`- \`All P\`：构造子 \`[]\` 与 \`_∷_\`（对列表中全部元素成立，对应 \`×\`）。
- \`Any P\`：构造子 \`here\` 与 \`there\`（至少一个元素成立，对应 \`⊎\`）；\`x ∈ xs = Any (x ≡_) xs\`。
- \`¬ (Any P xs) ⇔ All (¬_ ∘ P) xs\` 恒成立；互换后的 \`¬ (All P xs) → Any (¬_ ∘ P) xs\` 仅在附加 \`Decidable P\` 时成立。`
      },
      {
        id: "3120-fc14",
        tags: ["Part 2"],
        front: r`STLC (PLFA \`Lambda\`) 的 3 种 \`Value\` 与 8 条归约规则分别是什么？`,
        hint: "3 种值、4 条 ξ、4 条 β",
        back: r`- **3 种值**：\`V-ƛ\`（任意抽象）、\`V-zero\`、\`V-suc V\`（\`μ\` 与自由变量均非值）。
- **4 条 ξ 规则**：\`ξ-·₁\`、\`ξ-·₂\`（需左端 \`Value V\`）、\`ξ-suc\`、\`ξ-case\`。
- **4 条 β 规则**：\`β-ƛ\`（需右端 \`Value V\`）、\`β-zero\`、\`β-suc\`（需 \`Value V\`）、\`β-μ\`（\`μ x ⇒ M —→ M [ x := μ x ⇒ M ]\`）。`
      },
      {
        id: "3120-fc15",
        tags: ["Part 2"],
        front: r`陈述 STLC 的 **Progress（进展）**与 **Preservation（保持）**两大定理及 **\`Normal\` / \`Stuck\`** 定义。`,
        hint: "官方 progress-preservation 书面题",
        back: r`- **Progress**：若 $\emptyset \vdash M : A$，则要么 \`Value M\`，要么 $\exists N.\; M \longrightarrow N$。
- **Preservation**：若 $\emptyset \vdash M : A$ 且 $M \longrightarrow N$，则 $\emptyset \vdash N : A$。
- \`Normal M = ∀ {N} → ¬ (M —→ N)\`；\`Stuck M = Normal M × ¬ Value M\`。
- 推论 \`wttdgs\`：$\emptyset \vdash M : A \land M \twoheadrightarrow N \implies \neg (\mathsf{Stuck}\;N)$。`
      },
      {
        id: "3120-fc16",
        tags: ["Part 2"],
        front: r`PLFA \`Properties\` 4 组规则变更 Quiz 的 (Determinism, Progress, Preservation) 判定结果？`,
        hint: "zap / foo / 删 ξ-·₁ / δ 规则",
        back: r`- (1) **\`zap\`**：**(F, T, T)**（破坏确定性与 \`V¬—→\`）
- (2) **\`foo\`**：**(F, T, F)**（破坏确定性 \`V¬—→\` 与保持）
- (3) **删 \`ξ-·₁\`**：**(T, F, T)**（\`plus · two · two\` 停滞，破坏进展）
- (4) **\`δ\` 规则**：**(T, F, T)**（非停机函数索引 $k \cdot 0$ 停滞，破坏进展）`
      },
      {
        id: "3120-fc17",
        tags: ["Part 2"],
        front: r`外蕴 STLC 证明 \`Preservation\` 时，\`rename\` 导出的 3 条上下文引理是什么？`,
        hint: "weaken / drop / swap",
        back: r`- **\`weaken\`**：\`∅ ⊢ M ⦂ A → Γ ⊢ M ⦂ A\`（闭合项弱化至任意上下文，用于 \`subst\` 变量命中分支）。
- **\`drop\`**：\`Γ , x ⦂ A , x ⦂ B ⊢ M ⦂ C → Γ , x ⦂ B ⊢ M ⦂ C\`（同名遮蔽丢弃外层 \`x\`）。
- **\`swap\`**：\`x ≢ y → Γ , y ⦂ B , x ⦂ A ⊢ M ⦂ C → Γ , x ⦂ A , y ⦂ B ⊢ M ⦂ C\`（异名交换，使待替换变量位于绑定器内侧）。`
      },
      {
        id: "3120-fc18",
        tags: ["Part 2"],
        front: r`\`DeBruijn\` 内蕴类型相比 \`Lambda\` 外蕴类型的 4 项结构变化？`,
        hint: "项即推导、无变量名、同时替换、Preservation",
        back: r`- (1) \`Γ ⊢ A\` 将语法与类型推导合二为一（非法类型项无法构造）。
- (2) 上下文仅存类型列表，查表 \`S_\` 不再需要 \`x ≢ y\`，α-等价项严格同一。
- (3) 同时替换 \`subst\` 支持任意开放项，通过 \`exts σ (S x) = rename S_ (σ x)\` 避免变量捕获。
- (4) \`_—→_\` 两侧同属 \`Γ ⊢ A\`，**Preservation 内建于定义中**，\`eval\` 不再调用 \`preserve\`。`
      },
      {
        id: "3120-fc19",
        tags: ["Part 2"],
        front: r`PLFA \`More\` 考纲核心：Sums (\`A ⊎ B\`) 的 \`case⊎\` 绑定几个变量？\`rename\` 与 \`subst\` 如何定义？`,
        hint: "两分支各自绑定 1 个变量",
        back: r`\`case⊎ : Γ ⊢ A ⊎ B → Γ , A ⊢ C → Γ , B ⊢ C → Γ ⊢ C\`：左分支 \`M\` 绑定 1 个 \`A\`，右分支 \`N\` 绑定 1 个 \`B\`。

因此 \`rename ρ (case⊎ L M N) = case⊎ (rename ρ L) (rename (ext ρ) M) (rename (ext ρ) N)\`，\`subst\` 两分支均用 \`exts σ\`，\`β-inj₁\` 与 \`β-inj₂\` 均使用单替换 \`M [ V ]\` / \`N [ W ]\`。`
      },
      {
        id: "3120-fc20",
        tags: ["Part 2"],
        front: r`PLFA \`More\` 空类型 \`⊥\` 的项构造子、值、归约规则与 \`progress\` 分支？`,
        hint: "0 个值，1 条 ξ，0 条 β",
        back: r`- 项构造子：\`case⊥ : Γ ⊢ ⊥ → Γ ⊢ A\`。
- 值：**无**；β 规则：**无**。
- 归约：**1 条** \`ξ-case⊥ : L —→ L′ → case⊥ L —→ case⊥ L′\`。
- \`progress (case⊥ L) with progress L\`：\`step L—→L′ → step (ξ-case⊥ L—→L′)\`；\`done ()\`（空类型无值）。`
      },
      {
        id: "3120-fc21",
        tags: ["Inference", "Part 2"],
        front: r`双向类型推导中，哪些项属于 \`Term⁺\`（合成 ↑），哪些项属于 \`Term⁻\`（继承 ↓）？`,
        hint: "主消除子与变量合成；构造子、绑定器与侧分支继承",
        back: r`- **\`Term⁺\`（合成 ↑）**：变量 \`x\`、应用 \`L · M\`、显式标注 \`M ↓ A\`（扩展 Products 时增加 \`proj₁ L\`、\`proj₂ L\`）。
- **\`Term⁻\`（继承 ↓）**：\`ƛ x ⇒ N\`、\`zero\`、\`suc M\`、\`case L [zero⇒ M | suc x ⇒ N]\`（其中 scrutinee \`L\` 属 \`Term⁺\`）、\`μ x ⇒ N\`、向上切换 \`M ↑\`（扩展 Products 时增加 \`⟨ M , N ⟩\`）。`
      },
      {
        id: "3120-fc22",
        tags: ["Inference", "Part 2"],
        front: r`写出 \`uniq-↑\` 的 3 个分支证明，并说明为何 \`uniq-↓\` 不成立。`,
        hint: "⊢var, _·_, ⊢↓",
        back: r`- \`uniq-↑ (⊢var ∋x) (⊢var ∋x′) = uniq-∋ ∋x ∋x′\`（代码里 \`⊢var\` 写作 \`⊢\` 加反引号）
- \`uniq-↑ (⊢L · ⊢M) (⊢L′ · ⊢M′) = rng≡ (uniq-↑ ⊢L ⊢L′)\`
- \`uniq-↑ (⊢↓ ⊢M) (⊢↓ ⊢M′) = refl\`
- \`uniq-↓\` 不成立：\`ƛ "x" ⇒ "x" ↑\` 同时继承 \`ℕ ⇒ ℕ\` 与 \`(ℕ ⇒ ℕ) ⇒ (ℕ ⇒ ℕ)\`。`
      },
      {
        id: "3120-fc23",
        tags: ["Inference", "Part 2"],
        front: r`扩展 \`bidirectional-products\` 时新增哪 3 条规则？\`uniq-↑\` 与 \`synthesize\`/\`inherit\` 需补充哪些分支？`,
        hint: "⟨M,N⟩ 继承；proj₁/proj₂ 合成",
        back: r`- \`⊢⟨,⟩\`（↓）：\`M ↓ A\` 且 \`N ↓ B\` $\implies$ \`⟨ M , N ⟩ ↓ A × B\`。
- \`⊢proj₁\` / \`⊢proj₂\`（↑）：\`L ↑ A × B\` $\implies$ \`proj₁ L ↑ A\` / \`proj₂ L ↑ B\`。
- \`uniq-↑\`：\`fst≡ (uniq-↑ ⊢L ⊢L′)\` 与 \`snd≡ (uniq-↑ ⊢L ⊢L′)\`。
- 须同时补全原有规则（\`L · M\`、\`ƛ\`、\`zero\`、\`suc\`、\`case\`、\`_≟Tp_\`）中遇到 \`A × B\` 的 \`no\` 分支。`
      },
      {
        id: "3120-fc24",
        tags: ["Inference", "Agda Lab"],
        front: r`为何 Agda 允许构造子重载（如 \`_·_\`），通常要求顶层函数写类型签名，却允许 \`answer = 6 * 7\` 省略签名？`,
        hint: "Agda 自身采用双向类型推导",
        back: r`- (1) **构造子继承类型**：预期类型消解不同数据类型间的同名构造子重载。
- (2) **变量合成类型**：每个已定义标识符必须具有唯一类型。
- (3) **函数定义继承类型**：顶层函数需提供签名；若右端为可合成类型的表达式（如应用 \`6 * 7\`），Agda 可直接合成类型而省略签名。`
      }
    ],

    /* ======================================================================
       6. CHEAT SHEET (DENSE, PRINT-FRIENDLY A4 REFERENCE)
       ====================================================================== */
    cheatSheet: {
      title: "CSC3120 期末核心速查表（Agda 2.8.0 与 PLFA Part 1 / Part 2）",
      subtitle: "考场禁止携带纸质笔记（仅提供草稿纸及白名单三站）；本速查表供考前集中默写与 A4 打印复习使用",
      printTip: "可切换 A4 双栏打印模式，重点核对 Unicode 输入法、Properties 4 组 Quiz 判定表与 Inference 规则总表。",
      sections: [
        {
          title: "1. Agda 交互命令与 Unicode 输入表",
          badge: "机房必备",
          table: {
            headers: ["命令 / 输入", "功能 / 输出字符", "使用注意"],
            rows: [
              ["`C-c C-l` / `C-c C-n`", "加载编译 / 规范化求值", "勿对 `synthesize ∅ 2+2` 执行 `C-c C-n`"],
              ["`C-c C-,` / `C-c C-.`", "看 Goal+Ctx / 对比 Goal 与 Have", "加 `C-u` 查看未展开原始目标"],
              ["`C-c C-c` / `C-c C-r`", "拆分左端变量 / 自动细化", "`C-c C-c` 不拆普通 `λ` 与 `Dec`"],
              ["`C-c C-space` / `C-c C-a`", "填入洞 / Auto 搜索", "交卷前 0 个 `?`、0 个 `postulate`"],
              ["`\\Gl-` `\\=>` `\\cdot` `\\Gm`", "`ƛ`  `⇒`  `·`  `μ`", "对象 λ 为 `ƛ`，元语言为 `λ` (`\\lambda`)"],
              ["`\\|-` `\\:` `\\ni` `\\0` `\\GG`", "`⊢`  `⦂`  `∋`  `∅`  `Γ`", "类型冒号必用 `\\:` (`⦂`)，勿用 `:`"],
              ["`\\em\\to` `\\em\\rr-` `\\Gx` `\\Gb`", "`—→`  `—↠`  `ξ`  `β`", "归约箭头由 em-dash 与箭头组合"],
              ["`\\u` `\\d` `\\^+` `\\^-` `\\||`", "`↑`  `↓`  `⁺`  `⁻`  `∥`", "`Inference` 专用符号"],
              ["`\\==` `\\<` `\\>` `\\qed` `\\?=`", "`≡`  `⟨`  `⟩`  `∎`  `≟`", "`\\x`→`×`, `\\u+`→`⊎`, `\\top`→`⊤`, `\\bot`→`⊥`, `\\neg`→`¬`"]
            ]
          }
        },
        {
          title: "2. 目标与上下文操作对照（Lecture 23）",
          badge: "Part 1 核心",
          table: {
            headers: ["类型", "在目标 (Goal) 中构造", "在上下文 (Context) 中使用"],
            rows: [
              ["`A × B`", "`⟨ M , N ⟩`", "拆分为 `⟨ a , b ⟩`（或 `proj₁` / `proj₂`）"],
              ["`A ⊎ B`", "`inj₁ M` 或 `inj₂ N`", "拆分出两个分支"],
              ["`⊤` / `⊥`", "`tt` / 无构造子", "无额外信息 / 拆为荒谬模式 `()`"],
              ["`A → B` / `¬ A`", "等号左加参数或 `λ`", "直接函数应用（`¬ A` 即 `A → ⊥`）"],
              ["`∀ (x : A) → B x`", "接收参数 `x`", "传入任意 `M : A`"],
              ["`∃[ x ] B x`", "`⟨ M , N ⟩` (`N : B M`)", "拆分为 `⟨ x , bx ⟩`"],
              ["`m ≡ n` / `Dec A`", "`refl` / `yes M` 或 `no N`", "拆为 `refl` 替换变量 / 拆两分支"]
            ]
          },
          bullets: [
            r`**三类阻塞目标**：等待构造子 → 拆分该参数；\`suc\` 错位 → 引理加 \`rewrite\`；更小同型目标 → 递归（需看返回值则加 \`with\`）。`
          ]
        },
        {
          title: "3. agda-stdlib v2.3 常用导入模板",
          badge: "标准库",
          code: {
            lang: "agda",
            title: "标准库高频 import",
            content: r`import Relation.Binary.PropositionalEquality as Eq
open Eq using (_≡_; _≢_; refl; sym; trans; cong; cong₂; subst)
open Eq.≡-Reasoning
open import Data.Nat using (ℕ; zero; suc; _+_; _*_; _∸_; _≤_; z≤n; s≤s; _<_; _≤?_)
open import Data.Nat.Properties using (+-assoc; +-identityʳ; +-suc; +-comm)
open import Data.Product using (_×_; Σ; ∃-syntax; proj₁; proj₂) renaming (_,_ to ⟨_,_⟩)
open import Data.Sum using (_⊎_; inj₁; inj₂)
open import Data.Unit using (⊤; tt)
open import Data.Empty using (⊥; ⊥-elim)
open import Relation.Nullary using (¬_)
open import Relation.Nullary.Negation using (contradiction)
open import Relation.Nullary.Decidable using (Dec; yes; no; True; toWitness; False; toWitnessFalse)`
          }
        },
        {
          title: "4. Part 1 逻辑反例与考纲排除速记",
          badge: "书面要点",
          items: [
            { label: "排除范围", value: r`\`Equality\` = **None**；\`More\` 仅 **Sums 与 Empty**；不含 \`Bisimulation\`。` },
            { label: "排中律", value: r`\`A ⊎ ¬ A\` 不可证（对任意 $A$ 既无 $A$ 证据亦无法拆分 $A$ 推翻）；\`¬ ¬ (A ⊎ ¬ A)\` 可证。` },
            { label: "De Morgan", value: r`$\neg(A \uplus B) \simeq \neg A \times \neg B$ 成立；$\neg(A \times B) \simeq \neg A \uplus \neg B$ **不成立**（仅 $\leftarrow$ 成立）。` },
            { label: "3 组不可逆量词", value: r`\`∃¬→¬∀\`（直觉主义无反例见证）；\`⊎∀→∀⊎\`（\`even/odd\`）；\`∃×→×∃\`（左右见证可互异）。` },
            { label: "列表 De Morgan", value: r`\`¬ Any P xs ⇔ All (¬_ ∘ P) xs\` 恒成立；互换后 \`¬ All P → Any (¬_ ∘ P)\` 需 \`Decidable P\`。` },
            { label: "`≤-antisym-cases`", value: r`\`z≤n\` 强制 $m=0$ 使 $n \le 0$ 无法匹配 \`s≤s\`，两混合分支在类型层面不可达。` }
          ]
        },
        {
          title: "5. STLC (Lambda) 核心规则",
          badge: "Part 2",
          items: [
            { label: "优先级", value: r`\`ƛ\` / \`μ\` (5) < \`_·_\` (7, 左结合) < \`suc\` (8) < 变量反引号前缀 (9)；类型箭头 \`⇒\` (7, **右结合**)` },
            { label: "Values (3)", value: r`\`V-ƛ\` (任意抽象), \`V-zero\`, \`V-suc V\`（\`μ\` 与自由变量非值）` },
            { label: "ξ 规则 (4)", value: r`\`ξ-·₁\` ($L \to L'$), \`ξ-·₂\` ($\mathsf{Val}\;V, M \to M'$), \`ξ-suc\`, \`ξ-case\`` },
            { label: "β 规则 (4)", value: r`\`β-ƛ\` ($\mathsf{Val}\;V$), \`β-zero\`, \`β-suc\` ($\mathsf{Val}\;V$), \`β-μ\` ($\mu x.\,M \to M[x:=\mu x.\,M]$)` },
            { label: "5-判断 Quiz", value: r`(1) $\mathbb{N}$ · (2) 无解 \`nope₃\` · (3) $\mathbb{N}\Rightarrow\mathbb{N}$ · (4) 无解 $A\Rightarrow B\equiv A$ · (5) $A=T_2\Rightarrow T_3, B=T_1\Rightarrow T_2, C=T_1\Rightarrow T_3$` }
          ]
        },
        {
          title: "6. Properties：定理、反例与 4 组 Quiz 判定",
          badge: "必考",
          table: {
            headers: ["Quiz / 主题", "Det", "Prog", "Pres", "反例摘要"],
            rows: [
              ["`zap` (`M—→zap`, `⊢zap`)", "**F**", "T", "T", "`(ƛ x ⇒ x) · zero` → `zero` 或 `zap`（`V¬—→` 失效）"],
              ["`foo` (`ƛx⇒x—→foo—→0`, 无类型)", "**F**", "T", "**F**", "`(ƛ x ⇒ x) · zero` → `zero` 或 `foo · zero`；`foo` 无类型"],
              ["删除 `ξ-·₁`", "T", "**F**", "T", "`plus · two · two` 左端非值陷入停滞"],
              ["`δ` 规则（自然数作函数）", "T", "**F**", "T", "非停机函数索引 $k \\cdot \\mathsf{zero}$ 永不触发 `δ`，陷入停滞"]
            ]
          },
          items: [
            { label: "Subject Expansion", value: r`**FALSE**。含 \`case\`：未执行分支置 \`zero · zero\`；无 \`case\`：\`(ƛ x ⇒ zero) · (ƛ y ⇒ y · y) —→ zero\`（实参满足 \`V-ƛ\`）。` },
            { label: "类型安全三定理", value: r`\`unstuck\` (调 \`progress\`) + \`preserves\` (对 \`—↠\` 归纳调 \`preserve\`) $\implies$ \`wttdgs\`。` }
          ]
        },
        {
          title: "7. DeBruijn 与 More（仅 Sums / Empty）核心模板",
          badge: "必考",
          code: {
            lang: "agda",
            title: "exts 防捕获与 Sums / Empty 关键定义",
            content: r`exts σ Z     = \` Z
exts σ (S x) = rename S_ (σ x)          -- 自由变量索引加 1，防止捕获

-- Sums (A \`⊎ B)：两分支各绑 1 个变量
case⊎ : ∀ {Γ A B C} → Γ ⊢ A \`⊎ B → Γ , A ⊢ C → Γ , B ⊢ C → Γ ⊢ C
-- rename：ext ρ 用于 M 与 N；subst：exts σ 用于 M 与 N；β-inj₁/₂：M [ V ] / N [ W ]

-- Empty (\`⊥)：0 个值、0 条 β、1 条 ξ-case⊥
case⊥   : ∀ {Γ A} → Γ ⊢ \`⊥ → Γ ⊢ A
ξ-case⊥ : ∀ {Γ A} {L L′ : Γ ⊢ \`⊥} → L —→ L′ → case⊥ {A = A} L —→ case⊥ L′
-- progress (case⊥ L) with progress L | step s = step (ξ-case⊥ s) | done ()`
          }
        },
        {
          title: "8. Inference 双向推导总览（含 Products 扩展）",
          badge: "MT2 后新增",
          table: {
            headers: ["模式", "包含语法项", "核心规则与唯一性"],
            rows: [
              ["**合成 `↑` (`Term⁺`)**", "`x`, `L · M`, `M ↓ A`；扩展：`proj₁ L`, `proj₂ L`", "`Γ, M` 输入 → `A` 输出；**满足 `uniq-↑`**"],
              ["**继承 `↓` (`Term⁻`)**", "`ƛ`, `zero`, `suc`, `case`, `μ`, `M ↑`；扩展：`⟨ M , N ⟩`", "`Γ, M, A` 全输入；**无 `uniq-↓`**"]
            ]
          },
          items: [
            { label: "健全 + 完备", value: r`\`Dec\` 中 \`yes\` 交出推导（健全性），\`no\` 交出 \`→ ⊥\` 反驳（完备性）。` },
            { label: "`¬arg` / `¬switch`", value: r`均通过 \`rewrite uniq-↑ ⊢M ⊢M′\` 统一类型后导出矛盾。` },
            { label: "擦除 `∥_∥`", value: r`剥离变量名、\`x ≢ y\`、\`⊢↓\` 与 \`⊢↑\`（\`⊢↑\` 须匹配 \`refl\`），输出 \`DB._⊢_\`。` }
          ]
        }
      ]
    },

    /* ======================================================================
       7. ACTIONABLE MASTERY CHECKLIST (ALIGNED 1-TO-1 WITH PRACTICE LIST)
       ====================================================================== */
    checklist: [
      {
        group: "1. 机房 Agda 2.8.0 操作与提交规范",
        priority: "must",
        items: [
          { id: "3120-chk-01", text: r`熟练使用 \`C-c C-l / C-c / C-, / C-. / C-r / C-space / C-n / C-d\`，并明确 \`C-c C-c\` 不能拆分普通 \`λ\` 与 \`with\` 后的 \`Dec\``, topicId: "3120-inference" },
          { id: "3120-chk-02", text: r`熟练输入全部高频 Unicode（重点核对 \`⦂\` \`\:\`、\`ƛ\` \`\Gl-\`、\`—→\` \`\em\to\`、\`↑\` / \`↓\`、\`∥\` \`\||\`）`, topicId: "3120-inference" },
          { id: "3120-chk-03", text: r`在交互环境完成 \`PracticeExam\` 全部 5 题，确认无 \`?\`、无 \`postulate\` 的标准提交流程`, hint: "PracticeExam.html", topicId: "3120-nat-ind" }
        ]
      },
      {
        group: "2. Part 2 · Inference（Midterm 2 后全新核心章节）",
        priority: "must",
        items: [
          { id: "3120-chk-04", text: r`掌握全部 9 条双向规则，独立完成 \`double\`（L20 Q1/Q2）与 \`bidirectional-mul\` 标注及推导`, hint: "L18–L20", topicId: "3120-inference" },
          { id: "3120-chk-05", text: r`独立证明 \`uniq-↑\`、\`¬arg\`、\`¬switch\`，并补全 \`synthesize\` / \`inherit\` 的 \`M ↓ A\` 与 \`μ x ⇒ N\` 分支`, hint: "L19 Q1", topicId: "3120-inference" },
          { id: "3120-chk-06", text: r`准确判断 \`type-of\` 六组测试（L19 Q2）结果与拒绝分支，并完成 \`inference-multiplication\` 擦除验证`, hint: "L19 Q2", topicId: "3120-inference" },
          { id: "3120-chk-07", text: r`完整写出 \`bidirectional-products\`（含书面说明：序对继承、投影合成）与 \`inference-products\` 的 \`synthesize\` / \`inherit\` 分支（跳过 erasure）`, hint: "官方 rec", topicId: "3120-inference" },
          { id: "3120-chk-08", text: r`能清晰阐明 \`Dec\` 如何同时确立 Soundness 与 Completeness，以及 Agda 自身的双向推导特性`, hint: "L19 §5 & §9", topicId: "3120-inference" }
        ]
      },
      {
        group: "3. Part 2 · More（仅 Sums 与 Empty）及 DeBruijn",
        priority: "must",
        items: [
          { id: "3120-chk-09", text: r`完整形式化 \`More\` 的 **Sums**（\`A ⊎ B\`、\`inj₁/₂\`、\`case⊎\`、\`rename/subst\`、\`Value\`、\`_—→_\`、\`progress\`）并验证 \`swap⊎\``, hint: "官方 rec", topicId: "3120-more" },
          { id: "3120-chk-10", text: r`完整形式化 \`More\` 的 **Empty Type**（\`⊥\`、\`case⊥\`、0 值、**1 条 \`ξ-case⊥\`**、\`progress\` 中 \`done ()\`）`, hint: "官方 rec", topicId: "3120-more" },
          { id: "3120-chk-11", text: r`独立编写 \`DeBruijn.mul\`（rec）与 \`DeBruijn.V¬—→\`（prac），并能按语法树路径计算多层绑定索引`, hint: "L15–L16 & Tut9", topicId: "3120-debruijn" },
          { id: "3120-chk-12", text: r`能说明 \`exts σ (S x) = rename S_ (σ x)\` 避免捕获的原理，以及内蕴类型无需单独证明 Preservation 的原因`, hint: "L16 & Tut9 Ex4", topicId: "3120-debruijn" }
        ]
      },
      {
        group: "4. Part 2 · Properties 与 Lambda",
        priority: "must",
        items: [
          { id: "3120-chk-13", text: r`准确默写 **Progress** 与 **Preservation** 定理，并独立证明 \`unstuck\`、\`preserves\` 与 \`wttdgs\`（L14 Q3）`, hint: "官方 rec", topicId: "3120-properties" },
          { id: "3120-chk-14", text: r`独立完成 \`value?\`、\`progress′\`、\`stuck\` 及 \`Canonical-≃\` 两方向（跳过往返恒等）`, hint: "L13 Q2–Q3", topicId: "3120-properties" },
          { id: "3120-chk-15", text: r`掌握 **Subject Expansion 双反例**（含 \`case\` 与不含 \`case\` 用 \`V-ƛ\` 实参）及 Agda 反驳证明`, hint: "L14 Q4", topicId: "3120-properties" },
          { id: "3120-chk-16", text: r`完全掌握 Properties **4 组规则变更 Quiz**（\`zap\`、\`foo\`、删 \`ξ-·₁\`、\`δ\` 规则）的三项性质判定与反例`, hint: "L13 Q4", topicId: "3120-properties" },
          { id: "3120-chk-17", text: r`独立完成 \`Lambda\` 的 \`mul\`、\`⊢mul\`、\`mulᶜ\`、\`⊢mulᶜ\`、\`plus-example\` 与 Typing 末尾 5-判断 Quiz`, hint: "L10–L12", topicId: "3120-lambda" }
        ]
      },
      {
        group: "5. Part 1 · Decidable、Lists 与 Quantifiers",
        priority: "high",
        items: [
          { id: "3120-chk-18", text: r`独立实现 \`_<?_\`（L8 Q3）、\`_≡ℕ?_\`（L23 Q4）与 \`iff-erasure\`（rec）`, hint: "Decidable", topicId: "3120-dec-lists" },
          { id: "3120-chk-19", text: r`独立证明 \`reverse-++-distrib\`、\`reverse-involutive\`、\`foldr-++\`、\`map-++-distribute\` 及 \`map-Tree\` / \`fold-Tree\``, hint: "Lists", topicId: "3120-dec-lists" },
          { id: "3120-chk-20", text: r`独立证明 \`Any-++-⇔\`、\`¬Any⇔All¬\`（含互换对偶书面分析）与 \`Any?\`（L9 Q4）`, hint: "Lists", topicId: "3120-dec-lists" },
          { id: "3120-chk-21", text: r`独立证明 \`∀-distrib-×\`、\`∃-distrib-⊎\`、\`∃-even′\`（L22 Q3）与 \`∃-+-≤\``, hint: "Quantifiers", topicId: "3120-quantifiers" },
          { id: "3120-chk-22", text: r`掌握 3 组不可逆量词律（\`∃¬-implies-¬∀\`、\`⊎∀-implies-∀⊎\`、\`∃×-implies-×∃\`）的证明与逆命题反例`, hint: "L23 Q3", topicId: "3120-quantifiers" }
        ]
      },
      {
        group: "6. Part 1 · Connectives、Negation、Isomorphism、Relations、Naturals 与 Induction",
        priority: "review",
        items: [
          { id: "3120-chk-23", text: r`完成 \`⊎-comm\`、\`⊥-identityˡ\`、\`⊎-weak-×\`（含分配律关系）与 \`⊎×-implies-×⊎\`（含反例）`, hint: "L23 Q1", topicId: "3120-conn-neg" },
          { id: "3120-chk-24", text: r`完成 \`<-irreflexive\`、\`⊎-dual-×\`（含另一条 De Morgan 单向关系）并掌握排中律不可证的书面论证`, hint: "L23 Q2 & MT1", topicId: "3120-conn-neg" },
          { id: "3120-chk-25", text: r`完成 \`≃-implies-≲\` 与 \`_⇔_\`（含自反、对称、传递），明确 \`Equality\` 章节已排除`, hint: "Isomorphism", topicId: "3120-iso-rel" },
          { id: "3120-chk-26", text: r`完成 \`<-trans\`、\`≤→<\` / \`<→≤\`、\`trichotomy\`（L22 Q2）、3 行 \`o+o≡e\` 及 \`≤-antisym-cases\` 书面分析`, hint: "L22 Q2", topicId: "3120-iso-rel" },
          { id: "3120-chk-27", text: r`完成 \`_^_\`、\`Bin\`（仅 \`inc\` / \`to\` / \`from\`）、\`+-swap\`、\`*-distrib-+\`、\`*-assoc\`、\`0∸n≡0\` 与 \`∸-+-assoc\`（L22 Q1）`, hint: "L22 Q1", topicId: "3120-nat-ind" }
        ]
      }
    ]
  };
})();
