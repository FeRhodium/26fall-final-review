(function () {
  window.COURSE_MODULES = window.COURSE_MODULES || {};
  window.COURSE_MODULES["CSC4010"] = {
    code: "CSC4010",
    meta: {
      title: "Introduction to Theoretical Computer Science",
      zhTitle: "理论计算机科学导论",
      instructor: "Aditi Dudeja",
      examSummary: "Final: Tue Dec 22, 2026 · 18:30–20:30 (2h) ｜ Teaching A Bldg 317 · Seat 07 ｜ 允许携带 1 张双面可印刷 A4 速查纸",
      weightNote: "4 次随堂测验放宽为舍弃 2 次（12/18 公告：最高分×2 + 次高分×1，例 16,15,14,12 → 16+16+15）= 40% ｜ Midterm = 30% ｜ Final = 30% ｜ 无百分比调分（no percentile grading），A ≥ 85%, A- ≥ 80%",
      formatNote: "允许携带 1 张双面可印刷 A4 速查纸（double-sided printed A4 cheat sheet）；禁用电子设备。可直接通过 Tab 3「速查表 → A4 紧凑打印」双面打印携带进场。",
      scopeNote: "Quiz 4（L19–L23）已结束，当前全面聚焦 Final（12/22）：覆盖全学期 L1–L27（12/18 公告明确排除 Lecture 28，不考 L28），侧重期中之后（L13–L27，含电路与 Cook-Levin、Savitch、对数空间归约与 NL-完全性、次对数空间与 2DFA/泵引理、L24–L27 密码学 I–III 与 L26 全学期串讲），约 30–40% 题目与作业题高度一致。",
      strategy: [
        String.raw`**制作双面可印刷 A4 速查纸**：Final 允许携带 **1 张双面可印刷 A4 Cheat Paper**。可直接基于 Tab 3「速查表」双面打印，将全部复杂度包含链、归约构造模板、Savitch 递归与泵引理量词顺序浓缩至正反两面，考场无需死记细节。`,
        String.raw`**系统完成无官方解答的 PS6–PS9**：Syllabus §2.4 明确说明 *"Approximately 30–40% of each exam (final/midterm) will be essentially identical to HW problems"*。**PS6、PS7、PS8、PS9 均未在线公布解答**，本指南已完整给出这 4 套作业共 18 道题的严格证明。`,
        String.raw`**重点掌握 L24–L27 密码学三讲（Crypto I–III；L28 不考）**：L24 讲授 **Freivalds 矩阵乘法验证**与**随机素数文件指纹**；L25 讲授**信息论安全 vs. 计算安全、One-Time Pad（OTP）密钥复用攻击、Caesar 密码与 Shannon 定理**；L26 为全学期（L1–L23）考前串讲；L27 讲授**平均情况困难性（NP-intermediate）、$O(\log b)$ 快速模幂、离散对数、Diffie-Hellman 密钥交换与 Shor/PQC**。`,
        String.raw`**严格区分核心定义与定理前提**：注意本课程的精确定义——$\mathbf{NL}$ 采用**只读一次证书验证器**模型；强时间层级定理要求上界函数 $g$ **时间可构造（time-constructible）**而非仅可计算；电路类 $\text{PSIZE}$ 为非一致模型，包含部分不可判定语言但 $A_{\text{TM}}\notin\text{PSIZE}$；Rice 定理仅适用于可识别语言的**非平凡语义性质**。`,
        String.raw`**按期完成行政提交**：根据 12 月 4 日与 12 月 10 日公告，须在 **12 月 16 日（周三）前**将已发还的 Midterm 与往期 Quiz 原卷交还给 Aditi 教授存档。`
      ],
      priorityTags: ["必考", "PS8", "PS9", "L24–L27密码学", "PS6", "PS7", "高频"],
      quickJump: {
        label: "双面 A4 速查表",
        targetHash: "#course/CSC4010/cheatsheet"
      }
    },

    specialSection: {
      id: "quiz4",
      badge: "Dec 22 Final · 期中后核心专题",
      title: "期中后核心专题复习（L19–L27 重点与双面 A4 速查）",
      subtitle: "Quiz 4 已结束 ｜ Final 12/22 18:30–20:30 · Teaching A Bldg 317 · Seat 07 ｜ 允许 1 张双面可印刷 A4 速查纸",
      alertLevel: "urgent",
      summary: String.raw`Quiz 4 已结束，以下统一整合 **L19–L27 期中后核心模块**（Savitch 定理、对数空间归约与 PS8、次对数空间与 PS9、L24–L27 密码学 I–III；12/18 公告明确排除 L28）作为 **12 月 22 日 Final** 的重点复习清单。考场允许携带 **1 张双面可印刷 A4 Cheat Paper**，可直接切换至「速查表」打印双面速查稿。`,
      highlights: [
        String.raw`**Final 期中后核心范围（L13–L27，排除 L28）**：涵盖四大高频板块——(1) 电路复杂度与 Cook-Levin（L13–L17，PS6–PS7）；(2) Savitch 定理与部分构型图（L19–L20）；(3) 对数空间归约与 $\mathbf{NL}$-完全性（L21–L22，PS8）；(4) 次对数空间/2DFA/泵引理（L22–L23，PS9）与密码学 I–III（L24–L27：Freivalds、素数指纹、OTP/Shannon、快速模幂与 Diffie-Hellman）。`,
        String.raw`**双面可印刷 A4 速查纸排版建议**：正面放置全局复杂度包含链、层级定理前提、Savitch 与对数空间归约（PS8 构造表）、次对数空间/2DFA/泵引理（PS9）；背面放置 L24–L27 密码学全套（Freivalds、素数指纹、OTP/Shannon、快速模幂与 Diffie-Hellman）、电路与 Cook-Levin（PS6–PS7）以及期中前不可判定性/Rice 定理边界。`,
        String.raw`**无官解作业高优先级**：PS6、PS7、PS8、PS9 全部 18 题均无官方在线解答，而 Syllabus 明确约 30–40% 考题与作业原题高度一致，务必对照本页精讲核验每道证明的边界条件。`,
        String.raw`**行政提醒**：须在 **12 月 16 日（周三）前**将已发还的 Midterm 与往期 Quiz 原卷交还任课教师。`
      ],
      ctaQuizTag: "Quiz 4",
      items: [
        {
          title: "01. Savitch 定理与只读一次验证器 (L19–L20)",
          tag: "核心证明",
          detail: String.raw`**前提与结论**：对空间可构造的 $s(n)\ge\log n$，$\text{STCONN}\in\text{SPACE}(\log k\log n)$ 且 $\text{NSPACE}(s(n))\subseteq\text{SPACE}(s(n)^2)$，推论 $\mathbf{NPSPACE}=\mathbf{PSPACE}$。**证明要点**：利用部分构型 $C=(uqv,i,j)$ 构造隐式构型图，递归枚举中点 $C_m$ 并串行复用工作带；注意纠正讲义中重复写作 $\text{Savitch}(C_0, C_m)$ 的笔误（第二段应为 $\text{Savitch}(C_m, C_A, \lceil t/2\rceil)$）。`,
          formula: String.raw`\text{NSPACE}(s(n)) \subseteq \text{SPACE}\big(s(n)^2\big) \implies \mathbf{NL} \subseteq \text{SPACE}(\log^2 n),\; \mathbf{NPSPACE} = \mathbf{PSPACE}`,
          refs: [
            { label: "L19 Savitch's Theorem", path: "../data/CSC4010/site/lectures/CSC4010_Lecture19.pdf" },
            { label: "L20 Savitch Contd. (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture20(Annotated).pdf" }
          ]
        },
        {
          title: "02. 对数空间归约与 PS8 五题要点 (L21–L22 + PS8)",
          tag: "PS8 核心",
          detail: String.raw`**复合机制**：$\le_L$ 复合不存储多项式长度的中间输出 $f(x)$，仅保存读取下标 $i$ 并按需重算第 $i$ 位。**PS8 五题构造**：Q1 CYCLE 用 $n$ 层 DAG 消除原图原有环；Q2 括号匹配用单个 $O(\log n)$-bit 计数器；Q3 2UNSAT 按作业原题使用反向蕴含 $(\neg x_v\vee x_u)$；Q4 STRONGLY-CONNECTED 添加全向边 $(v,s),(t,v)$；Q5 UCYCLE 用循环邻接游走与有向边双射 $\phi$。`,
          formula: String.raw`\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE}, \qquad \text{STCONN} \le_L \{\text{CYCLE},\; \text{2UNSAT},\; \text{STRONGLY-CONNECTED}\}`,
          refs: [
            { label: "PS8 原题 (无官解)", path: "../data/CSC4010/site/ps_tutorials/PS8.pdf" },
            { label: "L21 Log-Space", path: "../data/CSC4010/site/lectures/CSC4010_Lecture21.pdf" }
          ]
        },
        {
          title: "03. 次对数空间坍塌与 2DFA = DFA (L22–L23)",
          tag: "高频定理",
          detail: String.raw`**关键分离与坍塌**：$\text{Inc}\in\mathbf{L}$，$\text{Count}\in\text{SPACE}(\log\log n)$（总长 $n=\Theta(k2^k)\Rightarrow k=\Theta(\log n)$，逐位校验进位仅用 $O(\log k)=O(\log\log n)$ 空间）；若 $s(n)=o(\log\log n)$，由最短超限输入与交叉序列裁剪证得 $\text{SPACE}(s(n))=\text{SPACE}(1)$，再经状态吸收与 Shepherdson 转移表 $(r_u, T_u)$ 证得 $\text{SPACE}(1)=\text{2DFA}=\text{DFA}=\text{Regular}$。`,
          formula: String.raw`s(n) = o(\log\log n) \implies \text{SPACE}(s(n)) = \text{SPACE}(1) = \text{2DFA} = \text{DFA} \subsetneq \text{SPACE}(\log\log n)`,
          refs: [
            { label: "L22 Sublog Space", path: "../data/CSC4010/site/lectures/CSC4010_Lecture22.pdf" },
            { label: "L23 Constant Space & 2DFA", path: "../data/CSC4010/site/lectures/CSC4010_Lecture23.pdf" }
          ]
        },
        {
          title: "04. 泵引理与双 DFA 等价界：PS9 全三题 (L23 + PS9)",
          tag: "PS9 核心",
          detail: String.raw`**PS9 三题证明义务**：Q1 取 $p=|Q|$，对前 $p+1$ 个前缀的状态应用鸽巢原理证明泵引理；Q2 严格按量词顺序（任意 $p \to$ 选 $w \to$ 任意合法 $xyz \to$ 选 $i$）反证 $\{0^n 1^n\}$（取 $w=0^p1^p$）与 $\text{SQUARE}=\{0^{n^2}\}$（取 $w=0^{p^2}$ 并夹逼 $p^2<p^2+k<(p+1)^2$）；Q3 构造 $n^2$ 状态对称差乘积 DFA 证明最短区分串长度 $\le n^2-1$。`,
          formula: String.raw`w = xyz,\; |xy|\le p,\; |y|\ge 1,\; \forall i\ge 0\,(xy^i z\in A); \qquad |Q_1\times Q_2|=n^2 \implies |w_{\min}|\le n^2-1`,
          refs: [
            { label: "PS9 原题 (BB 独有·无官解)", path: "../data/CSC4010/bb/PS9.pdf" }
          ]
        },
        {
          title: "05. L24 讲义：Freivalds 随机矩阵乘法验证 (p.5–11)",
          tag: "Final · L24",
          detail: String.raw`**算法与分析**：检验 $n\times n$ 矩阵等式 $A\cdot B = C$（对比矩阵乘法最优已知指数 Alman et al. 2025 $\omega=2.371552$，讲义旁注 OpenAI Oct 2026 $\omega=9/4$）。随机采样单元素或 $n$ 元素在仅错 1 项时拒绝率分别仅 $1/n^2$ 与 $\approx 1/n$；**Freivalds 算法**均匀独立取 $r\in\{0,1\}^n$ 并检验 $A(Br)=Cr$，耗时 $O(n^2)$，当 $AB\ne C$ 时拒绝概率 $\ge 1/2$，独立重复 $t=4$ 次后拒绝概率 $\ge 15/16 > 9/10$。`,
          formula: String.raw`\text{Check } A(Br) \stackrel{?}{=} Cr \text{ in } O(n^2) \text{ time};\quad AB \ne C \implies \Pr[\text{reject}] \ge \frac{1}{2}`,
          refs: [
            { label: "L24 手写原稿 (Presentation 4.pdf)", path: "../data/CSC4010/bb/Presentation 4.pdf" },
            { label: "L24 逐页转录文本 (.md)", path: "../data/_extracted/CSC4010/bb/Presentation_4_transcribed.md" }
          ]
        },
        {
          title: "06. L24 讲义：随机素数文件指纹协议 (p.12–23)",
          tag: "Final · L24",
          detail: String.raw`**下界与协议**：Alice 向 Bob 发送短指纹 $M$ 以验证对手 Charlie 提供的下载文件 $y$ 是否等于原文件 $x$。由鸽巢原理，任何零错误确定性协议必满足 $|M|\ge|x|$。**随机素数协议**从前 $10n$ 个素数中均匀抽取 $p$ 并发送 $M=(p, x\bmod p)$；由第 $k$ 个素数 $p_k=O(k\log k)$ 得 $|M|=O(\log|x|)$，由 $2^m\le|x-y|<2^n$ 知不同素因子数 $m<n$，从而误接受概率 $< n/(10n)=0.1$、拒绝概率 $>0.9$。`,
          formula: String.raw`p \xleftarrow{\text{u.a.r.}} \{\text{first } 10n \text{ primes}\},\; M=(p, x\bmod p) \implies |M|=O(\log|x|),\; \Pr[p\nmid |x-y|] \ge 0.9`,
          refs: [
            { label: "L24 官网讲义 (Lecture24.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture24.pdf" },
            { label: "L24 手写原稿 (Presentation 4.pdf)", path: "../data/CSC4010/bb/Presentation 4.pdf" }
          ]
        },
        {
          title: "07. L25 讲义：OTP、Caesar 密码与 Shannon 定理 (Crypto II)",
          tag: "Final · L25",
          detail: String.raw`**两类安全与 OTP**：区分**信息论（无条件）安全**（对手算力无限亦无法获取明文信息）与**计算（条件）安全**（基于困难假设）。**One-Time Pad** 选均匀随机密钥 $k\in\mathbb{Z}_{26}^\ell$（$\ell\ge|m|$），$c_i=(m_i+k_i)\bmod 26$，单次使用达完美安全；**密钥复用攻击**通过 $c-c'\equiv m-m'\pmod{26}$ 泄露明文差；**Caesar 密码**等价于复用长 1 密钥，可用字母频率分析（`e` 最高频）攻破。**Shannon 定理**：信息论安全必须预先共享与明文等长的随机密钥，由此引出计算安全。`,
          formula: String.raw`c_i = (m_i + k_i) \bmod 26,\quad c - c' \equiv m - m' \pmod{26};\qquad |k| \ge |m| \text{ (Shannon's Theorem)}`,
          refs: [
            { label: "L25 Crypto II (Lecture25.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture25.pdf" }
          ]
        },
        {
          title: "08. L27 讲义：快速模幂、离散对数与 Diffie-Hellman (Crypto III)",
          tag: "Final · L27",
          detail: String.raw`**平均困难性与 DH 协议**：密码学需**平均情况困难（hard-on-average）**问题（位于 $\mathbf{NP}\text{-intermediate}$，如离散对数、整数分解）。**快速模幂**（反复平方）在 $O(\log b)$ 次乘法内算 $a^b\bmod n$；模加/模乘均易求逆，唯模幂的逆——**离散对数**（给定素数 $p$、$\mathbb{Z}_p^*$ 生成元 $g$ 与 $g^i\bmod p$ 求 $i$）被猜想经典困难（但 **Shor 1994** 量子多项式可解 $\Rightarrow$ 需转向 PQC）。**Diffie-Hellman (1976)**：公开 $(p,g)$，Alice 发 $x=g^a\bmod p$、Bob 发 $y=g^b\bmod p$，双方各算得共享密钥 $k=g^{ab}\bmod p$ 用作单次 OTP。`,
          formula: String.raw`x = g^a \bmod p,\; y = g^b \bmod p \implies k = y^a \bmod p = x^b \bmod p = g^{ab} \bmod p \text{ in } O(\log a), O(\log b)`,
          refs: [
            { label: "L27 Crypto III (Lecture27.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture27.pdf" },
            { label: "L27 Crypto III (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture27(Annotated).pdf" }
          ]
        }
      ]
    },

    topics: [
      /* =======================================================================
       * MODULE 4A — Space Complexity & Savitch (L18–L20)
       * ======================================================================= */
      {
        id: "4010-space-savitch",
        title: "Module 4A · 空间复杂度、构型图与 Savitch 定理",
        subtitle: "L18–L20 · Quiz 4 与 Final 核心（空间层级、只读一次 NL 验证器、Savitch 递归）",
        priority: "quiz4",
        tags: ["Quiz 4", "必考", "空间复杂度"],
        weightHint: "极高 · Savitch 递归证明与复杂度包含链为核心考点",
        summary: String.raw`与时间资源不同，空间资源在计算过程中可以擦除并重复使用。本模块系统整理两带图灵机空间模型 $\text{SPACE}(s)$、时间-空间层级与空间层级定理、本课采用的只读一次证书验证器模型 $\text{NSPACE}(s)$，以及基于部分构型图分治的 Savitch 定理。`,
        refs: [
          { label: "L18 Space Complexity", path: "../data/CSC4010/site/lectures/CSC4010_Lecture18.pdf" },
          { label: "L18 (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture18(Annotated).pdf" },
          { label: "L19 Savitch's Theorem", path: "../data/CSC4010/site/lectures/CSC4010_Lecture19.pdf" },
          { label: "L20 Savitch Contd. (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture20(Annotated).pdf" }
        ],
        concepts: [
          {
            id: "4010-space-model",
            title: "两带空间模型与核心空间复杂度类 (SPACE, L, PSPACE, EXPSPACE)",
            enTerm: "Two-Tape Space Model & Space Classes",
            importance: "core",
            explanation: String.raw`**1. 模型前提（为何不能用单带图灵机度量次线性空间）**
单带图灵机的输入本身占据 $n$ 个带单元，因此无法刻画 $o(n)$ 空间复杂度。L18 定义**两带图灵机（Two-tape TM）**模型：
- **Tape 1（只读输入带）**：存放输入 $w\in\{0,1\}^n$，磁头可双向移动但**永不修改**内容，其长度不计入空间复杂度。
- **Tape 2（可读可写工作带）**：定义 $s_M(n)$ 为在所有长度 $n$ 的输入 $w\in\{0,1\}^n$ 上，Tape 2 磁头访问过的最大单元编号 $i$。若 $M$ 判定 $L$ 且 $s_M(n) = O(s(n))$，则称 $L \in \text{SPACE}(s)$。

**2. 典型复杂度类与基础包含结论（L18）**
- **$\text{BALANCED} = \{x\in\{0,1\}^* : \#_0(x) = \#_1(x)\} \in \mathbf{L}$**：在工作带上维护两个 $\lceil\log_2(n+1)\rceil$ 比特的二进制计数器，分别统计输入中 $0$ 与 $1$ 的个数后比较相等，总工作空间为 $O(\log n)$。
- **$\text{SAT} \in \mathbf{PSPACE} \implies \mathbf{NP} \subseteq \mathbf{PSPACE}$**：依次枚举全部 $2^n$ 个真值赋值，在每次求值时复用同一段 $O(n)$ 空间；结合 Cook-Levin 定理（$\text{SAT}$ 为 $\mathbf{NP}$-完全）直接推出 $\mathbf{NP}\subseteq\mathbf{PSPACE}$。
- **补充参考（Sipser Ch. 8.3）**：**TQBF**（真量化布尔公式 $\exists x_1 \forall x_2 \cdots \phi$）是典型的 **PSPACE-complete** 问题，可通过递归深度优先求值在 $O(n)$ 空间内判定。`,
            formulas: [
              {
                label: "主要空间复杂度类定义",
                latex: String.raw`\mathbf{L} = \text{SPACE}(\log n), \qquad \mathbf{PSPACE} = \bigcup_{k \ge 1} \text{SPACE}(n^k), \qquad \mathbf{EXPSPACE} = \bigcup_{k \ge 1} \text{SPACE}(2^{n^k})`,
                note: String.raw`本课程讲义以 $\text{SPACE}(s)$ 表示确定性空间复杂度类（对应部分教材中的 $\text{DSPACE}(s)$）。`
              }
            ],
            pitfalls: [
              String.raw`只读输入带不计入空间复杂度；若计入输入带，则任何读取完整输入的算法空间均至少为 $\Omega(n)$，无法定义 $\mathbf{L}=\text{SPACE}(\log n)$。`,
              String.raw`属于 $\mathbf{PSPACE}$ 的算法允许耗费指数时间，因为有限工作带空间可被反复清空并复用（例如枚举 $2^n$ 个赋值判定 $\text{SAT}$）。`
            ]
          },
          {
            id: "4010-space-hierarchy",
            title: "时间-空间层级定理、空间层级定理与 L vs. P",
            enTerm: "Time-Space & Space Hierarchy Theorems",
            importance: "core",
            explanation: String.raw`**1. 时间-空间包含定理（L18）**
- **陈述与前提**：设 $s:\mathbb{N}\to\mathbb{N}$ 满足 $s(n)\ge\log n$，则 $\text{SPACE}(s) \subseteq \text{TIME}(2^{O(s)})$。
- **证明步骤**：设两带判定器 $M$ 在输入长 $n$ 上至多使用 $O(s(n))$ 格工作带。完整构型由控制状态（$|Q|$ 种）、输入磁头位置（$n+2$ 种）、工作带内容（$|\Gamma|^{O(s(n))}$ 种）与工作磁头位置（$O(s(n))$ 种）决定，总构型数为：
$$|\text{Configs}| = |Q| \cdot (n+2) \cdot |\Gamma|^{O(s(n))} \cdot O(s(n)) = 2^{O(s(n))}.$$
由于 $M$ 是判定器且为确定性机器，任意构型在停机计算中至多出现一次，因此总步数不超过 $2^{O(s(n))}$。取 $s(n)=\log n$ 立得 $\mathbf{L} \subseteq \text{TIME}(2^{O(\log n)}) = \mathbf{P}$。

**2. 空间层级定理与 $\mathbf{L} \subsetneq \mathbf{PSPACE}$（L18）**
- **陈述与前提**：若 $s:\mathbb{N}\to\mathbb{N}$ 为**空间可构造（space-constructible）**函数，则 $\text{SPACE}(s) \subsetneq \text{SPACE}(s\log s)$（更紧版本：若 $f=o(g)$ 且 $g$ 空间可构造，则 $\text{SPACE}(f)\subsetneq\text{SPACE}(g)$）。
- **推论**：$\mathbf{L} = \text{SPACE}(\log n) \subsetneq \text{SPACE}(\log^2 n) \subseteq \mathbf{PSPACE}$，故 $\mathbf{L} \neq \mathbf{PSPACE}$。
- **未解边界**：在包含链 $\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE}$ 中，我们确知至少存在一处严格包含，但任意一对相邻复杂度类（如 $\mathbf{L}\stackrel{?}{=}\mathbf{NL}$、$\mathbf{L}\stackrel{?}{=}\mathbf{P}$、$\mathbf{P}\stackrel{?}{=}\mathbf{NP}$、$\mathbf{NP}\stackrel{?}{=}\mathbf{PSPACE}$）是否相等目前均为公开问题。`,
            formulas: [
              {
                label: "时间-空间包含与空间层级定理",
                latex: String.raw`\text{SPACE}(s) \subseteq \text{TIME}\left(2^{O(s)}\right) \quad (s\ge\log n), \qquad \text{SPACE}(s) \subsetneq \text{SPACE}(s \log s)`,
                note: String.raw`取 $s(n)=\log n$ 得 $\mathbf{L}\subseteq\mathbf{P}$；结合空间层级定理得 $\mathbf{L}\subsetneq\mathbf{PSPACE}$。`
              },
              {
                label: "全局复杂度包含链",
                latex: String.raw`\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE} = \mathbf{NPSPACE} \subseteq \mathbf{EXPTIME}`,
                note: String.raw`已严格证明的严格包含：$\mathbf{L}\subsetneq\mathbf{PSPACE}$ 与 $\mathbf{P}\subsetneq\mathbf{EXPTIME}$。`
              }
            ],
            pitfalls: [
              String.raw`$\text{SPACE}(s) \subseteq \text{TIME}(2^{O(s)})$ 依赖前提 $s(n)\ge\log n$，因为输入磁头位置有 $n+2$ 种可能，需要 $\Theta(\log n)$ 比特编码；当 $s(n)=o(\log n)$ 时，总构型数应写为 $n\cdot 2^{O(s(n))}$ 而非 $2^{O(s(n))}$。`,
              String.raw`$\mathbf{L}\subsetneq\mathbf{PSPACE}$ 仅说明包含链整体非平凡，并不蕴含已证明 $\mathbf{L}\neq\mathbf{P}$ 或 $\mathbf{L}\neq\mathbf{NP}$。`
            ]
          },
          {
            id: "4010-nspace-verifier",
            title: "非确定性空间 NSPACE(s) / NL 与部分构型图",
            enTerm: "Read-Once Certificate Verifier & Partial Configuration Graph",
            importance: "core",
            explanation: String.raw`**1. 只读一次证书验证器定义（L18–L20）**
- **定义**：语言 $L \in \text{NSPACE}(s)$ 当且仅当存在验证器 $V$，满足：
  1. 在输入 $x$ 上使用 $O(s(|x|))$ 工作带空间；
  2. $x\in L \iff \exists c,\, V(x,c)=1$；
  3. **证书带限制**：$V$ 只能从左到右**单向读取证书带 $c$ 一次（read-once, left-to-right）**。
- **限制的必要性**：若允许 $O(\log n)$ 空间验证器多次双向回读多项式长度的证书 $c$，则可验证任意 3-SAT 赋值（每扫描一条子句即回溯证书带查阅变量取值），从而使模型等价于整个 $\mathbf{NP}$ 而非 $\mathbf{NL}$。单向只读证书与非确定性图灵机每步非确定性分支严格等价。

**2. 部分构型与部分构型图（L19–L20）**
- **部分构型（Partial Configuration）**：在固定输入 $x$（$|x|=n$）上，验证器 $V$ 的部分构型定义为 $C = (uqv,\, i,\, j)$，其中 $uv$ 为工作带内容（长度 $O(s(n))$）、$q\in Q$ 为当前状态、$i\in\{0,\dots,n+1\}$ 为输入磁头位置、$j$ 为证书磁头位置（由于证书仅单向读取一次，转移只依赖当前即将读入的一个证书符号而与证书历史内容无关，因此忽略证书内容后，当 $s(n)\ge\log n$ 时，可达的本质部分构型总数至多为 $2^{O(s(n))}$）。
- **部分构型图 $G_{V,x}$**：
  1. 顶点集为所有部分构型 $C$；
  2. 存在有向边 $C \to C'$ 当且仅当 $C' \in \text{NEXT}(C)$（即存在某个当前证书符号使 $V$ 从 $C$ 一步转移至 $C'$）。
- **等价转化**：
$$x \in L \iff \exists c,\, V(x,c)=1 \iff G_{V,x} \text{ 中存在从初始构型 } C_0 \text{ 到接受构型 } C_A \text{ 的有向路径（且最短路径长度 }\le 2^{O(s(n))}\text{）}.$$`,
            formulas: [
              {
                label: "STCONN 定义与成员性（L18–L21）",
                latex: String.raw`\text{STCONN} = \big\{\langle G, s, t, k \rangle : G \text{ 为有向图，存在从 } s \text{ 到 } t \text{ 长度}\le k\text{ 的路径}\big\} \in \mathbf{NL}`,
                note: String.raw`不限长度版本等价于令 $k = |V| - 1$。验证器单向读取证书中的路径顶点序列 $s=v_0,v_1,\dots,v_m=t$，工作带仅存储当前顶点、下一顶点与步数计数器，空间为 $O(\log n)$。`
              }
            ],
            pitfalls: [
              String.raw`**讲义符号勘误**：L18 p.13、L19 p.4 与 L20 p.3 幻灯片正文将 “in space $O(s)$” 误印为小写 “$o(s)$”，同页右侧与后续证明均使用 $O(s(|x|))$；答题时必须书写大 $O$ 记号 $O(s(n))$。`,
              String.raw`判定 $\text{STCONN}\in\mathbf{NL}$ 不能使用标准 BFS 或 DFS，因为维护已访问集合需要 $\Theta(n)$ 空间；只读一次验证器仅保存当前点、下一点与步数计数器，空间为 $O(\log n)$。`
            ]
          },
          {
            id: "4010-savitch",
            title: "Savitch 定理：STCONN ∈ SPACE(log k log n) 与 NSPACE(s) ⊆ SPACE(s²)",
            enTerm: "Savitch's Theorem (Divide-and-Conquer Reachability)",
            importance: "core",
            explanation: String.raw`**1. 定理陈述（L19–L20）**
- 存在确定性图灵机在 $O(\log k \log n)$ 空间内判定 $\text{STCONN}$（故 $\text{STCONN}\in\text{SPACE}(\log^2 n)$）。
- 对任意空间可构造的函数 $s(n)\ge\log n$，有 $\text{NSPACE}(s(n)) \subseteq \text{SPACE}(s(n)^2)$；直接推论：$\mathbf{NPSPACE} = \mathbf{PSPACE}$。

**2. 递归分治构造（中点折半与空间复用）**
- **核心等价**：在有向图中，从 $u$ 到 $v$ 存在长度 $\le k$ 的路径，当且仅当存在中点 $w$，使得 $u\rightsquigarrow w$ 存在长度 $\le \lfloor k/2\rfloor$ 的路径 **且** $w\rightsquigarrow v$ 存在长度 $\le \lceil k/2\rceil$ 的路径。
- **空间复用机制**：确定性算法先递归调用左半段 $\text{Savitch}(u, w, \lfloor k/2\rfloor)$；返回后**彻底清空并释放该子调用占用的工作带空间**，再在同一段工作带上执行右半段 $\text{Savitch}(w, v, \lceil k/2\rceil)$。
- **应用于任意 $L\in\text{NSPACE}(s(n))$**：无需显式构建指数规模的部分构型图 $G_{V,x}$，仅在需要时按转移函数 $\delta_V$ 在 $O(s(n))$ 空间内检验 $C'\in\text{NEXT}(C)$。约定验证器 $V$ 在接受前先清空工作带并复位磁头，从而接受构型 $C_A$ 唯一。顶点数 $N = 2^{O(s(n))}$，只需调用 $\text{Savitch}(C_0, C_A, 2^{c\cdot s(n)})$。

**3. 空间复杂度分析**
- 递归深度：步数上界每层减半，深度为 $\lceil\log_2 t\rceil = O(s(n))$（对 $\text{STCONN}$ 为 $O(\log k)$）。
- 每层栈帧空间：仅保存当前层的 $(C_{\text{start}}, C_{\text{end}}, t, C_m)$，占 $O(s(n))$ 比特（对 $\text{STCONN}$ 为 $O(\log n)$）。
- 总工作空间：深度 $\times$ 每层空间 $= O(s(n)^2)$（对 $\text{STCONN}$ 为 $O(\log k\log n)$）。`,
            formulas: [
              {
                label: "Savitch 两大定理与推论",
                latex: String.raw`\text{STCONN} \in \text{SPACE}(\log k \log n), \qquad \text{NSPACE}(s(n)) \subseteq \text{SPACE}\left(s(n)^2\right) \;\;(s(n)\ge\log n)`,
                note: String.raw`当 $s(n)=n^d$ 时 $(n^d)^2 = n^{2d}$ 仍为多项式，故 $\mathbf{NPSPACE} = \mathbf{PSPACE}$。`
              }
            ],
            code: {
              lang: "pseudocode",
              title: "Savitch(C_start, C_end, t) — 隐式构型图递归可达性算法",
              content: String.raw`Savitch(C_start, C_end, t):
  1. If t = 0:
       return YES iff C_start == C_end
  2. If t = 1:
       return YES iff (C_start == C_end) OR (C_end in NEXT(C_start))
  3. For each candidate partial configuration C_m (enumerated in O(s(n)) space):
       a) Run Savitch(C_start, C_m, floor(t / 2))
       b) Erase and reuse the subcall workspace
       c) If (a) returned YES:
            Run Savitch(C_m, C_end, ceil(t / 2))
            If YES, return YES
  4. Return NO`
            },
            pitfalls: [
              String.raw`**L19 p.17 与 L20 p.10 讲义勘误**：幻灯片第 2(a) 行将第二次调用误印为 $\text{Savitch}(C_0, C_m, \lceil t/2\rceil)$，正确参数应为 $\text{Savitch}(C_m, C_A, \lceil t/2\rceil)$；且 $t=1$ 的基例需包含 $C_{\text{start}}=C_{\text{end}}$（长度至多为 $t$）。`,
              String.raw`**推论边界**：Savitch 定理不能推出 $\mathbf{L}=\mathbf{NL}$（因为 $(\log n)^2 \neq O(\log n)$），也不能推出 $\mathbf{P}=\mathbf{NP}$（因为算法运行时间为 $2^{\Theta(s(n)^2)}$）。`,
              String.raw`**唯一接受构型处理**：若原验证器存在多个接受构型，可修改机器使其进入接受状态前先擦除工作带并将磁头复位，或在外层依次枚举全部接受构型。`
            ],
            workedExample: {
              title: "例题：写出 Savitch 定理的空间递推分析，并推导其最坏时间复杂度",
              problem: String.raw`设 $L\in\text{NSPACE}(s(n))$（$s(n)\ge\log n$ 空间可构造），部分构型图顶点数 $N \le 2^{c\cdot s(n)}$。分析 $\text{Savitch}(C_0, C_A, 2^{c\cdot s(n)})$ 的最坏空间与时间复杂度。`,
              steps: [
                String.raw`**1. 构型编码长度与顶点数**：单个部分构型包含长度 $O(s(n))$ 的工作带内容与 $O(\log n)=O(s(n))$ 比特的输入磁头位置，编码长度 $O(s(n))$，故顶点数 $N \le 2^{c\cdot s(n)}$。`,
                String.raw`**2. 空间递推**：记 $S(t)$ 为步数上界 $t$ 时的工作空间。每层存储当前参数与枚举变量 $C_m$ 需 $d\cdot s(n)$ 空间；左右两段递归串行复用空间，故 $S(t) \le S(\lceil t/2\rceil) + d\cdot s(n)$，基例 $S(1)=O(s(n))$。`,
                String.raw`**3. 空间求解**：递归深度为 $\lceil\log_2 t\rceil = c\cdot s(n)$，展开递推得 $S(2^{c\cdot s(n)}) \le c\cdot d\cdot s(n)^2 = O(s(n)^2)$。`,
                String.raw`**4. 时间递推与结论**：每层枚举 $N = 2^{c\cdot s(n)}$ 个中点 $C_m$，每个中点触发 2 次递归：$T(t) \approx 2N\cdot T(t/2)$，解得 $T(N) = (2N)^{\log_2 N} = 2^{\Theta((\log N)^2)} = 2^{\Theta(s(n)^2)}$。当 $s(n)=\log n$ 时，耗时为拟多项式时间 $n^{\Theta(\log n)}$。`
              ],
              answer: String.raw`最坏空间复杂度为 $O(s(n)^2)$，最坏时间复杂度为 $2^{\Theta(s(n)^2)}$。`
            }
          }
        ]
      },

      /* =======================================================================
       * MODULE 4B — Log-Space & NL-Completeness + PS8 ALL 5 PROBLEMS (L21–L22)
       * ======================================================================= */
      {
        id: "4010-logspace-nl",
        title: "Module 4B · 对数空间归约、NL-完全性与 PS8 全题解答",
        subtitle: "L21–L22 + PS8（无官方解答）· Quiz 4 与 Final 核心模块",
        priority: "quiz4",
        tags: ["Quiz 4", "必考", "PS8", "对数空间"],
        weightHint: "极高 · 对数空间复合与 PS8 全部 5 题为核心考查目标",
        summary: String.raw`多项式时间归约 $\le_P$ 无法区分 $\mathbf{L}$ 与 $\mathbf{NL}$。本模块建立三带对数空间转换器模型与按需重算输出位的归约复合方法，证明 $\text{STCONN}$ 为 $\mathbf{NL}$-完全语言，并给出 PS8 全部 5 道题的完整严格证明。`,
        refs: [
          { label: "L21 Log-Space Computation", path: "../data/CSC4010/site/lectures/CSC4010_Lecture21.pdf" },
          { label: "L21 (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture21(Annotated).pdf" },
          { label: "L22 Log-Space & Sublog", path: "../data/CSC4010/site/lectures/CSC4010_Lecture22.pdf" },
          { label: "PS8 原题 (无官解)", path: "../data/CSC4010/site/ps_tutorials/PS8.pdf" }
        ],
        concepts: [
          {
            id: "4010-logspace-transducer",
            title: "对数空间转换器 (Log-Space Transducer) 与 ≤_L 归约复合",
            enTerm: "Log-Space Transducer & On-the-Fly Composition",
            importance: "core",
            explanation: String.raw`**1. 基础包含关系 $\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP}$（L21）**
其中 $\mathbf{NL}\subseteq\mathbf{P}$ 的证明如下：对任意 $L\in\mathbf{NL}$，部分构型图 $G_{V,x}$ 的顶点数为 $N = 2^{O(\log n)} = \text{poly}(n)$，显式构造该图并运行确定性 BFS 检验 $C_0\rightsquigarrow C_A$ 仅需多项式时间。

**2. 三带空间受限转换器（Space-Bounded Transducer）**
函数 $f:\{0,1\}^*\to\{0,1\}^*$ 可在空间 $O(s)$ 内计算，指存在一台三带图灵机 $M$ 满足：
1. **Tape 1（只读输入带）**：初始化为输入 $x$，永不修改，磁头始终位于输入区域 $\pm 1$ 格内；
2. **Tape 2（读写工作带）**：在输入 $x$ 上最多访问 $O(s(|x|))$ 个不同带单元；
3. **Tape 3（只写输出带）**：停机时包含 $f(x)$；机器转移行为**不依赖**输出带内容，且输出带长度不计入空间（注意 $|f(x)|$ 可达 $2^{O(\log n)}=\text{poly}(n)$）。

**3. 对数空间归约 $Y_1 \le_L Y_2$ 与复合定理**
- **定义**：存在 $O(\log n)$ 空间可计算函数 $f$，使 $\forall w\in\{0,1\}^*,\; w\in Y_1 \iff f(w)\in Y_2$。
- **性质 1（$A\le_L B \implies A\le_P B$）**：$O(\log n)$ 空间转换器必在 $2^{O(\log n)}=\text{poly}(n)$ 步内停机，故 $f$ 多项式时间可算（且 $|f(x)|\le\text{poly}(|x|)$）。反之一般不成立。
- **性质 2（封闭性与传递性）**：若 $A\le_L B$，则 (i) $B\in\mathbf{L}\Rightarrow A\in\mathbf{L}$；(ii) $B\in\mathbf{NL}\Rightarrow A\in\mathbf{NL}$；且 $A\le_L B \land B\le_L C \implies A\le_L C$。
- **证明（按需重算输出位）**：因 $|f(x)|$ 可达 $\text{poly}(n)$，无法将 $f(x)$ 整体写入 $O(\log n)$ 工作带。判定 $A$ 的机器 $M_A$ 仅在工作带上维护：
  1. $M_B$ 自身的工作带（$O(\log|f(x)|) = O(\log n)$ 格）；
  2. 虚拟输入磁头位置指针 $i \in \{1,\dots,|f(x)|\}$（占 $O(\log n)$ 比特）。
  每当 $M_B$ 需要读取 $f(x)$ 的第 $i$ 个符号时，$M_A$ 从头重新模拟转换器 $M_f(x)$，并维护一个输出计数变量 $\text{out\_pos}$（占 $O(\log n)$ 比特）；前 $i-1$ 个输出符号不存储，捕获第 $i$ 个输出符号交付给 $M_B$ 后，立即释放并复用本次重算的工作空间。总空间为 $O(\log n)$。`,
            formulas: [
              {
                label: "对数空间归约封闭性与传递性",
                latex: String.raw`A \le_L B \implies \begin{cases} A \le_P B, \\ B \in \mathbf{L} \Rightarrow A \in \mathbf{L}, \\ B \in \mathbf{NL} \Rightarrow A \in \mathbf{NL}. \end{cases} \qquad (A \le_L B \land B \le_L C \implies A \le_L C)`,
                note: String.raw`直接推论：若存在任一 $\mathbf{NL}$-完全语言属于 $\mathbf{L}$，则 $\mathbf{L} = \mathbf{NL}$。`
              }
            ],
            pitfalls: [
              String.raw`证明 $B\in\mathbf{L} \land A\le_L B \implies A\in\mathbf{L}$ 时，不能先计算并存储完整的 $f(x)$，因为 $|f(x)|$ 可为 $\text{poly}(n)$，超出 $O(\log n)$ 空间限制；必须采用“保存指针 $i$ + 每次按需重算 $M_f(x)$”的构造。`,
              String.raw`转换器的输出带为**只写带**，不能回读已写入的内容作为辅助工作空间。`
            ]
          },
          {
            id: "4010-stconn-nlc",
            title: "STCONN 是 NL-完全的",
            enTerm: "STCONN is NL-Complete",
            importance: "core",
            explanation: String.raw`**1. 定义（L21–L22）**
语言 $Y$ 是 **$\mathbf{NL}$-完全（NL-complete）**的，当且仅当：(1) $Y \in \mathbf{NL}$；(2) 对每个 $A\in\mathbf{NL}$，均有 $A \le_L Y$。

**2. 定理与证明**
$\text{STCONN} = \{\langle G, s, t\rangle : G \text{ 中存在从 } s \text{ 到 } t \text{ 的有向路径}\}$ 是 $\mathbf{NL}$-完全的（带长度上界 $k$ 版本令 $k=|V(G_{V,x})|$ 同理）。
- **步骤 1（$\text{STCONN}\in\mathbf{NL}$）**：由 L18–L19，只读一次证书验证器按序核验路径顶点与边，工作空间 $O(\log n)$。
- **步骤 2（$\text{STCONN}$ 为 $\mathbf{NL}$-hard）**：任取 $A\in\mathbf{NL}$，设其 $O(\log n)$ 空间只读一次验证器为 $V$，约定接受前清空工作带并复位磁头使接受构型 $C_A$ 唯一。给定输入 $x$（$|x|=n$），构造对数空间转换器 $F$ 输出 $\langle G_{V,x}, C_0, C_A\rangle$：
  1. **输出顶点集**：每个部分构型编码长度 $O(\log n)$。$F$ 用 $O(\log n)$ 比特计数器字典序枚举全部合法部分构型并依次写入输出带。
  2. **输出有向边集**：用两个 $O(\log n)$ 比特计数器枚举全部构型对 $(C, C')$；结合 $\delta_V$ 与输入带字符 $x[i]$，在 $O(\log n)$ 空间内检验是否 $C'\in\text{NEXT}(C)$，若成立则将有向边 $(C, C')$ 写入输出带。
  3. **输出起止点**：写出初始构型 $C_0$ 与唯一接受构型 $C_A$。
- **正确性与空间**：$x\in A \iff \exists c, V(x,c)=1 \iff G_{V,x}$ 存在 $C_0\rightsquigarrow C_A$ 路径 $\iff \langle G_{V,x},C_0,C_A\rangle\in\text{STCONN}$；$F$ 工作带仅维护常数个构型编码，空间为 $O(\log n)$。`,
            pitfalls: [
              String.raw`**L21 p.12 与 L22 p.5 讲义笔误**：两页标题正确写为 “STCONN is NL-Complete”，但正文误印为 “STCONN is NP-Complete”。因 $\text{STCONN}\in\mathbf{P}$，它是 $\mathbf{NL}$-完全语言而非 $\mathbf{NP}$-完全语言。`
            ]
          },
          {
            id: "4010-ps8-q1-q2",
            title: "PS8 Q1 & Q2 完整解答：CYCLE 的 NL-完全性与合法括号语言 ∈ L",
            enTerm: "PS8 Q1 (CYCLE is NL-complete) & Q2 (Balanced Parentheses ∈ L)",
            importance: "core",
            explanation: String.raw`本节给出 PS8 前两题的完整证明。在 Q1 的归约 $\text{STCONN}\le_L\text{CYCLE}$ 中，核心难点在于原图 $G$ 可能本身包含与 $s, t$ 无关的有向环；因此必须先通过**分层有向无环图（Layered DAG）**消除原图中的所有原有环，再由各层的 $t$ 节点向第 $0$ 层的 $s$ 节点引入回边。`,
            pitfalls: [
              String.raw`**PS8 Q1 常见错误**：直接输出 $G \cup \{(t,s)\}$ 是错误的。反例：若 $G$ 中不存在 $s\rightsquigarrow t$ 路径，但包含独立的环 $a\leftrightarrow b$，则 $G\cup\{(t,s)\}$ 仍属于 $\text{CYCLE}$，破坏等价性。`,
              String.raw`**PS8 Q1 边界情形 $s=t$**：标准 $\text{STCONN}$ 中 $s=t$ 时恒为 0 步可达；归约构造应先判断 $s=t$，若是则直接输出固定的含环小图，否则按分层图构造并仅从 $i=1,\dots,n-1$ 连回边 $(t,i)\to(s,0)$。`
            ],
            workedExamples: [
              {
                title: "PS8 Q1 完整解答：证明 CYCLE = {⟨G⟩ | 有向图 G 含至少一个有向环} 是 NL-complete",
                problem: String.raw`Define $\text{CYCLE} = \{\langle G\rangle \mid G \text{ is a directed graph that contains a directed cycle}\}$. Show that $\text{CYCLE}$ is $\mathbf{NL}$-complete.`,
                steps: [
                  String.raw`**1. 证明 $\text{CYCLE} \in \mathbf{NL}$**：有向图 $G=(V,E)$（$|V|=n$）含环当且仅当存在起点 $v_0\in V$ 及长度 $1 \le \ell \le n$ 的有向闭路 $v_0\to v_1\to \dots \to v_\ell = v_0$。设计只读一次证书验证器 $V$：证书依次提供顶点序列 $v_0, v_1, \dots, v_\ell$。$V$ 在工作带上保存起点 $v_{\text{start}}\leftarrow v_0$、当前点 $u\leftarrow v_0$、下一点 $w$ 与步数计数器 $\text{steps}\leftarrow 0$（各占 $O(\log n)$ 比特）。每读取下一个顶点 $w$，扫描输入带验证 $(u,w)\in E$，更新 $u\leftarrow w$ 与 $\text{steps}\leftarrow\text{steps}+1$；若 $1 \le \text{steps} \le n$ 且 $u = v_{\text{start}}$ 则接受，超出 $n$ 步或遇到非法边则拒绝。空间为 $O(\log n)$，故 $\text{CYCLE}\in\mathbf{NL}$。`,
                  String.raw`**2. 构造归约 $\text{STCONN} \le_L \text{CYCLE}$**：给定 $\langle G, s, t\rangle$（$G=(V,E), |V|=n$）：
- 若 $s = t$，直接输出固定的含环有向图 $G_{\text{yes}} = (\{a,b\}, \{(a,b),(b,a)\})$。
- 若 $s \ne t$，构造分层有向图 $G' = (V', E')$：
  - 顶点集：$V' = V \times \{0, 1, \dots, n-1\}$（共 $n^2$ 个顶点）；
  - 前向边：对每条原边 $(u,v)\in E$ 和每个层号 $i\in\{0,1,\dots,n-2\}$，加入边 $(u,i) \to (v, i+1)$；
  - 回边：对每个层号 $i\in\{1, 2, \dots, n-1\}$，加入边 $(t, i) \to (s, 0)$。`,
                  String.raw`**3. 正确性证明 ($\Rightarrow$)**：若 $G$ 中存在 $s\rightsquigarrow t$ 路径（因 $s\ne t$），取最短简单路径 $s = w_0 \to w_1 \to \dots \to w_\ell = t$，必满足 $1 \le \ell \le n-1$。则在 $G'$ 中存在有向环 $(s,0) \to (w_1,1) \to \dots \to (t,\ell) \to (s,0)$，故 $\langle G'\rangle \in \text{CYCLE}$。`,
                  String.raw`**4. 正确性证明 ($\Leftarrow$)**：所有前向边均使层号严格递增 $1$，因此前向边子图无环。故 $G'$ 中任意有向环必至少包含一条回边 $(t,i)\to(s,0)$（$1\le i\le n-1$）。沿该环从 $(s,0)$ 出发，在再次经过某条回边前只能沿前向边抵达某个 $(t,j)$（$1\le j\le n-1$）。将该前向路径投影到第一坐标，即得 $G$ 中从 $s$ 到 $t$ 的有向行走，从而存在 $s\rightsquigarrow t$ 路径。`,
                  String.raw`**5. 对数空间可计算性**：转换器仅需 $O(\log n)$ 比特保存层号 $i$ 与顶点对 $(u,v)$，顺序扫描输入带并在只写输出带上逐条输出顶点与边，工作空间为 $O(\log n)$。`
                ],
                answer: String.raw`$\text{CYCLE} \in \mathbf{NL}$ 且 $\text{STCONN} \le_L \text{CYCLE}$，故 $\text{CYCLE}$ 是 $\mathbf{NL}$-complete。`
              },
              {
                title: "PS8 Q2 完整解答：证明合法嵌套括号语言 A ∈ L",
                problem: String.raw`Let $A$ be the language of properly nested parentheses (e.g., $\varepsilon, (()), (()(()))() \in A$, but $)( \notin A$). Show that $A \in \mathbf{L}$.`,
                steps: [
                  String.raw`**1. 充要条件刻画**：字符串 $w = w_1\cdots w_n \in \{(,)\}^*$ 合法嵌套，当且仅当：(a) 对任意前缀 $w_1\cdots w_i$，左括号数减去右括号数（记为 $\text{bal}_i$）恒满足 $\text{bal}_i \ge 0$；(b) 完整扫描后 $\text{bal}_n = 0$。`,
                  String.raw`**2. 对数空间算法**：两带图灵机 $M$ 在工作带上维护一个非负二进制计数器 $\text{bal}$，初始为 $0$。从左到右扫描输入带上的每个字符 $w_i$：
- 若 $w_i = ($，则 $\text{bal} \leftarrow \text{bal} + 1$；
- 若 $w_i = )$，若当前 $\text{bal} = 0$ 则立即拒绝，否则 $\text{bal} \leftarrow \text{bal} - 1$；
- 若出现其他符号则拒绝。
扫描结束后，当且仅当 $\text{bal} = 0$ 时接受。`,
                  String.raw`**3. 空间复杂度分析**：运行全程满足 $0 \le \text{bal} \le n$，其二进制表示至多占用 $\lceil \log_2(n+1)\rceil = O(\log n)$ 个工作带单元，增减 $1$ 均可在原地完成。因此 $A \in \text{SPACE}(\log n) = \mathbf{L}$。`
                ],
                answer: String.raw`维护单个 $O(\log n)$ 比特二进制平衡计数器即可判定 $A$，故 $A \in \mathbf{L}$。`
              }
            ],
            refs: [{ label: "PS8 Q1–Q2 原题", path: "../data/CSC4010/site/ps_tutorials/PS8.pdf" }]
          },
          {
            id: "4010-ps8-q3-q4",
            title: "PS8 Q3 & Q4 完整解答：2UNSAT 的 NL-难性与 STRONGLY-CONNECTED 的 NL-完全性",
            enTerm: "PS8 Q3 (STCONN ≤_L 2UNSAT) & Q4 (STRONGLY-CONNECTED is NL-complete)",
            importance: "core",
            explanation: String.raw`本节给出 PS8 Q3 与 Q4 的完整归约与证明：
- **PS8 Q3（$\text{STCONN}\le_L\text{2UNSAT}$）**：作业原题采用反向蕴含子句 $(\neg x_v \vee x_u) \equiv (x_v \Rightarrow x_u)$，配合 $(x_t\vee x_t)$（强制 $x_t=1$）与 $(\neg x_s\vee\neg x_s)$（强制 $x_s=0$）。当 $s\rightsquigarrow t$ 时，赋值 $1$ 沿路径逆向传至 $x_s$ 导致矛盾；当 $s\not\rightsquigarrow t$ 时，将 $s$ 可达集赋为 $0$、其余顶点赋为 $1$ 即满足全部子句。
- **PS8 Q4（$\text{STRONGLY-CONNECTED}$）**：由 $\text{STCONN}$ 归约时，只需向 $s$ 连入所有顶点的入边并从 $t$ 连出指向所有顶点的出边；反向证明的关键是取 $G'$ 中从 $s$ 到 $t$ 的**简单路径**以排除所有新增边。`,
            pitfalls: [
              String.raw`**PS8 Q3 蕴含方向核对**：部分教材采用 $x_u\Rightarrow x_v$ 配 $x_s=1, x_t=0$，但 PS8 Q3 原题明确指定子句为 $(\neg x_v\vee x_u)$ 配 $(x_t\vee x_t)$ 与 $(\neg x_s\vee\neg x_s)$。因此在 (b)(ii) 构造满足赋值时，必须使可达集 $R$ 取 $0$、$V\setminus R$ 取 $1$（或等价地使能到达 $t$ 的点集取 $1$、补集取 $0$）。`,
              String.raw`**PS8 Q4 成员性验证**：$\mathbf{NL}$ 对多项式次串行可达性校验封闭。验证强连通只需在只读一次证书带上按序拼接所有 $1\rightsquigarrow v$ 与 $v\rightsquigarrow 1$ 的路径并逐段核验，无需调用 Immerman–Szelepcsényi 定理。`
            ],
            workedExamples: [
              {
                title: "PS8 Q3 完整解答：证明 STCONN ≤_L 2UNSAT（2UNSAT 是 NL-hard）",
                problem: String.raw`Define $\text{2UNSAT} = \{\langle F\rangle \mid F \text{ is an unsatisfiable 2-CNF formula}\}$. Given $\langle G, s, t\rangle$, define $F_G$ with clauses $(\neg x_v \vee x_u)$ for every edge $u\to v \in E$, plus $(x_t\vee x_t)$ and $(\neg x_s\vee\neg x_s)$. Show: (a) $F_G$ is computable in $O(\log n)$ workspace; (b)(i) $s\rightsquigarrow t \Rightarrow F_G$ unsat; (b)(ii) $s\not\rightsquigarrow t \Rightarrow F_G$ sat.`,
                steps: [
                  String.raw`**(a) 对数空间构造**：设 $V=\{1,\dots,n\}$。三带转换器在工作带上仅维护两个 $\lceil\log_2 n\rceil$ 比特计数器 $u, v \in \{1,\dots,n\}$。遍历所有有序对 $(u,v)$：读取输入带检查 $u\to v \in E$ 是否成立；若成立，则向只写输出带写出子句 $(\neg x_v \vee x_u)\wedge$（顶点编号以二进制输出仅占 $O(\log n)$ 临时空间）。遍历完毕后，继续输出 $(x_t\vee x_t)\wedge(\neg x_s\vee\neg x_s)$。每条子句恰含 2 个文字，总工作空间 $O(\log n)$。`,
                  String.raw`**(b)(i) 正向证明（$s\rightsquigarrow t \implies F_G$ 不可满足）**：设 $G$ 中存在有向路径 $s = v_0 \to v_1 \to \dots \to v_k = t$。反设存在赋值 $\alpha$ 满足 $F_G$。由子句 $(x_t\vee x_t)$ 得 $\alpha(x_{v_k}) = \alpha(x_t) = 1$。对 $i = k, k-1, \dots, 1$，因 $v_{i-1}\to v_i \in E$，子句 $(\neg x_{v_i}\vee x_{v_{i-1}})$ 等价于 $x_{v_i}\Rightarrow x_{v_{i-1}}$；逆向归纳得 $\alpha(x_{v_k})=1 \Rightarrow \alpha(x_{v_{k-1}})=1 \Rightarrow \dots \Rightarrow \alpha(x_{v_0}) = \alpha(x_s) = 1$。由此子句 $(\neg x_s\vee\neg x_s)$ 取值为假，矛盾。故 $F_G$ 不可满足，即 $\langle F_G\rangle\in\text{2UNSAT}$。`,
                  String.raw`**(b)(ii) 反向证明（$s\not\rightsquigarrow t \implies F_G$ 可满足）**：定义 $R = \{v\in V : G \text{ 中存在从 } s \text{ 到 } v \text{ 的有向路径}\}$。显然 $s\in R$，而由前提 $t\notin R$。令赋值
$$\alpha(x_v) = \begin{cases} 0, & \text{if } v \in R, \\ 1, & \text{if } v \notin R. \end{cases}$$
逐类验证 $F_G$ 的所有子句：
1. $(\neg x_s\vee\neg x_s)$：因 $s\in R$，$\alpha(x_s)=0$，故为真；
2. $(x_t\vee x_t)$：因 $t\notin R$，$\alpha(x_t)=1$，故为真；
3. 边子句 $(\neg x_v \vee x_u)$（$u\to v \in E$）：若该子句为假，则必有 $\alpha(x_v)=1$（即 $v\notin R$）且 $\alpha(x_u)=0$（即 $u\in R$）。但 $u\in R$ 且 $u\to v \in E$ 蕴含 $s\rightsquigarrow u\to v$，即 $v\in R$，矛盾。故所有边子句均为真。
综上，$\alpha$ 满足 $F_G$，即 $\langle F_G\rangle \notin \text{2UNSAT}$。`
                ],
                answer: String.raw`$\langle G,s,t\rangle\in\text{STCONN} \iff \langle F_G\rangle\in\text{2UNSAT}$ 且 $F_G$ 对数空间可算，故 $\text{STCONN}\le_L\text{2UNSAT}$，$\text{2UNSAT}$ 是 $\mathbf{NL}$-hard。`
              },
              {
                title: "PS8 Q4 完整解答：证明 STRONGLY-CONNECTED 是 NL-complete",
                problem: String.raw`Let $\text{STRONGLY-CONNECTED} = \{\langle G\rangle \mid G \text{ is a strongly connected directed graph}\}$. Show that $\text{STRONGLY-CONNECTED}$ is $\mathbf{NL}$-complete.`,
                steps: [
                  String.raw`**1. 证明 $\text{STRONGLY-CONNECTED} \in \mathbf{NL}$**：设 $V=\{1,\dots,n\}$（$n\le 1$ 平凡接受）。$G$ 强连通当且仅当对每个 $v\in\{1,\dots,n\}$，均存在长度 $\le n-1$ 的路径 $1\rightsquigarrow v$ 与 $v\rightsquigarrow 1$。设计只读一次验证器：证书按 $v=1,2,\dots,n$ 顺序依次拼接路径 $1\rightsquigarrow v$ 与 $v\rightsquigarrow 1$。验证器在工作带上维护外层索引 $v$、当前点 $\text{curr}$、下一点 $\text{next}$ 与步数计数器（共 $O(\log n)$ 比特），单向读入证书逐段检验每条边属于 $E$ 且起终点匹配。全部通过则接受，故 $\text{STRONGLY-CONNECTED}\in\mathbf{NL}$。`,
                  String.raw`**2. 构造归约 $\text{STCONN} \le_L \text{STRONGLY-CONNECTED}$**：给定 $\langle G, s, t\rangle$（$G=(V,E)$），在同一顶点集 $V$ 上构造有向图 $G'=(V, E')$，其中
$$E' = E \cup \{(v, s) : v \in V\} \cup \{(t, v) : v \in V\}.$$`,
                  String.raw`**3. 正确性 ($\Rightarrow$)**：若 $G$ 存在路径 $s\rightsquigarrow t$，则对任意 $u, v \in V$，在 $G'$ 中存在有向路径 $u \to s \rightsquigarrow t \to v$，故 $G'$ 强连通。`,
                  String.raw`**4. 正确性 ($\Leftarrow$)**：若 $G'$ 强连通，则在 $G'$ 中存在 $s$ 到 $t$ 的有向路径。取其中一条最短（从而简单）的路径 $P = (w_0, w_1, \dots, w_k)$，其中 $w_0=s, w_k=t$ 且顶点互异。考察 $P$ 的任意边 $(w_i, w_{i+1})$：
- 不能是新增边 $(v, s)$：否则 $w_{i+1}=s=w_0$ 重复经过起点 $s$，违背简单性；
- 不能是新增边 $(t, v)$：否则 $w_i=t=w_k$ 重复经过终点 $t$，违背简单性。
因此 $P$ 的所有边均属于原边集 $E$，即 $P$ 是 $G$ 中从 $s$ 到 $t$ 的有向路径。`,
                  String.raw`**5. 对数空间可计算性**：转换器输出 $V$ 后，用两个 $O(\log n)$ 比特计数器枚举 $(u,v)\in V^2$，当 $(u,v)\in E$ 或 $v=s$ 或 $u=t$ 时输出边 $(u,v)$。总工作空间为 $O(\log n)$。`
                ],
                answer: String.raw`$\text{STRONGLY-CONNECTED} \in \mathbf{NL}$ 且 $\text{STCONN} \le_L \text{STRONGLY-CONNECTED}$，故为 $\mathbf{NL}$-complete。`
              }
            ],
            refs: [{ label: "PS8 Q3–Q4 原题", path: "../data/CSC4010/site/ps_tutorials/PS8.pdf" }]
          },
          {
            id: "4010-ps8-q5-ucycle",
            title: "PS8 Q5(a)–(f) 完整解答：无向图判环 UCYCLE ∈ L（循环邻接游走）",
            enTerm: "PS8 Q5 — Undirected Cycle Detection in Log-Space (Cyclic Neighbor Walk)",
            importance: "core",
            explanation: String.raw`一般无向图连通性 $\text{USTCONN}\in\mathbf{L}$ 需要 Reingold（2008）的扩张图构造，而无向图判环 $\text{UCYCLE}\in\mathbf{L}$ 可通过初等的**循环邻接游走（Cyclic Neighbor Walk）**判定。

**问题设定**：无向图 $G=(V,E)$，$V=\{1,\dots,n\}$，$|E|=m$，输入编码长 $N=|\langle G\rangle|$。对每个顶点 $v$，将其所有邻居按编号循环排序（最大编号后接最小编号），记 $\text{next}_v(u)$ 为 $u$ 在 $N(v)$ 中的循环后继。对相邻有序对 $(s,t)$，定义游走 $W(s,t)$：
1. 第一步走有向边 $s\to t$；
2. 每当从 $u$ 抵达 $v$，下一步走有向边 $v \to \text{next}_v(u)$；
3. 在**首次返回 $s$** 时停止。
若首次返回 $s$ 时是从异于 $t$ 的顶点进入 $s$，则称此次运行 $W(s,t)$ **成功（successful）**。`,
            workedExample: {
              title: "PS8 Q5(a)–(f) 六小问完整严格证明",
              problem: String.raw`Prove parts (a)–(f) of PS8 Question 5 to establish $\text{UCYCLE} = \{\langle G\rangle \mid G \text{ is an undirected graph containing a simple cycle}\} \in \mathbf{L}$.`,
              steps: [
                String.raw`**(a) 每次运行 $W(s,t)$ 至多经过 $2m$ 次边转移即停机**：记所有 $2m$ 条有向边（darts）的集合为 $\vec{E} = \{(u,v) : \{u,v\}\in E\}$，定义转移映射 $\phi : \vec{E}\to\vec{E}$ 为 $\phi(u,v) = (v, \text{next}_v(u))$。**双射性**：对任意 $(v,w)\in\vec{E}$，存在唯一原像 $\phi^{-1}(v,w) = (\text{prev}_v(w), v)$（其中 $\text{prev}_v(w)$ 为 $w$ 在 $N(v)$ 中的循环前驱），故 $\phi$ 是有限集 $\vec{E}$ 上的双射（置换）。有限置换将 $\vec{E}$ 分解为不相交的纯循环，因此从 $e_1=(s,t)$ 出发反复作用 $\phi$ 必在 $L \le |\vec{E}| = 2m$ 步内回到 $e_1$：即 $e_1,\dots,e_L$ 互异且 $\phi(e_L)=e_1=(s,t)$。由 $\phi$ 的定义知 $e_L = (\text{prev}_s(t), s)$ 以 $s$ 为终点，故游走在不超过 $L\le 2m$ 次边转移内必首次返回 $s$。`,
                String.raw`**(b) 若 $G$ 无环（森林），则无任何运行成功**：设 $G$ 无环，任取相邻对 $(s,t)$。在森林中，每条边 $e=\{s,t\}$ 均为桥：删去 $e$ 后，该连通分量分裂为两个不交子树 $T_s$（含 $s$）与 $T_t$（含 $t$），二者仅由边 $\{s,t\}$ 相连。$W(s,t)$ 第一步进入 $T_t$ 后，在重新跨过边 $t\to s$ 之前只能停留在 $T_t$ 内，不可能访问 $s$。因此其首次返回 $s$ 必经由 $t\to s$，即从 $t$ 进入 $s$，故不成功。`,
                String.raw`**(c) 若无任何运行成功，则到达 $v$ 后依次完成对 $u_1,\dots,u_r$ 的 excursion 后才走 $v\to u$**：设 $N(v)$ 从 $u$ 开始的循环序为 $u, u_1, \dots, u_r$（若 $r=0$ 即 $\deg(v)=1$，下一步直接走 $v\to u$）。游走从 $u$ 抵达 $v$ 后，下一步为 $v\to\text{next}_v(u) = u_1$。自此离开 $v$ 走向 $u_1$ 直至首次返回 $v$ 的过程与运行 $W(v, u_1)$ 完全相同。由 (a) 它必返回 $v$；因假设无任何运行成功，$W(v,u_1)$ 必从 $u_1$ 首次返回 $v$。于是下一步为 $v\to\text{next}_v(u_1)=u_2$，启动 $W(v,u_2)$ 并必从 $u_2$ 首次返回 $v$。对 $j=1,\dots,r$ 归纳即得全部 excursion 按序完成；从 $u_r$ 返回 $v$ 后，下一步走 $v\to\text{next}_v(u_r)=u$。`,
                String.raw`**(d) 设 $G$ 含简单环 $v_0,v_1,\dots,v_{k-1},v_0$（$k\ge 3$），反设无运行成功，证 $W(v_0,v_1)$ 在首次返回 $v_0$ 前经过 $v_1\to v_2$**：$W(v_0,v_1)$ 首步从 $v_0$ 抵达 $v_1$。因环简单且 $k\ge 3$，$v_2\in N(v_1)\setminus\{v_0\}$，故在 $N(v_1)$ 从 $v_0$ 起的循环序 $v_0, u_1, \dots, u_r$ 中有 $v_2 = u_p$（$1\le p\le r$）。由 (c)，游走在离开 $v_1$ 走向 $v_0$ 前依次执行 excursion $W(v_1, u_1), \dots, W(v_1, u_{p-1})$，然后走 $v_1\to u_p = v_2$。断言这些先前的 excursion 均不会访问 $v_0$：若在某 $W(v_1, u_j)$（$j<p$）期间首次抵达 $v_0$，由于此时游走自离开 $v_1$ 走向 $u_j\ne v_0$ 后尚未返回 $v_1$，故不可能经由边 $v_1\to v_0$ 进入 $v_0$；于是 $W(v_0,v_1)$ 从非 $v_1$ 顶点首次返回 $v_0$，即 $W(v_0,v_1)$ 成功，与假设矛盾。因此 $W(v_0,v_1)$ 在首次返回 $v_0$ 前必走过 $v_1\to v_2$。`,
                String.raw`**(e) 沿环归纳导出矛盾，证有环必存在成功运行**：对 $i=1,2,\dots,k-1$ 归纳证明如下不变式：游走 $W(v_0,v_1)$ 依次经过 $v_0\to v_1, v_1\to v_2, \dots, v_{i-1}\to v_i$，且在刚走过 $v_{i-1}\to v_i$ 的时刻，对所有 $0 \le t \le i-1$，游走自走过 $v_t\to v_{t+1}$ 以来均尚未返回过 $v_t$。
- 基例 $i=1$：刚走过 $v_0\to v_1$，尚未返回 $v_0$。
- 归纳步：假设刚走过 $v_{i-1}\to v_i$ 时不变式成立。因环简单且 $k\ge 3$，$v_{i+1}\in N(v_i)\setminus\{v_{i-1}\}$（$i=k-1$ 时 $v_k=v_0\ne v_{k-2}$）。由 (c)，游走从 $v_i$ 依次完成早于 $v_{i+1}$ 的 excursion $W(v_i, w_1), \dots, W(v_i, w_{q-1})$ 后走 $v_i\to v_{i+1}$。反设在某 $W(v_i, w_j)$（$j<q$）期间访问了 $\{v_0,\dots,v_{i-1}\}$，取最先被访问的顶点 $v_t$（$0\le t\le i-1$）。此刻嵌套的运行 $W(v_t, v_{t+1})$ 首次返回 $v_t$：
  - 若 $t \le i-2$：因 $v_{t+1}\in\{v_0,\dots,v_{i-1}\}$ 且 $v_t$ 是该集合中首个被访问的点，前一步顶点不可能是 $v_{t+1}$；
  - 若 $t = i-1$：$v_{t+1}=v_i$，而 $W(v_i, w_j)$ 离开 $v_i$ 时走的是 $w_j\ne v_{i-1}$ 且尚未返回 $v_i$，故也不可能经由 $v_i\to v_{i-1}$ 进入 $v_{i-1}$。
  两种情形均表明 $W(v_t, v_{t+1})$ 从非 $v_{t+1}$ 顶点首次返回 $v_t$，即 $W(v_t, v_{t+1})$ 成功，矛盾。因此前 $q-1$ 个 excursion 均不访问 $\{v_0,\dots,v_{i-1}\}$，游走继续经过 $v_i\to v_{i+1}$，不变式保持至 $i+1$。
- **导出矛盾**：取 $i=k-1$，游走在从未返回 $v_0$ 的状态下经过边 $v_{k-1}\to v_k = v_0$，即 $W(v_0,v_1)$ 首次返回 $v_0$ 时来自 $v_{k-1}$。由 $k\ge 3$ 及简单性知 $v_{k-1}\ne v_1$，故 $W(v_0,v_1)$ 成功，与假设矛盾。因此若 $G$ 含简单环，必存在至少一个成功运行。`,
                String.raw`**(f) 证明 $\text{UCYCLE} \in \mathbf{L}$**：由 (b) 与 (e)，$G$ 含简单环当且仅当存在相邻有序对 $(s,t)$ 使 $W(s,t)$ 成功。设计两带图灵机：
1. 用两个 $O(\log n)$ 比特索引枚举全部相邻有序对 $(s,t)$；
2. 模拟 $W(s,t)$：在工作带上仅维护 $\text{prev}\leftarrow s$ 与 $\text{curr}\leftarrow t$（各占 $O(\log n)$ 比特）；
3. 当 $\text{curr}\ne s$ 时（由 (a) 必在 $\le 2m$ 步内停止）：扫描输入带求出 $\text{curr}$ 的所有邻居中严格大于 $\text{prev}$ 的最小编号（若不存在则取最小邻居编号），即算得 $w = \text{next}_{\text{curr}}(\text{prev})$（仅用 $O(\log n)$ 比特暂存当前最优候选）；更新 $\text{prev}\leftarrow\text{curr}$，$\text{curr}\leftarrow w$；
4. 当 $\text{curr} = s$ 时，若 $\text{prev}\ne t$ 则接受；若遍历全部 $(s,t)$ 均无成功运行则拒绝。
工作带仅保存常数个顶点编号，空间复杂度为 $O(\log n) = O(\log N)$，故 $\text{UCYCLE}\in\mathbf{L}$。`
              ],
              answer: String.raw`无向图含简单环等价于存在成功的循环邻接游走 $W(s,t)$，可在 $O(\log N)$ 确定性空间内判定，故 $\text{UCYCLE}\in\mathbf{L}$。`
            },
            refs: [{ label: "PS8 Q5 原题", path: "../data/CSC4010/site/ps_tutorials/PS8.pdf" }]
          }
        ]
      },

      /* =======================================================================
       * MODULE 5 — Sublogarithmic Space, 2DFAs, DFAs & Pumping Lemma + PS9 (L22–L23)
       * ======================================================================= */
      {
        id: "4010-sublog-dfa",
        title: "Module 5 · 次对数空间、2DFA/DFA、泵引理与 PS9 全题解答",
        subtitle: "L22–L23 + PS9（BB 独有·无官方解答）· Quiz 4 核心模块",
        priority: "quiz4",
        tags: ["Quiz 4", "必考", "PS9", "次对数空间与DFA"],
        weightHint: "极高 · 次对数空间坍塌、2DFA=DFA 与 PS9 三题为重点",
        summary: String.raw`在次对数空间区域中，$\text{SPACE}(\log\log n)$ 可判定非正则语言 $\text{Count}$，而一旦空间界严格低于 $\log\log n$（即 $s(n)=o(\log\log n)$），复杂度类坍塌为常数空间 $\text{SPACE}(1) = \text{2DFA} = \text{DFA} = \text{Regular}$。本模块完整梳理 L22–L23 的定理证明，并给出 PS9 全部 3 道题的解答。`,
        refs: [
          { label: "L22 Sublog Space", path: "../data/CSC4010/site/lectures/CSC4010_Lecture22.pdf" },
          { label: "L23 Constant Space & DFA", path: "../data/CSC4010/site/lectures/CSC4010_Lecture23.pdf" },
          { label: "L23 (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture23(Annotated).pdf" },
          { label: "PS9 原题 (BB 独有·无官解)", path: "../data/CSC4010/bb/PS9.pdf" }
        ],
        concepts: [
          {
            id: "4010-sublog-space",
            title: "Inc ∈ L、Count ∈ SPACE(log log n) 与次双对数空间坍塌定理",
            enTerm: "Sublogarithmic Space & SPACE(o(log log n)) = SPACE(1)",
            importance: "core",
            explanation: String.raw`**1. 两个关键语言：$\text{Inc}\in\mathbf{L}$ 与 $\text{Count}\in\text{SPACE}(\log\log n)$（L22）**
- **$\text{Inc} = \{x01^k \# x10^k : x\in\{0,1\}^*, k\ge 0\} \in \mathbf{L}$**：判断后串是否为前串的二进制加 $1$。使用 $O(\log n)$ 比特位置计数器检验两串等长、定位右侧 $01^k / 10^k$ 翻转边界，并逐位比对前缀 $x$ 相等即可。
- **$\text{Count} = \{0^k \# 0^{k-1}1 \# 0^{k-2}10 \# \cdots \# 1^k : k \ge 1\} \in \text{SPACE}(\log\log n)$**：
  - 合法串包含 $2^k$ 个长 $k$ 的块，总长度 $n = 2^k(k+1)-1 = \Theta(k\cdot 2^k)$，故块宽仅 $k = \Theta(\log n)$。
  - **确保任意输入（含非法输入如 $0^{n/2}\#1^{n/2}$）均不超过 $O(\log\log n)$ 空间的算法**：不先统计第一块长度，而是按从右往左第 $i = 1, 2, 3, \dots$ 位逐轮扫描整条输入。第 $i$ 轮仅占用 $O(\log i)$ 空间保存 $i$，检查所有块的末 $i$ 位是否从 $0^i$ 起逐块加 $1\pmod{2^i}$ 并以 $1^i$ 结尾（即第 $i$ 位恰在低 $i-1$ 位全为 $1$ 时翻转）。一旦失配立即拒绝；只有通过第 $i$ 轮（意味着输入至少完成了 $2^i$ 个块的计数，强制 $n \ge 2^i \implies i \le \log_2 n$）才将 $i$ 递增至 $i+1$。由此在所有长度 $n$ 的输入上，工作空间严格为 $O(\log i) = O(\log\log n)$。

**2. 次双对数空间坍塌定理（L22–L23）**
- **陈述**：对任意满足 $s(n) = o(\log\log n)$ 的函数，均有 $\text{SPACE}(s(n)) = \text{SPACE}(1)$。
- **证明（最短超限输入 + 交叉序列裁剪）**：
  1. 反设判定器 $M$ 的最坏空间 $s_M(n) = o(\log\log n)$ 无界。对任意大的达到值 $k$，取使 $M$ 访问至少 $k$ 格工作带的**最短输入** $w$，记 $n=|w|$（故 $k\le s_M(n)$，且对一切 $|w'|<n$ 访问格数均 $<k$）。
  2. 考察 $M$ 在 $w$ 上直至**首次触及第 $k$ 格工作带**前的计算前缀，设该瞬间输入磁头位于位置 $p\in[1,n]$。在此前缀内，工作构型（状态 + $k$ 格工作带内容 + 工作磁头位置）总数至多为 $C(k) = |Q|\cdot|\Gamma|^k\cdot k = 2^{O(k)}$。
  3. 对每个输入格边界 $i\in\{0,1,\dots,n\}$，定义**交叉序列 $X_i$** 为输入磁头历次跨过边界 $i$ 时的工作构型及方向序列。因 $M$ 为判定器绝不循环，同一构型同向跨过同一边界至多一次，故 $|X_i| \le 2C(k)$。
  4. 所有可能的交叉序列总数至多为 $(C(k)+1)^{2C(k)} = 2^{2^{O(k)}}$。
  5. 位置 $p$ 左侧或右侧中较长的一侧至少包含 $\lceil n/2\rceil$ 个边界。若 $n/2 > 2^{2^{O(k)}}$，由鸽巢原理，该侧存在两个不同边界 $i<j$ 满足 $X_i = X_j$。删去两边界之间的子串得到严格更短的输入 $w' = w_{1..i}w_{j+1..n}$（$|w'|<n$），$M$ 在 $w'$ 上保留了 $p$ 所在一侧的全部交互历史并依然访问到第 $k$ 格工作带，与 $w$ 的最短性矛盾。
  6. 因此必有 $n/2 \le 2^{2^{O(k)}} \implies k = \Omega(\log\log n)$，与 $k\le s_M(n)=o(\log\log n)$ 在 $k$ 充分大时矛盾。故 $s_M(n)=O(1)$。`,
            formulas: [
              {
                label: "次对数空间分离与坍塌",
                latex: String.raw`\text{SPACE}(o(\log\log n)) = \text{SPACE}(1) \subsetneq \text{SPACE}(\log\log n) \ni \text{Count}`,
                note: String.raw`交叉序列总数 $2^{2^{O(k)}}$ 取两次对数决定了 $\log\log n$ 这一精确临界阈值。`
              }
            ],
            pitfalls: [
              String.raw`选取重复交叉序列边界 $i<j$ 时必须在位置 $p$ 的**同一侧**进行，否则删除 $w_{i+1..j}$ 可能移除首次触及第 $k$ 格工作带的计算事件本身。`,
              String.raw`因 $\text{Count}$ 非正则（$\notin\text{SPACE}(1)$），故 $\text{SPACE}(1)\subsetneq\text{SPACE}(\log\log n)$ 为严格包含，注意区分 $o(\log\log n)$ 与 $O(\log\log n)$。`
            ]
          },
          {
            id: "4010-2dfa-dfa",
            title: "常数空间与有限自动机的等价链：SPACE(1) = 2DFA = DFA = Regular",
            enTerm: "SPACE(1) = 2DFA = DFA = Regular Languages",
            importance: "core",
            explanation: String.raw`**1. 自动机定义（L23 与 PS9 Overview）**
- **DFA（确定性有限自动机）**：五元组 $M=(Q, \Sigma, \delta, q_0, F)$，单向从左到右逐符号读取，$\delta: Q\times\Sigma\to Q$，读完输入后状态属于 $F$ 则接受（接受空串 $\varepsilon \iff q_0\in F$）。存在 DFA 判定的语言称为**正则语言（Regular Language）**。
- **2DFA（双向确定性有限自动机）**：六元组 $M=(Q,\Sigma,\delta, q_0, q_{\text{acc}}, q_{\text{rej}})$，仅有只读输入带（内容 $\vdash w \dashv$）而**无工作带**。磁头起于 $\vdash$ 且状态为 $q_0$，$\delta:(Q\setminus\{q_{\text{acc}},q_{\text{rej}}\})\times(\Sigma\cup\{\vdash,\dashv\})\to Q\times\{L,R\}$，约定在 $\vdash$ 上必右移、在 $\dashv$ 上必左移。

**2. 两大等价定理（L23）**
- **定理 1（$\text{SPACE}(1) = \text{2DFA}$）**：若两带机 $M$ 仅用常数 $c$ 格工作带，则工作带构型总数 $|Q|\cdot|\Gamma|^c\cdot c = O(1)$ 为有限常数。将其全部吸收进 2DFA 的有限状态集（对不移动输入磁头的连续工作带步直接预计算至下次移动输入磁头或停机），即得等价 2DFA；反之 2DFA 本身即工作空间为 $0$ 的 $\text{SPACE}(1)$ 机器。
- **定理 2（$\text{2DFA} = \text{DFA}$，Shepherdson 1959 转移表构造）**：任意 2DFA $M$ 均可由单向 DFA 模拟。对每个已读前缀 $u\in\Sigma^*$，定义其有限摘要状态 $(r_u, T_u)$：
  1. $r_u \in Q\cup\{\text{acc},\text{rej},\text{loop}\}$：表示 $M$ 从 $(\vdash, q_0)$ 出发首次向右离开 $\vdash u$ 时的状态（或在内部停机/循环）；
  2. $T_u : Q \to Q\cup\{\text{acc},\text{rej},\text{loop}\}$：对每个状态 $q\in Q$，记录 $M$ 以状态 $q$ 从右侧重新进入 $\vdash u$ 最右端后，下一次向右离开 $\vdash u$ 时的状态（或在内部停机/循环）。
  所有可能状态对 $(r_u, T_u)$ 的总数至多为 $(|Q|+3)^{|Q|+1} = O(1)$。读入下一符号 $a\in\Sigma$ 时，仅凭 $(r_u, T_u)$ 与 $\delta(\cdot,a)$ 即可唯一递推算出 $(r_{ua}, T_{ua})$（每次磁头在 $a$ 处左移进入 $u$ 时直接查表 $T_u$，若在 $a$ 上重复访问同一状态则判为 $\text{loop}$）。最后对 $\dashv$ 应用同样更新并检验是否抵达 $\text{acc}$。

**3. 正反对比实例（L23）**
$L_1 = \{0^m 1^n \mid m,n\ge 0\}$ 可被 3 状态 DFA 判定；$L_2 = \{0^n 1^n \mid n\ge 0\}$ 不可被任何 DFA（从而也不可被任何 2DFA 或 $o(\log\log n)$ 空间图灵机）判定。`,
            formulas: [
              {
                label: "常数空间与自动机等价链",
                latex: String.raw`\text{Regular} = \text{DFA} = \text{2DFA} = \text{SPACE}(1) = \text{SPACE}\big(o(\log\log n)\big)`,
                note: String.raw`推论：若用泵引理证得语言 $A$ 非正则，则同时证明了 $A \notin \text{SPACE}(o(\log\log n))$。`
              }
            ],
            pitfalls: [
              String.raw`允许双向读取输入带并不增加 2DFA 的识别能力：因为输入带只读且无工作带，机器无法在输入带上做标记或记录无界计数，故无法判定 $\{0^n 1^n\}$。`,
              String.raw`2DFA 的边界约定：在左端标记 $\vdash$ 上只允许右移 $R$，在右端标记 $\dashv$ 上只允许左移 $L$。`
            ]
          },
          {
            id: "4010-ps9-pumping",
            title: "PS9 Q1 & Q2 完整解答：正则语言泵引理证明与两类非正则证明",
            enTerm: "PS9 Q1 (Pumping Lemma Proof) & Q2 (0^n 1^n and SQUARE)",
            importance: "core",
            explanation: String.raw`使用泵引理反证语言 $A$ 非正则时，必须严格遵守逆否命题的**四步量词顺序**：
1. 任给任意泵长度 $p \ge 1$（全称量词，不得人为固定具体数值）；
2. 构造一个依赖 $p$ 的字符串 $w \in A$ 且验证 $|w| \ge p$（存在量词，由证明者选择）；
3. 任取任意满足 $|xy|\le p$ 且 $|y|\ge 1$ 的分解 $w = xyz$（全称量词，必须覆盖全部合法分解）；
4. 选取某个整数 $i \ge 0$（常用 $i=2$ 或 $i=0$），证明 $xy^i z \notin A$，导出矛盾。`,
            pitfalls: [
              String.raw`常见逻辑错误包括自行指定具体常数 $p$ 或自行规定 $x, y, z$ 的具体划分；在全称量词步骤上必须保持参数任意性。`,
              String.raw`合理选择 $w$ 的结构以充分利用 $|xy|\le p$ 约束：例如对 $\{0^n 1^n\}$ 选 $w=0^p 1^p$ 可强制 $y$ 仅含 $0$，而若错选 $0^{\lfloor p/2\rfloor}1^{\lfloor p/2\rfloor}$ 则无法排除 $y$ 跨越 $0$ 与 $1$ 的情形。`
            ],
            workedExamples: [
              {
                title: "PS9 Q1 完整解答：证明正则语言泵引理 (Pumping Lemma)",
                problem: String.raw`Prove that if $A \subseteq \Sigma^*$ is regular, then there exists an integer $p \ge 1$ such that every $w \in A$ with $|w| \ge p$ can be written as $w = xyz$ satisfying $|xy| \le p$, $|y| \ge 1$, and $xy^i z \in A$ for every integer $i \ge 0$.`,
                steps: [
                  String.raw`**1. 选取泵长度 $p$**：因 $A$ 正则，存在判定 $A$ 的 DFA $M=(Q, \Sigma, \delta, q_0, F)$。令 $p = |Q|$（由于 $q_0\in Q$，故 $p\ge 1$）。`,
                  String.raw`**2. 记录前 $p+1$ 个前缀的状态**：任取 $w = a_1 a_2 \cdots a_n \in A$ 满足 $n=|w|\ge p$。定义状态序列 $r_0, r_1, \dots, r_n \in Q$ 为 $r_0 = q_0$ 且 $r_m = \delta(r_{m-1}, a_m)$（$1\le m\le n$）。由 $w\in A$ 知 $r_n \in F$。`,
                  String.raw`**3. 鸽巢原理**：考察前 $p+1$ 个状态 $r_0, r_1, \dots, r_p$。因共有 $p+1$ 个下标而 $|Q|=p$，由鸽巢原理必存在 $0 \le j < k \le p$ 使 $r_j = r_k$。`,
                  String.raw`**4. 构造分解 $w = xyz$**：令 $x = a_1\cdots a_j$（$j=0$ 时 $x=\varepsilon$）、$y = a_{j+1}\cdots a_k$、$z = a_{k+1}\cdots a_n$。`,
                  String.raw`**5. 验证三条性质**：
1. $|xy| = k \le p$；
2. $|y| = k - j \ge 1$（由 $j < k$）；
3. 对任意 $i \ge 0$：$M$ 读完 $x$ 后处于 $r_j$；从 $r_j$ 读入 $y$ 回到 $r_k = r_j$。对 $i$ 归纳可知读完 $xy^i$ 后状态恒为 $r_j = r_k$（$i=0$ 时 $xy^0=x$ 亦成立），再读完 $z$ 必抵达 $r_n\in F$，故 $xy^i z \in A$。`
                ],
                answer: String.raw`取 $p = |Q|$，对前缀状态序列 $r_0,\dots,r_p$ 应用鸽巢原理即证得泵引理。`
              },
              {
                title: "PS9 Q2(a) & (b) 完整解答：证明 {0^n 1^n} 与 SQUARE 非正则",
                problem: String.raw`Use the pumping lemma to prove that neither (a) $A_1 = \{0^n 1^n \mid n \ge 0\}$ nor (b) $\text{SQUARE} = \{0^{n^2} \mid n \ge 0\}$ is regular.`,
                steps: [
                  String.raw`**(a) 证明 $A_1 = \{0^n 1^n \mid n \ge 0\}$ 非正则**：反设 $A_1$ 正则，记泵长度为 $p\ge 1$。选取 $w = 0^p 1^p \in A_1$，满足 $|w|=2p\ge p$。任取满足 $|xy|\le p$ 且 $|y|\ge 1$ 的分解 $w=xyz$。因 $w$ 的前 $p$ 个符号全为 $0$ 且 $|xy|\le p$，必有 $y = 0^k$，其中 $k=|y|\ge 1$。取 $i=2$（或 $i=0$），得 $xy^2 z = 0^{p+k} 1^p$。因 $k\ge 1$，$p+k\neq p$，故 $xy^2 z\notin A_1$，矛盾。因此 $A_1$ 非正则。`,
                  String.raw`**(b) 证明 $\text{SQUARE} = \{0^{n^2} \mid n \ge 0\}$ 非正则**：反设 $\text{SQUARE}$ 正则，记泵长度为 $p\ge 1$。选取 $w = 0^{p^2}\in\text{SQUARE}$，满足 $|w|=p^2\ge p$。任取满足 $|xy|\le p$ 且 $|y|\ge 1$ 的分解 $w=xyz$。因 $w$ 全由 $0$ 构成，故 $y=0^k$ 且 $1\le k=|y|\le|xy|\le p$。取 $i=2$，则 $xy^2 z = 0^{p^2+k}$，其长度满足：
$$p^2 < p^2 + 1 \le p^2 + k \le p^2 + p < p^2 + 2p + 1 = (p+1)^2.$$
由于相邻完全平方数 $p^2$ 与 $(p+1)^2$ 之间不存在完全平方数，故 $p^2+k$ 非完全平方数，$xy^2 z\notin\text{SQUARE}$，矛盾。因此 $\text{SQUARE}$ 非正则。`
                ],
                answer: String.raw`两者均严格遵循泵引理逆否命题结构导出矛盾，证毕。`
              }
            ],
            refs: [{ label: "PS9 Q1–Q2 原题", path: "../data/CSC4010/bb/PS9.pdf" }]
          },
          {
            id: "4010-ps9-dfa-equiv",
            title: "PS9 Q3 完整解答：双 DFA 等价性判定界 |w| ≤ n² - 1",
            enTerm: "PS9 Q3 — DFA Equivalence via Product Automaton",
            importance: "core",
            explanation: String.raw`两台各具 $n$ 个状态的 DFA 若在所有长度不超过 $n^2-1$ 的字符串上接受性一致，则它们识别的语言必然完全相同。证明通过**乘积自动机（Product Construction）**构造对称差语言 $L(M_1)\triangle L(M_2)$ 的 DFA，再利用最短接受串不含重复状态的性质得出长度上界。`,
            workedExample: {
              title: "PS9 Q3 完整解答：证明两台 n-状态 DFA 在 |w| ≤ n²-1 上一致则 L(M₁) = L(M₂)",
              problem: String.raw`Let $M_1, M_2$ be DFAs over $\Sigma$, each with $n$ states. Suppose for every $w\in\Sigma^*$ with $|w| \le n^2 - 1$, $M_1$ and $M_2$ either both accept $w$ or both reject $w$. Prove that $L(M_1) = L(M_2)$.`,
              steps: [
                String.raw`**1. 转为逆否命题**：假设 $L(M_1) \ne L(M_2)$，只需证明存在区分串 $w\in L(M_1)\triangle L(M_2)$ 满足 $|w|\le n^2-1$。`,
                String.raw`**2. 构造对称差乘积 DFA $M$**：设 $M_1=(Q_1,\Sigma,\delta_1,q_{0,1},F_1)$，$M_2=(Q_2,\Sigma,\delta_2,q_{0,2},F_2)$，其中 $|Q_1|=|Q_2|=n$。定义 $M = (Q, \Sigma, \delta, q_0, F)$：
- $Q = Q_1 \times Q_2$，故 $|Q| = n^2$；
- $q_0 = (q_{0,1}, q_{0,2})$；
- $\delta((p,q), a) = (\delta_1(p,a), \delta_2(q,a))$；
- $F = \big(F_1 \times (Q_2\setminus F_2)\big) \cup \big((Q_1\setminus F_1) \times F_2\big)$。
对任意 $x\in\Sigma^*$，$M$ 读完 $x$ 抵达 $(\delta_1^*(q_{0,1},x), \delta_2^*(q_{0,2},x))$，从而 $L(M) = L(M_1)\triangle L(M_2)$。`,
                String.raw`**3. 取最短区分串**：因 $L(M_1)\ne L(M_2)$，故 $L(M)\ne\emptyset$。取 $L(M)$ 中长度最短的串 $w = a_1\cdots a_\ell$（$\ell = |w|$），记经过的 $\ell+1$ 个状态为 $s_0, s_1, \dots, s_\ell$（$s_0=q_0, s_\ell\in F$）。`,
                String.raw`**4. 状态互异性论证**：若存在 $0 \le i < j \le \ell$ 使 $s_i = s_j$，则删去中间子串得更短的串 $w' = a_1\cdots a_i a_{j+1}\cdots a_\ell$，其终点状态仍为 $s_\ell\in F$，即 $w'\in L(M)$ 且 $|w'|<|w|$，与 $w$ 的最短性矛盾。`,
                String.raw`**5. 状态数上界**：$\ell+1$ 个互异状态均位于大小 $n^2$ 的集合 $Q$ 中，故 $\ell+1 \le n^2 \implies |w| = \ell \le n^2-1$。取逆否命题得证。`
              ],
              answer: String.raw`对称差乘积 DFA 具有 $n^2$ 个状态，其最短接受串无重复状态，故长度必不超过 $n^2-1$。`
            },
            refs: [{ label: "PS9 Q3 原题", path: "../data/CSC4010/bb/PS9.pdf" }]
          }
        ]
      },

      /* =======================================================================
       * MODULE 6 — Cryptography I (L24 Transcribed) & Late Schedule (L25–L28)
       * ======================================================================= */
      {
        id: "4010-crypto-l24",
        title: "Module 6 · 密码学 I–III（L24, L25, L27）与 L26 全学期串讲",
        subtitle: "L24 随机验证与素数指纹 · L25 OTP 与 Shannon 定理 · L26 全课回顾 · L27 快速模幂与 Diffie-Hellman（L28 不考）",
        priority: "must",
        tags: ["必考", "L24–L27密码学", "密码学与随机验证"],
        weightHint: "极高 · Final 必考新增模块（覆盖 L24–L27 全部讲义；12/18 公告明确排除 L28）",
        summary: String.raw`课程官网已完整发布期末范围内全部讲义（L24–L27；12 月 18 日 Blackboard 公告明确说明 **Final 覆盖 L1–L27，排除 L28**）。本模块系统整理 **L24（Freivalds 算法与随机素数文件指纹）**、**L25（信息论安全 vs. 计算安全、One-Time Pad、Caesar 密码与 Shannon 定理）**、**L27（平均情况困难性、NP-intermediate、快速模幂、离散对数、Diffie-Hellman 密钥交换与 Shor/PQC）** 以及 **L26（L1–L23 全学期补课串讲索引）**。`,
        refs: [
          { label: "L24 Crypto I (Lecture24.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture24.pdf" },
          { label: "L25 Crypto II (Lecture25.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture25.pdf" },
          { label: "L26 Full-Course Review (Lecture26.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture26.pdf" },
          { label: "L27 Crypto III (Lecture27.pdf)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture27.pdf" },
          { label: "L27 Crypto III (Annotated)", path: "../data/CSC4010/site/lectures/CSC4010_Lecture27(Annotated).pdf" }
        ],
        concepts: [
          {
            id: "4010-crypto-goals",
            title: "密码学三大核心目标与随机验证双主线 (L24 p.2–4, p.23)",
            enTerm: "Core Goals of Cryptography & Randomized Spot-Checking",
            importance: "high",
            explanation: String.raw`**1. 密码学三大核心目标（L24 p.2–3）**
课程通过利用计算困难性（*"Using probably hard problems for our benefit"*）构造密码系统以实现三项基本性质：
1. **Authenticity（真实性/来源认证）**：确保数据确由特定实体（particular entity）生成。
2. **Integrity（完整性）**：确保数据未经不可察觉的篡改（undetectably altered）。
3. **Confidentiality（机密性）**：确保仅预期接收者（intended recipients）可读取内容。

**2. 随机抽检验证的两类问题（L24 p.4 & p.23）**
当验证方仅能使用极少的时间或空间校验外部不可信来源提供的结果时，随机化协议可显著超越确定性界限：
- **验证外部计算**：校验外部计算给出的矩阵乘积 $C = A\cdot B$（Freivalds 算法，$O(n^2)$ 时间）。
- **验证外部数据真实性**：借助极短指纹 $M$ 校验外部下载文件 $y$ 是否与原文件 $x$ 一致（随机素数指纹协议，$|M|=O(\log|x|)$ 比特）。`,
            table: {
              caption: "L24 p.6 矩阵乘法指数 ω 历史进展（讲义原表）",
              headers: ["时间复杂度指数 (n^ω)", "提出者与年份", "备注"],
              rows: [
                [String.raw`$\omega = 3$`, "经典算法 (Classical)", String.raw`$n\times m$ 乘 $m\times k$ 为 $O(nmk)$`],
                [String.raw`$\omega = 2.807355$`, "Strassen (1969)", "首个次立方算法"],
                [String.raw`$\omega = 2.522$`, "Schönhage (1981)", "—"],
                [String.raw`$\omega = 2.496$`, "Coppersmith–Winograd (1982)", "—"],
                [String.raw`$\omega = 2.37296 \to 2.37285$`, "Vassilevska (2011) / Le Gall (2014) / Alman–Williams (2020)", "—"],
                [String.raw`$\omega = 2.371866 \to 2.371552$`, "Duan–Wu–Zhou (2022) / Alman et al. (2025)", "最新已知上界"],
                [String.raw`$\omega = 9/4$ (tight)`, "讲义蓝色旁注：OpenAI (October 2026)", "L24 p.6 课堂旁注"]
              ]
            }
          },
          {
            id: "4010-freivalds",
            title: "Freivalds 随机矩阵乘法验证算法 (1977)（L24 p.7–11）",
            enTerm: "Freivalds' Algorithm for Matrix Multiplication Verification",
            importance: "core",
            explanation: String.raw`**1. 问题定义与朴素方案的局限（L24 p.7–9）**
给定三个 $n\times n$ 矩阵 $A, B, C$，目标是在 $O(n^2)$ 时间内判断 $A\cdot B \stackrel{?}{=} C$。
- **Attempt 1**：随机取 $(i,j)\in\{1,\dots,n\}^2$ 并验证 $A[i,\cdot]\cdot B[\cdot,j] = C[i,j]$。时间 $O(n)$，但若 $C$ 仅错 1 个元素，拒绝概率仅为 $1/n^2$。
- **Attempt 2**：独立重复 Attempt 1 共 $n$ 次。时间 $O(n^2)$，但若 $C$ 仅错 1 个元素，拒绝概率仅为 $1-(1-1/n^2)^n \approx 1/n \ll 1/2$。

**2. Freivalds 定理与算法（L24 p.10）**
- **定理**：存在 $O(n^2)$ 时间随机算法，满足：(1) 若 $A\cdot B = C$，以概率 $1$ 接受（单边错误）；(2) 若 $A\cdot B \ne C$，以至少 $1/2$ 的概率拒绝。
- **算法**：独立均匀抽取 $n$ 维向量 $r \in \{0,1\}^n$（每位等概率取 $0$ 或 $1$），依次计算 $v = B\cdot r$、$A\cdot v$ 与 $C\cdot r$；若 $A\cdot(B\cdot r) = C\cdot r$ 则接受，否则拒绝。
- **时间复杂度**：共执行 3 次 $n\times n$ 矩阵与 $n$ 维向量的乘法，严格耗时 $O(n^2)$。

**3. 概率放大（L24 p.7 问题：将拒绝率提升至 $\ge 9/10$）**
独立重复执行该算法 $t$ 次，当且仅当全部 $t$ 次均接受时输出接受。若 $AB=C$，仍以概率 $1$ 接受；若 $AB\ne C$，连续 $t$ 次误接受的概率至多为 $(1/2)^t$。令 $1 - (1/2)^t \ge 9/10 \iff 2^t \ge 10$，最小正整数解为 **$t = 4$**（拒绝概率 $\ge 15/16 = 0.9375 > 9/10$），总时间仍为 $O(4n^2) = O(n^2)$。`,
            formulas: [
              {
                label: "Freivalds 算法检验与放大界",
                latex: String.raw`A(Br) \stackrel{?}{=} Cr \;\;(r \in_R \{0,1\}^n), \qquad \Pr\big[A(Br) \ne Cr \mid AB \ne C\big] \ge \frac{1}{2}`,
                note: String.raw`独立重复 $t$ 次的误接受概率上界为 $2^{-t}$；达到拒绝率 $\ge 9/10$ 需 $t = \lceil\log_2 10\rceil = 4$ 次。`
              }
            ],
            pitfalls: [
              String.raw`计算顺序必须为 $A\cdot(B\cdot r)$ 而非 $(A\cdot B)\cdot r$；若先算 $A\cdot B$ 则时间退化为 $O(n^3)$。`,
              String.raw`**L24 p.7 讲义笔误**：p.7 将矩阵等式误写为 $A = B\cdot C$，后续 p.8–11 均更正为 $A\cdot B = C$。`
            ],
            workedExample: {
              title: "L24 p.11 留白证明补全：证明当 A·B ≠ C 时 Freivalds 算法拒绝概率 ≥ 1/2",
              problem: String.raw`Claim (Lecture 24, Page 11): If $A \cdot B \ne C$, then Freivalds' algorithm rejects with probability at least $1/2$.`,
              steps: [
                String.raw`**1. 定义差矩阵**：令 $D = A\cdot B - C$。算法误接受等价于 $A(Br) = Cr \iff D\cdot r = \mathbf{0}$。因 $A\cdot B\ne C$，$D$ 至少存在一个非零元素，记为 $D_{ij}\ne 0$。`,
                String.raw`**2. 展开第 $i$ 个分量**：事件 $D\cdot r = \mathbf{0}$ 蕴含第 $i$ 分量为零：
$$(D\cdot r)_i = D_{ij} r_j + \sum_{k \ne j} D_{ik} r_k = 0.$$`,
                String.raw`**3. 固定其余随机位（推迟决策）**：条件固定除 $r_j$ 外的全部 $n-1$ 个随机比特 $\{r_k : k\ne j\}$ 为任意确定值，记 $s = \sum_{k\ne j} D_{ik} r_k$。则 $(D\cdot r)_i = 0 \iff D_{ij} r_j = -s$。`,
                String.raw`**4. 线性方程唯一解论证**：因 $D_{ij}\ne 0$，方程 $D_{ij} r_j = -s$ 对 $r_j$ 至多存在唯一实数解 $r_j = -s/D_{ij}$，故在 $\{0,1\}$ 中至多有一个取值满足该等式。由于 $r_j$ 独立于 $\{r_k\}_{k\ne j}$ 且均匀取值于 $\{0,1\}$，得条件概率：
$$\Pr\left[(D\cdot r)_i = 0 \;\middle|\; \{r_k\}_{k\ne j}\right] \le \frac{1}{2}.$$`,
                String.raw`**5. 全概率公式**：对所有 $\{r_k\}_{k\ne j}$ 取期望得 $\Pr[D\cdot r = \mathbf{0}] \le \Pr[(D\cdot r)_i = 0] \le 1/2$，故拒绝概率 $\Pr[D\cdot r\ne\mathbf{0}] \ge 1/2$。`
              ],
              answer: String.raw`由非零元 $D_{ij}$ 的唯一解性与推迟决策论证，得 $\Pr[\text{reject}] \ge 1/2$。`
            }
          },
          {
            id: "4010-fingerprinting",
            title: "文件指纹协议：确定性鸽巢下界与随机素数指纹 (L24 p.12–22)",
            enTerm: "File Fingerprinting: Deterministic Lower Bound & Randomized Prime Protocol",
            importance: "core",
            explanation: String.raw`**1. 协议模型（L24 p.12–13）**
- Alice 持有 $n$ 比特原文件 $x\in\{0,1\}^n$，向 Bob 发送短指纹消息 $M$；
- 对手 Charlie 已知协议规范但不知道 Alice 本次发送的 $M$（及随机数），向 Bob 提供文件 $y$；
- Bob 根据 $(y, M)$ 判定 $x\stackrel{?}{=}y$，目标是在保证检测精度的前提下最小化 $|M|$。

**2. 确定性协议下界：$|M| \ge |x|$（L24 p.14–15）**
- Attempt 0（发送 $M = x\bmod 10$）：对手可选取任意满足 $y\equiv x\pmod{10}$ 且 $y\ne x$ 的文件使 Bob 误接受。
- **一般鸽巢下界**：若任意确定性协议满足 $|M| < |x| = n$，则可能指纹总数严格小于 $2^n$。由鸽巢原理，必存在两个不同文件 $x_1\ne x_2$ 产生相同指纹 $M_{\text{bad}}$。当 Bob 收到指纹 $M_{\text{bad}}$ 且下载文件 $x_1$ 时，无法区分原文件为 $x_1$ 或 $x_2$：若确定性接受，则在原文件为 $x_2$ 时误接受；若确定性拒绝，则在原文件为 $x_1$ 时误拒绝。故任何零错误确定性协议必满足 $|M|\ge |x|$。

**3. 随机素数指纹协议的构造演进（L24 p.16–20）**
- **Attempt 1**：Alice 从 $\{1,\dots,10\}$ 均匀选 $p$ 发送 $(p, x\bmod p)$。若对手构造 $|x-y|$ 为 $\text{lcm}(1,\dots,10)$ 的倍数，则 Bob 必然误接受。
- **Attempt 2**：Alice 从 $\{1,\dots,n\}$ 均匀选 $p$。因正整数的**因子总数**可随不同素因子个数呈指数级增长（$2^m$ 个因子），对手仍可使 $|x-y|$ 在 $\{1,\dots,n\}$ 内具有大量因子。
- **最终协议（Prime Fingerprinting，p.20）**：设 $n=|x|$（若 $|y|\ne|x|$ 则 Bob 直接拒绝）。Alice 从**前 $10n$ 个素数**中均匀随机选取素数 $p$，发送 $M = (p,\; x\bmod p)$；Bob 检验 $x\bmod p \equiv y\bmod p$ 成立则接受，否则拒绝。`,
            formulas: [
              {
                label: "随机素数指纹定理（L24 p.16, 21–22）",
                latex: String.raw`|M| = O(\log|x|), \qquad x = y \implies \Pr[\text{accept}] = 1, \qquad x \ne y \implies \Pr[\text{reject}] \ge 0.9`,
                note: String.raw`数论依据：(1) 第 $k$ 个素数 $p_k = O(k\log k)$；(2) 正整数 $|x-y|<2^n$ 至多有 $n-1$ 个互异素因子。`
              }
            ],
            pitfalls: [
              String.raw`**L24 p.15 讲义括号勘误**：第 15 页原文在 Bob 下载 $x_1$ 的情形下将括号误写为 “accept (wrong if $x=x_1$) or reject (wrong if $x=x_2$)”。正确表述应为：接受在原文件为 $x=x_2$ 时出错，拒绝在原文件为 $x=x_1$ 时出错。`,
              String.raw`采样集合必须限定为**素数**而非任意正整数：设 $|x-y|$ 含 $m$ 个互异素因子，则其普通因子数可达 $2^m$（指数级），而互异素因子数严格受限于 $m < n$（线性上界）。`
            ],
            workedExample: {
              title: "L24 p.21–22 留白证明补全：证明随机素数指纹满足 |M|=O(log|x|) 且拒绝概率 ≥ 0.9",
              problem: String.raw`Let $n = |x| = |y|$ with $x, y \in \{0,1\}^n$ interpreted as integers in $[0, 2^n-1]$. Alice picks $p$ uniformly at random from the first $10n$ primes and sends $M = (p, x\bmod p)$. Prove: (1) $|M| = O(\log n)$; (2) if $x \ne y$, Bob rejects with probability at least $0.9$.`,
              steps: [
                String.raw`**1. 指纹长度证明**：Alice 从前 $k = 10n$ 个素数中选 $p$。由素数定理（L24 p.21 给出），第 $k$ 个素数满足 $p_k = O(k\log k) = O(n\log n)$。因此 $p$ 与 $x\bmod p < p$ 的二进制表示长度均至多为 $O(\log p_k) = O(\log(n\log n)) = O(\log n) = O(\log|x|)$ 比特，故 $|M| = O(\log|x|)$。`,
                String.raw`**2. 误接受条件转化**：设 $x\ne y$ 且 $|x|=|y|=n$。将 $x,y$ 视为 $[0, 2^n-1]$ 中的整数，记正整数 $d = |x-y|$，则 $1 \le d < 2^n$。Bob 误接受当且仅当 $x\equiv y\pmod p$，即素数 $p$ 整除 $d$。`,
                String.raw`**3. 互异素因子个数上界**：设 $d$ 共有 $m$ 个互异素因子 $q_1, q_2, \dots, q_m$。由于每个素数 $q_r \ge 2$，有：
$$2^m \le q_1 q_2 \cdots q_m \le d < 2^n \implies m < n \quad (\text{即 } m \le n - 1).$$`,
                String.raw`**4. 拒绝概率下界**：在前 $10n$ 个素数中，至多有 $m < n$ 个素数能整除 $d$。因为 Alice 在这 $10n$ 个素数中均匀随机选取 $p$（且与对手选择 $y$ 独立），误接受概率为：
$$\Pr[\text{Bob accepts}] = \Pr\big[p \mid |x-y|\big] \le \frac{m}{10n} < \frac{n}{10n} = 0.1.$$
从而拒绝概率 $\Pr[\text{Bob rejects}] = 1 - \Pr[\text{Bob accepts}] > 0.9$。`
              ],
              answer: String.raw`指纹长度压缩至 $O(\log|x|)$，且对任意篡改 $y\ne x$ 的拒绝概率严格大于 $0.9$。`
            }
          },
          {
            id: "4010-crypto-l25",
            title: "L25 Crypto II：信息论安全 vs. 计算安全、One-Time Pad、Caesar 密码与 Shannon 定理",
            enTerm: "Information-Theoretic vs. Computational Security, OTP, Caesar Cipher & Shannon's Theorem",
            importance: "core",
            explanation: String.raw`**1. 通信安全模型与两类安全性（L25 p.14–17）**
Alice 与 Bob 通过公共信道通信，窃听者 Charlie 可以截获信道上全部密文；核心目标是在 Charlie 监听下保证消息的**机密性（Confidentiality）**。课程区分两种安全定义：
1. **信息论安全 / 无条件安全（Information-Theoretic / Unconditional Security）**：即便 Charlie 拥有**无限计算能力（unbounded computation）**，也无法从密文中获知关于明文的任何信息。
2. **计算安全 / 条件安全（Computational / Conditional Security）**：只要 Charlie 无法高效求解某个（被猜想为）计算困难的问题（例如大整数分解 / RSA、离散对数），他就无法获取明文信息。

**2. 一次一密（One-Time Pad, OTP）（L25 p.18–20）**
- **协议（26 字母表 $\mathbb{Z}_{26}$）**：Alice 与 Bob 预先共享一段**均匀随机**的秘密密钥 $k = k_1 k_2 \cdots k_\ell$（满足 $\ell \ge |m|$）。
  - **加密**：逐字符计算 $c_i = (m_i + k_i) \bmod 26$；
  - **解密**：逐字符计算 $m_i = (c_i - k_i) \bmod 26$。
- **单次使用安全性**：因为每个 $k_i$ 独立均匀取自 $\{0,\dots,25\}$，任意固定明文 $m$ 对应的密文 $c$ 在 $\{0,\dots,25\}^{|m|}$ 上呈**完全均匀分布**——任意合法密文与任意同长明文均相容，故达到**信息论（完美）安全**。
- **密钥复用攻击（Key Reuse Attack，L25 p.19–20）**：若用同一密钥 $k$ 加密两条明文 $m, m'$ 得密文 $c = (m+k)\bmod 26$ 与 $c' = (m'+k)\bmod 26$，窃听者只需相减即可完全消去密钥：
$$c - c' \equiv (m + k) - (m' + k) \equiv m - m' \pmod{26}.$$
明文之差（及两段英文文本的统计相关性）立即泄露，彻底破坏保密性。

**3. Caesar 密码与频率分析（L25 p.20–21）**
- **本质**：Caesar 密码是 OTP 复用密钥的极端退化情形——仅选长度为 $1$ 的移位密钥 $k\in\mathbb{Z}_{26}$ 并对明文中的**每一个字符**重复使用：$c_i = (m_i + k)\bmod 26$。
- **攻破方法**：单表移位完全保留字母的相对出现频率。统计密文中最高频字母并与英语最高频字母（如 `e`）对齐即可直接恢复移位量 $k$（频率分析，Frequency Analysis）。

**4. OTP 优缺点与 Shannon 定理（L25 p.21–22）**
- **优点**：实现无条件的**信息论安全**。
- **两大缺陷**：(1) 绝不能复用密钥（否则泄露 $m-m'$）；(2) Alice 与 Bob 必须**事先通过安全信道共享**至少与明文等长的随机密钥。
- **Shannon 定理（Shannon's Theorem）**：任何实现**信息论安全**的加密方案，都必然要求通信双方事先共享一段与待加密消息**至少等长**的随机密钥（$|k| \ge |m|$）。由于现实互联网通信无法提前面对面交换海量密钥，该定理直接引出了 L27 的**计算安全**与**公钥密钥交换**。`,
            formulas: [
              {
                label: "OTP 加解密、密钥复用泄露与 Shannon 下界",
                latex: String.raw`c_i = (m_i + k_i) \bmod 26,\quad m_i = (c_i - k_i) \bmod 26;\qquad c - c' \equiv m - m' \pmod{26};\qquad |k| \ge |m|`,
                note: String.raw`L25 前半部分（p.2–13）同时完整复盘了 L24 的素数文件指纹协议，并补充了“发送多个独立素数 $p_1, p_2, \dots$ 进行误差放大”的说明。`
              }
            ],
            table: {
              caption: "信息论安全 vs. 计算安全对比（L25）",
              headers: ["维度", "信息论安全 (Unconditional)", "计算安全 (Conditional)"],
              rows: [
                ["对手算力假设", "无限制（可运行任意时间）", "受限于多项式时间 / 高效算法"],
                ["代表体制", "One-Time Pad（单次使用）", "Diffie-Hellman、RSA、后量子密码 PQC"],
                ["密钥前提", "须事先共享等长随机密钥（$|k|\\ge|m|$，Shannon 定理）", "可在公开信道协商短密钥，依赖计算困难猜想"]
              ]
            },
            pitfalls: [
              String.raw`OTP 只有在密钥**真随机、至少与明文等长、且严格只使用一次**三个条件同时满足时才具备信息论安全；一旦复用，做差 $c-c'\equiv m-m'\pmod{26}$ 立即消去密钥。`,
              String.raw`Caesar 密码并非独立的新加密思想，在 L25 中被明确刻画为“反复复用 1 字符密钥的退化 OTP”。`
            ]
          },
          {
            id: "4010-crypto-l27",
            title: "L27 Crypto III：平均困难性、快速模幂、离散对数、Diffie-Hellman 与 PQC",
            enTerm: "Average-Case Hardness, Fast Modular Exponentiation, Discrete Log & Diffie-Hellman (1976)",
            importance: "core",
            explanation: String.raw`**1. 密码学需要怎样的“困难问题”？（L27 p.4–5）**
- **最坏情况 vs. 平均情况**：$\mathbf{NP}$-完全问题（3SAT、3COL、VC、Clique、MaxIS）刻画的是**最坏情况困难（worst-case hardness）**，但密码协议需要**平均情况困难（hard-on-average）**——即随机生成的实例以压倒性概率仍然难以求解。
- **$\mathbf{P}\ne\mathbf{NP}$ 世界中的 $\mathbf{NP}$-intermediate**：若 $\mathbf{P}\ne\mathbf{NP}$，则 $\mathbf{NP}$ 中存在既不属于 $\mathbf{P}$ 也不属于 $\mathbf{NP}$-完全的中间类 **NP-intermediate**。被猜想位于该类且支撑现代密码学的核心问题包括 **Discrete Log（离散对数）** 与 **Factoring（大整数分解）**（课堂批注亦提及 Graph Isomorphism，已知拟多项式时间 $n^{O(\log\log n)}$）。

**2. 快速模幂算法（Fast Modular Exponentiation，L27 p.6–7）**
给定大整数 $a, b, n$，计算 $a^b \bmod n$：
- **朴素连乘**：执行 $b-1$ 次乘法，耗时 $\Theta(b)$，关于输入比特长度 $L = O(\log a + \log b + \log n)$ 是**指数时间**（$b \approx 2^{\log b}$）。
- **反复平方（Repeated Squaring）**：每步先将底数模 $n$ 化简；若指数 $b$ 为偶数则化为 $(a^2 \bmod n)^{b/2}\bmod n$，若 $b$ 为奇数则拆出一项底数化为 $a\cdot (a^2\bmod n)^{(b-1)/2}\bmod n$。指数每次减半，总运算次数为 **$O(\log b)$**，关于输入比特长度为**多项式（线性）时间**。

**3. 模运算的可逆性对比、生成元与离散对数猜想（L27 p.8–9）**
设素数 $p$ 与 $g$ 公开，秘密整数为 $i$：
- **模加减（$m = g + i \bmod p$）**：易逆，$i = (m - g)\bmod p$，耗时 $O(\log p + \log g + \log i)$。
- **模乘除（$m = g\cdot i \bmod p$）**：易逆，利用模逆元 $i = g^{-1} m \bmod p$，耗时 $O(\log p + \log g + \log i)$。
- **模幂 / 离散对数（$x = g^i \bmod p$）**：正向计算只需 $O(\log i)$ 次模乘，但**逆向求解 $i$（Discrete Log）被猜想没有高效经典算法**。
- **生成元（Generator）定义**：对素数 $p$，乘法群 $\mathbb{Z}_p^* = \{1, 2, \dots, p-1\}$ 中的元素 $g$ 称为生成元，若对每个 $x\in\mathbb{Z}_p^*$ 均存在整数 $i$ 使 $g^i \equiv x \pmod p$（对任意素数 $p$ 均存在生成元）。
  - *L27 Annotated 例（$p=7$）*：$g=3$ 的幂次为 $3^1\equiv 3,\; 3^2\equiv 2,\; 3^3\equiv 6,\; 3^4\equiv 4,\; 3^5\equiv 5,\; 3^6\equiv 1\pmod 7$，遍历全部 $\mathbb{Z}_7^*$，故 **$3$ 是生成元**；$g=2$ 的幂次为 $2, 4, 1, 2, 4, 1\pmod 7$，故 **$2$ 不是生成元**。
- **Discrete Log Conjecture**：给定大素数 $p$、$\mathbb{Z}_p^*$ 的生成元 $g$ 与 $x = g^i \bmod p$，不存在高效经典算法能求得 $i$。

**4. Diffie-Hellman 公钥密钥交换协议（1976）（L27 p.2–3, p.11–15）**
由 Whitfield Diffie 与 Martin Hellman 于 1976 年提出（获图灵奖；英国情报机构 Malcolm Williamson 曾于 1974 年独立发现但保密至 1997 年）。课程以“北塔与中塔皇帝双锁木箱”思想实验类比，正式协议如下：
1. **公开参数**：所有人（含窃听者 Charlie）均知大素数 $p$ 及 $\mathbb{Z}_p^*$ 的生成元 $g$。
2. **Alice**：秘密随机选 $a \in \mathbb{Z}_p^*$，用快速模幂计算并公开发送 $x = g^a \bmod p$。
3. **Bob**：秘密随机选 $b \in \mathbb{Z}_p^*$，用快速模幂计算并公开发送 $y = g^b \bmod p$。
4. **共享密钥计算**：Alice 计算 $k = y^a \bmod p = (g^b)^a \bmod p = g^{ab} \bmod p$（$O(\log a)$ 次运算）；Bob 计算 $k = x^b \bmod p = (g^a)^b \bmod p = g^{ab} \bmod p$（$O(\log b)$ 次运算）。
- **Diffie-Hellman 假设**：不存在高效算法能在仅已知 $(p, g, g^a\bmod p, g^b\bmod p)$ 时求出 $g^{ab}\bmod p$（目前已知最佳攻击仍是求解离散对数）。
- **与 OTP 结合**：双方随后可将共享密钥 $k$ 用作 **One-Time Pad**（每次通信重新运行 DH 协议生成新密钥 $k$）。

**5. 量子威胁与后量子密码（PQC）（L27 p.10）**
**Peter Shor (1994)** 给出可在量子计算机上**多项式时间**求解离散对数（与大整数分解）的量子算法。即使大规模量子机尚未建成，仍存在**“先截获密文、未来量子解密（Harvest Now, Decrypt Later）”**风险；L27 p.10 引用 2026 年 12 月 2 日 NSA 新闻稿，建议立即推进向**后量子密码（Post-Quantum Cryptography, PQC）**迁移。`,
            formulas: [
              {
                label: "Diffie-Hellman 协议与复杂度",
                latex: String.raw`x = g^a \bmod p,\quad y = g^b \bmod p \implies k = y^a \bmod p = x^b \bmod p = g^{ab} \bmod p \quad \big(O(\log a),\; O(\log b)\text{ ops}\big)`,
                note: String.raw`安全依赖 Diffie-Hellman Assumption（已知最佳攻击为求解 Discrete Log）；在量子计算模型下可被 Shor 算法多项式时间攻破。`
              }
            ],
            pitfalls: [
              String.raw`不要混淆“输入数值 $b$”与“输入比特长度 $\log b$”：朴素连乘做 $b$ 次乘法是指数时间，而反复平方做 $O(\log b)$ 次乘法才是关于输入长度的多项式时间。`,
              String.raw`Diffie-Hellman 本身只是**密钥交换协议**（用于协商共享秘密 $k$），并非直接的加密算法；实际加密时需将每次新协商的 $k$ 作为 One-Time Pad（或对称加密）密钥使用。`
            ],
            workedExamples: [
              {
                title: "L27 p.6 例题：用快速模幂计算 3¹⁰ mod 5",
                problem: String.raw`Compute $3^{10} \bmod 5$ using fast modular exponentiation (repeated squaring).`,
                steps: [
                  String.raw`**1. 偶数指数折半平方**：$3^{10} \equiv (3^2)^5 = 9^5 \equiv 4^5 \pmod 5$。`,
                  String.raw`**2. 奇数指数拆出底数**：$4^5 = 4 \cdot 4^4 \pmod 5$。`,
                  String.raw`**3. 继续折半平方**：$4^4 = (4^2)^2 = 16^2 \equiv 1^2 \equiv 1 \pmod 5$。`,
                  String.raw`**4. 合并结果**：$3^{10} \equiv 4 \cdot 1 = 4 \pmod 5$（全程仅需 $O(\log 10)$ 次模乘，无需计算 $3^{10}=59049$）。`
                ],
                answer: String.raw`$3^{10} \bmod 5 = 4$。`
              },
              {
                title: "L27 p.13 例题：Diffie-Hellman 完整数值演算 (p=23, g=5, a=4, b=3)",
                problem: String.raw`Run Diffie-Hellman key exchange with public prime $p = 23$, generator $g = 5$, Alice's secret $a = 4$, and Bob's secret $b = 3$.`,
                steps: [
                  String.raw`**1. Alice 计算并发送 $x = g^a \bmod p$**：$x = 5^4 \bmod 23 = (5^2)^2 \bmod 23 = 25^2 \bmod 23 \equiv 2^2 = 4 \pmod{23}$。`,
                  String.raw`**2. Bob 计算并发送 $y = g^b \bmod p$**：$y = 5^3 \bmod 23 = 5 \cdot 25 \equiv 5 \cdot 2 = 10 \pmod{23}$。`,
                  String.raw`**3. Alice 计算共享密钥 $k = y^a \bmod p$**：$k = 10^4 \bmod 23 = (100 \bmod 23)^2 \bmod 23 = 8^2 \bmod 23 = 64 \bmod 23 = 18$。`,
                  String.raw`**4. Bob 计算共享密钥 $k = x^b \bmod p$**：$k = 4^3 \bmod 23 = 64 \bmod 23 = 18$。双方一致得到 $k = 18$，窃听者 Charlie 仅见 $(p=23, g=5, x=4, y=10)$。`
                ],
                answer: String.raw`Alice 发 $x=4$，Bob 发 $y=10$，双方算得共享密钥 $k=18$。`
              }
            ]
          },
          {
            id: "4010-l26-review",
            title: "L26 补课全学期串讲索引（L1–L23）与 Final 讲义范围核对（排除 L28）",
            enTerm: "L26 Make-up Full-Course Review Index & Final Scope Confirmation",
            importance: "high",
            explanation: String.raw`课程官网将 11 月 30 日补课的全学期回顾讲义编号为 **Lecture 26（44 页，含手写批注版）**，系统串讲了 L1–L23 全部核心主线；同时 12 月 18 日 Blackboard 公告明确确认 **Final 仅覆盖 L1–L27，明确排除 Lecture 28（Crypto IV）**。复习时可将 L26 作为全学期脉络总览对照查漏补缺。`,
            table: {
              caption: "L26（44 页）全学期串讲章节导航与期末讲义对照表",
              headers: ["讲义 / 页码", "主题内容", "本指南对应模块"],
              rows: [
                ["L26 p.2–6", "基数、可数性与语言（L1–L2）", "Module 1 & 2 · 可数性与对角线法"],
                ["L26 p.7–16", "图灵机、Church-Turing、4-带 UTM、$L_{\\text{self}}$、$\\overline{A_{\\text{TM}}}$、$\\le_m$（L3–L9）", "Module 1 & 2 · 不可判定性与 Rice 定理"],
                ["L26 p.17–24", "时间复杂度、THT、NP 验证器、$\\le_P$ 与 NP-Hardness（L10–L12）", "Module 1 & 2 · 时间层级与 P/NP"],
                ["L26 p.25–31", "布尔电路、香农定理、PSIZE、$\\text{TIME}(T)\\subseteq\\text{SIZE}(T^2)$、Cook-Levin（L13–L17）", "Module 3 · 电路、Cook-Levin 与 PS6/PS7"],
                ["L26 p.32–44", "空间复杂度、时间-空间与空间层级、NL、STCONN、Savitch、$\\le_L$、次对数空间与 2DFA（L18–L23）", "Module 4A / 4B / 5 · 空间与 PS8/PS9"],
                ["L24, L25, L27", "Crypto I（Freivalds & 素数指纹）、Crypto II（OTP/Caesar/Shannon）、Crypto III（快速模幂 & Diffie-Hellman）", "Module 6 · 本模块（Final 必考）"],
                ["L28 (12/16)", "Crypto IV（CSC4010_Lecture28.pdf）", "**12/18 公告明确排除，不考**"]
              ]
            }
          }
        ]
      },

      /* =======================================================================
       * MODULE 3 — Boolean Circuits, Cook-Levin & NP-Completeness + PS6 & PS7 (L13–L17)
       * ======================================================================= */
      {
        id: "4010-circuits-cooklevin",
        title: "Module 3 · 布尔电路、Cook-Levin、NP-完全性与 PS6/PS7 全题解答",
        subtitle: "L13–L17 + PS6 & PS7（均无官方解答）· Final 核心模块",
        priority: "must",
        tags: ["必考", "PS6", "PS7", "电路与NP完全"],
        weightHint: "极高 · 期中后重点内容与两套无官解作业共 10 题",
        summary: String.raw`Midterm 考查至 L12，因此 L13–L17（布尔电路与公式、非一致类 $\text{PSIZE}$、香农上下界、图灵机的电路模拟、Cook-Levin 定理及标准 $\mathbf{NP}$-完全归约）是期末考试的核心部分。本模块梳理全部核心定理，并给出无官方解答的 PS6（5 题）与 PS7（5 题）完整证明。`,
        refs: [
          { label: "L13 NP-Complete & Circuits", path: "../data/CSC4010/site/lectures/CSC4010_Lecture13.pdf" },
          { label: "L14 Shannon & PSIZE", path: "../data/CSC4010/site/lectures/CSC4010_Lecture14.pdf" },
          { label: "L16 TM to Circuits", path: "../data/CSC4010/site/lectures/CSC4010_Lecture16.pdf" },
          { label: "L17 Cook-Levin Theorem", path: "../data/CSC4010/site/lectures/CSC4010_Lecture17.pdf" },
          { label: "PS6 原题 (无官解)", path: "../data/CSC4010/site/ps_tutorials/PS6.pdf" },
          { label: "PS7 原题 (无官解)", path: "../data/CSC4010/site/ps_tutorials/PS7.pdf" }
        ],
        concepts: [
          {
            id: "4010-circuits-psize",
            title: "首个 NP-完全语言、布尔电路/公式、CVP 与非一致类 PSIZE",
            enTerm: "A_TM^cert, Boolean Circuits/Formulas, CVP & PSIZE (P/poly)",
            importance: "core",
            explanation: String.raw`**1. 首个显式 NP-完全语言（L13 p.8–9）**
$$A_{\text{TM}}^{\text{cert}} = \big\{\langle M\rangle x 0^m 1^t \mid \exists c \text{ with } |c|\le m \text{ s.t. } M \text{ accepts } (x,c) \text{ in } t \text{ steps}\big\}.$$
- **属于 $\mathbf{NP}$**：验证器在 $(x,c)$ 上模拟 $M$ 运行 $t$ 步；因为 $1^t$ 采用**一元编码**，输入长度至少为 $t$，故模拟时间为输入长度的多项式。
- **$\mathbf{NP}$-难**：对任意 $L\in\mathbf{NP}$，设其多项式验证器 $V$ 的证书长度为 $p(n)$、运行时间为 $q(n)$，则映射 $x \mapsto \langle V\rangle x 0^{p(|x|)} 1^{q(|x|)}$ 在多项式时间内完成归约。

**2. 布尔电路与布尔公式的精确定义（L13–L14 & PS6）**
- **Boolean Circuit（DAG）**：采用**无限制扇入（unrestricted fan-in）**的 AND/OR 门及 NOT 门。**Size = AND 与 OR 门总数**（不计 NOT 门）；**Depth = 任意输入至输出最长路径上的 AND 与 OR 门数**。单个电路仅计算固定输入长度的函数 $f_n:\{0,1\}^n\to\{0,1\}$；语言由电路族 $\{C_n\}_{n\ge 0}$ 计算（非一致计算模型）。
- **Boolean Formula（Tree）**：每个门的输出至多连接至 1 个门（**fan-out $\le 1$**），表示为以文字 $x_i, \neg x_i$ 为叶子的树。**Formula Size $L(f)$ = 树表示中的叶子总数**。

**3. 基础定理与 $\mathbf{P}\subsetneq\text{PSIZE}$**
- **Shannon 上界（L13 p.18）**：任意 $f:\{0,1\}^n\to\{0,1\}$ 均可由大小至多 $2^n+1$ 的两层电路计算，且存在至多 $2^n$ 条子句、每子句 $n$ 文字的 CNF 表示。
- **电路求值问题 $\text{CVP} = \{\langle C,x\rangle : C(x)=1\} \in \mathbf{P}$**：按拓扑序逐门计算输出值。
- **$\text{PSIZE} = \bigcup_{k\ge 1}\text{SIZE}(n^k)$（亦记作 $\mathbf{P}/\text{poly}$）与非一致性**：一元不可判定语言 $U = \{1^n : \text{bin}(n)\in A_{\text{TM}}\}$ 对每个 $n$ 仅需恒 $1$ 或恒 $0$ 电路（$O(1)$/$O(n)$ 大小），因此 **$\text{PSIZE}$ 包含不可判定语言**，严格包含 $\mathbf{P}$（$\mathbf{P}\subsetneq\text{PSIZE}$）。非一致性允许对每个输入长度 $n$ 独立指定电路而不限制构造电路的算法，因此不能作为现实可计算模型。`,
            table: {
              caption: "布尔电路与布尔公式定义对比（L13–L14 & PS6 口径）",
              headers: ["维度", "Boolean Circuit (DAG)", "Boolean Formula (Tree)"],
              rows: [
                ["门扇出 (Fan-out)", "无限制（中间门输出可共享）", "至多为 1（不可共享中间门）"],
                ["门扇入 (Fan-in)", "AND/OR 无限制扇入 + NOT（PS6 定义）", "有界扇入 2 或树形展开"],
                ["复杂度度量 (Size)", "仅计 AND 与 OR 门总数", "树表示中的叶子（文字）总数 $L(f)$"],
                ["奇偶函数 $\\oplus_n$ 界", "电路大小 $O(n)$", "公式上界 $O(n^2)$，下界 $\\Omega(n\\log n)$"]
              ]
            },
            pitfalls: [
              String.raw`尽管 $\text{PSIZE}$ 包含部分不可判定语言（如一元编码语言 $U$），但并非所有语言都在 $\text{PSIZE}$ 中：PS6 Q4 证明既存在可判定但 $\notin\text{PSIZE}$ 的语言，也成立 $A_{\text{TM}}\notin\text{PSIZE}$。`
            ]
          },
          {
            id: "4010-cook-levin",
            title: "图灵机的电路模拟 TIME(T) ⊆ SIZE(T²) 与 Cook-Levin 定理",
            enTerm: "TM-to-Circuit Locality, CIRCUIT-SAT & Cook-Levin Theorem",
            importance: "core",
            explanation: String.raw`**1. 计算局部性与 $\text{TIME}(T) \subseteq \text{SIZE}(T^2)$（L16）**
设单带图灵机 $M$ 判定 $L$ 且在长度 $n$ 的输入上耗时至多 $T = T(n)$ 步，则每个构型可用空白补齐至长度 $\ell = O(T)$。将构型 $C = c_1 c_2 \cdots c_\ell$（$c_i\in\Sigma\cup Q$）的每个符号定长编码为 $r = O(1)$ 比特块 $B_i = \langle c_i\rangle \in \{0,1\}^r$。
- **4-块局部转移（L16 p.14–15）**：在 $uqv$ 构型编码下（状态 $q$ 紧邻磁头符号 $v_1$ 左侧），下一构型 $\langle\text{NEXT}(C)\rangle$ 的第 $i$ 块 $B'_i$ 仅依赖于当前构型的 4 个相邻块：
$$B'_i = \Delta_M\big(B_{i-1},\, B_i,\, B_{i+1},\, B_{i+2}\big) \quad (\Delta_M:\{0,1\}^{4r}\to\{0,1\}^r).$$
其中需要 $B_{i+2}$ 的原因是：当状态 $q$ 位于第 $i+1$ 格、磁头符号 $v_1$ 位于第 $i+2$ 格且转移方向为左移 $L$ 时，新状态 $q'$ 将写入第 $i$ 格。
- **电路规模**：因 $4r=O(1)$，$\Delta_M$ 可由 $O(1)$ 大小的固定电路计算。并联 $\ell=O(T)$ 份 $\Delta_M$ 得单步电路 $C_{\text{NEXT}_\ell}$（大小 $O(T)$），纵向堆叠 $T$ 层得总大小 $O(T^2)$。由此立得 $\mathbf{P}\subseteq\text{PSIZE}$。

**2. CIRCUIT-SAT 的 NP-完全性（L17 p.6–11）**
- **$\text{CIRCUIT-SAT} \in \mathbf{NP}$**：证书为满足赋值 $x$，验证器调用 $\text{CVP}\in\mathbf{P}$ 判定 $C(x)=1$。
- **$\text{CIRCUIT-SAT}$ 为 $\mathbf{NP}$-hard**：任取 $Y\in\mathbf{NP}$，设多项式时间验证器 $V(w,c)$ 的证书长 $m=|w|^{k_1}$、耗时 $T=|w|^{k_2}$。给定输入 $w$，按 L16 构造在多项式时间内生成模拟 $V(w,c)$ 的 $O(T^2)$ 电路 $C_{V,w}$，将输入 $w$ 的对应比特线**固定为常数**，仅保留证书位 $c$ 作为自由输入。于是 $w\in Y \iff \exists c, V(w,c)=1 \iff \exists c, C_{V,w}(c)=1 \iff \langle C_{V,w}\rangle\in\text{CIRCUIT-SAT}$。

**3. Cook-Levin 定理：SAT 是 NP-完全的（L17 p.12–16）**
通过 **Tseitin 变换**在多项式时间内建立 $\text{CIRCUIT-SAT} \le_P \text{SAT}$：先将电路中多扇入门拆为二叉树，再为每个门 $g$ 引入新布尔变量 $z_g$，写出各门的等价子句并合取输出约束 $(z_{\text{out}})$：
- $g = \neg a \implies (z_g \leftrightarrow \neg a) \equiv (\neg z_g \vee \neg a)\wedge(z_g \vee a)$；
- $g = a \wedge b \implies (z_g \leftrightarrow (a\wedge b)) \equiv (\neg z_g \vee a)\wedge(\neg z_g \vee b)\wedge(z_g \vee \neg a \vee \neg b)$；
- $g = a \vee b \implies (z_g \leftrightarrow (a\vee b)) \equiv (z_g \vee \neg a)\wedge(z_g \vee \neg b)\wedge(\neg z_g \vee a \vee b)$。
所得公式规模为 $O(|C|)$（线性增长），且 $C$ 可满足当且仅当该公式可满足。`,
            formulas: [
              {
                label: "电路模拟与 Cook-Levin 归约链",
                latex: String.raw`\text{TIME}(T) \subseteq \text{SIZE}(T^2) \implies \mathbf{P} \subseteq \text{PSIZE}; \qquad \forall Y\in\mathbf{NP},\; Y \le_P \text{CIRCUIT-SAT} \le_P \text{SAT}`,
                note: String.raw`Tseitin 变换输出的公式自动为每子句至多 3 个文字的 3-CNF。`
              }
            ],
            pitfalls: [
              String.raw`归约 $\text{CIRCUIT-SAT}\le_P\text{SAT}$ 不能通过直接按树展开电路完成：电路中门的扇出可 $\ge 2$，展开后会造成公式规模随深度呈指数增长，必须借助 Tseitin 辅助变量 $z_g$ 保持线性规模。`,
              String.raw`L16 的局部转移函数 $\Delta_M$ 依赖 4 个相邻块 $(B_{i-1},B_i,B_{i+1},B_{i+2})$ 而非 3 个块，由 $uqv$ 构型编码中状态单独占格的左移跨度决定。`
            ]
          },
          {
            id: "4010-ps6-q1-q4",
            title: "PS6 Q1–Q4 完整解答：A_TM、EXACTONE、香农下界与 A_TM ∉ PSIZE",
            enTerm: "PS6 Q1–Q4 Complete Worked Solutions",
            importance: "core",
            explanation: String.raw`本节提供无官方解答的 PS6 前四题完整证明，涵盖不可判定语言的 $\mathbf{NP}$-难性、无限制扇入电路设计与展开分析、无限制扇入香农计数下界，以及通过暴力枚举构造可判定但 $\notin\text{PSIZE}$ 的语言并由此证明 $A_{\text{TM}}\notin\text{PSIZE}$。`,
            workedExamples: [
              {
                title: "PS6 Q1 完整解答：判断 A_TM 是否 NP-complete 与是否 NP-hard",
                problem: String.raw`Determine whether $A_{\text{TM}} = \{\langle M, w\rangle : M \text{ accepts } w\}$ is $\mathbf{NP}$-complete and whether it is $\mathbf{NP}$-hard. Justify your answers.`,
                steps: [
                  String.raw`**1. 证明 $A_{\text{TM}}$ 是 $\mathbf{NP}$-hard**：任取 $L \in \mathbf{NP}$。由于 $\mathbf{NP}$ 中每个语言均是可判定的（验证器枚举全部多项式长度证书即可判定 $L$），固定一台判定 $L$ 的图灵机 $M_L$。定义归约 $f(x) = \langle M_L, x\rangle$。因为 $\langle M_L\rangle$ 为固定常数串，$f$ 可在 $O(|x|)$ 多项式时间内计算；且对任意 $x$，$x\in L \iff M_L \text{ accepts } x \iff \langle M_L, x\rangle \in A_{\text{TM}}$。故对一切 $L\in\mathbf{NP}$ 有 $L \le_P A_{\text{TM}}$，即 $A_{\text{TM}}$ 是 $\mathbf{NP}$-hard。`,
                  String.raw`**2. 证明 $A_{\text{TM}}$ 不是 $\mathbf{NP}$-complete**：若 $A_{\text{TM}}$ 是 $\mathbf{NP}$-complete，则必须满足 $A_{\text{TM}}\in\mathbf{NP}$。但 $\mathbf{NP}$ 中的所有语言均是可判定的，而 $A_{\text{TM}}$ 不可判定，故 $A_{\text{TM}}\notin\mathbf{NP}$，从而不是 $\mathbf{NP}$-complete。`
                ],
                answer: String.raw`$A_{\text{TM}}$ 是 **NP-hard**，但**不是 NP-complete**。`
              },
              {
                title: "PS6 Q2 完整解答：构造 EXACTONE_n 电路并分析大小、深度与展开公式大小",
                problem: String.raw`Construct a Boolean circuit computing $\text{EXACTONE}_n(x_1,\dots,x_n) = 1 \iff \sum_{i=1}^n x_i = 1$, and give asymptotic bounds on its circuit size, circuit depth, and unfolded formula size (unrestricted fan-in AND/OR + NOT).`,
                steps: [
                  String.raw`**(a) 电路构造**：采用两层无限制扇入 DNF 电路：
$$\text{EXACTONE}_n(x_1,\dots,x_n) = \bigvee_{i=1}^n T_i, \qquad T_i = x_i \wedge \bigwedge_{j \ne i} \neg x_j.$$
具体实现：使用 $n$ 个 NOT 门产生 $\neg x_1,\dots,\neg x_n$；第 1 层构造 $n$ 个无限制扇入 AND 门分别计算 $T_1,\dots,T_n$（$T_i$ 接入 $x_i$ 与全部 $j\ne i$ 的 $\neg x_j$）；第 2 层构造 1 个无限制扇入 OR 门汇集 $T_1,\dots,T_n$ 作为输出（$n=1$ 时直接输出 $x_1$）。`,
                  String.raw`**正确性**：$T_i(x)=1$ 当且仅当 $x_i=1$ 且对其余一切 $j\ne i$ 有 $x_j=0$，因此 $\bigvee_{i=1}^n T_i(x) = 1$ 当且仅当 $\sum_{i=1}^n x_i = 1$。`,
                  String.raw`**(b) 渐近复杂度分析（按 PS6 Recap 口径：电路大小与深度仅计 AND/OR 门，公式大小计叶子数）**：
- **电路大小（Size）**：$n$ 个 AND 门与 $1$ 个 OR 门，合计 $n + 1 = \Theta(n)$（若计入 $n$ 个 NOT 门仍为 $2n+1=\Theta(n)$）。
- **电路深度（Depth）**：每条输入至输出路径恰经 1 个 AND 门与 1 个 OR 门，深度为 $2 = \Theta(1)$。
- **展开后的布尔公式大小（Leaf Size）**：每个 AND 门 $T_i$ 仅连入顶层 OR 门（扇出为 1）且接收 $n$ 个文字输入；将共享的 NOT 门展开为独立文字叶子后，总叶子数恰好为 $n \times n = n^2 = \Theta(n^2)$。（若改为有界扇入 2，则每个 $n$-输入门拆为深度 $\lceil\log_2 n\rceil$ 的二叉树，展开公式叶子数仍为 $\Theta(n^2)$。）`
                ],
                answer: String.raw`两层无限制扇入 DNF 电路满足：Size $= n+1 = \Theta(n)$，Depth $= 2 = \Theta(1)$，展开布尔公式叶子数 $= n^2 = \Theta(n^2)$。`
              },
              {
                title: "PS6 Q3 完整解答：香农定理（无限制扇入电路下界 2^(n/2)/4，∀n ≥ 4）",
                problem: String.raw`Show that for every $n \ge 4$, there exists a Boolean function $f:\{0,1\}^n\to\{0,1\}$ that cannot be computed by any Boolean circuit of size at most $2^{n/2}/4$ (unrestricted fan-in AND/OR + NOT; size counts only AND/OR gates).`,
                steps: [
                  String.raw`**1. 布尔函数总数**：$n$ 元布尔函数 $f:\{0,1\}^n\to\{0,1\}$ 共有 $2^{2^n}$ 个。`,
                  String.raw`**2. 规范化并计数大小为 $r$ 的无限制扇入电路**：任意连续两个 NOT 门相互抵消，故任意含 $r$ 个 AND/OR 门的电路均可规范表示为拓扑序列 $g_1,\dots,g_r$：每个门 $g_k$（$1\le k\le r$）有 2 种门类型（AND 或 OR），其输入是先前 $2(n+k-1)$ 条带极性导线 $\{x_1,\neg x_1,\dots,x_n,\neg x_n, g_1,\neg g_1,\dots,g_{k-1},\neg g_{k-1}\}$ 的任意子集（共 $2^{2(n+k-1)}$ 种选择，空子集对应常数门），电路最终输出可选是否取反（2 种选择）。因此大小恰为 $r\ge 1$ 的电路所算函数总数至多为：
$$N_r \le 2 \cdot \prod_{k=1}^{r} \left(2 \cdot 2^{2(n+k-1)}\right) = 2^{1 + r + 2nr + r(r-1)} = 2^{1 + r^2 + 2nr}.$$
（大小为 $r=0$ 的电路仅能计算 $0, 1, x_i, \neg x_i$，共 $2n+2 \le 2^{1+2n}$ 个。）`,
                  String.raw`**3. 对所有 $r \le s := \lfloor 2^{n/2}/4 \rfloor$ 求和**：总可计算函数个数至多为：
$$N_{\le s} = \sum_{r=0}^{s} N_r \le (s+1) \cdot 2^{1 + s^2 + 2ns}.$$`,
                  String.raw`**4. 验证对一切 $n \ge 4$ 均有 $N_{\le s} < 2^{2^n}$**：只需证明 $\log_2(s+1) + 1 + s^2 + 2ns < 2^n$。由 $s \le 2^{n/2}/4$ 与 $n\ge 4$ 逐项估计：
1. $s^2 \le \dfrac{2^n}{16}$；
2. 对所有 $n \ge 4$ 均有 $n \le 2^{n/2}$（$n=4$ 时等号成立，归纳步 $n+1\le\sqrt{2}n$），故 $2ns \le 2\cdot 2^{n/2}\cdot \dfrac{2^{n/2}}{4} = \dfrac{2^n}{2}$；
3. 对所有 $n \ge 4$ 均有 $s+1 \le 2^{n/2}/4 + 1 \le 2^{n/2 - 1}$，故 $\log_2(s+1)+1 \le \dfrac{n}{2} \le \dfrac{2^n}{8}$（因 $2^n \ge 4n$ 对 $n\ge 4$ 恒成立）。
三项求和得：
$$\log_2(s+1) + 1 + s^2 + 2ns \le \frac{2^n}{8} + \frac{2^n}{16} + \frac{2^n}{2} = \frac{11}{16}\cdot 2^n < 2^n.$$`,
                  String.raw`**5. 结论**：因 $N_{\le s} < 2^{2^n}$，由鸽巢原理，对任意 $n\ge 4$ 必存在 $n$ 元布尔函数无法被任何大小 $\le 2^{n/2}/4$ 的布尔电路计算。`
                ],
                answer: String.raw`对一切 $n\ge 4$，大小 $\le 2^{n/2}/4$ 的无限制扇入电路至多计算 $2^{\frac{11}{16}\cdot 2^n} < 2^{2^n}$ 个函数，故必存在所需电路大小超过 $2^{n/2}/4$ 的函数。`
              },
              {
                title: "PS6 Q4(a)–(c) 完整解答：构造可判定但 ∉ PSIZE 的语言 L 并证明 A_TM ∉ PSIZE",
                problem: String.raw`(a) For $n\ge 12$, give an algorithm outputting the truth table of an $n$-input Boolean function $f_n$ with circuit size $> 2^{\lfloor n/3\rfloor}$. (b) Show $L = \{x : |x|\ge 12 \land f_{|x|}(x)=1\}$ is decidable and $L \notin \text{PSIZE}$. (c) Deduce $A_{\text{TM}} \notin \text{PSIZE}$.`,
                steps: [
                  String.raw`**(a) 存在性与搜索算法**：当 $n \ge 12$ 时，$\frac{n}{2} - 2 - \frac{n}{3} = \frac{n}{6} - 2 \ge 0$，从而 $2^{\lfloor n/3\rfloor} \le 2^{n/3} \le 2^{n/2 - 2} = 2^{n/2}/4$。由 Q3（香农定理），必存在真值表无法由任何大小 $\le 2^{\lfloor n/3\rfloor}$ 的电路计算。算法按字典序依次枚举所有 $2^{2^n}$ 张真值表 $T\in\{0,1\}^{2^n}$；对每张 $T$，枚举全部有限个大小 $\le 2^{\lfloor n/3\rfloor}$ 的规范电路 $C$，在全部 $2^n$ 个输入上求值检验是否处处匹配 $T$。输出首个没有任何此类电路匹配的真值表 $T$ 并停机。该算法对每个 $n\ge 12$ 必然停机并唯一确定 $f_n$。`,
                  String.raw`**(b) 证明 $L$ 可判定**：构造判定器 $D$，输入 $x\in\{0,1\}^*$：若 $|x| < 12$ 则拒绝；否则令 $n = |x| \ge 12$，运行 (a) 的算法得到 $f_n$ 的真值表，查表得 $f_n(x)$，为 $1$ 则接受、为 $0$ 则拒绝。因 (a) 必停机，故 $D$ 判定 $L$。`,
                  String.raw`**(b) 证明 $L \notin \text{PSIZE}$**：反设 $L\in\text{PSIZE}$，即存在常数 $c, k$ 与电路族 $\{C_n\}$ 计算 $L_n$ 且对充分大 $n$ 满足 $\text{size}(C_n) \le c n^k$。因为 $c n^k = o(2^{\lfloor n/3\rfloor})$，存在 $n \ge 12$ 使 $c n^k \le 2^{\lfloor n/3\rfloor}$。此时 $C_n$ 以 $\le 2^{\lfloor n/3\rfloor}$ 的大小计算了 $L_n = f_n$，与 $f_n$ 的定义矛盾。故 $L \notin \text{PSIZE}$。`,
                  String.raw`**(c) 证明 $A_{\text{TM}} \notin \text{PSIZE}$**：固定 (b) 中判定 $L$ 的图灵机 $D$，设其编码长度（含分隔符，使 $|\langle D, x\rangle| = m + |x|$）为常数 $m$。反设 $A_{\text{TM}} \in \text{PSIZE}$，则存在多项式大小电路族 $\{B_N\}$（$\text{size}(B_N) \le p(N)$）计算 $(A_{\text{TM}})_N$。对每个 $n \ge 1$，取 $B_{m+n}$ 并将其前 $m$ 条输入线固定为常数串 $\langle D\rangle$（用常数 $0/1$ 门实现，至多增加 $O(1)$ 个门），余下 $n$ 条线作为 $x$ 的输入，得电路 $C_n$。验证：
1. 对任意 $x\in\{0,1\}^n$，$C_n(x) = B_{m+n}(\langle D, x\rangle) = 1 \iff \langle D,x\rangle\in A_{\text{TM}} \iff D(x)\text{ accepts} \iff x\in L$；
2. $\text{size}(C_n) \le p(m+n) + O(1) = \text{poly}(n)$（因 $m$ 为常数）。
从而 $L \in \text{PSIZE}$，与 (b) 矛盾。因此 $A_{\text{TM}} \notin \text{PSIZE}$。`
                ],
                answer: String.raw`借助香农定理与字典序穷举构造可判定但 $\notin\text{PSIZE}$ 的语言 $L$，再将 $L$ 的判定器 $D$ 固定入 $A_{\text{TM}}$ 电路即得 $A_{\text{TM}}\notin\text{PSIZE}$。`
              }
            ],
            refs: [{ label: "PS6 Q1–Q4 原题", path: "../data/CSC4010/site/ps_tutorials/PS6.pdf" }]
          },
          {
            id: "4010-ps6-q5-parity",
            title: "PS6 Q5 完整解答：奇偶函数公式上界 O(n²) 与 Subbotovskaya 下界 Ω(n log n)",
            enTerm: "PS6 Q5 — Parity Formula Bounds (Toy Subbotovskaya Proof)",
            importance: "core",
            explanation: String.raw`本题展示布尔公式复杂度下界证明的经典限制方法（Restriction Method）：通过对出现次数最多的变量 $x_i$ 赋常数，不仅消去其自身的至少 $L(\oplus_n)/n$ 片叶子，而且使包含 $x_i$ 的某个门 $G$ 坍塌为常数从而额外消去至少 1 片其他变量的叶子，最后对递推式裂项求和得 $\Omega(n\log n)$。`,
            workedExample: {
              title: "PS6 Q5(a) 与 Q5(b)(i)–(vi) 完整证明",
              problem: String.raw`For parity $\oplus_n(x_1,\dots,x_n) = \sum_{i=1}^n x_i \bmod 2$: (a) give an asymptotic upper bound on formula leaf-size $L(\oplus_n)$; (b)(i)–(vi) prove $L(\oplus_n) \ge n\left(1 + \sum_{j=1}^{n-1} \frac{1}{j}\right) = \Omega(n\log n)$.`,
              steps: [
                String.raw`**(a) 公式上界 $L(\oplus_n) = O(n^2)$**：对任意 $n$，以常数 $0$ 补齐至最小 2 的幂 $m = 2^{\lceil\log_2 n\rceil} < 2n$。利用二分递归分解：
$$\oplus_m(x_1,\dots,x_m) = \big(\oplus_{m/2}(L) \wedge \neg\oplus_{m/2}(R)\big) \vee \big(\neg\oplus_{m/2}(L) \wedge \oplus_{m/2}(R)\big).$$
因公式扇出为 $1$，左右子公式各复制 2 份（结合 De Morgan 律 $L(\neg f)=L(f)$），得 $L(\oplus_m) \le 4 L(\oplus_{m/2})$，基例 $L(\oplus_1)=1$。解得 $L(\oplus_{2^k}) \le 4^k = m^2 < 4n^2$，故 $L(\oplus_n) = O(n^2)$。`,
                String.raw`**(b)(i) 证明 $L(\neg f) = L(f)$**：取计算 $f$ 的极小叶子公式 $F$。自顶向下应用 De Morgan 律：将全部 $\wedge\leftrightarrow\vee$ 互换并将全部叶子文字 $x_i\leftrightarrow\neg x_i$ 取反。树结构与叶子总数不变，新公式计算 $\neg f$，故 $L(\neg f)\le L(f)$；以 $\neg f$ 代入得 $L(f)=L(\neg\neg f)\le L(\neg f)$，从而 $L(\neg f)=L(f)$。`,
                String.raw`**(b)(ii) 固定任一变量**：令 $x_i = b\in\{0,1\}$，则 $\oplus_n(x_1,\dots,b,\dots,x_n) = (b + \sum_{j\ne i} x_j)\bmod 2$。若 $b=0$ 则为剩余 $n-1$ 变量的 $\oplus_{n-1}$；若 $b=1$ 则为 $\neg\oplus_{n-1}$。`,
                String.raw`**(b)(iii) 含 $x_j$（或 $\neg x_j$）的门 $G$ 的子树 $T_G$ 必含其他变量叶子**：反设极小公式 $F$（$n\ge 2$）中存在门 $G$，其子树 $T_G$（至少含 2 片叶子）的所有叶子均标为 $x_j$ 或 $\neg x_j$。于是 $T_G$ 计算单变量函数，必恒等于 $\{0, 1, x_j, \neg x_j\}$ 之一：
- 若 $T_G \equiv x_j$ 或 $\neg x_j$，将整棵 $T_G$ 替换为单个文字叶子 $x_j$ 或 $\neg x_j$，严格减少叶子数；
- 若 $T_G \equiv 0$ 或 $1$，因 $n\ge 2$ 时 $\oplus_n$ 非常数故 $G$ 非根，按常数化简规则（$0\wedge H=0, 1\wedge H=H, 0\vee H=H, 1\vee H=1$）消去 $T_G$ 严格减少叶子数。
均与 $F$ 的极小性矛盾。故 $T_G$ 必含至少一片异于 $x_j, \neg x_j$ 的文字叶子。`,
                String.raw`**(b)(iv) 存在出现至少 $L(F)/n$ 次的变量 $x_i$**：记 $c_r$ 为 $F$ 中标有 $x_r$ 或 $\neg x_r$ 的叶子数。因 $\sum_{r=1}^n c_r = L(F)$，由平均原理必存在下标 $i$ 满足 $c_i \ge L(F)/n$。`,
                String.raw`**(b)(v) 推导递推 $L(\oplus_{n-1}) \le L(\oplus_n)(1 - \frac{1}{n}) - 1$**：取 (iv) 中的 $i$，并任选 $F$ 中一个以文字 $\ell\in\{x_i,\neg x_i\}$ 为直接输入的门 $G$。若 $G$ 为 AND 门，选赋值 $x_i=b\in\{0,1\}$ 使 $\ell=0$（使 $G$ 输出恒为 $0$）；若 $G$ 为 OR 门，选赋值 $x_i=b$ 使 $\ell=1$（使 $G$ 输出恒为 $1$）。代入 $x_i=b$ 并化简：
1. 全部 $c_i \ge L(\oplus_n)/n$ 片标有 $x_i$ 或 $\neg x_i$ 的叶子均被消去；
2. 门 $G$ 坍塌为常数，整棵子树 $T_G$ 被消去；由 (iii)，$T_G$ 内至少含 1 片其他变量的叶子随之被消去。
因此化简后公式叶子数至多为 $L(\oplus_n) - c_i - 1 \le L(\oplus_n)(1-\frac{1}{n}) - 1$。再由 (i)(ii) 知化简后公式计算 $\oplus_{n-1}$ 或 $\neg\oplus_{n-1}$，其极小公式大小均为 $L(\oplus_{n-1})$，故：
$$L(\oplus_{n-1}) \le L(\oplus_n)\left(1 - \frac{1}{n}\right) - 1.$$`,
                String.raw`**(b)(vi) 裂项求和得 $\Omega(n\log n)$**：改写 (v) 为 $\frac{n-1}{n} L(\oplus_n) \ge L(\oplus_{n-1}) + 1$，两边同除 $n-1$（$n\ge 2$）：
$$\frac{L(\oplus_n)}{n} \ge \frac{L(\oplus_{n-1})}{n-1} + \frac{1}{n-1}.$$
从 $n$ 向下裂项求和至 $1$（基例 $L(\oplus_1)=1$）：
$$\frac{L(\oplus_n)}{n} \ge \frac{L(\oplus_1)}{1} + \sum_{j=1}^{n-1} \frac{1}{j} = 1 + \sum_{j=1}^{n-1} \frac{1}{j}.$$
两边同乘 $n$ 得 $L(\oplus_n) \ge n\left(1 + \sum_{j=1}^{n-1}\frac{1}{j}\right) = n(1+H_{n-1}) = \Omega(n\log n)$。`
              ],
              answer: String.raw`上界 $L(\oplus_n)=O(n^2)$，下界 $L(\oplus_n)\ge n(1+H_{n-1})=\Omega(n\log n)$。`
            },
            refs: [{ label: "PS6 Q5 原题", path: "../data/CSC4010/site/ps_tutorials/PS6.pdf" }]
          },
          {
            id: "4010-ps7-all",
            title: "PS7 Q1–Q5 完整解答：SAT 自归约、3SAT≤CLIQUE、Double-SAT、3-SAT 与 NP∩coNP",
            enTerm: "PS7 Q1–Q5 Complete Worked Solutions (NP-Hardness & coNP)",
            importance: "core",
            explanation: String.raw`PS7 对应 L17（Cook-Levin 与 $\mathbf{NP}$-完全性），网上无官方解答。题目系统覆盖五类核心证明：搜索转判定（Search-to-Decision）、标准多项式归约（$\text{3SAT}\le_P\text{CLIQUE}$、$\text{SAT}\le_P\text{Double-SAT}$、$\text{SAT}\le_P\text{3-SAT}$）以及 $\mathbf{NP}\cap\mathbf{coNP}$ 的对称差闭包性。PS7 Overview 同时列出了 9 个常用 $\mathbf{NP}$-hard 基准问题（VC, IS, SC, HP, HC, 3SAT, CLIQUE, 3-COL, SUBSET-SUM）。`,
            workedExamples: [
              {
                title: "PS7 Q1 完整解答：SAT 搜索转判定（至多 n+1 次 Oracle 调用）",
                problem: String.raw`Given a $\text{SAT}$ decision oracle, design a deterministic polynomial-time algorithm that outputs a satisfying assignment iff $F(x_1,\dots,x_n)$ is satisfiable, using at most $n+1$ oracle calls.`,
                steps: [
                  String.raw`**1. 初始判定（第 1 次调用）**：调用 $\mathcal{O}_{\text{SAT}}(F)$。若返回 NO，直接输出 UNSATISFIABLE 并停机（共 1 次调用）。`,
                  String.raw`**2. 逐变量确定赋值（共 $n$ 次调用）**：此时已知 $F$ 可满足。对 $i = 1, 2, \dots, n$ 依次执行：
1. 将已确定的 $a_1,\dots,a_{i-1}$ 及试探值 $x_i = 0$ 代入 $F$，在 $O(|F|)$ 时间内得到公式 $F_0 = F(a_1,\dots,a_{i-1}, 0, x_{i+1},\dots,x_n)$；
2. 调用 $\mathcal{O}_{\text{SAT}}(F_0)$：若返回 YES 则置 $a_i = 0$；若返回 NO 则置 $a_i = 1$。
循环结束后输出 $(a_1, a_2, \dots, a_n)$。`,
                  String.raw`**3. 调用次数与时间**：总 oracle 调用次数至多 $1+n = n+1$ 次；每次代入耗时 $O(|F|)$，总多项式时间 $O(n\cdot|F|)$。`,
                  String.raw`**4. 正确性（循环不变式）**：第 $i$ 轮后恒满足 $F(a_1,\dots,a_i, x_{i+1},\dots,x_n)$ 可满足。基例 $i=0$ 由第 1 步保证；归纳步中，若 $F(a_1,\dots,a_{i-1}, x_i,\dots)$ 可满足，则 $x_i=0$ 或 $x_i=1$ 至少之一使其保持可满足，故 $F_0$ 返回 NO 必然蕴含 $x_i=1$ 可满足。$i=n$ 时即得 $F(a_1,\dots,a_n)=1$。`
                ],
                answer: String.raw`1 次可满足性判定加 $n$ 次逐位试探 $x_i=0$，至多 $n+1$ 次 oracle 调用可在多项式时间内求得满足赋值。`
              },
              {
                title: "PS7 Q2(a)–(e) 完整解答：3SAT ≤_P CLIQUE（证明 CLIQUE 是 NP-hard）",
                problem: String.raw`Prove $\text{3SAT} \le_P \text{CLIQUE}$ for $\varphi = C_1\wedge\dots\wedge C_m$ with $C_i=(\ell_{i,1}\vee\ell_{i,2}\vee\ell_{i,3})$: (a) edge rule & $k$; (b) size & construction time; (c) $\varphi\text{ sat}\Rightarrow k\text{-clique}$; (d) $k\text{-clique}\Rightarrow \varphi\text{ sat}$; (e) conclude CLIQUE is NP-hard.`,
                steps: [
                  String.raw`**(a) 图构造与阈值 $k$**：为每个文字出现 $\ell_{i,j}$（$1\le i\le m,\, 1\le j\le 3$）建立顶点 $v_{i,j}$。对任意不同两点 $v_{i,j}$ 与 $v_{r,s}$，添加无向边 $\{v_{i,j}, v_{r,s}\}$ 当且仅当：(1) $i \ne r$（来自不同子句），且 (2) $\ell_{i,j} \ne \neg \ell_{r,s}$（不互补）。取阈值 **$k = m$**（同子句内无边，故任何团每子句至多取 1 点，达到大小 $m$ 恰好要求每个子句各选 1 个彼此兼容的文字）。`,
                  String.raw`**(b) 规模与构造时间**：$|V|=3m$，$|E|\le\binom{3m}{2}=O(m^2)$。逐对检验全部 $\binom{3m}{2}$ 对顶点的子句编号与变量极性，耗时 $O(m^2\cdot\text{poly}(|\varphi|)) = \text{poly}(|\varphi|)$。`,
                  String.raw`**(c) 正向证明（$\varphi$ 可满足 $\implies$ 存在 $m$-团）**：设赋值 $\alpha$ 满足 $\varphi$，则每个子句 $C_i$ 至少有一个文字 $\ell_{i,j_i}$ 在 $\alpha$ 下为真。令 $S = \{v_{1,j_1},\dots,v_{m,j_m}\}$。显然 $|S|=m$；对任意 $i\ne r$，$\ell_{i,j_i}$ 与 $\ell_{r,j_r}$ 在同一赋值 $\alpha$ 下同为真，故不互补，从而 $\{v_{i,j_i}, v_{r,j_r}\}\in E$。故 $S$ 为 $m$-团。`,
                  String.raw`**(d) 反向证明（存在大小 $\ge m$ 的团 $\implies \varphi$ 可满足）**：设 $S$ 为大小 $\ge m$ 的团。因同子句内的 3 点之间无边，$S$ 在每子句至多选 1 点，故 $|S|=m$ 且每子句 $C_i$ 恰含唯一顶点 $v_{i,j_i}\in S$。定义赋值 $\alpha$：对每个变量 $x$，若 $\{\ell_{i,j_i}\}$ 中含正文字 $x$ 则置 $\alpha(x)=1$；若含负文字 $\neg x$ 则置 $\alpha(x)=0$；未出现则任置 $0$。**良定义性**：因 $S$ 为团，任意两选中文字不互补，故 $x$ 与 $\neg x$ 不会同时出现。在 $\alpha$ 下每个 $\ell_{i,j_i}$ 均为真，故每条子句均满足，$\varphi$ 可满足。`,
                  String.raw`**(e) 结论**：已知 $\text{3SAT}$ 为 $\mathbf{NP}$-hard（Cook-Levin 定理结合 Q4），由 $\text{3SAT}\le_P\text{CLIQUE}$ 及 $\le_P$ 的传递性，对一切 $L\in\mathbf{NP}$ 均有 $L\le_P\text{3SAT}\le_P\text{CLIQUE}$，故 $\text{CLIQUE}$ 是 $\mathbf{NP}$-hard（结合 L12 知 $\text{CLIQUE}\in\mathbf{NP}$，即 $\mathbf{NP}$-complete）。`
                ],
                answer: String.raw`不同子句且非互补文字连边并取 $k=m$，严格建立 $\text{3SAT}\le_P\text{CLIQUE}$。`
              },
              {
                title: "PS7 Q3 & Q4 完整解答：SAT ≤_P Double-SAT 与 SAT ≤_P 3-SAT",
                problem: String.raw`(Q3) Show $\text{SAT} \le_P \text{Double-SAT} = \{F \mid F \text{ has at least 2 satisfying assignments}\}$. (Q4) Show $\text{SAT} \le_P \text{3-SAT}$.`,
                steps: [
                  String.raw`**Q3（$\text{SAT}\le_P\text{Double-SAT}$）**：给定公式 $F(x_1,\dots,x_n)$，引入未在 $F$ 中出现的新变量 $y$，定义多项式归约：
$$f(\langle F\rangle) = \big\langle F \wedge (y \vee \neg y) \big\rangle.$$
（注意不可写为 $F\vee y$，否则会使不可满足的 $F$ 变为可满足。）显然 $f$ 耗时 $O(|F|)$。
- 若 $F\in\text{SAT}$ 且 $\alpha$ 满足 $F$，则 $(\alpha, y=0)$ 与 $(\alpha, y=1)$ 构成 $F\wedge(y\vee\neg y)$ 的两个不同满足赋值，故 $f(\langle F\rangle)\in\text{Double-SAT}$；
- 若 $F\notin\text{SAT}$，则无任何赋值满足 $F$，从而 $F\wedge(y\vee\neg y)$ 有 $0<2$ 个满足赋值，$\notin\text{Double-SAT}$。`,
                  String.raw`**Q4（$\text{SAT}\le_P\text{3-SAT}$——兼顾任意公式与 CNF 两种起点）**：
- **情形 A（任意布尔公式，L17 口径）**：先将多扇入门拆为二叉树，再对每个门 $g$ 引入新变量 $z_g$ 应用 **Tseitin 变换**（$z_g\leftrightarrow\neg a$、$z_g\leftrightarrow a\wedge b$、$z_g\leftrightarrow a\vee b$ 及输出单元子句 $(z_{\text{root}})$），直接得到每子句至多 3 文字的等可满足 3-CNF，规模与时间均为 $O(|F|)$。
- **情形 B（任意长 CNF）**：对每条长度为 $k$ 的子句 $C = (\ell_1\vee\ell_2\vee\dots\vee\ell_k)$：
  - 若 $k \le 3$：直接保留（满足 PS7 “每子句至多 3 文字”定义；若要求恰为 3 文字可重复文字或引入辅助变量）；
  - 若 $k \ge 4$：引入 $k-3$ 个全新辅助变量 $y_1,\dots,y_{k-3}$，将 $C$ 替换为链式 3-CNF：
$$(\ell_1 \vee \ell_2 \vee y_1) \wedge (\neg y_1 \vee \ell_3 \vee y_2) \wedge (\neg y_2 \vee \ell_4 \vee y_3) \wedge \cdots \wedge (\neg y_{k-3} \vee \ell_{k-1} \vee \ell_k).$$
  **等价性**：($\Rightarrow$) 若某 $\ell_j=1$，令 $y_1=\dots=y_{j-2}=1$ 且 $y_{j-1}=\dots=y_{k-3}=0$ 即可满足全部子句；($\Leftarrow$) 若全 $\ell_1=\dots=\ell_k=0$，首子句强迫 $y_1=1$，依次传递强迫 $y_2=\dots=y_{k-3}=1$，导致末子句 $(\neg y_{k-3}\vee 0\vee 0)$ 为假，矛盾。总规模与时间为线性 $O(|F|)$。`
                ],
                answer: String.raw`Q3 用 $F\wedge(y\vee\neg y)$ 将解数翻倍；Q4 通过 Tseitin 变换与链式拆句在 $O(|F|)$ 时间内归约至 3-SAT。`
              },
              {
                title: "PS7 Q5 完整解答：证明 L₁, L₂ ∈ NP ∩ coNP 蕴含 L₁ ⊕ L₂ ∈ NP ∩ coNP",
                problem: String.raw`Suppose $L_1, L_2 \in \mathbf{NP} \cap \mathbf{coNP}$. Show that $L_1 \oplus L_2 = \{x \mid x \text{ is in exactly one of } L_1, L_2\} \in \mathbf{NP} \cap \mathbf{coNP}$.`,
                steps: [
                  String.raw`**1. 验证器准备**：由 $L_1, L_2\in\mathbf{NP}\cap\mathbf{coNP}$，存在四台多项式时间验证器：$V_1$（验证 $L_1$）、$\overline{V}_1$（验证 $\overline{L_1}$）、$V_2$（验证 $L_2$）与 $\overline{V}_2$（验证 $\overline{L_2}$）。`,
                  String.raw`**2. 证明 $L_1\oplus L_2 \in \mathbf{NP}$**：注意到 $x\in L_1\oplus L_2 \iff (x\in L_1\land x\in\overline{L_2}) \lor (x\in\overline{L_1}\land x\in L_2)$。构造验证器 $V_\oplus$，证书格式为 $c=(b, c_1, c_2)$（$b\in\{1,2\}$）：
- 若 $b=1$：运行 $V_1(x,c_1)$ 与 $\overline{V}_2(x,c_2)$，二者皆接受则接受；
- 若 $b=2$：运行 $\overline{V}_1(x,c_1)$ 与 $V_2(x,c_2)$，二者皆接受则接受；否则拒绝。
证书长度为多项式，运行时间为多项式，且完备性与可靠性直接成立，故 $L_1\oplus L_2\in\mathbf{NP}$。`,
                  String.raw`**3. 证明 $L_1\oplus L_2 \in \mathbf{coNP}$（即 $\overline{L_1\oplus L_2}\in\mathbf{NP}$）**：注意到 $x\in\overline{L_1\oplus L_2} \iff (x\in L_1\land x\in L_2) \lor (x\in\overline{L_1}\land x\in\overline{L_2})$。同理构造验证器 $\overline{V}_\oplus$，证书 $c=(b, c_1, c_2)$（$b\in\{0,1\}$）：
- 若 $b=1$：检验 $V_1(x,c_1)=1$ 且 $V_2(x,c_2)=1$；
- 若 $b=0$：检验 $\overline{V}_1(x,c_1)=1$ 且 $\overline{V}_2(x,c_2)=1$。
满足全部多项式验证器条件，故 $\overline{L_1\oplus L_2}\in\mathbf{NP}$，即 $L_1\oplus L_2\in\mathbf{coNP}$。`
                ],
                answer: String.raw`联合 $L_i$ 与 $\overline{L_i}$ 的双侧多项式验证器构造带分支标志的证书，即证 $L_1\oplus L_2\in\mathbf{NP}\cap\mathbf{coNP}$。`
              }
            ],
            refs: [{ label: "PS7 原题 (无官解)", path: "../data/CSC4010/site/ps_tutorials/PS7.pdf" }]
          }
        ]
      },

      /* =======================================================================
       * MODULE 1 & 2 — Computability, Undecidability, Time Hierarchy & P/NP (L1–L12)
       * ======================================================================= */
      {
        id: "4010-computability-time",
        title: "Module 1 & 2 · 可计算性、不可判定性、时间层级与 P/NP（期中精要回顾）",
        subtitle: "L1–L12 · HW1–PS5 与 Practice Midterm 核心命题（Final 累积覆盖）",
        priority: "high",
        tags: ["高频", "期中回顾", "可计算性与时间复杂度"],
        weightHint: "高 · 期末累积考查前半学期，重点在 Rice 定理边界、映射归约与 Gap 定理反例",
        summary: String.raw`期末考试覆盖全学期内容。本模块提炼前半学期核心定理及 Practice Midterm 与 PS2–PS5 的典型证明结构：可数性与对角线法、图灵机等价变体、交错模拟 (Dovetailing)、映射归约 $\le_m$ 与 Rice 定理适用边界、时间层级定理与 Gap 定理反例，以及 $\mathbf{NP}$ 验证器四要素。`,
        refs: [
          { label: "L7 Diagonalization & A_TM", path: "../data/CSC4010/site/lectures/CSC4010_Lecture7.pdf" },
          { label: "L8–L9 Mapping Reductions", path: "../data/CSC4010/site/lectures/Lecture9_CSC4010.pdf" },
          { label: "L11 Time Hierarchy", path: "../data/CSC4010/site/lectures/CSC4010_Lecture11.pdf" },
          { label: "L12 P & NP", path: "../data/CSC4010/site/lectures/CSC4010_Lecture12.pdf" },
          { label: "Practice Midterm & Solutions", path: "../data/CSC4010/site/syllabus_exams/PracticeMidtermSolns.pdf" },
          { label: "PS3 Solutions (Rice)", path: "../data/CSC4010/site/ps_tutorials/SolutionsHW3.pdf" },
          { label: "PS4 Solutions (≤_m)", path: "../data/CSC4010/site/ps_tutorials/PS4(Solutions).pdf" },
          { label: "PS5 Solutions (Time/NP)", path: "../data/CSC4010/site/ps_tutorials/PS5(Solutions).pdf" }
        ],
        concepts: [
          {
            id: "4010-countability-tm",
            title: "可数性、对角线法、图灵机等价变体与通用图灵机 UTM",
            enTerm: "Countability, Diagonalization, TM Variants & UTM",
            importance: "high",
            explanation: String.raw`**1. 可数性与不可数性（L1–L2, HW1, Practice Midterm）**
- **可数集**：$\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \{0,1\}^*, \bigcup_{k\in\mathbb{N}}\mathbb{N}^k$、所有有限语言的集合、所有图灵机编码的集合 $\{\langle M\rangle\}$。
- **不可数集**：$\mathbb{R}$、$\mathcal{P}(\mathbb{N})$、所有语言的集合 $\{L\subseteq\{0,1\}^*\}$、所有双射 $f:\mathbb{N}\to\mathbb{N}$ 的集合（Practice Midterm 构造：在每个数对 $\{2i-1, 2i\}$ 上，若 $f_i(2i-1)=2i-1$ 则交换两者，否则保持不变，从而对角函数 $g$ 自身保持为双射且与每个 $f_i$ 不同）。
- **存在性不可能结果**：图灵机仅可数个，而语言有不可数个，故必存在不可计算语言。

**2. 7-元组图灵机、Church-Turing 论题与变体边界（L3–L6, PS2）**
- **标准模型**：$M=(Q, q_{\text{acc}}, q_{\text{rej}}, q_0, \delta, \sqcup, \Sigma)$，初始构型 $q_0\sqcup w$（磁头位于输入左侧首个空白格）。
- **等价变体**：L-R-S（用 L 后接 R 模拟 S）、带 Reset 的 TM、单向无限带 TM（PS2 Q2 用双轨道折叠模拟双向无限带）、$k$-带 TM（单带分轨加虚拟磁头标记，时间代价 $O(T^2)$）。
- **非等价反例（Practice Midterm SA2）**：每次磁头必须移动恰 2 格的 TM 不能判定全部可判定语言。由于磁头位置奇偶性恒定，它无法访问奇数号输入单元，无法区分输入 $10$ 与 $00$，从而不能判定有限语言 $\{10\}$。
- **通用图灵机 UTM（L6 & PS2 Q4）**：编码 $\langle M\rangle = 1^k 0 1^m 0 \langle\delta\rangle$（$|Q|=2^k, |\Sigma|=2^m$），以 4 条带（Input / State / Machine Code / Simulation）逐步模拟任意 $M(w)$。`,
            pitfalls: [
              String.raw`**Practice Midterm MC1 辨析**：任意单个语言 $L\subseteq\{0,1\}^*$ 均为可数集（包括不可判定语言 $A_{\text{TM}}$），所有有限语言的集合亦为可数集；唯有所有语言的幂集 $\mathcal{P}(\{0,1\}^*)$ 为不可数集。`
            ]
          },
          {
            id: "4010-undecidability-rice",
            title: "可判定/可识别、交错模拟、映射归约 ≤_m 与 Rice 定理适用边界",
            enTerm: "Decidability, Dovetailing, Mapping Reductions & Rice's Theorem",
            importance: "core",
            explanation: String.raw`**1. 基础定理与证明方法（L7–L9）**
- **判定与识别的等价刻画**：$L$ 可判定 $\iff L$ 与 $\overline{L}$ 均可识别。因 $A_{\text{TM}}$ 可识别但不可判定，故 $\overline{A_{\text{TM}}}$ 不可识别。
- **对角线法不可判定语言**：$L_{\text{self}} = \{\langle M\rangle : M \text{ rejects } \langle M\rangle\}$ 与 $A_{\text{TM}} = \{\langle M,w\rangle : M \text{ accepts } w\}$。
- **交错模拟（Dovetailing）**：证明可识别语言之并 $A\cup B$ 或“$L(M)$ 包含回文 / 包含 $0^n 1^n$”可识别时，为避免在某一不终结计算上陷入无限循环，采用分阶段模拟：第 $i$ 阶段令前 $i$ 个子任务各推进 1 步。
- **映射归约 $A \le_m B$（L8–L9）**：存在全可计算函数 $f$ 使 $w\in A \iff f(w)\in B$。核心性质：
  1. $A\le_m B$ 且 $B$ 可判定（可识别） $\implies A$ 可判定（可识别）；其逆否命题 $\overline{A_{\text{TM}}}\le_m B$ 是证明 $B$ 不可识别的标准方法（图灵归约不能用于证明不可识别）；
  2. $A\le_m B \iff \overline{A}\le_m\overline{B}$。
  典型不可识别语言：$\text{EMPTY}_{\text{TM}}$、$\text{EQ}_{\text{TM}}$、$\overline{\text{EQ}_{\text{TM}}}$、$L_{01}$、$L_{\text{finite}}$、$L_{\text{useless}}$、$L_{\text{LAG}}$、$L_{\text{even-acc}}$。

**2. Rice 定理（PS3 Q3）**
若 $P$ 是可识别语言的**非平凡语义性质**（即同时满足：(1) 语义性——若 $L(M_1)=L(M_2)$ 则 $L(M_1)\in P \iff L(M_2)\in P$；(2) 非平凡性——存在 $M_1, M_2$ 使 $L(M_1)\in P$ 且 $L(M_2)\notin P$），则 $L_P = \{\langle M\rangle : L(M)\in P\}$ 不可判定。`,
            table: {
              caption: "PS3 Q1 & Q3 Rice 定理适用边界判别表",
              headers: ["语言 L", "可判定性", "Rice 定理是否适用及理由"],
              rows: [
                [String.raw`$\{\langle M\rangle \mid L(M) = \overline{A_{\text{TM}}}\}$ (PS3 Q1)`, "可判定", "不适用：因 $\\overline{A_{\\text{TM}}}$ 不可识别，故 $L=\\emptyset$（空集可判定）。"],
                [String.raw`$\{\langle M\rangle \mid L(M)\text{ is recognizable}\}$ (PS3 Q3a)`, "可判定", "不适用：所有合法 TM 均满足，性质平凡。"],
                [String.raw`$\{\langle M\rangle \mid M\text{ has }\le 30\text{ states}\}$ (PS3 Q3b)`, "可判定", "不适用：为图灵机语法性质，非语言语义性质。"],
                [String.raw`$\{\langle M\rangle \mid M\text{ halts on }\varepsilon\}$ (PS3 Q3c)`, "不可判定", "不适用：停机性依赖机器行为而非 $L(M)$（同识 $\\emptyset$ 的两机可一停一循环），须直接归约 $\\text{HALT}_{\\text{TM}}$。"],
                [String.raw`$\{\langle M\rangle \mid L(M)\text{ 可被偶数状态 TM 识别}\}$ (PS3 Q3d)`, "可判定", "不适用：任意 TM 增加 1 个不可达状态即得偶数状态，故为平凡全集。"],
                [String.raw`$\{\langle M\rangle \mid L(M)\text{ 可被}\le 30\text{态}\le 30\text{符号 TM 识别}\}$ (PS3 Q3e)`, "不可判定", "适用：按 $L(M)$ 定义的语义性质，且非平凡（含 $\\emptyset$，但受限 TM 仅有限台故仅含有限个语言）。"]
              ]
            },
            workedExample: {
              title: "PS4 不可识别映射归约范例：L_finite 与 Practice Midterm L_even-acc",
              problem: String.raw`Show both $L_{\text{finite}} = \{\langle M\rangle \mid L(M)\text{ is finite}\}$ (PS4 Q3) and $L_{\text{even-acc}} = \{\langle M\rangle \mid \forall x,\, M\text{ accepts } x \iff |x|\text{ is even}\}$ (Practice Midterm LA1) are unrecognizable.`,
              steps: [
                String.raw`**1. 通用归约框架（$\overline{A_{\text{TM}}} \le_m L$）**：给定 $\langle M, w\rangle$，构造全可计算函数 $f(\langle M,w\rangle) = \langle M_w\rangle$（$f$ 仅构造描述串而不运行 $M(w)$），使 $M$ 不接受 $w \implies \langle M_w\rangle\in L$，$M$ 接受 $w \implies \langle M_w\rangle\notin L$。`,
                String.raw`**2. $L_{\text{finite}}$ 的构造**：定义 $M_w$ 在输入 $x$ 上模拟 $M(w)$ 运行恰 $|x|$ 步；若在此步数内接受则接受 $x$，否则拒绝 $x$。
- 若 $M$ 不接受 $w$：$M_w$ 拒绝一切 $x$，故 $L(M_w)=\emptyset$（有限），$\langle M_w\rangle\in L_{\text{finite}}$；
- 若 $M$ 在 $t$ 步接受 $w$：$M_w$ 接受所有满足 $|x|\ge t$ 的无穷多字符串，故 $L(M_w)$ 无限，$\langle M_w\rangle\notin L_{\text{finite}}$。`,
                String.raw`**3. $L_{\text{even-acc}}$ 的构造**：定义 $M_w$ 在输入 $x$ 上：(a) 若 $|x|$ 为偶数则接受；(b) 若 $|x|$ 为奇数且 $x\ne 1$ 则拒绝；(c) 若 $x=1$ 则模拟 $M(w)$ 并同步其结果。
- 若 $M$ 不接受 $w$：$M_w$ 恰接受全体偶长串，故 $\langle M_w\rangle\in L_{\text{even-acc}}$；
- 若 $M$ 接受 $w$：$M_w$ 额外接受奇长串 $1$，故 $\langle M_w\rangle\notin L_{\text{even-acc}}$。`
              ],
              answer: String.raw`两者均满足 $\overline{A_{\text{TM}}} \le_m L$，因 $\overline{A_{\text{TM}}}$ 不可识别，故两者均不可识别。`
            }
          },
          {
            id: "4010-time-hierarchy",
            title: "渐近分析辨析、时间层级定理与 Gap Theorem 反例 (L10–L11 & PS5)",
            enTerm: "Time Hierarchy Theorem & Borodin-Trakhtenbrot Gap Theorem",
            importance: "core",
            explanation: String.raw`**1. 时间复杂度模型与多带模拟（L10–L11）**
- $\text{TIME}(T)$ 定义于单带图灵机；耗时 $T(n)$ 的 $k$-带图灵机可被单带图灵机在 $O(T(n)^2)$ 时间内模拟，因此 $\mathbf{P} = \bigcup_{k\ge 1}\text{TIME}(n^k)$ 对磁带数稳健（呼应扩展 Church-Turing 论题）。
- 典型对比：单带图灵机判定 PALINDROME 耗时 $\Theta(n^2)$，两带仅需 $O(n)$；PS5 Q2 判定 $\{w:|w|=2^k\}$ 两带耗时 $\Theta(n)$，单带每趟隔项划去耗时 $\Theta(n(1+\nu_2(n)))$（$n=2^k$ 时为 $\Theta(n\log n)$）。

**2. 时间层级定理（L11）**
- **带时钟对角化（弱版）**：对时间可构造的 $T(n)\ge n$，定义 $Y = \{\langle M\rangle \mid M \text{ rejects }\langle M\rangle \text{ within } T(|\langle M\rangle|)\text{ steps}\}$。多带带时钟 UTM 耗时 $O(n\cdot T(n))$，转单带为 $O(T(n)^2 n^2) = O(T(n)^4)$，故 $Y\in\text{TIME}(T^4)\setminus\text{TIME}(o(T))$。取 $T(n)=2^n$ 即得可判定但不属于 $\mathbf{P}$ 的语言。
- **强时间层级定理（Strong THT）**：若 $f(n)\log f(n) = o(g(n))$ 且 **$g$ 是时间可构造（time-constructible）的**（即存在 TM 在输入 $1^n$ 上 $O(g(n))$ 步内输出 $1^{g(n)}$），则 $\text{TIME}(f) \subsetneq \text{TIME}(g)$。直接推论：$\text{TIME}(n)\subsetneq\text{TIME}(n^2)\subsetneq\cdots$ 且 $\mathbf{P}\subsetneq\mathbf{EXPTIME}$。
- **Gap Theorem（Trakhtenbrot 1964 / Borodin 1972，L11 p.22 & PS5 Q1d）**：存在**可计算（computable）**但非时间可构造的函数 $h:\mathbb{N}\to\mathbb{N}$，使得 $\text{TIME}(h(n)) = \text{TIME}(2^{h(n)})$。`,
            formulas: [
              {
                label: "强时间层级定理与 Gap 定理对比",
                latex: String.raw`f\log f = o(g) \;\land\; g \text{ time-constructible} \implies \text{TIME}(f) \subsetneq \text{TIME}(g); \qquad \exists \text{ computable } h:\; \text{TIME}(h)=\text{TIME}(2^h)`,
                note: String.raw`定理前提中的 time-constructible 条件不可弱化为 computable。`
              }
            ],
            pitfalls: [
              String.raw`**PS5 Q1(b) 误区**：存在某台最坏耗时 $2^n$ 的图灵机判定 $L$，并不蕴含 $L\notin\mathbf{P}$，因为可能存在另一台多项式时间图灵机判定同一语言 $L$。`,
              String.raw`**PS5 Q1(e) 误区**：$A\le_P B$ 且 $A\in\mathbf{P}$ 不能推出 $B\in\mathbf{P}$（反例：$\emptyset\le_P A_{\text{TM}}$）。正确蕴含方向为 $B\in\mathbf{P}\Rightarrow A\in\mathbf{P}$。`,
              String.raw`**Practice Midterm MC3 误区**：最坏运行时间 $T_B(n)=\Theta(n^2)$ 与 $T_C(n)=\Theta(n\log n)$ 并不蕴含对**所有**输入 $C$ 均快于 $B$（$B$ 在特定输入上可能为 $O(n)$），仅蕴含对充分大 $n$ **存在**长度 $n$ 的输入使 $C$ 快于 $B$。`
            ]
          },
          {
            id: "4010-np-verifier",
            title: "NP 验证器定义四要素与基础多项式归约 (L12, PS5, Practice Midterm)",
            enTerm: "NP Verifier (Completeness, Soundness, Certificate Size, Poly-Time)",
            importance: "high",
            explanation: String.raw`依据 Tutorial Midterm 的评分标准，证明语言 $L\in\mathbf{NP}$ 须完整交代以下四项：
1. **证书定义与多项式长度（Certificate & Size）**：明确给出证书 $c$ 的结构并证明 $|c|\le\text{poly}(|x|)$（例如 COMPOSITE 的非平凡因子 $1<d<N$ 满足二进制长度 $\le |x|$；INDEPENDENT-SET 的 $k$ 顶点子集长度为 $O(|V|\log|V|)$）。
2. **验证器流程（Verifier $V(x,c)$）**：明确写出确定性验证步骤。
3. **完备性与可靠性（Completeness & Soundness）**：证明 $x\in L \implies \exists c, V(x,c)=1$ 且 $x\notin L \implies \forall c, V(x,c)=0$。
4. **多项式运行时间（Runtime）**：说明 $V(x,c)$ 在输入长度 $|x|$ 的多项式时间内停机。

**常用图论归约关系**：$\text{INDEPENDENT-SET}\le_P\text{CLIQUE}$ 只需将 $\langle G, k\rangle$ 映射为补图 $\langle\overline{G}, k\rangle$（PS5 Q3b）；$G$ 含大小 $k$ 的独立集 $\iff \overline{G}$ 含大小 $k$ 的团 $\iff G$ 含大小 $|V|-k$ 的顶点覆盖（VC）。`,
            pitfalls: [
              String.raw`**SUBSET-SUM 输入长度度量**：$\langle a_1,\dots,a_n, T\rangle$ 的输入规模为各整数二进制表示位数之和 $\Theta(\sum \log a_i)$ 而非数值 $T$。验证证书 $I\subseteq[n]$ 仅需 $n$ 次二进制加法（多项式时间），而动态规划算法耗时 $O(nT)$，关于输入位数仍为指数级（伪多项式时间）。`
            ]
          }
        ]
      }
    ],

    /* =========================================================================
     * QUIZ BANK — 32 Interactive Questions (15 Quiz 4 + 17 Final Core)
     * ========================================================================= */
    quizBank: [
      /* ---------- QUIZ 4 QUESTIONS (15 items, all tagged "Quiz 4") ---------- */
      {
        id: "4010-q01",
        type: "tf",
        tags: ["Quiz 4", "空间复杂度", "概念辨析"],
        difficulty: "medium",
        question: String.raw`由 Savitch 定理 $\text{NSPACE}(s(n)) \subseteq \text{SPACE}(s(n)^2)$ 与推论 $\mathbf{NPSPACE} = \mathbf{PSPACE}$，可以推出 $\mathbf{L} = \mathbf{NL}$。`,
        answer: false,
        explanation: String.raw`**结论：False。**
当 $s(n)=\log n$ 时，Savitch 定理仅给出 $\mathbf{NL} = \text{NSPACE}(\log n) \subseteq \text{SPACE}(\log^2 n)$。因为 $(\log n)^2 \ne O(\log n)$，而多项式族在平方运算下封闭（$(n^k)^2 = n^{2k}$），故 Savitch 定理推出 $\mathbf{NPSPACE}=\mathbf{PSPACE}$，但无法推出 $\mathbf{L}=\mathbf{NL}$。`,
        trap: String.raw`多项式在平方下封闭，对数函数在平方下不封闭；$\mathbf{L}\stackrel{?}{=}\mathbf{NL}$ 仍是公开问题。`,
        topicId: "4010-space-savitch"
      },
      {
        id: "4010-q02",
        type: "tf",
        tags: ["Quiz 4", "空间复杂度", "概念辨析"],
        difficulty: "medium",
        question: String.raw`若将 $\mathbf{NL}$ 定义中的证书验证器改为“工作带空间仍为 $O(\log n)$，但允许双向反复读取多项式长度证书带 $c$”，则该模型所定义的复杂度类仍为 $\mathbf{NL}$。`,
        answer: false,
        explanation: String.raw`**结论：False。**
若允许 $O(\log n)$ 空间验证器反复回读多项式长度的证书 $c$，则该验证器可逐条扫描 3-SAT 子句并反复回溯查阅证书中各变量的赋值，从而能够验证整个 $\mathbf{NP}$。只有在强制证书带**从左到右只读一次（read-once）**时，模型才等价于 $\mathbf{NL}$。`,
        trap: String.raw`去掉“只读一次”约束后，对数空间验证器定义的类为 $\mathbf{NP}$ 而非 $\mathbf{NL}$。`,
        topicId: "4010-space-savitch"
      },
      {
        id: "4010-q03",
        type: "mcq",
        tags: ["Quiz 4", "空间复杂度"],
        difficulty: "medium",
        question: String.raw`在包含链 $\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE} = \mathbf{NPSPACE}$ 中，下列哪一项是目前已经严格证明成立的？`,
        options: [
          String.raw`$\mathbf{L} \subsetneq \mathbf{P}$`,
          String.raw`$\mathbf{NL} \subsetneq \mathbf{NP}$`,
          String.raw`$\mathbf{L} \subsetneq \mathbf{PSPACE}$`,
          String.raw`$\mathbf{NP} \subsetneq \mathbf{PSPACE}$`
        ],
        answer: 2,
        explanation: String.raw`**结论：选项 C（$\mathbf{L} \subsetneq \mathbf{PSPACE}$）。**
由空间层级定理（L18），$\mathbf{L} = \text{SPACE}(\log n) \subsetneq \text{SPACE}(\log n\cdot\log\log n) \subseteq \text{SPACE}(n) \subseteq \mathbf{PSPACE}$，故 $\mathbf{L} \subsetneq \mathbf{PSPACE}$ 严格成立。其余三项均尚未证明。`,
        trap: String.raw`仅能证明包含链首尾严格分离（$\mathbf{L}\subsetneq\mathbf{PSPACE}$），不能推出其中某一对具体相邻类的严格分离。`,
        topicId: "4010-space-savitch"
      },
      {
        id: "4010-q04",
        type: "short",
        tags: ["Quiz 4", "对数空间", "PS8"],
        difficulty: "medium",
        question: String.raw`证明：若 $A \le_L B$ 且 $B \in \mathbf{L}$，则 $A \in \mathbf{L}$。说明为何不能先由转换器 $M_f$ 计算并存储完整的 $f(x)$ 再运行 $M_B$。`,
        answer: String.raw`**1. 不能完整存储 $f(x)$ 的原因**：$O(\log n)$ 空间转换器 $M_f$ 至多运行 $2^{O(\log n)} = \text{poly}(n)$ 步，因此输出长度 $|f(x)|$ 可达 $\text{poly}(n)$，无法存入 $O(\log n)$ 工作带。

**2. 构造（按需重算第 $i$ 位）**：设计两带机 $M_A$ 模拟 $M_B(f(x))$：
1. 工作带仅存储 $M_B$ 自身的工作带内容（$O(\log|f(x)|)=O(\log n)$ 格）及指针 $i\in\{1,\dots,|f(x)|\}$（$O(\log n)$ 比特），记录 $M_B$ 虚拟输入磁头当前所在的字符位置；
2. 每当 $M_B$ 需读取 $f(x)$ 第 $i$ 位时，$M_A$ 暂停 $M_B$，从头重新模拟 $M_f(x)$（耗费 $O(\log n)$ 工作空间）并维护输出计数器 $\text{pos}$（$O(\log n)$ 比特）；跳过前 $i-1$ 个输出符号，捕获第 $i$ 个输出符号交付给 $M_B$ 后清空临时重算空间并继续模拟 $M_B$；
3. $M_B$ 停机时，$M_A$ 同步接受或拒绝。总空间为 $O(\log n)$，故 $A\in\mathbf{L}$。`,
        rubric: [
          String.raw`指出 $|f(x)|$ 可达 $\text{poly}(n)$，超出 $O(\log n)$ 工作空间`,
          String.raw`仅维护虚拟输入磁头下标 $i$（$O(\log n)$ 比特）`,
          String.raw`说明每次读第 $i$ 位时重算 $M_f(x)$、按计数器截获第 $i$ 位并释放复用空间`
        ],
        explanation: String.raw`按需重算输出位是对数空间归约封闭性（$B\in\mathbf{L}\Rightarrow A\in\mathbf{L}$、$B\in\mathbf{NL}\Rightarrow A\in\mathbf{NL}$）及传递性的统一证明方法。`,
        topicId: "4010-logspace-nl"
      },
      {
        id: "4010-q05",
        type: "mcq",
        tags: ["Quiz 4", "PS8", "对数空间"],
        difficulty: "medium",
        question: String.raw`（PS8 Q1）为证明 $\text{STCONN} \le_L \text{CYCLE}$（设 $s \ne t$，$|V|=n$），下列哪一种对数空间归约构造是正确的？`,
        options: [
          String.raw`直接向原图 $G$ 添加一条边 $(t, s)$ 输出 $G'$`,
          String.raw`构造 $n$ 层图 $V\times\{0,\dots,n-1\}$，原边 $(u,v)$ 映射为前向边 $(u,i)\to(v,i+1)$，再添加回边 $(t,i)\to(s,0)$（$1\le i\le n-1$）`,
          String.raw`先在 $O(\log n)$ 空间内删除 $G$ 中所有原有环，再添加边 $(t,s)$`,
          String.raw`将 $G$ 的全部边反向，再添加边 $(s, t)$`
        ],
        answer: 1,
        explanation: String.raw`**结论：选项 B。**
选项 A 与 D 均未消除原图 $G$ 中与 $s,t$ 无关的原有环；选项 C 要求先判定原图哪些边位于环上，这本身等价于求解 $\text{CYCLE}$。选项 B 构造的分层 DAG 中，所有前向边使层号严格递增 1，从而前向边子图无环；于是 $G'$ 含环当且仅当存在经由回边 $(t,i)\to(s,0)$ 与前向路径 $(s,0)\rightsquigarrow(t,j)$ 的环，等价于 $G$ 存在 $s\rightsquigarrow t$ 路径。`,
        trap: String.raw`仅添加边 $(t,s)$ 在“$s\not\rightsquigarrow t$ 但 $G$ 含其他独立环”的反例上失效。`,
        topicId: "4010-logspace-nl"
      },
      {
        id: "4010-q06",
        type: "short",
        tags: ["Quiz 4", "PS8", "对数空间"],
        difficulty: "medium",
        question: String.raw`（PS8 Q3）在 $\text{STCONN} \le_L \text{2UNSAT}$ 的作业构造中，每条边 $u\to v$ 对应子句 $(\neg x_v \vee x_u)$，另加子句 $(x_t\vee x_t)$ 与 $(\neg x_s\vee\neg x_s)$。若 $t$ 不可从 $s$ 到达，请构造一个满足 $F_G$ 的真值赋值 $\alpha$ 并验证所有子句均成立。`,
        answer: String.raw`记 $R = \{v\in V : G \text{ 中存在从 } s \text{ 到 } v \text{ 的有向路径}\}$。构造真值赋值：
$$\alpha(x_v) = \begin{cases} 0, & v \in R, \\ 1, & v \notin R. \end{cases}$$
逐类验证：
1. 因 $s\in R$，$\alpha(x_s)=0 \implies (\neg x_s\vee\neg x_s) = 1$；
2. 因前提 $t\notin R$，$\alpha(x_t)=1 \implies (x_t\vee x_t) = 1$；
3. 对任意边 $u\to v\in E$，子句 $(\neg x_v\vee x_u)$ 为假当且仅当 $\alpha(x_v)=1$（$v\notin R$）且 $\alpha(x_u)=0$（$u\in R$）。但 $u\in R$ 且 $u\to v\in E$ 蕴含 $s\rightsquigarrow u\to v$ 即 $v\in R$，矛盾。故所有子句均为真。
（等价地，也可令能够到达 $t$ 的顶点集取 $1$、其余顶点取 $0$。）`,
        rubric: [
          String.raw`正确匹配反向蕴含子句构造赋值（$s$ 可达集 $R$ 赋 $0$、补集赋 $1$；或反可达 $t$ 集赋 $1$、补集赋 $0$）`,
          String.raw`验证两条单元子句 $(x_t\vee x_t)$ 与 $(\neg x_s\vee\neg x_s)$ 均满足`,
          String.raw`反证不存在边 $u\to v$ 从 $R$ 跨向 $V\setminus R$`
        ],
        explanation: String.raw`注意 PS8 原题给定的子句为 $(\neg x_v\vee x_u) \equiv (x_v\Rightarrow x_u)$，与常见正向蕴含对偶，因此可达集与补集的 0/1 赋值方向相应对调。`,
        topicId: "4010-logspace-nl"
      },
      {
        id: "4010-q07",
        type: "proof",
        tags: ["Quiz 4", "PS8", "对数空间"],
        difficulty: "medium",
        question: String.raw`（PS8 Q4）写出 $\text{STCONN} \le_L \text{STRONGLY-CONNECTED}$ 的完整对数空间归约构造与双方向正确性证明。`,
        answer: String.raw`**1. 归约构造**：给定 $\langle G, s, t\rangle$（$G=(V,E)$），在同一顶点集 $V$ 上构造有向图 $G'=(V, E')$：
$$E' = E \cup \{(v, s) : v\in V\} \cup \{(t, v) : v\in V\}.$$
**2. 对数空间可计算性**：三带转换器输出 $V$ 后，用两个 $O(\log n)$ 比特计数器枚举 $(u,v)\in V^2$，当 $(u,v)\in E$ 或 $v=s$ 或 $u=t$ 时输出边 $(u,v)$，工作空间 $O(\log n)$。
**3. 正向证明 ($\Rightarrow$)**：若 $G$ 存在路径 $s\rightsquigarrow t$，则对任意 $u,v\in V$，在 $G'$ 中存在路径 $u\to s\rightsquigarrow t\to v$，故 $G'$ 强连通。
**4. 反向证明 ($\Leftarrow$)**：若 $G'$ 强连通，则存在从 $s$ 到 $t$ 的有向路径。取其中一条最短（从而简单）的路径 $P=(w_0,w_1,\dots,w_k)$（$w_0=s, w_k=t$）。因 $P$ 不重复经过顶点，故不含 $(v,s)$ 形式的边（否则重返 $s$），也不含 $(t,v)$ 形式的边（否则提前离开 $t$）。因此 $P$ 全部由原边集 $E$ 中的边构成，即 $G$ 存在 $s\rightsquigarrow t$ 路径。`,
        rubric: [
          String.raw`正确构造 $E' = E \cup (V\times\{s\}) \cup (\{t\}\times V)$ 并说明 $O(\log n)$ 工作空间`,
          String.raw`正向构造任意点对的路径 $u\to s\rightsquigarrow t\to v$`,
          String.raw`反向明确取简单（最短）$s\rightsquigarrow t$ 路径并排除两类新增边`
        ],
        explanation: String.raw`反向证明的关键前提是选取简单（或最短）路径，否则一般行走可能反复经过新增边而无法直接对应原图路径。`,
        topicId: "4010-logspace-nl"
      },
      {
        id: "4010-q08",
        type: "mcq",
        tags: ["Quiz 4", "PS8", "对数空间"],
        difficulty: "hard",
        question: String.raw`（PS8 Q5）在证明 $\text{UCYCLE}\in\mathbf{L}$ 的循环邻接游走 $W(s,t)$ 中，为什么每次运行必在至多 $2m$ 次边转移内返回起点 $s$？`,
        options: [
          String.raw`因为无向图至多有 $m$ 条无向边，每条边最多被遍历一次`,
          String.raw`因为定义在 $2m$ 条有向边集合 $\vec{E}$ 上的转移映射 $\phi(u,v)=(v,\text{next}_v(u))$ 是双射，其每个轨道均为长度 $\le 2m$ 的纯循环`,
          String.raw`因为工作带记录了已访问边集以避免重复`,
          String.raw`因为任意无向图均存在长度为 $2m$ 的欧拉回路`
        ],
        answer: 1,
        explanation: String.raw`**结论：选项 B。**
$O(\log n)$ 工作带无法记录已访问边集（排除 C）；一条无向边可沿两个方向各走一次（排除 A）；一般无向图未必连通（排除 D）。转移规则 $\phi(u,v)=(v,\text{next}_v(u))$ 在大小 $2m$ 的有向边集 $\vec{E}$ 上存在唯一逆映射 $\phi^{-1}(v,w)=(\text{prev}_v(w),v)$，故为双射。有限集上的双射分解为不相交的纯循环，从 $(s,t)$ 出发至多 $2m$ 步必经过 $(\text{prev}_s(t),s)$ 回到 $s$。`,
        trap: String.raw`普通（非双射）有限函数可能进入不包含起点的循环；正是双射性保证了轨道必返回 $(s,t)$ 并因此经过终点为 $s$ 的边。`,
        topicId: "4010-logspace-nl"
      },
      {
        id: "4010-q09",
        type: "tf",
        tags: ["Quiz 4", "次对数空间与DFA", "概念辨析"],
        difficulty: "medium",
        question: String.raw`不存在任何不属于 $\text{SPACE}(1)$ 的语言属于 $\text{SPACE}(\log\log n)$。`,
        answer: false,
        explanation: String.raw`**结论：False。**
L22 证明了二进制计数器语言 $\text{Count} = \{0^k\#0^{k-1}1\#\cdots\#1^k : k\ge 1\}$ 属于 $\text{SPACE}(\log\log n)$，而 $\text{Count}$ 非正则（故不属于 $\text{SPACE}(1)$）。发生坍塌的范围是严格低于 $\log\log n$ 的 $o(\log\log n)$：$\text{SPACE}(o(\log\log n)) = \text{SPACE}(1) \subsetneq \text{SPACE}(\log\log n)$。`,
        trap: String.raw`严格区分 $o(\log\log n)$（坍塌为 $\text{SPACE}(1)$）与 $O(\log\log n)$（严格包含 $\text{SPACE}(1)$，含 $\text{Count}$）。`,
        topicId: "4010-sublog-dfa"
      },
      {
        id: "4010-q10",
        type: "mcq",
        tags: ["Quiz 4", "次对数空间与DFA", "PS9"],
        difficulty: "medium",
        question: String.raw`关于 2DFA、DFA 与常数空间 $\text{SPACE}(1)$，以下哪一项陈述是**错误**的？`,
        options: [
          String.raw`每个 $\text{SPACE}(1)$ 中的语言均可由某台 2DFA 判定`,
          String.raw`每个可由 2DFA 判定的语言均可由某台单向 DFA 判定`,
          String.raw`由于 2DFA 的输入磁头可以双向移动，存在一台 2DFA 能判定 $\{0^n 1^n \mid n \ge 0\}$`,
          String.raw`语言 $\{0^m 1^n \mid m,n \ge 0\}$ 可由 DFA 判定`
        ],
        answer: 2,
        explanation: String.raw`**结论：选项 C 错误。**
由 L23 定理，$\text{SPACE}(1) = \text{2DFA} = \text{DFA} = \text{Regular}$。由泵引理（PS9 Q2a）知 $\{0^n 1^n \mid n\ge 0\}$ 非正则，故不能被任何 DFA 判定，从而也不能被任何 2DFA 判定。`,
        trap: String.raw`2DFA 只有只读输入带而无工作带，无法在带上做标记或记录无界计数值，因此双向移动不提升可判定语言类。`,
        topicId: "4010-sublog-dfa"
      },
      {
        id: "4010-q11",
        type: "proof",
        tags: ["Quiz 4", "PS9", "次对数空间与DFA"],
        difficulty: "medium",
        question: String.raw`（PS9 Q2b 综合）使用泵引理证明 $\text{SQUARE} = \{0^{n^2} \mid n \ge 0\}$ 非正则，并推导出 $\text{SQUARE} \notin \text{SPACE}(\sqrt{\log\log n})$。`,
        answer: String.raw`**1. 证明 $\text{SQUARE}$ 非正则**：反设 $\text{SQUARE}$ 正则，设其泵长度为 $p\ge 1$。选取 $w = 0^{p^2}\in\text{SQUARE}$，满足 $|w|=p^2\ge p$。对任意满足 $|xy|\le p$ 与 $|y|\ge 1$ 的分解 $w=xyz$，必有 $y=0^k$，其中 $1\le k\le p$。令 $i=2$，则 $xy^2 z = 0^{p^2+k}$，其长度满足：
$$p^2 < p^2 + 1 \le p^2 + k \le p^2 + p < p^2 + 2p + 1 = (p+1)^2.$$
由于相邻完全平方数 $p^2$ 与 $(p+1)^2$ 之间不存在完全平方数，故 $xy^2 z\notin\text{SQUARE}$，与泵引理矛盾。因此 $\text{SQUARE}$ 非正则。

**2. 推导 $\text{SQUARE} \notin \text{SPACE}(\sqrt{\log\log n})$**：因 $\sqrt{\log\log n} = o(\log\log n)$，由次双对数空间坍塌定理与自动机等价链（L22–L23）：
$$\text{SPACE}\left(\sqrt{\log\log n}\right) = \text{SPACE}(1) = \text{2DFA} = \text{DFA} = \text{Regular}.$$
既已证得 $\text{SQUARE}$ 非正则，故 $\text{SQUARE}\notin\text{SPACE}(\sqrt{\log\log n})$。`,
        rubric: [
          String.raw`选取依赖 $p$ 的串 $w=0^{p^2}$ 并验证 $w\in\text{SQUARE}$ 且 $|w|\ge p$`,
          String.raw`对任意合法分解导出 $1\le |y|=k\le p$`,
          String.raw`取 $i=2$ 并用不等式 $p^2 < p^2+k < (p+1)^2$ 导出矛盾`,
          String.raw`结合 $\sqrt{\log\log n}=o(\log\log n)$ 与 $\text{SPACE}(o(\log\log n))=\text{Regular}$ 完成推论`
        ],
        explanation: String.raw`该题将泵引理（PS9）与次对数空间坍塌（L22–L23）直接结合，构成空间下界证明。`,
        topicId: "4010-sublog-dfa"
      },
      {
        id: "4010-q12",
        type: "short",
        tags: ["Quiz 4", "PS9", "次对数空间与DFA"],
        difficulty: "medium",
        question: String.raw`（PS9 Q3）设两台 DFA $M_1, M_2$ 各有 $n$ 个状态。证明：若两者在所有长度 $\le n^2-1$ 的字符串上判定一致，则 $L(M_1)=L(M_2)$。若状态数分别为 $n_1$ 与 $n_2$，该长度上界应改为多少？`,
        answer: String.raw`构造同步模拟 $(M_1, M_2)$ 的对称差乘积 DFA $M$：状态集 $Q = Q_1\times Q_2$（共 $n^2$ 个状态），接受集 $F = (F_1\times(Q_2\setminus F_2))\cup((Q_1\setminus F_1)\times F_2)$，从而 $L(M) = L(M_1)\triangle L(M_2)$。
反设 $L(M_1)\ne L(M_2)$，则 $L(M)\ne\emptyset$，取其中长度最短的字符串 $w$（长 $\ell=|w|$）。$M$ 在 $w$ 上依次经过 $\ell+1$ 个状态；若其中存在重复状态，删去两重复状态之间的子串可得更短的接受串，与最短性矛盾。故 $\ell+1 \le |Q| = n^2 \implies |w| = \ell \le n^2-1$，与两机在所有长度 $\le n^2-1$ 的串上一致矛盾。
当状态数分别为 $n_1, n_2$ 时，乘积状态数为 $n_1 n_2$，上界为 **$n_1 n_2 - 1$**。`,
        rubric: [
          String.raw`构造状态集 $Q_1\times Q_2$ 与对称差接受集 $F$`,
          String.raw`取最短区分串 $w\in L(M_1)\triangle L(M_2)$ 并通过去环说明 $\ell+1$ 个状态互异`,
          String.raw`得出 $|w|\le n^2-1$ 及推广结果 $n_1 n_2 - 1$`
        ],
        explanation: String.raw`乘积自动机将双机等价性归约为单机非空性，最短接受串无重复状态直接给出紧致界限。`,
        topicId: "4010-sublog-dfa"
      },
      {
        id: "4010-q13",
        type: "mcq",
        tags: ["Quiz 4", "L24讲义", "密码学与随机验证"],
        difficulty: "medium",
        question: String.raw`（L24 Freivalds 算法）独立运行 Freivalds 算法 $t$ 次检验 $n\times n$ 矩阵等式 $A\cdot B = C$（全部接受才接受）。若要求在 $A\cdot B\ne C$ 时拒绝概率至少为 $9/10$（L24 p.7 提问），最少需要重复多少次 $t$，总时间复杂度为多少？`,
        options: [
          String.raw`$t = 2$ 次，总时间 $O(n^2)$`,
          String.raw`$t = 4$ 次，总时间 $O(n^2)$`,
          String.raw`$t = 10$ 次，总时间 $O(n^3)$`,
          String.raw`$t = n$ 次，总时间 $O(n^3)$`
        ],
        answer: 1,
        explanation: String.raw`**结论：选项 B（$t=4$ 次，总时间 $O(n^2)$）。**
单次运行在 $AB\ne C$ 时的误接受概率至多 $1/2$，独立重复 $t$ 次全误接受的概率至多为 $(1/2)^t$。由 $1 - 2^{-t} \ge 9/10 \iff 2^t \ge 10$ 得最小正整数解 $t=4$（此时拒绝概率 $\ge 15/16 = 0.9375 > 0.9$，而 $t=3$ 时仅 $7/8=0.875<0.9$）。单次耗时 $O(n^2)$，重复常数 4 次仍为 $O(n^2)$。`,
        trap: String.raw`注意 $t=3$ 时 $1 - 1/8 = 0.875 < 0.9$ 不满足要求；同时须按 $A(Br)$ 顺序计算以保持 $O(n^2)$ 时间。`,
        topicId: "4010-crypto-l24"
      },
      {
        id: "4010-q14",
        type: "proof",
        tags: ["Quiz 4", "L24讲义", "密码学与随机验证"],
        difficulty: "medium",
        question: String.raw`（L24 p.11 留白证明）设 $A, B, C$ 为 $n\times n$ 矩阵且 $A\cdot B\ne C$。独立均匀随机选取 $r\in\{0,1\}^n$，证明 $\Pr[A(Br)\ne Cr]\ge 1/2$。`,
        answer: String.raw`令差矩阵 $D = A\cdot B - C$。因 $AB\ne C$，$D$ 至少有一个非零元素 $D_{ij}\ne 0$。事件 $A(Br) = Cr$ 等价于 $Dr = \mathbf{0}$，其必然蕴含第 $i$ 个分量为零：
$$(Dr)_i = D_{ij} r_j + \sum_{k\ne j} D_{ik} r_k = 0.$$
固定除 $r_j$ 以外的全部随机比特 $\{r_k\}_{k\ne j}$ 为任意值，令常数 $s = \sum_{k\ne j} D_{ik} r_k$。因 $D_{ij}\ne 0$，线性方程 $D_{ij} r_j + s = 0$ 至多有唯一实数解 $r_j = -s/D_{ij}$，故在 $\{0,1\}$ 中至多一个取值使 $(Dr)_i = 0$。由于 $r_j$ 独立于 $\{r_k\}_{k\ne j}$ 且均匀取自 $\{0,1\}$，得：
$$\Pr\big[(Dr)_i = 0 \mid \{r_k\}_{k\ne j}\big] \le \frac{1}{2}.$$
由全概率公式，$\Pr[Dr=\mathbf{0}] \le \Pr[(Dr)_i = 0] \le 1/2$，故拒绝概率 $\Pr[A(Br)\ne Cr] \ge 1/2$。`,
        rubric: [
          String.raw`定义 $D=AB-C$ 并选取非零元 $D_{ij}\ne 0$`,
          String.raw`写出第 $i$ 分量 $(Dr)_i = D_{ij} r_j + \sum_{k\ne j} D_{ik} r_k$`,
          String.raw`固定 $\{r_k\}_{k\ne j}$，利用 $D_{ij}\ne 0$ 证 $r_j\in\{0,1\}$ 至多一解，得条件概率 $\le 1/2$`,
          String.raw`应用全概率公式得出 $\Pr[\text{reject}]\ge 1/2$`
        ],
        explanation: String.raw`该证明为 L24 第 11 页的核心推导，关键技术为条件固定其余随机位（推迟决策）。`,
        topicId: "4010-crypto-l24"
      },
      {
        id: "4010-q15",
        type: "short",
        tags: ["Quiz 4", "L24讲义", "密码学与随机验证"],
        difficulty: "medium",
        question: String.raw`（L24 p.15 & p.21–22 文件指纹协议）(1) 证明任何零错误确定性文件指纹协议必满足 $|M|\ge |x|$；(2) 在随机素数指纹协议中，Alice 从前 $10n$ 个素数中均匀选 $p$ 发送 $M=(p, x\bmod p)$（$n=|x|$），证明 $|M|=O(\log n)$ 且 $x\ne y$ 时拒绝概率 $\ge 0.9$。`,
        answer: String.raw`**(1) 确定性下界**：若 $|M| < |x| = n$，则不同指纹消息数严格小于 $2^n$，而 $n$ 比特文件有 $2^n$ 个。由鸽巢原理，存在 $x_1\ne x_2$ 映射到相同指纹 $M_{\text{bad}}$。当 Bob 收到指纹 $M_{\text{bad}}$ 并下载文件 $x_1$ 时，无法区分原文件为 $x_1$ 或 $x_2$：若接受则在 $x=x_2$ 时出错，若拒绝则在 $x=x_1$ 时出错。故零错误确定性协议必满足 $|M|\ge|x|$。

**(2) 随机素数指纹分析**：
- **指纹长度**：第 $k$ 个素数满足 $p_k = O(k\log k)$，故 $p \le p_{10n} = O(n\log n)$。因此 $p$ 与 $x\bmod p < p$ 的二进制长度均为 $O(\log(n\log n)) = O(\log n) = O(\log|x|)$。
- **拒绝概率**：设 $x\ne y$（同长 $n$ 位，否则直接拒绝），则 $1\le |x-y| < 2^n$。设 $|x-y|$ 有 $m$ 个互异素因子，由每个素数 $\ge 2$ 得 $2^m \le |x-y| < 2^n \implies m < n$。Bob 误接受当且仅当 $p \mid |x-y|$，在前 $10n$ 个素数中至多 $m < n$ 个素数整除 $|x-y|$，故误接受概率 $\le m/(10n) < 0.1$，拒绝概率 $> 0.9$。`,
        rubric: [
          String.raw`用鸽巢原理构造碰撞对 $x_1\ne x_2$ 并指出 Bob 在 $(x_1, M_{\text{bad}})$ 上必有一类情形出错`,
          String.raw`利用 $p_{10n}=O(n\log n)$ 推导 $|M|=O(\log n)$`,
          String.raw`利用 $2^m\le|x-y|<2^n \Rightarrow m<n$ 推导误接受概率 $<0.1$`
        ],
        explanation: String.raw`从素数集合而非任意整数集合抽样的原因在于：正整数的普通因子数可随素因子数呈指数级增长，而互异素因子个数严格小于位宽 $n$。`,
        topicId: "4010-crypto-l24"
      },

      /* ---------- FINAL CORE QUESTIONS (13 items: PS6, PS7, M1–M3) ---------- */
      {
        id: "4010-q16",
        type: "tf",
        tags: ["Final", "PS6", "电路与NP完全", "概念辨析"],
        difficulty: "medium",
        question: String.raw`（PS6 Q1 & Q4）由于 $\text{PSIZE}$ 包含不可判定语言（如一元编码停机语言），因此 $A_{\text{TM}} \in \text{PSIZE}$，且 $A_{\text{TM}}$ 是 $\mathbf{NP}$-完全语言。`,
        answer: false,
        explanation: String.raw`**结论：False（两项陈述均错误）。**
1. 尽管 $\text{PSIZE}$ 包含部分不可判定语言（如 $U=\{1^n:\text{bin}(n)\in A_{\text{TM}}\}$），但 PS6 Q4(c) 证明了 **$A_{\text{TM}}\notin\text{PSIZE}$**（若 $A_{\text{TM}}\in\text{PSIZE}$，将可判定但 $\notin\text{PSIZE}$ 的语言 $L$ 的判定器 $D$ 硬编码入电路即可推出 $L\in\text{PSIZE}$，矛盾）。
2. PS6 Q1 表明 $A_{\text{TM}}$ 是 $\mathbf{NP}$-hard，但因不可判定故不属于 $\mathbf{NP}$，因此**不是** $\mathbf{NP}$-complete。`,
        trap: String.raw`“存在不可判定语言属于 $\text{PSIZE}$”并不蕴含“$A_{\text{TM}}\in\text{PSIZE}$”。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q17",
        type: "mcq",
        tags: ["Final", "PS6", "电路与NP完全"],
        difficulty: "medium",
        question: String.raw`（PS6 Q2）按本课定义（AND/OR 门无限制扇入，电路大小与深度仅计 AND/OR 门，公式大小计树叶子数），使用两层 DNF 电路计算 $\text{EXACTONE}_n(x_1,\dots,x_n)$ 时，其（电路大小，深度，展开后公式大小）分别为：`,
        options: [
          String.raw`$(\Theta(n^2),\; \Theta(\log n),\; \Theta(2^n))$`,
          String.raw`$(\Theta(n),\; \Theta(1),\; \Theta(n^2))$`,
          String.raw`$(\Theta(n),\; \Theta(n),\; \Theta(n))$`,
          String.raw`$(\Theta(2^n),\; \Theta(1),\; \Theta(n 2^n))$`
        ],
        answer: 1,
        explanation: String.raw`**结论：选项 B。**
$\text{EXACTONE}_n(x) = \bigvee_{i=1}^n (x_i \wedge \bigwedge_{j\ne i} \neg x_j)$ 含第 1 层 $n$ 个无限制扇入 AND 门与第 2 层 $1$ 个无限制扇入 OR 门，故电路大小 $= n+1 = \Theta(n)$、深度 $= 2 = \Theta(1)$。每个 AND 门扇出为 1 且有 $n$ 个输入文字，展开为布尔公式树后叶子总数为 $n^2 = \Theta(n^2)$。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q18",
        type: "short",
        tags: ["Final", "PS6", "电路与NP完全"],
        difficulty: "hard",
        question: String.raw`（PS6 Q5b）在证明奇偶函数公式下界 $L(\oplus_n) = \Omega(n\log n)$ 时，说明为何对出现次数最多的变量 $x_i$ 赋恰当常数，能够使化简后的公式在消去全部 $c_i\ge L(\oplus_n)/n$ 片 $x_i$ 叶子之外，再额外消去至少 1 片其他变量的叶子。`,
        answer: String.raw`选取极小公式 $F$ 中任意一个以文字 $\ell\in\{x_i, \neg x_i\}$ 为直接输入的门 $G$：
1. 若 $G$ 是 AND 门，选赋值 $x_i=b\in\{0,1\}$ 使 $\ell=0$（使 $G$ 恒输出 $0$）；若 $G$ 是 OR 门，选赋值 $x_i=b$ 使 $\ell=1$（使 $G$ 恒输出 $1$）；
2. 在该赋值下，不仅所有 $c_i \ge L(\oplus_n)/n$ 片标有 $x_i$ 或 $\neg x_i$ 的叶子被消去，门 $G$ 的整棵子树 $T_G$ 也坍塌为常数而被整体删除；
3. 由 PS6 Q5b(iii)（极小性论证），$T_G$ 不可能仅含 $x_i/\neg x_i$ 叶子（否则 $T_G$ 计算单变量函数 $0,1,x_i,\neg x_i$ 之一，可直接替换为更小结构而违背 $F$ 的极小性），故 $T_G$ 至少包含 1 片其他变量 $x_k$（$k\ne i$）的叶子，随 $T_G$ 一同消去。
由此得到核心递推 $L(\oplus_{n-1}) \le L(\oplus_n)(1 - \frac{1}{n}) - 1$，裂项求和得 $n(1+H_{n-1}) = \Omega(n\log n)$。`,
        rubric: [
          String.raw`依据门 $G$ 类型（AND/OR）选择使 $G$ 输出坍塌为常数的赋值 $x_i=b$`,
          String.raw`应用极小公式性质说明 $T_G$ 必含至少一片异于 $x_i$ 的变量叶子`,
          String.raw`写出递推式 $L(\oplus_{n-1}) \le L(\oplus_n)(1 - 1/n) - 1$`
        ],
        explanation: String.raw`若缺少额外的 “$-1$” 项，递推 $L(\oplus_{n-1}) \le L(\oplus_n)(1-1/n)$ 仅导出线性下界 $L(\oplus_n)\ge n$；该额外消去的叶子是获得调和级数累加项的关键。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q19",
        type: "short",
        tags: ["Final", "电路与NP完全"],
        difficulty: "medium",
        question: String.raw`在证明 Cook-Levin 定理（$\text{CIRCUIT-SAT}\le_P\text{SAT}$）时，为何不能直接将布尔电路按树展开为等价布尔公式？请写出正确归约方法。`,
        answer: String.raw`**1. 直接展开失效的原因**：布尔电路为 DAG，门的扇出允许 $\ge 2$。若直接按树展开为无共享节点的布尔公式，每次复用均需复制对应子电路，深度 $d$ 的电路展开后公式规模可达 $\Omega(2^d)$，超出多项式时间归约限制。

**2. 正确归约（Tseitin 变换）**：先将多扇入门拆为二叉树，再为电路 $C$ 的每个门 $g$ 引入新变量 $z_g$，用 $O(1)$ 条至多 3 文字的子句刻画每个门的输入输出等价关系（例如 $g=a\wedge b$ 编码为 $(\neg z_g\vee a)\wedge(\neg z_g\vee b)\wedge(z_g\vee\neg a\vee\neg b)$），最后合取输出单元子句 $(z_{\text{out}})$。所得公式规模为线性 $O(|C|)$ 且与原电路等可满足。`,
        rubric: [
          String.raw`指出电路门扇出 $\ge 2$ 会导致树展开规模呈指数增长`,
          String.raw`写出 Tseitin 变换：引入门变量 $z_g$、局部等价子句及 $(z_{\text{out}})$`,
          String.raw`说明线性规模 $O(|C|)$ 与等可满足性`
        ],
        explanation: String.raw`Tseitin 变换以辅助变量替代子电路复制，同时保持多项式规模与可满足性等价。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q20",
        type: "mcq",
        tags: ["Final", "PS7", "电路与NP完全"],
        difficulty: "basic",
        question: String.raw`（PS7 Q1 & Q3）下列关于 SAT 自归约与 Double-SAT 的陈述中，哪一项是正确的？`,
        options: [
          String.raw`利用 SAT 判定 oracle 找出 $n$ 变量公式的一个满足赋值，最少需要 $\Omega(2^n)$ 次调用`,
          String.raw`映射 $F \mapsto F \vee y$（$y$ 为新变量）构成 $\text{SAT}\le_P\text{Double-SAT}$ 的合法归约`,
          String.raw`映射 $F \mapsto F \wedge (y \vee \neg y)$（$y$ 为新变量）构成 $\text{SAT}\le_P\text{Double-SAT}$ 的合法归约`,
          String.raw`若 $\text{Double-SAT} \in \mathbf{P}$，仅能推出 $\text{SAT} \in \mathbf{NP}$，不能推出 $\mathbf{P} = \mathbf{NP}$`
        ],
        answer: 2,
        explanation: String.raw`**结论：选项 C。**
A 错：PS7 Q1 证明至多 $n+1$ 次 oracle 调用即可求出满足赋值；B 错：当 $F$ 不可满足时，$F\vee y$ 在 $y=1$ 下有 $2^n$ 个满足赋值，破坏等价性；D 错：因 $\text{SAT}\le_P\text{Double-SAT}$，若 $\text{Double-SAT}\in\mathbf{P}$ 则 $\text{SAT}\in\mathbf{P}$ 进而 $\mathbf{P}=\mathbf{NP}$。C 正确：$F\wedge(y\vee\neg y)$ 将满足赋值数恰乘以 2（$0\mapsto 0$，$\ge 1\mapsto\ge 2$）。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q21",
        type: "proof",
        tags: ["Final", "PS7", "电路与NP完全"],
        difficulty: "medium",
        question: String.raw`（PS7 Q2）写出 $\text{3SAT} \le_P \text{CLIQUE}$ 的图构造规则与阈值 $k$，并证明：若 $G_\varphi$ 含大小 $\ge k$ 的团，则 3-CNF 公式 $\varphi = C_1\wedge\cdots\wedge C_m$ 必可满足。`,
        answer: String.raw`**1. 构造规则与阈值**：对每个子句 $C_i=(\ell_{i,1}\vee\ell_{i,2}\vee\ell_{i,3})$ 的 3 个文字出现建顶点 $v_{i,1}, v_{i,2}, v_{i,3}$（共 $3m$ 个顶点）。对不同两点 $v_{i,j}$ 与 $v_{r,s}$，连无向边当且仅当：$i\ne r$（不同子句）且 $\ell_{i,j}\ne\neg\ell_{r,s}$（非互补文字）。令 $k = m$。

**2. 反向证明（存在大小 $\ge m$ 的团 $\implies \varphi$ 可满足）**：
1. 设 $S$ 为 $G_\varphi$ 中大小 $\ge m$ 的团。因同子句内的顶点间无边，$S$ 在每个子句中至多包含 1 个顶点；从而必有 $|S|=m$ 且每个子句 $C_i$ 恰有唯一顶点 $v_{i,j_i}\in S$。
2. 构造赋值 $\alpha$：对每个变量 $x$，若选中文字集 $\{\ell_{i,j_i}\}_{i=1}^m$ 包含 $x$ 则置 $\alpha(x)=1$；若包含 $\neg x$ 则置 $\alpha(x)=0$；若均未出现则任置 $0$。
3. **良定义性（无冲突）**：由于 $S$ 是团，任意两选中顶点间有边，故对应文字不互补，不会同时包含 $x$ 与 $\neg x$。
4. 在 $\alpha$ 下每个选中文字 $\ell_{i,j_i}$ 均为真，因此所有 $m$ 条子句均满足，$\varphi\in\text{3SAT}$。`,
        rubric: [
          String.raw`正确给出 $3m$ 个顶点、两条连边条件（不同子句且非互补）与阈值 $k=m$`,
          String.raw`利用同子句无边说明每子句恰选 1 点`,
          String.raw`显式定义赋值 $\alpha$ 并证明其无变量冲突（良定义）`
        ],
        explanation: String.raw`在反向证明中，必须明确验证构造出的真值赋值 $\alpha$ 是良定义的（不存在同一变量既被要求为 1 又被要求为 0）。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q22",
        type: "tf",
        tags: ["Final", "PS7", "电路与NP完全", "概念辨析"],
        difficulty: "medium",
        question: String.raw`（PS7 Q5）复杂度类 $\mathbf{coNP}$ 的定义是所有不属于 $\mathbf{NP}$ 的语言的集合，即 $\mathbf{coNP} = \{L \mid L\notin\mathbf{NP}\}$。`,
        answer: false,
        explanation: String.raw`**结论：False。**
$\mathbf{coNP}$ 的正确定义是补语言属于 $\mathbf{NP}$ 的语言集合：$\mathbf{coNP} = \{L \mid \overline{L}\in\mathbf{NP}\}$。事实上 $\mathbf{P} \subseteq \mathbf{NP}\cap\mathbf{coNP}$，而 $\mathbf{NP}$ 与 $\mathbf{coNP}$ 并非互斥集合。`,
        trap: String.raw`语言取补得到的复杂度类（$\{L\mid\overline{L}\in\mathcal{C}\}$）不同于复杂度类本身的集合补（$\{L\mid L\notin\mathcal{C}\}$）。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q23",
        type: "tf",
        tags: ["Final", "期中回顾", "时间复杂度", "概念辨析"],
        difficulty: "hard",
        question: String.raw`（PS5 Q1d）对任意一对满足 $f(n)\log f(n) = o(g(n))$ 且 $g$ 是可计算函数（computable）的 $f,g:\mathbb{N}\to\mathbb{N}$，必有 $\text{TIME}(f(n)) \subsetneq \text{TIME}(g(n))$。`,
        answer: false,
        explanation: String.raw`**结论：False。**
强时间层级定理要求 $g$ 为**时间可构造（time-constructible）**函数（且 $g(n)=\Omega(n)$），而非仅要求可计算。由 Borodin–Trakhtenbrot Gap Theorem（L11 p.22），存在可计算函数 $h(n)\ge n$ 使 $\text{TIME}(h(n)) = \text{TIME}(2^{h(n)})$；取 $f=h, g=2^h$ 满足 $f\log f=o(g)$ 且 $g$ 可计算，但两时间类相等。此外，取次线性 $g(n)=\Theta(\sqrt{n})$ 亦可构成反例（$\text{TIME}(f)=\text{TIME}(g)=\text{TIME}(1)$）。`,
        trap: String.raw`命题将前提中的 time-constructible 弱化为 computable，导致 Gap 定理反例成立。`,
        topicId: "4010-computability-time"
      },
      {
        id: "4010-q24",
        type: "mcq",
        tags: ["Final", "期中回顾", "Rice定理"],
        difficulty: "medium",
        question: String.raw`（PS3 Q3）下列四个语言中，哪一个可以直接应用 Rice 定理证明其不可判定？`,
        options: [
          String.raw`$L_1 = \{\langle M\rangle \mid M \text{ 最多有 } 30 \text{ 个状态}\}$`,
          String.raw`$L_2 = \{\langle M\rangle \mid M \text{ 在空串 } \varepsilon \text{ 上停机}\}$`,
          String.raw`$L_3 = \{\langle M\rangle \mid L(M) \text{ 可被某台偶数状态的 TM 识别}\}$`,
          String.raw`$L_4 = \{\langle M\rangle \mid L(M) \text{ 可被某台最多 } 30 \text{ 状态且最多 } 30 \text{ 带符号的 TM 识别}\}$`
        ],
        answer: 3,
        explanation: String.raw`**结论：选项 D（$L_4$）。**
- $L_1$ 为图灵机语法性质，可判定；
- $L_2$ 虽不可判定，但停机性依赖机器行为而非 $L(M)$（同识 $\emptyset$ 的两台机器可一停一循环），不满足 Rice 定理的语义性前提，须直接从 $\text{HALT}_{\text{TM}}$ 归约；
- $L_3$ 为平凡全集（任意 TM 添加 1 个不可达状态即可得偶数状态），可判定；
- $L_4$ 按 $L(M)$ 定义（满足语义性）且非平凡（含 $\emptyset$，但受限 TM 仅有有限台故仅含有限个语言，不含全体可识别语言），满足 Rice 定理全部条件。`,
        trap: String.raw`应用 Rice 定理前须依次核验：(1) 语义性（仅依赖 $L(M)$）；(2) 非平凡性（存在满足与不满足的 TM）。`,
        topicId: "4010-computability-time"
      },
      {
        id: "4010-q25",
        type: "tf",
        tags: ["Final", "期中回顾", "可计算性", "概念辨析"],
        difficulty: "medium",
        question: String.raw`（PS3 Q1）语言 $L = \{\langle M\rangle \mid L(M) = \overline{A_{\text{TM}}}\}$ 是不可判定的。`,
        answer: false,
        explanation: String.raw`**结论：False（$L$ 是可判定的）。**
因为 $\overline{A_{\text{TM}}}$ 是不可识别语言，不存在任何图灵机 $M$ 满足 $L(M) = \overline{A_{\text{TM}}}$。因此 $L = \emptyset$，永远拒绝一切输入的图灵机即判定 $L$。`,
        trap: String.raw`Rice 定理要求性质 $P$ 是**可识别语言**的非空真子集，而 $\overline{A_{\text{TM}}}$ 不属于可识别语言集合，导致 $L$ 退化为空集。`,
        topicId: "4010-computability-time"
      },
      {
        id: "4010-q26",
        type: "mcq",
        tags: ["Final", "期中回顾", "可计算性"],
        difficulty: "medium",
        question: String.raw`（Practice Midterm MC2）下列哪一项假设必然推出语言 $L$ 是可判定的？`,
        options: [
          String.raw`存在可判定语言 $A$ 使得 $L \subseteq A$`,
          String.raw`存在可判定语言 $A$ 使得 $A \le_m L$`,
          String.raw`补语言 $\overline{L}$ 是可判定的`,
          String.raw`$L = A \cup B$，且 $A$ 或 $B$ 中至少有一个可判定`
        ],
        answer: 2,
        explanation: String.raw`**结论：选项 C。**
A 错：取 $A=\{0,1\}^*$，任意不可判定语言均为其子集；B 错：归约方向相反，$L\le_m A$ 才能推出 $L$ 可判定（反例 $\emptyset\le_m A_{\text{TM}}$）；D 错：取 $A=A_{\text{TM}}, B=\emptyset$。C 正确：互换 $\overline{L}$ 判定器的接受与拒绝状态即得 $L$ 的判定器。`,
        topicId: "4010-computability-time"
      },
      {
        id: "4010-q27",
        type: "short",
        tags: ["Final", "期中回顾", "可计算性"],
        difficulty: "medium",
        question: String.raw`（Practice Midterm LA2 & PS3 Q4）确定语言 $L = \{\langle M\rangle \mid L(M) \text{ 包含至少一个形如 } 0^n 1^n \;(n\ge 0) \text{ 的串}\}$ 的可判定性与可识别性，并给出证明要点。`,
        answer: String.raw`**结论**：$L$ **不可判定**但**可识别**。
1. **可识别性（交错模拟 Dovetailing）**：枚举候选序列 $s_0=\varepsilon, s_1=01, \dots, s_k=0^k 1^k$。识别器 $R$ 分阶段运行：在第 $i$ 阶段（$i=1,2,\dots$）对 $s_0, s_1, \dots, s_i$ 各自模拟 $M$ 多运行 1 步；一旦某串被接受，$R$ 立即接受。若存在 $s_k\in L(M)$ 在 $t$ 步内接受，则 $R$ 必在第 $k+t$ 阶段接受；否则永不接受。
2. **不可判定性（$A_{\text{TM}}\le_m L$ 或 Rice 定理）**：给定 $\langle M,w\rangle$，构造 $M_w$：输入 $x$，若 $x\ne 01$ 拒绝；若 $x=01$ 则模拟 $M(w)$ 并同步其接受结果。于是 $L(M_w)=\{01\}$（若 $M$ 接受 $w$）或 $\emptyset$（否则），故 $\langle M,w\rangle\in A_{\text{TM}} \iff \langle M_w\rangle\in L$。`,
        rubric: [
          String.raw`正确判断分类：不可判定且可识别`,
          String.raw`使用分阶段交错模拟（Dovetailing）避免在单个不终结输入上停滞`,
          String.raw`给出正确的归约 $A_{\text{TM}}\le_m L$ 或完整核验 Rice 定理两条件`
        ],
        explanation: String.raw`若顺序逐串运行直至停机，则一旦某前置输入导致 $M$ 循环，后续可接受输入将永远无法执行。`,
        topicId: "4010-computability-time"
      },
      {
        id: "4010-q28",
        type: "short",
        tags: ["Final", "PS7", "电路与NP完全"],
        difficulty: "medium",
        question: String.raw`（PS7 Q4）写出将 5-文字子句 $C = (\ell_1 \vee \ell_2 \vee \ell_3 \vee \ell_4 \vee \ell_5)$ 拆分为等价 3-CNF 的公式，并说明为何当 $\ell_1=\dots=\ell_5=0$ 时拆分公式不可满足。`,
        answer: String.raw`引入 $5 - 3 = 2$ 个全新辅助变量 $y_1, y_2$，构造等价 3-CNF：
$$C' = (\ell_1 \vee \ell_2 \vee y_1) \wedge (\neg y_1 \vee \ell_3 \vee y_2) \wedge (\neg y_2 \vee \ell_4 \vee \ell_5).$$
**不可满足证明**：若 $\ell_1=\dots=\ell_5=0$，第 1 条子句 $(0\vee 0\vee y_1)$ 要求 $y_1=1$；代入第 2 条子句得 $(0\vee 0\vee y_2)$，要求 $y_2=1$；代入第 3 条子句得 $(\neg 1\vee 0\vee 0) = 0$，矛盾。反之若存在 $\ell_j=1$，令 $j$ 之前的辅助变量全取 $1$、$j$ 之后的辅助变量全取 $0$ 即可同时满足全部 3 条子句。`,
        rubric: [
          String.raw`引入 $k-3=2$ 个新变量并正确写出 3 条 3-CNF 子句`,
          String.raw`给出推导链 $y_1=1 \Rightarrow y_2=1 \Rightarrow$ 末子句为假`,
          String.raw`简述某 $\ell_j=1$ 时的满足赋值方式`
        ],
        explanation: String.raw`不同原始长子句必须使用互不相交的新辅助变量集合。`,
        topicId: "4010-circuits-cooklevin"
      },
      {
        id: "4010-q29",
        type: "tf",
        tags: ["Final", "L24–L27密码学", "概念辨析"],
        difficulty: "medium",
        question: String.raw`（L25 Crypto II）只要 One-Time Pad 的密钥 $k$ 是均匀随机生成的且长度 $\ell \ge |m|$，Alice 就可以用同一段密钥 $k$ 加密两条不同消息 $m, m'$ 而依然保持信息论安全。`,
        answer: false,
        explanation: String.raw`**结论：False。**
若复用同一密钥 $k$ 得到 $c = (m+k)\bmod 26$ 与 $c' = (m'+k)\bmod 26$，窃听者 Charlie 只需计算 $c - c' \equiv m - m' \pmod{26}$ 即可消去密钥并直接泄露两条明文的差。OTP 仅在密钥严格**只使用一次**时才具有信息论安全。`,
        trap: String.raw`OTP 完美安全要求三条件缺一不可：均匀随机、$|k|\ge|m|$、绝不复用。`,
        topicId: "4010-crypto-l24"
      },
      {
        id: "4010-q30",
        type: "mcq",
        tags: ["Final", "L24–L27密码学"],
        difficulty: "medium",
        question: String.raw`（L25 & L27）根据 Shannon 定理与密码学困难性理论，以下哪一项陈述是**正确**的？`,
        options: [
          String.raw`信息论安全可以通过比明文更短的伪随机密钥（$|k| = O(\log|m|)$）实现`,
          String.raw`Caesar 密码本质上是复用长度为 $1$ 的密钥的退化 OTP，可通过字母频率分析攻破`,
          String.raw`所有 $\mathbf{NP}$-完全问题都自动是平均情况困难（hard-on-average）的，可直接用于公钥密钥交换`,
          String.raw`Diffie-Hellman 协议基于信息论安全，即使对手拥有大规模量子计算机也无法攻破`
        ],
        answer: 1,
        explanation: String.raw`**结论：选项 B 正确。**
A 错：Shannon 定理证明信息论安全必满足 $|k|\ge|m|$；C 错：$\mathbf{NP}$-完全仅刻画最坏情况困难，而密码学需平均情况困难（Discrete Log 与 Factoring 被猜想位于 $\mathbf{NP}$-intermediate）；D 错：DH 是计算安全而非信息论安全，且 Shor 算法（1994）可在量子计算机上多项式时间求解离散对数。`,
        topicId: "4010-crypto-l24"
      },
      {
        id: "4010-q31",
        type: "short",
        tags: ["Final", "L24–L27密码学"],
        difficulty: "medium",
        question: String.raw`（L27 快速模幂与生成元）(1) 说明为何用反复平方计算 $a^b\bmod n$ 是多项式时间算法，而朴素连乘 $b-1$ 次不是；(2) 对素数 $p=7$，分别验证 $g=3$ 与 $g=2$ 是否为 $\mathbb{Z}_7^*$ 的生成元。`,
        answer: String.raw`**(1) 复杂度分析**：输入 $(a,b,n)$ 的编码比特长度为 $L = O(\log a + \log b + \log n)$。朴素连乘执行 $b-1 = \Theta(2^{\log b})$ 次乘法，关于输入比特长度是**指数时间**。反复平方（快速模幂）每次将指数 $b$ 折半并在每步对 $n$ 取模，仅需 **$O(\log b)$** 次模乘，关于输入比特长度为多项式（线性）时间。

**(2) 生成元验证（$\mathbb{Z}_7^* = \{1,2,3,4,5,6\}$）**：
- **$g=3$**：$3^1\equiv 3,\; 3^2\equiv 2,\; 3^3\equiv 6,\; 3^4\equiv 4,\; 3^5\equiv 5,\; 3^6\equiv 1 \pmod 7$，生成了全部 6 个元素，故 **$3$ 是生成元**。
- **$g=2$**：$2^1\equiv 2,\; 2^2\equiv 4,\; 2^3\equiv 1 \pmod 7$，之后以周期 3 循环，无法生成 $\{3,5,6\}$，故 **$2$ 不是生成元**。`,
        rubric: [
          String.raw`区分数值大小 $b$ 与输入比特长度 $\log b$，指出反复平方为 $O(\log b)$ 次模乘`,
          String.raw`列出 $3^1,\dots,3^6\bmod 7$ 遍历 $\mathbb{Z}_7^*$（生成元）`,
          String.raw`列出 $2^1,2^2,2^3\bmod 7$ 仅得 $\{2,4,1\}$（非生成元）`
        ],
        explanation: String.raw`在算法复杂度中，整数输入的规模按其二进制位数 $\log b$ 而非数值 $b$ 度量。`,
        topicId: "4010-crypto-l24"
      },
      {
        id: "4010-q32",
        type: "short",
        tags: ["Final", "L24–L27密码学"],
        difficulty: "medium",
        question: String.raw`（L27 Diffie-Hellman 协议）写出 Diffie-Hellman 公钥密钥交换协议的完整步骤（含双方运算量、依赖的困难假设及量子威胁），并在公开参数 $p=23, g=5$、秘密值 $a=4, b=3$ 下算出双方发送的公开值与最终共享密钥 $k$。`,
        answer: String.raw`**1. 协议步骤**：公开大素数 $p$ 与 $\mathbb{Z}_p^*$ 的生成元 $g$。
- Alice 秘密选 $a\in\mathbb{Z}_p^*$，计算并公开 $x = g^a \bmod p$；
- Bob 秘密选 $b\in\mathbb{Z}_p^*$，计算并公开 $y = g^b \bmod p$；
- Alice 算 $k = y^a \bmod p = g^{ab}\bmod p$（$O(\log a)$ 次模乘），Bob 算 $k = x^b \bmod p = g^{ab}\bmod p$（$O(\log b)$ 次模乘），随后将 $k$ 用作单次 OTP 密钥。
- **安全性**：依赖 **Diffie-Hellman Assumption**（仅知 $p,g,g^a\bmod p,g^b\bmod p$ 无法高效算得 $g^{ab}\bmod p$，已知最佳攻击为求解离散对数）；在量子计算下可被 **Shor (1994)** 算法多项式时间攻破，需向 PQC 过渡。

**2. 数值演算（$p=23, g=5, a=4, b=3$）**：
- $x = 5^4 \bmod 23 = 25^2 \bmod 23 \equiv 2^2 = 4$；
- $y = 5^3 \bmod 23 = 5\cdot 25 \equiv 5\cdot 2 = 10$；
- $k = y^a \bmod 23 = 10^4 \bmod 23 \equiv 8^2 \bmod 23 = 64 \bmod 23 = 18$（验证：$x^b \bmod 23 = 4^3 \bmod 23 = 64 \bmod 23 = 18$）。`,
        rubric: [
          String.raw`正确写出公开 $(p,g)$、发送 $x=g^a\bmod p$ 与 $y=g^b\bmod p$、双方算出 $k=g^{ab}\bmod p$`,
          String.raw`指明 $O(\log a)/O(\log b)$ 复杂度、DH 假设/离散对数以及 Shor 算法量子威胁`,
          String.raw`准确算出 $x=4, y=10, k=18$`
        ],
        explanation: String.raw`该数值例题直接出自 L27 p.13，考试常考协议流程、复杂度分析与小素数手算。`,
        topicId: "4010-crypto-l24"
      }
    ],

    /* =========================================================================
     * FLASHCARDS — 28 Concise Academic Cards
     * ========================================================================= */
    flashcards: [
      {
        id: "4010-fc01",
        tags: ["Quiz 4", "空间复杂度"],
        front: String.raw`写出核心复杂度类包含链（从 $\text{SPACE}(o(\log\log n))$ 到 $\mathbf{EXPTIME}$），并标出所有已严格证明的不等式。`,
        hint: "结合次对数坍塌、空间层级、Savitch 与时间层级定理",
        back: String.raw`$\text{Regular} = \text{DFA} = \text{2DFA} = \text{SPACE}(1) = \text{SPACE}(o(\log\log n)) \subsetneq \text{SPACE}(\log\log n) \subseteq \mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE} = \mathbf{NPSPACE} \subseteq \mathbf{EXPTIME}$。已证严格分离：$\text{SPACE}(1)\subsetneq\text{SPACE}(\log\log n)$、$\mathbf{L}\subsetneq\mathbf{PSPACE}$、$\mathbf{P}\subsetneq\mathbf{EXPTIME}$。`
      },
      {
        id: "4010-fc02",
        tags: ["Quiz 4", "空间复杂度"],
        front: String.raw`陈述 Savitch 定理（L19–L20）及其核心空间分析，并说明为何不能推出 $\mathbf{L}=\mathbf{NL}$ 或 $\mathbf{P}=\mathbf{NP}$。`,
        hint: "STCONN 空间界 + NSPACE(s) 空间界",
        back: String.raw`$\text{STCONN}\in\text{SPACE}(\log k\log n)$；对 $s(n)\ge\log n$，$\text{NSPACE}(s(n))\subseteq\text{SPACE}(s(n)^2)$。中点分治递归深度 $O(s(n))$，每层占 $O(s(n))$ 且串行清空复用工作带，总空间 $O(s(n)^2)$。对 $\mathbf{NL}$ 仅得 $\text{SPACE}(\log^2 n)$，故推不出 $\mathbf{L}=\mathbf{NL}$；运行时间为 $2^{O(s^2)}$，故推不出 $\mathbf{P}=\mathbf{NP}$。`
      },
      {
        id: "4010-fc03",
        tags: ["Quiz 4", "空间复杂度"],
        front: String.raw`本课程如何通过验证器定义 $\text{NSPACE}(s)$ / $\mathbf{NL}$？去掉“只读一次”约束会导致什么结果？`,
        hint: "L18–L20 证书带限制",
        back: String.raw`存在工作空间 $O(s(n))$ 的验证器 $V$ 使 $x\in L \iff \exists c, V(x,c)=1$，且 $V$ 只能从左到右单向读取证书带 $c$ 一次（read-once）。若允许双向反复读取多项式长证书，对数空间验证器可验证 3-SAT，模型将等价于 $\mathbf{NP}$。`
      },
      {
        id: "4010-fc04",
        tags: ["Quiz 4", "对数空间"],
        front: String.raw`如何证明对数空间归约封闭性：$A \le_L B$ 且 $B \in \mathbf{L} \implies A \in \mathbf{L}$？`,
        hint: "为何不能存储完整的 $f(x)$？",
        back: String.raw`因 $|f(x)|$ 可达 $\text{poly}(n)$，无法存入 $O(\log n)$ 工作带。仅存储 $M_B$ 虚拟输入磁头的位置 $i$（$O(\log n)$ 比特）；每次 $M_B$ 需读第 $i$ 位时，从头重算 $M_f(x)$ 并用输出计数器截获第 $i$ 位，随后清空重算空间。总空间为 $O(\log n)$。`
      },
      {
        id: "4010-fc05",
        tags: ["Quiz 4", "PS8", "对数空间"],
        front: String.raw`PS8 Q1：如何构造 $\text{STCONN} \le_L \text{CYCLE}$？为何不能直接向原图添加边 $(t,s)$？`,
        hint: "考虑原图已含无关环的情形",
        back: String.raw`直接添加 $(t,s)$ 在原图已有无关环时失效。正确构造（$s\ne t$）：建 $n$ 层 DAG $V\times\{0,\dots,n-1\}$，原边 $(u,v)$ 变为升层边 $(u,i)\to(v,i+1)$（前向边无环），再添加回边 $(t,i)\to(s,0)$（$1\le i\le n-1$）。$s=t$ 时直接输出固定 2-环。`
      },
      {
        id: "4010-fc06",
        tags: ["Quiz 4", "PS8", "对数空间"],
        front: String.raw`PS8 Q3：写出 $\text{STCONN} \le_L \text{2UNSAT}$ 的作业子句构造，以及 $s\not\rightsquigarrow t$ 时的满足赋值。`,
        hint: "注意作业原题使用反向蕴含 $(\\neg x_v \\vee x_u)$",
        back: String.raw`每条边 $u\to v$ 对应子句 $(\neg x_v \vee x_u)$（$x_v\Rightarrow x_u$），加 $(x_t\vee x_t)$ 与 $(\neg x_s\vee\neg x_s)$。若 $s\not\rightsquigarrow t$，记 $R$ 为 $s$ 可达集，令 $v\in R \Rightarrow x_v=0$、$v\notin R \Rightarrow x_v=1$，不存在边从 $R$ 跨向 $V\setminus R$，全部子句满足。`
      },
      {
        id: "4010-fc07",
        tags: ["Quiz 4", "PS8", "对数空间"],
        front: String.raw`PS8 Q4：写出 $\text{STCONN} \le_L \text{STRONGLY-CONNECTED}$ 的边集构造与反向证明关键步骤。`,
        hint: "向 $s$ 连入边、从 $t$ 连出边",
        back: String.raw`令 $E' = E \cup (V\times\{s\}) \cup (\{t\}\times V)$。反向证明取 $G'$ 中从 $s$ 到 $t$ 的简单（最短）路径 $P$，由顶点不重复性质排除一切新增边 $(v,s)$ 与 $(t,v)$，故 $P$ 全由原边构成。`
      },
      {
        id: "4010-fc08",
        tags: ["Quiz 4", "PS8", "对数空间"],
        front: String.raw`PS8 Q5：无向图判环 $\text{UCYCLE}\in\mathbf{L}$ 的循环邻接游走 $W(s,t)$ 成功判据是什么？为何至多 $2m$ 步停机？`,
        hint: "首次返回 $s$ 的进入边 + 有向边双射 $\\phi$",
        back: String.raw`$W(s,t)$ 经 $s\to t$ 出发，到 $v$ 后转向 $v\to\text{next}_v(u)$，首次返回 $s$ 时停止；若从非 $t$ 顶点进入 $s$ 则成功。有环当且仅当存在成功运行。因 $2m$ 条有向边上的转移 $\phi(u,v)=(v,\text{next}_v(u))$ 为双射，轨道为长度 $\le 2m$ 的纯循环，故至多 $2m$ 步必返回 $s$。`
      },
      {
        id: "4010-fc09",
        tags: ["Quiz 4", "次对数空间与DFA"],
        front: String.raw`写出 $\text{Count}$ 的定义，并说明为何它在任意输入（含非法输入）上均仅耗 $O(\log\log n)$ 空间。`,
        hint: "总长 $n=\\Theta(k 2^k)$ + 逐位轮询 $i=1,2,\\dots$",
        back: String.raw`$\text{Count} = \{0^k\#0^{k-1}1\#\cdots\#1^k : k\ge 1\}$，总长 $n=\Theta(k2^k)$。算法按右起第 $i=1,2,\dots$ 位逐轮扫描全输入检验末 $i$ 位是否按模 $2^i$ 逐块递增：只有通过第 $i$ 轮（强制至少 $2^i$ 块即 $n\ge 2^i \Rightarrow i\le\log_2 n$）才递增 $i$，故恒用 $O(\log i)=O(\log\log n)$ 空间。`
      },
      {
        id: "4010-fc10",
        tags: ["Quiz 4", "次对数空间与DFA"],
        front: String.raw`概述次双对数空间坍塌定理 $\text{SPACE}(o(\log\log n)) = \text{SPACE}(1)$ 的证明框架。`,
        hint: "最短超限输入 $w$ + 交叉序列计数 $2^{2^{O(k)}}$",
        back: String.raw`反设空间无界，取触及第 $k$ 格工作带的最短输入 $w$（触及瞬间磁头在 $p$）。工作构型数 $C(k)=2^{O(k)}$；判定器不循环故交叉序列长 $\le 2C(k)$，总数 $\le 2^{2^{O(k)}}$。在 $p$ 较长一侧（$\ge n/2$ 个边界），若 $n/2 > 2^{2^{O(k)}}$ 则存在 $X_i=X_j$，删去 $w_{i+1..j}$ 得更短超限串，矛盾。故 $k=\Omega(\log\log n)$。`
      },
      {
        id: "4010-fc11",
        tags: ["Quiz 4", "次对数空间与DFA"],
        front: String.raw`简述 Shepherdson 转移表如何证明每台 2DFA 均等价于单向 DFA。`,
        hint: "前缀 $u$ 的有限摘要 $(r_u, T_u)$",
        back: String.raw`对已读前缀 $u$ 仅记录两项有限信息：(1) $r_u$ 为从 $(\vdash, q_0)$ 出发首次右离 $u$ 的状态（或 acc/rej/loop）；(2) $T_u: Q\to Q\cup\{\text{acc},\text{rej},\text{loop}\}$ 为从右侧各状态重返 $u$ 后下次右离的结果。状态总数至多 $(|Q|+3)^{|Q|+1}=O(1)$，读入下一字符 $a$ 时仅凭 $(r_u, T_u)$ 与 $\delta(\cdot,a)$ 递推得 $(r_{ua}, T_{ua})$。`
      },
      {
        id: "4010-fc12",
        tags: ["Quiz 4", "PS9", "次对数空间与DFA"],
        front: String.raw`写出正则语言泵引理的三条性质，及用其反证非正则的四步量词顺序。`,
        hint: "区分全称量词与存在量词",
        back: String.raw`$\exists p\ge 1,\; \forall w\in A\,(|w|\ge p),\; \exists w=xyz$ 满足：(1) $|xy|\le p$，(2) $|y|\ge 1$，(3) $\forall i\ge 0,\; xy^i z\in A$。
反证顺序：任给 $p\ge 1$ $\to$ 构造 $w\in A$（$|w|\ge p$）$\to$ 任取合法分解 $w=xyz$（$|xy|\le p, |y|\ge 1$）$\to$ 选定 $i\ge 0$ 证 $xy^i z\notin A$。`
      },
      {
        id: "4010-fc13",
        tags: ["Quiz 4", "PS9", "次对数空间与DFA"],
        front: String.raw`PS9 Q3：为何两台 $n$-状态 DFA 在长度 $\le n^2-1$ 的所有串上一致即必有 $L(M_1)=L(M_2)$？`,
        hint: "对称差乘积 DFA 的最短接受串",
        back: String.raw`构造识别 $L(M_1)\triangle L(M_2)$ 的乘积 DFA（状态数 $|Q_1\times Q_2|=n^2$）。若 $L(M_1)\ne L(M_2)$，取最短接受串 $w$（长 $\ell$），其经过的 $\ell+1$ 个状态必互异（否则删环得更短接受串），故 $\ell+1\le n^2 \implies |w|\le n^2-1$。`
      },
      {
        id: "4010-fc14",
        tags: ["Quiz 4", "L24讲义"],
        front: String.raw`L24（Presentation 4.pdf）：写出 Freivalds 矩阵乘法验证算法、复杂度与 $\Pr[\text{reject}]\ge 1/2$ 的证明核心。`,
        hint: "随机向量 $r\in\{0,1\}^n$ + 差矩阵 $D=AB-C$",
        back: String.raw`独立均匀抽 $r\in\{0,1\}^n$，在 $O(n^2)$ 时间内检验 $A(Br)=Cr$。若 $AB\ne C$，取 $D_{ij}\ne 0$ 并固定其余全部 $r_k\,(k\ne j)$，则 $D_{ij}r_j + \sum_{k\ne j} D_{ik}r_k = 0$ 对 $r_j\in\{0,1\}$ 至多一解，故 $\Pr[(Dr)_i=0]\le 1/2 \implies \Pr[\text{reject}]\ge 1/2$。重复 4 次拒真率 $\ge 15/16 > 9/10$。`
      },
      {
        id: "4010-fc15",
        tags: ["Quiz 4", "L24讲义"],
        front: String.raw`L24（Presentation 4.pdf）：列出密码学三大核心目标，并写出随机素数文件指纹协议的长度界与拒绝概率证明。`,
        hint: "A / I / C + 前 $10n$ 个素数",
        back: String.raw`三大目标：Authenticity（真实性）、Integrity（完整性）、Confidentiality（机密性）。指纹协议：从前 $10n$ 个素数均匀抽 $p$ 发 $M=(p, x\bmod p)$。由 $p_{10n}=O(n\log n)$ 得 $|M|=O(\log|x|)$；若 $x\ne y$，由 $2^m\le|x-y|<2^n$ 知至多 $m<n$ 个素因子，故误接受率 $< n/(10n)=0.1$、拒绝率 $>0.9$。（确定性由鸽巢原理必满足 $|M|\ge|x|$。）`
      },
      {
        id: "4010-fc16",
        tags: ["Final", "PS6", "电路与NP完全"],
        front: String.raw`区分 $\mathbf{P}\subsetneq\text{PSIZE}$（L14）与 $A_{\text{TM}}\notin\text{PSIZE}$（PS6 Q4）两个结论及其证明思路。`,
        hint: "一元不可判定语言 vs. 固定判定器 $D$ 硬编码归约",
        back: String.raw`两者并行成立：$\text{PSIZE}$ 包含一元不可判定语言 $U=\{1^n:\text{bin}(n)\in A_{\text{TM}}\}$（$O(1)$ 电路），故 $\mathbf{P}\subsetneq\text{PSIZE}$；但 PS6 Q4 借香农下界暴力构造出可判定且 $\notin\text{PSIZE}$ 的语言 $L$，若 $A_{\text{TM}}\in\text{PSIZE}$，将 $L$ 的判定器 $D$ 固定为电路常数输入即得 $L\in\text{PSIZE}$，矛盾。`
      },
      {
        id: "4010-fc17",
        tags: ["Final", "PS6", "电路与NP完全"],
        front: String.raw`写出无限制扇入香农下界（PS6 Q3，$n\ge 4$）的核心计数界，以及奇偶函数公式复杂度 $L(\oplus_n)$ 的上下界（PS6 Q5）。`,
        hint: "$2^{1+r^2+2nr}$ vs. $2^{2^n}$；$O(n^2)$ vs. $\\Omega(n\\log n)$",
        back: String.raw`对任意 $n\ge 4$ 与 $s=\lfloor 2^{n/2}/4\rfloor$，大小 $\le s$ 的无限制扇入电路至多计算 $(s+1)2^{1+s^2+2ns}\le 2^{\frac{11}{16}\cdot 2^n} < 2^{2^n}$ 个函数。奇偶公式叶子数满足上界 $L(\oplus_n)=O(n^2)$ 与 Subbotovskaya 下界 $L(\oplus_n)\ge n(1+H_{n-1})=\Omega(n\log n)$。`
      },
      {
        id: "4010-fc18",
        tags: ["Final", "电路与NP完全"],
        front: String.raw`概述 L16–L17 证明 $\text{TIME}(T)\subseteq\text{SIZE}(T^2)$ 与 Cook-Levin 定理的三步链条，并解释 $\Delta_M$ 为何依赖 4 个块。`,
        hint: "TM 历史 $\\to$ CIRCUIT-SAT $\\to$ Tseitin $\\to$ SAT",
        back: String.raw`三步链条：(1) 4-块局部转移 $B'_i=\Delta_M(B_{i-1},B_i,B_{i+1},B_{i+2})$（源于 $uqv$ 编码中左移跨度）构造 $O(T^2)$ 电路；(2) 将验证器输入 $w$ 固定为常数证 $\text{CIRCUIT-SAT}$ 为 NP-complete；(3) 用 Tseitin 变换引入门变量 $z_g$ 在 $O(|C|)$ 时间内归约至 $\text{SAT}$。`
      },
      {
        id: "4010-fc19",
        tags: ["Final", "PS7", "电路与NP完全"],
        front: String.raw`汇总 PS7 四大算法与归约：(1) SAT 搜索转判定调用次数；(2) $\text{3SAT}\le_P\text{CLIQUE}$ 边规则；(3) $\text{SAT}\le_P\text{Double-SAT}$；(4) CNF 拆 3-SAT。`,
        hint: "$n+1$；不同子句非互补；$F\\wedge(y\\vee\\neg y)$；$k-3$ 新变量",
        back: String.raw`(1) 至多 $n+1$ 次 oracle 调用（1 次判可满足 + $n$ 次试探 $x_i=0$）；(2) 不同子句且非互补文字连边，$k=m$；(3) $F\wedge(y\vee\neg y)$；(4) $(\ell_1\vee\ell_2\vee y_1)\wedge(\neg y_1\vee\ell_3\vee y_2)\wedge\cdots\wedge(\neg y_{k-3}\vee\ell_{k-1}\vee\ell_k)$。`
      },
      {
        id: "4010-fc20",
        tags: ["Final", "PS7", "电路与NP完全"],
        front: String.raw`写出 $\mathbf{coNP}$ 的准确定义，并简述如何证明 $\mathbf{NP}\cap\mathbf{coNP}$ 对对称差 $\oplus$ 封闭（PS7 Q5）。`,
        hint: "四台多项式验证器 $V_1, \\overline{V}_1, V_2, \\overline{V}_2$",
        back: String.raw`$\mathbf{coNP} = \{L \mid \overline{L}\in\mathbf{NP}\}$。当 $L_1,L_2\in\mathbf{NP}\cap\mathbf{coNP}$ 时，用分支标志位 $b$ 组合四台验证器，分别按 $(L_1\cap\overline{L_2})\cup(\overline{L_1}\cap L_2)$ 验证 $L_1\oplus L_2\in\mathbf{NP}$、按 $(L_1\cap L_2)\cup(\overline{L_1}\cap\overline{L_2})$ 验证 $\overline{L_1\oplus L_2}\in\mathbf{NP}$。`
      },
      {
        id: "4010-fc21",
        tags: ["Final", "期中回顾", "Rice定理"],
        front: String.raw`精确陈述 Rice 定理，并给出两个不适用该定理的典型例子（一可判定、一不可判定）。`,
        hint: "语义性 + 非平凡性",
        back: String.raw`若 $P$ 是可识别语言的非空真子集（仅依赖 $L(M)$），则 $L_P=\{\langle M\rangle:L(M)\in P\}$ 不可判定。
不适用例 1（可判定，语法性质）：$\{\langle M\rangle : M\text{ 有 }\le 30\text{ 个状态}\}$；
不适用例 2（不可判定，非语义行为性质）：$\{\langle M\rangle : M\text{ 在 }\varepsilon\text{ 上停机}\}$（须直接归约 $\text{HALT}_{\text{TM}}$）。`
      },
      {
        id: "4010-fc22",
        tags: ["Final", "期中回顾", "可计算性"],
        front: String.raw`为何证明语言 $B$ 不可识别必须使用映射归约 $\overline{A_{\text{TM}}}\le_m B$，而不能使用一般图灵归约？`,
        hint: "识别器对不属于语言的输入未必停机",
        back: String.raw`图灵归约允许翻转子程序输出，但识别器在输入不属于语言时可能不停机，无法翻转（例如 $A_{\text{TM}}$ 与 $\overline{A_{\text{TM}}}$ 互为图灵归约，但前者可识别而后者不可识别）。映射归约严格保持成员关系而不翻转，故由 $B$ 的识别器可直接构造 $A$ 的识别器。`
      },
      {
        id: "4010-fc23",
        tags: ["Final", "期中回顾", "时间复杂度"],
        front: String.raw`区分强时间层级定理（L11）与 Gap Theorem（PS5 Q1d）的核心前提差异。`,
        hint: "time-constructible vs. computable",
        back: String.raw`强时间层级定理要求 $f\log f = o(g)$ 且 **$g$ 时间可构造（time-constructible）**，由此推出 $\text{TIME}(f)\subsetneq\text{TIME}(g)$。Gap Theorem 表明：若仅要求 $h$ **可计算（computable）**，则存在 $h$ 使 $\text{TIME}(h)=\text{TIME}(2^h)$。`
      },
      {
        id: "4010-fc24",
        tags: ["Final", "期中回顾", "可计算性"],
        front: String.raw`写出 $A_{\text{TM}}^{\text{cert}}$（L13）的定义，并说明为何步数参数 $1^t$ 必须采用一元编码而非二进制。`,
        hint: "验证器需实际模拟 $t$ 步",
        back: String.raw`$A_{\text{TM}}^{\text{cert}} = \{\langle M\rangle x 0^m 1^t \mid \exists c\,(|c|\le m),\, M \text{ accepts } (x,c) \text{ in } t \text{ steps}\}$。若 $t$ 采用二进制编码，模拟 $t$ 步耗时为输入长度的指数级（不属于 $\mathbf{NP}$）；采用一元编码 $1^t$ 使输入长度 $\ge t$，模拟 $t$ 步即为多项式时间。`
      },
      {
        id: "4010-fc25",
        tags: ["Final", "L24–L27密码学"],
        front: String.raw`L25：区分信息论安全（Information-Theoretic）与计算安全（Computational），并陈述 Shannon 定理。`,
        hint: "无限制算力 vs. 困难假设；密钥长度下界",
        back: String.raw`信息论安全要求即使对手算力无限也无法获取明文信息（代表：单次使用的 OTP）；计算安全要求对手在无法求解某困难问题（如离散对数、分解）时无法破译。Shannon 定理：信息论安全必须事先共享与明文至少等长的随机密钥（$|k|\ge|m|$），从而引出计算安全与公钥交换。`
      },
      {
        id: "4010-fc26",
        tags: ["Final", "L24–L27密码学"],
        front: String.raw`L25：写出 OTP 加解密公式、密钥复用攻击原理，以及 Caesar 密码与 OTP 的关系。`,
        hint: "$c - c' \\equiv m - m' \\pmod{26}$",
        back: String.raw`OTP：$c_i=(m_i+k_i)\bmod 26$，$m_i=(c_i-k_i)\bmod 26$。若复用密钥 $k$ 得 $c, c'$，则 $c-c'\equiv m-m'\pmod{26}$ 直接消去密钥泄露明文差。Caesar 密码即对每个字符重复使用同一 1 字符密钥 $k$，保留字母相对频率，可被频率分析（`e` 最高频）攻破。`
      },
      {
        id: "4010-fc27",
        tags: ["Final", "L24–L27密码学"],
        front: String.raw`L27：密码学为何不能直接用最坏情况 NP-完全问题？对比模加、模乘与模幂的可逆性及快速模幂复杂度。`,
        hint: "hard-on-average / NP-intermediate；$O(\\log b)$ 反复平方",
        back: String.raw`密码学需要**平均情况困难（hard-on-average）**问题（猜想位于 $\mathbf{NP}$-intermediate，如离散对数、分解）。快速模幂（反复平方）在 $O(\log b)$ 次模乘内算 $a^b\bmod n$（多项式时间）。模加 $g+i\bmod p$ 与模乘 $gi\bmod p$ 均可在 $O(\log p+\log g+\log i)$ 内求逆，唯模幂的逆（离散对数）被猜想经典困难。`
      },
      {
        id: "4010-fc28",
        tags: ["Final", "L24–L27密码学"],
        front: String.raw`L27：写出 Diffie-Hellman 协议流程、生成元定义、Diffie-Hellman 假设及量子威胁。`,
        hint: "$x=g^a\\bmod p, y=g^b\\bmod p \\Rightarrow k=g^{ab}\\bmod p$；Shor (1994)",
        back: String.raw`生成元 $g\in\mathbb{Z}_p^*$ 满足 $\{g^i\bmod p\}=\mathbb{Z}_p^*$。协议：公开 $(p,g)$，Alice 发 $x=g^a\bmod p$、Bob 发 $y=g^b\bmod p$，双方各在 $O(\log a)/O(\log b)$ 步算出 $k=g^{ab}\bmod p$ 作为单次 OTP 密钥。安全基于 DH 假设（由 $p,g,g^a,g^b$ 难求 $g^{ab}$）；Shor 算法（1994）可在量子机上多项式时间破译离散对数（Harvest Now, Decrypt Later $\Rightarrow$ PQC）。`
      }
    ],

    /* =========================================================================
     * CHEAT SHEET — A4 One-Sided Handwritten Cheat Sheet Blueprint
     * ========================================================================= */
    cheatSheet: {
      title: "CSC4010 双面可印刷 A4 速查纸（Final 携带稿）",
      subtitle: "Final 允许携带 1 张双面可印刷 A4 Cheat Paper（可直接点击「A4 紧凑打印」双面打印 1 张携带进场）",
      printTip: "本表 01–08 八个区块可直接双面打印至 1 张 A4 纸：建议正面排布 01–04（全局复杂度链、Savitch、对数空间归约 PS8、次对数空间/2DFA/泵引理 PS9），背面排布 05–08（L24–L27 密码学全套、电路与 Cook-Levin PS6/PS7、前半学期边界与反例）。",
      sections: [
        {
          title: "01 · 全局复杂度包含链与层级定理",
          badge: "核心框架",
          items: [
            {
              label: "完整包含链",
              value: String.raw`$\text{Regular} = \text{DFA} = \text{2DFA} = \text{SPACE}(1) = \text{SPACE}(o(\log\log n)) \subsetneq \text{SPACE}(\log\log n) \subseteq \mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE} = \mathbf{NPSPACE} \subseteq \mathbf{EXPTIME}$`
            },
            {
              label: "已证严格分离",
              value: String.raw`$\text{SPACE}(1) \subsetneq \text{SPACE}(\log\log n)$；$\mathbf{L} \subsetneq \mathbf{PSPACE}$；$\mathbf{P} \subsetneq \mathbf{EXPTIME}$；$\mathbf{P} \subsetneq \text{PSIZE}$`
            },
            {
              label: "时间-空间包含",
              value: String.raw`$\text{SPACE}(s) \subseteq \text{TIME}(2^{O(s)})$（前提 $s\ge\log n$）；推论 $\mathbf{L}\subseteq\mathbf{NL}\subseteq\mathbf{P}$`
            },
            {
              label: "强时间层级定理",
              value: String.raw`$f\log f = o(g)$ 且 $g$ **time-constructible** $\implies \text{TIME}(f)\subsetneq\text{TIME}(g)$`,
              note: String.raw`Gap 定理反例：仅要求 computable 时存在 $\text{TIME}(h)=\text{TIME}(2^h)$。`
            },
            {
              label: "空间层级定理",
              value: String.raw`$s$ space-constructible $\implies \text{SPACE}(s)\subsetneq\text{SPACE}(s\log s)$`
            }
          ]
        },
        {
          title: "02 · Savitch 定理、NL 与对数空间归约 (L18–L22)",
          badge: "Quiz 4",
          items: [
            {
              label: "NSPACE(s) / NL",
              value: String.raw`$O(s)$ 工作带 + 证书带从左到右只读一次；部分构型 $C=(uqv,i,j)$，总数 $2^{O(s)}$`
            },
            {
              label: "Savitch 定理",
              value: String.raw`$\text{STCONN}\in\text{SPACE}(\log k\log n)$；$\text{NSPACE}(s)\subseteq\text{SPACE}(s^2)$（$s\ge\log n$）$\implies \mathbf{NPSPACE}=\mathbf{PSPACE}$`,
              note: String.raw`递归深度 $O(s)\times$ 每层 $O(s)$，左递归后清空复用空间；时间 $2^{O(s^2)}$。`
            },
            {
              label: "≤_L 转换器",
              value: String.raw`三带模型：只读输入带 + $O(\log n)$ 工作带 + 只写输出带（输出长度可达 $\text{poly}(n)$）`
            },
            {
              label: "≤_L 复合构造",
              value: String.raw`不存储完整 $f(x)$；仅记录读取下标 $i$，每次需要 $f(x)[i]$ 时从头重跑 $M_f(x)$ 并用计数器截获第 $i$ 位`
            },
            {
              label: "STCONN",
              value: String.raw`**NL-complete**（L21/L22 讲义正文误印为 NP-Complete，注意纠正）`
            }
          ]
        },
        {
          title: "03 · PS8 五题构造与证明摘要 (NL-Complete & L)",
          badge: "Quiz 4 · PS8",
          table: {
            headers: ["题目", "复杂度类", "核心构造与证明要点"],
            rows: [
              ["Q1 CYCLE", "NL-complete", String.raw`$s=t$ 输出固定 2-环；否则建 $n$ 层 DAG $(u,i)\to(v,i+1)$ 消除旧环，加回边 $(t,i)\to(s,0)$`],
              ["Q2 嵌套括号", String.raw`$\mathbf{L}$`, String.raw`维护单个 $O(\log n)$-bit 二进制计数器 $\text{bal}$，全程 $\ge 0$ 且末值 $=0$`],
              ["Q3 2UNSAT", "NL-hard", String.raw`边 $u\to v \mapsto (\neg x_v\vee x_u)$，加 $(x_t\vee x_t),(\neg x_s\vee\neg x_s)$；不可达时令 $R\mapsto 0, \bar{R}\mapsto 1$`],
              ["Q4 STRONG-CONN", "NL-complete", String.raw`$E'=E\cup(V\times\{s\})\cup(\{t\}\times V)$；反向取简单 $s\rightsquigarrow t$ 路径排除两类新增边`],
              ["Q5 UCYCLE", String.raw`$\mathbf{L}$`, String.raw`循环邻接游走 $W(s,t)$，有向边双射 $\phi$ 证 $\le 2m$ 步；有环 $\iff$ 存在从非 $t$ 顶点首次返回 $s$ 的运行`]
            ]
          }
        },
        {
          title: "04 · 次对数空间、2DFA/DFA 与 PS9 三题摘要 (L22–L23)",
          badge: "Quiz 4 · PS9",
          items: [
            {
              label: "Count ∈ SPACE(log log n)",
              value: String.raw`$\text{Count}=\{0^k\#\cdots\#1^k\}$，$n=\Theta(k2^k)$；按右起第 $i=1,2,\dots$ 位逐轮校验进位，通过第 $i$ 轮强制 $n\ge 2^i \Rightarrow i\le\log_2 n$`
            },
            {
              label: "o(log log n) 坍塌",
              value: String.raw`取触及第 $k$ 格的最短输入 $w$，工作构型 $2^{O(k)}$，交叉序列总数 $2^{2^{O(k)}}$；在 $p$ 较长侧找 $X_i=X_j$ 裁剪导出矛盾 $\Rightarrow k=\Omega(\log\log n)$`
            },
            {
              label: "2DFA = DFA",
              value: String.raw`Shepherdson 转移表 $(r_u, T_u)$，$T_u:Q\to Q\cup\{\text{acc},\text{rej},\text{loop}\}$，状态数至多 $(|Q|+3)^{|Q|+1}=O(1)$`
            },
            {
              label: "PS9 Q1 泵引理",
              value: String.raw`令 $p=|Q|$，对前 $p+1$ 个前缀状态 $r_0,\dots,r_p$ 应用鸽巢原理得 $r_j=r_k$（$0\le j<k\le p$）`
            },
            {
              label: "PS9 Q2 非正则",
              value: String.raw`$\{0^n1^n\}$ 取 $w=0^p1^p$ 与 $i=2$；$\text{SQUARE}$ 取 $w=0^{p^2}$ 与 $i=2$，夹逼 $p^2 < p^2+k < (p+1)^2$`
            },
            {
              label: "PS9 Q3 DFA 等价",
              value: String.raw`对称差乘积 DFA 含 $n^2$ 状态，最短区分串无重复状态 $\implies |w|\le n^2-1$`
            }
          ]
        },
        {
          title: "05 · L24–L27 密码学 I–III 全套（Freivalds、指纹、OTP、Diffie-Hellman；L28 不考）",
          badge: "Final · L24–L27",
          items: [
            {
              label: "三大目标与两类安全",
              value: String.raw`**Authenticity / Integrity / Confidentiality**；**信息论安全**（算力无限仍安全）vs. **计算安全**（依赖平均困难假设，如 $\mathbf{NP}$-intermediate 中的离散对数、分解）`
            },
            {
              label: "Freivalds (L24)",
              value: String.raw`随机 $r\in_R\{0,1\}^n$，$O(n^2)$ 检验 $A(Br)=Cr$；固定 $D_{ij}\ne 0$ 外其余 $r_k$ 得 $\Pr[\text{rej}]\ge 1/2$；重复 $t=4$ 次拒绝率 $\ge 15/16 > 9/10$`
            },
            {
              label: "文件指纹 (L24–L25)",
              value: String.raw`确定性鸽巢下界 $|M|\ge|x|$；前 $10n$ 素数随机抽 $p$ 发 $(p,x\bmod p)$：$|M|=O(\log|x|)$，$m<n$ 素因子 $\Rightarrow \Pr[\text{rej}]>0.9$`
            },
            {
              label: "OTP / Caesar / Shannon (L25)",
              value: String.raw`$c_i=(m_i+k_i)\bmod 26$；复用密钥泄露 $c-c'\equiv m-m'\pmod{26}$；Caesar 为长 1 密钥复用（频率分析攻破）；**Shannon 定理**：信息论安全必满足 $|k|\ge|m|$`
            },
            {
              label: "快速模幂与离散对数 (L27)",
              value: String.raw`反复平方 $O(\log b)$ 次模乘算 $a^b\bmod n$；模加/模乘易逆，**Discrete Log**（由素数 $p$、生成元 $g\in\mathbb{Z}_p^*$ 与 $g^i\bmod p$ 求 $i$）经典困难；**Shor (1994)** 量子多项式可破 $\Rightarrow$ PQC`
            },
            {
              label: "Diffie-Hellman (L27)",
              value: String.raw`公开 $(p,g)$；Alice 发 $x=g^a\bmod p$、Bob 发 $y=g^b\bmod p$，各在 $O(\log a)/O(\log b)$ 算得 $k=g^{ab}\bmod p$ 作单次 OTP；例：$p=23,g=5,a=4,b=3\Rightarrow x=4,y=10,k=18$`
            }
          ]
        },
        {
          title: "06 · 布尔电路、Cook-Levin 与 PS6/PS7 要点 (L13–L17)",
          badge: "Final 核心",
          items: [
            {
              label: "电路与公式口径",
              value: String.raw`电路（DAG，无限制扇入 AND/OR + NOT）：Size/Depth 仅计 AND/OR 门；公式（树，扇出 1）：Size = 叶子数 $L(f)$`
            },
            {
              label: "电路模拟与 Cook-Levin",
              value: String.raw`4-块局部转移 $\Delta_M(B_{i-1}B_iB_{i+1}B_{i+2})\Rightarrow\text{TIME}(T)\subseteq\text{SIZE}(T^2)$；固定 $w$ 得 CIRCUIT-SAT 为 NP-C；Tseitin 变换引入 $z_g$ 得 SAT 为 NP-C`
            },
            {
              label: "PS6 五题结论",
              value: String.raw`Q1 $A_{\text{TM}}$ NP-hard 非 NP-C；Q2 $\text{EXACTONE}_n$ Size $n+1$/Depth $2$/Formula $n^2$；Q3 香农 $N_{\le s}\le 2^{\frac{11}{16}2^n}<2^{2^n}$；Q4 $A_{\text{TM}}\notin\text{PSIZE}$；Q5 $L(\oplus_n)=O(n^2)$ 且 $\ge n(1+H_{n-1})=\Omega(n\log n)$`
            },
            {
              label: "PS7 五题结论",
              value: String.raw`Q1 SAT 搜索 $\le n+1$ 次调用；Q2 $\text{3SAT}\le_P\text{CLIQUE}$（$k=m$，不同句非互补）；Q3 $F\wedge(y\vee\neg y)$；Q4 长句拆 $k-3$ 新变量；Q5 $\mathbf{NP}\cap\mathbf{coNP}$ 对 $\oplus$ 封闭`
            }
          ]
        },
        {
          title: "07 · 可计算性、Rice 定理与映射归约 (L1–L9)",
          badge: "期中核心",
          items: [
            {
              label: "可判定与可识别",
              value: String.raw`$L$ 可判定 $\iff L, \overline{L}$ 均可识别；$A_{\text{TM}}$ 可识别但不可判定 $\Rightarrow \overline{A_{\text{TM}}}$ 不可识别`
            },
            {
              label: "Rice 定理前提",
              value: String.raw`(1) 语义性：$L(M_1)=L(M_2)$ 同进同出；(2) 非平凡性。不适用情形：状态数、步数、停机性、$L(M)=\overline{A_{\text{TM}}}$（空集）`
            },
            {
              label: "不可识别归约模式",
              value: String.raw`构造全可计算 $f(\langle M,w\rangle)=\langle M_w\rangle$ 建立 $\overline{A_{\text{TM}}}\le_m L$（如 $L_{\text{finite}}$ 中 $M_w$ 模拟 $M(w)$ 恰 $|x|$ 步）`
            },
            {
              label: "交错模拟",
              value: String.raw`证明并集或存在型性质可识别时，第 $i$ 阶段令前 $i$ 个任务各推进 1 步`
            }
          ]
        },
        {
          title: "08 · 证明核查清单与行政日程",
          badge: "审题核对",
          bullets: [
            String.raw`**归约方向**：证明 $B$ 困难须构造 已知困难问题 $\le B$；证明 $A$ 容易须构造 $A \le$ 已知容易问题。`,
            String.raw`**$\mathbf{NP}$ 成员性四要素**：证书定义、多项式长度证明、完备性与可靠性证明、多项式验证时间。`,
            String.raw`**泵引理量词核对**：$p$ 与合法分解 $xyz$ 为全称量词，$w$ 与 $i$ 为存在量词，充分利用 $|xy|\le p$ 与 $|y|\ge 1$。`,
            String.raw`**Final 范围与规则**：12/22 18:30–20:30（TA 317 · Seat 07），覆盖 L1–L27（**排除 L28**），允许 1 张双面可印刷 A4 速查纸。`
          ]
        }
      ]
    },

    /* =========================================================================
     * CHECKLIST — Separated into Quiz 4 (Dec 15) and Final (Dec 22)
     * ========================================================================= */
    checklist: [
      /* ---------- PART A: QUIZ 4 复习清单 (12/15 19:00 前) ---------- */
      {
        group: "Quiz 4 复习清单（12/15 前）· Module 4A 空间复杂度与 Savitch (L18–L20)",
        priority: "quiz4",
        items: [
          {
            id: "4010-chk-01",
            text: String.raw`掌握两带空间模型、时间-空间层级 $\text{SPACE}(s)\subseteq\text{TIME}(2^{O(s)})$ 及空间层级 $\text{SPACE}(s)\subsetneq\text{SPACE}(s\log s)$（含 $\mathbf{L}\subsetneq\mathbf{PSPACE}$）`,
            hint: "L18",
            topicId: "4010-space-savitch"
          },
          {
            id: "4010-chk-02",
            text: String.raw`准确陈述 $\text{NSPACE}(s)/\mathbf{NL}$ 的只读一次证书验证器定义，并说明去掉“只读一次”限制后模型等价于 $\mathbf{NP}$`,
            hint: "L18–L20",
            topicId: "4010-space-savitch"
          },
          {
            id: "4010-chk-03",
            text: String.raw`独立写出 Savitch 递归算法、证明空间 $O(s(n)^2)$ 与时间 $2^{O(s(n)^2)}$，并说明其不能推出 $\mathbf{L}=\mathbf{NL}$`,
            hint: "L19–L20（注意修正讲义重复写 C_0, C_m 笔误）",
            topicId: "4010-space-savitch"
          }
        ]
      },
      {
        group: "Quiz 4 复习清单（12/15 前）· Module 4B 对数空间与 PS8 全 5 题 (L21–L22)",
        priority: "quiz4",
        items: [
          {
            id: "4010-chk-04",
            text: String.raw`独立写出对数空间归约复合证明（按需重算 $f(x)$ 第 $i$ 位）及 $\text{STCONN}$ 的 $\mathbf{NL}$-完全性证明`,
            hint: "L21–L22",
            topicId: "4010-logspace-nl"
          },
          {
            id: "4010-chk-05",
            text: String.raw`完成 PS8 Q1（CYCLE，分层 DAG 消除原有环）与 PS8 Q2（合法嵌套括号 $\in\mathbf{L}$）`,
            hint: "PS8.pdf Q1–Q2",
            topicId: "4010-logspace-nl"
          },
          {
            id: "4010-chk-06",
            text: String.raw`完成 PS8 Q3（$\text{STCONN}\le_L\text{2UNSAT}$，反向蕴含子句）与 PS8 Q4（STRONGLY-CONNECTED）`,
            hint: "PS8.pdf Q3–Q4",
            topicId: "4010-logspace-nl"
          },
          {
            id: "4010-chk-07",
            text: String.raw`掌握 PS8 Q5(a)–(f)（$\text{UCYCLE}\in\mathbf{L}$ 循环邻接游走）：双射 $\le 2m$、森林桥边、嵌套环 excursion 反证与对数空间实现`,
            hint: "PS8.pdf Q5",
            topicId: "4010-logspace-nl"
          }
        ]
      },
      {
        group: "Quiz 4 复习清单（12/15 前）· Module 5 次对数空间、2DFA/DFA 与 PS9 全 3 题 (L22–L23)",
        priority: "quiz4",
        items: [
          {
            id: "4010-chk-08",
            text: String.raw`掌握 $\text{Inc}\in\mathbf{L}$、$\text{Count}\in\text{SPACE}(\log\log n)$ 及 $\text{SPACE}(o(\log\log n))=\text{SPACE}(1)$ 交叉序列裁剪证明`,
            hint: "L22–L23",
            topicId: "4010-sublog-dfa"
          },
          {
            id: "4010-chk-09",
            text: String.raw`掌握 $\text{SPACE}(1)=\text{2DFA}=\text{DFA}=\text{Regular}$（状态吸收与 Shepherdson 转移表 $(r_u, T_u)$ 构造）`,
            hint: "L23",
            topicId: "4010-sublog-dfa"
          },
          {
            id: "4010-chk-10",
            text: String.raw`独立完成 PS9 全部 3 题：Q1 泵引理证明、Q2 $\{0^n 1^n\}$ 与 $\text{SQUARE}$ 非正则、Q3 双 DFA 等价界 $|w|\le n^2-1$`,
            hint: "PS9.pdf Q1–Q3",
            topicId: "4010-sublog-dfa"
          }
        ]
      },
      {
        group: "Final 必考新增（12/22 前）· Module 6 密码学 I–III（L24, L25, L27；排除 L28）",
        priority: "must",
        items: [
          {
            id: "4010-chk-11",
            text: String.raw`掌握密码学三大目标、Freivalds 算法 $O(n^2)$ 检验、推迟决策证明 $\Pr[\text{rej}]\ge 1/2$ 及 $t=4$ 概率放大；文件指纹确定性鸽巢下界 $|M|\ge|x|$ 与随机前 $10n$ 素数协议证明`,
            hint: "L24 (Lecture24.pdf)",
            topicId: "4010-crypto-l24"
          },
          {
            id: "4010-chk-12",
            text: String.raw`掌握信息论安全 vs. 计算安全、One-Time Pad（含密钥复用攻击 $c-c'\equiv m-m'\pmod{26}$）、Caesar 密码频率分析与 Shannon 定理（$|k|\ge|m|$）`,
            hint: "L25 (Lecture25.pdf)",
            topicId: "4010-crypto-l24"
          },
          {
            id: "4010-chk-12b",
            text: String.raw`掌握平均情况困难性（$\mathbf{NP}$-intermediate）、$O(\log b)$ 快速模幂、$\mathbb{Z}_p^*$ 生成元与离散对数猜想、Diffie-Hellman 协议演算（含 $p=23,g=5$ 例题）及 Shor/PQC 威胁`,
            hint: "L27 (Lecture27.pdf & Annotated)",
            topicId: "4010-crypto-l24"
          }
        ]
      },

      /* ---------- PART B: FINAL 全模块复习清单 (12/22 18:30 前) ---------- */
      {
        group: "Final 复习清单（12/22 前）· Module 3 电路、Cook-Levin 与 PS6/PS7 全 10 题 (L13–L17)",
        priority: "must",
        items: [
          {
            id: "4010-chk-13",
            text: String.raw`掌握 $A_{\text{TM}}^{\text{cert}}$、$\text{CVP}\in\mathbf{P}$、$\mathbf{P}\subsetneq\text{PSIZE}$、$\text{TIME}(T)\subseteq\text{SIZE}(T^2)$（4-块局部转移）与 Cook-Levin 定理（Tseitin 变换）`,
            hint: "L13–L17",
            topicId: "4010-circuits-cooklevin"
          },
          {
            id: "4010-chk-14",
            text: String.raw`独立完成 PS6 Q1–Q4：$A_{\text{TM}}$ NP-hard 非 NP-C、$\text{EXACTONE}_n$ 电路、无限制扇入香农下界、构造 $L\notin\text{PSIZE}$ 与 $A_{\text{TM}}\notin\text{PSIZE}$`,
            hint: "PS6.pdf Q1–Q4",
            topicId: "4010-circuits-cooklevin"
          },
          {
            id: "4010-chk-15",
            text: String.raw`独立完成 PS6 Q5：奇偶公式上界 $O(n^2)$ 与 Subbotovskaya 下界 $L(\oplus_n)\ge n(1+H_{n-1})=\Omega(n\log n)$`,
            hint: "PS6.pdf Q5",
            topicId: "4010-circuits-cooklevin"
          },
          {
            id: "4010-chk-16",
            text: String.raw`独立完成 PS7 Q1–Q5：SAT 自归约（$\le n+1$ 次）、$\text{3SAT}\le_P\text{CLIQUE}$、$\text{SAT}\le_P\text{Double-SAT}$、$\text{SAT}\le_P\text{3-SAT}$、$\mathbf{NP}\cap\mathbf{coNP}$ 对 $\oplus$ 封闭`,
            hint: "PS7.pdf Q1–Q5",
            topicId: "4010-circuits-cooklevin"
          }
        ]
      },
      {
        group: "Final 复习清单（12/22 前）· Module 1 & 2 可计算性、时间层级与 P/NP (L1–L12)",
        priority: "high",
        items: [
          {
            id: "4010-chk-17",
            text: String.raw`复盘可数性对角线法、图灵机等价变体与步长 2 反例、UTM 编码 $1^k01^m0\langle\delta\rangle$ 及交错模拟 (Dovetailing)`,
            hint: "L1–L7, PS2, Practice Midterm",
            topicId: "4010-computability-time"
          },
          {
            id: "4010-chk-18",
            text: String.raw`准确区分 Rice 定理适用与不适用边界（PS3 Q1–Q7），并熟练掌握 $\overline{A_{\text{TM}}}\le_m L$ 不可识别构造（PS4 与 Practice Midterm）`,
            hint: "L8–L9, PS3–PS4",
            topicId: "4010-computability-time"
          },
          {
            id: "4010-chk-19",
            text: String.raw`区分强时间层级定理的 time-constructible 条件与 Gap Theorem 反例（PS5 Q1d），完整掌握 $\mathbf{NP}$ 验证器四要素`,
            hint: "L10–L12, PS5",
            topicId: "4010-computability-time"
          }
        ]
      },
      {
        group: "Final 后续同步与行政核对",
        priority: "high",
        items: [
          {
            id: "4010-chk-20",
            text: String.raw`在 12 月 16 日（最后一节课）前将已发还的 Midterm 与 Quiz 1–3 原卷归还任课教师（学院存档要求）`,
            hint: "12/4 Blackboard 公告",
            topicId: "4010-crypto-l24"
          },
          {
            id: "4010-chk-21",
            text: String.raw`对照 L26 补课全学期串讲（44 页）复盘 L1–L23 脉络，确认 L24–L27 全部掌握（L28 不考）`,
            hint: "CSC4010_Lecture26.pdf",
            topicId: "4010-crypto-l24"
          },
          {
            id: "4010-chk-22",
            text: String.raw`完成全部 32 道自测题（重点复查密码学与概念辨析题）并双面打印 1 张 A4 速查纸携带进场`,
            hint: "Tab 2 自测与 Tab 3 速查表",
            topicId: "4010-space-savitch"
          }
        ]
      }
    ]
  };
})();
