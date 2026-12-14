(function () {
  window.COURSE_MODULES = window.COURSE_MODULES || {};
  window.COURSE_MODULES["CSC4120"] = {
    code: "CSC4120",
    meta: {
      title: "Design and Analysis of Algorithms",
      zhTitle: "算法设计与分析",
      instructor: "Costas Courcoubetis",
      examSummary: "Fri Dec 25, 2026 · 08:30–11:30 (3h) · 闭卷笔试 (T/F + Short Answer) · 考场待教务处公布",
      weightNote: "Final 占总评 30%，并设有 ≥20% 最低成绩门槛 (Final grade = 0.05 Part + 0.1 H + 0.05 Pr + 2×0.25×1{≥20%}M + 0.3×1{≥20%}F；期末得分低于 20% 则该项计 0 分)",
      formatNote: "严格闭卷 (Closed-book)，仅允许携带不可编程计算器 (non-programmable calculator) 与学生证，禁止任何纸质笔记或参考材料；题型与 Midterm_2021_solution.pdf 一致 (T/F 附简短理由 + 简答、填表、建模与证明)",
      scopeNote: "考试范围严格限定为 Week 9 至 Week 13（含 Week 9 Greedy 与 Midterm 2 的重叠部分）；Weeks 1–8 明确不考。选学与排除边界：DPV §5.3 Horn Formulas 不考；W9 m log* n 详细证明、W10 MDPs、W11 Edmonds-Karp/Dinic 详细证明与 Karger 随机割、W13 Knapsack FPTAS 误差证明与 Christofides 1.5-近似均在讲义中标注为选学或非考核内容。",
      strategy: [
        String.raw`**严格聚焦 Week 9 至 Week 13 范围**：2026 年 12 月 3 日课程公告明确期末考核区间为 **Week 9–Week 13（闭区间）**，包含与 Midterm 2 重叠的 **Week 9 Greedy (MST、Union-Find、Huffman、Set Cover)**；Weeks 1–8 内容（分治、主定理、排序下界、平衡树、哈希与基础图搜索）不在期末范围内。`,
        String.raw`**系统梳理 T/F 判断辨析题（参照 Midterm 2021 Problem 3）**：此类题型不设错题倒扣，但要求以 **1–2 句简明理由** 佐证判断。高发概念误区集中于六处：MST 唯一性与 Cut/Cycle Property、伪多项式时间 $O(nS)$ 与 $\mathbf{P}/\mathbf{NP}$ 关系、Ford-Fulkerson 整数性与无理数容量及最小割唯一性、多项式归约方向 $P \le_p Q$、停机问题的归属（NP-hard 但不在 $\mathbf{NP}$），以及 Vertex Cover 与 TSP 的近似前提。`,
        String.raw`**逐题精研 HW9、HW10 与 HW11**：HW9（Pots of Gold 博弈 DP、最大连续子段和、先赢 $n$ 局概率、二维剪布）、HW10（6 节点最大流、残量图、瓶颈边识别及间谍逃生点容量拆点建模）、HW11（$3$-Coloring $\le_p$ $k$-Coloring、TSP-OPT 二分归约、Rudrata Path 删边自归约、SAT 回溯树与 TSP 分支限界）完整对应期末简答与证明题的核心结构。`,
        String.raw`**闭卷时间分配与非编程计算器使用（180 分钟）**：建议按「T/F 判断与理由 → 确定性填表、计算与网络流建模 → 交换论证、NP 归约与近似比证明」的顺序作答。利用不可编程计算器核验 $\log_2$、$\ln n$、香农熵、DP 表值与网络流守恒条件，避免数值误差。`
      ],
      priorityTags: ["必考", "高频", "T/F 辨析", "作业精讲", "选学"],
      quickJump: {
        label: "考试范围与 T/F 辨析",
        targetHash: "#course/CSC4120/exam-scope"
      }
    },

    specialSection: {
      id: "exam-scope",
      badge: "Dec 25 闭卷 · 30% 权重 · ≥20% 门槛",
      title: "闭卷考试策略、W9–W13 范围界定与 Midterm 2021 题型分析",
      subtitle: "考试时间：Fri Dec 25, 2026, 08:30–11:30 (3h) · 闭卷 · 仅限不可编程计算器与学生证",
      alertLevel: "urgent",
      summary: String.raw`依据 2026 年 12 月 3 日 Blackboard 官方公告与课程 Grading Policy，CSC4120 期末考试占总评 **30%**，并执行 **$\ge 20\%$ 最低成绩门槛**（得分低于 20% 则该项按 0 分计入总评）。本节基于全部 W9–W13 讲义、Tutorial 与 **Midterm_2021_solution.pdf**，明确列出「必考 / 选学 Optional / 已排除」范围，并总结闭卷作答规范。`,
      highlights: [
        String.raw`**Week 9 重叠考核说明**：12 月 3 日公告特别注明期末覆盖 **Week 9 至 Week 13（含）**，与 Midterm 2 在 Week 9 Greedy（MST、Union-Find、Huffman、Set Cover）上存在重叠，该周内容属于必考范围。`,
        String.raw`**明确排除与选学范围**：Weeks 1–8 全部排除；Week 9 讲义第 2 页明确声明 **DPV §5.3 (Horn Formulas) 不在课程内容中**；W9 $O(m\log^* n)$ 证明、W10 MDPs、W11 Edmonds-Karp/Dinic 详细证明与 Karger 随机最小割、W13 Knapsack FPTAS 误差证明与 Christofides 1.5-近似均在官方讲义中标注为 **Optional / Not in course material**。`,
        String.raw`**Midterm 2021 题型结构**：官方公告指出期末与 Midterm_2021_solution.pdf 题型一致，核心包含 **True/False（需附 1–2 句证明或反例，无错题倒扣）** 与 **Short Answer（算法设计、填表、网络流建模、多项式归约与近似比证明）**。`,
        String.raw`**后续考核日程**：HW10（网络流，Dec 9 23:59）→ HW11（NP 归约与回溯/分支限界，Dec 16 23:59）→ **Final Exam（Dec 25 08:30–11:30）** → Course Project（树上网络阻断 Network Containment，Dec 27 23:59，占 5%）。`
      ],
      ctaQuizTag: "T/F 辨析",
      items: [
        {
          title: "1. W9–W13 考核范围矩阵（必考 / 选学 / 已排除）",
          tag: "范围界定",
          detail: String.raw`- **Week 9 必考**：贪心选择性质与反例、生成树 4 条基本性质、Cut Property（Cutting Lemma 1 & 2 交换论证）、Cycle Property、Kruskal 与 Union-Find（Union by Rank 高度 $\le \log_2 n$ 证明与 Path Compression 摊还结论）、Prim 算法及与 Dijkstra 的差异、Huffman 满二叉树代价恒等式与香农熵下界、Greedy Set Cover ($\le k^*\ln n$ 近似比证明)。
- **Week 9 选学与排除**：DPV §5.3 Horn Formulas（**讲义明确不考**）；Union-Find $O(m \log^* n)$ 详细摊还证明（**Optional**）。
- **Week 10 必考**：DP 核心定义与子问题 DAG 拓扑序、最短简单路与最长简单路的子问题独立性差异、Bellman-Ford ($O(|V||E|)$)、Floyd-Warshall ($O(|V|^3)$)、Rod Cutting、Text Justification、Matrix Chain Multiplication ($O(n^3)$)、LCS 与 Edit Distance / Sequence Alignment、Activity Scheduling（DP 与 Earliest Finish Time 贪心证明）、LIS 与 Building Bridges、树上最大独立集（DPV §6.7）、Bitmask TSP ($O(n^2 2^n)$)、HW9 全部 4 题。
- **Week 10 选学**：MDPs（Bellman 最优方程与值迭代，Tutorial 拓展内容，**Optional**）。
- **Week 11 必考**：DP4（0/1 背包 $\Theta(nS)$ 与输入比特长度伪多项式证明、$O(n\log n)$ 1/2-近似 $\max\{G, B\}$、最小容量背包 $O(nV)$、完全背包、Balanced Partition 归约至单次 Subset Sum）、网络流定义、残量网络 $G_f$、增广路径、Ford-Fulkerson ($O(|E|\cdot C)$ 伪多项式与坏路径反例)、Max-Flow Min-Cut 构造性证明、二分图最大匹配、点容量拆点建模与 HW10 全部 2 题（含 Bottleneck Edges）。
- **Week 11 选学**：Edmonds-Karp ($O(nm^2)$) 与 Dinic ($O(n^2 m)$) 复杂度证明、Capacity Scaling / Preflow-Push、Karger 随机最小割（**Optional**，掌握复杂度与核心思想即可）。
- **Week 12 必考**：判定、搜索与优化问题的等价转化（二分查找与删边自归约）、$\mathbf{P}$、$\mathbf{NP}$（YES 证书）、$\mathbf{co\text{-}NP}$、$\mathbf{EXP}$、停机问题对角线不可判定证明与 **HALTING 属于 NP-hard 但不属于 $\mathbf{NP}$**、多项式归约 $P \le_p Q$ 的方向规则、NP-Hard 与 NP-Complete 定义、Cook-Levin 定理、完整归约链（Partition $\to$ Knapsack、SAT $\to$ 3-SAT $\to$ IS $\to$ VC / Clique / Set Cover、3-SAT $\to$ 3-Coloring $\to$ k-Coloring、DHC $\to$ UHC、HamPath $\leftrightarrow$ HamCycle $\to$ TSP、3-SAT $\to$ 3DM $\to$ ZOE $\to$ Subset Sum / ILP）、Recitation 泛化归约与 k-Spanning Tree。
- **Week 13 必考**：SAT Backtracking（最小子句分支启发式与 HW11 P4）、TSP Branch-and-Bound（MST 加两条最轻割边下界与 DPV Fig. 9.2）、近似比定义与下界放缩法、Vertex Cover 2-近似（Maximal Matching）及贪心最大度 $\Omega(\log n)$ 反例、Bin Packing First Fit 2-近似、Metric TSP 2-近似（MST 遍历与捷径）、General TSP 无常数近似证明（HC 间隙归约）、PTAS 与 FPTAS 定义及 Knapsack $O(n^3/\varepsilon)$ 价值缩放算法、Local Search（2-opt/3-opt、图等分局部极小）与 Simulated Annealing 稳态分布与降温条件。
- **Week 13 选学**：Knapsack FPTAS 的 $(1-\varepsilon)$ 严格误差证明（讲义标注 NOT IN THE COURSE MATERIAL）、Strongly NP-hard（Optional）、Christofides 1.5-近似（Tutorial 标注 Optional, not in course material）。
- **完全排除**：Weeks 1–8 全部内容。`,
          refs: [
            { label: "Course Syllabus", path: "../data/CSC4120/bb/Information/Course Syllabus.txt" },
            { label: "Grading Policy", path: "../data/CSC4120/bb/Information/Grading_Policy.txt" },
            { label: "Course Information", path: "../data/CSC4120/bb/Information/Course Information.txt" }
          ]
        },
        {
          title: "2. Midterm_2021_solution.pdf 题型规范与评分要点",
          tag: "题型规范",
          detail: String.raw`对照官方样卷 **Midterm_2021_solution.pdf**，期末沿用相同的命题与评分规范：
- **Part A · True/False 附简短理由（约占 25%–35%，无错题倒扣）**：每小题通常 3 分，需先给出 **T / F**，再用 **1–2 句精确理由** 论证。判 **False** 时应直接给出**最小反例**（如 3 顶点图、面值 $\{1,3,4\}$、2 物品背包、HALTING 问题）或指出缺失的定理前提；判 **True** 时应直接引用核心定理或给出简明构造（例如 Midterm 2021 P3(b) 考查了「$O(n)$ 蕴含 $O(n\log n)$」这一渐近上界定义）。
- **Part B · 若包含不定项选择题（参照 Midterm 2021 P2）**：务必核对卷首评分规则；若存在「选对 +4、选错 -4、单题最低 0 分」的倒扣机制，仅勾选能够严格确认的选项。
- **Part C · 简答、算法设计与证明大题**：建议严格按四段结构书写以获取完整步骤分：(1) **Subproblem / Model 定义**（明确变量含义与取值范围）；(2) **Recurrence / Reduction / Network Construction 与边界条件**；(3) **Correctness（交换论证、归纳或双向等价 $\iff$）**；(4) **Running Time（子问题数 $\times$ 单步转移代价，或归约规模多项式性）**。`,
          refs: [
            { label: "Midterm 2021 Sample & Solution", path: "../data/CSC4120/bb/FinalScope/Exam_Format_Sample/Midterm_2021_solution.pdf" }
          ]
        },
        {
          title: "3. 闭卷记忆重点与不可编程计算器使用说明",
          tag: "备考要点",
          detail: String.raw`- **闭卷核心记忆清单（五类基础内容）**：(1) W9–W13 全部算法的时间与空间复杂度（严格区分多项式与伪多项式）；(2) 10 类经典 DP 的状态定义、转移方程、边界与拓扑顺序；(3) 残量网络正反向边容量规则、割容量仅统计 $A\to B$ 及点容量拆点构造；(4) 多项式归约方向规则（**已知难 $\le_p$ 待证难**）与核心 Gadget；(5) 5 个近似比证明的下界选择与放缩不等式。
- **不可编程计算器的四项实际用途**：(1) 计算 Huffman 编码总比特数与香农熵 $\sum p_i \log_2(1/p_i) = \sum p_i \frac{\ln(1/p_i)}{\ln 2}$；(2) 核对矩阵链乘代价 $p_{i-1}p_k p_j$、Text Justification 二次坏度 $(W-\ell)^2$ 与背包/序列比对表项；(3) 检验流网络每个中间节点的流量守恒与割容量之和；(4) 计算 Set Cover 上界 $k^* \ln n$ 及 Knapsack FPTAS 缩放价值 $\lfloor v_i \cdot \frac{n}{\varepsilon v_{\max}} \rfloor$。`,
          formula: String.raw`\text{Final Grade} = 0.05\,\text{Part} + 0.10\,H + 0.05\,Pr + 0.50\cdot \mathbf{1}_{\ge 20\%}(M) + 0.30\cdot \mathbf{1}_{\ge 20\%}(F)`
        },
        {
          title: "4. 作业与课程项目进度说明（HW9–11 & Project）",
          tag: "日程统筹",
          detail: String.raw`- **HW9（已发布官方解答）**：包含 4 道典型 DP 题目（Pots of Gold 双版本博弈、最大连续子段和、先赢 $n$ 局胜率、二维剪布），已全部核验并收录于 Week 10 精讲。
- **HW10（已发布官方解答）**：包含 2 道网络流大题（6 节点最大流/残量图/Bottleneck Edges 与间谍逃生点容量拆点建模），已在 Week 11 给出完整推导并与官方解答核验一致。
- **HW11（截止 Dec 16 23:59）**：包含 5 道 W12–W13 题目（$3$-Coloring $\le_p$ $k$-Coloring、TSP-OPT 二分归约、Rudrata Path 删边自归约、SAT 回溯树、TSP 分支限界）。其中 Problem 4 的合取范式相较 DPV Fig. 9.1 修改了文字极性，经验证为**可满足公式**，详见 Week 13 详解。
- **Course Project（截止 Dec 27 23:59，占 5%）**：有根树上的网络阻断（Network Containment）算法设计与 LLM Prompt 评测，核心引理 **Frontier Optimality on Trees** 的证明采用标准的 Week 9 交换论证方法。`,
          refs: [
            { label: "HW9 题目", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/4120_hw9.pdf" },
            { label: "HW9 官方解答", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_hw9_solution.pdf" },
            { label: "HW10 题目", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_2022_Fall_Homeworks10.pdf" },
            { label: "HW10 官方解答", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_2022_Fall_Homeworks10_solution.pdf" },
            { label: "HW11 题目", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_hw11.pdf" },
            { label: "2026 Project Handout", path: "../data/CSC4120/bb/FinalScope/Course_Project/proj_description 2026.pdf" }
          ]
        }
      ]
    },

    topics: [
      /* ==================== WEEK 9: GREEDY ==================== */
      {
        id: "4120-w9-greedy",
        title: "Week 9 · 贪心算法、最小生成树与 Huffman 编码 (Greedy Algorithms)",
        subtitle: "Cut Property · Kruskal 与 Union-Find · Prim · Huffman 与香农熵 · Set Cover · 与 Midterm 2 重叠必考",
        priority: "must",
        tags: ["必考", "高频", "T/F 辨析", "贪心与 MST"],
        weightHint: "极高 · 公告明确列入期末范围 · 证明与概念辨析重点",
        summary: String.raw`贪心算法（Greedy Algorithms）通过逐步选取当前局部最优且不可撤销的元素构造解。本章重点在于掌握何时局部最优可推出全局最优，熟练运用**交换论证（Exchange Argument）**与**割性质（Cut Property）**证明最优性，并在贪心非最优时（如 Set Cover）推导近似比上界。注：**DPV §5.3 Horn Formulas 不在课程覆盖范围内**。`,
        refs: [
          { label: "MSTs 2026 Slides", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/MSTs 2026(3).pdf" },
          { label: "Huffman & Set Cover Slides", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/Huffman 2026(3).pdf" },
          { label: "Union-Find (Sedgewick)", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/UnionFind.pdf" },
          { label: "Union-Find Amortized Notes", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/lecture06-unionfind.pdf" },
          { label: "DPV Chapter 5 (不含 §5.3)", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/chap5.pdf" },
          { label: "MSPs Walkthrough", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/MSPs examples.pdf" }
        ],
        concepts: [
          {
            id: "4120-greedy-cut-property",
            title: "贪心选择性质、树的 4 条基本性质与割性质 (Cut Property)",
            enTerm: "Greedy Choice, Cut Property & Cycle Property",
            importance: "core",
            explanation: String.raw`**1. 定义与前提**：贪心策略未必总能得到全局最优解（反例：硬币找零面值 $\{1, 3, 4\}$ 凑目标值 $6$，贪心取 $4+1+1$ 需 3 枚，最优解 $3+3$ 仅需 2 枚）。证明贪心最优的标准方法为**交换论证（Exchange Argument）**：假设某最优解 $T_0$ 不包含贪心选择 $e$，将 $e$ 加入 $T_0$ 并替换其中某元素 $e_0$，证明所得解 $T'$ 仍可行且代价不劣于 $T_0$。

**2. 无向连通图 $G = (V, E, w)$ 的树性质**：
- **性质 1**：删除任意一条环上的边不改变原图的连通性。
- **性质 2**：$n$ 个顶点的树恰好包含 $n - 1$ 条边（从 $n$ 个孤立点出发，每加入一条不成环的边，连通分量数严格减 $1$）。
- **性质 3**：任意连通无向图若满足 $|E| = |V| - 1$，则必然无环，从而为树。
- **性质 4**：无向图是树当且仅当任意两点间存在唯一简单路径；向生成树加入任意一条非树边 $e$ 必产生唯一环，删去该环上任意一条原树边仍得到一棵生成树。

**3. 割性质（Cut Property / Cutting Lemma 2）**：
- **定义**：称边集 $X \subseteq E$ 为**安全的（safe）**，若存在某棵 MST $T_0 = (V, E_0)$ 使 $X \subseteq E_0$。称割（Cut）$(S, V \setminus S)$ **尊重（respects）** $X$，若 $X$ 中没有任何边跨越该割（即 $C \cap X = \emptyset$）。
- **定理**：若 $X$ 安全，$(S, V\setminus S)$ 是尊重 $X$ 的任意割，且 $e$ 是跨越该割的**最轻边**（对割上所有边 $e'$ 有 $w(e) \le w(e')$），则 $X \cup \{e\}$ 也是安全的。`,
            formulas: [
              {
                label: "割性质交换论证核心链 (Cut Property Proof)",
                latex: String.raw`X \subseteq E_0 \text{ (MST)},\; e \notin E_0 \implies E_0 \cup \{e\} \text{ 含唯一环必再跨割于 } e_0 \neq e`,
                note: String.raw`令 $E' = (E_0 \setminus \{e_0\}) \cup \{e\}$：因割尊重 $X$，故 $e_0 \notin X$，从而 $X \cup \{e\} \subseteq E'$；又因 $e$ 为割上最轻边，$w(e) \le w(e_0) \implies w(E') \le w(E_0)$，故 $E'$ 必为 MST。`
              },
              {
                label: "对偶定理：环性质 (Cycle Property)",
                latex: String.raw`e \text{ 是某环上唯一最重边} \implies e \text{ 不属于任何 MST}`,
                note: String.raw`反证：若某 MST 含 $e$，删去 $e$ 将树分为两连通分量 $(S, V\setminus S)$，原环其余路径必在另一边 $e'$ 跨割且 $w(e') < w(e)$，以 $e'$ 替换 $e$ 得到更轻生成树，矛盾。`
              }
            ],
            pitfalls: [
              String.raw`**负权边与连通生成子图的辨析**：MST 讲义第 4 页讨论「MST 是否等价于最小总权的连通生成子图」——仅当所有边权严格为正（$w(e) > 0$）时等价。若存在负权边，最小总权连通生成子图会保留所有负权边从而包含环，不再是树；但 Kruskal 与 Prim 算法在负权边图上依然正确，因为 Cut Property 的比较仅依赖 $w(e) \le w(e_0)$，不要求权值为正。`,
              String.raw`**唯一性与充分必要条件**：若割上存在多条并列最轻边，Cut Property 仅保证每条最轻边属于**某棵** MST，而不保证属于**所有** MST。当所有边权两两互异时，MST 必然唯一；但其逆命题不成立（例如边权为 $1, 1, 2$ 的三角形具有唯一 MST，但边权并非两两互异）。`
            ],
            workedExample: {
              title: "例题：Pre-lecture 6 城市网络 MST 与 Repair-Loops 验证",
              problem: String.raw`给定 6 顶点无向图 $A\dots F$ 与 9 条边：$DE(1), AB(2), BE(3), AE(4), BC(5), CE(6), AD(7), CF(8), EF(9)$。分别用 Kruskal 算法与「逐边加入并删除环上最重边（Repair Loops）」求 MST 并验证结果一致。`,
              steps: [
                String.raw`**Kruskal 升序扫描**：依次加入 $DE(1)$、$AB(2)$、$BE(3)$；考察 $AE(4)$ 时路径 $A$-$B$-$E$ 已存在，跳过；加入 $BC(5)$；考察 $CE(6)$ 与 $AD(7)$ 均形成环，跳过；加入 $CF(8)$（此时已选 $n-1=5$ 条边，全图连通）；最后跳过 $EF(9)$。`,
                String.raw`**权值与唯一性验证**：所选边总权 $= 1 + 2 + 3 + 5 + 8 = 19$。由于 9 条边权 $1\dots 9$ 两两互异，故该 MST 唯一。`,
                String.raw`**Repair-Loops（Cycle Property）验证**：若先按任意次序构造生成树 $\{AD(7), AB(2), BC(5), CF(8), DE(1)\}$（总权 23），随后加入 $BE(3)$ 形成环 $B$-$A$-$D$-$E$-$B$，删去环上最重边 $AD(7)$ 得新生成树（总权 $23 + 3 - 7 = 19$）；此后依次加入 $AE(4), CE(6), EF(9)$ 时，它们在各自形成的环上均为唯一最重边而被删除，最终收敛至同一棵唯一 MST（总权 19）。`
              ],
              answer: String.raw`唯一 MST 为 $\{DE, AB, BE, BC, CF\}$，总权重为 $19$。`
            }
          },
          {
            id: "4120-kruskal-union-find",
            title: "Kruskal 算法与并查集 (Union-Find: Union by Rank & Path Compression)",
            enTerm: "Kruskal's Algorithm & Disjoint-Set Union-Find",
            importance: "core",
            explanation: String.raw`**1. 算法流程与正确性**：Kruskal 算法先将边按权重非降序排序，从空边集 $X = \emptyset$ 开始逐条检查边 $e = (u, v)$：若 $u, v$ 属于不同连通分量（不形成环），则将 $e$ 加入 $X$ 并合并两分量。
- **正确性证明**：考虑加入 $e=(u,v)$ 的时刻，令割 $S$ 为 $u$ 当前所在连通分量的顶点集。已选森林 $X$ 不跨越此割（割尊重 $X$）；任何其他跨割边均未导致成环但尚未被选入，按升序扫描顺序必满足权值 $\ge w(e)$。故 $e$ 是跨割最轻边，由 Cut Property 归纳可知 $X \cup \{e\}$ 安全。

**2. 并查集结构与两项优化**：算法共执行 $|V|$ 次 ` + "`makeset`" + String.raw`、$2|E|$ 次 ` + "`find`" + String.raw` 与 $|V|-1$ 次 ` + "`union`" + String.raw`。基于有根树森林的并查集引入两项优化：
- **按秩合并（Union by Rank / Size）**：每个节点维护高度上界 $\text{rank}(x)$（初始为 0）。合并两棵树时，将较低 rank 的根节点挂在较高 rank 的根节点下；**仅当两根 rank 相等时**，新根的 rank 加 1。
- **路径压缩（Path Compression）**：执行 ` + "`find(x)`" + String.raw` 找到根 $r$ 后，将查询路径上所有节点的父指针 $\pi$ 直接指向 $r$。注意路径压缩不修改节点的 ` + "`rank`" + String.raw` 值，因此 ` + "`rank`" + String.raw` 保持为树高的上界而非精确高度。`,
            formulas: [
              {
                label: "Union by Rank 三条基本性质",
                latex: String.raw`\text{(1) }\text{rank}(x) < \text{rank}(\pi(x));\quad \text{(2) rank}=k\text{ 的子树至少含 }2^k\text{ 个节点};\quad \text{(3) 最多 }\frac{n}{2^k}\text{ 个节点具有 rank }k`,
                note: String.raw`由性质 (2)(3) 直接推得最大秩 $\le \lfloor \log_2 n \rfloor$，因此**仅使用 Union by Rank** 即可保证单次 ` + "`find`" + String.raw` 与 ` + "`union`" + String.raw` 最坏时间为 $O(\log n)$。`
              },
              {
                label: "Kruskal 总时间复杂度",
                latex: String.raw`T_{\text{Kruskal}} = \underbrace{O(|E|\log|E|)}_{\text{边排序}} + \underbrace{O(|V| + |E|\log^* |V|)}_{\text{Union-Find (Rank + 路径压缩)}} = O(|E|\log|V|)`,
                note: String.raw`连通图满足 $|V|-1 \le |E| \le |V|^2$，故 $\Theta(\log|E|) = \Theta(\log|V|)$。迭代对数 $\log^* n$ 增长极缓（$\log^* 65536 = 4$，$\log^* 2^{65536} = 5$），但一般实数权图的主导项仍是边排序；仅当边已排序或可线性时间排序时，总时间方降为 $O(|E|\log^* |V|)$（注：$O(m\log^* n)$ 摊还证明在讲义中标注为 **Optional**）。`
              }
            ],
            table: {
              caption: "Union-Find 不同实现策略的复杂度对比（$N$ 个元素，$M$ 次 Find/Union 操作，来自 Sedgewick 与 CMU 讲义）",
              headers: ["实现策略", "Union", "Find", "总时间（$M$ 次操作）"],
              rows: [
                ["Quick-Find（数组维护分量编号）", "$O(N)$", "$O(1)$", "$O(MN)$"],
                ["Quick-Union（朴素树形父指针）", "$O(N)^*$", "$O(N)$", "$O(MN)$"],
                ["Union by Rank / Size（无压缩）", String.raw`$O(\log N)^*$`, String.raw`$O(\log N)$`, String.raw`$O(N + M\log N)$`],
                ["仅路径压缩（无按秩合并）", String.raw`摊还 $O(\log N)$`, String.raw`摊还 $O(\log N)$`, String.raw`$O(N + M\log N)$`],
                ["**Rank/Size + 路径压缩 (WQUPC)**", String.raw`摊还 $O(\log^* N)$`, String.raw`摊还 $O(\log^* N)$`, String.raw`**$O((M+N)\log^* N)$**（紧界 $\alpha(N)$）`]
              ]
            },
            code: {
              lang: "python",
              title: "Kruskal + Union-Find（基于课程 kruskal.py，修正 rank 读取根节点）",
              content: String.raw`def kruskal(V, edges):
    pi   = {v: v for v in V}
    rank = {v: 0 for v in V}

    def find(x):
        if pi[x] != x:
            pi[x] = find(pi[x])      # Path compression
        return pi[x]

    def union(x, y):
        rx, ry = find(x), find(y)
        if rx == ry: return
        if rank[rx] > rank[ry]:      # 比较根节点 rx, ry 的 rank
            pi[ry] = rx
        else:
            pi[rx] = ry
            if rank[rx] == rank[ry]:
                rank[ry] += 1

    mst = []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if find(u) != find(v):
            mst.append((u, v, w))
            union(u, v)
    return mst`
            },
            pitfalls: [
              String.raw`**排序主导瓶颈**：即便 Union-Find 结合按秩合并与路径压缩达到 $O(\log^* |V|)$ 摊还代价，一般比较模型下的边排序仍需 $\Omega(|E|\log|V|)$，因此 Kruskal 总时间复杂度仍是 $O(|E|\log|V|)$，而非 $O(|E|\log^*|V|)$。`,
              String.raw`**路径压缩后的 Rank 语义**：路径压缩不递减或重算 ` + "`rank`" + String.raw`，故 ` + "`rank(root)`" + String.raw` 不再必然等于当前精确树高，但三条核心性质（包括子树规模下界 $2^k$ 与高度上界 $\lfloor \log_2 n \rfloor$）仍严格成立。`
            ],
            refs: [
              { label: "kruskal.py", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/kruskal.py" },
              { label: "Union-Find Pre-lecture", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/csc4120-union-find-portable.md" }
            ]
          },
          {
            id: "4120-prim",
            title: "Prim 算法及与 Dijkstra 算法的对比",
            enTerm: "Prim's Algorithm vs Dijkstra's Algorithm",
            importance: "core",
            explanation: String.raw`**1. 算法流程与正确性**：Prim 算法维护一棵从任意起点 $s$ 逐步生长的子树顶点集 $S$。每步从优先队列弹出距离 $S$ 最近的未加入顶点 $u$，将其连入生成树，并松弛 $u$ 的所有未访问邻居 $v$。
- **正确性证明**：每步考察割 $(S, V \setminus S)$，显然该割尊重当前已选子树边集 $X$；优先队列弹出的顶点 $u$ 对应的连接边 $(\pi[u], u)$ 即为跨越割 $(S, V\setminus S)$ 的最轻边，由 Cut Property 可知安全。

**2. 与 Dijkstra 算法的核心差异**：
- **Prim**：节点键值 ` + "`key[v]`" + String.raw` 存储 $v$ 到当前树集 $S$ 的**单条最轻连接边权重**，松弛条件为 ` + "`if w(u, v) < key[v]: key[v] = w(u, v)`" + String.raw`；适用于无向连通图，**允许负权边**。
- **Dijkstra**：节点键值 ` + "`dist[v]`" + String.raw` 存储源点 $s$ 到 $v$ 的**完整路径累积长度**，松弛条件为 ` + "`if dist[u] + w(u, v) < dist[v]: dist[v] = dist[u] + w(u, v)`" + String.raw`；**要求所有边权非负**。`,
            table: {
              caption: String.raw`Prim 算法不同优先队列实现的时间复杂度（连通图 $|E| \ge |V|-1$）`,
              headers: ["优先队列实现", "Extract-Min ($|V|$ 次)", "Decrease-Key (至多 $|E|$ 次)", "总时间复杂度", "适用场景"],
              rows: [
                ["无序数组（课程 `prim.py` 实现）", "$O(|V|)$", "$O(1)$", "$O(|V|^2)$", String.raw`稠密图 $|E| = \Theta(|V|^2)$`],
                ["**二叉堆 (Binary Heap)**", String.raw`$O(\log|V|)$`, String.raw`$O(\log|V|)$`, String.raw`**$O((|V|+|E|)\log|V|) = O(|E|\log|V|)$**`, "稀疏图通用实现"],
                ["**斐波那契堆 (Fibonacci Heap)**", String.raw`摊还 $O(\log|V|)$`, "$O(1)$ 摊还", String.raw`**$O(|E| + |V|\log|V|)$**`, "理论最优比较复杂度"]
              ]
            },
            pitfalls: [
              String.raw`**最短路径树 (SPT) 与 MST 不等价**：即使所有边权为正且两两互异，从起点 $s$ 运行 Dijkstra 得到的 SPT 与运行 Prim 得到的 MST 一般不同。最小反例：三角形 $A$-$B(5), A$-$C(5), B$-$C(1)$，以 $A$ 为源点时 SPT 为 $\{AB, AC\}$（总权 10），而 MST 为 $\{AB, BC\}$ 或 $\{AC, BC\}$（总权 6）。`,
              String.raw`**统一加权变换的差异**：若将所有边权统一加上常数 $c$，任意生成树因恰好含 $n-1$ 条边，总权均增加 $(n-1)c$，故 **MST 集合不变**；但最短路径因不同路径所含边数不同，**最短路径可能改变**。`
            ],
            refs: [
              { label: "prim.py", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/prim.py" }
            ]
          },
          {
            id: "4120-huffman",
            title: "Huffman 编码、满二叉树代价恒等式与香农熵下界",
            enTerm: "Huffman Coding & Shannon Entropy",
            importance: "core",
            explanation: String.raw`**1. 问题定义与前提**：给定 $n$ 个字符及其出现频率 $f_1 \le f_2 \le \cdots \le f_n$，构造二进制变长编码使总比特数最小。为确保即时无歧义解码，编码必须满足**前缀码性质（Prefix-Free Property）**：任意字符的码字不得是另一字符码字的前缀。

**2. 满二叉树表示与等价代价恒等式**：任意最优前缀码必对应一棵**满二叉树（Full Binary Tree）**（每个内部节点恰有 2 个子节点，否则可将单子节点收缩以减小代价），字符置于叶节点，左枝记 ` + "`0`" + String.raw`、右枝记 ` + "`1`" + String.raw`。若定义每个内部节点的频率为其子树所有叶节点频率之和，则总编码比特数满足：
$$\text{cost}(T) = \sum_{i=1}^{n} f_i \cdot \text{depth}(i) = \sum_{\text{内部节点 } j} f(j)$$
**推导**：每个叶节点 $i$ 的频率 $f_i$ 在从叶至根的路径上恰好经过 $\text{depth}(i)$ 个祖先内部节点，因而在所有内部节点频率之和中被累加恰好 $\text{depth}(i)$ 次。

**3. 算法构造、正确性与复杂度**：
- **算法**：维护以频率为键的最小堆，每次弹出频率最小的两个节点 $f_1, f_2$，合并为频率 $f_1 + f_2$ 的新内部节点再插入堆，共执行 $n - 1$ 次合并。基于二叉堆的时间复杂度为 **$O(n\log n)$**。
- **最优性证明（交换论证 + 最优子结构）**：
  1. 在任意最优满二叉树 $T$ 的最大深度层中，必存在一对互为兄弟的叶节点；将最小频率 $f_1, f_2$ 与这对最深兄弟叶节点交换位置，总代价非增，故存在最优树以 $f_1, f_2$ 为最深兄弟叶。
  2. 将 $(f_1, f_2)$ 合并为频率 $f_1 + f_2$ 的单叶节点得到缩减树 $T'$，满足 $\text{cost}(T) = f_1 + f_2 + \text{cost}(T')$。因此 $T$ 对原输入最优当且仅当 $T'$ 对 $\{f_1+f_2, f_3, \dots, f_n\}$ 最优，归纳即得全局最优。`,
            formulas: [
              {
                label: "香农熵下界 (Shannon Entropy)",
                latex: String.raw`H(p) = \sum_{i=1}^{n} p_i \log_2 \frac{1}{p_i} \;\le\; \bar{L}_{\text{Huffman}} \;<\; H(p) + 1`,
                note: String.raw`当且仅当所有概率均为 2 的负整数次幂 $p_i = 2^{-k_i}$ 且 $\sum p_i = 1$（例如 $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}$）时，Huffman 编码精确达到熵下界 $H(p)$，每个字符恰用 $\log_2(1/p_i) = k_i$ 比特。`
              }
            ],
            workedExample: {
              title: "例题：Huffman 树构造与两种总代价验算方法",
              problem: String.raw`给定 6 个字符的频率：$A:45,\; B:13,\; C:12,\; D:16,\; E:9,\; F:5$（总频次 100，CLRS Fig. 16.5 / 讲义例题）。构造 Huffman 树，分别用两种方法计算总编码比特数，并与定长编码对比。`,
              steps: [
                String.raw`**按最小堆执行 $n-1 = 5$ 次合并**：
1. 合并 $F(5) + E(9) \to N_1(14)$；剩余 $\{C(12), B(13), N_1(14), D(16), A(45)\}$。
2. 合并 $C(12) + B(13) \to N_2(25)$；剩余 $\{N_1(14), D(16), N_2(25), A(45)\}$。
3. 合并 $N_1(14) + D(16) \to N_3(30)$；剩余 $\{N_2(25), N_3(30), A(45)\}$。
4. 合并 $N_2(25) + N_3(30) \to N_4(55)$；剩余 $\{A(45), N_4(55)\}$。
5. 合并 $A(45) + N_4(55) \to \text{Root}(100)$。`,
                String.raw`**方法一（内部节点频率求和）**：$\text{cost}(T) = 14 + 25 + 30 + 55 + 100 = 224$ 比特。`,
                String.raw`**方法二（叶节点频率乘深度）**：$A$ 深度为 1（码字 ` + "`0`" + String.raw`），$B, C, D$ 深度为 3（` + "`101, 100, 111`" + String.raw`），$E, F$ 深度为 4（` + "`1101, 1100`" + String.raw`）。总比特 $= 45\times 1 + (13+12+16)\times 3 + (9+5)\times 4 = 45 + 123 + 56 = 224$ 比特。定长编码需 $\lceil \log_2 6 \rceil = 3$ 比特/字符，共 300 比特，Huffman 编码节省 25.3%。`
              ],
              answer: String.raw`最优总编码长度为 **224 比特**（平均 2.24 bits/symbol；对应香农熵 $H(p) \approx 2.199$ bits/symbol）。`
            },
            refs: [
              { label: "huffman.py", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/huffman.py" },
              { label: "Huffman Pre-lecture", path: "../data/CSC4120/bb/FinalScope/Week 9 Greedy/csc4120-huffman-portable.md" }
            ]
          },
          {
            id: "4120-set-cover-greedy",
            title: "集合覆盖贪心算法与 ln n 近似比证明 (Greedy Set Cover)",
            enTerm: "Greedy Set Cover & O(ln n) Approximation",
            importance: "high",
            explanation: String.raw`**1. 问题定义**：给定全集 $B$（$|B| = n$）与子集族 $S_1, \dots, S_m \subseteq B$，选取最少数量的子集使其并集等于 $B$。由于 Set Cover 为 NP-complete 问题，多项式贪心算法不保证最优，但具有对数近似比保证。

**2. 贪心规则**：每轮选择包含**当前未覆盖元素个数最多**的子集 $S_i$，重复直至全集 $B$ 被完全覆盖。

**3. 近似比证明（Costas W9 讲义 Slides 13–14）**：设最优解包含 $k^*$ 个子集，贪心解包含 $k_g$ 个子集，则 **$k_g \le k^* \ln n$**（更精确上界为 $k^* H_n$）。
- 设完成前 $t$ 轮后剩余未覆盖元素数为 $n_t$（初始 $n_0 = n$）。最优解的 $k^*$ 个子集覆盖全部 $B$，自然也覆盖剩余的 $n_t$ 个元素；由平均值原理，其中必至少存在一个尚未被贪心选中的子集，能够覆盖至少 $n_t / k^*$ 个未覆盖元素。
- 贪心在第 $t+1$ 轮选择覆盖新元素最多的子集，因此至少新覆盖 $n_t / k^*$ 个元素，满足递推：
$$n_{t+1} \le n_t - \frac{n_t}{k^*} = n_t \left(1 - \frac{1}{k^*}\right)$$
- 反复展开并应用初等不等式 $1 - x < e^{-x}$（$x \neq 0$）：
$$n_t \le n\left(1 - \frac{1}{k^*}\right)^t < n \cdot e^{-t / k^*}$$
- 当 $t = k^* \ln n$ 时，有 $n_t < n \cdot e^{-\ln n} = 1$；由于 $n_t$ 为非负整数，必有 $n_t = 0$，即至多经过 $k^* \ln n$ 轮后全集必然覆盖完毕。`,
            formulas: [
              {
                label: "Greedy Set Cover 近似上界",
                latex: String.raw`n_t \le n\left(1 - \frac{1}{k^*}\right)^t < n\,e^{-t/k^*} \implies k_g \le k^*\ln n`,
                note: String.raw`此处对数为自然对数 $\ln n$（来源于 $1-x < e^{-x}$），且整个证明过程不要求算法预先获知 $k^*$。`
              }
            ],
            pitfalls: [
              String.raw`**考纲排除边界（DPV §5.3）**：` + "`MSTs 2026`" + String.raw` 与 ` + "`Huffman 2026`" + String.raw` 讲义第 2 页均明确标注 **DPV Chapter 5 (we don't cover the material in section 5.3)**，即 **Horn Formulas 贪心算法不在考核范围内**。`
            ]
          }
        ]
      },

      /* ==================== WEEK 10: DP I-III ==================== */
      {
        id: "4120-w10-dp",
        title: "Week 10 · 动态规划 I–III：DAG、序列、区间与子集 DP",
        subtitle: "DP1 (Fib/Bellman-Ford/Floyd-Warshall) · DP2 (Rod Cut/Text Just.) · DP3 (MCM/LCS/Activity/TSP) · HW9 全解 · [MDPs Optional]",
        priority: "must",
        tags: ["必考", "高频", "作业精讲", "动态规划", "选学"],
        weightHint: "极高 · 核心考核状态定义、转移方程、拓扑序与复杂度",
        summary: String.raw`动态规划（Dynamic Programming）的本质为 **DP = Recursion + Memoization（等价于按子问题因果 DAG 的拓扑序自底向上填表）**，总时间复杂度等于 **不同子问题数量 $\times$ 单个子问题的转移时间**。本章系统覆盖 DP1–DP3 全部经典模型与 **HW9 全部 4 道作业题**；MDP 值迭代标注为选学 Optional。`,
        refs: [
          { label: "DP1 (Fib & Shortest Paths)", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/DP1 Fib SPs 2026(2).pdf" },
          { label: "DP2 (Rod Cut & Text Just.)", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/DP2 rodcut textj 2026(1).pdf" },
          { label: "DP3 (MCM, LCS, Activity, TSP)", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/DP3 par lcs as TSP 2026(1).pdf" },
          { label: "DP Practice 2026", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/DP Practice 2026.pdf" },
          { label: "DPV Chapter 6", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/chap6.pdf" },
          { label: "HW9 官方解答", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_hw9_solution.pdf" }
        ],
        concepts: [
          {
            id: "4120-dp-fundamentals",
            title: "DP 三项基本前提、子问题 DAG 与子问题独立性",
            enTerm: "Subproblem DAG, Optimal Substructure & Subproblem Independence",
            importance: "core",
            explanation: String.raw`**1. DP 适用的三项基本前提**（DP1 Slides 7–10, 21–23）：
- **最优子结构（Optimal Substructure）**：原问题的最优解由较小子问题的最优解组合而成，通常通过枚举最后一步决策（Guessing）建立递推。
- **子问题依赖图无环（DAG 与拓扑序）**：若计算子问题 $v$ 依赖 $u$，则存在因果有向边 $u \to v$；当且仅当因果图构成 **DAG** 时，存在合法拓扑序供自底向上迭代求值。
- **子问题相互独立（Subproblem Independence）**：合并多个子问题的解时，一个子问题的内部选择不得限制或破坏另一子问题的可行性。

**2. 关键反例：最短简单路径 vs 最长简单路径**（DP1 Slides 21–23）：
- **最短简单路径**：在无负权环图中，三角不等式保证 $DP[s, t] = \min_x (DP[s, x] + DP[x, t])$ 的最优拆分中，两段子路径自动不重合，满足子问题独立性。
- **最长简单路径（Longest Simple Path）**：考虑边权全为 $1$ 的 4 节点无向/双向环 $s$-$u$-$t$-$v$-$s$。$s$ 到 $v$ 的最长简单路径为 $s\to u\to t\to v$（长 3），$v$ 到 $t$ 的最长简单路径为 $v\to s\to u\to t$（长 3），二者共享顶点 $s, u, t$，直接拼接会形成重复顶点的非简单路径。因此最长简单路径在一般含环图中不具备子问题独立性（实际上该问题为 NP-complete，仅在 DAG 上存在线性时间 DP）。

**3. 规范 DP 解答五要素**（DP2 Slide 4）：(1) 明确定义子问题（前缀 ` + "`1..i`" + String.raw` / 后缀 ` + "`i..n`" + String.raw` / 区间 ` + "`[i, j]`" + String.raw` / 集合状态 ` + "`S`" + String.raw`）；(2) 给出完整递推方程与所有边界初始值；(3) 指明原问题解对应的表项；(4) 给出合法拓扑计算顺序；(5) 计算总时间复杂度 = 子问题总数 $\times$ 单子问题转移代价。`,
            formulas: [
              {
                label: "DP 时间复杂度通式",
                latex: String.raw`\text{Time} = (\#\text{ distinct subproblems}) \times (\text{time per subproblem})`,
                note: String.raw`以 Fibonacci 为例：朴素递归重复求解子问题，运行时间 $\ge 2^{n/2}$；记忆化或自底向上计算每个子问题仅一次，降至 $\Theta(n)$ 时间（仅保留前两项则空间为 $\Theta(1)$）。`
              }
            ]
          },
          {
            id: "4120-dp-shortest-paths",
            title: "图上最短路 DP：Bellman-Ford、Floyd-Warshall 与 DAG 次短路",
            enTerm: "Bellman-Ford, Floyd-Warshall & DAG Second-Shortest Path",
            importance: "core",
            explanation: String.raw`**1. 消除含环图的循环依赖**：在一般有向含环图中，直接写 $\delta(u) = \min(\delta(s)+1, \delta(t)+4)$ 会使子问题之间相互依赖而无法构成 DAG。标准解决方法为**引入单调递增的约束维度**，将原图展开为分层 DAG。

**2. 单源最短路 · Bellman-Ford（按边数上限 $k$ 分层）**：
- **状态定义**：$\delta_k(s, v)$ 表示从 $s$ 到 $v$ **至多经过 $k$ 条边**的最短路径长度。
- **递推与边界**：$\delta_k(s, v) = \min\{\delta_{k-1}(s, v),\; \min_{(u,v)\in E}(\delta_{k-1}(s, u) + w(u, v))\}$；边界 $\delta_0(s, s) = 0$，$\delta_0(s, v) = \infty$（$v \neq s$）。
- **正确性与复杂度**：无负权环时最短简单路径至多含 $|V|-1$ 条边，故计算至 $k = |V|-1$ 即可。每层 $k$ 遍历全部 $|E|$ 条边耗时 $\Theta(|E|)$，总时间 **$\Theta(|V||E|)$**（若第 $|V|$ 轮仍可松弛，则存在从 $s$ 可达的负权环）。

**3. 全源最短路（APSP）· 两种 DP 构造对比**：
- **按边数上限 $m$**：$d_{ij}^{(m)} = \min_k \{d_{ik}^{(m-1)} + a_{kj}\}$（等价于从每个源点运行 Bellman-Ford），总时间为 $O(|V|^2|E|)$。
- **Floyd-Warshall（按允许中间顶点集 $\{1,\dots,m\}$ 分层）**：
  - **状态定义**：$d_{ij}^{(m)}$ 为从 $i$ 到 $j$ 且**中间顶点仅取自 $\{1, \dots, m\}$** 的最短路径长度。
  - **边界与递推**：$d_{ij}^{(0)} = w(i, j)$（$(i, j) \in E$），$0$（$i=j$），$\infty$（其余）；对 $m = 1, \dots, n$ 按路径是否经过节点 $m$ 转移：
    $$d_{ij}^{(m)} = \min\Big(d_{ij}^{(m-1)},\; d_{im}^{(m-1)} + d_{mj}^{(m-1)}\Big)$$
  - **复杂度**：$n$ 层 $\times n^2$ 顶点对 $\times O(1)$ = **$\Theta(|V|^3)$**，原地更新仅需 $O(|V|^2)$ 空间。`,
            formulas: [
              {
                label: "Bellman-Ford 与 Floyd-Warshall 核心递推",
                latex: String.raw`\delta_k(s, v) = \min_{(u,v)\in E}\big(\delta_{k-1}(s, u) + w(u, v)\big), \qquad d_{ij}^{(m)} = \min\Big(d_{ij}^{(m-1)},\; d_{im}^{(m-1)} + d_{mj}^{(m-1)}\Big)`,
                note: String.raw`两者均允许负权边，前提是图中不存在负权环。Floyd-Warshall 检测负权环的条件为终态存在对角元素 $d_{ii}^{(n)} < 0$。`
              }
            ],
            code: {
              lang: "python",
              title: "Floyd-Warshall 迭代实现（课程 floyd_warshall.py）",
              content: String.raw`# 外层循环必须枚举中间节点 m，确保依赖关系正确
for m in range(n):
    for i in range(n):
        for j in range(n):
            d[i][j] = min(d[i][j], d[i][m] + d[m][j])`
            },
            workedExample: {
              title: "例题（DP Practice 2026 P2）：DAG 中 $O(|V|+|E|)$ 求次短路径",
              problem: String.raw`给定带权 DAG $G=(V, E)$ 与源点 $s$（假设两点间不同路径长度互异），在 $O(|V|+|E|)$ 时间内求出从 $s$ 到每个顶点 $v$ 的**次短路径（Second-Shortest Path）**长度（若不足两条路径则输出 $\infty$）。`,
              steps: [
                String.raw`**状态定义**：对每个顶点 $v$ 维护二元组 $(d_1[v], d_2[v])$，分别记录从 $s$ 到 $v$ 的最短与次短路径长度。初始化 $d_1[s] = 0$，其余项均为 $\infty$。`,
                String.raw`**最优子结构依据**：若到达前驱 $u$ 存在第 3 短路径，将其沿同一边 $(u, v)$ 延伸后仍严格大于 $d_1[u]+w(u,v)$ 与 $d_2[u]+w(u,v)$，因此不可能成为 $v$ 的最短或次短路径，每个节点仅需保留前 2 个最优值。`,
                String.raw`**拓扑序转移**：按 DAG 拓扑序遍历顶点 $u$；对每条出边 $(u, v)$ 生成两个候选值 $d_1[u] + w(u, v)$ 与 $d_2[u] + w(u, v)$，与当前 $(d_1[v], d_2[v])$ 比较并保留最小的两个有限值。`,
                String.raw`**复杂度与示例**：拓扑排序与单次边扫描耗时 **$O(|V| + |E|)$**，空间 $O(|V|)$。在讲义示例图（$s\to a:2,\; s\to b:5,\; a\to b:1,\; a\to t:6,\; b\to t:2$）中，$d(b)=(3, 5)$，$t$ 收到来自 $a$ 的候选 $8$ 与来自 $b$ 的候选 $5, 7$，故 $d_1[t]=5,\; d_2[t]=7$（次短路为 $s\to b\to t$）。`
              ],
              answer: String.raw`每点保留 $(d_1[v], d_2[v])$ 并按拓扑序扫描全部边，总时间复杂度为 $O(|V|+|E|)$。`
            },
            refs: [
              { label: "floyd_warshall.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/floyd_warshall.py" }
            ]
          },
          {
            id: "4120-dp-1d-sequence",
            title: "一维与序列 DP：切钢条、文本对齐、LIS 与 HW9 P2",
            enTerm: "Rod Cutting, Text Justification, LIS & Max Contiguous Subsequence",
            importance: "core",
            explanation: String.raw`对于长度为 $n$ 的序列输入，常见子问题定义为**前缀** $DP[1..i]$ 或**后缀** $DP[i..n]$：
- **切钢条（Rod Cutting，DP2）**：给定长度 $i$ 的市场售价 $p_i$，最大化长度为 $n$ 的钢条总收益。状态 $DP[j]$ 为长度 $j$ 的最大收益，递推 $DP[j] = \max_{1\le i\le j}(p_i + DP[j-i])$，$DP[0]=0$；按 $j=1\dots n$ 递增计算，时间 **$O(n^2)$**（若市场允许出售的最大段长固定为 $k$，则复杂度为 $O(nk) = O(n)$）。
- **文本对齐（Text Justification，DP2）**：将 $n$ 个单词排入宽度为 $W$ 的页面，最小化总坏度 $\sum (\text{行末多余空格数})^2$（二次惩罚使空格在各行间更均匀分布）。定义后缀 $DP[i]$ 为排版单词 $i\dots n-1$ 的最小总坏度：
  $$DP[i] = \min_{i < j \le n}\big(\text{line\_cost}(i, j-1) + DP[j]\big),\quad DP[n]=0$$
  拓扑序按 $i = n-1 \to 0$ 递减计算，一般耗时 **$O(n^2)$**（若每行至多容纳常数 $L$ 个单词，则降至 $\Theta(nL)$）。
- **最长递增子序列（LIS，DPV §6.2 与 Building Bridges）**：构建 DAG，当 $i < j$ 且 $a_i < a_j$ 时连边 $i \to j$；令 $L(j) = 1 + \max\{L(i) : i < j, a_i < a_j\}$，最终答案为 $\max_j L(j)$，时间 **$O(n^2)$**。**建桥问题（Building Bridges）**：将南北岸配对按南岸坐标非降序排列（南岸坐标相同时按北岸坐标非降序排列），再对北岸坐标求**最长不降子序列**即得互不交叉的最大建桥数。`,
            workedExamples: [
              {
                title: "HW9 Problem 2（核对官方解答）：最大连续子段和 (Max Contiguous Subsequence Sum)",
                problem: String.raw`给定实数序列 $a_1, \dots, a_n$（例如 $5, 15, -30, 10, -5, 40, 10$），在 **$O(n)$** 时间内求最大连续子段和（允许空子段，和为 $0$）。`,
                steps: [
                  String.raw`**子问题定义**：对 $0 \le i \le n$，定义 $D(i)$ 为**恰好以位置 $i$ 结尾**的（可空）连续子段的最大和。`,
                  String.raw`**递推与边界**：初始化 $D(0) = 0$；按 $i = 1, \dots, n$ 递增计算：
$$D(i) = \max\{0,\; D(i-1) + a_i\}$$`,
                  String.raw`**正确性与路径还原**：以 $i$ 结尾的最优连续子段要么为空（和为 0），要么包含 $a_i$ 并衔接以 $i-1$ 结尾的最优子段（和为 $D(i-1)+a_i$）。全局最优值为 $\max_{0\le i\le n} D(i)$，设在 $i^*$ 处取得最大值，则向左找首个满足 $D(j-1)=0$ 的索引 $j \le i^*$ 即为最优子段起点。`,
                  String.raw`**示例验算与复杂度**：对例题序列得 $D = [0, 5, 20, 0, 10, 5, 45, 55]$，最大值为 $55$，对应子段 $[10, -5, 40, 10]$。共 $n$ 个子问题且每步耗时 $O(1)$，总时间 **$O(n)$**。`
                ],
                answer: String.raw`转移方程 $D(i) = \max\{0, D(i-1)+a_i\}$，全局最优值为 $\max_i D(i)$，总时间复杂度 $O(n)$。`
              },
              {
                title: "DP Practice 2026 P1：不含连续两个 1 的长度为 n 的二进制串计数",
                problem: String.raw`计算长度为 $n$ 且不含子串 ` + "`11`" + String.raw` 的二进制串总数（例如 $n=2$ 时合法串为 00, 01, 10，答案为 3）。`,
                steps: [
                  String.raw`**状态定义**：对 $i \ge 1$，令 $a_i$ 与 $b_i$ 分别表示长度为 $i$、不含 ` + "`11`" + String.raw` 且末位分别为 ` + "`0`" + String.raw` 与 ` + "`1`" + String.raw` 的二进制串数量。`,
                  String.raw`**递推与边界**：在合法串末尾追加 ` + "`0`" + String.raw` 总是合法，追加 ` + "`1`" + String.raw` 仅当原串以 ` + "`0`" + String.raw` 结尾时合法：
$$a_1 = b_1 = 1,\quad a_i = a_{i-1} + b_{i-1},\quad b_i = a_{i-1} \quad (i \ge 2)$$`,
                  String.raw`**复杂度辨析**：在单位代价算术模型下为 $O(n)$ 时间、$O(1)$ 空间；若计入大整数精确加法（结果按 Fibonacci 速率增长至 $\Theta(n)$ 比特），**精确比特时间复杂度为 $O(n^2)$**。`
                ],
                answer: String.raw`答案为 $a_n + b_n = F_{n+2}$（$n=0$ 时空串计为 $1$）。`
              }
            ],
            refs: [
              { label: "rod_cut.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/rod_cut.py" },
              { label: "text_justification.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/text_justification.py" },
              { label: "DP problems.pdf (Bridges)", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/DP problems.pdf" }
            ]
          },
          {
            id: "4120-dp-2d-interval",
            title: "区间与双维 DP：矩阵链乘、LCS/编辑距离与 HW9 P1/P3/P4",
            enTerm: "Matrix Chain Parenthesization, LCS/Edit Distance & HW9 Solutions",
            importance: "core",
            explanation: String.raw`**1. 矩阵链加括号（Matrix Chain Multiplication，DP3）**：
- **定义与递推**：计算矩阵链 $A_1 \cdot A_2 \cdots A_n$（$A_i$ 维度为 $p_{i-1} \times p_i$）的最少标量乘法次数。定义区间子问题 $DP[i, j]$ 为计算子链 $A_i \cdots A_j$ 的最小代价，枚举最外层切分点 $k \in \{i, \dots, j-1\}$：
  $$DP[i, j] = \min_{i \le k \le j-1}\Big(DP[i, k] + DP[k+1, j] + p_{i-1}\cdot p_k\cdot p_j\Big), \quad DP[i, i] = 0$$
- **拓扑序与复杂度**：必须按**区间长度 $l = j - i + 1$ 从 $1$ 到 $n$ 递增**计算（沿斜对角线逐层填表）。共 $O(n^2)$ 子问题 $\times O(n)$ 枚举 $k$ = **$O(n^3)$**。
- **讲义 5 矩阵算例验证**：矩阵维度 $(5,1),(1,5),(5,1),(1,4),(4,2)$ 时，$DP[1,5] = 25$，最优加括号为 $A_1((A_2 A_3)(A_4 A_5))$（$A_2 A_3$ 需 $1\cdot 5\cdot 1 = 5$，$A_4 A_5$ 需 $1\cdot 4\cdot 2 = 8$，合并需 $1\cdot 1\cdot 2 = 2$，左乘 $A_1$ 需 $5\cdot 1\cdot 2 = 10$，总计 $25$）。

**2. 最长公共子序列（LCS）与编辑距离（Edit Distance / Sequence Alignment）**：
- **LCS**：$DP[i, j]$ 为 $x[1..i]$ 与 $y[1..j]$ 的 LCS 长度。若 $x[i] = y[j]$ 则 $DP[i, j] = 1 + DP[i-1, j-1]$；否则 $DP[i, j] = \max(DP[i-1, j], DP[i, j-1])$；边界 $DP[i,0]=DP[0,j]=0$。时间 **$O(mn)$**。
- **Edit Distance（DPV §6.3）**：$E(i, j) = \min\{1 + E(i-1, j),\; 1 + E(i, j-1),\; \text{diff}(i, j) + E(i-1, j-1)\}$，边界 $E(i,0)=i,\; E(0,j)=j$，时间 **$O(mn)$**（仅求距离值时滚动数组可压至 $O(\min(m, n))$ 空间）。
- **LCS 与 Edit Distance 的定量关系（DP3 Slide 11）**：当插入代价 = 删除代价 = $1$、替换代价 = $\infty$ 时，$\text{Min Edit Cost} = |x| + |y| - 2\cdot |\text{LCS}(x, y)|$。
- **DP Practice 序列比对**：对 $X = \text{ATC},\; Y = \text{TCAG}$，匹配 +3、失配 0、空位 +1，递推 $D[i, j] = \max\{D[i-1, j-1] + \sigma(Y_i, X_j),\; D[i-1, j] + 1,\; D[i, j-1] + 1\}$，最优对齐 ` + "`ATC--`" + String.raw` 与 ` + "`-TCAG`" + String.raw` 总分为 **$9$**。`,
            workedExamples: [
              {
                title: "HW9 Problem 1（40pt · 核对官方解答）：Pots of Gold 博弈 DP（Max-Min 与 Nash 均衡）",
                problem: String.raw`$N$ 罐金子排成一列 $P[1..N]$，Alice 先手，双方轮流从剩余序列的左端或右端取走一罐。分别设计 $O(N^2)$ DP 求解：(a) **Max-Min 策略**（Bob 策略任意未知，求 Alice 能确保获得的最大金子数）；(b) **Nash 均衡策略**（Bob 同样理性最大化自身总金子数）。`,
                steps: [
                  String.raw`**统一子问题定义**：对 $1 \le i \le j \le N$，定义 $V[i, j]$ 为面对剩余连续子列 $P[i..j]$ 且轮到当前先手行动时，先手所能获得的最大保证（或均衡）金子数。最终答案均为 $V[1, N]$，拓扑序按区间长度 $j - i$ 从小到大计算。`,
                  String.raw`**(a) Max-Min 策略（Bob 行动不可知，按最坏情形取 min）**：
- 边界：$V[i, i] = P[i]$；$V[i, i+1] = \max\{P[i], P[i+1]\}$。
- 一般情形（$i + 1 < j$）：
  - 若 Alice 取左端 $P[i]$，Bob 可取 $P[i+1]$ 或 $P[j]$，留给 Alice 的子问题分别为 $P[i+2..j]$ 或 $P[i+1..j-1]$，故该选择能保证的最小收益为 $P_1[i,j] = P[i] + \min\{V[i+2, j],\; V[i+1, j-1]\}$。
  - 若 Alice 取右端 $P[j]$，同理保证的最小收益为 $P_2[i,j] = P[j] + \min\{V[i+1, j-1],\; V[i, j-2]\}$。
  - 因此 $V[i, j] = \max\{P_1[i, j],\; P_2[i, j]\}$。`,
                  String.raw`**(b) 战略 Bob（Nash 均衡 · 零和对称性）**：
由于区间总和 $\text{SumP}[i..j]$ 为常数，Bob 最大化自身收益等价于最小化 Alice 的剩余收益。若 Alice 取 $P[i]$，Bob 在 $P[i+1..j]$ 上理性获得 $V[i+1, j]$，Alice 总得 $\text{SumP}[i..j] - V[i+1, j]$；若取 $P[j]$，Alice 总得 $\text{SumP}[i..j] - V[i, j-1]$。
- 递推：$V[i, i] = P[i]$；对 $i < j$：
$$V[i, j] = \text{SumP}[i..j] - \min\big\{V[i+1, j],\; V[i, j-1]\big\}$$
通过 $O(N)$ 预处理前缀和（或递推记忆化 $\text{SumP}[i..j]$），每次查询 $\text{SumP}[i..j]$ 耗时 $O(1)$。注：在双人有限完美信息零和博弈中，(a) 与 (b) 数值相等，但递推建模依据不同。`,
                  String.raw`**复杂度分析**：共有 $\binom{N}{2} + N = O(N^2)$ 个子问题 $(i, j)$，每个子问题转移耗时 $O(1)$，因此总时间复杂度为 **$O(N^2)$**。`
                ],
                answer: String.raw`两问均为 $O(N^2)$ 区间 DP；(b) 的零和递推式 $V[i, j] = \text{SumP}[i..j] - \min\{V[i+1,j], V[i,j-1]\}$ 仅需向前引用一步。`
              },
              {
                title: "HW9 Problem 3 & 4（核对官方解答）：先赢 n 局胜率 DP 与二维剪布 DP",
                problem: String.raw`**P3**：A、B 两队每局胜率均为 $1/2$，先赢 $n$ 局者获胜。已知 A 已赢 $i$ 局、B 已赢 $j$ 局，求 A 最终获胜概率。
**P4（Cutting Cloth）**：给定 $X \times Y$ 整数尺寸布料与 $n$ 种产品尺寸 $(a_k, b_k)$ 及售价 $c_k$（可重复制作；每刀只能将矩形整条水平或垂直切分为两块），求最大总售价。`,
                steps: [
                  String.raw`**P3 状态、递推与复杂度**：定义 $A(i, j)$ 为 A 已赢 $i$ 局、B 已赢 $j$ 局时 A 最终获胜的概率。
- 边界：$A(n, j) = 1$（$j < n$），$A(i, n) = 0$（$i < n$）。
- 递推（按 $i + j$ **递减**顺序计算）：$A(i, j) = \frac{1}{2}\big(A(i+1, j) + A(i, j+1)\big)$。
- 复杂度：求解全表共 $O(n^2)$ 子问题 $\times O(1)$ = **$O(n^2)$**（仅求指定 $(i, j)$ 为 $O((n-i)(n-j))$）。例题验证：$i=n-1, j=n-3$ 时，$A(n-1,n-1)=\frac{1}{2},\; A(n-1,n-2)=\frac{3}{4},\; A(n-1,n-3)=\frac{7}{8}$。`,
                  String.raw`**P4 状态定义与预处理**：对 $1 \le i \le X,\; 1 \le j \le Y$，定义 $C(i, j)$ 为 $i \times j$ 布料的最大收益，并定义 $\text{rect}(i, j) = \max\{c_k : a_k = i, b_k = j\}$（若无恰好匹配的产品则为 $0$）。`,
                  String.raw`**P4 递推与复杂度**：$i \times j$ 布料要么整块制成单件产品，要么沿某横线或竖线切为两块独立子矩形：
$$C(i, j) = \max\Big\{\text{rect}(i, j),\; \max_{1\le k < i}\big(C(k, j) + C(i-k, j)\big),\; \max_{1\le h < j}\big(C(i, h) + C(i, j-h)\big)\Big\}$$
按 $i, j$ 递增填表（最小单元 $C(1, 1) = \text{rect}(1, 1)$；注意 $C(1, j)$ 仍可横切，$C(i, 1)$ 仍可竖切）。子问题数 $XY$，每格遍历 $O(X+Y)$ 种切法（若预填 ` + "`rect`" + String.raw` 表为 $O(XY(X+Y) + n)$；官方解答按每格扫描 $n$ 种产品计为 **$O(XY(X+Y+n))$**）。`
                ],
                answer: String.raw`P3 时间复杂度 $O(n^2)$；P4 时间复杂度 $O(XY(X+Y+n))$（预处理 ` + "`rect`" + String.raw` 表可优化为 $O(XY(X+Y)+n)$）。`
              }
            ],
            refs: [
              { label: "parenthesization.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/parenthesization.py" },
              { label: "lcs.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/lcs.py" }
            ]
          },
          {
            id: "4120-dp-activity-tree-tsp",
            title: "活动调度（DP 与贪心）、树上最大独立集与 TSP 状压 DP",
            enTerm: "Activity Scheduling, Independent Set on Trees & Bitmask TSP DP",
            importance: "core",
            explanation: String.raw`**1. 活动调度（Activity Scheduling，DP3 Slides 16–21）**：给定 $n$ 个时间区间 $[s_i, f_i)$，求互不重叠的最大活动子集。
- **区间 DP**：$DP[i, j] = \max_{a_k \in S_{ij}}(DP[i, k] + DP[k, j] + 1)$，时间 $O(n^3)$。
- **排序后缀 DP**：按开始或结束时间排序，设 $p(i)$ 为活动 $i$ 结束后首个兼容活动，递推 $DP[i..n] = \max\{1 + DP[p(i)..n],\; DP[i+1..n]\}$。排序后若配合二分预处理 $p(i)$ 为 $O(n\log n)$，转移过程本身 $\Theta(n)$（带权重活动调度时贪心失效，必须采用该 DP）。
- **无权贪心（Earliest Finish Time）**：每步在剩余兼容活动中选择**结束时间 $f_i$ 最小**者。**归纳证明**：记贪心解为 $g_1, g_2, \dots$，任意最优解为 $o_1, o_2, \dots$；归纳可证对任意序号 $k$ 均有 $f(g_k) \le f(o_k)$，从而贪心解包含的活动数不少于最优解。

**2. 树上最大独立集（Independent Set on Trees，DPV §6.7）**：
一般图上最大独立集为 NP-complete，但在**树**上可线性时间 DP。任选根 $r$，定义 $I(u)$ 为以 $u$ 为根的子树中的最大独立集大小（按是否选取顶点 $u$ 分类）：
$$I(u) = \max\left\{1 + \sum_{w \in \text{grandchildren}(u)} I(w),\;\; \sum_{w \in \text{children}(u)} I(w)\right\}$$
自底向上后序遍历，每节点仅被其父节点与祖父节点各访问常数次，总时间 **$O(|V| + |E|)$**。

**3. 旅行商问题状压 DP（Held-Karp Bitmask TSP，DP3 Slides 22–25）**：
给定 $n$ 城市一般完全带权图（**不要求满足三角不等式**），将最短哈密顿回路拆解为以城市 $1$ 为起点的最短哈密顿路径：
- **状态定义**：对包含 $1$ 且含 $j \neq 1$ 的子集 $S \subseteq \{1,\dots,n\}$，定义 $DP[1 \to j,\; S]$ 为从 $1$ 出发、**恰好访问 $S$ 中每个城市一次**并停在 $j$ 的最短路径长度。
- **递推与边界**：枚举倒数第二个顶点 $i \in S \setminus \{j\}$：
  $$DP[1 \to j,\; S] = \min_{i \in S \setminus \{j\}} \Big(DP[1 \to i,\; S \setminus \{j\}] + d_{ij}\Big),\quad DP[1 \to 1, \{1\}] = 0$$
- **最终答案**：$\text{TSP} = \min_{j \neq 1}\big(DP[1 \to j, \{1,\dots,n\}] + d_{j1}\big)$。
- **拓扑序与复杂度**：按子集基数 $|S| = 2, 3, \dots, n$ 递增计算。子问题总数 $O(n\cdot 2^n)$，每子问题枚举 $O(n)$ 个前驱，总时间 **$O(n^2 2^n)$**，空间 $O(n\cdot 2^n)$（虽为指数级，但显著优于暴力枚举的 $O(n!)$）。`,
            pitfalls: [
              String.raw`**活动调度贪心反例**：选择「持续时间最短」或「开始时间最早」均不保证最优。最短时长反例：活动 $[0, 10], [8, 12], [11, 20]$，最短时长优先选取 $[8, 12]$（仅 1 个），而最优解为 $[0, 10]$ 与 $[11, 20]$（2 个）。`,
              String.raw`**Bitmask TSP 的适用前提**：该精确 DP 算法对任意带权图（包括不满足三角不等式或有向非对称距离矩阵）均正确；三角不等式是 Week 13 多项式常数近似算法的前提条件。`
            ],
            refs: [
              { label: "activity_scheduling.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/activity_scheduling.py" }
            ]
          },
          {
            id: "4120-mdp-optional",
            title: "[选学 Optional] 马尔可夫决策过程与值迭代 (MDPs & Value Iteration)",
            enTerm: "Markov Decision Processes (Optional Tutorial)",
            importance: "optional",
            explanation: String.raw`**考核定位：选学（Optional）** — 出自 Week 10 Tutorial（` + "`recitation MDPs.pdf`" + String.raw`），作为 DP 在随机控制中的拓展应用。掌握以下三项要点即可：
- **形式定义**：MDP 为五元组 $\langle S, A, T, R, G \rangle$，其中 $T(s, a, s') = p_a(s, s')$ 满足 $\sum_{s'} p_a(s, s') = 1$，$R(s)$ 为状态奖励，$G \subset S$ 为终止目标态集合（目标态奖励 0，非目标态奖励 $< 0$）。
- **Bellman 最优方程**（$V^*(s)$ 同时出现于方程两侧且含 $\max$，为非线性方程组）：
  $$V^*(s) = \begin{cases} 0 & s \in G \\ \max_{a\in A}\big[R(s) + \sum_{s'\in S} T(s, a, s') V^*(s')\big] & s \notin G \end{cases}$$
- **值迭代（Value Iteration）**：引入时间步数上界 $k$ 消除循环依赖，设 $V_0(s)=0$，按 $V_k(s) = \max_{a\in A}\big[R(s) + \sum_{s'} T(s, a, s') V_{k-1}(s')\big]$ 迭代直至 $\max_s |V_k(s) - V_{k-1}(s)| \le \varepsilon$。每轮迭代耗时 **$O(|S|^2 |A|)$**（$O(|S|)$ 轮收敛时总复杂度为 $O(|S|^3 |A|)$）。`,
            refs: [
              { label: "Recitation: MDPs (Optional)", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/recitation MDPs.pdf" }
            ]
          }
        ]
      },

      /* ==================== WEEK 11: DP4 & FLOWS ==================== */
      {
        id: "4120-w11-dp4-flows",
        title: "Week 11 · 动态规划 IV (背包与子集和) 与网络流 (Network Flows)",
        subtitle: "DP4 (Knapsack / Pseudo-Poly / Balanced Partition / Subset Sum) · Ford-Fulkerson · Max-Flow Min-Cut · HW10 全解 · [EK/Dinic Optional]",
        priority: "must",
        tags: ["必考", "高频", "T/F 辨析", "作业精讲", "网络流", "选学"],
        weightHint: "极高 · 伪多项式证明、最大流最小割与 HW10 建模核心",
        summary: String.raw`本周包含两部分核心内容：(1) **DP4**：0/1 背包、完全背包、Balanced Partition 与 Subset Sum，重点严格区分**伪多项式时间（Pseudo-Polynomial）**与多项式时间；(2) **Network Flows**：作为第四大算法设计范式，涵盖残量网络 $G_f$、增广路径、Ford-Fulkerson、**Max-Flow Min-Cut 构造性证明**、二分图最大匹配与 **HW10 瓶颈边及点容量拆点建模**。Edmonds-Karp、Dinic 与 Karger 标注为选学 Optional。`,
        refs: [
          { label: "DP4 (Knapsack, BP, Subset Sum)", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/DP4 knap bp sub 2026(1).pdf" },
          { label: "CSC4120 Network Flows Slides", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/CSC4120_Flows.pdf" },
          { label: "Flows Tutorial", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/tutorial flows.pdf" },
          { label: "DPV Chapter 7", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/chap7.pdf" },
          { label: "HW10 题目", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_2022_Fall_Homeworks10.pdf" }
        ],
        concepts: [
          {
            id: "4120-dp4-knapsack",
            title: "0/1 背包、完全背包、伪多项式时间分析与 1/2-近似",
            enTerm: "0/1 & Unbounded Knapsack, Pseudo-Polynomial Time & 1/2-Approx",
            importance: "core",
            explanation: String.raw`**1. 0/1 背包（Integer Knapsack without Repetition）**：
给定 $n$ 件物品 $(s_i, v_i)$（正整数重量与价值）与背包容量 $S$，定义 $DP[i, X]$ 为仅用前 $i$ 件物品在容量 $X$ 内能取得的最大价值：
$$DP[i, X] = \max\big\{DP[i-1, X],\; v_i + DP[i-1, X - s_i]\big\}$$
边界：$DP[i, 0] = 0,\; DP[0, X] = 0,\; DP[i, X < 0] = -\infty$。共 $nS$ 个子问题，每步 $O(1)$，总时间 **$\Theta(nS)$**。

**2. 伪多项式时间与输入比特长度分析**（DP4 Slide 7）：
- 设每件物品尺寸满足 $s_i < A$（每项需 $a = \log_2 A$ 比特表示），非平凡容量满足 $S < \sum s_i \le nA$，故输入总比特长度 $N \approx 2na + \log_2 S = O(na)$。
- DP 最坏运行时间为 $\Theta(nS) = \Theta(n^2 A) = \Theta(n^2 \cdot 2^a)$。若将数字编码位数 $a$ 加倍（输入规模 $N$ 仅增至 2 倍），则 $A$ 变为 $A^2$，运行时间乘以因子 $A$，呈**输入比特长度的指数函数**。此类关于输入数值为多项式、关于输入比特长度为指数的复杂度称为**伪多项式时间（Pseudo-Polynomial Time）**，因此该 DP 并不说明 Knapsack $\in \mathbf{P}$。

**3. 两种标准变体**：
- **完全背包（Knapsack with Repetitions，DP4 Slides 13–14）**：同种物品可重复选取，状态降为一维：$DP[X] = \max_{i: s_i \le X}\big(DP[X - s_i] + v_i\big)$（等价于 $\max\{DP[X-1], \max_i(DP[X-s_i]+v_i)\}$），时间 $O(nS)$。
- **最小容量背包（Min-Size Knapsack，DP4 Slide 10，W13 FPTAS 基础）**：定义 $M(i, v)$ 为用前 $i$ 件物品达到**至少**总价值 $v$ 所需的最小容量，递推 $M(i, v) = \min\{M(i-1, v),\; M(i-1, v - v_i) + s_i\}$，时间 **$O(nV)$**（$V = \sum v_i$）；原背包最优值为 $\max\{v : M(n, v) \le S\}$。

**4. 0/1 背包 $O(n\log n)$ 的 1/2-近似算法**（DP4 Slides 8–9）：
- **构造**：按性价比 $v_i / s_i$ 降序贪心装入得总价值 $G$；另取满足 $s_i \le S$ 的单件最大价值 $B = \max_{s_i \le S} v_i$；输出 $ALG = \max\{G, B\}$。
- **反例（纯贪心 $G$ 无常数保证）**：取 $S = 1$，物品 1 为 $(0.1, 0.2)$（比值 2），物品 2 为 $(1, 1)$（比值 1），纯贪心仅选物品 1 得 $0.2$，而最优解为 $1$（推广至 $(\varepsilon, 2\varepsilon)$ 与 $(1, 1)$ 可使比值任意小）。
- **证明 $ALG \ge \frac{1}{2} OPT$**：设 $L$ 为贪心选入的前缀物品集，$k$ 为首个因容量不足被跳过的物品。因为 $L \cup \{k\}$ 总重超出 $S$，即便扩充容量以恰好装入 $L\cup\{k\}$，按降序性价比性质必有 $OPT \le v(L) + v_k \le G + B \le 2\max\{G, B\} = 2\cdot ALG$。`,
            refs: [
              { label: "knapsack.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/knapsack.py" },
              { label: "Knapsack Pre-lecture", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/csc4120-knapsack-portable.md" }
            ]
          },
          {
            id: "4120-dp4-subset-partition",
            title: "子集和 (Subset Sum) 与均衡划分 (Balanced Partition)",
            enTerm: "Subset Sum & Balanced Partition DP",
            importance: "high",
            explanation: String.raw`**1. 子集和问题（Subset Sum, SP）**：
- **定义**：给定 $n$ 个非负整数 $k_1, \dots, k_n$ 与目标整数 $D$，判定是否存在子集使其和恰好等于 $D$。
- **递推与边界**：$SP[j, X] = SP[j-1, X] \lor SP[j-1, X - k_j]$（布尔值以 $0/1$ 表示即 $\max$）；边界 $SP[j, 0] = 1$（$0 \le j \le n$，空集和为 0），$SP[0, X] = 0$（$X > 0$），$SP[j, X < 0] = 0$。
- **复杂度**：**$O(nD)$**（伪多项式时间）。

**2. 均衡划分（Balanced Partition, BP）**：
- **定义**：将 $\{k_1, \dots, k_n\}$（总和 $M = \sum k_i$）划分为两不相交子集 $S_1, S_2$，最小化差值 $|\sum_{S_1} k_i - \sum_{S_2} k_j|$。
- **归约至单次 SP 填表**：仅需计算一次 $SP[1..n,\; 0..\lfloor M/2 \rfloor]$ 表格（无需针对不同目标和重复建表），随后从 $X = \lfloor M/2 \rfloor$ 递减扫描，找到最大的 $X^*$ 使 $SP[n, X^*] = 1$，最小差值即为 $M - 2X^*$。总时间复杂度 **$O(nM)$**。`,
            workedExample: {
              title: "例题（DP4 Slides 24–25）：集合 {1, 2, 3, 4} 的 Balanced Partition",
              problem: String.raw`对整数集 $\{1, 2, 3, 4\}$ 构造 Subset Sum 表并求最优均衡划分。`,
              steps: [
                String.raw`总和 $M = 1+2+3+4 = 10$，故目标上界为 $\lfloor M/2 \rfloor = 5$。`,
                String.raw`逐行填写 $SP[j, X]$（$X = 0,1,2,3,4,5$）：
- $j=0$: ` + "`[1, 0, 0, 0, 0, 0]`" + String.raw`（空集仅可凑出和 0）
- $j=1$ ($k_1=1$): ` + "`[1, 1, 0, 0, 0, 0]`" + String.raw`
- $j=2$ ($k_2=2$): ` + "`[1, 1, 1, 1, 0, 0]`" + String.raw`
- $j=3$ ($k_3=3$): ` + "`[1, 1, 1, 1, 1, 1]`" + String.raw`（子集 $\{2, 3\}$ 和为 $5$）
- $j=4$ ($k_4=4$): ` + "`[1, 1, 1, 1, 1, 1]`" + String.raw`。`,
                String.raw`最大可达值为 $X^* = 5$，最小差值 $d = 10 - 2\times 5 = 0$，例如划分 $\{2, 3\}$ 与 $\{1, 4\}$。`
              ],
              answer: String.raw`最小差值 $d = 0$，单次填表总复杂度 $O(nM)$。`
            },
            refs: [
              { label: "subsetsum.py", path: "../data/CSC4120/bb/FinalScope/Week 10 DP1-DP3/subsetsum.py" }
            ]
          },
          {
            id: "4120-maxflow-ff",
            title: "最大流、残量网络与 Ford-Fulkerson 算法",
            enTerm: "Max-Flow, Residual Graph & Ford-Fulkerson",
            importance: "core",
            explanation: String.raw`**1. 流网络与可行流定义**：给定有向图 $G = (V, E)$、源点 $s$、汇点 $t$ 及非负边容量 $c_e \ge 0$。可行 **$s$-$t$ 流（Flow）** $f: E \to \mathbb{R}_{\ge 0}$ 满足：
- **容量约束（Capacity）**：$\forall e \in E,\; 0 \le f(e) \le c_e$；
- **流量守恒（Flow Conservation）**：$\forall v \in V \setminus \{s, t\},\; f^{\text{in}}(v) = f^{\text{out}}(v)$。
流量值定义为 $v(f) = f^{\text{out}}(s) - f^{\text{in}}(s)$。

**2. 残量网络 $G_f$ 的必要性与构造**：仅在原图剩余容量边上做贪心推流会因早期路径占满关键中间边而无法继续增广，即使当前流尚未达到最大。为此引入**残量网络 $G_f$** 以支持撤销并重路由已推流量：顶点集同 $G$，对原图每条边 $e = (u, v)$：
- **正向边（Forward Edge）**：若 $f(e) < c_e$，加入 $(u, v)$，残量容量 $c_f(u, v) = c_e - f(e)$；
- **反向边（Backward Edge）**：若 $f(e) > 0$，加入 $(v, u)$，残量容量 $c_f(v, u) = f(e)$。

**3. Ford-Fulkerson 算法**：从零流 $f \equiv 0$ 开始，只要 $G_f$ 中存在 $s\leadsto t$ 简单路径 $P$（**增广路径 Augmenting Path**），取其瓶颈残量 $b = \text{bottleneck}(P, f) > 0$，沿 $P$ 的正向边令 $f(e) \leftarrow f(e) + b$、沿反向边对应的原边令 $f(e) \leftarrow f(e) - b$，并更新 $G_f$；直至 $G_f$ 中不再存在 $s\leadsto t$ 路径为止。每次增广均保持容量约束与所有中间节点的流量守恒。`,
            formulas: [
              {
                label: "整数性定理与 Ford-Fulkerson 时间复杂度",
                latex: String.raw`\text{整数容量 } c_e \in \mathbb{Z}_{\ge 0} \implies \text{每轮 } \Delta v(f) \ge 1,\;\; T_{\text{FF}} = O(|E|\cdot |f^*|) = O(m C)`,
                note: String.raw`其中 $C = \sum_{e \text{ out of } s} c_e \ge |f^*|$。**整数性定理（Integrality Theorem）**：若所有边容量为整数，算法每步加减整数，必返回整数最大流。但 $O(mC)$ 关于容量比特长度呈指数级，属于**伪多项式时间**。`
              }
            ],
            pitfalls: [
              String.raw`**坏增广路径反例（Tutorial Slide 6）**：菱形网络 $s\to u(10^6), s\to v(10^6), u\to t(10^6), v\to t(10^6)$ 加中间边 $u\to v(1)$。若交替选取经过中间边正反向的路径 $s\to u\to v\to t$ 与 $s\to v\to u\to t$，每轮仅增流 $1$，需 $2\times 10^6$ 轮（而选择两条直路仅需 2 轮）。`,
              String.raw`**无理数容量不终止反例**：当边容量允许为无理实数（如含 $\frac{\sqrt{5}-1}{2}$ 的构造）时，朴素 Ford-Fulkerson 可能永不终止，且流量序列的极限严格小于真正最大流。相反，采用 BFS 最短增广路的 Edmonds-Karp 算法对任意实数容量均在 $O(nm^2)$ 步内终止。`
            ],
            refs: [
              { label: "Flows Pre-lecture", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/csc4120-flows-portable.md" },
              { label: "Flows Interactive Stepper", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/csc4120-flows-stepper.html" }
            ]
          },
          {
            id: "4120-maxflow-mincut",
            title: "最大流最小割定理、构造性证明与 HW10 瓶颈边分析",
            enTerm: "Max-Flow Min-Cut Theorem & Bottleneck Edges (HW10 P1)",
            importance: "core",
            explanation: String.raw`**1. $s$-$t$ 割与弱对偶**：
- **$s$-$t$ 割（Cut）**：将顶点集划分为 $(A, B)$ 使 $s \in A,\; t \in B = V \setminus A$。
- **割容量**：$\text{cap}(A, B) = \sum_{u\in A, v\in B} c(u, v)$，**仅累加由 $A$ 指向 $B$ 的边容量，由 $B$ 指向 $A$ 的边不计入**。
- **割流量引理与弱对偶**：对任意可行流 $f$ 与任意割 $(A, B)$，有 $v(f) = f^{\text{out}}(A) - f^{\text{in}}(A)$。因 $f^{\text{in}}(A) \ge 0$ 且 $f(e) \le c_e$，得弱对偶不等式 **$v(f) \le f^{\text{out}}(A) \le \text{cap}(A, B)$**，即任意可行流值不超过任意割容量。

**2. Max-Flow Min-Cut 定理（三条件等价与构造性证明）**：
对任意可行流 $f^*$，以下三条等价：(1) $f^*$ 是最大流；(2) 残量网络 $G_{f^*}$ 中不存在 $s\leadsto t$ 路径；(3) 存在 $s$-$t$ 割 $(A^*, B^*)$ 满足 $v(f^*) = \text{cap}(A^*, B^*)$。
- **构造性证明（(2) $\implies$ (3)）**：令 $A^* = \{v \in V : G_{f^*} \text{ 中存在 } s \leadsto v \text{ 路径}\}$，$B^* = V \setminus A^*$。由 (2) 知 $t \in B^*$，故 $(A^*, B^*)$ 是合法 $s$-$t$ 割。
  - 对任意原图正向跨割边 $(u, v)$（$u\in A^*, v\in B^*$）：必满载 $f^*(u, v) = c(u, v)$（否则 $G_{f^*}$ 含正向边 $(u, v)$，导致 $v \in A^*$，矛盾）。
  - 对任意原图反向跨割边 $(v, u)$（$v\in B^*, u\in A^*$）：必为零流 $f^*(v, u) = 0$（否则 $G_{f^*}$ 含反向边 $(u, v)$，导致 $v \in A^*$，矛盾）。
  - 代入割流量引理得 $v(f^*) = f^{*\text{out}}(A^*) - f^{*\text{in}}(A^*) = \text{cap}(A^*, B^*) - 0 = \text{cap}(A^*, B^*)$。结合弱对偶，立得 $f^*$ 必为最大流且 $(A^*, B^*)$ 必为最小割。`,
            formulas: [
              {
                label: "弱对偶与强对偶（Max-Flow = Min-Cut）",
                latex: String.raw`\forall f,\; \forall (A,B):\quad v(f) = f^{\text{out}}(A) - f^{\text{in}}(A) \le \text{cap}(A, B), \qquad \max_f v(f) = \min_{(A,B)} \text{cap}(A, B)`
              },
              {
                label: "瓶颈边充要判据（HW10 Problem 1）",
                latex: String.raw`e = (u, v) \text{ 是 Bottleneck Edge} \iff u \in R_S \;\land\; v \in R_T`,
                note: String.raw`其中 $R_S = \{x : G_{f^*}\text{ 中 } s \leadsto x\}$，$R_T = \{y : G_{f^*}\text{ 中 } y \leadsto t\}$。等价表述：$e$ 属于该网络的**每一个**最小 $s$-$t$ 割。`
              }
            ],
            workedExample: {
              title: "HW10 Problem 1（50pt · 逐问推导）：6 节点网络最大流、残量图与瓶颈边",
              problem: String.raw`有向网络顶点 $\{S, A, B, C, D, T\}$，边容量：$S\to A(7),\; S\to B(6),\; A\to C(4),\; A\to D(2),\; B\to C(2),\; B\to D(3),\; C\to T(9),\; D\to T(5)$。
(a) 求最大流 $f^*$ 与一个最小割；(b) 画出残量图 $G_{f^*}$ 并标出 $R_S$（$S$ 可达）与 $R_T$（可达 $T$）；(c) 列出所有 bottleneck edges（扩容可严格增大最大流的边）；(d) 构造一个 $\le 4$ 节点且不含 bottleneck edge 的网络；(e) 设计高效算法找出任意网络的所有 bottleneck edges。`,
              steps: [
                String.raw`**(a) 最大流与最小割**：依次增广 $S\to A\to C\to T$ (+4)、$S\to A\to D\to T$ (+2)、$S\to B\to C\to T$ (+2)、$S\to B\to D\to T$ (+3)，得可行流：$f(S,A)=6/7,\; f(S,B)=5/6,\; f(A,C)=4/4,\; f(A,D)=2/2,\; f(B,C)=2/2,\; f(B,D)=3/3,\; f(C,T)=6/9,\; f(D,T)=5/5$，总流量 **$v(f^*) = 11$**。
考察割 $(\{S, A, B\},\; \{C, D, T\})$，跨割边容量和 $= 4+2+2+3 = 11 = v(f^*)$，故最大流为 **11**，该割为最小割。（注：$(\{S, A, B, D\}, \{C, T\})$ 容量同样为 $4+2+5 = 11$，也是最小割。）`,
                String.raw`**(b) 残量网络 $G_{f^*}$ 与可达点集**：
- 正向边：$S\to A(1),\; S\to B(1),\; C\to T(3)$（其余 5 条边已满载，无正向边）。
- 反向边：$A\to S(6),\; B\to S(5),\; C\to A(4),\; D\to A(2),\; C\to B(2),\; D\to B(3),\; T\to C(6),\; T\to D(5)$。
- $G_{f^*}$ 中从 $S$ 出发可达 **$R_S = \{S, A, B\}$**；能够沿残量边到达 $T$ 的点集为 **$R_T = \{C, T\}$**（仅边 $C\to T$ 指向 $T$，且除 $T$ 外无边指向 $C$）。节点 $D$ 既不属于 $R_S$ 也不属于 $R_T$。`,
                String.raw`**(c) 全部 Bottleneck Edges**：增加单边 $e=(u,v)$ 容量等价于在 $G_{f^*}$ 中恢复正向边 $(u, v)$，能形成新 $S\leadsto T$ 增广路当且仅当 $u\in R_S$ 且 $v\in R_T$。检查跨 $R_S=\{S,A,B\}$ 到 $R_T=\{C,T\}$ 的原边，仅有 **$(A, C)$ 与 $(B, C)$**。
*边界辨析*：$(A, D), (B, D), (D, T)$ 虽已满载并属于某一最小割，但均非瓶颈边——扩容 $(A,D)$ 或 $(B,D)$ 仍受满载边 $(D,T)$ 限制；扩容 $(D,T)$ 仍受满载入边 $(A,D)+(B,D)=5$ 限制。`,
                String.raw`**(d) 无瓶颈边的最简网络（3 节点）**：串联路径 $S \xrightarrow{1} A \xrightarrow{1} T$。最大流为 $1$，单独增大任一边容量均无法提高最大流（$R_S=\{S\},\; R_T=\{T\}$，二者间无直接边）。`,
                String.raw`**(e) 瓶颈边识别算法**：
1. 运行最大流算法得 $f^*$ 并构造残量图 $G_{f^*}$；
2. 在 $G_{f^*}$ 中自 $S$ 运行 BFS/DFS 求得 $R_S$，耗时 $O(|V|+|E|)$；
3. 在反向残量图 $G_{f^*}^R$ 中自 $T$ 运行 BFS/DFS 求得 $R_T$，耗时 $O(|V|+|E|)$；
4. 遍历每条原边 $(u, v)\in E$，输出所有满足 $u\in R_S$ 且 $v\in R_T$ 的边，耗时 $O(|E|)$。
在求出最大流之后，额外时间复杂度为 **$O(|V|+|E|)$**。`
              ],
              answer: String.raw`最大流为 $11$；$R_S=\{S,A,B\},\; R_T=\{C,T\}$；瓶颈边仅为 **$(A, C)$ 与 $(B, C)$**；反例为 $S\xrightarrow{1} A \xrightarrow{1} T$；识别算法额外耗时 $O(|V|+|E|)$。`
            }
          },
          {
            id: "4120-flow-modeling",
            title: "网络流建模归约：二分图匹配、边不相交路径与点容量拆点",
            enTerm: "Bipartite Matching, Disjoint Paths & Vertex-Capacity Splitting (HW10 P2)",
            importance: "core",
            explanation: String.raw`借助**整数性定理**，可将四类经典离散组合问题归约至最大流：
1. **二分图最大匹配（Maximum Bipartite Matching，Tutorial Slide 7）**：对二分图 $G=(L \cup R, E)$，增设超源 $s$ 连向所有 $u \in L$（容量 $1$），所有 $v \in R$ 连向超汇 $t$（容量 $1$），原边定向为 $L \to R$（容量 $1$ 或 $\infty$）。最大匹配基数等于最大流值；因 $|f^*| \le |L| \le |V|$，Ford-Fulkerson 在 **$O(|V|\cdot|E|)$** 时间内终止。
2. **多源多汇网络**：增设超源 $S^*$ 连向全部源点、全部汇点连向超汇 $T^*$，归约为标准单源单汇网络。
3. **边不相交路径（Edge-Disjoint Paths）**：令每条边容量为 $1$，最大边不相交 $s$-$t$ 路径数等于最大流值。
4. **点容量限制（Vertex Capacities，HW10 P2 核心构造方法）**：若顶点 $v$ 最多允许通过 $c_v$ 单位流量，则将每个顶点 $v$ 拆分为入点 $v_{\text{in}}$ 与出点 $v_{\text{out}}$，连内部边 $(v_{\text{in}}, v_{\text{out}})$ 容量 $c_v$；每条原边 $(u, v)$ 改连为 $(u_{\text{out}}, v_{\text{in}})$。`,
            workedExample: {
              title: "HW10 Problem 2（50pt · 建模与正确性证明）：k 名间谍逃生路径（点容量 c 限制）",
              problem: String.raw`有向铁路图 $G=(V, E)$ 中，$k$ 名间谍位于互异起点城市 $s_1, \dots, s_k \in V$，友好国领事馆位于已知子集 $T \subseteq V$。要求每名间谍抵达某个领事馆，且**任意城市最多允许 $c$ 名间谍经过**（含起终点）。建模为流网络并证明最大流可转化为原问题解。`,
              steps: [
                String.raw`**1. 流网络构造 $G' = (V', E')$**：
- **顶点集 $V'$**：对每个城市 $v \in V$ 拆为入点 $v_{\text{in}}$ 与出点 $v_{\text{out}}$，另增超源 $S^*$ 与超汇 $T^*$，共 $2|V| + 2$ 个顶点。
- **边集与容量**：
  - 点容量边：对每个 $v \in V$，加入 $(v_{\text{in}}, v_{\text{out}})$，容量为 $c$；
  - 铁路边：对每条原边 $(u, v) \in E$，加入 $(u_{\text{out}}, v_{\text{in}})$，容量为 $\infty$（或 $k$）；
  - 起点边：对每位间谍 $i \in \{1, \dots, k\}$，加入 $(S^*, s_{i,\text{in}})$，容量为 $1$（接入入点 $s_{i,\text{in}}$ 以确保起点城市自身计入容量 $c$）；
  - 终点边：对每个领事馆城市 $t \in T$，加入 $(t_{\text{out}}, T^*)$，容量为 $\infty$（或 $c$；由出点 $t_{\text{out}}$ 引出以确保领事馆城市同样遵守容量 $c$）。`,
                String.raw`**2. 双向正确性证明（存在 $k$ 条合法逃生路径 $\iff$ 最大流 $|f^*| = k$）**：
- **($\Rightarrow$)** 若存在满足约束的 $k$ 条逃生路径 $P_1, \dots, P_k$，沿每条路径 $S^* \to s_{i,\text{in}} \to s_{i,\text{out}} \to \dots \to t_{\text{out}} \to T^*$ 推送 $1$ 单位流并叠加。起点边容 $1$ 且 $s_i$ 互异满足容量约束，每城市至多经过 $c$ 人故 $f(v_{\text{in}}, v_{\text{out}}) \le c$，流量守恒成立；又因 $S^*$ 总出度容量为 $k$，故 $|f^*| = k$。
- **($\Leftarrow$)** 因所有容量均为整数，由**整数性定理**，Ford-Fulkerson 返回处处非负整数的最大流 $f^*$。若 $|f^*| < k$，则不存在合法方案；若 $|f^*| = k$，每条 $(S^*, s_{i,\text{in}})$ 流量必恰为 $1$。通过流分解，依次从每个 $s_{i,\text{in}}$ 沿 $f^*(e) \ge 1$ 的边追踪至 $T^*$（若遇正流有向环则沿环减 $1$ 消除），每提取一条路径即将路径上各边流量减 $1$，共提取 $k$ 条完整路径。由于每城市唯一内部边 $(v_{\text{in}}, v_{\text{out}})$ 原始流量 $\le c$，每座城市至多被 $c$ 条路径经过。`
              ],
              answer: String.raw`拆点 $v_{\text{in}} \xrightarrow{c} v_{\text{out}}$、超源连 $s_{i,\text{in}}$（容 1）、$t_{\text{out}}$ 连超汇（容 $\infty$）；原问题可行当且仅当整数最大流 $|f^*| = k$。`
            }
          },
          {
            id: "4120-ek-dinic-optional",
            title: "[选学 Optional] Edmonds-Karp、Dinic 与 Karger 随机最小割",
            enTerm: "Edmonds-Karp, Dinic & Karger's Min-Cut (Optional)",
            importance: "optional",
            explanation: String.raw`**考核定位：选学（Optional）** — 以下内容来自 ` + "`CSC4120_Flows.pdf`" + String.raw` Slide 18、` + "`edmondskarp.pdf`" + String.raw`、` + "`lecture13-flow-ii.pdf`" + String.raw` 与 ` + "`Rand min-cut.pdf`" + String.raw`，建议掌握核心思想与复杂度对比：
- **Edmonds-Karp（$O(|V||E|^2) = O(nm^2)$）**：每轮用 BFS 选取边数最少的增广路。核心引理：(1) 残量图上 $s$ 到任意点 $v$ 的最短距离 $d_f(s, v)$ 单调不减；(2) 每条边成为瓶颈边被删除后，需其反向边出现在最短路上才会重现，此时 $d(s, u)$ 至少增加 $2$，故每条边至多成为瓶颈边 $|V|/2$ 次，总增广轮数至多 $O(nm)$，每轮 BFS 耗时 $O(m)$，总计 **$O(nm^2)$**（强多项式，对任意实数容量亦成立）。
- **Dinic（$O(|V|^2|E|) = O(n^2 m)$）**：每阶段用 BFS 构建分层图（Level Graph）并寻找阻塞流（Blocking Flow），使 $d(s, t)$ 严格递增至少 $1$；至多 $n$ 个阶段，每阶段 $O(nm)$，总计 **$O(n^2 m)$**。
- **其他算法**：Capacity Scaling 为 $O(m^2 \log C)$；Preflow-Push（FIFO）为 $O(n^3)$；Orlin (2013) 为 $O(nm)$。
- **Karger 随机最小割（无向图全局最小割）**：反复均匀随机收缩一条边（合并两端点、删自环、保留平行边）直至仅剩 2 个超点，输出两超点间的边集。设全局最小割大小为 $k$，则每个顶点度数 $\ge k$、总边数 $\ge nk/2$；第 $i$ 步不误缩该最小割边的概率 $\ge 1 - \frac{2}{n-i+1}$，连乘消项得单次成功概率 **$\ge \frac{2}{n(n-1)}$**。独立重复 $n(n-1)\ln n$ 次取最小结果，失败概率 $\le e^{-2\ln n} = 1/n^2$。`,
            refs: [
              { label: "Edmonds-Karp Notes (Optional)", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/edmondskarp.pdf" },
              { label: "Dinic & EK Lecture (Optional)", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/lecture13-flow-ii.pdf" },
              { label: "Karger Randomized Min-Cut (Optional)", path: "../data/CSC4120/bb/FinalScope/Week 11 DP4, Flows/Rand min-cut.pdf" }
            ]
          }
        ]
      },

      /* ==================== WEEK 12: COMPLEXITY & REDUCTIONS ==================== */
      {
        id: "4120-w12-complexity",
        title: "Week 12 · 计算复杂性：P、NP、NP-Complete 与多项式归约",
        subtitle: "P / NP / co-NP / EXP / HALTING · 归约方向规则 · Cook-Levin · 完整 NP-完全归约链 · HW11 P1–P3 与 Recitation 全解",
        priority: "must",
        tags: ["必考", "高频", "T/F 辨析", "作业精讲", "计算复杂性"],
        weightHint: "极高 · 归约方向与 NP-Complete 两步证明为核心考核重点",
        summary: String.raw`本周建立计算难度的严格形式框架：区分可解复杂度类（$\mathbf{P}, \mathbf{NP}, \mathbf{co\text{-}NP}, \mathbf{EXP}$）与不可判定问题（HALTING），明确**多项式时间归约 $P \le_p Q$ 的方向规则**，系统掌握 Costas 讲义、DPV Chapter 8、Recitation 与 **HW11 P1–P3** 的全部核心归约链与 Gadget 构造。`,
        refs: [
          { label: "Complexity P & NP 2026 Slides", path: "../data/CSC4120/bb/FinalScope/Week 12 Complexity/Complexity P NP 2026(2).pdf" },
          { label: "Polynomial Reductions 2026 Slides", path: "../data/CSC4120/bb/FinalScope/Week 12 Complexity/P_reductions 2026.pdf" },
          { label: "Recitation: P/NP & Generalizations", path: "../data/CSC4120/bb/FinalScope/Week 12 Complexity/Recitation P NP 2025b.pdf" },
          { label: "DPV Chapter 8", path: "../data/CSC4120/bb/FinalScope/Week 12 Complexity/chap8.pdf" },
          { label: "HW11 题目", path: "../data/CSC4120/bb/FinalScope/Homework_9_to_11/CSC4120_hw11.pdf" }
        ],
        concepts: [
          {
            id: "4120-p-np-conp",
            title: "判定、搜索与优化问题，P、NP、co-NP 与停机问题",
            enTerm: "Decision vs Search vs Optimization, P, NP, co-NP & Halting Problem",
            importance: "core",
            explanation: String.raw`**1. 复杂度类形式定义（统一以输入比特长度 $|I|$ 度量）**：
- **$\mathbf{P}$（Polynomial Time）**：存在确定性多项式时间算法求解的判定/搜索问题类（如排序、最短路、MST、最大流、2-SAT、Euler Path、线性规划）。
- **$\mathbf{NP}$（Nondeterministic Polynomial / Search Problems）**：所有「对 YES 实例存在多项式长度证书（Certificate），且验证器可在多项式时间内核验证书」的判定问题类。注：$\mathbf{NP}$ 不代表「非多项式」，恒有 $\mathbf{P} \subseteq \mathbf{NP}$。
- **$\mathbf{co\text{-}NP}$**：所有「对 NO 实例存在多项式可验证证书」的问题类（等价于补问题 $\bar{L} \in \mathbf{NP}$，例如 UNSAT、TAUTOLOGY、No-Hamiltonian-Cycle）。注意 $\mathbf{co\text{-}NP}$ **不是** $\mathbf{NP}$ 的补集，恒有 $\mathbf{P} \subseteq \mathbf{NP} \cap \mathbf{co\text{-}NP}$；目前未知 $\mathbf{NP} \stackrel{?}{=} \mathbf{co\text{-}NP}$，但若 $\mathbf{P} = \mathbf{NP}$ 则必有 $\mathbf{NP} = \mathbf{co\text{-}NP}$。
- **$\mathbf{EXP}$**：确定性指数时间 $O(2^{p(|I|)})$ 可解的问题类，满足 $\mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{EXP}$。例：给定 $n$ 比特整数 $m$，要求从 $1$ 依次输出到 $m$，因输出本身长度达 $\Theta(2^n)$，是已证不在 $\mathbf{P}$ 中的问题。
- **不可判定问题（Undecidable · HALTING）**：给定程序 $P$ 与输入 $X$，判定 $P(X)$ 是否在有限步内停机。**对角线反证法**：假设停机判定算法 $H(P, X)$ 存在，构造程序 $A(P)$：「若 $H(P, P)=1$ 则永不停机，否则立即停机」。考察 $A(A)$：若停机则 $H(A, A)=1$，依定义永不停机；若不停机则 $H(A, A)=0$，依定义停机，矛盾。

**2. 停机问题的复杂性归属（P_reductions Slides 28–29）**：
- **属于 NP-hard（证明 ` + "`3-SAT`" + String.raw` $\le_p$ ` + "`HALTING`" + String.raw`）**：给定任意 3-SAT 公式 $\phi(x_1,\dots,x_n)$，构造常数描述长度的程序 $P$，它读入 $(\phi, n)$ 后穷举全部 $2^n$ 组布尔赋值，若找到满足赋值则停机，若全部不满足则进入无限循环。生成 $(P, \phi)$ 仅耗多项式时间，且 $\phi$ 可满足当且仅当 $H(P, \phi) = \text{YES}$。
- **不属于 $\mathbf{NP}$（因此不是 NP-complete）**：一切 $\mathbf{NP}$ 问题皆可判定（$\mathbf{NP} \subseteq \mathbf{EXP}$），而 HALTING 已被证明不可判定，故 $\text{HALTING} \notin \mathbf{NP}$。`,
            workedExamples: [
              {
                title: "HW11 Problem 2（20pt · 优化归约至搜索）：TSP-OPT 归约至带预算 TSP",
                problem: String.raw`假设已有搜索版 **TSP**（输入距离矩阵 $D$ 与预算 $b$，若存在总长 $\le b$ 的回路则返回该回路，否则报 NO）的多项式时间算法。证明优化版 **TSP-OPT**（求最短回路）亦可在多项式时间内求解。`,
                steps: [
                  String.raw`**1. 确定最优值区间**：设 $D$ 为非负整数距离矩阵，最大边权为 $M = \max_{i,j} d_{ij}$，则最短回路长度 $L^*$ 必位于 $[0,\; nM]$。由于输入编码包含 $M$ 的二进制位，输入长度 $|I| \ge \log_2 M$ 且 $|I| \ge n$。`,
                  String.raw`**2. 在 $[0, nM]$ 上二分预算 $b$**：维护区间 $[\text{lo}, \text{hi}] = [0, nM]$，每轮取 $\text{mid} = \lfloor (\text{lo} + \text{hi})/2 \rfloor$ 并调用 ` + "`TSP(D, mid)`" + String.raw`：若返回合法回路则令 $\text{hi} = \text{mid}$，否则令 $\text{lo} = \text{mid} + 1$。`,
                  String.raw`**3. 复杂度与结果还原**：二分查找共调用 ` + "`TSP`" + String.raw` 至多 $\lceil \log_2(nM + 1) \rceil = O(\log n + \log M) = O(|I|)$ 次，每次调用为多项式时间，总时间仍为输入比特长度的多项式。最后以所得最小可行预算 $b^* = \text{lo}$ 调用一次 ` + "`TSP(D, b*)`" + String.raw` 输出最短回路。`
                ],
                answer: String.raw`在 $[0, nM]$ 上执行 $O(\log(nM))$ 次二分查询，总运行时间关于输入比特长度为多项式。`
              },
              {
                title: "HW11 Problem 3（20pt · 搜索归约至判定）：用 Rudrata Path 判定算法还原路径",
                problem: String.raw`假设仅有**判定算法** $\text{HasRudrataPath}(G)$（仅返回 YES/NO，不返回路径）在多项式时间内运行。设计多项式时间算法返回实际的 Rudrata（Hamiltonian）路径（若存在）。`,
                steps: [
                  String.raw`**1. 存在性判定**：调用 $\text{HasRudrataPath}(G)$；若返回 NO，直接报告不存在并结束。`,
                  String.raw`**2. 逐边试删自归约（Edge-Deletion Self-Reduction）**：初始化 $H \leftarrow G$。按任意顺序遍历原图每条边 $e \in E$：
  - 构造删边图 $H' = H \setminus \{e\}$，调用 $\text{HasRudrataPath}(H')$。
  - 若返回 **YES**，表明不含 $e$ 仍存在哈密顿路径，于是永久删除 $e$（令 $H \leftarrow H'$）。
  - 若返回 **NO**，表明 $e$ 为当前图中每条剩余哈密顿路径的必经边，保留 $e$。`,
                  String.raw`**3. 正确性与复杂度**：循环不变量确保每步结束后 $H$ 均存在至少一条哈密顿路径；扫描完所有 $|E|$ 条边后，$H$ 中不可能残留任何多余的非路径边（否则检查该边时删去它仍返回 YES，应已被删除）。因此最终 $H$ 恰好仅含 $n - 1$ 条边，构成一条完整哈密顿路径，线性遍历读出即可。总调用次数为 $|E| + 1$（多项式）。`
                ],
                answer: String.raw`逐边试删并在返回 YES 时永久删除该边，经 $|E|+1$ 次调用后剩余的 $n-1$ 条边恰好构成一条 Rudrata Path。`
              }
            ]
          },
          {
            id: "4120-poly-reductions",
            title: "多项式时间归约 (P ≤p Q)、方向规则与 NP-Complete 两步证明",
            enTerm: "Polynomial-Time Reduction, Direction Rule & Cook-Levin",
            importance: "core",
            explanation: String.raw`**1. 形式定义**：记 **$P \le_p Q$**（称「$P$ 多项式归约到 $Q$」），若存在多项式时间输入变换 $A$（将 $P$ 的任意实例 $X$ 映射为 $Q$ 的实例 $Y = A(X)$）及多项式时间输出还原 $A^{-1}$（对判定问题满足 $X \in P_{\text{YES}} \iff A(X) \in Q_{\text{YES}}$），使得借助多项式次对 $Q$ 的调用即可求解 $P$。

**2. 方向规则与传递性**：
- **$P \le_p Q$ 等价含义**：「$Q$ 至少与 $P$ 一样难」，或「$P$ 可视为 $Q$ 的特例」。
- **算法传递方向（逆向 $\leftarrow$）**：若 $P \le_p Q$ 且 $Q \in \mathbf{P}$，则 $P \in \mathbf{P}$。
- **难度传递方向（正向 $\rightarrow$）**：若 $P \le_p Q$ 且 $P \in \mathbf{NP\text{-}Hard}$，则 $Q \in \mathbf{NP\text{-}Hard}$。
- **证明 $Q$ 为 NP-Complete 的完整两步**：
  1. **证明 $Q \in \mathbf{NP}$**：明确定义 YES 证书并证明验证算法耗时为输入长度的多项式；
  2. **证明 $Q \in \mathbf{NP\text{-}Hard}$**：选取已知 NP-complete 问题 $P$，构造归约 **$P \le_p Q$**（**已知难在左，待证难在右**），证明变换耗时多项式并证明双向等价（$X$ 为 YES $\iff A(X)$ 为 YES）。

**3. Cook-Levin 定理与示例归约**：
- **Cook-Levin 定理**：**SAT / Circuit-SAT / 3-SAT 是首个 NP-complete 问题**（任一 $\mathbf{NP}$ 问题的多项式验证器均可展开为多项式规模布尔电路并等价编码为 CNF 公式）。由归约传递性，后续证明只需从任意已知 NPC 问题单步归约。
- **示范归约 ` + "`Partition`" + String.raw` $\le_p$ ` + "`Knapsack`" + String.raw`（Complexity Slides 34–35）**：给定 Partition 实例 $\{s_1, \dots, s_n\}$（和为 $S$），构造 Knapsack 实例：物品重量与价值均取 $b_i = v_i = s_i$，容量与目标价值均取 $B = V = S/2$。则存在子集满足 $\sum b_i \le S/2$ 且 $\sum v_i \ge S/2$ 当且仅当 $\sum s_i = S/2$。`,
            formulas: [
              {
                label: "NP-Hard 与 NP-Complete 形式定义",
                latex: String.raw`Q \in \mathbf{NP\text{-}Hard} \iff \forall P \in \mathbf{NP},\; P \le_p Q; \qquad Q \in \mathbf{NPC} \iff (Q \in \mathbf{NP}) \;\land\; (Q \in \mathbf{NP\text{-}Hard})`
              }
            ],
            pitfalls: [
              String.raw`**归约方向写反**：若欲证 $Q$ 难而构造 $Q \le_p \text{3-SAT}$，仅表明 3-SAT 至少与 $Q$ 一样难，对任何 $Q \in \mathbf{NP}$（包含 $\mathbf{P}$ 中平凡问题）皆成立，无法证明 $Q$ 的难度。`,
              String.raw`**遗漏 $Q \in \mathbf{NP}$ 证明**：仅由 $P \le_p Q$（$P \in \mathbf{NPC}$）只能推出 $Q$ 是 **NP-hard**，不能推出 $Q$ 是 **NP-complete**（反例：HALTING、优化版 TSP-OPT 等均为 NP-hard 但不在 $\mathbf{NP}$ 中）。`,
              String.raw`**DPV Ex. 8.4 反例（CLIQUE-3）**：限制图的最大度 $\le 3$ 时，` + "`CLIQUE-3`" + String.raw` 实际属于 **$\mathbf{P}$**（任何团的顶点数至多为 $4$，枚举所有规模 $\le 4$ 的顶点子集仅需 $O(|V|^4)$）。之所以不能借补图将 NP-complete 的 ` + "`VC-3`" + String.raw` 归约到 ` + "`CLIQUE-3`" + String.raw`，是因为原图顶点度 $\le 3$ 时，补图 $\bar{G}$ 的顶点度约为 $|V|-4$，不再满足 ` + "`CLIQUE-3`" + String.raw` 的输入度约束。`
            ]
          },
          {
            id: "4120-npc-sat-graph",
            title: "核心归约链 I：SAT → 3-SAT → IS / VC / Clique 与图着色归约",
            enTerm: "SAT, 3-SAT, IS, Vertex Cover, Clique & Graph Coloring Reductions",
            importance: "core",
            explanation: String.raw`以下五条归约构成本课程逻辑与图论 NP-完全证明链的主干：
1. **` + "`SAT`" + String.raw` $\le_p$ ` + "`3-SAT`" + String.raw`（DPV p.265）**：对含 $k > 3$ 个文字的长子句 $(a_1 \lor a_2 \lor \dots \lor a_k)$，引入 $k-3$ 个辅助变量 $y_1, \dots, y_{k-3}$，替换为：
   $$(a_1 \lor a_2 \lor y_1) \land (\bar{y}_1 \lor a_3 \lor y_2) \land \cdots \land (\bar{y}_{k-3} \lor a_{k-1} \lor a_k)$$
   若某 $a_i = \text{True}$，令 $y_1=\dots=y_{i-2}=\text{True}$、其余为 False 可满足全部新子句；若全部 $a_j = \text{False}$，则逐步强制 $y_1=\dots=y_{k-3}=\text{True}$，导致末子句为假。
2. **` + "`3-SAT`" + String.raw` $\le_p$ ` + "`K-GIS`" + String.raw`（Independent Set，Complexity Slides 42–46）**：给定含 $m$ 个子句的 3-SAT 公式：
   - 对每个子句构造一个三角形（3 个文字节点两两连边，强制每个子句至多选 1 个节点进入独立集）；
   - 在不同子句间，对所有互反文字对（$x_i$ 与 $\bar{x}_i$）连边（防止同一变量同时取真与假）；
   - 令目标大小 $K = m$。则存在大小 $m$ 的独立集（恰好每子句选 1 个无冲突文字赋真）当且仅当原公式可满足。
3. **` + "`IS`" + String.raw` $\leftrightarrow_p$ ` + "`Vertex Cover`" + String.raw`（DPV p.266）**：对同一无向图 $G=(V, E)$，$S \subseteq V$ 是独立集当且仅当 $V \setminus S$ 是点覆盖；故 $(G, k) \in \text{IS} \iff (G, |V|-k) \in \text{VC}$。
4. **` + "`IS`" + String.raw` $\leftrightarrow_p$ ` + "`Clique`" + String.raw`（P_reductions Slide 27）**：构造补图 $\bar{G} = (V, \bar{E})$，则 $S$ 是 $G$ 的独立集当且仅当 $S$ 是 $\bar{G}$ 的团；故 $(G, k) \in \text{IS} \iff (\bar{G}, k) \in \text{Clique}$。
5. **` + "`3-SAT`" + String.raw` $\le_p$ ` + "`3-Coloring`" + String.raw`（P_reductions Slides 19–23）**：
   - 构造三色基准三角形 $\{T, F, N\}$（分别对应真、假、中性三种互异颜色）；
   - 对每个变量 $x_i$ 建节点 $x_i, \bar{x}_i$，连边 $(x_i, \bar{x}_i)$ 并均连向 $N$（强制二者一染 $T$、一染 $F$）；
   - 对每个子句 $(x \lor y \lor z)$ 连接一个 OR-Gadget，将其输出端连向 $F$ 与 $N$（强制输出必染 $T$）：该 Gadget 存在合法 3-染色当且仅当 $x, y, z$ 不全染 $F$。`,
            workedExample: {
              title: "HW11 Problem 1（20pt · 完整证明）：3-Coloring ≤p k-Coloring（任意 k > 3，如 k = 8）",
              problem: String.raw`证明对任意整数 $k > 3$（以 $k = 8$ 为例），可将 3-Coloring 多项式归约到 $k$-Coloring，从而证明 $k$-Coloring 是 NP-complete。`,
              steps: [
                String.raw`**1. 证明 $k$-Coloring $\in \mathbf{NP}$**：证书为顶点染色函数 $c: V \to \{1, \dots, k\}$；验证只需检查每条边 $(u, v) \in E$ 是否满足 $c(u) \neq c(v)$，耗时 $O(|V| + |E|)$，属多项式时间。`,
                String.raw`**2. 构造多项式归约 $G \mapsto G'$（$k=8$ 时附加 $K_5$）**：给定 3-Coloring 实例 $G = (V, E)$，构造新图 $G' = (V', E')$：
  - 新增一个 $k - 3$ 顶点的完全图 $K_{k-3} = \{u_1, \dots, u_{k-3}\}$；
  - 将 $G$ 的每个顶点 $v \in V$ 与 $K_{k-3}$ 的每个顶点 $u_j$ 全部连边（即图联接 $G' = G + K_{k-3}$）。
  - 规模：$|V'| = |V| + (k-3)$，$|E'| = |E| + \binom{k-3}{2} + |V|(k-3)$，可在多项式时间内构造。`,
                String.raw`**3. 双向等价证明**：
  - **($\Rightarrow$)** 若 $G$ 存在使用颜色 $\{1, 2, 3\}$ 的合法 3-染色，对 $u_1, \dots, u_{k-3}$ 依次赋予新颜色 $4, 5, \dots, k$。$K_{k-3}$ 内部互异，跨 $V$ 与 $K_{k-3}$ 颜色亦互异，故 $G'$ 为 $k$-可染图。
  - **($\Leftarrow$)** 若 $G'$ 存在合法 $k$-染色，因为 $u_1, \dots, u_{k-3}$ 两两相邻构成 $(k-3)$-团，它们必然占用恰好 $k-3$ 种互异颜色。由于 $V$ 中每个顶点均与全部 $u_j$ 相邻，原图 $V$ 不能使用这 $k-3$ 种颜色中的任何一种，只能使用剩余的 $k - (k-3) = 3$ 种颜色。将该染色限制于 $V$ 上即得 $G$ 的合法 3-染色。`
              ],
              answer: String.raw`构造图联接 $G' = G + K_{k-3}$（$k=8$ 时附加 $K_5$），强迫完全图占去 $k-3$ 种颜色，使 $G$ 恰好可使用余下 $3$ 种颜色。`
            }
          },
          {
            id: "4120-npc-ham-tsp-num",
            title: "核心归约链 II：Hamiltonian / TSP、3DM / ZOE / Subset Sum 与泛化证明",
            enTerm: "Rudrata/Hamiltonian, TSP, ZOE, Subset Sum & Generalization Proofs",
            importance: "core",
            explanation: String.raw`**1. 路径与回路归约链（P_reductions Slides 8–15 & Pre-lecture）**：
- **` + "`DHC`" + String.raw`（有向哈密顿回路）$\le_p$ ` + "`UHC`" + String.raw`（无向哈密顿回路，Pre-lecture M5）**：将有向图每个顶点 $v$ 替换为 **3 节点链 $v_{\text{in}} - v_{\text{mid}} - v_{\text{out}}$**，每条有向弧 $u \to v$ 替换为无向边 $(u_{\text{out}}, v_{\text{in}})$。由于 $v_{\text{mid}}$ 度数为 2，任意无向哈密顿回路必须连续穿过 $v_{\text{in}} - v_{\text{mid}} - v_{\text{out}}$，从而保证原弧方向一致。*边界反例*：仅拆成 2 节点 $v_{\text{in}} - v_{\text{out}}$ 会失效（3 节点图 $1\leftrightarrow 2,\; 1\leftrightarrow 3$ 无 DHC，但 2 点拆分图含非法回路 $1_{\text{out}}-2_{\text{in}}-2_{\text{out}}-1_{\text{in}}-3_{\text{out}}-3_{\text{in}}-1_{\text{out}}$）。
- **` + "`HamPath`" + String.raw` $\le_p$ ` + "`HamCycle`" + String.raw`（Slide 12）**：先查询 ` + "`HC(G)`" + String.raw`；若为 NO，则枚举所有缺失边 $(u, v) \notin E$，临时加入 $(u, v)$ 得 $G'_{u,v}$ 并查询 ` + "`HC(G'_{u,v})`" + String.raw`（至多 $O(n^2)$ 次），有任一 YES 即原图有 HamPath。（等价单次归约：新增一个辅助顶点 $x$ 连向 $G$ 中所有顶点，见 DPV。）
- **` + "`HamCycle`" + String.raw` $\le_p$ ` + "`HamPath`" + String.raw`（Slide 14）**：枚举每条边 $(v_i, v_j) \in E$，在 $v_i, v_j$ 上各挂一个度为 1 的悬挂叶 $v'_i, v'_j$ 得到 $G'_{v_i, v_j}$。新图存在哈密顿路径当且仅当该路径以 $v'_i, v'_j$ 为端点，等价于原图存在经过 $(v_i, v_j)$ 的哈密顿回路；共查 $|E|$ 次 ` + "`HP`" + String.raw`。
- **` + "`HC`" + String.raw` $\le_p$ ` + "`TSP`" + String.raw`（Slide 10）**：补成完全图 $G'$，原边权设 $0$、非边权设 $1$，预算设 $K = 0$。

**2. 匹配、线性方程与数值归约链（DPV Fig. 8.7）**：
- **` + "`3-SAT`" + String.raw` $\le_p$ ` + "`3D Matching`" + String.raw` $\le_p$ ` + "`ZOE`" + String.raw`（0-1 线性方程组 $Ax = \mathbf{1}$）**：矩阵每行代表一个元素、每列代表一个三元组，要求每行恰好被覆盖一次。
- **` + "`ZOE`" + String.raw` $\le_p$ ` + "`Subset Sum`" + String.raw`（DPV p.269 防进位编码）**：将 $A$ 的每列编码为整数，目标为全 1 向量对应的整数。为避免二进制加法产生进位而引入伪解，必须以 **$n + 1$ 进制**（$n$ 为列数）编码各列：至多 $n$ 个 $0/1$ 数字相加绝不产生进位。
- **` + "`ZOE`" + String.raw` $\le_p$ ` + "`ILP`" + String.raw`**：将等式 $Ax = \mathbf{1}$ 改写为 $Ax \le \mathbf{1}$ 与 $-Ax \le -\mathbf{1}$，并加整数变量约束 $0 \le x_i \le 1$。

**3. 泛化归约（Generalization，Recitation W12）**：若已知 NPC 问题 $P$ 是问题 $Q \in \mathbf{NP}$ 的特例（固定参数即退化为 $P$），则直接得到 $P \le_p Q$。`,
            table: {
              caption: "Week 12 Recitation 核心归约与泛化参数对照表",
              headers: ["待证 NP-Complete 问题 $Q$", "已知 NPC 来源 $P$", "参数特化 / Gadget 构造"],
              rows: [
                [String.raw`**k-Spanning Tree**（每点度 $\le k$，$k\ge 2$）`, "`2-Spanning Tree` = `Rudrata Path`", "对 $G$ 的每个顶点挂载 $k-2$ 个新叶节点构成 $G'$，迫使每原顶点消耗 $k-2$ 个度数，原边中剩余可用度数至多为 $2$"],
                ["**Subgraph Isomorphism**（$H$ 是否为 $G$ 子图）", "`CLIQUE(G, k)`", "取 $H = K_k$（$k$-团）"],
                [String.raw`**Longest Path**（是否存在长度 $\ge g$ 简单路径）`, "`RUDRATA PATH(G)`", "边权全取 $1$，设目标长度 $g = |V| - 1$"],
                ["**Max-SAT**（至少满足 $g$ 个子句）", "`SAT`（$m$ 个子句）", "设 $g = m$"],
                ["**Dense Subgraph**（$a$ 个顶点间至少 $b$ 条边）", "`CLIQUE(G, k)`", String.raw`取 $a = k,\; b = k(k-1)/2$`],
                ["**Sparse Subgraph**（$a$ 个顶点间至多 $b$ 条边）", "`INDEPENDENT SET(G, k)`", String.raw`取 $a = k,\; b = 0$`],
                ["**Set Cover**（至多 $k$ 个子集覆盖全集 $X$）", "`VERTEX COVER(G, k)`", String.raw`令全集 $X = E$，每顶点 $v$ 对应子集 $S_v = \{v \text{ 的关联边}\}$`]
              ]
            },
            refs: [
              { label: "Complexity Pre-lecture", path: "../data/CSC4120/bb/FinalScope/Week 12 Complexity/csc4120-complexity-portable.md" },
              { label: "P-Reductions Pre-lecture (DHC→UHC)", path: "../data/CSC4120/bb/FinalScope/Week 12 Complexity/csc4120-p-reductions-portable.md" }
            ]
          }
        ]
      },

      /* ==================== WEEK 13: COPING WITH NP-COMPLETENESS ==================== */
      {
        id: "4120-w13-coping-npc",
        title: "Week 13 · 应对 NP-完全问题：回溯、分支限界、近似算法与局部搜索",
        subtitle: "Backtracking (SAT / HW11 P4) · Branch & Bound (TSP / HW11 P5) · VC/BinPack/TSP/Knapsack 近似 · Local Search & SA · [Christofides Optional]",
        priority: "must",
        tags: ["必考", "高频", "T/F 辨析", "作业精讲", "近似与启发式", "选学"],
        weightHint: "极高 · 近似比证明、不可近似性归约与搜索剪枝为核心考点",
        summary: String.raw`对于已被证明为 NP-难的问题，本章系统介绍三类工程与理论应对策略：(1) **精确剪枝搜索**（搜索问题采用 Backtracking，优化问题采用 Branch-and-Bound）；(2) **多项式时间近似算法**（具严格最坏情况近似比保证，涵盖 Vertex Cover 2-近似、Bin Packing First Fit 2-近似、Metric TSP 2-近似、Knapsack FPTAS 及 General TSP 不可近似证明）；(3) **局部搜索与模拟退火**。Christofides 1.5-近似与 Knapsack FPTAS 误差证明标注为选学 Optional。`,
        refs: [
          { label: "Coping with NP-Completeness Slides", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/Coping with NP completeness 2026.pdf" },
          { label: "Approximation Algorithms 2026 Slides", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/Approx alg 2026(2).pdf" },
          { label: "Tutorial: Backtracking & B&B", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/Tutorial opt heuristics.pdf" },
          { label: "DPV Chapter 9", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/chap9.pdf" },
          { label: "Approx Pre-lecture", path: "../data/CSC4120/bb/FinalScope/Pre_Lecture_W9_13_Extra/csc4120-approximation-portable(1).md" }
        ],
        concepts: [
          {
            id: "4120-backtracking",
            title: "回溯法求解搜索问题 (Backtracking for SAT & HW11 P4)",
            enTerm: "Backtracking & Smallest-Clause Heuristic",
            importance: "core",
            explanation: String.raw`**1. 通用回溯框架（Search Problems）**：维护活跃子问题集合 $S = \{P_0\}$。每轮取出一个子问题 $P$，按变量赋值展开为较小子问题 $P_1, \dots, P_k$，并调用快速检测 ` + "`test(P_i)`" + String.raw`：
- **Success**：子问题已获可行解（对 SAT 而言，**剩余子句集为空 $\emptyset$**），立即停机返回解；
- **Failure**：子问题必然无解（对 SAT 而言，**出现空子句 ` + "`()`" + String.raw`**），立即剪枝丢弃；
- **Uncertain**：尚不确定，放回集合 $S$ 待后续展开。

**2. SAT 化简规则与最小子句分支启发式**（DPV p.286）：
- 赋值化简：删除所有包含真文字的子句；在其余子句中删去所有假文字。
- **最小子句启发式**：优先选择**包含最短子句**的活跃子问题，并对该最短子句中的变量进行分支。当最短子句为单文字子句（Unit Clause，如 $(\bar{x})$）时，两个分支之一必立刻产生空子句 ` + "`()`" + String.raw` 并被剪除，大幅缩减搜索树规模。（若存在平手，通常优先选择树中较深的子问题。）
- **特殊多项式保证（DPV §9.1.1）**：将此回溯策略应用于任意 **2-SAT** 实例时，必在**多项式时间**内终止并返回正确结果。`,
            workedExample: {
              title: "HW11 Problem 4（20pt · 与 DPV Fig. 9.1 对比）：SAT 回溯计算树",
              problem: String.raw`对 HW11 P4 公式 $\phi = (\bar{w}\lor x\lor y\lor z)\land(\bar{w}\lor \bar{x})\land(x\lor y)\land(y\lor \bar{z})\land(z\lor w)\land(w\lor \bar{z})$，按 DPV p.286 最小子句规则构造回溯树，并判定 $\phi$ 是否可满足。（注：HW11 修改了 DPV Fig. 9.1 前三个子句的取反极性，结论与教材图例相反。）`,
              steps: [
                String.raw`**1. 根节点 $P_0$ 展开**：含 6 个子句（最短长度 2），按变量 $w$ 分支为 $P_1(w=0)$ 与 $P_2(w=1)$：
- **$P_1 (w = 0)$**：$(\bar{w}\lor x\lor y\lor z)$ 与 $(\bar{w}\lor \bar{x})$ 均满足被删；剩余 $(x\lor y),\; (y\lor \bar{z}),\; (z),\; (\bar{z})$。
- **$P_2 (w = 1)$**：$(z\lor w)$ 与 $(w\lor \bar{z})$ 均满足被删；剩余 $(x\lor y\lor z),\; (\bar{x}),\; (x\lor y),\; (y\lor \bar{z})$。`,
                String.raw`**2. 展开 $P_1(w=0)$（含单文字子句 $(z), (\bar{z})$，对 $z$ 分支）**：
- $z=0 \implies$ 剩余 $(x\lor y),\; ()$ $\to$ **Failure（剪枝）**；
- $z=1 \implies$ 剩余 $(x\lor y),\; (y),\; ()$ $\to$ **Failure（剪枝）**。
因此 $w=0$ 分支无解，回溯至 $P_2$。`,
                String.raw`**3. 展开 $P_2(w=1)$（含单文字子句 $(\bar{x})$，对 $x$ 分支）**：
- $x=1 \implies (\bar{x})$ 化为空子句 ` + "`()`" + String.raw` $\to$ **Failure（剪枝）**；
- $x=0 \implies$ 剩余 $(y\lor z),\; (y),\; (y\lor \bar{z})$（Uncertain，加入 $S$）。`,
                String.raw`**4. 展开 $(w=1, x=0)$（含单文字子句 $(y)$，对 $y$ 分支）**：
- $y=0 \implies (y)$ 化为空子句 ` + "`()`" + String.raw` $\to$ **Failure（剪枝）**；
- $y=1 \implies$ 剩余 3 个子句均满足并被删除，子句集为空 $\emptyset$ $\to$ **SUCCESS**。`
              ],
              answer: String.raw`**$\phi$ 可满足（Satisfiable）**，满足赋值为 $w=1,\; x=0,\; y=1,\; z \in \{0, 1\}$（代入全部 6 个子句均成立）。作为对比，DPV Fig. 9.1 原公式 $(w\lor x\lor y\lor z)\land(w\lor \bar{x})\land(x\lor \bar{y})\land(y\lor \bar{z})\land(z\lor \bar{w})\land(\bar{w}\lor \bar{z})$ 为不可满足公式。`
            }
          },
          {
            id: "4120-branch-and-bound",
            title: "分支限界求解优化问题与 TSP 下界公式 (Branch-and-Bound)",
            enTerm: "Branch-and-Bound for Minimization & TSP Lower Bound",
            importance: "core",
            explanation: String.raw`**1. 通用分支限界框架（Minimization Problems）**：
维护当前最优可行解代价 ` + "`bestsofar`" + String.raw`（初始为 $+\infty$）及活跃部分解集 $S$。每轮取出部分解 $P$ 展开为子部分解 $P_1, \dots, P_k$：
- 若 $P_i$ 已是完整可行解，则更新 ` + "`bestsofar = min(bestsofar, cost(P_i))`" + String.raw`；
- 否则计算多项式可求的合法**下界函数** ` + "`lowerbound(P_i)`" + String.raw`（要求 $LB(P_i) \le$ 该分支下任意完整解的真实代价）：仅当 **` + "`lowerbound(P_i) < bestsofar`" + String.raw`** 时才加入 $S$，否则整棵子树无更优解，安全剪枝。

**2. TSP 部分解的 MST 下界构造**（Coping Slides 13–19 & HW11 P5）：
设部分解为固定起点 $a$ 出发、经过顶点子集 $S$ 并止于 $b$ 的简单路径 $[a, S, b]$（路径长 $w(a\dots b)$）。任何将其补全为完整哈密顿回路的方案必由四部分组成：(1) 已有路径 $a\dots b$；(2) 一条从 $b$ 进入 $V\setminus S$ 的边；(3) 贯穿 $V\setminus S$ 的一条简单路径（构成 $V\setminus S$ 的一棵生成树，其权 $\ge w(\text{MST}(V\setminus S))$）；(4) 一条从 $V\setminus S$ 返回 $a$ 的边。由此得合法下界：`,
            formulas: [
              {
                label: "TSP 部分解 [a, S, b] 的分支限界下界",
                latex: String.raw`LB([a, S, b]) \;=\; w(a \dots b) \;+\; \min_{x \in V \setminus S} w(a, x) \;+\; \min_{y \in V \setminus S} w(b, y) \;+\; w\big(\text{MST}(V \setminus S)\big)`,
                note: String.raw`当 $|V \setminus S| = 1$（仅余单点 $z$）时，$\text{MST}(\{z\}) = 0$，该式恰好等于完整回路的精确长度 $w(a\dots b) + w(b, z) + w(z, a)$；若 $V\setminus S$ 不连通或 $a, b$ 之一与 $V\setminus S$ 无边相连，则 $LB = +\infty$，直接剪枝。`
              }
            ],
            workedExample: {
              title: "例题（DPV Fig. 9.2 & Coping Slides 17–19）：TSP 分支限界剪枝过程",
              problem: String.raw`以 DPV Fig. 9.2 的 8 节点图 $A\dots H$ 为例（固定起点 $A$，邻边 $B(2), F(1), H(1)$），说明前两步下界计算及利用 ` + "`bestsofar`" + String.raw` 剪枝的流程（同样适用于 **HW11 Problem 5** 6 节点图 $A,B,C,D,E,G$）。`,
              steps: [
                String.raw`**1. 第一层展开与下界计算**：
- 分支 $A\to B$（$w=2$）：$V\setminus\{A,B\}$ 的 MST 权为 $6$，$A, B$ 连至剩余点的最轻边权各为 $1$（合计 $2$），故 $LB(AB) = 2 + 2 + 6 = 10$。
- 分支 $A\to F$（$w=1$）：剩余点集 MST 权为 $5$，两条最轻割边和为 $2$，故 $LB(AF) = 1 + 2 + 5 = 8$。
- 分支 $A\to H$（$w=1$）：同理计算得 $LB(AH) = 8$（讲义图例按具体边权取 $10$）。`,
                String.raw`**2. 首次更新 ` + "`bestsofar`" + String.raw` 并剪枝**：沿 $A\to B\to C\to D\to E\to F\to G\to H\to A$ 获得首个完整回路，长度 $11$，更新 ` + "`bestsofar = 11`" + String.raw`。此后所有满足 $LB \ge 11$ 的分支（如 $LB=12, 13, 14, 15, \infty$）全部剪枝。`,
                String.raw`**3. 寻得全局最优并终止**：转入 $A\to F$（$LB=8 < 11$），展开得完整回路 $A\to F\to E\to B\to C\to D\to G\to H\to A$，长度 **$8$**，更新 ` + "`bestsofar = 8`" + String.raw`。此时 $S$ 中所有其余活跃节点的下界均满足 $LB \ge 8$，搜索终止。全过程仅考察 28 个部分解（对比暴力枚举 $7! = 5040$ 大幅缩减）。`,
                String.raw`**4. HW11 Problem 5 作答要点**：固定起点 $A$，按上述四项下界公式逐层标注每个部分解的方框下界值（粗边权 $2$、细边权 $1$），并在发现首个最短完整回路后明确标出所有因 $LB \ge \text{bestsofar}$ 而被剪除的分支。`
              ],
              answer: String.raw`分支限界保证求得全局精确最优解（最坏仍为指数时间，强下界可在典型实例中大幅剪枝）。`
            }
          },
          {
            id: "4120-approx-vc-binpack",
            title: "近似算法框架：Vertex Cover 2-近似（与贪心反例）及 Bin Packing First Fit",
            enTerm: "Approximation Ratio, Vertex Cover 2-Approx & Bin Packing First Fit",
            importance: "core",
            explanation: String.raw`**1. 近似比定义与下界放缩法**（Approx Slides 3–8）：
- **最小化问题**：称多项式算法 $A$ 为 $a$-近似算法（$a \ge 1$），若对任意实例 $I$ 有 $A(I) \le a \cdot OPT(I)$（常记 $a = 1+\varepsilon$）。
- **最大化问题**：称 $A$ 为 $a$-近似算法（$a \ge 1$），若对任意实例 $I$ 有 $A(I) \ge \frac{1}{a} \cdot OPT(I)$（常记 $1/a = 1-\varepsilon$）。
- **下界放缩证明法**：因 $OPT$ 难以直接求得，需构造多项式可分析的松弛下界 $X \le OPT$，再证 $ALG \le a \cdot X$，从而推出 $OPT \le ALG \le a \cdot X \le a \cdot OPT$。

**2. 最小点覆盖（Minimum Vertex Cover）的 2-近似算法**（Slides 9–12）：
- **基本概念**：**匹配（Matching）**为无公共端点的边集；**极大匹配（Maximal Matching）**为无法再添加任意边的匹配（贪心线性可求）；**最大匹配（Maximum Matching）**为边数最多的匹配；**完美匹配（Perfect Matching）**覆盖所有顶点。
- **算法**：任求一个**极大匹配** $M \subseteq E$，输出 $M$ 中所有边的**全部两个端点** $S$（$|S| = 2|M|$）。
- **正确性与近似比证明**：
  1. **可行性（$OPT \le 2|M|$）**：若存在边 $e$ 两端点皆不在 $S$ 中，则 $e$ 与 $M$ 中所有边均无公共顶点，可将 $e$ 加入 $M$，与 $M$ 极大矛盾。故 $S$ 必为合法点覆盖。
  2. **匹配下界（$|M| \le OPT$）**：$M$ 中各边端点两两不交，任意点覆盖为覆盖每条 $e \in M$ 至少需选入其一个端点，故 $OPT \ge |M|$。
  3. **合并放缩**：$OPT \le |S| = 2|M| \le 2\,OPT$。该上界为紧界（在星形图 $K_{1,k}$ 中，$OPT = 1$，算法任取 1 条边输出 2 点，比值恰为 $2$）。

**3. 反例：贪心选取最大度顶点不是 Vertex Cover 的 2-近似**（DPV p.290）：
每次删除并选入度数最大顶点的贪心策略等价于将 Vertex Cover 视作 Set Cover 运行贪心，仅保证 $O(\log n)$-近似，且存在紧反例达到 $\Omega(\log n)\cdot OPT$：构造二分图，左侧 $L$ 含 $k$ 个点，右侧分块 $R_2, \dots, R_k$，其中 $R_j$ 含 $\lfloor k/j \rfloor$ 个度为 $j$ 的点且同层邻域两两不交。最优解选 $L$（大小 $k$），但贪心按度从大到小依次选完整个右侧 $R$，总大小约为 $k\sum_{j=2}^k \frac{1}{j} = \Theta(k\ln k) = \Theta(\log k)\cdot OPT$。

**4. 装箱问题（Bin Packing）的 First Fit 2-近似**（Slides 13–15）：
- **问题与算法**：将 $n$ 个物品 $a_1, \dots, a_n \in (0, 1]$ 装入最少个容量为 $1$ 的箱子。**First Fit (FF)** 依次将每个 $a_i$ 放入能容纳它的编号最小箱子，若均放不下则开启新箱。
- **证明 $FF < 2\,OPT$**：设 FF 共启用 $m$ 个非空箱 $B_1, \dots, B_m$，记 $C(B_j)$ 为第 $j$ 箱内物品尺寸之和。
  1. **下界**：$OPT \ge \sum_{i=1}^n a_i = \sum_{j=1}^m C(B_j)$（即使允许切分物品亦至少需此箱数）。
  2. **相邻箱之和下界**：对每个 $i \in \{1, \dots, m-1\}$ 必有 **$C(B_i) + C(B_{i+1}) > 1$**（否则 $B_{i+1}$ 内物品早已被放入编号更小的 $B_i$），同理 $C(B_m) + C(B_1) > 1$。
  3. **求和得界**：将上述 $m$ 个不等式相加得 $2\sum_{j=1}^m C(B_j) > m$，故 $OPT \ge \sum_{j=1}^m C(B_j) > m/2 \implies m < 2\,OPT$。`,
            formulas: [
              {
                label: "Vertex Cover 2-近似与 Bin Packing First Fit 2-近似核心推导",
                latex: String.raw`|M| \le OPT_{\text{VC}} \le 2|M| \le 2\,OPT_{\text{VC}}, \qquad \frac{m}{2} < \sum_{j=1}^m C(B_j) = \sum_{i=1}^n a_i \le OPT_{\text{BP}} \implies FF < 2\,OPT_{\text{BP}}`
              }
            ]
          },
          {
            id: "4120-approx-tsp-inapprox",
            title: "Metric TSP 2-近似、General TSP 不可近似性证明与近似难度分级",
            enTerm: "Metric TSP 2-Approx, General TSP Inapproximability & Hierarchy",
            importance: "core",
            explanation: String.raw`**1. 度量 TSP（Metric TSP）的 2-近似算法**（Slides 16–18）：
- **前提**：完全无向图的边权非负对称且满足**三角不等式（Triangle Inequality）** $w(a, c) \le w(a, b) + w(b, c)$。
- **算法**：(1) 求最小生成树 $T = \text{MST}(G)$（$O(|E|\log|V|)$）；(2) 对 $T$ 进行 DFS 欧拉环游（每条树边往返经过两次，总长 $2\,w(T)$）；(3) 按首次访问顺序跳过已访问顶点（Shortcutting）连成哈密顿回路 $H$。
- **证明 $w(H) \le 2\,OPT$**：
  1. **MST 下界**：从最优 TSP 回路删去任意一条边即得一棵生成树，故 **$w(\text{MST}) \le OPT$**；
  2. **捷径不增**：由**三角不等式**，用直达边替代经重复顶点的绕行路径永不增加总权，故 **$w(H) \le 2\,w(\text{MST}) \le 2\,OPT$**。

**2. 一般 TSP（无三角不等式）不可近似性定理**（Slides 25–28）：
**定理**：若 $\mathbf{P} \neq \mathbf{NP}$，则对任意常数（或多项式可算因子）$a \ge 1$，不存在多项式时间的 $a$-近似算法求解一般 TSP。
- **反证构造（` + "`HC`" + String.raw` $\le_p$ ` + "`a-Approx-TSP`" + String.raw`）**：假设存在多项式 $a$-近似算法 $A$。给定无向图 $G=(V, E)$（$|V|=n$）判定是否存在哈密顿回路，构造完全带权图 $G'$：
  - 若 $(u, v) \in E$，设 $w(u, v) = 1$；
  - 若 $(u, v) \notin E$，设 $w(u, v) = 1 + C$，其中取 $C = 2an$（或任意 $C > an$）。
- **间隙分析**：
  - 若 $G$ 存在 HC：则存在全由权 $1$ 边组成的回路，故 $OPT(G') = n$，从而 **$A(G') \le a\cdot OPT(G') = an$**；
  - 若 $G$ 不存在 HC：任何回路至少使用一条权为 $1+2an$ 的非边，故 $OPT(G') \ge (n-1)\cdot 1 + (1 + 2an) = n + 2an > 2an$，从而 **$A(G') \ge OPT(G') > 2an > an$**。
- **结论**：判定条件「$A(G') \le an$」即可在多项式时间内精确求解 NP-complete 问题 ` + "`HC`" + String.raw`，推出 $\mathbf{P} = \mathbf{NP}$，矛盾。注：该构造的边权 $1$ 与 $1+2an$ 违背三角不等式，这正是 Metric TSP 存在常数近似而 General TSP 不存在常数近似的根本原因。`,
            table: {
              caption: String.raw`NP-完全优化问题的可近似性四级分类（Approx Slides 7 & 29，假设 $\mathbf{P}\neq\mathbf{NP}$）`,
              headers: ["可近似层级", "近似能力特征", "典型问题", "课程核心算法 / 结论"],
              rows: [
                ["**第一类 · FPTAS**", String.raw`任意精度 $(1\pm\varepsilon)$，时间 $\text{poly}(n, 1/\varepsilon)$`, "**0/1 Knapsack**", String.raw`价值缩放与 Min-Size DP，$O(n^3/\varepsilon)$`],
                ["**第二类 · 常数近似**", String.raw`存在常数比 $a$，但存在不可超越的常数下界（如 VC $\approx 1.36$）`, "**Vertex Cover / Bin Packing / Metric TSP / k-Cluster**", "VC $2$-近似、Bin Packing FF $2$-近似、Metric TSP $2$-近似（Christofides $1.5$-近似）"],
                ["**第三类 · 对数近似**", String.raw`近似比随问题规模呈对数增长 $\Theta(\ln n)$`, "**Set Cover**", String.raw`Greedy Set Cover 保证 $k_g \le k^*\ln n$`],
                ["**第四类 · 不可常数近似**", String.raw`除非 $\mathbf{P}=\mathbf{NP}$，无任何有限常数近似比`, "**General TSP**（无三角不等式）", "由 `HC` 构造权值 $1$ 与 $1+2an$ 的间隙归约证毕"]
              ]
            }
          },
          {
            id: "4120-approx-fptas-christofides",
            title: "Knapsack FPTAS (PTAS vs FPTAS) 与 [选学 Optional] Christofides 1.5-近似",
            enTerm: "PTAS, FPTAS for Knapsack & Christofides Algorithm (Optional)",
            importance: "high",
            explanation: String.raw`**1. PTAS 与 FPTAS 的严格定义区分**（Approx Slide 6）：
对任意给定精度参数 $\varepsilon > 0$，近似方案 $A_\varepsilon$ 均保证 $(1+\varepsilon)$（最小化）或 $(1-\varepsilon)$（最大化）近似比：
- **PTAS（Polynomial-Time Approximation Scheme）**：对任意**固定** $\varepsilon > 0$，运行时间关于输入规模 $n$ 为多项式（对 $1/\varepsilon$ 允许为指数，如 **$O(n^{1/\varepsilon})$ 是 PTAS 而非 FPTAS**）。
- **FPTAS（Fully Polynomial-Time Approximation Scheme）**：运行时间**同时关于 $n$ 与 $1/\varepsilon$ 为多项式**（如 **$O(n^3/\varepsilon)$**）。

**2. 0/1 背包 FPTAS 构造与复杂度**（Approx Slides 20–22）：
- 回顾 DP4 的最小容量背包算法 $W(i, v)$：运行时间 $O(nV)$（$V = \sum v_i$），其伪多项式性源于数值 $v_i$ 过大。
- **价值缩放与取整**：先剔除所有 $w_i > B$ 的物品，令 $v_{\max} = \max_i v_i$，以缩放单位 $K = \frac{\varepsilon v_{\max}}{n}$ 对全部价值向下取整：
  $$\hat{v}_i = \left\lfloor v_i \cdot \frac{n}{\varepsilon v_{\max}} \right\rfloor \le \frac{n}{\varepsilon} \implies \hat{V} = \sum_{i=1}^n \hat{v}_i \le \frac{n^2}{\varepsilon}$$
- 使用缩放价值 $\{\hat{v}_i\}$ 与**原始重量 $\{w_i\}$** 运行精确最小容量 DP $W(i, v)$，返回最优物品集 $S$。
  - **仅缩放价值而不缩放重量**确保输出集合 $S$ 对原容量 $B$ 严格可行；
  - **时间复杂度**：$O(n \hat{V}) = O\left(\frac{n^3}{\varepsilon}\right)$，同时为 $n$ 与 $1/\varepsilon$ 的多项式（FPTAS）。
  - *(范围说明：讲义 Slides 22–24 明确标注 $(1-\varepsilon)$ 误差界证明与 Strongly NP-hard 为 NOT IN THE COURSE MATERIAL / Optional。证明概要：每件物品取整损失不超过 $K$，$n$ 件总损失不超过 $nK = \varepsilon v_{\max} \le \varepsilon\,OPT$。)*

**3. [选学 Optional] Christofides 1.5-近似算法**（W13 Tutorial Slide 2 明确标注 Optional, not in course material）：
- **算法五步**：(1) 求最小生成树 $T = \text{MST}(G)$；(2) 找出 $T$ 中所有奇数度顶点集合 $O$（由握手定理 $\sum \deg(v) = 2|E|$，$|O|$ 必为偶数）；(3) 在 $O$ 诱导完全子图上求**最小权完美匹配** $M$；(4) 合并多重图 $H = T + M$（所有顶点度为偶数且图连通，故存在**欧拉回路** $R$）；(5) 对 $R$ 跳过重复顶点做捷径得到哈密顿回路 $S$。
- **近似比推导**：将最优 TSP 回路在 $O$ 上做捷径得仅经 $O$ 的小环（由三角不等式其长 $\le OPT$），交替拆分为两个完美匹配 $M_1, M_2$，则 $2\,w(M) \le w(M_1) + w(M_2) \le OPT \implies w(M) \le 0.5\,OPT$。结合 $w(T) \le OPT$ 与捷径不增，得 **$w(S) \le w(T) + w(M) \le 1.5\,OPT$**。`,
            refs: [
              { label: "Tutorial: Christofides 1.5-Approx (Optional)", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/tutorial on Christofides's alg.pdf" },
              { label: "Approx Stepper HTML", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/csc4120-approximation-stepper.html" }
            ]
          },
          {
            id: "4120-local-search-sa",
            title: "局部搜索 (2-opt / 3-opt / 图等分) 与模拟退火 (Simulated Annealing)",
            enTerm: "Local Search, 2-Change Neighborhood & Simulated Annealing",
            importance: "high",
            explanation: String.raw`**1. 局部搜索（Local Search，Coping Slides 20–24）**：
从任意可行解 $s$ 出发，只要其定义邻域 $N(s)$ 内存在满足 $\text{cost}(s') < \text{cost}(s)$ 的邻居解 $s'$，即令 $s \leftarrow s'$，直至到达**局部极小解（Local Optimum）**停止。
- **邻域规模权衡**：邻域越大，局部极小解质量越高，但单步扫描邻域的代价越大。
- **TSP 的 $k$-change 邻域**：**2-change** 删去当前回路 2 条边并以唯一另一方式重接，邻域大小 **$O(n^2)$**；**3-change** 删 3 条边重接，邻域大小 **$O(n^3)$**。缺陷：最坏情况下迭代次数可能为指数级，且收敛解**无最坏情况近似比保证**。
- **图等分（Graph Partitioning，Slide 24 实例）**：将 8 顶点均分为 $A, B$ 各 4 点以最小化割边数，邻域定义为交换 $A, B$ 各 1 点（$4\times 4 = 16$ 个邻居）。局部搜索从 ` + "`cut = 8`" + String.raw` 降至 ` + "`cut = 4`" + String.raw` 时全部 16 个邻居代价均更差，陷入局部极小；要到达全局最优 ` + "`cut = 3`" + String.raw`，必须先经历一次目标值增大至 ` + "`cut = 5`" + String.raw` 的过渡步骤。

**2. 模拟退火（Simulated Annealing，Coping Slides 25–26）**：
为避免停滞于较差的局部极小，允许以随温度参数 $T$ 递减的概率接受代价增大（$\Delta = f(s') - f(s) > 0$）的转移（接受概率 $e^{-\Delta / T}$；当 $\Delta \le 0$ 时直接接受）。
- **两项理论结论（Slide 26）**：
  1. 对固定温度 $T$，当步数 $t \to \infty$ 时，状态分布收敛于玻尔兹曼分布 $\pi_T(x) \propto e^{-f(x)/T}$（温度越低，概率越集中于全局最优解）。
  2. 若温度按对数速率衰减并满足 **$T(t) \ge \frac{C}{\log(1 + t)}$**（其中充分大的常数 $C$ 取决于最深局部极小区域的势垒高度），算法以概率 $1$ 收敛至全局最优解。`,
            formulas: [
              {
                label: "模拟退火稳态分布与渐近收敛降温条件",
                latex: String.raw`\pi_T(x) \propto e^{-f(x)/T}, \qquad T(t) \ge \frac{C}{\log(1 + t)} \implies \text{以概率 } 1 \text{ 收敛到全局最优}`
              }
            ],
            refs: [
              { label: "Coping Stepper HTML", path: "../data/CSC4120/bb/FinalScope/Week 13 Dealing with NP-completeness/csc4120-coping-stepper.html" }
            ]
          }
        ]
      }
    ],

    /* ==================== QUIZ BANK (28 Questions: 18 T/F + 5 MCQ + 5 Short/Proof) ==================== */
    quizBank: [
      /* --- 18 CLOSED-BOOK T/F QUESTIONS (type: "tf", tag: "T/F 辨析") --- */
      {
        id: "4120-tf-01",
        type: "tf",
        tags: ["T/F 辨析", "W9 Greedy"],
        difficulty: "medium",
        question: String.raw`若连通无向带权图 $G$ 的所有边权两两互异（distinct），则 $G$ 具有唯一的最小生成树（MST）；反之，若 $G$ 具有唯一的 MST，则其所有边权必两两互异。`,
        answer: false,
        explanation: String.raw`**结论：False。** 前半句成立（若存在两棵不同 MST $T_1 \neq T_2$，取对称差中最轻边 $e \in T_1 \setminus T_2$ 加入 $T_2$，形成的环必含另一边 $e' \in T_2 \setminus T_1$ 满足 $w(e') > w(e)$，替换后得到更轻生成树，矛盾）；但**逆命题不成立**。**反例**：三条边权分别为 $1, 1, 2$ 的三角形，其 MST 唯一（由两条权为 $1$ 的边组成，总权 $2$），但边权并非两两互异。`,
        trap: String.raw`边权两两互异是 MST 唯一的充分条件，而非必要条件。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-tf-02",
        type: "tf",
        tags: ["T/F 辨析", "W9 Greedy"],
        difficulty: "medium",
        question: String.raw`在一个连通无向带权图中，如果边 $e$ 是某一个环（cycle）上的**唯一最重边**，那么 $e$ 不可能属于该图的**任何**一棵最小生成树（MST）。`,
        answer: true,
        explanation: String.raw`**结论：True（依据 Cycle Property）。** 假设某棵 MST $T$ 包含 $e$。从 $T$ 中删除 $e$ 将顶点集分为两个连通分量 $(S, V\setminus S)$；原环除 $e$ 外的路径连接 $e$ 的两端点，因此环上必存在另一条边 $e' \neq e$ 跨越该割。因 $e$ 是环上唯一最重边，有 $w(e') < w(e)$，将 $e$ 替换为 $e'$ 得到严格更轻的生成树，与 $T$ 为 MST 矛盾。`,
        trap: String.raw`前提中的「唯一」不可或缺：若环上有两条并列最重边（如边权全为 $1$ 的三角形），则其中一条仍可属于某棵 MST。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-tf-03",
        type: "tf",
        tags: ["T/F 辨析", "W9 Greedy"],
        difficulty: "basic",
        question: String.raw`在一个连通无向带权图中，如果某条边 $e$ 具有全图最小权重（$w(e) = \min_{e' \in E} w(e')$），那么 $e$ 必然属于该图的**每一棵** MST。`,
        answer: false,
        explanation: String.raw`**结论：False。** **反例**：边权全为 $1$ 的三角形中，三条边均取得全图最小权重，但任意两条边均构成一棵 MST，因此任一指定边均不属于另外两条边构成的 MST。正确命题为：由 Cut Property，全局最轻边必然属于**至少一棵** MST；仅当它是**唯一**最轻边时才属于每一棵 MST。`,
        trap: String.raw`严格区分存在量词「属于某棵 MST（some MST）」与全称量词「属于所有 MST（every MST）」。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-tf-04",
        type: "tf",
        tags: ["T/F 辨析", "W9 Greedy"],
        difficulty: "medium",
        question: String.raw`在 Kruskal 算法中，若采用带**按秩合并（Union by Rank）与路径压缩（Path Compression）**的并查集，则对任意实数边权的连通图，Kruskal 的总运行时间降为 $O(|E|\log^* |V|)$。`,
        answer: false,
        explanation: String.raw`**结论：False。** 尽管按秩合并与路径压缩将 $O(|E|)$ 次 Union-Find 操作优化至 $O(|V| + |E|\log^* |V|)$，但 Kruskal 首步需对所有 $|E|$ 条一般实数权边排序，比较排序下界为 $\Omega(|E|\log|E|) = \Omega(|E|\log|V|)$，故总时间仍由排序主导为 **$O(|E|\log|V|)$**。仅当边预先有序或可线性排序时，总时间方降为 $O(|E|\log^* |V|)$。`,
        trap: String.raw`不可忽略 Kruskal 预处理阶段的边排序复杂度 $O(|E|\log|E|)$。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-tf-05",
        type: "tf",
        tags: ["T/F 辨析", "W9 Greedy"],
        difficulty: "medium",
        question: String.raw`若连通无向图包含负权重边，则 Prim 与 Kruskal 算法均会失效（与 Dijkstra 类似），且最小生成树不再等价于「总权最小的连通生成子图」。`,
        answer: false,
        explanation: String.raw`**结论：False。** 后半句成立（含负权边时，总权最小连通生成子图会保留所有负权边从而含环，不再是树），但**前半句错误**：Prim 与 Kruskal 对负权边完全正确。依据是 Cut Property 的交换证明仅依赖不等式 $w(e) \le w(e_0)$，不要求权重非负（亦可在逻辑上将所有边权统一加上充分大正数而不改变任意生成树的相对大小）。`,
        trap: String.raw`Dijkstra 失效是因为负权边破坏路径长度单调性；Prim 比较的是单条跨割边权，不受负权边影响。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-tf-06",
        type: "tf",
        tags: ["T/F 辨析", "W9 Greedy"],
        difficulty: "medium",
        question: String.raw`对于任意字符概率分布 $p_1, \dots, p_n$，Huffman 编码所得的平均码长总是精确等于该分布的香农熵 $H(p) = \sum_{i=1}^n p_i \log_2(1/p_i)$。`,
        answer: false,
        explanation: String.raw`**结论：False。** Huffman 每个码字的长度必为正整数，仅当所有概率均为 $2^{-k_i}$ 形式时才精确取等。**反例**：两字符分布 $p_1 = 0.9,\; p_2 = 0.1$，Huffman 码长分别为 $1$ 与 $1$，平均码长为 $1.0$，而香农熵 $H(p) = 0.9\log_2(1/0.9) + 0.1\log_2 10 \approx 0.469 < 1$。一般满足 $H(p) \le \bar{L}_{\text{Huffman}} < H(p) + 1$。`,
        trap: String.raw`二进概率分布 $p_i = 2^{-k_i}$ 取等是充分特例，对一般分布仅满足上下界关系。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-tf-07",
        type: "tf",
        tags: ["T/F 辨析", "W10 DP"],
        difficulty: "medium",
        question: String.raw`在任意带正边权的有向图中，既然最短简单路径满足 $DP[s, t] = \min_x(DP[s, x] + DP[x, t])$，则最长简单路径也满足 $LP[s, t] = \max_x(LP[s, x] + LP[x, t])$，从而可用多项式时间 DP 求解。`,
        answer: false,
        explanation: String.raw`**结论：False（依据 DP1 子问题独立性条件）。** 最长简单路径的两个子问题 $LP[s, x]$ 与 $LP[x, t]$ **不相互独立**，可能共用顶点。**反例**：边权全为 $1$ 的 4 节点双向环 $s$-$u$-$t$-$v$-$s$，$s\to v$ 最长简单路为 $s\to u\to t\to v$（长 3），$v\to t$ 最长简单路为 $v\to s\to u\to t$（长 3），二者拼接重复经过 $s, u, t$，不是简单路径。一般图上的最长简单路径问题实为 NP-complete。`,
        trap: String.raw`应用 DP 除需验证最优子结构与无环依赖外，还必须验证子问题组合时的相互独立性。`,
        topicId: "4120-w10-dp"
      },
      {
        id: "4120-tf-08",
        type: "tf",
        tags: ["T/F 辨析", "W10 DP"],
        difficulty: "basic",
        question: String.raw`在无权活动调度（Activity Scheduling）问题中，每步贪心选取剩余兼容活动中持续时间 $f_i - s_i$ 最短的活动，总能得到最大数量的兼容活动集。`,
        answer: false,
        explanation: String.raw`**结论：False。** **反例**：三个区间 $[0, 10],\; [8, 12],\; [11, 20]$。按持续时间最短优先将先选 $[8, 12]$（长度 $4$），它与另外两个区间均冲突，仅得 $1$ 个活动；最优解（及按**最早结束时间 $f_i$ 优先**的贪心解）为 $[0, 10]$ 与 $[11, 20]$，共 $2$ 个活动。`,
        trap: String.raw`按最早开始时间与按最短时长贪心均存在 3 区间反例，仅最早结束时间优先（Earliest Finish Time）最优。`,
        topicId: "4120-w10-dp"
      },
      {
        id: "4120-tf-09",
        type: "tf",
        tags: ["T/F 辨析", "W11 DP4 & Flows"],
        difficulty: "basic",
        question: String.raw`由于 0/1 背包问题（0/1 Knapsack）存在运行时间为 $\Theta(nS)$ 的动态规划算法（$n$ 为物品数，$S$ 为背包容量），因此 0/1 背包属于复杂度类 $\mathbf{P}$。`,
        answer: false,
        explanation: String.raw`**结论：False（伪多项式时间概念辨析）。** 多项式时间必须以**输入比特长度**衡量。整数 $S$ 的二进制编码长度为 $b = \lfloor \log_2 S \rfloor + 1$ 比特，故 $\Theta(nS) = \Theta(n \cdot 2^b)$ 关于输入比特数呈指数增长，属于**伪多项式时间（Pseudo-Polynomial Time）**。0/1 背包的判定版本为 NP-complete，并非已知属于 $\mathbf{P}$。`,
        trap: String.raw`切勿将「关于数值参数 $S$ 的多项式」混同于「关于输入比特长度 $\log S$ 的多项式」。`,
        topicId: "4120-w11-dp4-flows"
      },
      {
        id: "4120-tf-10",
        type: "tf",
        tags: ["T/F 辨析", "W11 DP4 & Flows"],
        difficulty: "medium",
        question: String.raw`若流网络 $G$ 的所有边容量均为正整数，则朴素 Ford-Fulkerson 算法总能返回一个整数最大流，且其运行时间是输入比特长度的多项式。`,
        answer: false,
        explanation: String.raw`**结论：False。** 前半句成立（依据整数性定理：每轮瓶颈容量为正整数，终态必得整数最大流）；但**后半句错误**：朴素 Ford-Fulkerson 耗时 $O(|E|\cdot |f^*|)$，关于容量数值呈线性、关于容量比特数呈指数，为**伪多项式时间**。**反例**：菱形图四条外边容量 $2^{100}$、中间边容量 $1$，交替经中间边增广将耗 $2^{101}$ 轮。需改用 BFS 最短增广路（Edmonds-Karp，$O(nm^2)$）才达到强多项式时间。`,
        trap: String.raw`复合命题需逐句检验：整数性成立，但朴素 Ford-Fulkerson 的最坏复杂度不是输入比特长度的多项式。`,
        topicId: "4120-w11-dp4-flows"
      },
      {
        id: "4120-tf-11",
        type: "tf",
        tags: ["T/F 辨析", "W11 DP4 & Flows"],
        difficulty: "hard",
        question: String.raw`若允许流网络的边容量为无理实数（irrational real numbers），则朴素 Ford-Fulkerson 算法（任意选取增广路径）可能永不终止，且其流量序列的极限可能严格小于真正最大流。`,
        answer: true,
        explanation: String.raw`**结论：True。** 依据 ` + "`edmondskarp.pdf`" + String.raw` 与标准网络流反例：当容量含无理数（如黄金比例 $r = (\sqrt{5}-1)/2$）时，存在特定网络与增广路径选择序列，使每次增广量为等比递减数列 $r^k$，算法永不终止且总流收敛值严格小于真正最大流。相反，Edmonds-Karp（BFS 选最短增广路）即使对无理容量也保证在 $O(nm^2)$ 步内终止。`,
        trap: String.raw`整数容量保证每轮增流 $\ge 1$ 从而有限步终止；放宽至无理数后该下界消失，单调有界序列未必在有限步收敛至极大值。`,
        topicId: "4120-w11-dp4-flows"
      },
      {
        id: "4120-tf-12",
        type: "tf",
        tags: ["T/F 辨析", "W11 DP4 & Flows"],
        difficulty: "medium",
        question: String.raw`在任意流网络中，只要一条边 $e$ 跨越某个最小 $s$-$t$ 割（即在最大流中满载），将 $e$ 的容量增加 $1$ 就必然使整个网络的最大流严格增大。`,
        answer: false,
        explanation: String.raw`**结论：False。** **反例（HW10 Problem 1(d)）**：3 节点串联路径 $S \xrightarrow{1} A \xrightarrow{1} T$。边 $(S, A)$ 跨越最小割 $(\{S\}, \{A, T\})$ 且已满载，但单将 $c(S, A)$ 增至 $2$ 后最大流仍为 $1$（受限于下游边 $(A, T)$）。单边扩容能增大最大流（即 Bottleneck Edge）的充要条件是该边属于**所有**最小割（等价于 $u \in R_S$ 且 $v \in R_T$）。`,
        trap: String.raw`最小割一般不唯一；属于「某个最小割」不等于属于「全部最小割」。`,
        topicId: "4120-w11-dp4-flows"
      },
      {
        id: "4120-tf-13",
        type: "tf",
        tags: ["T/F 辨析", "W12 Complexity"],
        difficulty: "basic",
        question: String.raw`如果问题 $Q \in \mathbf{NP}$ 且存在多项式时间归约 $Q \le_p \text{3-SAT}$，则可证明 $Q$ 是 NP-complete 问题。`,
        answer: false,
        explanation: String.raw`**结论：False（归约方向错误）。** $Q \le_p \text{3-SAT}$ 仅表示 3-SAT 至少与 $Q$ 一样难，依据 Cook-Levin 定理这对**所有** $Q \in \mathbf{NP}$（包括 $\mathbf{P}$ 中的简单问题，如判断数组是否非空）均成立。证明 $Q$ 为 NP-complete 必须构造反向归约：**$\text{3-SAT} \le_p Q$**（已知难在左，待证难在右）。`,
        trap: String.raw`归约 $A \le_p B$ 中难度沿归约关系正向传递，故证明 $Q$ 难时 $Q$ 必须位于 $\le_p$ 的右侧。`,
        topicId: "4120-w12-complexity"
      },
      {
        id: "4120-tf-14",
        type: "tf",
        tags: ["T/F 辨析", "W12 Complexity"],
        difficulty: "medium",
        question: String.raw`如果问题 $A$ 是 NP-complete 且 $A \le_p B$，那么问题 $B$ 必然也是 NP-complete。`,
        answer: false,
        explanation: String.raw`**结论：False。** 由 $A \in \mathbf{NPC}$ 与 $A \le_p B$ 仅可依据归约传递性推出 $B \in \mathbf{NP\text{-}Hard}$，而无法保证 **$B \in \mathbf{NP}$**。**反例（P_reductions Slide 29）**：$\text{3-SAT} \le_p \text{HALTING}$，但停机问题不可判定，故 $\text{HALTING} \notin \mathbf{NP}$，从而不是 NP-complete。`,
        trap: String.raw`NP-Complete 定义包含两个独立条件：NP-Hard 且属于 $\mathbf{NP}$，缺一不可。`,
        topicId: "4120-w12-complexity"
      },
      {
        id: "4120-tf-15",
        type: "tf",
        tags: ["T/F 辨析", "W12 Complexity"],
        difficulty: "hard",
        question: String.raw`停机问题（Halting Problem）是不可判定的，它同时满足两个性质：属于 NP-hard，且不属于 $\mathbf{NP}$。`,
        answer: true,
        explanation: String.raw`**结论：True（P_reductions Slides 28–29 原题）。** 一方面，可构造多项式归约 $\text{3-SAT} \le_p \text{HALTING}$（构造固定程序遍历全部 $2^n$ 赋值，找到满足解即停机，否则无限循环），故 $\text{HALTING} \in \mathbf{NP\text{-}Hard}$；另一方面，$\mathbf{NP} \subseteq \mathbf{EXP}$ 表明所有 $\mathbf{NP}$ 问题均可判定，而 HALTING 不可判定，故 $\text{HALTING} \notin \mathbf{NP}$。`,
        trap: String.raw`NP-hard 并不要求问题本身位于 $\mathbf{NP}$ 之内，它包含 $\mathbf{NP}$ 之上乃至不可判定的所有问题。`,
        topicId: "4120-w12-complexity"
      },
      {
        id: "4120-tf-16",
        type: "tf",
        tags: ["T/F 辨析", "W12 Complexity"],
        difficulty: "medium",
        question: String.raw`若存在某个 NP-complete 问题可在多项式时间内求解，则可立即推出 $\mathbf{P} = \mathbf{NP} = \mathbf{co\text{-}NP}$。`,
        answer: true,
        explanation: String.raw`**结论：True。** 若存在 $Q \in \mathbf{NPC} \cap \mathbf{P}$，则对任意 $A \in \mathbf{NP}$ 均有 $A \le_p Q \implies A \in \mathbf{P}$，故 $\mathbf{P} = \mathbf{NP}$。又因确定性多项式类 $\mathbf{P}$ 对补运算封闭（只需将判定结果 YES/NO 互换），故 $\mathbf{co\text{-}NP} = \mathbf{co\text{-}P} = \mathbf{P} = \mathbf{NP}$。`,
        trap: String.raw`其逆否命题同样成立：若证明 $\mathbf{NP} \neq \mathbf{co\text{-}NP}$，亦可立即推出 $\mathbf{P} \neq \mathbf{NP}$。`,
        topicId: "4120-w12-complexity"
      },
      {
        id: "4120-tf-17",
        type: "tf",
        tags: ["T/F 辨析", "W13 Approximation"],
        difficulty: "medium",
        question: String.raw`对于最小点覆盖（Minimum Vertex Cover）问题，反复贪心选取当前覆盖未覆盖边数最多（度数最大）的顶点，即可构成一个 2-近似算法。`,
        answer: false,
        explanation: String.raw`**结论：False（DPV p.290）。** 反复选最大度顶点等价于将 Vertex Cover 视作 Set Cover 运行贪心，仅保证 $O(\log n)$-近似，且存在分层二分图反例族使输出规模达到 $\Omega(\log n)\cdot OPT$。真正的 **2-近似算法**是任取一个**极大匹配 $M$** 并输出 $M$ 中所有边的全部端点，满足 $|M| \le OPT \le 2|M| \le 2\,OPT$。`,
        trap: String.raw`直观上贪心选最大度顶点看似更精细，但在最坏情况下其近似比无常数上界，劣于极大匹配 2-近似算法。`,
        topicId: "4120-w13-coping-npc"
      },
      {
        id: "4120-tf-18",
        type: "tf",
        tags: ["T/F 辨析", "W13 Approximation"],
        difficulty: "medium",
        question: String.raw`对于任意带正边权的完全图（不要求满足三角不等式），先求 MST 再做 DFS 跳过重复顶点的捷径算法总能给出 TSP 的 2-近似解；此外，一个在 $O(n^{1/\varepsilon})$ 时间内达到 $(1+\varepsilon)OPT$ 的算法被称为 FPTAS。`,
        answer: false,
        explanation: String.raw`**结论：False（两项陈述均不成立）。** 第一，MST-捷径 2-近似严格依赖**三角不等式**；在一般无三角不等式图中，除非 $\mathbf{P}=\mathbf{NP}$，不存在任何有限常数近似算法。第二，$O(n^{1/\varepsilon})$ 关于 $1/\varepsilon$ 为指数级，因此仅是 **PTAS** 而非 **FPTAS**（FPTAS 要求运行时间同时关于 $n$ 和 $1/\varepsilon$ 为多项式，如 $O(n^3/\varepsilon)$）。`,
        trap: String.raw`分别核验两个关键区分：Metric TSP 与 General TSP 的近似前提；PTAS 与 FPTAS 对 $1/\varepsilon$ 依赖的差异。`,
        topicId: "4120-w13-coping-npc"
      },

      /* --- 5 MULTIPLE CHOICE QUESTIONS (type: "mcq") --- */
      {
        id: "4120-mcq-01",
        type: "mcq",
        tags: ["W9 Greedy", "高频"],
        difficulty: "basic",
        question: String.raw`在 Prim 算法中，当从优先队列弹出未访问顶点 $u$ 并检查其未访问邻居 $v$ 时，以下哪条键值更新规则正确（以区别于 Dijkstra 算法）？`,
        options: [
          String.raw`if $\text{key}[u] + w(u, v) < \text{key}[v]$: $\text{key}[v] \leftarrow \text{key}[u] + w(u, v)$`,
          String.raw`if $w(u, v) < \text{key}[v]$: $\text{key}[v] \leftarrow w(u, v)$`,
          String.raw`if $\max(\text{key}[u], w(u, v)) < \text{key}[v]$: $\text{key}[v] \leftarrow \max(\text{key}[u], w(u, v))$`,
          String.raw`if $\text{key}[v] + w(u, v) < \text{key}[u]$: $\text{key}[v] \leftarrow w(u, v)$`
        ],
        answer: 1,
        explanation: String.raw`Prim 算法维护顶点 $v$ 到当前生成树集合 $S$ 的单条最轻连接边权，故松弛条件为比较单边权 $w(u, v) < \text{key}[v]$（选项 B）；选项 A 为 Dijkstra 的累积路径松弛条件。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-mcq-02",
        type: "mcq",
        tags: ["W10 DP", "高频"],
        difficulty: "basic",
        question: String.raw`（DP3 Slide 5 原题）在矩阵链加括号问题 $DP[i, j] = \min_{i\le k\le j-1}(DP[i, k] + DP[k+1, j] + p_{i-1}p_k p_j)$ 中，以下哪种填表顺序构成合法的拓扑序？`,
        options: [
          String.raw`按前缀递增顺序：$[1,1], [1,2], [1,3], \dots, [1,n]$ 逐行从左到右`,
          String.raw`按后缀递减顺序：$[n,n], [n-1,n], [n-2,n], \dots$`,
          String.raw`按子串长度 $l = j - i + 1$ 从小到大递增（$l = 1, 2, \dots, n$）`,
          String.raw`按列 $j$ 降序、行 $i$ 升序`
        ],
        answer: 2,
        explanation: String.raw`计算区间 $[i, j]$ 依赖更短的左区间 $[i, k]$ 与右区间 $[k+1, j]$，两者长度均严格小于 $j - i + 1$。因此必须按子串长度 $l$ 从小到大递增计算（选项 C）；选项 A 在计算 $[1, 3]$ 时所需子问题 $[2, 3]$ 尚未求值。`,
        topicId: "4120-w10-dp"
      },
      {
        id: "4120-mcq-03",
        type: "mcq",
        tags: ["W11 DP4 & Flows", "高频"],
        difficulty: "medium",
        question: String.raw`（W11 Pre-lecture 算例）流网络各边容量为：$s\to a(12),\; s\to b(8),\; a\to c(6),\; a\to d(4),\; b\to d(6),\; c\to d(8),\; c\to t(6),\; d\to t(11)$。对于 $s$-$t$ 割 $A = \{s, b, c\},\; B = \{a, d, t\}$，该割的容量 $\text{cap}(A, B)$ 等于多少？`,
        options: [
          String.raw`$38$（累加全部 5 条跨割边）`,
          String.raw`$32$（仅累加由 $A$ 指向 $B$ 的 4 条边，不计 $a\to c$）`,
          String.raw`$26$（减去由 $B$ 指向 $A$ 的边 $a\to c$ 容量 $6$）`,
          String.raw`$16$（等于该网络的最大流值）`
        ],
        answer: 1,
        explanation: String.raw`依定义，割容量 $\text{cap}(A, B)$ 仅对起点在 $A$、终点在 $B$ 的边求和：$s\to a(12) + b\to d(6) + c\to d(8) + c\to t(6) = 32$。边 $a\to c(6)$ 由 $B$ 指向 $A$，既不计入加法也不作减法。`,
        trap: String.raw`区分割容量 $\text{cap}(A, B)$（仅统计 $A\to B$）与净流量 $f(A, B) = f^{\text{out}}(A) - f^{\text{in}}(A)$（需减去 $B\to A$ 流量）。`,
        topicId: "4120-w11-dp4-flows"
      },
      {
        id: "4120-mcq-04",
        type: "mcq",
        tags: ["W12 Complexity", "高频"],
        difficulty: "medium",
        question: String.raw`（W12 Pre-lecture M5 构造分析）在归约「有向哈密顿回路 $\text{DHC} \le_p$ 无向哈密顿回路 $\text{UHC}$」时，为何必须将有向图每个顶点 $v$ 拆为 **3 个节点** $v_{\text{in}}-v_{\text{mid}}-v_{\text{out}}$，而拆为 **2 个节点** $v_{\text{in}}-v_{\text{out}}$ 会导致归约错误？`,
        options: [
          String.raw`2 节点拆分使新图变为二分图，从而不存在奇数长度回路`,
          String.raw`2 节点拆分无法强制无向回路经过内部边 $v_{\text{in}}-v_{\text{out}}$，回路可能经两条弧边分别访问 $v_{\text{in}}$ 与 $v_{\text{out}}$ 而不保持有向一致`,
          String.raw`2 节点拆分使构造图边数呈指数级增长`,
          String.raw`3 节点拆分是保证所有顶点度数为偶数的必要条件`
        ],
        answer: 1,
        explanation: String.raw`在 3 节点有向图 $1\leftrightarrow 2,\; 1\leftrightarrow 3$（不存在有向哈密顿回路）上，2 节点拆分图却包含合法无向哈密顿回路 $1_{\text{out}}-2_{\text{in}}-2_{\text{out}}-1_{\text{in}}-3_{\text{out}}-3_{\text{in}}-1_{\text{out}}$，完全绕开了内部边 $1_{\text{in}}-1_{\text{out}}$。插入度为 $2$ 的中继点 $v_{\text{mid}}$ 强制任何哈密顿回路必连续经过 $v_{\text{in}}-v_{\text{mid}}-v_{\text{out}}$。`,
        topicId: "4120-w12-complexity"
      },
      {
        id: "4120-mcq-05",
        type: "mcq",
        tags: ["W13 Approximation", "高频"],
        difficulty: "medium",
        question: String.raw`依据 Week 13 的可近似性层级分类（假设 $\mathbf{P} \neq \mathbf{NP}$），将以下 4 个 NP-完全优化问题按「从最易近似到最难近似」排序，正确的一项是：`,
        options: [
          String.raw`0/1 Knapsack $\to$ Metric TSP / Vertex Cover $\to$ Set Cover $\to$ General TSP`,
          String.raw`Metric TSP $\to$ 0/1 Knapsack $\to$ General TSP $\to$ Set Cover`,
          String.raw`Set Cover $\to$ Vertex Cover $\to$ 0/1 Knapsack $\to$ General TSP`,
          String.raw`0/1 Knapsack $\to$ Set Cover $\to$ Vertex Cover $\to$ General TSP`
        ],
        answer: 0,
        explanation: String.raw`0/1 Knapsack 具有 FPTAS（任意精度 $1-\varepsilon$）$\to$ Metric TSP / Vertex Cover / Bin Packing 具有常数近似比（$1.5$ 或 $2$）$\to$ Set Cover 具有对数近似比 $\Theta(\ln n)$ $\to$ General TSP（无三角不等式）不存在任何有限常数近似比。`,
        topicId: "4120-w13-coping-npc"
      },

      /* --- 5 SHORT ANSWER & PROOF QUESTIONS (type: "short" / "proof") --- */
      {
        id: "4120-proof-01",
        type: "proof",
        tags: ["W9 Greedy", "必考证明"],
        difficulty: "medium",
        question: String.raw`**[证明题 · W9]** 完整陈述并证明最小生成树的**割性质（Cut Property / Cutting Lemma 2）**，并说明它如何蕴含 Kruskal 算法的正确性。`,
        answer: String.raw`**1. 定理陈述**：设 $X \subseteq E$ 为安全边集（存在 MST $T_0 = (V, E_0)$ 使 $X \subseteq E_0$），$(S, V\setminus S)$ 为尊重 $X$ 的任意割（$X$ 中无边跨割），$e=(u,v)$ 为跨越该割的最轻边，则 $X \cup \{e\}$ 仍是安全的。

**2. 交换论证证明**：
1. 若 $e \in E_0$，则 $X \cup \{e\} \subseteq E_0$，结论直接成立。
2. 若 $e \notin E_0$，将 $e$ 加入生成树 $T_0$ 必形成唯一环 $C$。由于 $e$ 两端点分属 $S$ 与 $V\setminus S$，环 $C$ 除 $e$ 外的路径必至少在另一条边 $e_0 \neq e$ 处再次跨越割 $(S, V\setminus S)$。
3. 构造边集 $E' = (E_0 \setminus \{e_0\}) \cup \{e\}$。删除环上的一条边不破坏连通性，且边数仍为 $|V|-1$，故 $T'=(V, E')$ 是一棵生成树。
4. 因为割 $(S, V\setminus S)$ 尊重 $X$，跨割边 $e_0$ 必不在 $X$ 中，因此 $X \cup \{e\} \subseteq E'$。
5. 因为 $e$ 为割上最轻边，$w(e) \le w(e_0)$，得 $w(T') = w(T_0) - w(e_0) + w(e) \le w(T_0)$，故 $T'$ 为 MST，从而 $X \cup \{e\}$ 安全。

**3. 推导 Kruskal 正确性**：当 Kruskal 选入不构成环的边 $e=(u,v)$ 时，取割 $S$ 为 $u$ 当前所在连通分量的顶点集。当前已选边集 $X$ 不跨此割（尊重 $X$）；任何其他跨割边均尚未入树，按权重非降序扫描顺序其权值均 $\ge w(e)$，故 $e$ 为跨割最轻边。由割性质归纳，最终所得 $n-1$ 条边必为 MST。`,
        rubric: [
          String.raw`准确陈述安全边集 $X$ 与「割尊重 $X$」的定义`,
          String.raw`构造 $E_0 \cup \{e\}$ 唯一环并指出存在另一跨割边 $e_0 \in E_0$`,
          String.raw`验证替换后 $E' = (E_0 \setminus \{e_0\}) \cup \{e\}$ 仍为生成树且满足 $X \cup \{e\} \subseteq E'$（须指明 $e_0 \notin X$）`,
          String.raw`由 $w(e) \le w(e_0)$ 证 $w(E') \le w(E_0)$，并准确指出 Kruskal 所对应的割为 $u$ 的当前连通分量`
        ],
        explanation: String.raw`证明的关键逻辑环节在于显式说明「因割尊重 $X$，被删去的 $e_0$ 不属于 $X$，因此 $X \cup \{e\} \subseteq E'$」。`,
        topicId: "4120-w9-greedy"
      },
      {
        id: "4120-short-02",
        type: "short",
        tags: ["W10 DP", "作业精讲"],
        difficulty: "medium",
        question: String.raw`**[算法设计 · HW9 P1]** $N$ 罐金子排成一列 $P[1..N]$，Alice 与 Bob 轮流从剩余序列两端取走一罐（Alice 先手）。写出双方均理性最大化自身收益（Nash 均衡）时的 DP 状态定义、递推方程、边界条件、拓扑顺序与时间复杂度，并说明如何避免区间求和导致复杂度升至 $O(N^3)$。`,
        answer: String.raw`- **状态定义**：对 $1 \le i \le j \le N$，定义 $V[i, j]$ 为面对子列 $P[i..j]$ 且轮到当前先手行动时，在双方均采用最优策略下先手所能取得的最大金子数。最终答案为 $V[1, N]$。
- **边界条件**：$V[i, i] = P[i]$（$1 \le i \le N$）。
- **递推方程**（$i < j$）：
$$V[i, j] = \text{SumP}[i..j] - \min\big\{V[i+1, j],\; V[i, j-1]\big\}$$
  其中 $\text{SumP}[i..j] = \sum_{k=i}^j P[k]$。依据：由于子列总金子数固定，先手选左端 $P[i]$ 后对手在 $P[i+1..j]$ 上最优获取 $V[i+1, j]$，先手最终获得总额减去对手所得；选右端同理，先手最大化自身收益等价于最小化对手收益。
- **拓扑顺序**：按区间长度 $l = j - i + 1$ 从 $1$ 递增至 $N$。
- **复杂度分析**：先在 $O(N)$ 时间内预计算前缀和数组 $S[k] = \sum_{r=1}^k P[r]$，则任意 $\text{SumP}[i..j] = S[j] - S[i-1]$ 查询仅需 **$O(1)$**（若在每个子问题内重算区间和，单步变为 $O(N)$，总复杂度将恶化至 $O(N^3)$）。总子问题数 $O(N^2)$，单步 $O(1)$，总时间 **$O(N^2)$**。`,
        rubric: [
          String.raw`准确定义 $V[i, j]$ 及下标范围 $1 \le i \le j \le N$`,
          String.raw`给出零和递推方程与边界条件 $V[i, i] = P[i]$`,
          String.raw`指明按区间长度递增的拓扑序，并说明前缀和预处理保证单步 $O(1)$ 与总时间 $O(N^2)$`
        ],
        explanation: String.raw`对比 HW9 P1(a) 的 Max-Min 递推（需前瞻两步取 $\min\{V[i+2,j], V[i+1,j-1]\}$），利用零和博弈对称性可将其简化为仅依赖长度减 1 子问题的单步递推。`,
        topicId: "4120-w10-dp"
      },
      {
        id: "4120-short-03",
        type: "short",
        tags: ["W11 DP4 & Flows", "作业精讲"],
        difficulty: "medium",
        question: String.raw`**[算法与建模 · HW10 P1(e) & P2]** (1) 说明在已求得最大流 $f^*$ 的前提下，如何在额外 $O(|V|+|E|)$ 时间内识别所有 **bottleneck edges**（单边扩容可严格增大最大流的边）；(2) 说明如何对有向图中的顶点容量约束（每顶点至多通过 $c$ 单位流量，如 HW10 间谍逃生问题）进行流网络拆点建模。`,
        answer: String.raw`**(1) 识别全部 Bottleneck Edges（额外时间 $O(|V|+|E|)$）**：
1. 根据最大流 $f^*$ 构造残量网络 $G_{f^*}$；
2. 在 $G_{f^*}$ 上从源点 $s$ 运行 BFS/DFS，求出可达顶点集 $R_S = \{u \in V : s \leadsto u \text{ in } G_{f^*}\}$；
3. 将 $G_{f^*}$ 所有边反向得 $G_{f^*}^R$，从汇点 $t$ 运行 BFS/DFS，求出能到达 $t$ 的顶点集 $R_T = \{v \in V : v \leadsto t \text{ in } G_{f^*}\}$；
4. 遍历原图所有边 $e=(u,v)\in E$，输出全部满足 **$u \in R_S$ 且 $v \in R_T$** 的边。
**正确性**：扩大边 $e=(u,v)$ 的容量将在 $G_{f^*}$ 中恢复正向边 $(u, v)$，从而产生新的 $s\leadsto u \to v \leadsto t$ 增广路径当且仅当 $u \in R_S$ 且 $v \in R_T$。两遍图搜索加一次边扫描耗时 $O(|V|+|E|)$。

**(2) 点容量拆点建模**：
- 将每个顶点 $v \in V$ 拆分为入点 $v_{\text{in}}$ 与出点 $v_{\text{out}}$，连内部边 $(v_{\text{in}}, v_{\text{out}})$ 容量为 $c$；
- 每条原图有向边 $(u, v) \in E$ 改为 $(u_{\text{out}}, v_{\text{in}})$，容量为 $\infty$（或原边容量）；
- 超源 $S^*$ 连向每个起点**入点** $s_{i,\text{in}}$（容量 $1$），每个目标点**出点** $t_{\text{out}}$ 连向超汇 $T^*$（容量 $\infty$），确保起点与终点同样受容量 $c$ 限制。`,
        rubric: [
          String.raw`正确定义正向残量图可达集 $R_S$ 与反向残量图可达集 $R_T$，并给出充要条件 $u \in R_S \land v \in R_T$`,
          String.raw`正确拆点 $v_{\text{in}} \xrightarrow{c} v_{\text{out}}$ 并将原边映射为 $u_{\text{out}} \to v_{\text{in}}$`,
          String.raw`明确指出超源连向入点 $s_{i,\text{in}}$、出点 $t_{\text{out}}$ 连向超汇以覆盖起终点容量约束`
        ],
        explanation: String.raw`第一问考查残量网络结构与最小割族交集的等价刻画，第二问考查点约束向边容量约束的标准转化。`,
        topicId: "4120-w11-dp4-flows"
      },
      {
        id: "4120-proof-04",
        type: "proof",
        tags: ["W12 Complexity", "作业精讲", "必考证明"],
        difficulty: "hard",
        question: String.raw`**[证明题 · W12 Recitation]** 证明：**k-SPANNING TREE**（给定无向图 $G$，判定是否存在每顶点度数 $\le k$ 的生成树，其中常数 $k \ge 2$）是 NP-complete 问题。`,
        answer: String.raw`**1. 证明 $k\text{-SPANNING TREE} \in \mathbf{NP}$**：
- 证书为边子集 $T \subseteq E$。
- 验证：运行 BFS/DFS 检查 $(V, T)$ 连通且 $|T| = |V|-1$（即生成树），并检查每个顶点在 $T$ 中的度数均 $\le k$。验证耗时 $O(|V|+|E|)$，属多项式时间。

**2. 证明 $k\text{-SPANNING TREE} \in \mathbf{NP\text{-}Hard}$**：
- 当 $k = 2$ 时，所有顶点度数 $\le 2$ 的生成树恰好是一条访问全部顶点的简单路径，即已知 NP-complete 问题 ` + "`RUDRATA PATH`" + String.raw`。
- 对任意 $k > 2$，构造多项式归约 **` + "`2-SPANNING TREE`" + String.raw` $\le_p$ ` + "`k-SPANNING TREE`" + String.raw`**（已知难在左，待证难在右）：
  - 给定图 $G = (V, E)$，为 $G$ 中每个顶点 $v \in V$ 新增 $k - 2$ 个度为 $1$ 的新叶节点 $v^{(1)}, \dots, v^{(k-2)}$ 并连边 $(v, v^{(j)})$，得新图 $G'$。
  - 规模：$|V'| = (k-1)|V|$，$|E'| = |E| + (k-2)|V|$，可在多项式时间内构造。
- **双向等价证明**：
  - **($\Rightarrow$)** 若 $G$ 存在 2-生成树 $T$，将全部 $(k-2)|V|$ 条新叶边加入 $T$ 得 $T'$。$T'$ 为 $G'$ 的生成树，各原顶点度数增加 $k-2$ 故 $\le 2 + (k-2) = k$，新叶度数为 $1 \le k$，即 $T'$ 为 $G'$ 的 $k$-生成树。
  - **($\Leftarrow$)** 若 $G'$ 存在 $k$-生成树 $T'$，因每个新叶节点 $v^{(j)}$ 在 $G'$ 中仅有唯一关联边 $(v, v^{(j)})$，故所有 $(k-2)|V|$ 条新叶边必全部包含于 $T'$ 中。从而每个原顶点 $v \in V$ 已被新叶边占用 $k-2$ 个度数，在原边集 $E$ 中最多再关联 $k - (k-2) = 2$ 条边。删去所有新叶及叶边后，剩余边集 $T = T' \cap E$ 仍连通且无环，即为 $G$ 的 2-生成树。`,
        rubric: [
          String.raw`先证明属于 $\mathbf{NP}$（给出生成树证书及多项式验证过程）`,
          String.raw`指出 $2$-Spanning Tree 等价于已知 NPC 问题 Rudrata Path`,
          String.raw`归约方向正确（$2\text{-tree} \le_p k\text{-tree}$），构造为每顶点挂载 $k-2$ 个度为 1 的叶节点`,
          String.raw`双向等价论证完整，反向需说明全部叶边必属于任意生成树从而占用 $k-2$ 个度数`
        ],
        explanation: String.raw`此归约与 HW11 Problem 1（$3$-Coloring $\le_p$ $k$-Coloring 连接 $K_{k-3}$）采用相同思想：构造强制结构消耗多余的预算配额（$k-2$ 个度数或 $k-3$ 种颜色），将目标问题精确还原为已知难问题。`,
        topicId: "4120-w12-complexity"
      },
      {
        id: "4120-proof-05",
        type: "proof",
        tags: ["W13 Approximation", "必考证明"],
        difficulty: "hard",
        question: String.raw`**[证明题 · W13 Approx Slides 25–28]** 证明：若 $\mathbf{P} \neq \mathbf{NP}$，则对任意常数 $a \ge 1$，不存在多项式时间的 $a$-近似算法求解不满足三角不等式的一般 TSP 问题。`,
        answer: String.raw`**反证法（构造间隙归约 ` + "`HC`" + String.raw` $\le_p$ ` + "`a-Approx-TSP`" + String.raw`）**：
1. 假设存在常数 $a \ge 1$ 与多项式时间算法 $A$，对任意完全加权图输出总长 $\le a \cdot OPT$ 的哈密顿回路。
2. 给定任意无向图 $G = (V, E)$（$|V| = n$），欲判定其是否存在哈密顿回路（已知 NP-complete 问题 ` + "`HC`" + String.raw`）。在多项式时间内构造完全带权图 $G' = (V, E', w)$：
   - 若 $(u, v) \in E$，设 $w(u, v) = 1$；
   - 若 $(u, v) \notin E$，设 $w(u, v) = 1 + 2an$（权值编码仅需 $O(\log(an))$ 比特，输入规模为多项式）。
3. 在 $G'$ 上运行假设算法 $A$，分两种情况讨论：
   - **若 $G$ 存在 HC**：该回路在 $G'$ 中全由权 $1$ 边组成，故 $OPT(G') = n$，算法 $A$ 返回长度满足 **$A(G') \le a \cdot OPT(G') = an$**；
   - **若 $G$ 不存在 HC**：任意哈密顿回路至少包含一条非边（权 $1+2an$），故 $OPT(G') \ge (n-1)\cdot 1 + (1 + 2an) = n + 2an > 2an$，从而 **$A(G') \ge OPT(G') > 2an > an$**。
4. 由此只需判定 $A(G') \le an$ 即可在多项式时间内精确求解 NP-complete 问题 ` + "`HC`" + String.raw`，推出 $\mathbf{P} = \mathbf{NP}$，与前提矛盾。证毕。`,
        rubric: [
          String.raw`明确反证假设：存在常数 $a \ge 1$ 的多项式近似算法 $A$`,
          String.raw`正确定义完全图 $G'$ 的边权映射：$e \in E \mapsto 1$，$e \notin E \mapsto 1 + C$（其中 $C > an$，如 $C = 2an$）`,
          String.raw`严格推导有 HC 时 $A(G') \le an$ 与无 HC 时 $A(G') \ge n + C > an$ 的分离间隙`,
          String.raw`得出可在多项式时间内求解 NPC 问题 ` + "`HC`" + String.raw` 从而推出 $\mathbf{P}=\mathbf{NP}$ 矛盾`
        ],
        explanation: String.raw`只要非边惩罚常数满足 $C > (a-1)n$（如取 $C = an$ 或 $C = 2an$），即可使两种情形的区间 $[n, an]$ 与 $[n+C, \infty)$ 严格不相交。`,
        topicId: "4120-w13-coping-npc"
      }
    ],
    flashcards: [
      {
        id: "4120-fc-01",
        tags: ["W9 Greedy", "核心定理"],
        front: String.raw`叙述 MST 的 **割性质（Cut Property）** 与 **环性质（Cycle Property）**，并给出两者在边权互异时的推论。`,
        hint: "分别涉及跨越割的最小权边与任意简单环上的最大权边",
        back: String.raw`- **割性质**：设 $X$ 属于某棵 MST，$(S, V\setminus S)$ 为不穿过 $X$ 的任意割，则跨割最小权边 $e$ 加入 $X$ 后仍属于某棵 MST。证明采用交换论证：将 $e$ 加入 $T$ 形成环，环上必有另一跨割边 $e'$，以 $e$ 替 $e'$ 不增总权。
- **环性质**：任意简单环上**严格唯一最大权边**必不属于任何 MST。
- **唯一性推论**：若所有边权两两不同，则 MST 唯一；反之若存在相等边权，MST 仍可能唯一。`
      },
      {
        id: "4120-fc-02",
        tags: ["W9 Greedy", "复杂度"],
        front: String.raw`比较 **Kruskal** 与 **Prim** 算法在不同数据结构下的渐近时间复杂度。`,
        hint: "区分二进制堆、Fibonacci 堆与无堆数组实现",
        back: String.raw`- **Kruskal（按秩合并）**：排序 $O(|E|\log|E|) = O(|E|\log|V|)$，并查集操作 $O(|E|\log|V|)$，总时间 $O(|E|\log|V|)$；加路径压缩后并查集部分为 $O(|E|\log^*|V|)$，排序仍主导总耗时。
- **Prim（二进制堆）**：$O((|V|+|E|)\log|V|)$（连通图 $O(|E|\log|V|)$）。
- **Prim（Fibonacci 堆）**：$O(|E| + |V|\log|V|)$（` + "`decreaseKey`" + String.raw` 均摊 $O(1)$）。
- **Prim（数组实现）**：$O(|V|^2)$，在稠密图 $|E| = \Theta(|V|^2)$ 上优于二进制堆。`
      },
      {
        id: "4120-fc-03",
        tags: ["W9 Greedy", "数据结构"],
        front: String.raw`写出并查集 **按秩合并（Union by Rank）** 的三条不变量，并说明树高为何不超过 $\log_2 n$。`,
        hint: "涉及父子秩关系、子树规模下界与同秩节点不相交性",
        back: String.raw`1. 对任意非根节点 $x$，有 $\text{rank}(x) < \text{rank}(\pi(x))$。
2. 任意秩为 $k$ 的节点，其子树至少包含 $2^k$ 个节点（按合并过程对 $k$ 归纳可证）。
3. 任意时刻，秩为 $k$ 的节点总数至多为 $n / 2^k$（由不变量 2 与子树互不相交得出）。

由此可得最大秩（即最大树高）$k \le \lfloor \log_2 n \rfloor$，故单次 ` + "`find`" + String.raw` 耗时 $O(\log n)$。`
      },
      {
        id: "4120-fc-04",
        tags: ["W9 Greedy", "编码理论"],
        front: String.raw`写出 **Huffman 编码** 的总比特成本公式、时间复杂度、与香农熵的关系及贪心最优性要点。`,
        hint: "比较叶节点深度加权和与内部节点频率和",
        back: String.raw`- **等价成本公式**：$\text{cost}(T) = \sum_{i=1}^n f_i \cdot \text{depth}(i) = \sum_{\text{内部节点 } u} f(u)$。
- **时间复杂度**：二进制堆 $O(n \log n)$；若字符已按频率有序，使用双队列可降至 $O(n)$。
- **信息论关系**：设 $p_i = f_i / \sum f_j$，熵 $H = -\sum p_i \log_2 p_i$，则平均码长 $L_{\text{avg}}$ 满足 $H \le L_{\text{avg}} < H + 1$。
- **最优性证明**：存在最优满二叉树使两个最小频率叶节点互为最深兄弟，合并后归约至 $n-1$ 规模子问题。`
      },
      {
        id: "4120-fc-05",
        tags: ["W9 Greedy", "近似分析"],
        front: String.raw`推导 **贪心 Set Cover** 的 $\ln n$ 近似比核心不等式。`,
        hint: "追踪第 $t$ 步后的剩余未覆盖元素数 $n_t$",
        back: String.raw`设最优解使用 $k$ 个集合，第 $t$ 步开始前尚余 $n_{t-1}$ 个元素未覆盖：
1. 最优解的 $k$ 个集合能覆盖这 $n_{t-1}$ 个元素，由鸽巢原理，其中至少有一个集合覆盖至少 $n_{t-1}/k$ 个未覆盖元素。
2. 贪心算法选择覆盖最多者，因此剩余数量满足 $n_t \le n_{t-1}(1 - 1/k) \le n(1 - 1/k)^t < n \cdot e^{-t/k}$。
3. 令 $t = k \ln n$，则 $n_t < n \cdot e^{-\ln n} = 1$，因 $n_t$ 为整数故 $n_t = 0$。

因此贪心解规模至多为 $k \ln n$（更精确上界为 $k H_n$）。`
      },
      {
        id: "4120-fc-06",
        tags: ["W10 DP", "概念辨析"],
        front: String.raw`为什么 **无权最短简单路径** 具有最优子结构，而 **无权最长简单路径** 不具有？`,
        hint: "检查子问题是否共享顶点资源（子问题独立性）",
        back: String.raw`- **最短简单路径**：若 $u \leadsto w \leadsto v$ 为最短路径，则 $u \leadsto w$ 与 $w \leadsto v$ 必分别是对应端点间的最短路径；若存在公共顶点可删去环使路径更短，故无需额外互斥约束。
- **最长简单路径**：在 $4$-环 $q - r - t - s - q$ 上，$q \to r \to t$ 经 $r$ 到 $t$ 与 $r \to t$ 经 $q \to s \to t$ 不能独立合并，因为二者共享顶点 $q$ 会产生非简单路径。子问题不独立导致无最优子结构（一般图最长简单路径为 NP-hard）。`
      },
      {
        id: "4120-fc-07",
        tags: ["W10 DP", "图算法"],
        front: String.raw`对比 **DAG 最短路**、**Bellman-Ford** 与 **Floyd-Warshall** 的边权假设、状态转移与复杂度。`,
        hint: "关注源点数、负权边与负环检测机制",
        back: String.raw`- **DAG 最短路**：允许任意负权边；按拓扑序松弛，$O(|V|+|E|)$。
- **Bellman-Ford（单源）**：允许负权边，可检负环。状态 ` + "`dist(v, k)`" + String.raw` 为至多 $k$ 条边的最短路，迭代 $|V|-1$ 轮，第 $|V|$ 轮仍可松弛则存在可达负环；时间 $O(|V||E|)$。
- **Floyd-Warshall（全源）**：允许负权边但不含负环。状态 ` + "`dist(i, j, k)`" + String.raw` 仅允许中间点 $\in \{1,\dots,k\}$，转移 $\min(\text{dist}(i,j,k-1),\, \text{dist}(i,k,k-1)+\text{dist}(k,j,k-1))$；时间 $O(|V|^3)$，对角线出现负值即指示负环。`
      },
      {
        id: "4120-fc-08",
        tags: ["W10 DP", "经典模型"],
        front: String.raw`写出 **钢条切割（Rod Cutting）**、**矩阵链乘法（MCM）** 与 **文本排版（Text Justification）** 的 DP 转移与时间复杂度。`,
        hint: "区分线性前缀 DP 与区间长度递增 DP",
        back: String.raw`- **Rod Cutting**：$r(n) = \max_{1 \le i \le n} (p_i + r(n-i))$，$r(0)=0$；$n$ 个状态、每状态 $O(n)$，总计 $O(n^2)$。
- **MCM**：$C(i, j) = \min_{i \le k < j} [C(i,k) + C(k+1,j) + m_{i-1} m_k m_j]$，$C(i,i)=0$，按区间长度 $s = j-i$ 递增填表；$O(n^2)$ 状态，总计 $O(n^3)$。
- **Text Justification**：` + "`DP[i]`" + String.raw` $= \min_{i+1 \le j \le n} [\text{badness}(i,j) + \text{DP}[j]]$，` + "`DP[n]=0`" + String.raw`，后缀逆序求解；总计 $O(n^2)$。`
      },
      {
        id: "4120-fc-09",
        tags: ["W10 DP", "序列模型"],
        front: String.raw`写出 **编辑距离（Edit Distance）** 与 **最长公共子序列（LCS）** 的状态转移方程，以及两者的定量关系。`,
        hint: "在允许插入与删除操作时，两者如何互相转换",
        back: String.raw`- **Edit Distance**：$E(i,j) = \min\{E(i-1,j)+1,\, E(i,j-1)+1,\, E(i-1,j-1)+\text{diff}(i,j)\}$，边界 $E(i,0)=i, E(0,j)=j$，时间 $O(mn)$。
- **LCS**：若 $x_i = y_j$ 则 $L(i,j) = 1 + L(i-1,j-1)$；否则 $\max(L(i-1,j), L(i,j-1))$，时间 $O(mn)$。
- **关系**：当编辑操作仅允许插入与删除（禁止零成本外的替换，或替换代价设为 $2$）时，$d_{\text{ins/del}}(x,y) = m + n - 2\cdot \text{LCS}(x,y)$。`
      },
      {
        id: "4120-fc-10",
        tags: ["W10 DP", "作业精讲"],
        front: String.raw`汇总 **HW9 四道必考 DP 题** 的核心状态定义与时间复杂度。`,
        hint: "旅馆停靠、连续最大子数组、最小硬币找零、矩阵链扩展",
        back: String.raw`1. **旅馆停靠（DPV 6.2）**：$P(j) = \min_{0 \le i < j} [P(i) + (200 - (a_j - a_i))^2]$，总时间 $O(n^2)$。
2. **连续最大子数组（DPV 6.1）**：$S(i) = \max(a_i, a_i + S(i-1))$，答案为 $\max(0, \max_i S(i))$，总时间 $O(n)$。
3. **最小硬币找零（无限制）**：$C(v) = 1 + \min_{x_i \le v} C(v - x_i)$，$C(0) = 0$，总时间 $O(nv)$（伪多项式）。
4. **矩阵链加权变体**：沿用区间 DP $C(i,j)$ 按区间长度递增枚举分割点 $k$，总时间 $O(n^3)$。`
      },
      {
        id: "4120-fc-11",
        tags: ["W10 DP", "图上 DP"],
        front: String.raw`对比 **树上最大独立集（Tree IS）** 与 **状压 DP 求解 TSP（Held-Karp）** 的状态空间与时间复杂度。`,
        hint: "分别涉及树形自底向上后序遍历与子集位掩码",
        back: String.raw`- **树上最大独立集**：$I(u) = \max\big\{1 + \sum_{w \in \text{grandchildren}(u)} I(w),\; \sum_{v \in \text{children}(u)} I(v)\big\}$（按深度降序或后序遍历计算）。因每个节点仅被父节点与祖父节点各访问一次，总时间 $O(|V|)$。
- **TSP 状压 DP**：$C(S, j) = \min_{i \in S\setminus\{j\}} [C(S\setminus\{j\}, i) + d_{ij}]$，其中 $1 \in S \subseteq \{1,\dots,n\}$，按 $|S|$ 递增填表。共 $O(n 2^n)$ 个状态，每状态 $O(n)$ 转移，总时间 $O(n^2 2^n)$，空间 $O(n 2^n)$。`
      },
      {
        id: "4120-fc-12",
        tags: ["W11 DP4", "伪多项式"],
        front: String.raw`写出 **0/1 背包** 两种 DP 维度（按容量 vs 按价值）以及 **完全背包** 的复杂度，并解释为何 $O(nW)$ 不是多项式时间。`,
        hint: String.raw`结合输入比特长度 $O(\log W)$ 进行比较`,
        back: String.raw`- **0/1 背包（按容量）**：$K(w, j) = \max(K(w, j-1),\, K(w-w_j, j-1)+v_j)$，时间 $O(nW)$。
- **0/1 背包（按价值 / Min-Size）**：$S(i, v) = \min(S(i-1, v),\, w_i + S(i-1, v-v_i))$，时间 $O(n \cdot n v_{\max}) = O(n^2 v_{\max})$，是 Knapsack FPTAS 的基础。
- **完全背包（可重复选取）**：一维转移 $K(w) = \max_{i:\, w_i \le w}(K(w-w_i) + v_i)$，时间 $O(nW)$。
- **伪多项式本质**：容量 $W$ 的二进制编码长度为 $b = \lceil \log_2(W+1) \rceil$，故 $W = \Theta(2^b)$，因此 $O(nW) = O(n \cdot 2^b)$ 关于输入比特长度是指数级的。`
      },
      {
        id: "4120-fc-13",
        tags: ["W11 DP4", "状态压缩"],
        front: String.raw`给出 **Balanced Partition**（将正整数数组划分为两子集使总和差最小）归约至单子集 Subset Sum 的严格推导。`,
        hint: "利用 $S_1 + S_2 = T$ 消去第二个子集和",
        back: String.raw`设所有正整数总和为 $T = \sum_{i=1}^n a_i$，任意划分满足 $S_1 + S_2 = T$，故 $|S_1 - S_2| = |T - 2S_1|$。
- 因此最小化 $|S_1 - S_2|$ 等价于寻找不超过 $\lfloor T/2 \rfloor$ 的最大可达子集和 $S_1^*$。
- 令布尔状态 $P(i, s)$ 表示前 $i$ 个数能否凑出和 $s$（$0 \le s \le \lfloor T/2 \rfloor$），转移：$P(i,s) = P(i-1,s) \lor P(i-1, s-a_i)$。
- 最小差值为 $T - 2\cdot \max\{s \le \lfloor T/2 \rfloor : P(n, s) = \text{True}\}$，时间复杂度 $O(nT)$（伪多项式）。`
      },
      {
        id: "4120-fc-14",
        tags: ["W11 Network Flows", "基础定义"],
        front: String.raw`写出残差网络 $G_f$ 的边容量规则、**割容量** $\text{cap}(L, R)$ 与 **穿割净流量** $f(L, R)$ 的精确定义。`,
        hint: String.raw`注意割容量仅计单向 $L \to R$，净流量需减去反向 $R \to L$`,
        back: String.raw`- **残差网络 $G_f$**：对原边 $(u, v) \in E$，若 $f(u,v) < c(u,v)$ 则加正向残差边 $(u,v)$ 容量 $c(u,v)-f(u,v)$；若 $f(u,v) > 0$ 则加反向残差边 $(v,u)$ 容量 $f(u,v)$（允许撤回流量）。
- **割容量**：$\text{cap}(L, R) = \sum_{u \in L, v \in R} c(u, v)$（不计 $R \to L$ 边容量）。
- **穿割净流量**：$|f| = f(L, R) = \sum_{u \in L, v \in R} f(u, v) - \sum_{v \in R, u \in L} f(v, u) \le \text{cap}(L, R)$。`
      },
      {
        id: "4120-fc-15",
        tags: ["W11 Network Flows", "核心定理"],
        front: String.raw`叙述 **Max-Flow Min-Cut 定理** 的三条等价条件，并说明如何由终止流 $f^*$ 构造最小割 $(L, R)$。`,
        hint: "利用 $G_{f^*}$ 中从 $s$ 出发的可达顶点集",
        back: String.raw`**三条等价命题**：(1) $f$ 为最大流；(2) 残差网络 $G_f$ 中不存在 $s \leadsto t$ 增广路径；(3) 存在 $s$-$t$ 割 $(L, R)$ 使得 $|f| = \text{cap}(L, R)$。

**最小割构造**：在终止残差图 $G_{f^*}$ 上从 $s$ 运行 BFS/DFS，令 $L$ 为 $s$ 可达顶点集，$R = V \setminus L$（必有 $t \in R$）。
- 对所有 $(u,v) \in L \times R$，必满载 $f^*(u,v) = c(u,v)$（否则残差正向边使 $v \in L$）；
- 对所有 $(v,u) \in R \times L$，必为零流 $f^*(v,u) = 0$（否则残差反向边使 $v \in L$）。
故 $|f^*| = \text{cap}(L, R)$，$(L, R)$ 为最小割。`
      },
      {
        id: "4120-fc-16",
        tags: ["W11 Network Flows", "建模与边界"],
        front: String.raw`写出 **瓶颈边判定条件**（HW10 P1）、**顶点容量拆点法** 以及 **FF / EK / Dinic** 复杂度对比。`,
        hint: "区分 $R_S$（正向残差可达）与 $R_T$（反向到达 $T$ 可达）",
        back: String.raw`- **瓶颈边（HW10 P1）**：最大流 $f^*$ 中，$e = (u, v)$ 增加容量能严格增大最大流，当且仅当在 $G_{f^*}$ 中 $u \in R_S$（$S$ 可达）且 $v \in R_T$（可达 $T$），且此时 $e$ 必满载。
- **顶点容量拆点**：将带容量 $c(v)$ 的顶点 $v$ 拆为 $v_{\text{in}} \xrightarrow{c(v)} v_{\text{out}}$，所有入边连向 $v_{\text{in}}$，所有出边发自 $v_{\text{out}}$。
- **算法复杂度**：Ford-Fulkerson 为 $O(|E|\cdot |f^*|)$（整数容量保证终止与整性定理；无理容量可能不终止且不收敛至最大流）；` + "`[选学]`" + String.raw` Edmonds-Karp（BFS 最短增广路）为 $O(|V||E|^2)$；` + "`[选学]`" + String.raw` Dinic（层次图 + 阻塞流）为 $O(|V|^2|E|)$。`
      },
      {
        id: "4120-fc-17",
        tags: ["W12 Complexity", "核心定义"],
        front: String.raw`严格区分 **$\mathbf{P}$**、**$\mathbf{NP}$**、**$\mathbf{co\text{-}NP}$**、**$\mathbf{NP\text{-}Hard}$** 与 **$\mathbf{NP\text{-}Complete}$**，并指出停机问题属于哪几类。`,
        hint: String.raw`注意 $\mathbf{co\text{-}NP}$ 并非 $\mathbf{NP}$ 的集合补`,
        back: String.raw`- **$\mathbf{P}$**：存在确定性多项式时间算法判定的决策问题类。
- **$\mathbf{NP}$**：YES 实例存在多项式长度证书且可在多项式时间内验证的决策问题类。
- **$\mathbf{co\text{-}NP}$**：补语言属于 $\mathbf{NP}$ 的决策问题类（NO 实例存在多项式可验证反例）；$\mathbf{P} \subseteq \mathbf{NP} \cap \mathbf{co\text{-}NP}$。
- **$\mathbf{NP\text{-}Hard}$**：任意 $X \in \mathbf{NP}$ 满足 $X \le_p L$（不要求 $L \in \mathbf{NP}$，甚至可不可判定，如停机问题 ` + "`HALTING`" + String.raw` $\in \mathbf{NP\text{-}Hard} \setminus \mathbf{NP}$）。
- **$\mathbf{NP\text{-}Complete}$**：$L \in \mathbf{NP} \cap \mathbf{NP\text{-}Hard}$。`
      },
      {
        id: "4120-fc-18",
        tags: ["W12 Complexity", "归约规则"],
        front: String.raw`写出多项式时间归约 **$A \le_p B$** 的方向含义与证明问题 $Y$ 是 **NP-Complete** 的两步标准流程。`,
        hint: "将已知难问题放于左侧，待证问题放于右侧",
        back: String.raw`- **归约方向**：$A \le_p B$ 意为“$A$ 不比 $B$ 更难”，存在多项式时间变换 $f$ 满足 $x \in A \iff f(x) \in B$。若 $B \in \mathbf{P}$ 则 $A \in \mathbf{P}$；若 $A$ 为 NP-Hard 则 $B$ 必为 NP-Hard。
- **证明 $Y \in \mathbf{NPC}$ 两步法**：
  1. 证明 $Y \in \mathbf{NP}$：明确证书格式、长度多项式上界及多项式时间验证过程；
  2. 证明 $Y \in \mathbf{NP\text{-}Hard}$：选定已知 NPC 问题 $X$，构造多项式变换 $X \le_p Y$，并双向证明 $x$ 是 $X$ 的 YES 实例 $\iff f(x)$ 是 $Y$ 的 YES 实例。`
      },
      {
        id: "4120-fc-19",
        tags: ["W12 Complexity", "归约图谱"],
        front: String.raw`写出逻辑与图论四大经典归约的核心构造：**` + "`3-SAT`" + String.raw` $\to$ ` + "`IS`" + String.raw`**、**` + "`IS`" + String.raw` $\leftrightarrow$ ` + "`VC`" + String.raw` / ` + "`CLIQUE`" + String.raw`** 与 **` + "`3-COLOR`" + String.raw` $\to$ ` + "`k-COLOR`" + String.raw`**。`,
        hint: "回忆子句三角形、补集/补图等价以及附加完全图 $K_{k-3}$",
        back: String.raw`1. **` + "`3-SAT`" + String.raw` $\le_p$ ` + "`IS`" + String.raw`**：每个子句造 3 节点三角形（强制每子句至多选 1 个文字），互补文字 $x$ 与 $\bar{x}$ 间连冲突边（保证赋值一致），目标大小 $g = m$（子句数）。
2. **` + "`IS`" + String.raw` $\le_p$ ` + "`VC`" + String.raw`**：$S$ 是独立集 $\iff V \setminus S$ 是顶点覆盖，阈值映射 $g' = |V| - g$。
3. **` + "`IS`" + String.raw` $\le_p$ ` + "`CLIQUE`" + String.raw`**：$S$ 是原图 $G$ 的独立集 $\iff S$ 是补图 $\bar{G}$ 的团，阈值 $g$ 不变。
4. **` + "`3-COLOR`" + String.raw` $\le_p$ ` + "`k-COLOR`" + String.raw`（HW11 P1）**：新增完全图 $K_{k-3}$ 并向原图 $G$ 所有顶点全连接，强制消耗 $k-3$ 种互异颜色。`
      },
      {
        id: "4120-fc-20",
        tags: ["W12 Complexity", "归约图谱"],
        front: String.raw`写出路径与数值归约的核心构造：**` + "`DHC`" + String.raw` $\to$ ` + "`UHC`" + String.raw`**、**` + "`HC`" + String.raw` $\to$ ` + "`TSP`" + String.raw`**、**` + "`ZOE`" + String.raw` $\to$ ` + "`SUBSET SUM`" + String.raw`** 与 **` + "`2-TREE`" + String.raw` $\to$ ` + "`k-TREE`" + String.raw`**。`,
        hint: "三点拆点、权值 $1/2$、$n+1$ 进制防进位、挂载 $k-2$ 叶节点",
        back: String.raw`1. **` + "`DHC`" + String.raw` $\le_p$ ` + "`UHC`" + String.raw`**：每顶点拆为 $v_{\text{in}} - v_{\text{mid}} - v_{\text{out}}$，原向边 $u \to v$ 连无向边 $(u_{\text{out}}, v_{\text{in}})$。
2. **` + "`HC`" + String.raw` $\le_p$ ` + "`TSP`" + String.raw`**：原边权 $1$，非边权 $2$，预算 $b = n$（满足三角不等式，故 Metric TSP 亦 NP-Complete）。
3. **` + "`ZOE`" + String.raw` $\le_p$ ` + "`SUBSET SUM`" + String.raw`**：将 $m \times n$ 矩阵每列视为 $m$ 位 **$(n+1)$ 进制数**（消除各行相加进位），目标和 $t = (1,1,\dots,1)_{n+1}$。
4. **` + "`2-TREE`" + String.raw` $\le_p$ ` + "`k-TREE`" + String.raw`**：给每顶点挂载 $k-2$ 个度为 1 的新叶节点，叶边必入生成树并消耗 $k-2$ 度数配额。`
      },
      {
        id: "4120-fc-21",
        tags: ["W13 Coping", "精确搜索"],
        front: String.raw`总结 **SAT 回溯（Backtracking）** 的两种剪枝与分支优先规则，以及 **TSP 分支限界（Branch-and-Bound）** 的 MST 下界公式。`,
        hint: "单元子句优先，分支限界需保证下界函数绝不高估真值",
        back: String.raw`- **SAT 回溯（DPV §9.1.1）**：
  1. 含空子句 $\Rightarrow$ 立即剪枝（不可满足）；无子句 $\Rightarrow$ 返回已找到满足解；
  2. **优先分支单元子句**（仅含 1 个文字，强制取真以触发单位传播），无单元子句时任选变量分支。
- **TSP 分支限界下界**：对已选前缀路径 $P = (a \leadsto b)$，令 $S' = V \setminus P$ 为剩余顶点集：
  $\text{LB}(P) = \text{len}(P) + \min_{u \in S'} d(a, u) + \min_{v \in S'} d(b, v) + \text{MST}(S')$。
  因剩余合法补全构成 $S'$ 的一棵生成树加两条端点连接边，故 $\text{LB}(P)$ 为严格下界，当 $\text{LB}(P) \ge \text{best\_so\_far}$ 时安全剪枝。`
      },
      {
        id: "4120-fc-22",
        tags: ["W13 Approximation", "2-近似分析"],
        front: String.raw`汇总 **Vertex Cover 2-近似**、**Metric TSP 2-近似** 与 **Bin Packing First-Fit 2-近似** 所依赖的最优解下界，并说明贪心最大度 VC 的反例。`,
        hint: "近似比证明的核心在于建立 $OPT$ 的可计算下界",
        back: String.raw`- **Vertex Cover（极大匹配法）**：选极大匹配 $M$ 的全部端点 $C$，$|C| = 2|M|$；任一顶点覆盖每条匹配边至少占 1 端点，故 $OPT \ge |M|$，得 $|C| \le 2\cdot OPT$。反例：二分图左侧 $k$ 点与右侧分组（度 $\lfloor k/i \rfloor$）使贪心最大度算法近似比退化至 $\Omega(\log n)$。
- **Metric TSP（MST 翻倍 + 捷径）**：$OPT \ge \text{MST}(G)$；欧拉回路总长 $2\cdot \text{MST}(G)$；由三角不等式跳过已访顶点不增长度，故 $\text{Tour} \le 2\cdot \text{MST}(G) \le 2\cdot OPT$。
- **Bin Packing（First-Fit）**：至多 1 个箱子半满以下，故 $\lceil \text{FF}/2 \rceil \le \sum s_i \le OPT$，得 $\text{FF} \le 2\cdot OPT$。`
      },
      {
        id: "4120-fc-23",
        tags: ["W13 Approximation", "分类体系"],
        front: String.raw`区分 **PTAS** 与 **FPTAS**，写出 **Knapsack FPTAS** 的缩放因子与复杂度，并说明为何一般 TSP 无常数近似。`,
        hint: String.raw`关注 $1/\varepsilon$ 出现在多项式底数还是指数上`,
        back: String.raw`- **PTAS**：对任意固定 $\varepsilon > 0$，复杂度关于 $n$ 多项式，但关于 $1/\varepsilon$ 可指数（如 $O(n^{1/\varepsilon})$）。
- **FPTAS**：复杂度同时关于 $n$ 与 $1/\varepsilon$ 多项式（如 Knapsack FPTAS 缩放价值 $v_i' = \lfloor v_i / K \rfloor$，取 $K = \varepsilon v_{\max} / n$，结合按价值 DP 得时间 $O(n^3 / \varepsilon)$，误差 $\le \varepsilon \cdot OPT$）。
- **一般 TSP 不可近似性**：若 $\mathbf{P} \neq \mathbf{NP}$，通过 ` + "`HC`" + String.raw` $\le_p$ ` + "`a-Approx-TSP`" + String.raw`（原边权 $1$，非边权 $1+2an$），对任意常数 $a \ge 1$ 不存在多项式 $a$-近似算法。`
      },
      {
        id: "4120-fc-24",
        tags: ["W13 Coping", "选学"],
        front: String.raw`**[选学对比]** 简述 **Christofides 1.5-近似算法**、**TSP 2-opt 局部搜索** 与 **模拟退火（Simulated Annealing）** 的关键机制。`,
        hint: "注意 Christofides 在本课明确标注为 Optional",
        back: String.raw`- **Christofides 1.5-近似（Metric TSP，选学）**：求 MST $T$（$\le OPT$） $\to$ 收集 $T$ 中奇度顶点集 $O$（必为偶数个） $\to$ 求 $O$ 上最小权完美匹配 $M$（可证 $w(M) \le \frac{1}{2} OPT$） $\to$ 合并 $T \cup M$ 得欧拉图并取捷径，总长 $\le 1.5\cdot OPT$。
- **2-opt 局部搜索**：每次移除 2 条非相邻边 $(a,b), (c,d)$ 并重连为 $(a,c), (b,d)$（翻转中间段）直至无改进，易陷入局部最优。
- **模拟退火（SA）**：以概率 $\exp(-\Delta / T)$ 接受劣化移动（$\Delta = \text{cost}(s') - \text{cost}(s) > 0$），温度 $T$ 随迭代降温，高温探索、低温收敛。`
      }
    ],
    cheatSheet: {
      title: "CSC4120 闭卷核心速查表（Week 9–13）",
      subtitle: "Final Exam: Fri Dec 25, 2026 · 08:30–11:30 · 严格闭卷（仅允许无编程计算器）· 范围严格限定 Week 9–13",
      printTip: "本表仅供考前复习与模拟自测记忆使用，严禁带入闭卷考场。建议先独立默写各表关键项，再对照本页核查遗漏。",
      sections: [
        {
          title: "一、Week 9–13 核心算法时间复杂度与适用前提总表",
          badge: "闭卷必背",
          table: {
            headers: ["算法 / 问题", "渐近时间复杂度", "关键数据结构 / 状态", "前提条件与边界说明"],
            rows: [
              [
                "Kruskal MST",
                String.raw`$O(|E|\log|V|)$`,
                "按权排序 + Union-Find（按秩合并）",
                String.raw`连通无向带权图；路径压缩使并查集降至 $O(|E|\log^*|V|)$，排序仍主导`
              ],
              [
                "Prim MST",
                String.raw`$O((|V|+|E|)\log|V|)$ / $O(|E|+|V|\log|V|)$`,
                "二进制堆 / Fibonacci 堆",
                String.raw`稠密图数组版 $O(|V|^2)$；需连通无向图，允许负权边`
              ],
              [
                "Huffman Coding",
                String.raw`$O(n\log n)$`,
                "最小堆（已排序时双队列 $O(n)$）",
                "最优前缀码；仅适用于已知固定符号频率的无损压缩"
              ],
              [
                "Greedy Set Cover",
                String.raw`$O\big(|U|\sum |S_i|\big)$`,
                "每步选覆盖最多未覆盖元素的集合",
                String.raw`近似比 $\ln |U|$（精确 $H_{|U|}$）；不可在多项式时间优于 $(1-o(1))\ln n$`
              ],
              [
                "DAG 最短路",
                String.raw`$O(|V|+|E|)$`,
                "拓扑排序 + 按序松弛",
                "必须无有向环；允许任意负权边"
              ],
              [
                "Bellman-Ford",
                String.raw`$O(|V||E|)$`,
                String.raw`$\text{dist}(v, k)$ 迭代 $|V|-1$ 轮`,
                String.raw`单源最短路；允许负权边；第 $|V|$ 轮仍可松弛等价于存在可达负环`
              ],
              [
                "Floyd-Warshall",
                String.raw`$O(|V|^3)$`,
                String.raw`$\text{dist}(i, j, k)$ 仅经 $\{1,\dots,k\}$`,
                "全源最短路；允许负权边但无负环（对角线出现负值即指示负环）"
              ],
              [
                "LIS / Edit Dist / LCS",
                String.raw`$O(n^2)$ / $O(mn)$ / $O(mn)$`,
                "一维前缀 DAG / 二维前缀表",
                String.raw`LIS 结合二分可优化至 $O(n\log n)$；Edit Dist 与 LCS 空间可压缩至 $O(\min(m,n))$`
              ],
              [
                "MCM / 区间 DP",
                String.raw`$O(n^3)$`,
                String.raw`$C(i, j)$ 按区间长度 $s=j-i$ 递增`,
                String.raw`枚举分割点 $i \le k < j$；空间 $O(n^2)$`
              ],
              [
                "树上最大独立集",
                String.raw`$O(|V|)$`,
                String.raw`$I(u)$ 比较选 $u$（加孙辈）与不选 $u$（加子女）`,
                "仅限于树结构；一般图独立集为 NP-Complete"
              ],
              [
                "TSP 状压 DP",
                String.raw`$O(n^2 2^n)$`,
                String.raw`$C(S, j)$，按 $|S|$ 递增`,
                String.raw`空间 $O(n 2^n)$；精确求解，优于暴力枚举 $(n-1)!$`
              ],
              [
                "0/1 与完全背包",
                String.raw`$O(nW)$ 或 $O(n^2 v_{\max})$`,
                "按容量 $K(w,j)$ 或按价值 $S(i,v)$",
                String.raw`伪多项式时间（关于 $\log W$ 指数级）；0/1 背包判定版为弱 NP-Complete`
              ],
              [
                "Ford-Fulkerson",
                String.raw`$O(|E|\cdot |f^*|)$`,
                "残差网络 $G_f$ + 任意增广路径",
                "伪多项式；整数容量保证终止及整数最优流；无理容量可能不终止"
              ],
              [
                String.raw`Edmonds-Karp [选学]`,
                String.raw`$O(|V||E|^2)$`,
                "残差网络上以 BFS 选最少边数增广路",
                "强多项式时间；实数容量亦保证有限步终止"
              ],
              [
                String.raw`Dinic [选学]`,
                String.raw`$O(|V|^2|E|)$`,
                "BFS 层次图 + DFS 阻塞流",
                String.raw`单位容量网络可达 $O(\min(|V|^{2/3}, |E|^{1/2})|E|)$，二分图匹配 $O(|E|\sqrt{|V|})$`
              ],
              [
                "Knapsack FPTAS",
                String.raw`$O(n^3 / \varepsilon)$`,
                String.raw`缩放 $v_i' = \lfloor v_i / (\varepsilon v_{\max}/n) \rfloor$ + 按价值 DP`,
                String.raw`返回解价值 $\ge (1-\varepsilon)\cdot OPT$；对 $n$ 与 $1/\varepsilon$ 均为多项式`
              ]
            ]
          }
        },
        {
          title: "二、Week 9 贪心算法核心定理与经典反例",
          badge: "W9 必考",
          items: [
            {
              label: "Cut Property",
              value: String.raw`$X \subseteq T^*$，$(S, V\setminus S)$ 不穿 $X$，则跨割最轻边 $e$ 满足 $X \cup \{e\} \subseteq T'$（某棵 MST）。`,
              note: "证明核心：加入 $e$ 成环，替换环上另一跨割边 $e'$，总权不增。"
            },
            {
              label: "Cycle Property",
              value: String.raw`任意简单环上的**严格唯一最大权边**必不属于任何 MST。`,
              note: "注意：边权不唯一时，最大权边并列者之一仍可能出现在某棵 MST 中。"
            },
            {
              label: "MST 唯一性",
              value: String.raw`边权两两不同 $\implies$ MST 唯一；逆命题不成立（等权边位于不同割或必选桥边时仍可唯一）。`
            },
            {
              label: "Union by Rank",
              value: String.raw`$\text{rank}(x) < \text{rank}(\pi(x))$；秩 $k$ 子树规模 $\ge 2^k$；秩 $k$ 节点数 $\le n/2^k$；最大树高 $\le \lfloor \log_2 n \rfloor$。`
            },
            {
              label: "Huffman 编码",
              value: String.raw`$\text{cost}(T) = \sum f_i \cdot \text{depth}(i) = \sum_{u \text{ 内部}} f(u)$；最小两频叶互为最深兄弟。`,
              note: String.raw`信息论下界：$H \le L_{\text{avg}} < H + 1$。注：DPV §5.3 Horn Formulas 本学期不考。`
            },
            {
              label: "Greedy Set Cover",
              value: String.raw`$n_t \le n(1 - 1/k)^t < n e^{-t/k} \implies t \le k \ln n$。`
            }
          ]
        },
        {
          title: "三、Week 10–11 十大 DP 状态转移与求解顺序",
          badge: "W10–W11 必考",
          items: [
            {
              label: "LIS",
              value: String.raw`$L(j) = 1 + \max\{L(i) : i < j,\, a_i < a_j\}$（无前驱则取 $1$），拓扑序 $j = 1 \dots n$，$O(n^2)$。`
            },
            {
              label: "Edit Distance",
              value: String.raw`$E(i,j) = \min\{E(i-1,j)+1,\, E(i,j-1)+1,\, E(i-1,j-1)+\text{diff}(i,j)\}$，$O(mn)$。`
            },
            {
              label: "0/1 Knapsack（容量）",
              value: String.raw`$K(w, j) = \max\{K(w, j-1),\, K(w-w_j, j-1)+v_j\}$（$w_j \le w$），$O(nW)$。`
            },
            {
              label: "0/1 Knapsack（价值）",
              value: String.raw`$S(i, v) = \min\{S(i-1, v),\, w_i + S(i-1, v-v_i)\}$，$O(n^2 v_{\max})$。`
            },
            {
              label: "Unbounded Knapsack",
              value: String.raw`$K(w) = \max_{i: w_i \le w}\{K(w - w_i) + v_i\}$，$O(nW)$。`
            },
            {
              label: "Balanced Partition",
              value: String.raw`$P(i, s) = P(i-1, s) \lor P(i-1, s-a_i)$（$0 \le s \le \lfloor T/2 \rfloor$），最优差 $T - 2s^*$，$O(nT)$。`
            },
            {
              label: "MCM（矩阵链）",
              value: String.raw`$C(i, j) = \min_{i \le k < j}\{C(i,k) + C(k+1,j) + m_{i-1}m_km_j\}$，按 $j-i$ 递增，$O(n^3)$。`
            },
            {
              label: "Floyd-Warshall",
              value: String.raw`$\text{dist}(i,j,k) = \min\{\text{dist}(i,j,k-1),\, \text{dist}(i,k,k-1)+\text{dist}(k,j,k-1)\}$，$O(|V|^3)$。`
            },
            {
              label: "Tree Independent Set",
              value: String.raw`$I(u) = \max\{1 + \sum_{w \in \text{grand}(u)} I(w),\, \sum_{v \in \text{child}(u)} I(v)\}$，自底向上 $O(|V|)$。`
            },
            {
              label: "Held-Karp TSP",
              value: String.raw`$C(S, j) = \min_{i \in S\setminus\{j\}}\{C(S\setminus\{j\}, i) + d_{ij}\}$（$1 \in S$），按 $|S|$ 递增，$O(n^2 2^n)$。`
            }
          ]
        },
        {
          title: "四、Week 11 网络流定理与标准建模归约",
          badge: "W11 必考",
          bullets: [
            String.raw`**三大可行流约束**：容量限制 $0 \le f(e) \le c(e)$；非源汇流守恒 $\sum f_{\text{in}}(v) = \sum f_{\text{out}}(v)$；总流量 $|f| = f_{\text{out}}(s) - f_{\text{in}}(s)$。`,
            String.raw`**穿割恒等式与弱对偶**：对任意可行流 $f$ 与任意 $s$-$t$ 割 $(L, R)$，有 $|f| = f(L \to R) - f(R \to L) \le \text{cap}(L, R)$；反向边 $R \to L$ 容量不计入 $\text{cap}(L, R)$。`,
            String.raw`**最大流最小割定理**：$f$ 最大 $\iff$ $G_f$ 无 $s \leadsto t$ 增广路 $\iff$ 存在割 $(L, R)$ 使 $|f| = \text{cap}(L, R)$（取 $L = \{v : G_f \text{ 中 } s \leadsto v \text{ 可达}\}$）。`,
            String.raw`**整性定理（Integrality Theorem）**：若所有边容量为整数，Ford-Fulkerson 必在至多 $|f^*|$ 轮终止，且输出整数最大流（注意：最小割与最大流均不唯一，非整数流也可作为最大流存在）。`,
            String.raw`**瓶颈边判定（HW10 P1）**：$e = (u, v)$ 扩容可增大最大流 $\iff$ 在 $G_{f^*}$ 中 $u \in R_S$ 且 $v \in R_T$；三点串联图 $S \xrightarrow{1} A \xrightarrow{1} T$ 无任何瓶颈边。`,
            String.raw`**五大标准网络流转化**：(1) 多源多汇 $\to$ 超级源 $S^*$ 与超级汇 $T^*$（边容量 $\infty$）；(2) 无向边 $\to$ 双向对称有向边；(3) 顶点容量 $\to$ 拆点 $v_{\text{in}} \xrightarrow{c(v)} v_{\text{out}}$；(4) 二分图最大匹配 $\to$ $S \to L \to R \to T$ 全单位容量 $1$；(5) 边不相交路径 $\to$ 所有边容量设为 $1$（顶点不相交则结合拆点容量 $1$）。`
          ]
        },
        {
          title: "五、Week 12 NP-完全归约图谱与方向准则",
          badge: "W12 必考",
          bullets: [
            String.raw`**归约方向准则**：$A \le_p B$ 表示已知难问题 $A$ 在左、待证难问题 $B$ 在右；若 $B \in \mathbf{P}$ 则 $A \in \mathbf{P}$；反向归约 $B \le_p A$ 无法证明 $B$ 是 NP-Hard。`,
            String.raw`**Cook-Levin 与主干归约链**：` + "`CIRCUIT-SAT`" + String.raw` $\le_p$ ` + "`SAT`" + String.raw` $\le_p$ ` + "`3-SAT`" + String.raw`（拆长子句引入辅助变量）。`,
            String.raw`**图论子集分支**：` + "`3-SAT`" + String.raw` $\le_p$ ` + "`IS`" + String.raw`（子句三角形 + 互补冲突边）$\le_p$ ` + "`VC`" + String.raw`（$V\setminus S$ 补集）$\le_p$ ` + "`SET COVER`" + String.raw`（边为全集，顶点关联边集为子集）；` + "`IS`" + String.raw` $\le_p$ ` + "`CLIQUE`" + String.raw`（补图 $\bar{G}$）。`,
            String.raw`**着色分支**：` + "`3-SAT`" + String.raw` $\le_p$ ` + "`3-COLOR`" + String.raw`（基底三色三角形 $T, F, B$ + 文字对 + OR 逻辑部件）$\le_p$ ` + "`k-COLOR`" + String.raw`（附接完全图 $K_{k-3}$ 并全连原图）。`,
            String.raw`**路径与 TSP 分支**：` + "`3-SAT`" + String.raw` $\le_p$ ` + "`DHC`" + String.raw` $\le_p$ ` + "`UHC`" + String.raw`（三点拆点 $v_{\text{in}}-v_{\text{mid}}-v_{\text{out}}$）$\le_p$ ` + "`TSP`" + String.raw`（原边权 $1$，非边权 $2$，预算 $n$）；` + "`UHC`" + String.raw` $\le_p$ ` + "`RUDRATA PATH`" + String.raw` $=$ ` + "`2-SPANNING TREE`" + String.raw` $\le_p$ ` + "`k-SPANNING TREE`" + String.raw`（挂载 $k-2$ 叶节点）。`,
            String.raw`**代数与数值分支**：` + "`3-SAT`" + String.raw` $\le_p$ ` + "`ZOE`" + String.raw`（$x_i + \bar{x}_i = 1$ 及松弛变量化子句不等式为等式）$\le_p$ ` + "`SUBSET SUM`" + String.raw`（$(n+1)$ 进制编码消进位）$\le_p$ ` + "`PARTITION`" + String.raw` $\le_p$ ` + "`0/1 KNAPSACK`" + String.raw`；` + "`ZOE`" + String.raw` $\le_p$ ` + "`ILP`" + String.raw`。`,
            String.raw`**经典多项式可解对照（非 NPC）**：` + "`2-SAT`" + String.raw`（SCC $O(V+E)$）、` + "`2-COLOR`" + String.raw`（BFS $O(V+E)$）、` + "`Eulerian Cycle`" + String.raw`（全偶度）、` + "`Minimum Spanning Tree`" + String.raw`、` + "`Shortest Path`" + String.raw`、` + "`Max Flow`" + String.raw`、` + "`Linear Programming (LP)`" + String.raw`。`
          ]
        },
        {
          title: "六、Week 13 精确搜索、近似比证明与局部搜索",
          badge: "W13 必考",
          items: [
            {
              label: "SAT 回溯",
              value: String.raw`空子句剪枝；无子句返回成功；**优先选单元子句分支**（单位传播）。`
            },
            {
              label: "TSP 分支限界",
              value: String.raw`$\text{LB}(P) = \text{len}(P) + \min_{u \in S'} d(a,u) + \min_{v \in S'} d(b,v) + \text{MST}(S')$；若 $\text{LB}(P) \ge \text{best}$ 则剪枝。`
            },
            {
              label: "Vertex Cover 2-近似",
              value: String.raw`取极大匹配 $M$ 的全部端点，$|C| = 2|M| \le 2\cdot OPT$；**反例**：贪心最大度算法仅为 $O(\log n)$-近似。`
            },
            {
              label: "Metric TSP 2-近似",
              value: String.raw`求 MST $T \to$ 边翻倍得欧拉回路 $\to$ 依三角不等式捷径去重，$\text{Tour} \le 2\cdot \text{MST} \le 2\cdot OPT$。`
            },
            {
              label: "一般 TSP 不可近似性",
              value: String.raw`若 $\mathbf{P} \neq \mathbf{NP}$，由 ` + "`HC`" + String.raw` $\le_p$ ` + "`a-Approx-TSP`" + String.raw`（非边权 $1+2an$），无任意常数 $a$-近似算法。`
            },
            {
              label: "Knapsack FPTAS",
              value: String.raw`缩放价值 $v_i' = \lfloor v_i / (\varepsilon v_{\max}/n) \rfloor$ 后按价值 DP，$O(n^3/\varepsilon)$，解价值 $\ge (1-\varepsilon)\cdot OPT$。`,
              note: String.raw`注意：详细 $(1-\varepsilon)$ 误差证明及 Strongly NP-hard 属选学。`
            },
            {
              label: "Christofides [选学]",
              value: String.raw`Metric TSP $1.5$-近似：$\text{MST}(T) + \text{奇度点最小权完美匹配 } M \to \text{欧拉回路取捷径}$，$\le 1.5\cdot OPT$。`
            },
            {
              label: "Local Search & SA",
              value: String.raw`TSP 2-opt 每次交换 2 条边；Simulated Annealing 以 $e^{-\Delta/T}$ 接受劣化解并随温度 $T$ 递减收敛。`
            }
          ]
        }
      ]
    },
    checklist: [
      {
        group: "考试规则与题型准备（Midterm 2021 对照）",
        priority: "must",
        items: [
          {
            id: "4120-chk-01",
            text: String.raw`核实考场要求：Dec 25 08:30–11:30 闭卷 3 小时，仅携带学生证与无编程计算器，熟知 Final 占 30% 及 20% 最低门槛规则`,
            hint: "Grading Policy & Dec 5 / Dec 8 Announcements",
            topicId: "4120-w9-greedy"
          },
          {
            id: "4120-chk-02",
            text: String.raw`完成 18 道 ` + "`T/F 辨析`" + String.raw` 自测题，每题能用 1–2 句话写出严格定理依据或显式最小反例`,
            hint: "Midterm_2021_solution.pdf 格式",
            topicId: "4120-w12-complexity"
          },
          {
            id: "4120-chk-03",
            text: String.raw`清晰区分必考范围（Week 9–13）与已排除/选学内容（W1–W8 排除；Horn Formulas 不考；MDPs / EK / Dinic / Christofides 选学）`,
            hint: "Exam Scope Matrix",
            topicId: "4120-w9-greedy"
          }
        ]
      },
      {
        group: "Week 9 · 贪心算法与 MST（必考）",
        priority: "must",
        items: [
          {
            id: "4120-chk-04",
            text: String.raw`能独立完成 **Cut Property** 交换论证与 **Cycle Property** 证明，并辨析 MST 唯一性的充分与非必要条件`,
            hint: "L17 Slides & DPV §5.1",
            topicId: "4120-w9-greedy"
          },
          {
            id: "4120-chk-05",
            text: String.raw`熟记 Kruskal（Union by Rank 三不变量与 $\log_2 n$ 树高证明）与 Prim（数组 / 二进制堆 / Fibonacci 堆复杂度）`,
            hint: "W9 Tutorial & DPV §5.1.4",
            topicId: "4120-w9-greedy"
          },
          {
            id: "4120-chk-06",
            text: String.raw`能手工构造 Huffman 树，证明最小两频叶互为兄弟的交换论证，并写出 $\text{cost}(T) = \sum_{u \text{ 内部}} f(u)$ 与熵界`,
            hint: "L18 Slides & DPV §5.2",
            topicId: "4120-w9-greedy"
          },
          {
            id: "4120-chk-07",
            text: String.raw`能独立推导 Greedy Set Cover 的 $n_t \le n(1-1/k)^t < ne^{-t/k}$ 近似比证明，并能说明贪心解为何不保证最优`,
            hint: "DPV §5.4",
            topicId: "4120-w9-greedy"
          }
        ]
      },
      {
        group: "Week 10 · 动态规划 I–III 与 HW9（必考）",
        priority: "must",
        items: [
          {
            id: "4120-chk-08",
            text: String.raw`能阐明最优子结构与子问题独立性，给出无权最短路与无权最长简单路径的对比反例`,
            hint: "DP1 Slides & DAG View",
            topicId: "4120-w10-dp"
          },
          {
            id: "4120-chk-09",
            text: String.raw`熟练写出 DAG 最短路、Bellman-Ford（含负环判定）与 Floyd-Warshall（状态维度与复杂度）的转移方程`,
            hint: "DP1 & DP3 Slides",
            topicId: "4120-w10-dp"
          },
          {
            id: "4120-chk-10",
            text: String.raw`熟练写出 LIS、Edit Distance、LCS、Rod Cutting、Text Justification 与 MCM 的状态定义、转移方程、边界与时间复杂度`,
            hint: "DP1–DP3 Slides & Code",
            topicId: "4120-w10-dp"
          },
          {
            id: "4120-chk-11",
            text: String.raw`闭卷复现 **HW9 四道题**（旅馆停靠 $O(n^2)$、连续最大子数组 $O(n)$、无限硬币找零 $O(nv)$、区间链式 DP $O(n^3)$）并核对 ` + "`HW9_solution`" + String.raw``,
            hint: "HW9 & HW9_solution.pdf",
            topicId: "4120-w10-dp"
          },
          {
            id: "4120-chk-12",
            text: String.raw`掌握树上最大独立集 $O(|V|)$ 与状压 DP 求解 TSP $O(n^2 2^n)$ 的状态定义、计算顺序与空间开销`,
            hint: "DP3 Slides & DPV §6.6–6.7",
            topicId: "4120-w10-dp"
          }
        ]
      },
      {
        group: "Week 11 · 动态规划 IV、网络流与 HW10（必考）",
        priority: "must",
        items: [
          {
            id: "4120-chk-13",
            text: String.raw`熟练写出 0/1 背包（按容量 $O(nW)$ 与按价值 $O(n^2 v_{\max})$）、完全背包与 Balanced Partition 的转移方程，并能论证 $O(nW)$ 属伪多项式时间`,
            hint: "DP4 Slides",
            topicId: "4120-w11-dp4-flows"
          },
          {
            id: "4120-chk-14",
            text: String.raw`能严格证明穿割恒等式 $|f| = f(L, R) \le \text{cap}(L, R)$ 及 **Max-Flow Min-Cut 定理**，并由终止残差图 $G_{f^*}$ 构造最小割`,
            hint: "Network Flow Slides & DPV §7.2",
            topicId: "4120-w11-dp4-flows"
          },
          {
            id: "4120-chk-15",
            text: String.raw`掌握 Ford-Fulkerson 的复杂度 $O(|E||f^*|)$、整性定理，以及病态整数容量与无理容量反例`,
            hint: "Network Flow Slides",
            topicId: "4120-w11-dp4-flows"
          },
          {
            id: "4120-chk-16",
            text: String.raw`熟练运用网络流建模（超级源汇、顶点容量拆点、二分图最大匹配、边/点不相交路径）`,
            hint: "W11 Lecture & Tutorial",
            topicId: "4120-w11-dp4-flows"
          },
          {
            id: "4120-chk-17",
            text: String.raw`闭卷复现 **HW10 两道题**：P1 手算最大流 $= 11$、最小割与瓶颈边 $(A,C), (B,C)$ 及 $R_S / R_T$ 算法与无瓶颈边反例；P2 完整建模解答`,
            hint: "HW10.pdf",
            topicId: "4120-w11-dp4-flows"
          }
        ]
      },
      {
        group: "Week 12 · 计算复杂性、NP-完全归约与 HW11 P1–P3（必考）",
        priority: "must",
        items: [
          {
            id: "4120-chk-18",
            text: String.raw`严格区分 $\mathbf{P}$、$\mathbf{NP}$、$\mathbf{co\text{-}NP}$、$\mathbf{NP\text{-}Hard}$ 与 $\mathbf{NP\text{-}Complete}$，掌握搜寻与判定问题等价性及停机问题归属`,
            hint: "W12 Complexity Slides & DPV §8.1",
            topicId: "4120-w12-complexity"
          },
          {
            id: "4120-chk-19",
            text: String.raw`准确把握归约方向 $A \le_p B$，规范执行两步证明法（先证 $\in \mathbf{NP}$ 再由已知 NPC 向目标问题双向等价归约）`,
            hint: "W12 Slides & DPV §8.2",
            topicId: "4120-w12-complexity"
          },
          {
            id: "4120-chk-20",
            text: String.raw`默写完整归约链构造：` + "`3-SAT`" + String.raw` $\to$ ` + "`IS`" + String.raw` $\to$ ` + "`VC`" + String.raw`/` + "`CLIQUE`" + String.raw`/` + "`SET COVER`" + String.raw`、` + "`DHC`" + String.raw` $\to$ ` + "`UHC`" + String.raw` $\to$ ` + "`TSP`" + String.raw`、` + "`ZOE`" + String.raw` $\to$ ` + "`SUBSET SUM`" + String.raw`（$n+1$ 进制）`,
            hint: "DPV §8.3 Reduction Graph",
            topicId: "4120-w12-complexity"
          },
          {
            id: "4120-chk-21",
            text: String.raw`闭卷复现 **HW11 P1–P3** 与 W12 Recitation（` + "`3-COLOR`" + String.raw` $\le_p$ ` + "`k-COLOR`" + String.raw`、归约传递性与 ` + "`2-TREE`" + String.raw` $\le_p$ ` + "`k-TREE`" + String.raw`）`,
            hint: "HW11.pdf & W12 Recitation",
            topicId: "4120-w12-complexity"
          },
          {
            id: "4120-chk-22",
            text: String.raw`熟记易混淆的多项式可解对照问题（` + "`2-SAT`" + String.raw`、` + "`2-COLOR`" + String.raw`、` + "`Eulerian Cycle`" + String.raw`、` + "`LP`" + String.raw`）与对应 NPC 问题的分界`,
            hint: "W12 Recitation Table",
            topicId: "4120-w12-complexity"
          }
        ]
      },
      {
        group: "Week 13 · 应对 NP-完全性、HW11 P4–P5 与选学模块",
        priority: "must",
        items: [
          {
            id: "4120-chk-23",
            text: String.raw`掌握 SAT 回溯（单元子句优先分支）与 TSP 分支限界（MST 下界推导与剪枝合法性），复现 **HW11 P4**（验证可满足赋值 $w=1,x=0,y=1$）`,
            hint: "W13 Slides, DPV §9.1 & HW11 P4",
            topicId: "4120-w13-coping-npc"
          },
          {
            id: "4120-chk-24",
            text: String.raw`能独立证明 **Vertex Cover 2-近似**（极大匹配下界）并给出贪心最大度算法非 2-近似的反例`,
            hint: "W13 Approx Slides & DPV §9.2.1",
            topicId: "4120-w13-coping-npc"
          },
          {
            id: "4120-chk-25",
            text: String.raw`能独立证明 **Metric TSP 2-近似**（MST 翻倍 + 三角不等式捷径），以及一般 TSP 无任意常数近似的间隙归约证明（` + "`HC`" + String.raw` $\le_p$ ` + "`a-Approx-TSP`" + String.raw`）`,
            hint: "W13 Approx Slides 25–28",
            topicId: "4120-w13-coping-npc"
          },
          {
            id: "4120-chk-26",
            text: String.raw`掌握 Bin Packing First-Fit 2-近似证明、PTAS 与 FPTAS 定义区别，以及 Knapsack FPTAS $O(n^3/\varepsilon)$ 缩放构造与 **HW11 P5** 推导`,
            hint: "W13 Approx Slides & HW11 P5",
            topicId: "4120-w13-coping-npc"
          },
          {
            id: "4120-chk-27",
            text: String.raw`理解 TSP 2-opt 局部搜索的邻域操作、局部最优局限及模拟退火降温接受概率 $\exp(-\Delta/T)$`,
            hint: "W13 Local Search Slides & DPV §9.3",
            topicId: "4120-w13-coping-npc"
          },
          {
            id: "4120-chk-28",
            text: String.raw`[选学概览] 了解 MDPs 值迭代、Edmonds-Karp ($O(|V||E|^2)$) / Dinic ($O(|V|^2|E|)$) 与 Christofides $1.5$-近似的核心结论（学有余力再深究）`,
            hint: "Optional Topics Summary",
            topicId: "4120-w13-coping-npc"
          }
        ]
      }
    ]
  };
})();
