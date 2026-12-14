(function () {
  window.COURSE_MODULES = window.COURSE_MODULES || {};
  window.COURSE_MODULES["CSC3150"] = {
    code: "CSC3150",
    meta: {
      title: "Operating System",
      zhTitle: "操作系统",
      instructor: "Yunming Xiao",
      examSummary: "Mon Dec 21, 2026 · 08:30–10:30 (2h) · Venue TBA (Syllabus: Computer Lab)",
      weightNote: "Final 30% (Syllabus: Computer Lab) · 4 Projects 50% (12.5% × 4) · Midterm 20%",
      formatNote: "Syllabus 标注为机房期末考（最终形式与携带纸质笔记政策以 Blackboard 考前公告为准；参考 2026 春季期末样卷：120 分钟 8 大题 + 1 张双面 A4 手写笔记 + 非编程计算器）",
      scopeNote: "核心范围：4 项课程实验（Project 1 Pthreads 并发、Project 2 xv6 MLFQ 调度、Project 3 xv6 虚拟内存、Assignment 4 xv6 文件系统）+ 期中后主线（L15–19 内存管理、L20–22 存储与文件系统、L23–24 分布式系统与数据处理已同步，L25–26 待发布）+ 期中前核心内容（L1–14）",
      strategy: [
        "**以 4 项课程实验与 xv6 内核实现为核心准备机考**：系统掌握 `P1`（读写锁、有界缓冲区与 Mesa 管程）、`P2`（xv6 `policy.c` 两级 MLFQ）、`P3`（Sv39 页表遍历、`sys_mprotect`、`sfence_vma` 与自动增长用户栈）以及 `A4`（xv6 双二级间接块 `bmap`/`itrunc` 与 `symlink`，已同步 `Assignment4_Tutorial.pdf`），明确各实验的核心数据结构、不变量与边界错误处理。",
        "**关注关键时间节点**：`Assignment 4 (xv6)` 截止日期为 **Sun Dec 20**（与 CSC3120 期末考试同日，建议提前 3 天完成测试并提交）；**L26 Final Review** 定于 **Thu Dec 17**，届时应确认机房考试具体形式与允许携带的材料范围。",
        "**已同步 L23–L24 与 A4 Tutorial**：截至 Dec 14，Blackboard 已发布 `lec23-reliability-and-distributed-systems.pdf`、`lec24-internet-and-data-processing-systems.pdf` 与 `Assignment4_Tutorial.pdf` 并已完成梳理；后续 L25–L26 发布后可再次运行 `python3 final-review/scripts/sync.py --only CSC3150` 补拉。",
        "**重点覆盖期中后高分值题型**：参照 2026 春季期末样卷分值分布，**Memory Management 单题占 22%**（页面置换追踪、多级页表、TLB/Cache EAT），**File Systems 占 10%**，**Distributed Systems（NFS 与 2PC）占 6%**，连同同步编程（16%）与 MLFQ 调度（16%）合计占总分 70%。",
        "**兼顾编程实现与理论演算**：在确保能够独立编写并通过 C 与 xv6 内核测试用例的基础上，完整推演「2026 春季样卷 8 题」。若考前公告允许携带 1 张双面 A4 手写笔记，可直接参照 Tab 3「速查表」整理要点。"
      ],
      priorityTags: ["必考", "机试/Project", "高频", "回顾", "待同步"],
      quickJump: {
        label: "Project 1–4 机考复习总览",
        targetHash: "#course/CSC3150/projects-lab"
      }
    },

    specialSections: [
      {
        id: "projects-lab",
        badge: "机房考试 · P1–P4 核心框架",
        title: "Project 1–4（含 xv6 A4）实验架构与机考复习总览",
        subtitle: "Syllabus 标明 Final Exam 在计算机房举行（占总评 30%）· 4 项实验占总评 50% · A4 截止 Dec 20",
        alertLevel: "urgent",
        summary: "本课程 4 项实验分别对应操作系统的四个核心子系统：**Project 1 并发同步（POSIX Pthreads）→ Project 2 CPU 调度（xv6 MLFQ）→ Project 3 虚拟内存（xv6 RISC-V Sv39）→ Assignment 4 文件系统（xv6 Inode 与 Symlink）**。机房考试可直接依托上述代码框架考察代码补全、缺陷定位、功能扩展或内核机制分析，复习时应逐一落实每份 starter code 的数据结构、状态转移不变量与边界约束。",
        highlights: [
          "**Project 1 并发约束**：`sem_wait` 必须位于 `pthread_mutex_lock` 之前（反序将因持锁阻塞导致死锁）；Mesa 管程中 `pthread_cond_wait` 必须置于 `while` 循环内；Part 3 分批写者优先锁需依赖 `phase` 标志阻止新写者在当前读者阶段抢先进入。",
          "**Project 2 调度约束**：`policy_wake` 不得清零 `s->used`（starter 代码中预置的 `s->used = 0;` 属于待修复缺陷）；`policy_boost_due(0)` 必须返回 `0`（仅在 `elapsed > 0 && elapsed % 50 == 0` 时返回 `1`）。",
          "**Project 3 虚拟内存约束**：`sys_mprotect` 须采用「先全量校验、后统一改写」两轮遍历，执行 W^X 检查与 RISC-V 禁止只写页约束，保留 `PTE_A`/`PTE_D` 位，修改完成后调用 `sfence_vma()` 刷新 TLB；自动增长栈需同步更新 `kfork` 拷贝逻辑与 `uvmfree` 释放逻辑（遗漏释放将引发 `freewalk: leaf` panic）。",
          "**Assignment 4 文件系统约束（Dec 20 截止）**：`fs.h` 与 `file.h` 两处 `addrs[NDIRECT+3]` 必须同步修改以保持 13 槽不变；`bmap` 与 `itrunc` 修改间接块后须调用 `log_write(bp)`，且每条退出路径均须配对 `brelse(bp)`；`sys_open` 追踪符号链接前须先执行 `iunlockput(ip)` 再调用 `namei(target)` 以避免自死锁。"
        ],
        ctaQuizTag: "Projects & Lab",
        items: [
          {
            title: "Project 1 · POSIX 并发同步（读者优先锁 / 有界缓冲区 / 分批公平管程）",
            tag: "Pthreads · C",
            detail: "**核心文件**：`solution/include/sync_utils.h`、`src/readers_writers.c`、`src/sync_utils.c`、`src/rwlock_monitor.c`。\n\n- **Part 1 (`rwlock_t`) 读者优先锁**：由 `pthread_mutex_t m`、二进制唤醒信号量 `sem_t wlock`（初值 0）、`pthread_cond_t ok_to_read` 及计数器 `readers / readers_waiting / writers_waiting / writer_active` 构成。新读者仅在 `writer_active` 为真时等待；最后一个离开的读者在 `writers_waiting > 0` 时调用 `sem_post(&wlock)`；写者释放锁时若 `readers_waiting > 0` 则优先 `pthread_cond_broadcast(&ok_to_read)`。\n- **Part 2 (`bb_t`) 有界缓冲区**：容量为 8 的循环指针队列 `food_tray_t **buf`（`calloc` 分配），由信号量 `empty = cap`、`full = 0` 控制资源数，互斥锁 `m` 保护 `head / tail / count`。消费完毕后调用者须执行 `free_food_tray(tray)` 防止内存泄漏；`bb_count(q)` 须在 `q == NULL` 时返回 `-1`，否则在持锁状态下读取 `count`。\n- **Part 3 (`rwlock_monitor_t`) 分批公平管程**：使用单把互斥锁 `m` 与双条件变量 `ok_to_read`/`ok_to_write`，配合 `AR / WR / AW / WW`、`writer_batch_count` 与 `phase`。当存在等待读者（`WR > 0`）时，至多允许连续 `RWM_WRITER_BATCH = 2` 个写者执行，随后切入 `RWM_PHASE_READER` 并广播唤醒整批等待读者。\n- **常见考题变体**：改写为严格写者优先、调整写者批次上限 $K$、定位缺失 `while` 重检或错误加锁顺序引发的死锁。",
            code: {
              lang: "c",
              title: "Project 1 核心模板：有界缓冲区加锁顺序与 Mesa 管程等待条件",
              content: String.raw`// Bounded Buffer: 先 sem_wait 获取槽位，再获取互斥锁
void bb_put(bb_t *q, food_tray_t *tray) {
  sem_wait(&q->empty);              // 1. 申请空槽（避免持锁睡眠）
  pthread_mutex_lock(&q->m);        // 2. 互斥修改循环队列状态
  q->buf[q->tail] = tray;
  q->tail = (q->tail + 1) % q->cap;
  q->count++;
  pthread_mutex_unlock(&q->m);      // 3. 释放互斥锁
  sem_post(&q->full);               // 4. 通知消费者存在可用元素
}

// Part 3 Writer Entry: 在读者阶段且存在等待读者时阻止新写者抢先进入
while (rw->AW > 0 || rw->AR > 0 || (rw->phase == RWM_PHASE_READER && rw->WR > 0)) {
  rw->WW++;
  pthread_cond_wait(&rw->ok_to_write, &rw->m);
  rw->WW--;
}`
            },
            refs: [
              { label: "Project 1 Starter & Spec (ZIP)", path: "../data/CSC3150/bb/Root/CSC3150-Project-1.zip" },
              { label: "Project 1 Tutorial PDF", path: "../data/CSC3150/bb/Tutorials/Project 1 Tutorial.pdf" }
            ]
          },
          {
            title: "Project 2 · xv6 CPU 调度策略（两级 MLFQ 与 RR 对比）",
            tag: "xv6 · policy.c",
            detail: "**核心文件**：仅修改 `student/xv6/kernel/policy.c`（接口声明位于 `policy.h`，单核配置 `CPUS=1`，退出 QEMU 按 `Ctrl-A` 后按 `X`）。\n\n- **常量定义**：`P2_HIGH = 2`（Q0 预算 2 ticks）、`P2_LOW = 4`（Q1 预算 4 ticks）、`P2_BOOST = 50`（每 50 ticks 执行全局优先级提升）。\n- **5 项接口契约**：\n  1. `policy_pick(entry, n)`：跳过 `!runnable` 表项，优先选取最小 `level`（0 优先于 1），同级选取最小 `order`（FIFO），无可运行进程时返回 `-1`。\n  2. `policy_tick(s)`：递增 `s->used`；Q0 达到 `P2_HIGH` 时降级至 Q1、清零 `used` 并返回 `1`；Q1 达到 `P2_LOW` 时保持 Q1、清零 `used` 并返回 `1`；其余情形返回 `0`。\n  3. `policy_wake(s)`：保持 `level` 与 `used` 不变，防止进程通过周期性睡眠重置 Q0 预算。\n  4. `policy_boost_due(elapsed)`：仅在 `elapsed > 0 && elapsed % P2_BOOST == 0` 时返回 `1`。\n  5. `policy_boost(s)`：将 `level` 与 `used` 均重置为 `0`。\n- **时间统计恒等式**：$\\text{elapsed} = \\text{run} + \\text{ready} + \\text{sleep}$（`sleep` 不计入 CPU 等待时间 `ready`）。\n- **常见考题变体**：扩展至三级队列、调整跨级抢占与预算累计规则、分析 I/O 型任务（如 Job 2 `pause(3)`）在累计 `used` 达到预算后降级的过程。",
            code: {
              lang: "c",
              title: "Project 2 `kernel/policy.c` 五函数参考实现",
              content: String.raw`int policy_pick(const struct sched_entry *e, int n) {
  int best = -1;
  for (int i = 0; i < n; i++) {
    if (!e[i].runnable) continue;
    if (best < 0 || e[i].level < e[best].level ||
        (e[i].level == e[best].level && e[i].order < e[best].order))
      best = i;
  }
  return best;
}
int policy_tick(struct sched_state *s) {
  s->used++;
  if (s->level == 0 && s->used >= P2_HIGH) { s->level = 1; s->used = 0; return 1; }
  if (s->level == 1 && s->used >= P2_LOW)  { s->used = 0; return 1; }
  return 0;
}
void policy_wake(struct sched_state *s) { (void)s; /* 保持 level 与 used 不变 */ }
int  policy_boost_due(unsigned int t)   { return (t > 0 && (t % P2_BOOST) == 0); }
void policy_boost(struct sched_state *s){ s->level = 0; s->used = 0; }`
            },
            refs: [
              { label: "Project 2 Starter & Spec (ZIP)", path: "../data/CSC3150/bb/Root/project2(2).zip" },
              { label: "Project 2 Tutorial PDF", path: "../data/CSC3150/bb/Tutorials/Project2_Tutorial.pdf" }
            ]
          },
          {
            title: "Project 3 · xv6 虚拟内存（Sv39 页表 / Guard Page / mprotect / 自动增长用户栈）",
            tag: "xv6 · vm.c / trap.c",
            detail: "**核心文件**：`kernel/vm.c`、`kernel/sysproc.c`、`kernel/trap.c`、`kernel/exec.c`、`kernel/proc.c`、`kernel/memlayout.h`、`kernel/mman.h`。\n\n- **Task 1 (`pgdump`)**：解析 64 位 Sv39 PTE（低 10 位标志 `V/R/W/X/U/G/A/D/RSW`），区分立即分配 `sbrk`（直接调用 `uvmalloc`）与延迟分配 `sbrklazy`（仅增加 `p->sz`，首次访问触发 `scause 13/15 → usertrap → vmfault`），理解只读共享页 `USYSCALL`（`0x3fffffd000`，对应 Linux vDSO，使 `ugetpid()` 无需陷入内核）。\n- **Task 2 (`stackguard`)**：Guard Page 虽然 `PTE_V=1`，但经 `uvmclear()` 清除了 `PTE_U`（`perm = 0x07`）。用户态读/写访问触发 `scause = 13`（load）或 `15`（store），`vmfault` 检测到 `ismapped()==1` 返回 `0`，`usertrap` 随即调用 `setkilled(p) → kexit(-1)` 终止进程。\n- **Task 3 (`sys_mprotect`)**：分两轮遍历——首轮校验页对齐、`len > 0`、无溢出、全区间 `< p->sz`、均已映射用户页（`PTE_V | PTE_U`）、满足 W^X 及 RISC-V 禁止只写页约束；次轮改写 `R/W/X` 并保留 `PTE_A | PTE_D`，结束后调用 `sfence_vma()` 刷新 TLB。\n- **Task 4（自动增长用户栈）**：`memlayout.h` 定义 `STACK_TOP = USYSCALL - PGSIZE`、`MAX_STACK_PAGES = 16`、`STACK_LIMIT = STACK_TOP - MAX_STACK_PAGES * PGSIZE`（注意 Tutorial 正文示例写 32，实现中应始终引用宏定义）。仅当缺页位于紧邻 `stack_bottom` 下方的单页且 `>= STACK_LIMIT` 时扩展栈（`reject-gap` 拒绝跨页越界），并同步处理 `copyin/copyout/copyinstr`、`kfork` 复制、`uvmfree` 释放以及 `sbrk` 上限 `<= STACK_LIMIT`。",
            code: {
              lang: "c",
              title: "Project 3 `sys_mprotect` 两轮校验与 TLB 刷新实现骨架",
              content: String.raw`// W^X 与 RISC-V Sv39 硬件权限约束
if ((prot & PROT_WRITE) && (prot & PROT_EXEC)) return -1;
if ((prot & PROT_WRITE) && !(prot & PROT_READ)) return -1;
if (addr % PGSIZE != 0 || len == 0 || addr + len < addr) return -1;
uint64 end = PGROUNDUP(addr + len);
if (end > p->sz) return -1;

// Pass 1: 全量校验，确保错误返回时不产生部分修改
for (uint64 va = addr; va < end; va += PGSIZE) {
  pte_t *pte = walk(p->pagetable, va, 0);
  if (pte == 0 || (*pte & (PTE_V | PTE_U)) != (PTE_V | PTE_U)) return -1;
}
// Pass 2: 更新 R/W/X 并保留 PPN, V, U, G, A, D
uint64 newperm = 0;
if (prot & PROT_READ)  newperm |= PTE_R;
if (prot & PROT_WRITE) newperm |= PTE_W;
if (prot & PROT_EXEC)  newperm |= PTE_X;
for (uint64 va = addr; va < end; va += PGSIZE) {
  pte_t *pte = walk(p->pagetable, va, 0);
  *pte = (*pte & ~(PTE_R | PTE_W | PTE_X)) | newperm;
}
sfence_vma(); // 刷新 TLB，避免硬件继续使用旧权限缓存项`
            },
            refs: [
              { label: "Project 3 Starter & Spec (ZIP)", path: "../data/CSC3150/bb/Root/Project3.zip" },
              { label: "Project 3 Tutorial PDF", path: "../data/CSC3150/bb/Tutorials/TUTORIAL-proj3(1).pdf" }
            ]
          },
          {
            title: "Assignment 4 · xv6 文件系统（大文件双二级间接块与符号链接 · Dec 20 截止）",
            tag: "xv6 · fs.c / sysfile.c",
            detail: "**提交清单**：`source/{fs.c, file.h, fs.h, sysfile.c}` 与 `question1.txt`、`question2.txt`（打包为 `Assignment_4_<studentID>.zip`，通过 `bigfile`、`bigfile2`、`symlinktest` 验证）。\n\n- **Task 1（大文件布局）**：保持 `dinode` 64 字节与 13 槽结构不变，调整为 **10 直接 + 1 一级间接 + 2 二级间接**。在 `BSIZE = 1024`、每块号 4 字节条件下，`NINDIRECT = 256`、`DNINDIRECT = 65,536`，`MAXFILE = 10 + 256 + 2 × 65,536 = 131,338` 块（`134,490,112` 字节）。\n  - 边界逻辑块号：`0..9` 直接；`10..265` 一级间接（`addrs[10]`）；`266..65,801` 第 1 个二级间接（`addrs[11]`）；`65,802..131,337` 第 2 个二级间接（`addrs[12]`）。\n  - `itrunc()` 按「数据块 → L2 间接块 → L1 顶层间接块」后序释放，不调用 `bfree(0)`，且每次 `bread` 均与 `brelse` 成对出现。\n- **Task 2（符号链接 `symlink`）**：`sys_symlink(target, path)` 在 `begin_op/end_op` 事务中调用 `create(path, T_SYMLINK, 0, 0)`（路径已存在时因 `type != T_FILE` 自动返回 `0`，保证不覆盖已有目录项），随后经 `writei` 写入 `target` 字符串；允许悬空链接（`target` 不存在仍返回 `0`）。`sys_open()` 仅在不含 `O_CREATE` 且不含 `O_NOFOLLOW` 时循环追踪 `T_SYMLINK`，设定深度上限 10 打破循环引用，并在每次 `readi` 读出目标路径后立即 `iunlockput(ip)` 再调用 `namei(target)`。",
            formula: String.raw`\text{MAXFILE} = 10 + 256 + 2 \times 256^2 = 131{,}338\text{ blocks} = 134{,}490{,}112\text{ bytes}`,
            refs: [
              { label: "Assignment 4 Starter & Spec (ZIP)", path: "../data/CSC3150/bb/Root/2026fall_A4.zip" },
              { label: "Assignment 4 Tutorial PDF", path: "../data/CSC3150/bb/Tutorials/Assignment4_Tutorial.pdf" }
            ]
          },
          {
            title: "xv6 与 Linux C 常见运行时故障排查清单",
            tag: "故障排查",
            detail: "- **xv6 构建与运行命令**：修改 `fs.h` 或磁盘布局后必须执行 `make clean && make qemu` 以重建 `fs.img`；单核调度测试使用 `make qemu CPUS=1`；退出 QEMU 按 `Ctrl-A` 松开后再按 `X`。\n- **xv6 三类高频 Kernel Panic 定位**：\n  1. `panic: freewalk: leaf`：释放页表前仍存在未执行 `uvmunmap` 的叶子页映射（常见原因：遗漏释放高地址自动增长栈或共享页）。\n  2. `panic: mappages: remap`：目标虚拟地址已存在有效映射（`PTE_V=1`），例如重复映射 guard page 或 `sbrk` 越界进入栈区。\n  3. `panic: acquire` 或 `bget` 阻塞死锁：持有 `buf` 锁后遗漏 `brelse(bp)`、持有 `ilock(ip)` 期间调用 `namei()`，或未配对调用 `begin_op()` 与 `end_op()`。\n- **POSIX C 三类高频语义缺陷**：\n  1. `fork()` 前未对已写入数据的 `stdout` 调用 `fflush(stdout)`，导致用户态缓冲被复制至子进程而重复输出（参见 `lec05-fd.c` 与 `lec05-fd2.c`）。\n  2. `pthread_create` 循环中直接传递栈变量地址 `&i`，导致多个线程并发读取同一已被修改的循环变量（应按值传递 `(void *)(long)i` 或为每个线程独立分配堆结构体）。\n  3. `pipe()` 创建管道后父子进程未关闭各自不使用的写端 `pipe_fd[1]`，导致读端 `read()` 持续阻塞而无法收到 EOF（返回值 `0`）。",
            refs: [
              { label: "lec05-fd.c / fd2.c (ZIP)", path: "../data/CSC3150/bb/Code/lec05.zip" },
              { label: "lec06-pipe & socket (ZIP)", path: "../data/CSC3150/bb/Code/lec06.zip" }
            ]
          }
        ]
      },
      {
        id: "sample-paper",
        badge: "往年期末样卷 · 全 8 题解析",
        title: "2026 春季期末样卷逐题解析（final-2026spring2.docx）",
        subtitle: "Term 2 2025–2026 Final Exam · 120 分钟 · 8 道大题（总分 100）· 1 张双面 A4 手写笔记 + 非编程计算器",
        alertLevel: "warn",
        summary: "Blackboard 中标注为 `Midterm Sample Paper` 的文件实为 **Term 2 2025–2026 CSC3150 期末样卷（8 题，共 100 分）**。分值分布为：**Q6 内存管理（22%）+ Q3 并发同步（16%）+ Q4 MLFQ 调度（16%）+ Q5 死锁（12%）+ Q7 文件系统（10%）+ Q1 概念与 Pthreads（10%）+ Q2 fork/IPC（8%）+ Q8 分布式系统（6%）**。以下按题号列出完整推导步骤、计算结果及对应讲义。",
        highlights: [
          "**核心分值结构**：Q6 内存管理（22%）、Q3 有界缓冲区同步（16%）与 Q4 三级 MLFQ 调度（16%）三题合计占总分的 **54%**。",
          "**Q8 对应 L23–L24 讲义（已同步）**：Q8 考察 **NFS 弱一致性**（L23）与 **Two-Phase Commit (2PC)**（L24），相关讲义 PDF 已从 Blackboard 同步，完整机制详见本页解析与 Topic 07。",
          "**数值核算结果**：Q4 MLFQ 完工时刻 `A=12, B=10, C=11`，等待时间 `A=6, B=6, C=2`；Q6 缺页数 `FIFO=8, LRU=7, MIN=6, Clock=8`（指针前移 17 步，完成 5 整圈）；Q6.4 EAT 四种情形为 `15 / 115 / 115 / 215 ns`，期望值为 `45 ns`。"
        ],
        ctaQuizTag: "Sample Paper",
        items: [
          {
            title: "Q1 (10 pts) · 核心概念与 Pthreads 指针参数设计【对应 L2, L3, L7】",
            tag: "概念与 C API · 10%",
            detail: "- **1.1 (2 pts) 进程与线程**：\n  - **定义**：**进程 (Process)** 由受保护的虚拟地址空间、至少一个执行线程及操作系统资源（FD 表、PID、信号处理表）组成，是资源分配与内存隔离的基本单位；**线程 (Thread)** 是单个执行上下文（TCB 包含 PC、寄存器、标志位与私有栈），共享所属进程的代码段、全局数据段、堆与 FD 表，是 CPU 调度的基本单位。\n  - **线程优势**：创建与上下文切换无需切换页表或刷新 TLB，开销显著低于进程；同进程线程可直接通过共享内存高效通信。\n  - **线程劣势**：同进程线程间缺乏内存保护隔离，单一线程越界或崩溃可能破坏共享数据并导致整个进程异常终止，且并发访问共享状态必须引入显式同步。\n- **1.2 (2 pts) 双模式运行 (Dual Mode)**：\n  - **硬件机制**：CPU 通过模式位提供至少两种特权级（如 x86 Ring 0/3、RISC-V S-mode/U-mode）。**内核态**可执行特权指令（修改页表基址、开关中断、访问硬件 I/O 与内核内存）；**用户态**受限，只能经由受控入口（syscall / interrupt / trap）切换进入内核。\n  - **设计目标**：保护操作系统内核免受用户程序破坏，并强制实施进程间内存与资源隔离。\n- **1.3 (2 pts) 竞态条件 (Race Condition)**：\n  - **定义**：程序执行结果非确定地依赖于多线程对共享可变数据的调度交错顺序。\n  - **反例**：两个线程无锁执行全局 `counter += 1;`（编译为非原子的 `load → add → store` 三步），若交错执行均读取初始值 `0` 并各自写回 `1`，则产生一次更新丢失。\n- **1.4 (4 pts) Pthreads 四处指针参数原因**：\n  1. `pthread_t *thread`（`pthread_create`）：**输出参数**——函数返回值保留给 `int` 错误码，因此须传入指针供库将新线程 ID 写回调用者变量。\n  2. `void *arg`（`pthread_create`）：**泛型输入参数**——C 语言不支持参数多态，使用 `void *` 统一传递任意类型数据或结构体地址。\n  3. `void *value_ptr`（`pthread_exit`）：**泛型返回值**——允许退出线程将堆上分配的结果指针交还给调用 `pthread_join` 的线程（不可返回指向该线程私有栈的指针）。\n  4. `void **value_ptr`（`pthread_join`）：**指向 `void *` 的输出参数**——函数本身返回 `int` 错误码，为把退出线程的 `void *` 返回值写入调用者的 `void *ret` 变量，调用者须传入 `&ret`（类型为 `void **`）。",
            refs: [
              { label: "2026 春季期末样卷 (DOCX)", path: "../data/CSC3150/bb/Root/final-2026spring2.docx" },
              { label: "L3 Threads & Processes", path: "../data/CSC3150/bb/Lectures/lec03-thread-process(1).pdf" },
              { label: "lec03-pthread-exit.c", path: "../data/CSC3150/bb/Code/lec03-pthread-exit.c" }
            ]
          },
          {
            title: "Q2 (8 pts) · fork() 语义、无关进程 IPC 与文件抽象【对应 L4, L5, L6】",
            tag: "系统编程 · 8%",
            detail: "- **2.1 (3 pts) `fork()` 行为**：\n  - **返回值**：父进程获得子进程 PID（$> 0$）；子进程获得 $0$；创建失败时父进程获得 $-1$。\n  - **逻辑复制范围**：整个虚拟地址空间，包括代码段、全局/静态数据段、堆与栈（现代内核以 Copy-on-Write 延迟物理页复制，但逻辑隔离语义完全独立）。\n  - **共享与独立边界**：**共享**内核底层的 **Open File Description**（因此共享同一打开文件的读写偏移 `offset` 与状态标志，以及终端/管道内核对象）；**不共享**各自地址空间中的内存写入、PID/PPID、寄存器/栈以及各自独立的进程 FD 表项本身（一方 `close(3)` 仅减少引用计数，不影响另一方继续访问 `fd=3`）。\n- **2.2 (3 pts) 同机两个无关进程（Unrelated Processes）的 IPC 选型**：\n  - **匿名 Pipe**：**不适用**。匿名 `pipe()` 在文件系统中无路径名，仅能由父进程创建并通过 `fork()` 继承 FD，无关进程无法获取同一匿名管道描述符（注：命名管道 FIFO `mkfifo` 具备文件系统路径，但标准匿名管道不可用）。\n  - **Socket**：**适用**。可通过 **UNIX Domain Socket (`AF_UNIX`)** 或本机回环 TCP/UDP Socket，借助文件系统路径或 IP:Port 全局命名空间建立双向连接。\n  - **Shared Memory**：**适用**。通过命名共享内存（如 POSIX `shm_open` + `mmap` 或 System V `shmget`）将同一段物理内存映射至两进程地址空间实现零拷贝通信，配合信号量或互斥锁保证同步。\n- **2.3 (2 pts) 文件抽象的设计收益**：\n  - **抽象机制**：屏蔽磁盘扇区、SSD 擦除块、网卡与终端等底层异构设备细节，以统一的字节流与 `open / read / write / close` 系统调用接口提供持久存储与 I/O 访问。\n  - **对应用程序员**：接口简洁且设备无关，具备良好可移植性，并通过层次化目录命名空间组织持久化数据。\n  - **对操作系统设计者**：形成稳定的中间抽象层（narrow waist），解耦上层应用与底层存储/设备实现，便于在内核内部透明引入 Buffer Cache、预读、权限控制与崩溃恢复机制。",
            refs: [
              { label: "L4 Process API", path: "../data/CSC3150/bb/Lectures/lec04-process.pdf" },
              { label: "L5 Files", path: "../data/CSC3150/bb/Lectures/lec05-files.pdf" },
              { label: "L6 Sockets & Pipes", path: "../data/CSC3150/bb/Lectures/lec06-sockets-pipes.pdf" }
            ]
          },
          {
            title: "Q3 (16 pts) · 有界缓冲区（Bounded Buffer）同步实现与缺陷分析【对应 L8, L9, P1】",
            tag: "并发编程 · 16%",
            detail: "- **3.1 (6 pts) 标准实现**：遵循「先 `wait(资源信号量)` → 再 `lock(m)` → 更新循环缓冲区 `buf / head / tail` → `unlock(m)` → `signal(对侧信号量)`」（见下方代码）。\n- **3.2 (4 pts) 移除 `mutex m` 仅保留 `empty` 与 `full` 是否正确**：\n  - **结论**：**不正确**。`empty` 与 `full` 仅约束可用槽位数量以防止上溢或下溢，无法保证多生产者对 `tail`/`buf[]` 或多消费者对 `head`/`buf[]` 访问的互斥性。\n  - **反例**：设 $N=4$、`empty=4`、`tail=0`。两生产者 P1、P2 均通过 `wait(empty)`（`empty` 减为 2），并同时读取 `tail == 0`。P1 写入 `buf[0] = x1` 后被抢占，P2 覆写 `buf[0] = x2` 并令 `tail = 1`，随后 P1 恢复执行也将 `tail` 写为 `1`（或推进为 `2`）。结果 `x1` 丢失，而 `full` 被递增两次，消费者将读取未初始化的 `buf[1]`。多消费者并发访问 `head` 同理会产生重复消费与元素跳过。\n- **3.3 (3 pts) 在 `put()` 中互换 `wait(empty)` 与 `lock(m)` 顺序的后果**：\n  - **结论**：**导致死锁 (Deadlock)**。当缓冲区满（`empty == 0`）时，生产者先 `lock(m)` 获得互斥锁，再执行 `wait(empty)` 进入阻塞且**不释放锁 `m`**；消费者进入 `get()` 通过 `wait(full)` 后尝试 `lock(m)` 以取出元素并执行 `signal(empty)`，但因 `m` 被休眠的生产者持续持有而永久阻塞，形成循环等待。\n- **3.4 (3 pts) 缺锁版 `put()` 缺陷诊断**：缺少对共享状态 `buf[tail]` 与 `tail = (tail + 1) % N` 的 `lock(m)` / `unlock(m)` 互斥保护，在多生产者并发执行时会引发写入覆盖（数据丢失）以及 `tail` 指针竞态更新不一致。",
            code: {
              lang: "c",
              title: "Q3.1 标准实现代码",
              content: String.raw`void put(Item x) {
    wait(empty);             // 缓冲区满时阻塞等待空槽
    lock(m);                 // 互斥保护 buf 与 tail
    buf[tail] = x;
    tail = (tail + 1) % N;
    unlock(m);
    signal(full);            // 通知消费者存在新元素
}

Item get() {
    Item x;
    wait(full);              // 缓冲区空时阻塞等待数据
    lock(m);                 // 互斥保护 buf 与 head
    x = buf[head];
    head = (head + 1) % N;
    unlock(m);
    signal(empty);           // 通知生产者存在空槽
    return x;
}`
            },
            refs: [
              { label: "L9 Semaphores & Monitors", path: "../data/CSC3150/bb/Lectures/lec09-concurrency3(1).pdf" }
            ]
          },
          {
            title: "Q4 (16 pts) · 三级 MLFQ 调度逐拍推导与等待时间计算【对应 L12, P2】",
            tag: "调度推导 · 16%",
            detail: "**条件设定**：Q0（$q=2$）、Q1（$q=3$）、Q2（FCFS），高优先级队列可抢占低优先级队列，无优先级提升。$t=0$ 到达 A（需 6 CPU），$t=1$ 到达 B（需 3 CPU），$t=2$ 到达 C（1 CPU → 2 I/O → 1 CPU → 2 I/O → 1 CPU；I/O 完成后返回阻塞前所在队列）。\n\n- **4.1 (9 pts) 12 拍逐拍调度追踪**（被高优先级抢占的低优先级作业保留其已用预算与队列首部位置）：\n  - `0–1`：A (Q0, 1/6)；`1–2`：A (Q0, 2/6 → **$t=2$ 降级 Q0→Q1**)\n  - `2–3`：B (Q0, 1/3)；`3–4`：B (Q0, 2/3 → **$t=4$ 降级 Q0→Q1**)\n  - `4–5`：C (Q0, 1/3 → 阻塞于 I/O `[5,7]`，保持 Q0)\n  - `5–6`：A (Q1, 3/6, Q1 已用 1)；`6–7`：A (Q1, 4/6, Q1 已用 2)\n  - **`t=7` C 完成第 1 次 I/O 返回 Q0 并抢占 A**：`7–8`：C (Q0, 2/3 → 阻塞于 I/O `[8,10]`，保持 Q0)\n  - `8–9`：A (Q1, 5/6, Q1 用满 3 → **$t=9$ 降级 Q1→Q2**)\n  - `9–10`：B (Q1, 3/3 → **$t=10$ B 完成**；同时 **`t=10` C 完成第 2 次 I/O 返回 Q0**)\n  - `10–11`：C (Q0, 3/3 → **$t=11$ C 完成**)\n  - `11–12`：A (Q2, 6/6 → **$t=12$ A 完成**)\n- **4.1 结果汇总**：降级时刻为 **$t=2$（A）、$t=4$（B）、$t=9$（A）**；C 结束 I/O 返回时刻为 **$t=7$ 与 $t=10$**；完工时刻为 **A = 12，B = 10，C = 11**。\n- **4.2 (3 pts) 等待时间（处于就绪队列等待 CPU 的总时长）**：\n  - $\\text{Wait}(A) = (12 - 0) - 6 = \\mathbf{6}$（等待区间 `[2,5]`、`[7,8]`、`[9,11]`）\n  - $\\text{Wait}(B) = (10 - 1) - 3 = \\mathbf{6}$（等待区间 `[1,2]`、`[4,9]`）\n  - $\\text{Wait}(C) = (11 - 2) - 3 - 4_{\\text{I/O}} = \\mathbf{2}$（仅在 `[2,4]` 等待 B，两次 I/O 返回后均立即获得 CPU；I/O 阻塞时长不计入 CPU 等待时间）\n- **4.3 (2 pts) 有利于交互式作业的机制**：新作业直接进入最高优先级队列 Q0，且在时间片耗尽前因 I/O 主动让出 CPU 的作业保持原优先级不降级，I/O 返回后立即抢占低优先级计算密集型作业，从而在未知突发长度前提下近似 SRTF。\n- **4.4 (2 pts) 性能退化与不公平场景**：(a) 缺少周期性优先级提升（Priority Boost）时，持续到达的短作业将导致 Q2 中长作业**饥饿 (Starvation)**；(b) **调度规避 (Gaming)**：计算型作业可在时间片耗尽前刻意触发短 I/O 以重置或保住高优先级；(c) 行为模式发生阶段转换的作业由计算密集型转为交互型后滞留低优先级队列。",
            refs: [
              { label: "L12 Fair Sharing & MLFQ", path: "../data/CSC3150/bb/Lectures/lec12-scheduling2.pdf" },
              { label: "Project 2 Tutorial PDF", path: "../data/CSC3150/bb/Tutorials/Project2_Tutorial.pdf" }
            ]
          },
          {
            title: "Q5 (12 pts) · 单实例 RAG 与多实例死锁检测【对应 L13】",
            tag: "死锁 · 12%",
            detail: "- **Part A：单实例资源（8 pts）**：\n  - **5.1 (4 pts) 资源分配图 (RAG)**：分配边 $R_1 \\to P_1$、$R_2 \\to P_2$、$R_3 \\to P_3$；请求边 $P_1 \\to R_2$、$P_2 \\to R_3$、$P_3 \\to R_1$，形成闭合有向环 $P_1 \\to R_2 \\to P_2 \\to R_3 \\to P_3 \\to R_1 \\to P_1$。\n  - **5.2 (2 pts) 判定结论**：**已死锁**。由于图中每种资源均仅含**单一实例**，RAG 中存在有向环构成死锁的**充分必要条件**（四个必要条件同时成立）。\n  - **5.3 (2 pts) 解除方式**：中止环中任一进程（例如终止 $P_3$ 释放 $R_3$，使 $P_2$ 获得 $R_3$ 完成后释放 $R_2$，进而 $P_1$ 得以完成），或强制抢占某进程已持资源并回滚其执行状态。\n- **Part B：多实例资源（4 pts）**：总资源 $(A, B) = (2, 1)$；当前分配 $P_1=(1,0), P_2=(1,0), P_3=(0,1)$；当前请求 $P_1=(0,1), P_2=(0,1), P_3=(1,0)$。\n  - **5.4 (2 pts) 死锁检测算法执行**：\n    1. 计算可用向量 $\\text{Avail} = (2,1) - [(1,0)+(1,0)+(0,1)] = (0,0)$，初始化 `UNFINISHED = {P1, P2, P3}`。\n    2. 逐一检查 $\\text{Request}_i \\le \\text{Avail}$：$P_1: (0,1) \\not\\le (0,0)$；$P_2: (0,1) \\not\\le (0,0)$；$P_3: (1,0) \\not\\le (0,0)$。\n    3. 无任何进程满足推进条件，循环终止时 `UNFINISHED` 非空，因此**系统处于死锁状态（$P_1, P_2, P_3$ 均死锁）**。\n  - **5.5 (2 pts) 解除方式**：终止 $P_3$（释放 $B=1 \\implies \\text{Avail}=(0,1)$，依次满足 $P_1 \\to \\text{Avail}=(1,1) \\to P_2$ 完成），或终止 $P_1$（释放 $A=1 \\implies \\text{Avail}=(1,0)$，依次满足 $P_3 \\to \\text{Avail}=(1,1) \\to P_2$ 完成）。",
            refs: [
              { label: "L13 Real-Time & Deadlocks", path: "../data/CSC3150/bb/Lectures/lec13-scheduling3.pdf" }
            ]
          },
          {
            title: "Q6 (22 pts · 最高分值) · 页面置换、Clock 指针与 TLB/Cache EAT【对应 L15–18】",
            tag: "内存管理 · 22%",
            detail: "引用序列（共 11 次访问）：`A, B, C, A, D, B, A, E, B, A, C`，可用物理帧数 = **3**。\n\n- **6.1 (11 pts) FIFO / LRU / MIN 缺页追踪**：\n  - **FIFO（8 次缺页）**：`A* [A]` → `B* [A,B]` → `C* [A,B,C]` → `A hit` → `D* [D,B,C]`（逐 A）→ `B hit` → `A* [D,A,C]`（逐 B）→ `E* [D,A,E]`（逐 C）→ `B* [B,A,E]`（逐 D）→ `A hit` → `C* [B,C,E]`（逐 A）。\n  - **LRU（7 次缺页）**：`A*` → `B*` → `C*` → `A hit` → `D* [A,D,C]`（逐 B）→ `B* [A,D,B]`（逐 C）→ `A hit` → `E* [A,E,B]`（逐 D）→ `B hit` → `A hit` → `C* [A,C,B]`（逐 E）。\n  - **MIN/OPT（6 次缺页）**：`A*` → `B*` → `C*` → `A hit` → `D* [A,B,D]`（C 下次访问在第 11 步最远，逐 C）→ `B hit` → `A hit` → `E* [A,B,E]`（D 后续不再出现，逐 D）→ `B hit` → `A hit` → `C* [A,B,C]`（任选其一替换）。\n- **6.2 (7 pts) Clock 算法逐拍追踪**（初始空帧、指针 `hand=0`、命中仅置 `R=1` 不移动指针、缺页加载置 `R=1` 后指针前移 1 格）：\n  - `A`：**缺页** `[A,-,-]` R=`[1,-,-]` hand=`1`（累计前移 1）\n  - `B`：**缺页** `[A,B,-]` R=`[1,1,-]` hand=`2`（累计前移 2）\n  - `C`：**缺页** `[A,B,C]` R=`[1,1,1]` hand=`0`（累计前移 3）\n  - `A`：**命中** `[A,B,C]` R=`[1,1,1]` hand=`0`（累计前移 3）\n  - `D`：**缺页** 清零帧 0,1,2 后替换帧 0 → `[D,B,C]` R=`[1,0,0]` hand=`1`（累计前移 3+4=7）\n  - `B`：**命中** `[D,B,C]` R=`[1,1,0]` hand=`1`（累计前移 7）\n  - `A`：**缺页** 清零帧 1 后替换帧 2 → `[D,B,A]` R=`[1,0,1]` hand=`0`（累计前移 7+2=9）\n  - `E`：**缺页** 清零帧 0 后替换帧 1 → `[D,E,A]` R=`[0,1,1]` hand=`2`（累计前移 9+2=11）\n  - `B`：**缺页** 清零帧 2 后替换帧 0 → `[B,E,A]` R=`[1,1,0]` hand=`1`（累计前移 11+2=13）\n  - `A`：**命中** `[B,E,A]` R=`[1,1,1]` hand=`1`（累计前移 13）\n  - `C`：**缺页** 清零帧 1,2,0 后替换帧 1 → `[B,C,A]` R=`[0,1,0]` hand=`2`（累计前移 13+4=17）\n  - **结论**：总缺页次数为 **8**；指针共前移 **17** 步，跨越 3 帧的完整圈数为 $\\lfloor 17/3 \\rfloor = \\mathbf{5}$ **整圈**（余 2 步）。\n- **6.3 (2 pts) 多级页表原理**：将 VPN 拆分为多层索引构成树状结构。对于大型稀疏虚拟地址空间，内核仅需为实际已使用的区域分配下级页表（无效上级目录项不指向子表），避免单级扁平页表必须按整个虚拟地址空间大小连续分配所造成的巨大内存开销。\n- **6.4 (2 pts) EAT 四种情形计算**（$T_{\\text{TLB}}=10\\text{ ns}, T_{\\text{cache}}=5\\text{ ns}, T_{\\text{mem}}=100\\text{ ns}, h_{\\text{TLB}}=0.9, h_{\\text{cache}}=0.8$，遵循讲义 `MissTime = HitTime + MissPenalty` 约定）：\n  - (a) TLB 命中 + Cache 命中：$10 + 5 = \\mathbf{15\\text{ ns}}$（概率 $0.72$）\n  - (b) TLB 命中 + Cache 缺失：$10 + 5 + 100 = \\mathbf{115\\text{ ns}}$（概率 $0.18$）\n  - (c) TLB 缺失 + Cache 命中：$10 + 100 + 5 = \\mathbf{115\\text{ ns}}$（概率 $0.08$）\n  - (d) TLB 缺失 + Cache 缺失：$10 + 100 + 5 + 100 = \\mathbf{215\\text{ ns}}$（概率 $0.02$）",
            formula: String.raw`\text{EAT}_{\text{overall}} = 0.72(15) + 0.18(115) + 0.08(115) + 0.02(215) = 10 + 0.1(100) + 5 + 0.2(100) = 45\text{ ns}`,
            refs: [
              { label: "L16 Page Tables & Caching", path: "../data/CSC3150/bb/Lectures/lec16-memory2.pdf" },
              { label: "L17 TLB & Demand Paging", path: "../data/CSC3150/bb/Lectures/lec17-memory3.pdf" },
              { label: "L18 Page Replacement", path: "../data/CSC3150/bb/Lectures/lec18-memory4.pdf" }
            ]
          },
          {
            title: "Q7 (10 pts) · 高低层文件 I/O、Inode vs FAT 与日志文件系统【对应 L5, L21, L22】",
            tag: "文件系统 · 10%",
            detail: "- **7.1 (4 pts) 高层文件 I/O（`FILE *` / `fopen`/`fread`/`fprintf`）与底层文件 I/O（`int fd` / `open`/`read`/`write`）**：\n  - **机制差异**：底层 I/O 直接调用 POSIX 系统调用，每次读写均陷入内核；高层 I/O 是用户态 `libc` 封装，在 `FILE` 结构中维护**用户态缓冲区**并提供格式化与按行读写接口。\n  - **高层优势**：合并多次小粒度读写以显著降低系统调用开销，吞吐率接近底层设备上限；提供 `fgets`/`fprintf` 等丰富接口与跨平台可移植性。\n  - **底层优势**：写入数据立即提交至内核，无用户态缓冲滞留（避免进程崩溃丢缓冲或 `fork()` 复制未刷新缓冲）；支持管道、Socket、`dup2`、`ioctl`、`O_NOFOLLOW` 等操作系统专属控制能力。\n- **7.2 (4 pts) UNIX Inode 索引分配与 FAT 链式分配对比**：\n  - **UNIX Inode**：(a) 目录存储 `<文件名, inumber>`，inode 内含直接指针与多级间接指针树，按块号直接索引定位，随机读取需 $O(1)$ 次磁盘跳步（至多 3–4 步）；(b) 优势：随机访问高效、兼顾小文件与大文件、元数据与目录解耦便于实现硬链接与权限管理；(c) 劣势：微小文件仍存在固定 inode 与整块开销、大文件需额外读取间接块、单文件最大长度受间接级数限制。\n  - **FAT**：(a) 目录存储 `<文件名, 首块号>` 及文件属性，全局 FAT 数组每块对应一项记录后继块号构成单向链表，定位第 $k$ 块须从首块顺链遍历；(b) 优势：结构简单、无间接块元数据开销、易于固件实现与快速格式化；(c) 劣势：**随机访问时间复杂度为 $O(N)$**、易产生碎片、FAT 表随磁盘容量线性增大、属性嵌入目录项不利于支持硬链接与细粒度权限。\n- **7.3 (2 pts) 日志文件系统 (Journaling File System)**：\n  - **解决的问题**：保证跨多块元数据更新（位图、inode、目录项）的**崩溃一致性与原子性**，防止异常断电遗留孤立块、悬空目录项或结构不一致，并避免 `fsck` 全盘扫描的 $O(\\text{磁盘容量})$ 恢复开销。\n  - **崩溃恢复流程**：重启时扫描日志区域——对于**已提交事务**（同时存在 `start` 与 `commit` 标记），执行**重放 (Redo)** 将修改写回主文件系统；对于**未提交事务**（仅有 `start` 而无 `commit` 标记），直接**丢弃 (Discard)**，主文件系统保持原一致状态。",
            refs: [
              { label: "L21 Unix & Windows FS", path: "../data/CSC3150/bb/Lectures/lec21-file-system2.pdf" },
              { label: "L22 Buffering & Reliability", path: "../data/CSC3150/bb/Lectures/lec22-file-system3.pdf" }
            ]
          },
          {
            title: "Q8 (6 pts) · 分布式系统：NFS 弱一致性与两阶段提交 (2PC)（对应 L23–L24）",
            tag: "分布式 · 6%",
            detail: "- **8.1 (3 pts) NFS 弱一致性 (Weak Consistency)**：\n  - **定义**：NFS 不保证某一客户端的写入立即对所有其他客户端可见（非严格一致性）。各客户端在本地缓存文件数据块与属性，仅定期或在 `open/close` 边界向服务器校验。\n  - **变化检测机制**：客户端周期性向服务器发送属性查询请求（`GETATTR` 比对修改时间戳 `mtime`，通常间隔 3–60 秒），或在重新 `open` 文件时校验。若检测到服务端版本已更新，则使本地缓存失效并重新拉取数据。\n  - **产生陈旧读 (Stale Read) 的原因**：在两次重校验的时间窗口内，或写入端尚未将本地写回缓存刷新至服务器前，读取端命中旧缓存即可观测到过期数据。\n  - **多客户端并发写同一文件的后果**：NFS 服务器无状态且默认无跨客户端写锁，各客户端按块缓存并异步写回，会导致**块级内容交错损坏**或**后写覆盖先写（Lost Update）**。\n- **8.2 (3 pts) Two-Phase Commit (2PC) 三类故障与阻塞分析**：\n  1. **协调者在向所有参与者发完 `VOTE-REQ` 前崩溃**：未收到 `VOTE-REQ` 或已投 `NO` 的参与者尚未进入不确定态，超时后可单方面中止 `ABORT`（**不阻塞**）；协调者恢复后日志中无 `COMMIT` 记录，广播 `GLOBAL-ABORT`。若已有部分参与者先收到请求并回复 `VOTE-YES`，则这些已进入 `PREPARED` 状态的节点在协调者恢复前（或经协作终止协议从其他节点得知中止前）处于**阻塞**状态。\n  2. **所有参与者均投 `YES`，但协调者在发送最终决定前崩溃**：**所有参与者均发生阻塞**（2PC 协议的核心阻塞局限）。全部参与者均已落盘 `PREPARED` 承诺服从协调者，但无人能判定协调者是在将 `COMMIT` 写入持久日志**之前**还是**之后**崩溃，即使彼此通信也无法做出最终决策，必须持续持锁等待协调者恢复。\n  3. **参与者 $P_1$ 已收到 `GLOBAL-COMMIT`，另一参与者 $P_2$ 仍在等待时协调者崩溃**：$P_1$ 已完成提交。若协议支持**协作终止协议（参与者间互询）**，$P_2$ 向 $P_1$ 查询即可得知 `GLOBAL-COMMIT` 并直接提交（**不阻塞**）；在无节点互询的**基础 2PC** 下，$P_2$ 须阻塞至协调者恢复并重放日志重发 `GLOBAL-COMMIT`。",
            refs: [
              { label: "Course Schedule (L23–26 安排)", path: "../data/CSC3150/site/schedule.html" },
              { label: "2026 春季期末样卷 (DOCX)", path: "../data/CSC3150/bb/Root/final-2026spring2.docx" }
            ]
          }
        ]
      }
    ],

    topics: [
      /* ==================== TOPIC 1: P1 & P2 ==================== */
      {
        id: "3150-projects-p1-p2",
        title: "机考核心 I · Project 1 (Pthreads 并发) 与 Project 2 (xv6 MLFQ)",
        subtitle: "基于官方 starter code · 并发锁与管程实现 + xv6 调度策略内核函数",
        priority: "must",
        tags: ["必考", "机试/Project", "同步", "调度"],
        weightHint: "极高 · 机考编程与样卷 Q3/Q4 核心",
        summary: "系统解析 Project 1 三个同步原语（`rwlock_t`、`bb_t`、`rwlock_monitor_t`）与 Project 2 的 xv6 两级 MLFQ 调度策略（`kernel/policy.c`），明确结构体定义、状态不变量、并发缺陷成因及测试用例边界。",
        refs: [
          { label: "Project 1 Archive (ZIP)", path: "../data/CSC3150/bb/Root/CSC3150-Project-1.zip" },
          { label: "Project 1 Tutorial", path: "../data/CSC3150/bb/Tutorials/Project 1 Tutorial.pdf" },
          { label: "Project 2 Archive (ZIP)", path: "../data/CSC3150/bb/Root/project2(2).zip" },
          { label: "Project 2 Tutorial", path: "../data/CSC3150/bb/Tutorials/Project2_Tutorial.pdf" }
        ],
        concepts: [
          {
            id: "3150-p1-rwlock",
            title: "Project 1 Part 1：读者优先读写锁（`rwlock_t`）",
            enTerm: "Reader-Priority RWLock",
            importance: "core",
            explanation: "**机制与数据结构定义**：读写锁允许多个读线程同时持有读锁，写线程独占写锁。**读者优先**策略要求：只要当前无活跃写者（`!writer_active`），新到达的读者即可直接进入，即使存在等待写者也不阻塞读者。\n\n**接口与字段规范**：在 `solution/include/sync_utils.h` 中为 `rwlock_t` 定义互斥锁 `pthread_mutex_t m`、二进制唤醒信号量 `sem_t wlock`（初值 0）、条件变量 `pthread_cond_t ok_to_read` 及状态量 `readers`、`readers_waiting`、`writers_waiting`、`writer_active`，并在 `readers_writers.c` 中实现四个加解锁函数。",
            code: {
              lang: "c",
              title: "Project 1 Part 1：`rwlock_t` 参考实现",
              content: String.raw`typedef struct {
  pthread_mutex_t m;
  sem_t wlock;             // 初始化 sem_init(&rw->wlock, 0, 0)
  int readers;             // 当前活跃读者数
  int readers_waiting;     // 等待读者数
  int writers_waiting;     // 等待写者数
  bool writer_active;      // 是否存在活跃写者
  pthread_cond_t ok_to_read;
} rwlock_t;

void rw_rlock(rwlock_t *rw) {
  pthread_mutex_lock(&rw->m);
  while (rw->writer_active) {          // 读者优先：不检查 writers_waiting
    rw->readers_waiting++;
    pthread_cond_wait(&rw->ok_to_read, &rw->m);
    rw->readers_waiting--;
  }
  rw->readers++;
  pthread_mutex_unlock(&rw->m);
}

void rw_runlock(rwlock_t *rw) {
  pthread_mutex_lock(&rw->m);
  rw->readers--;
  if (rw->readers == 0 && rw->writers_waiting > 0)
    sem_post(&rw->wlock);              // 最后一个离开的读者唤醒一个等待写者
  pthread_mutex_unlock(&rw->m);
}

void rw_wlock(rwlock_t *rw) {
  pthread_mutex_lock(&rw->m);
  rw->writers_waiting++;
  while (rw->writer_active || rw->readers > 0) {
    pthread_mutex_unlock(&rw->m);      // 必须先释放 m 再执行 sem_wait
    sem_wait(&rw->wlock);
    pthread_mutex_lock(&rw->m);
  }
  rw->writers_waiting--;
  rw->writer_active = true;
  pthread_mutex_unlock(&rw->m);
}

void rw_wunlock(rwlock_t *rw) {
  pthread_mutex_lock(&rw->m);
  rw->writer_active = false;
  if (rw->readers_waiting > 0)
    pthread_cond_broadcast(&rw->ok_to_read); // 读者优先：唤醒全部等待读者
  else if (rw->writers_waiting > 0)
    sem_post(&rw->wlock);                    // 无等待读者时唤醒下一写者
  pthread_mutex_unlock(&rw->m);
}`
            },
            pitfalls: [
              "**持锁调用 `sem_wait(&rw->wlock)` 将导致死锁**：与 `pthread_cond_wait` 不同，`sem_wait` 不会自动释放互斥锁 `m`，必须显式执行 `unlock(&m) → sem_wait(&wlock) → lock(&m)`。",
              "**写者饥饿 (Writer Starvation)**：在持续到达的读者流重叠访问期间，`readers` 始终大于 `0`，写者可能长期无法进入，这正是 Part 3 引入分批公平管程的原因。",
              "**唤醒粒度错误**：若 `rw_wunlock` 调用 `pthread_cond_signal` 而非 `pthread_cond_broadcast`，则每次仅能唤醒单个读者，无法恢复多读者并发。"
            ]
          },
          {
            id: "3150-p1-bb",
            title: "Project 1 Part 2：循环有界缓冲区（`bb_t`）",
            enTerm: "Circular Bounded Buffer",
            importance: "core",
            explanation: "**数据结构与同步原语**：管理容量为 `cap = 8` 的指针循环队列 `food_tray_t **buf`（经 `calloc(capacity, sizeof(food_tray_t*))` 分配），使用双计数信号量 `empty`（初值 `capacity`）和 `full`（初值 `0`）控制资源余量，以互斥锁 `m` 保护 `head`、`tail` 与 `count`。\n\n**关键不变量与边界**：下标推进公式为 `(idx + 1) % q->cap`；仅凭 `head == tail` 无法区分队空与队满，故由独立字段 `count` 维护元素数量；`bb_count(q)` 须先检查 `q == NULL`（返回 `-1`），否则在持锁状态下读取 `q->count`。",
            code: {
              lang: "c",
              title: "Project 1 Part 2：`bb_t` 初始化、取出与计数实现",
              content: String.raw`int bb_init(bb_t *q, int capacity) {
  if (!q || capacity <= 0) return -1;
  q->buf = calloc((size_t)capacity, sizeof(food_tray_t *));
  if (!q->buf) return -1;
  q->cap = capacity;
  q->head = q->tail = q->count = 0;
  sem_init(&q->empty, 0, (unsigned)capacity);
  sem_init(&q->full,  0, 0);
  pthread_mutex_init(&q->m, NULL);
  return 0;
}

food_tray_t* bb_take(bb_t *q) {
  sem_wait(&q->full);
  pthread_mutex_lock(&q->m);
  food_tray_t *tray = q->buf[q->head];
  q->head = (q->head + 1) % q->cap;
  q->count--;
  pthread_mutex_unlock(&q->m);
  sem_post(&q->empty);
  return tray; // 调用者在消费完毕后须调用 free_food_tray(tray) 释放内存
}

int bb_count(bb_t *q) {
  if (!q) return -1;
  pthread_mutex_lock(&q->m);
  int c = q->count;
  pthread_mutex_unlock(&q->m);
  return c;
}`
            },
            pitfalls: [
              "**加锁顺序反置导致死锁**：不可将 `pthread_mutex_lock` 置于 `sem_wait` 之前，否则缓冲区空或满时线程会持锁阻塞，导致对侧线程无法进入临界区释放槽位（对应样卷 Q3.3）。",
              "**内存与原语清理遗漏**：`create_food_tray` 为 `tray` 及 `tray->food_name` 均进行了堆分配，消费者须调用 `free_food_tray(tray)`；`bb_destroy` 须依次销毁 `m`、`empty`、`full` 并执行 `free(q->buf)`。"
            ]
          },
          {
            id: "3150-p1-monitor",
            title: "Project 1 Part 3：Mesa 管程分批公平读写锁（`rwlock_monitor_t`）",
            enTerm: "Phase-Fair / Batch Monitor RWLock",
            importance: "core",
            explanation: "**机制与数据结构定义**：采用纯 Mesa 管程结构（1 把互斥锁 `pthread_mutex_t m` + 2 个条件变量 `ok_to_read`、`ok_to_write`），维护状态计数器 `AR, WR, AW, WW`、批次计数 `writer_batch_count` 以及阶段状态 `phase`（`RWM_PHASE_WRITER = 0` 或 `RWM_PHASE_READER = 1`）。\n\n**状态转移规则**：在保持写者优先的同时消除读者饥饿——当存在等待读者（`WR > 0`）时，至多允许连续 `RWM_WRITER_BATCH = 2` 个写者执行；达到上限后将 `phase` 切换为 `RWM_PHASE_READER` 并广播唤醒整批等待读者；待该批等待读者全部进入后切回 `RWM_PHASE_WRITER`。",
            code: {
              lang: "c",
              title: "Project 1 Part 3：`rwlock_monitor.c` 状态转移实现",
              content: String.raw`void rwm_rlock(rwlock_monitor_t *rw) {
  pthread_mutex_lock(&rw->m);
  while (rw->AW > 0 || (rw->WW > 0 && rw->phase == RWM_PHASE_WRITER)) {
    rw->WR++;
    pthread_cond_wait(&rw->ok_to_read, &rw->m);
    rw->WR--;
  }
  rw->AR++;
  // 当前批次最后一个等待读者进入后，切回写者阶段以限制后续新读者继续延长读阶段
  if (rw->phase == RWM_PHASE_READER && rw->WR == 0) {
    rw->phase = RWM_PHASE_WRITER;
  }
  pthread_mutex_unlock(&rw->m);
}

void rwm_runlock(rwlock_monitor_t *rw) {
  pthread_mutex_lock(&rw->m);
  rw->AR--;
  if (rw->AR == 0) {
    if (rw->WW > 0) {
      rw->phase = RWM_PHASE_WRITER;
      rw->writer_batch_count = 0;
      pthread_cond_signal(&rw->ok_to_write);
    } else if (rw->WR > 0) {
      pthread_cond_broadcast(&rw->ok_to_read);
    }
  }
  pthread_mutex_unlock(&rw->m);
}

void rwm_wlock(rwlock_monitor_t *rw) {
  pthread_mutex_lock(&rw->m);
  while (rw->AW > 0 || rw->AR > 0 || (rw->phase == RWM_PHASE_READER && rw->WR > 0)) {
    rw->WW++;
    pthread_cond_wait(&rw->ok_to_write, &rw->m);
    rw->WW--;
  }
  rw->AW = 1;
  if (rw->WR > 0) rw->writer_batch_count++; // 仅在存在等待读者时累加写者批次计数
  else            rw->writer_batch_count = 0;
  pthread_mutex_unlock(&rw->m);
}

void rwm_wunlock(rwlock_monitor_t *rw) {
  pthread_mutex_lock(&rw->m);
  rw->AW = 0;
  if (rw->WR > 0 && (rw->WW == 0 || rw->writer_batch_count >= RWM_WRITER_BATCH)) {
    rw->phase = RWM_PHASE_READER;
    rw->writer_batch_count = 0;
    pthread_cond_broadcast(&rw->ok_to_read);
  } else if (rw->WW > 0) {
    rw->phase = RWM_PHASE_WRITER;
    pthread_cond_signal(&rw->ok_to_write);
  } else if (rw->WR > 0) {
    rw->phase = RWM_PHASE_READER;
    pthread_cond_broadcast(&rw->ok_to_read);
  }
  pthread_mutex_unlock(&rw->m);
}`
            },
            pitfalls: [
              "**读者阶段新写者抢占缺陷**：当第 2 个写者 W2 退出并将 `phase` 设为 `RWM_PHASE_READER`、调用 `broadcast(&ok_to_read)` 时，尚未有读者重新拿到锁，`AR` 仍为 `0`。若 `rwm_wlock` 的等待条件遗漏 `(rw->phase == RWM_PHASE_READER && rw->WR > 0)`，新到达的写者 W3 将先于读者获取写锁，破坏 $K=2$ 的批次上限。",
              "**批次计数边界条件**：仅在 `WR > 0`（存在等待读者）时递增 `writer_batch_count`；当 `WR == 0` 时写者可连续执行而不应触发阶段切换。"
            ]
          },
          {
            id: "3150-p2-mlfq",
            title: "Project 2：xv6 两级 MLFQ 调度策略（`kernel/policy.c`）",
            enTerm: "xv6 Two-Level MLFQ",
            importance: "core",
            explanation: "**机制与分工边界**：Project 2 在单核 RISC-V xv6 上实现两级 MLFQ 并与 RR-1、RR-4 进行性能对比。内核框架已封装进程锁、就绪顺序号 `order` 与时钟中断分发，实验仅要求实现 `policy.c` 中的 5 个纯策略函数。\n\n**7 条规范规则（依据 `student_project2.pdf`）**：\n1. 新创建进程进入 **Q0**（`used = 0`）；Q0 优先级高于 Q1，同级队列按最小 `order`（FIFO）调度。\n2. **Q0 累计预算 `P2_HIGH = 2` ticks**：第 1 拍递增 `used` 至 `1` 并返回 `0`；第 2 拍降级至 **Q1**、将 `used` 清零并返回 `1`（触发重新调度）。\n3. **Q1 预算 `P2_LOW = 4` ticks**：前 3 拍保持 Q1 递增 `used` 返回 `0`；第 4 拍保持 Q1、将 `used` 清零并返回 `1`（移至 Q1 队尾，不设 Q2）。\n4. **睡眠与唤醒（预算累计规则）**：进程睡眠时不消耗 CPU 预算；唤醒时**保持原有 `level` 与 `used` 不变**（内核框架将其插入对应级别队尾）。因此交替执行 1 tick 计算与 `pause(3)` 睡眠的 I/O 型任务 Job 2 在累计运行满 2 ticks 后仍会降级至 Q1。\n5. **跨级抢占**：当 Q0 出现就绪进程时，在下一时钟检测点立即抢占正在运行的 Q1 进程，被抢占进程保留已用预算与队列首部位置。\n6. **周期性提升 (`P2_BOOST = 50`)**：在 `elapsed = 50, 100, 150, ...`（**不包含 tick 0**）将所有存活进程（running / runnable / sleeping）重置至 `Q0, used = 0`。",
            formulas: [
              {
                label: "Project 2 运行时间统计恒等式",
                latex: String.raw`\text{elapsed} = \text{run} + \text{ready} + \text{sleep}`,
                note: "`ready` 为处于就绪队列等待 CPU 的时间；`sleep` 为阻塞或睡眠时间（不计入 CPU 等待时间）；`dispatches` 计数不等于实测上下文切换耗时。"
              }
            ],
            table: {
              caption: "Project 2 全部 12 项自动化测试点 (T1–T12) 契约映射",
              headers: ["函数", "测试点", "接口规范与边界条件"],
              rows: [
                ["`policy_pick`", "T1–T2", "跳过 `!runnable` 项，无就绪进程返回 `-1`；先比较最小 `level`，再比较最小 `order`；不得修改 `entry`"],
                ["`policy_tick`", "T3–T6", "Q0 第 1 拍留 Q0 返回 0，第 2 拍降 Q1 清 `used` 返回 1；Q1 第 1–3 拍留 Q1 返回 0，第 4 拍清 `used` 返回 1"],
                ["`policy_wake`", "T7–T8", "必须为空操作。须删除 starter 中预置的 `s->used = 0;` 以保留既有 `used` 计数"],
                ["`policy_boost_due`", "T9–T10", "仅在 `elapsed > 0 && elapsed % 50 == 0` 时返回 `1`；`elapsed == 0` 必须返回 `0`"],
                ["`policy_boost`", "T11–T12", "设置 `s->level = 0; s->used = 0;`（对 Q0 与 Q1 进程均生效，重复调用保持幂等）"]
              ]
            },
            workedExample: {
              title: "例题：推导 Project 2 Job 2（交替 1 tick CPU + `pause(3)`）的降级过程",
              problem: "Job 2 初始位于 Q0（`used = 0`），第 1 轮运行 1 tick 后调用 `pause(3)` 睡眠 3 ticks，唤醒后再运行 1 tick（期间未触发 boost）。推导其 `(level, used)` 状态转移并说明其为何不会长期停留在 Q0。",
              steps: [
                "第 1 轮运行 1 tick：`policy_tick` 将 `used` 从 `0` 递增为 `1`（$< 2$），留在 Q0，返回 `0`。",
                "调用 `pause(3)` 转入 `SLEEPING`：睡眠期间不调用 `policy_tick`，`used` 维持为 `1`。",
                "3 ticks 后唤醒：`policy_wake` 保持 `level = 0, used = 1` 不变（防止通过睡眠重置预算），Job 2 重新进入 Q0 队尾。",
                "第 2 轮获调度运行 1 tick：`policy_tick` 将 `used` 从 `1` 递增至 `2 == P2_HIGH`，触发降级：`level = 1, used = 0`，返回 `1`。"
              ],
              answer: "由于 `used` 在跨睡眠周期内持续累计（对应 OSTEP 改进规则 4），即使单次 CPU 突发仅为 1 tick，累计满 2 ticks 后仍会降级至 Q1，直至下一次 50-tick 全局提升才返回 Q0。"
            }
          }
        ]
      },

      /* ==================== TOPIC 2: P3 & A4 ==================== */
      {
        id: "3150-projects-p3-a4",
        title: "机考核心 II · Project 3 (xv6 虚拟内存) 与 Assignment 4 (xv6 文件系统)",
        subtitle: "RISC-V Sv39 页表 / mprotect / 自动增长栈 + A4 大文件与符号链接（Dec 20 截止）",
        priority: "must",
        tags: ["必考", "机试/Project", "内存", "文件系统"],
        weightHint: "极高 · 期中后两项 xv6 内核实验",
        summary: "系统梳理期中后两项 xv6 内核实验的数据结构与实现规范：Project 3 覆盖 RISC-V Sv39 三级页表解码、缺页异常处理、`sys_mprotect`（W^X 与 `sfence_vma`）及自动增长用户栈；Assignment 4 覆盖 13 槽双二级间接块大文件（131,338 块）与符号链接追踪。",
        refs: [
          { label: "Project 3 Archive (ZIP)", path: "../data/CSC3150/bb/Root/Project3.zip" },
          { label: "Project 3 Tutorial", path: "../data/CSC3150/bb/Tutorials/TUTORIAL-proj3(1).pdf" },
          { label: "Assignment 4 Archive (ZIP)", path: "../data/CSC3150/bb/Root/2026fall_A4.zip" }
        ],
        concepts: [
          {
            id: "3150-p3-sv39-pgdump",
            title: "Project 3 Task 1–2：RISC-V Sv39 页表、`pgdump` 解码与 Guard Page",
            enTerm: "RISC-V Sv39 & Guard Page",
            importance: "core",
            explanation: "**硬件与页表结构**：xv6 运行于 RISC-V **Sv39** 分页模式下，64 位虚拟地址仅使用低 **39 位**（用户空间上限 `MAXVA = 1L << 38`），划分为 **L2 (9b) | L1 (9b) | L0 (9b) | Offset (12b)**。每级页表含 512 项 8 字节 PTE，恰好占 1 个 4 KB 物理页（$512 \\times 8\\text{ B} = 4096\\text{ B}$），根页表物理页号存于 `satp` 寄存器（`MODE = 8`）。\n\n**关键地址与路径**：\n1. **位操作宏（`kernel/riscv.h`）**：`PX(level, va) = (va >> (12 + 9*level)) & 0x1FF`；`PTE2PA(pte) = (pte >> 10) << 12`；`PTE_FLAGS(pte) = pte & 0x3FF`。\n2. **高地址固定三页（`memlayout.h`）**：`TRAMPOLINE`（`0x3ffffff000`，仅内核可读执行 `0x4B`）、`TRAPFRAME`（`0x3fffffe000`，仅内核读写 `0xC7`）、`USYSCALL`（`0x3fffffd000`，用户只读共享页存放 `pid`，使 `ugetpid()` 无需经 `ecall` 陷入内核，原理同 Linux vDSO）。\n3. **`sbrk` 与 `sbrklazy`**：`sbrk`（`SBRK_EAGER`）立即经 `growproc → uvmalloc` 分配物理帧并建页表项；`sbrklazy` 仅增大 `p->sz`（对应 `pte = 0x0`），待首次访存触发 `scause = 13`（load）或 `15`（store）后由 `usertrap() → vmfault()` 按需执行 `kalloc + memset(0) + mappages`。\n4. **Guard Page 终止路径（Task 2）**：`exec` 为栈下方的 Guard Page 分配物理页后调用 `uvmclear()` 清除 `PTE_U`（`perm = 0x07`）。用户态越界访问该页触发 `scause 13/15`，`usertrap()` 调用 `vmfault()`，后者检测到 `ismapped(pagetable, va) == 1` 而返回 `0`，`usertrap()` 随后记录异常并执行 `setkilled(p) → kexit(-1)` 终止进程。",
            table: {
              caption: "Project 3 `pgdump` 常见 PTE 低 8 位权限码对照（Bit 7..0 = D A G U X W R V）",
              headers: ["Hex (`perm`)", "Binary", "标志位组合", "典型映射区域"],
              rows: [
                ["`0x5B`", "`0101 1011`", "`V R X U A`", "用户代码段（text，已取指执行，不可写）"],
                ["`0x17`", "`0001 0111`", "`V R W U`", "已映射但尚未访问的用户数据、堆或栈页"],
                ["`0xD7`", "`1101 0111`", "`V R W U A D`", "已读且已写入的用户数据、堆或栈页（硬件置 A、D）"],
                ["`0x07`", "`0000 0111`", "`V R W` (无 `U`)", "栈保护页 Guard Page（用户态访问即触发权限缺页）"],
                ["`0xC7`", "`1100 0111`", "`V R W A D`", "Trapframe（仅 S-mode 内核读写）"],
                ["`0x4B`", "`0100 1011`", "`V R X A`", "Trampoline（仅 S-mode 内核可执行）"],
                ["`0x0`", "`0000 0000`", "未映射", "Lazy 堆未访问页或地址空洞"]
              ]
            },
            pitfalls: [
              "**Guard Page 已映射仍触发缺页的原因**：硬件地址翻译同时检查有效位 `PTE_V` 与特权级权限位（U-mode 访问要求 `PTE_U = 1`），权限不足同样触发 `scause 12/13/15`。",
              "**硬件维护的 `A`/`D` 位不可清零**：xv6 启用硬件自动置位 Accessed 与 Dirty 位，实现 `sys_mprotect` 时必须通过位掩码保留原有 `PTE_A` 与 `PTE_D`。"
            ]
          },
          {
            id: "3150-p3-mprotect",
            title: "Project 3 Task 3：`sys_mprotect()` 与 TLB 刷新",
            enTerm: "mprotect & W^X & sfence_vma",
            importance: "core",
            explanation: "**接口定义**：`int mprotect(void *addr, uint64 len, int prot)` 修改虚拟地址区间 `[addr, PGROUNDUP(addr + len))` 的访问权限（`PROT_NONE = 0, PROT_READ = 1, PROT_WRITE = 2, PROT_EXEC = 4`，声明于 `kernel/mman.h`）。\n\n**6 项实现约束**：\n1. **参数合法性**：`addr` 须页对齐（`addr % PGSIZE == 0`），`len > 0`，且校验 `addr + len` 无无符号整型溢出。\n2. **两轮遍历保证原子性**：首轮仅校验区间内所有页均满足 `< p->sz` 且为有效用户页（`PTE_V | PTE_U`）；任一页不满足即返回 `-1` 且不改动任何既有权限。\n3. **W^X 策略（Write XOR Execute）**：禁止同时启用 `PROT_WRITE` 与 `PROT_EXEC`，以防止向可执行页注入代码。\n4. **RISC-V Sv39 硬件编码约束**：`R = 0, W = 1` 为硬件保留非法组合，因此请求 `PROT_WRITE` 时必须同时包含 `PROT_READ`（否则返回 `-1`）；仅设置 `PROT_EXEC` 在 RISC-V 下合法。\n5. **标志位保留**：仅改写 `PTE_R | PTE_W | PTE_X`，保持 `PPN` 以及 `PTE_V / PTE_U / PTE_G / PTE_A / PTE_D` 不变。\n6. **TLB 一致性刷新**：全部页表项修改完成后必须执行 `sfence_vma()`，否则处理器会继续命中 TLB 中缓存的旧权限（例如将页面改为只读后仍允许写入，导致 `mprotecttest` 失败）。",
            pitfalls: [
              "**单轮边查边改破坏原子性**：若在单次循环中修改前几页后遇到中间未映射页而返回 `-1`，前面已修改的页面权限将处于不一致状态。",
              "**`PROT_NONE` 在 Sv39 中的编码边界**：在 RISC-V Sv39 规范中，`PTE_V = 1` 且 `R = W = X = 0` 表示指向下级页表的非叶子指针；`kernel/vm.c` 中的 `freewalk()` 会将此类 PTE 视作页目录递归访问而引发异常。实现 `PROT_NONE` 时需严格遵循 `mprotecttest` 与 `walk()`/`freewalk()` 的约束（例如清除 `PTE_U` 或对不可访问页做专门处理）。"
            ]
          },
          {
            id: "3150-p3-stackgrow",
            title: "Project 3 Task 4：自动增长用户栈（Auto-Growing Stack）",
            enTerm: "On-Demand Stack Growth",
            importance: "core",
            explanation: "**内存布局迁移**：将用户栈从紧邻代码段上方的固定 1 页迁移至高地址预留区间 `[STACK_LIMIT, STACK_TOP)`（`memlayout.h` 中定义 `STACK_TOP = USYSCALL - PGSIZE`、`MAX_STACK_PAGES = 16`、`STACK_LIMIT = STACK_TOP - MAX_STACK_PAGES * PGSIZE`）。\n\n**执行流程与联动修改点**：\n- **初始化（`exec.c`）**：仅映射最顶端 1 页 `[STACK_TOP - PGSIZE, STACK_TOP)`，设初始 `sp = STACK_TOP`；`p->sz` 仅记录低地址区间 `[0, heap_end)`，不再包含栈区，并在 `struct proc` 中记录当前栈底 `stack_bottom`。\n- **按需扩栈判定（`vmfault()`）**：仅当缺页页号恰好为紧邻 `stack_bottom` 下方的单页（`va_page == stack_bottom - PGSIZE`）且 `va_page >= STACK_LIMIT` 时，执行 `kalloc` + 清零 + `mappages(..., PTE_R|PTE_W|PTE_U)` 并更新 `stack_bottom`。跨越 Guard Page 访问更低地址（`reject-gap`）或低于 `STACK_LIMIT`（`reject-overflow`）时须返回 `0` 以终止进程。\n- **4 处内核联动修改**：\n  1. **内核代访用户栈缓冲**：`read`、`write`、`open`、`exec` 经由 `copyin` / `copyout` / `copyinstr` 访问未分配栈页时，须经 `vmfault` 自动触发扩栈。\n  2. **堆上限不越界**：`sys_sbrk`（含 lazy 模式）与 `growproc` 须保证新 `sz <= STACK_LIMIT`（等于 `STACK_LIMIT` 合法，超出失败）；负参数缩堆不得误回收栈页。\n  3. **`kfork()` 继承栈区间**：原 `uvmcopy` 仅复制 `[0, p->sz)`，须额外复制 `[p->stack_bottom, STACK_TOP)` 并继承 `stack_bottom` 字段。\n  4. **退出与 `exec` 失败回收**：原 `proc_freepagetable` / `uvmfree` 仅解除 `[0, sz)` 映射，须额外对已映射栈页执行 `uvmunmap`，否则 `freewalk()` 遇到残留叶子 PTE 将直接触发 `panic(\"freewalk: leaf\")`。",
            pitfalls: [
              "**`MAX_STACK_PAGES` 宏值差异**：`TUTORIAL-proj3(1).pdf` 正文示例给出 32，而 starter 代码 `kernel/memlayout.h` 定义 `#define MAX_STACK_PAGES 16`。编码时应始终引用 `STACK_TOP`、`STACK_LIMIT`、`MAX_STACK_PAGES` 宏，避免硬编码常量。",
              "**相同虚拟栈地址的隔离与 ASLR**：不同进程共享相同用户栈顶虚拟地址 `STACK_TOP` 但各自拥有独立页表（切换时更新 `satp`），物理帧完全隔离。现代 OS 常结合 Stack ASLR 随机化栈地址以降低内存破坏攻击可预测性，代价是增加页表树中间页开销与调试非确定性。"
            ]
          },
          {
            id: "3150-a4-largefile",
            title: "Assignment 4 Task 1：xv6 大文件双二级间接索引（`bmap` 与 `itrunc`）",
            enTerm: "Doubly-Indirect Inode Mapping",
            importance: "core",
            explanation: "**数据结构变更**：原版 xv6 inode 采用 12 直接 + 1 一级间接（共 13 槽，最大文件 268 块）。Assignment 4 在**保持 `addrs[13]` 总槽位数及磁盘 `struct dinode` 64 字节大小不变**的约束下，改为 **10 直接 + 1 一级间接 + 2 二级间接**，并要求同步修改 `kernel/fs.h`（`struct dinode`）与 `kernel/file.h`（`struct inode`）。",
            formulas: [
              {
                label: "A4 宏定义与最大文件容量",
                latex: String.raw`\text{NINDIRECT} = \frac{1024}{4} = 256,\quad \text{DNINDIRECT} = 256^2 = 65{,}536,\quad \text{MAXFILE} = 10 + 256 + 2 \times 65{,}536 = 131{,}338\text{ blocks}`,
                note: "最大逻辑文件字节数 $= 131{,}338 \\times 1024 = 134{,}490{,}112\\text{ bytes} \\approx 128.26\\text{ MiB}$。"
              },
              {
                label: "双二级间接块下标换算（令 $r = bn - 10 - 256 = bn - 266$）",
                latex: String.raw`\text{slot} = 11 + \left\lfloor \frac{r}{65{,}536} \right\rfloor \in \{11, 12\},\quad i_1 = \left\lfloor \frac{r \bmod 65{,}536}{256} \right\rfloor,\quad i_2 = r \bmod 256`,
                note: "槽 11 映射 `266..65,801`；槽 12 映射 `65,802..131,337`。"
              }
            ],
            code: {
              lang: "c",
              title: "Assignment 4 Task 1：`bmap()` 与 `itrunc()` 二级间接核心实现",
              content: String.raw`// kernel/fs.h (须与 file.h 中 struct inode 保持一致)
#define NDIRECT    10
#define NINDIRECT  (BSIZE / sizeof(uint))
#define DNINDIRECT (NINDIRECT * NINDIRECT)
#define MAXFILE    (NDIRECT + NINDIRECT + 2 * DNINDIRECT)
// struct dinode 与 struct inode 均声明: uint addrs[NDIRECT + 3];

// bmap() 接在 singly-indirect 分支之后 (此时 bn 已减去 NDIRECT)
bn -= NINDIRECT;
if (bn < 2 * DNINDIRECT) {
  int slot = NDIRECT + 1 + (bn / DNINDIRECT); // 11 或 12
  uint rem = bn % DNINDIRECT;
  uint i1  = rem / NINDIRECT;
  uint i2  = rem % NINDIRECT;

  if ((addr = ip->addrs[slot]) == 0) {
    if ((addr = balloc(ip->dev)) == 0) return 0;
    ip->addrs[slot] = addr;
  }
  bp = bread(ip->dev, addr);
  a = (uint *)bp->data;
  uint l2_addr = a[i1];
  if (l2_addr == 0) {
    if ((l2_addr = balloc(ip->dev)) == 0) { brelse(bp); return 0; }
    a[i1] = l2_addr;
    log_write(bp);
  }
  brelse(bp); // 先释放 L1 缓冲再读取 L2，防止同时持有多块缓冲锁或耗尽缓存

  bp = bread(ip->dev, l2_addr);
  a = (uint *)bp->data;
  if ((addr = a[i2]) == 0) {
    if ((addr = balloc(ip->dev)) == 0) { brelse(bp); return 0; }
    a[i2] = addr;
    log_write(bp);
  }
  brelse(bp);
  return addr;
}
panic("bmap: out of range");

// itrunc() 释放两个二级间接区（后序释放：数据块 -> L2 -> L1）
for (int s = 0; s < 2; s++) {
  int slot = NDIRECT + 1 + s;
  if (ip->addrs[slot]) {
    struct buf *bp1 = bread(ip->dev, ip->addrs[slot]);
    uint *a1 = (uint *)bp1->data;
    for (int i = 0; i < NINDIRECT; i++) {
      if (a1[i]) {
        struct buf *bp2 = bread(ip->dev, a1[i]);
        uint *a2 = (uint *)bp2->data;
        for (int j = 0; j < NINDIRECT; j++) {
          if (a2[j]) bfree(ip->dev, a2[j]);
        }
        brelse(bp2);
        bfree(ip->dev, a1[i]);
      }
    }
    brelse(bp1);
    bfree(ip->dev, ip->addrs[slot]);
    ip->addrs[slot] = 0;
  }
}`
            },
            pitfalls: [
              "**`fs.h` 与 `file.h` 结构体不匹配**：若仅修改 `struct dinode` 而漏改内存中的 `struct inode`，`ilock`/`iupdate` 的 `memmove` 将越界覆写相邻内核字段。",
              "**日志写入或缓冲释放遗漏**：修改间接块后未调用 `log_write(bp)` 将破坏崩溃一致性；错误返回分支前未调用 `brelse(bp)` 将引发 Buffer Cache 锁泄漏与阻塞死锁。",
              "**未重建磁盘镜像**：修改磁盘布局后须执行 `make clean` 以清除旧的 `fs.img`，否则内核将按新布局解析旧格式磁盘镜像。"
            ],
            workedExample: {
              title: "Assignment 4 Written Q1 推导：定位逻辑块 266、65,801、65,802",
              problem: "已知 `NDIRECT = 10`、1 个一级间接槽（`addrs[10]`）、2 个二级间接槽（`addrs[11]`、`addrs[12]`），`BSIZE = 1024`，每指针 4 字节（`NINDIRECT = 256`, `DNINDIRECT = 65536`）。求零基逻辑块号 `bn = 266, 65801, 65802` 对应的 inode 槽位与各级索引。",
              steps: [
                "`bn = 266`：跳过直接块 `0..9`（10 块）与一级间接块 `10..265`（256 块），偏移 $r = 266 - 266 = 0 < 65{,}536$，落入 **`ip->addrs[11]`**，L1 索引 $= \\lfloor 0/256 \\rfloor = 0$，L2 索引 $= 0 \\bmod 256 = 0$。",
                "`bn = 65,801`：偏移 $r = 65{,}801 - 266 = 65{,}535 < 65{,}536$，仍位于第 1 个二级间接槽 **`ip->addrs[11]`**，L1 索引 $= \\lfloor 65{,}535/256 \\rfloor = 255$，L2 索引 $= 65{,}535 \\bmod 256 = 255$（该槽末块）。",
                "`bn = 65,802`：偏移 $r = 65{,}802 - 266 = 65{,}536$，进入第 2 个二级间接槽 **`ip->addrs[12]`**，槽内偏移 $= 65{,}536 - 65{,}536 = 0$，L1 索引 $= 0$，L2 索引 $= 0$。",
                "容量扩展机理：将原有 12 个直接槽缩减 2 个用于安放 2 个二级间接槽（总槽位数仍为 $10 + 1 + 2 = 13$），单槽寻址能力由 1 块提升至 $256^2 = 65{,}536$ 块，总容量为 $10 + 256 + 2 \\times 65{,}536 = 131{,}338$ 块。"
              ],
              answer: "`266 → addrs[11][0][0]`；`65,801 → addrs[11][255][255]`；`65,802 → addrs[12][0][0]`；总容量 `131,338` 块（`134,490,112` B）。"
            }
          },
          {
            id: "3150-a4-symlink",
            title: "Assignment 4 Task 2：xv6 符号链接（`sys_symlink` 与 `sys_open`）",
            enTerm: "Symbolic Links & O_NOFOLLOW",
            importance: "core",
            explanation: "**机制与数据结构定义**：符号链接（软链接）是类型为 `T_SYMLINK`（定义于 `kernel/stat.h`）的独立 inode，其数据块存储**目标路径字符串**（区别于硬链接直接共享同一 inode 编号）。\n\n**系统调用执行规范**：\n- **`sys_symlink(target, path)`**：\n  1. 读取参数 `target` 与 `path`（长度 `< MAXPATH`），在 `begin_op() ... end_op()` 事务内调用 `create(path, T_SYMLINK, 0, 0)`。\n  2. 若 `path` 已存在，`create()` 因 `type != T_FILE` 自动释放锁并返回 `0`，因此对已存在路径重复创建软链返回 `-1` 且不覆盖原对象。\n  3. 允许悬空链接（`target` 不必存在）：经 `writei(ip, 0, (uint64)target, 0, strlen(target))` 写入目标路径后执行 `iunlockput(ip)`、`end_op()` 并返回 `0`。\n- **`sys_open()` 追踪流程**：仅当未设置 `O_CREATE` 且未设置 `O_NOFOLLOW` 时循环判断 `ip->type == T_SYMLINK`；设置深度上限（如 10）打破循环链接；经 `readi` 读出 `target` 并补 `\\0` 后，立即调用 `iunlockput(ip)` 再执行 `namei(target)` 与 `ilock(ip)`；追踪结束后若落至目录且 `omode != O_RDONLY` 须返回 `-1`。",
            code: {
              lang: "c",
              title: "Assignment 4 Task 2：`sys_symlink()` 与 `sys_open()` 追踪实现",
              content: String.raw`uint64 sys_symlink(void) {
  char target[MAXPATH], path[MAXPATH];
  struct inode *ip;
  if (argstr(0, target, MAXPATH) < 0 || argstr(1, path, MAXPATH) < 0)
    return -1;
  begin_op();
  if ((ip = create(path, T_SYMLINK, 0, 0)) == 0) {
    end_op();
    return -1; // path 已存在或父目录无效，不覆盖既有项
  }
  int len = strlen(target);
  if (writei(ip, 0, (uint64)target, 0, len) != len) {
    iunlockput(ip);
    end_op();
    return -1;
  }
  iunlockput(ip);
  end_op();
  return 0;
}

// sys_open() 内（位于 else 分支 ilock(ip) 之后，检测 O_NOFOLLOW）:
if (!(omode & O_CREATE) && !(omode & O_NOFOLLOW)) {
  int depth = 0;
  char target[MAXPATH];
  while (ip->type == T_SYMLINK) {
    if (++depth > 10) { iunlockput(ip); end_op(); return -1; } // 超过深度上限，中止循环链接
    int n = readi(ip, 0, (uint64)target, 0, sizeof(target) - 1);
    if (n <= 0) { iunlockput(ip); end_op(); return -1; }
    target[n] = '\0';
    iunlockput(ip);            // 先释放当前 inode 锁与引用，再解析 target
    if ((ip = namei(target)) == 0) { end_op(); return -1; } // 悬空链接打开失败
    ilock(ip);
  }
  if (ip->type == T_DIR && omode != O_RDONLY) {
    iunlockput(ip); end_op(); return -1;
  }
}`
            },
            pitfalls: [
              "**自死锁与引用泄漏风险**：若持有软链 `ip` 的锁期间调用 `namei(target)`，当遇到自环链接 `a -> a` 时，`namei` 返回同一 `ip` 后再次 `ilock(ip)` 将导致线程自锁阻塞，同时未释放的旧 `ip` 会造成 `itable` 引用泄漏。",
              "**字符串终止符缺失**：若 `writei` 仅写入 `strlen(target)` 字节，则 `readi` 读取后必须手动添加 `target[n] = '\\0'`。",
              "**`link()` 与 `unlink()` 语义边界**：这两个系统调用不得追踪符号链接，`unlink(\"/link1\")` 删除的是符号链接本身而非其目标文件。"
            ],
            workedExample: {
              title: "Assignment 4 Written Q2 解析：链式软链、重名拒绝与 `O_NOFOLLOW`",
              problem: "依次执行：`symlink(\"/data/original\", \"/link1\")`、`symlink(\"/link1\", \"/link2\")`、`symlink(\"/data/other\", \"/link1\")`。回答：(1) 第 3 次调用返回值及原因；(2) `open(\"/link2\", O_RDONLY)` 最终打开哪个文件；(3) `open(\"/link2\", O_RDONLY | O_NOFOLLOW)` 的行为差异。",
              steps: [
                "(1) 第 3 次 `symlink` 返回 **`-1`**（失败）：`/link1` 目录项已存在，`create(path, T_SYMLINK, ...)` 拒绝覆盖已有路径，原 `/link1 -> /data/original` 保持不变。",
                "(2) `open(\"/link2\", O_RDONLY)` 打开 **`/data/original`**：`namei(\"/link2\")` 得 `T_SYMLINK` inode → 读取目标 `\"/link1\"` → `namei(\"/link1\")` 得 `T_SYMLINK` inode → 读取目标 `\"/data/original\"` → `namei(\"/data/original\")` 得常规文件 `T_FILE` 并返回其文件描述符。",
                "(3) `open(\"/link2\", O_RDONLY | O_NOFOLLOW)` 不追踪符号链接，直接打开 **`/link2` 自身的 `T_SYMLINK` inode**，`fstat()` 返回类型为 `T_SYMLINK`，读取其内容得到路径字符串 `\"/link1\"`。"
              ],
              answer: "(1) 返回 `-1` 且不覆盖；(2) `/link2 -> /link1 -> /data/original`；(3) 打开 `/link2` 自身的 `T_SYMLINK` inode。"
            }
          }
        ]
      },

      /* ==================== TOPIC 3: VM & PAGE TABLES ==================== */
      {
        id: "3150-vm-translation",
        title: "期中后核心 I · 虚拟内存、分段与多级页表 (L15–L16)",
        subtitle: "Base & Bounds · Segmentation · Paging · Multi-Level & Inverted Page Tables",
        priority: "must",
        tags: ["必考", "内存"],
        weightHint: "极高 · 样卷 Q6.3 & 位拆分必考",
        summary: "内存多路复用的三大目标——保护 (Protection)、地址翻译 (Translation) 与受控共享 (Controlled Overlap)。系统对比基址界限、分段、单级分页、多级页表与反向页表的空间开销与硬件机制。",
        refs: [
          { label: "L15 VM, Segments & Page Tables", path: "../data/CSC3150/bb/Lectures/lec15-memory1.pdf" },
          { label: "L16 Page Tables & Caching", path: "../data/CSC3150/bb/Lectures/lec16-memory2.pdf" }
        ],
        concepts: [
          {
            id: "3150-vm-bb-seg",
            title: "地址绑定、基址界限（Base & Bounds）与分段（Segmentation）",
            enTerm: "Base & Bounds / Segmentation",
            importance: "core",
            explanation: "早期多道程序无地址翻译时必须靠静态重定位加载器，且无保护。引入 **MMU (Memory Management Unit)** 实现动态硬件重定位：\n\n- **Base & Bounds**：每个进程一对硬件寄存器 `(Base, Bound)`。翻译时先检 $\\text{VA} < \\text{Bound}$（越界触发异常），再算 $\\text{PA} = \\text{Base} + \\text{VA}$。\n  - **三大缺陷**：产生**外部碎片**（进程大小不一，换入换出留下零散空洞）、无法高效支持**稀疏地址空间**（堆与栈间巨大空洞白占物理内存）、难以进程间**共享代码段**。\n- **分段 (Segmentation)**：将虚拟地址拆分为 `Seg# | Offset`，段表每项存 `(Base, Limit, Valid, Perm)`。支持稀疏空间与按段共享（如代码段只读共享），但段长可变导致物理内存仍存在严重的**外部碎片**，换出换入必须整段搬迁。",
            formulas: [
              {
                label: "分段地址翻译与越界检查",
                latex: String.raw`\text{if } \text{Valid}[s] = 1 \land \text{offset} < \text{Limit}[s]:\quad \text{PA} = \text{Base}[s] + \text{offset}`,
                note: "例（L15 16-bit 4 段）：高 2 位 `Seg#`，低 14 位 `Offset`。`0x4050 = 0100 0000 0101 0000` → `Seg#=1`, `Offset=0x0050` → 若 `Base[1]=0x4800, Limit[1]=0x1400`，则 `PA = 0x4850`。"
              }
            ],
            pitfalls: [
              "**外部碎片 vs 内部碎片**：外部碎片发生在已分配块**之间**（总空闲够但无足够大的连续块，常见于 B&B / 分段）；内部碎片发生在已分配块**内部**（块太大没用完，如分页最后一页平均浪费半页）。"
            ]
          },
          {
            id: "3150-vm-paging-multilevel",
            title: "分页与多级页表（位拆分、PTE 标志位与写时复制）",
            enTerm: "Multi-Level Page Tables & PTE",
            importance: "core",
            explanation: "**机制与数据结构定义**：**分页 (Paging)** 将物理内存划分为等长固定帧（常见 4 KB），彻底消除外部碎片；各物理帧彼此等价，可通过位图（Bitmap）或空闲链表管理分配。\n\n- **单级扁平页表的空间开销问题**：32 位虚拟地址搭配 4 KB 页（12 位页内偏移）共含 $2^{20} = 1\\text{M}$ 个虚拟页，单进程页表需 4 MB 连续物理内存；48 位虚拟地址搭配 8 B PTE 需 $2^{36} \\times 8\\text{ B} = 512\\text{ GB}$ / 进程，无法直接连续分配。\n- **多级页表（树状结构）**：将 VPN 拆分为多层索引，使**每张子页表恰好占用 1 个 4 KB 物理页**。未使用的虚拟地址空洞在顶级目录中标记 `P = 0`，无需分配下级页表。\n  - **x86 32-bit（2 级）**：`10b (P1) | 10b (P2) | 12b (Offset)`，单表 $2^{10}=1024$ 项 $\\times 4\\text{ B} = 4\\text{ KB}$。\n  - **x86_64 48-bit（4 级）**：`9b | 9b | 9b | 9b | 12b`，单表 $2^9=512$ 项 $\\times 8\\text{ B} = 4\\text{ KB}$。\n  - **RISC-V Sv39（3 级，xv6）**：`9b (L2) | 9b (L1) | 9b (L0) | 12b`。\n- **基于 PTE 标志位的三类扩展机制（L16）**：\n  1. **Demand Paging**：当 `P = 0` 时，PTE 其余位可由内核存储该页在磁盘 swap 区的块地址。\n  2. **Copy-on-Write (`fork`)**：父子页表指向相同物理页并统一标为只读（`W = 0`）；任一方写入触发写保护缺页异常后，内核再分配新物理帧并复制页面内容。\n  3. **Zero-Fill-on-Demand**：新分配堆页先标为无效，待首次访存触发缺页时再分配清零物理页。",
            formulas: [
              {
                label: "单张页表项数与页表树层数公式",
                latex: String.raw`\text{Offset bits} = \log_2(\text{PageSize}),\quad \text{Entries/Table} = \frac{\text{PageSize}}{\text{PTE Size}},\quad \text{Index bits/level} = \log_2(\text{Entries/Table})`,
                note: "上下文切换时仅需更新页表基址寄存器 PTBR（x86 `CR3` 或 RISC-V `satp`），并在无 ASID 支持时刷新 TLB。"
              }
            ],
            workedExample: {
              title: "例题：对比 32-bit 稀疏进程单级页表与两级页表的内存开销",
              problem: "32 位虚拟地址空间，页大小 4 KB，PTE 占 4 字节。某进程仅使用低地址 4 MB（代码、数据与堆）和高地址 4 KB（栈）。计算单级页表与两级页表（`10-10-12`）各自占用的页表内存。",
              steps: [
                "**单级页表**：必须连续覆盖全部 $2^{32-12} = 2^{20}$ 个虚拟页，总开销为 $2^{20} \\times 4\\text{ B} = \\mathbf{4\\text{ MB}}$。",
                "**两级页表**：1 张顶层页目录（Page Directory）固定占 **4 KB**（1024 项，每项覆盖 $1024 \\times 4\\text{ KB} = 4\\text{ MB}$ 虚拟地址范围）。",
                "低地址 4 MB 落于 `PD[0]` 指向的 **1 张**二级页表（4 KB）；高地址 4 KB 落于 `PD[1023]` 指向的 **1 张**二级页表（4 KB）；其余 1022 个页目录项均置 `P = 0`，不分配子表。",
                "总计仅占用 $1 + 1 + 1 = 3$ 张页表，即 $3 \\times 4\\text{ KB} = \\mathbf{12\\text{ KB}}$（节省 99.7% 页表内存）。"
              ],
              answer: "单级页表占 **4 MB**；两级页表仅占 **12 KB**（代价是 TLB 缺失时须执行 2 次内存查表）。"
            }
          },
          {
            id: "3150-vm-inverted",
            title: "反向页表（Inverted Page Table）与翻译方案全景对比",
            enTerm: "Inverted Page Table",
            importance: "high",
            explanation: "前向页表（Forward Page Table，含单级与多级）的大小与**虚拟内存**成正比；当进入 64 位海量虚拟空间时，即使多级页表树也可能很深。**反向页表**采用全局哈希表，仅按**物理内存帧数**建表（表项按 `Hash(PID, VPN)` 索引，映射至物理帧号 PPN）。\n\n- **优势**：页表总大小仅取决于物理 RAM 大小，与虚拟地址宽度与进程数解耦。\n- **劣势**：哈希冲突链管理复杂（常需硬件支持）；页表访问失去空间局部性（缓存命中率差）；共享内存页面较难表示。",
            table: {
              caption: "地址翻译方案全景对比（L16 Slide 32）",
              headers: ["方案", "核心优势", "主要劣势"],
              rows: [
                ["Simple Segmentation", "上下文切换极快（段表在 CPU 寄存器中）；支持稀疏空间与段共享", "存在外部碎片；变长块难以换页到磁盘"],
                ["Single-Level Paging", "无外部碎片；分配与共享简单；仅需 1 次查表", "页表过大（正比于全部虚拟地址空间）；有轻微内部碎片"],
                ["Multi-Level Paging", "页表仅按实际使用虚拟页分配；单张表仅 1 页大，无需大块连续内存", "TLB 缺失时需多次访存遍历树（如 x86_64 需 4 次）"],
                ["Inverted Page Table", "页表总大小正比于物理内存帧数，极省 64 位空间", "哈希函数与冲突链复杂；无页表缓存局部性；共享难"]
              ]
            }
          }
        ]
      },

      /* ==================== TOPIC 4: TLB, DEMAND PAGING & REPLACEMENT ==================== */
      {
        id: "3150-tlb-demand-paging",
        title: "期中后核心 II · 缓存、TLB、按需分页与页面置换 (L16–L18)",
        subtitle: "Cache 4C Misses · TLB · AMAT/EAT · Demand Paging · FIFO/LRU/MIN/Clock · Working Set",
        priority: "must",
        tags: ["必考", "内存"],
        weightHint: "最高 · 样卷 Q6 单题占 22%",
        summary: "贯穿整个存储层次的核心逻辑是「用局部性做缓存」：SRAM 缓存 DRAM，TLB 缓存端到端页表翻译，DRAM 缓存磁盘页（Demand Paging）。掌握精确 EAT/AMAT 公式与四大页面置换算法手算。",
        refs: [
          { label: "L16 Caching & TLB Intro", path: "../data/CSC3150/bb/Lectures/lec16-memory2.pdf" },
          { label: "L17 TLB & Demand Paging", path: "../data/CSC3150/bb/Lectures/lec17-memory3.pdf" },
          { label: "L18 Page Replacement", path: "../data/CSC3150/bb/Lectures/lec18-memory4.pdf" }
        ],
        concepts: [
          {
            id: "3150-cache-tlb-amat",
            title: "硬件缓存组织、4C 缺失、TLB 与 AMAT / EAT 计算",
            enTerm: "Cache Organization, TLB & EAT",
            importance: "core",
            explanation: "**硬件缓存结构**：地址划分为 `Tag | Index (Set Select) | Block Offset (Byte Select)`。\n- **Direct Mapped**：每组 1 路（块 $b$ 固定映射至组 $b \\bmod S$）；**N-Way Set Associative**：每组 $N$ 路并行比对 Tag；**Fully Associative**：无 Index 位，全部表项并行比对 Tag（TLB 与页缓存因缺失代价极高通常采用全相联）。\n- **4C 缺失分类（L17）**：\n  1. **Compulsory（冷启动缺失）**：块首次被访问时产生，可通过**预取 (Prefetching)** 缓解。\n  2. **Capacity（容量缺失）**：缓存总容量小于工作集，需增大缓存容量。\n  3. **Conflict（冲突缺失）**：多块竞争同一缓存组，可通过增大容量或提高**相联度 (Associativity)** 缓解（全相联缓存不存在冲突缺失）。\n  4. **Coherence（一致性缺失）**：其他核心或 DMA/I/O 写入导致本地缓存行失效。\n- **写策略**：**Write-Through** 同步写入缓存与下层存储（读缺失不触发写回，但需写缓冲隐藏写延迟）；**Write-Back** 仅写缓存并置 Dirty 位，待脏块被替换时写回下层（减少下层写流量，按需分页采用 Write-Back）。\n- **TLB（Translation Lookaside Buffer）**：缓存近期使用的端到端 `VPN → (PPN, Perm, Dirty, Ref, Valid, ASID)` 映射（常见 128–512 项全相联；容量较大时可前置 4–16 项直接映射 TLB Slice）。\n  - **PIPT（物理索引物理标签）**：同一物理地址在缓存中唯一存放，上下文切换无需刷新数据缓存，但 TLB 位于访存关键路径。\n  - **VIPT 并行查表优化**：当 `Index + ByteOffset <= PageOffset`（例如 4 KB 直接映射 Cache 搭配 4 KB 页）时，页内偏移不受地址翻译影响，硬件可并行用虚拟偏移定位缓存组与用 VPN 查询 TLB，再以 TLB 输出的 PPN 校验物理 Tag。\n  - **TLB 失效条件**：不带 ASID 时切换页表须刷新 TLB；内核修改 PTE 权限（如 `sys_mprotect`）后须使对应 TLB 项失效。",
            formulas: [
              {
                label: "平均访存时间 (AMAT)",
                latex: String.raw`\text{AMAT} = h \cdot T_{\text{hit}} + (1 - h) \cdot (T_{\text{hit}} + T_{\text{penalty}}) = T_{\text{hit}} + (1 - h) \cdot T_{\text{penalty}}`,
                note: "多级缓存递归展开：$\\text{AMAT} = T_{L1} + m_{L1}\\big(T_{L2} + m_{L2} \\cdot T_{\\text{DRAM}}\\big)$。"
              },
              {
                label: "含 TLB 与 Cache（单级页表，忽略缺页）的期望 EAT",
                latex: String.raw`\text{EAT} = T_{\text{TLB}} + (1 - h_{\text{TLB}}) \cdot T_{\text{mem}} + T_{\text{cache}} + (1 - h_{\text{cache}}) \cdot T_{\text{mem}}`,
                note: "若采用 $k$ 级页表且页表未命中缓存，则每次 TLB 缺失的查表代价为 $k \\cdot T_{\\text{mem}}$。"
              }
            ],
            pitfalls: [
              "**确认 `MissTime` 串行约定**：L16 讲义（Slide 43）采用 `MissTime = HitTime + MissPenalty`（缓存缺失时仍计入 $T_{\\text{cache}}$，如样卷 Q6.4 情形 (b) 为 $10 + 5 + 100 = 115\\text{ ns}$）。",
              "**按需分页无 Conflict Miss**：任意虚拟页可映射至任意空闲物理帧（全相联），故不存在冲突缺失，但存在因置换策略过早淘汰活跃页引起的 **Policy Miss**。"
            ]
          },
          {
            id: "3150-demand-paging",
            title: "按需分页（Demand Paging）与缺页异常处理流程",
            enTerm: "Demand Paging & Page Fault",
            importance: "core",
            explanation: "**机制定义**：基于程序访存的时间与空间局部性，将物理 DRAM 作为磁盘（Backing Store / Swap）的**全相联写回缓存**（块大小为单页 4 KB），向进程提供容量大于物理内存的连续虚拟地址空间抽象。\n\n**缺页异常 (Page Fault) 6 步处理流程（同步异常，非异步中断）**：\n1. 指令访问虚拟地址 VA，MMU 查询 TLB 与页表发现 `P = 0`（或权限违例），硬件保存故障 PC 与故障 VA 并同步陷入内核。\n2. 内核判定访问合法性：若属于越界或权限违例则发送 `SIGSEGV` 或终止进程；若合法且目标页位于磁盘，则获取空闲物理帧或按置换策略选定牺牲页。\n3. 若牺牲页为脏页（`D = 1`），将其写回磁盘，将原 PTE 置为无效并使对应 TLB 项失效。\n4. 发起磁盘读 I/O 将目标页加载至该物理帧，并将当前线程置入等待队列，调度其他就绪线程运行以掩盖毫秒级 I/O 延迟。\n5. 磁盘读完成中断到达后，内核更新新 PTE（置 `P = 1`、写入 PPN 与权限位），刷新对应 TLB 项并唤醒原线程。\n6. 原线程恢复运行，**重新执行（Retry）此前触发缺页的同一条指令**。",
            formulas: [
              {
                label: "按需分页的有效访问时间（EAT）",
                latex: String.raw`\text{EAT} = T_{\text{mem}} + p \cdot T_{\text{page\_fault}}`,
                note: "L18 讲义算例：$T_{\\text{mem}}=200\\text{ ns}, T_{\\text{pf}}=8\\text{ ms}=8\\times 10^6\\text{ ns}$。若 $p=10^{-3}$，则 $\\text{EAT}=8.2\\,\\mu\\text{s}$（增至约 **41 倍**）；若要求性能退化小于 $10\\%$（$\\text{EAT}<220\\text{ ns}$），则须满足 $p < 2.5 \\times 10^{-6}$（每 40 万次访存至多 1 次缺页）。"
              }
            ]
          },
          {
            id: "3150-page-replacement",
            title: "页面置换算法、Bélády 异常、Clock 与工作集模型",
            enTerm: "FIFO / MIN / LRU / Clock / Working Set",
            importance: "core",
            explanation: "- **FIFO**：淘汰驻留时间最长的页面。实现开销低，但可能淘汰高频访问的活跃页面，且**不满足栈性质 (Stack Property)**，存在 **Bélády 异常**（增加物理帧数反而导致缺页次数上升）。\n- **MIN (OPT / Bélády 最优算法)**：淘汰**未来最久才会被再次访问**的页面。给出缺页率的理论下界基准，因需预知未来访存序列仅用于离线评估。\n- **LRU (Least Recently Used)**：基于历史访问时间近似未来局部性，淘汰**最久未被访问**的页面。满足栈性质（无 Bélády 异常），但每次访存更新精确链表开销过高；此外，在 $N$ 帧上循环顺序扫描 $N+1$ 页（如 3 帧循环访问 `A B C D`）时，每次访问均缺页（退化至与 FIFO 相同）。\n- **Clock（时钟 / 二次机会算法）**：低开销近似 LRU。物理帧按环形排列，硬件在页面被访问时将 `Use/Accessed` 位置 1；仅在缺页时顺时针移动指针：遇 `R = 1` 则清 `0` 并前进，遇 `R = 0` 则选中替换（若脏先写回），加载新页置 `R = 1` 后指针前移 1 格。当全部帧的 `R = 1` 时，扫描一圈清零后退化为 FIFO。\n- **Clock 扩展与软件模拟（L18）**：\n  - **Nth-Chance Clock**：为每页维护未访问轮次计数器，仅当连续 $N$ 轮清零均未被访问才淘汰（常设干净页 $N = 1$、脏页 $N = 2$，并在第 1 轮触发异步写回以降低淘汰同步等待）。\n  - **无硬件 `D`/`A` 位的软件模拟**：以只读权限 `W = 0` 模拟 `D` 位（首次写入陷入内核置软件 `D = 1` 后改 `W = 1`）；以无效位 `Valid = 0` 模拟 `A` 位（首次读写陷入内核置软件 `A = 1` 并恢复有效，时钟指针扫过时重新置无效）。\n- **工作集 (Working Set) 与颠簸 (Thrashing)**：进程在当前执行阶段频繁访问的页面集合构成其工作集。当分配帧数低于工作集规模时，命中率急剧下降，系统大量时间消耗在换入换出上（Thrashing）。偏斜访问分布常以重尾 **Zipf 模型**（$P(\\text{rank}) \\propto 1/r^\\alpha$）刻画。",
            workedExample: {
              title: "L18 讲义算例：Bélády 异常（FIFO 在 3 帧与 4 帧对比）",
              problem: "对引用序列 `A, B, C, D, A, B, E, A, B, C, D, E`，分别计算 FIFO 在 3 物理帧和 4 物理帧下的缺页次数。",
              steps: [
                "**3 帧 FIFO**：`A*` `[A]`, `B*` `[A,B]`, `C*` `[A,B,C]`, `D*` `[D,B,C]`, `A*` `[D,A,C]`, `B*` `[D,A,B]`, `E*` `[E,A,B]`, `A` hit, `B` hit, `C*` `[E,C,B]`, `D*` `[E,C,D]`, `E` hit，共 **9 次缺页**。",
                "**4 帧 FIFO**：`A*` `[A]`, `B*` `[A,B]`, `C*` `[A,B,C]`, `D*` `[A,B,C,D]`, `A` hit, `B` hit, `E*` `[E,B,C,D]`, `A*` `[E,A,C,D]`, `B*` `[E,A,B,D]`, `C*` `[E,A,B,C]`, `D*` `[D,A,B,C]`, `E*` `[D,E,B,C]`，共 **10 次缺页**。",
                "**成因分析**：LRU 与 MIN 满足栈性质（任意时刻 $X$ 帧内的页面集合均为 $X+1$ 帧内页面集合的子集），而 FIFO 不满足该包含关系。"
              ],
              answer: "3 帧缺页 **9 次**，扩至 4 帧后缺页反升至 **10 次**，验证 FIFO 存在 Bélády 异常。"
            }
          }
        ]
      },

      /* ==================== TOPIC 5: L19 MODERN MEMORY ==================== */
      {
        id: "3150-modern-memory",
        title: "期中后核心 III · 现代系统内存管理 (L19 · 系统论文精要)",
        subtitle: "AIFM (OSDI'20) · PagedAttention / vLLM (SOSP'23) · PF-LLM (ASPLOS'26 Best Paper)",
        priority: "must",
        tags: ["必考", "内存", "前沿系统"],
        weightHint: "高频概念题 · 严格对照 lec19-modern-memory.pdf",
        summary: "Lecture 19 阐述内存管理如何从被动、透明的单机 OS 分页演进为主动、语义感知与负载感知的内存调度，涵盖远端内存（Infiniswap / AIFM）、LLM 推理 KV Cache 分页（PagedAttention）及离线 LLM 辅助硬件预取（PF-LLM）。",
        refs: [
          { label: "L19 Modern Computer Systems: Memory", path: "../data/CSC3150/bb/Lectures/lec19-modern-memory.pdf" }
        ],
        concepts: [
          {
            id: "3150-modmem-aifm",
            title: "远端内存与语义鸿沟：Infiniswap 与 AIFM (OSDI'20)",
            enTerm: "Far Memory & AIFM",
            importance: "core",
            explanation: "**问题背景**：单机物理内存具有硬容量上限，按峰值配置内存成本极高。**远端内存 (Far Memory)** 借助高速网络（如 RDMA / 25GbE）借用集群内其他节点的空闲 DRAM。\n\n- **传统分页式远端内存（Infiniswap NSDI'17 / Fastswap EuroSys'20）的两类性能瓶颈**：\n  1. **语义鸿沟 (Semantic Gap)**：以 4 KB 页为换出粒度引发严重读写放大（应用仅访问小对象却需搬运整页）；且内核不了解应用数据结构（如链表或哈希表的逻辑遍历模式），难以有效预取。\n  2. **高内核处理开销 (High Kernel Overheads)**：每次缺页陷入内核 Page Fault Handler（约 $8\\,\\mu\\text{s}$）并伴随内核态网络轮询等待（约 $6\\,\\mu\\text{s}$），持续占用 CPU 周期；在本地内存比例降至 25% 时造成约 70% 性能损失。\n- **AIFM（Application-Integrated Far Memory）四项核心机制**：在**用户态运行时**按**对象粒度**管理本地与远端内存，兼顾接近手工 RDMA 的性能与编程透明性：\n  1. **Remoteable Data Structure Library**：提供 Array / List / HashTable 等容器与 `DerefScope`（在作用域内固定对象防止被驱逐）及 `don't cache` 提示，直接捕获应用语义并实现对象级预取。\n  2. **Userspace Runtime（基于 Shenango）**：访问远端对象时在用户态执行轻量线程 `Yield`，避免内核缺页陷入与忙等轮询。\n  3. **Pauseless Evacuator**：后台无停顿驱逐冷对象并压实本地内存空间。\n  4. **Remote Agent**：将轻量数据操作（如对象拷贝与过滤）下推至远端节点执行，缓解网络带宽低于本地 DRAM 带宽的约束。端到端吞吐较 Fastswap 提升 **13×**。",
            pitfalls: [
              "**区分 AIFM 与内核 Swap 机制**：AIFM 不依赖 OS 缺页异常，也不按 4 KB 页粒度换出；它通过 `DerefScope` 固定对象并由用户态指针检测与协程切换隐藏网络往返延迟。"
            ]
          },
          {
            id: "3150-modmem-pagedattn",
            title: "面向 LLM 推理的 KV Cache 分页：vLLM / PagedAttention (SOSP'23)",
            enTerm: "PagedAttention & KV Cache Paging",
            importance: "core",
            explanation: "**问题背景**：自回归 LLM 每生成 1 个新 token 都需缓存历史所有层的 Key/Value 向量（**KV Cache**），其显存占用规模大且随生成长度动态增长。\n\n- **传统连续分配系统的显存浪费（分段式连续预分配局限）**：因无法提前确定最终生成长度，传统推理框架按最大可能长度连续预分配显存，产生三类浪费——**内部碎片**（实际输出短于预留上限）、**预留浪费 (Reservation)**（为同一请求后续可能生成的 token 提前占用但当前未使用的槽位）、**外部碎片**（不同长度请求释放后留下的非连续空洞），实测仅 **20–40%** 的 KV 显存用于存储有效 token 状态。\n- **PagedAttention 架构设计**：将非连续固定块分页机制应用于 GPU KV Cache 管理：\n  - 将每个请求的逻辑 KV 序列切分为等长 **KV Block**（例如每块存 4 个 token），物理显存无需连续。\n  - 为每个请求维护 **Block Table**（逻辑块号 → 物理块号映射），定制 Attention GPU Kernel 跨越非连续物理块读取数据。\n  - **定量收益**：外部碎片降至 **0**，内部碎片严格限定在每序列末尾不足 1 个 block 内（总浪费 **$< 4\\%$**，有效显存利用率提升 **3–5×**，显著扩大并发 Batch Size 与系统吞吐）。\n- **基于引用计数与写时复制（Copy-on-Write）的多序列共享**：在 **Parallel Sampling** 与 **Beam Search** 中，多个解码分支共享相同 Prompt 对应的物理 KV Block，并为每个物理块维护**引用计数 (Reference Count)**；当某分支写入新 token 修改共享块（`refcount > 1`）时触发 **Copy-on-Write**，仅复制该单个物理块。",
            pitfalls: [
              "**PagedAttention 的设计权衡（L19 Slide 98）**：Block Size 选取对带宽利用率与碎片率影响显著；增加了 GPU Kernel 实现复杂度与 Block Table 间接寻址开销；在极短序列负载下收益相对有限。"
            ]
          },
          {
            id: "3150-modmem-pfllm",
            title: "离线 LLM 辅助硬件预取：PF-LLM (ASPLOS'26 Best Paper)",
            enTerm: "PF-LLM Hardware Prefetching",
            importance: "high",
            explanation: "**问题背景**：硬件预取是提升单核 IPC 与扩展宽发射处理器的关键手段（面积效益高于单纯增大末级缓存 LLC）。既有片上硬件预取器（Stride / Stream / Spatial / Temporal / Pointer Chaser 及 Ensemble 组合）均依赖在线学习，存在三类设计瓶颈：**启发式表收敛慢且易抖动、片上逻辑与存储预算严格受限、缺乏源代码与汇编上下文语义**。\n\n- **PF-LLM 架构（离线推理 + 极简在线硬件）**：\n  1. **Offline Training**：在 ChampSim 模拟器上穷举各 Load 指令 PC 的预取策略组合，以最低 AMAT 标注真值标签（**Prefetcher Selection**、**Prefetch Degree**、**Demand Request Filter**），微调轻量模型 `Qwen-2.5-Coder-0.5B-Instruct` 学习每条 load 指令前后各 128 行汇编上下文。\n  2. **Compile-time Inference**：编译期反汇编目标二进制，对每条 load 指令执行一次离线推理，生成按 PC 索引的 **Prefetch Hint Table (PHT)**。\n  3. **Runtime LMHint Hardware**：片上采用类似 TLB 结构的轻量 **Prefetch Hint Buffer** 缓存 PHT，按离线提示直接选择与过滤底层预取器组合，消除在线试错收敛延迟。在 SPEC 2017 基准测试上较最优单预取器提升 **+9.8% IPC**，较既有 Ensemble 提升 **+18.9% IPC**。",
            table: {
              caption: "Lecture 19 现代内存系统演进对照",
              headers: ["系统 / 论文", "核心技术瓶颈", "OS 原理映射与机制突破"],
              rows: [
                ["**Infiniswap** (NSDI'17)", "单机 DRAM 容量刚性受限", "保留 OS 透明分页抽象，将冷页换出至远端内存"],
                ["**AIFM** (OSDI'20)", "OS 分页语义鸿沟与高内核缺页/轮询开销", "用户态对象级换出 + `DerefScope` + 无停顿驱逐 + Remote Agent"],
                ["**PagedAttention** (SOSP'23)", "LLM KV Cache 连续预留分配仅 20–40% 利用率", "KV Block 分页 + Block Table + CoW 引用计数共享（浪费 $<4\\%$）"],
                ["**PF-LLM** (ASPLOS'26)", "片上在线预取收敛慢且缺乏代码语义", "离线微调 0.5B LLM 生成 PHT + 运行时轻量提示缓存路由"]
              ]
            }
          }
        ]
      },

      /* ==================== TOPIC 6: STORAGE & FILE SYSTEMS ==================== */
      {
        id: "3150-storage-fs",
        title: "期中后核心 IV · I/O、磁盘/SSD 与文件系统 (L20–L22)",
        subtitle: "PIO/DMA · HDD & SSD FTL · UNIX Inode/FFS · FAT/NTFS · Buffer Cache & Journaling",
        priority: "must",
        tags: ["必考", "文件系统"],
        weightHint: "极高 · 样卷 Q7 与 A4 理论基础",
        summary: "自底向上系统梳理存储软件栈：设备控制器与 DMA、机械硬盘时延建模与 SSD FTL 写放大、UNIX Inode/FFS 与 FAT/NTFS 磁盘布局、Buffer Cache 策略及崩溃一致性机制（fsck / CoW / Journaling）。",
        refs: [
          { label: "L20 I/O & Storage Devices", path: "../data/CSC3150/bb/Lectures/lec20-file-system1.pdf" },
          { label: "L21 Unix & Windows FS", path: "../data/CSC3150/bb/Lectures/lec21-file-system2.pdf" },
          { label: "L22 Buffering & Reliability", path: "../data/CSC3150/bb/Lectures/lec22-file-system3.pdf" }
        ],
        concepts: [
          {
            id: "3150-io-hdd-ssd",
            title: "I/O 交互机制、HDD 时延建模与 SSD FTL",
            enTerm: "PIO/DMA, HDD Latency & SSD FTL",
            importance: "core",
            explanation: "- **设备控制器编址**：**Port-Mapped I/O** 使用专用 `in`/`out` 指令访问控制端口；**Memory-Mapped I/O** 将控制器寄存器映射至物理地址空间，直接使用常规 `load`/`store` 指令读写。\n- **数据传输方式**：**PIO (Programmed I/O)** 由 CPU 逐字搬运数据，占用大量计算周期；**DMA (Direct Memory Access)** 由 CPU 配置传输描述符后交由控制器经总线直接写入主存，传输完毕后触发一次中断通知。\n- **设备驱动两半部与用户态时序接口**：**Top Half** 运行于系统调用路径，提交请求并挂起调用线程；**Bottom Half** 为中断服务例程（ISR），完成收尾并唤醒等待线程。用户态接口分为 **Blocking**（阻塞至完成）、**Non-blocking**（立即返回当前可传输字节数，可为 0）、**Asynchronous**（提交缓冲区指针后立即返回，完成时异步通知）。\n- **HDD 磁盘调度**：FIFO（公平但随机寻道开销大）、SSTF（优先服务最近磁道，存在远端请求饥饿风险）、**SCAN**（单向扫描至盘端后折返，无饥饿但偏向中间磁道）、**C-SCAN**（仅在单一扫描方向提供服务，回程空返，各磁道等待时间更均衡）。磁盘控制器通过 **LBA 逻辑块寻址**、SMR 叠瓦磁记录、Sector/Slip Sparing 与 Track Skewing 隐藏物理几何细节。\n- **SSD 闪存架构与 FTL**：\n  - 读与编程操作以 **Page（几 KB）** 为粒度（数十至数百 $\\mu\\text{s}$），但覆写前必须以 **Block（128–256 KB，含 64–258 页）** 为粒度执行**擦除 (Erase)**（毫秒级延迟且擦写次数有限：SLC 50k–100k 次，MLC 1k–10k 次）。\n  - **FTL (Flash Translation Layer)** 结合 **DRAM 间接映射表 + Copy-on-Write 日志式写入**：更新页时不原地擦除，而是写入新空闲页并更新 LBA → 物理页映射，后台执行 **Garbage Collection (GC)** 与 **Wear Leveling（磨损均衡）**，以控制**写放大 (Write Amplification = 闪存芯片实际写入字节 / 主机发出写入字节)**。",
            formulas: [
              {
                label: "HDD 单次 I/O 请求耗时公式",
                latex: String.raw`T_{\text{req}} = T_{\text{queue}} + T_{\text{ctrl}} + T_{\text{seek}} + T_{\text{rot}} + T_{\text{xfer}},\quad \overline{T}_{\text{rot}} = \frac{1}{2} \cdot \frac{60{,}000\text{ ms}}{\text{RPM}}`,
                note: "顺序读消除寻道与旋转等待开销，有效带宽可达随机读的 **100 倍以上**。"
              }
            ],
            workedExample: {
              title: "L20 讲义算例：随机读、同柱面读与顺序读有效带宽对比",
              problem: "已知磁盘平均寻道时间 5 ms，转速 7200 RPM，传输速率 50 MB/s，块大小 4 KB（4096 B）。计算随机读、同柱面随机读与同磁道顺序读的单块耗时及有效带宽。",
              steps: [
                "盘片旋转一周耗时 $= 60{,}000 / 7200 \\approx 8.33\\text{ ms}$（讲义近似取 $8\\text{ ms}$，故平均旋转延迟 $= 4\\text{ ms}$）。",
                "单块 4 KB 数据传输耗时 $= 4096 / (50 \\times 10^6) \\approx 0.082\\text{ ms}$。",
                "**随机读**：$5 + 4 + 0.082 = 9.082\\text{ ms} \\implies 4096 / 0.009082 \\approx \\mathbf{451\\text{ KB/s}}$。",
                "**同柱面随机读（无寻道）**：$4 + 0.082 = 4.082\\text{ ms} \\implies \\approx \\mathbf{1.00\\text{ MB/s}}$。",
                "**同磁道顺序读（无寻道与旋转等待）**：$0.082\\text{ ms} \\implies \\mathbf{50\\text{ MB/s}}$（约为随机读的 110 倍）。"
              ],
              answer: "随机读 **451 KB/s**，同柱面随机读 **1.0 MB/s**，顺序读 **50 MB/s**；这一数量级差异是 FFS 重点优化磁盘空间局部性与顺序布局的物理根源。"
            }
          },
          {
            id: "3150-unix-inode-ffs",
            title: "UNIX Inode 多级索引、目录解析与 BSD FFS 优化",
            enTerm: "UNIX Inode & Berkeley FFS",
            importance: "core",
            explanation: "**存储负载实证特征（FAST'07）**：文件数量上绝大多数为小文件，而存储字节总量上绝大多数集中于大文件。UNIX 文件系统由 **Superblock**（全局布局元数据）、**Inode/Block Free Bitmaps**、**Inode Table**、**目录项（`<filename, inumber>`）** 与 **Data Blocks** 构成。\n\n- **BSD 4.1 经典 Inode（4 KB 块，4 B 指针，每间接块含 $1024$ 指针）**：\n  - 12 直接指针：$12 \\times 4\\text{ KB} = 48\\text{ KB}$\n  - + 1 一级间接：$+ 1024 \\times 4\\text{ KB} = + 4\\text{ MB}$\n  - + 1 二级间接：$+ 1024^2 \\times 4\\text{ KB} = + 4\\text{ GB}$\n  - + 1 三级间接：$+ 1024^3 \\times 4\\text{ KB} = + 4\\text{ TB}$\n- **Berkeley FFS (BSD 4.2) 磁盘局部性优化**：\n  1. **Block Groups / Cylinder Groups**：将磁盘划分为多个柱面组，将文件的 inode、位图、目录项与数据块放置于同一柱面组内，消除跨越整盘的寻道延迟。\n  2. **Bitmap + First-Free 分配与 10% 空间预留**：优先为同一文件分配相邻空闲块，并保留至少 10% 空闲空间以抑制碎片化。\n  3. **隐藏旋转延迟**：采用 **Skip-sector Positioning（间隔扇区排布）** 为 CPU 处理留出时间窗口，或借助磁盘控制器 Track Buffer 执行 **Read-Ahead（预读）**。",
            workedExample: {
              title: "L21 讲义算例：UNIX Inode 读取指定逻辑块的磁盘访问次数",
              problem: "BSD Inode 含 12 个直接指针、1 个一级间接、1 个二级间接、1 个三级间接指针；块大小 4 KB，指针 4 字节（每间接块 1024 指针）。假设文件打开后 inode 已缓存在内存，分别求读取逻辑块 `#5`、`#23`、`#1100` 所需的磁盘访问次数。",
              steps: [
                "逻辑块区间划分：直接块 `0..11`（12 块）；一级间接 `12..1035`（1024 块）；二级间接 `1036..1,049,611`（$1024^2$ 块）。",
                "**Block #5**（$< 12$）：命中直接指针，需 **1 次**磁盘读（直接读取数据块）。",
                "**Block #23**（$12 \\le 23 \\le 1035$）：落入一级间接区，需 **2 次**磁盘读（1 次一级间接块 + 1 次数据块）。",
                "**Block #1100**（$1036 \\le 1100$）：落入二级间接区，需 **3 次**磁盘读（二级间接块 + 一级间接块 + 数据块）。"
              ],
              answer: "`#5` 需 **1 次**、`#23` 需 **2 次**、`#1100` 需 **3 次**（若题目未假设 inode 已缓存，则三者均需加 `1` 次用于先读 inode）。"
            }
          },
          {
            id: "3150-fat-ntfs",
            title: "FAT 与 Windows NTFS 文件系统对比",
            enTerm: "FAT vs Inode vs NTFS",
            importance: "core",
            explanation: "样卷 Q7.2 重点对比 UNIX Inode 与 FAT，L21/L22 进一步涵盖现代 Windows **NTFS**：\n\n- **FAT (File Allocation Table, MS-DOS)**：磁盘维护一张与数据块一一对应的全局单向链表数组 `FAT[]`。目录为 `<filename, first_block>` 线性列表且**将文件属性直接存入目录项**（故不原生支持多目录项共享同一元数据的经典硬链接）。根目录固定位于块 2；快速格式化仅重置 FAT 表空闲标记。\n- **NTFS (New Technology File System)**：以 **MFT (Master File Table)** 为核心，文件和目录均表示为 `<attribute: value>` 流：\n  - **小文件**：数据作为 Resident Data 属性直接内嵌于 MFT 记录中（0 次额外数据块读，克服 FFS 小文件空间与寻道开销）。\n  - **中等文件**：采用**变长区段 (Variable-length Extents: `(start, length)`)** 紧凑描述连续物理块。\n  - **大文件**：链接至其他 MFT 记录扩展 Extent 列表；目录以 **B-Tree** 组织以加速检索；硬链接通过在单条 MFT 记录下挂载多个 File Name 属性实现。",
            table: {
              caption: "三大经典文件系统核心对比（L21–L22）",
              headers: ["特性", "FAT (链式分配)", "UNIX Inode / FFS (索引分配)", "Windows NTFS (Extent + MFT)"],
              rows: [
                ["**块定位方式**", "目录给出首块号，沿 FAT 数组链表逐跳遍历", "Inode 直接指针与 1/2/3 级间接树直接索引", "小文件内嵌于 MFT；中大文件使用变长 Extents"],
                ["**随机访问**", "差：$O(N)$ 线性遍历链表", "优：$O(1)$（至多 3–4 次块读）", "优：Extent 区间直接定位"],
                ["**微小文件效率**", "一般（占用整块）", "较差（仍占 1 inode 与 1 数据块）", "优（Resident Data 直接存 MFT 内）"],
                ["**目录与硬链接**", "线性列表；属性存于目录，无原生硬链接", "目录存 `<name, inum>`；多目录项指同一 inode 即硬链接", "B-Tree 目录；MFT 多 File Name 属性支持硬链接"]
              ]
            }
          },
          {
            id: "3150-buffercache-journaling",
            title: "Buffer Cache、延迟写与崩溃一致性（fsck / CoW / Journaling）",
            enTerm: "Buffer Cache & Crash Consistency",
            importance: "core",
            explanation: "- **Buffer Cache（内核磁盘块缓存）**：缓存数据块、inode、目录块、空闲位图及路径名解析结果。\n  - **与 Demand Paging 的两项本质差异（L22 Slide 34）**：\n    1. **置换策略**：Buffer Cache 经由系统调用访问，调用频率远低于指令级访存，因此**能够承受完整精确 LRU 的链表维护开销**（面对全盘顺序扫描如 `find / -exec grep` 可配合 `Use-Once` 提示避免污染缓存）；Demand Paging 仅能采用 Clock 近似 LRU。\n    2. **脏块回写策略**：Buffer Cache 采用写回缓存（**Delayed Writes** 降低 `write()` 延迟、合并连续块分配、便于磁盘调度重排并消除短命临时文件落盘），但为限制崩溃数据丢失窗口，**即使热脏块也按固定周期强制刷盘**（Linux 默认 30 秒，应用层可调用 `fsync()` 立即落盘）。\n- **崩溃一致性三类机制**：\n  1. **有序写入 + `fsck`（FAT / FFS）**：按「数据块 → inode → 空闲位图 → 目录项」顺序落盘；异常崩溃后运行 `fsck` 扫描全盘元数据以修复孤立 inode（移入 `lost+found`）与位图不一致。**主要性能瓶颈**：恢复时间与**整盘容量**成正比，大容量磁盘重启恢复耗时极长。\n  2. **Copy-on-Write 文件系统（WAFL / ZFS）**：从不原地覆写已提交块，写入新版本块并自底向上构造新元数据路径，最后通过单次原子写切换根指针。\n  3. **Journaling / WAL（日志文件系统，如 Linux `ext3`/`ext4`、xv6 `log.c`）**：将跨多块的逻辑操作封装为**事务 (Transaction)**：\n     - 写入序列：`Start Trans` → 将全部更新顺序追加至磁盘 **Journal（Log）** → 写入 **`Commit`** 标记事务提交 → 后台异步回放（Checkpoint / Replay）至主文件系统并回收日志空间。\n     - **崩溃恢复**：仅需扫描有限长度的日志区（耗时与整盘总容量无关）——**同时含 `Start` 与 `Commit` 的事务执行重放 (Redo)**；**仅有 `Start` 无 `Commit` 的事务直接丢弃 (Discard)**。\n     - **Data Journaling 与 Metadata-Only Journaling**：全数据日志将文件内容写入磁盘两次（日志区与主数据区各一次），写带宽减半；现代文件系统普遍采用**仅日志元数据**模式（数据块直接写目标位置，元数据修改记入日志）。",
            pitfalls: [
              "**区分 Log-Structured FS 与 Journaled FS（L22 Slide 54）**：在 **Log-Structured FS** 中，全部文件数据永久以追加日志形式存储；在 **Journaled FS** 中，日志仅用于崩溃恢复，最终修改仍须写回主文件系统的固定结构。",
              "**Metadata-only Journaling 的落盘顺序要求**：应先确保新数据块落盘后再提交元数据日志（Ordered Mode），否则崩溃重放元数据后文件指针可能指向未写入有效内容的旧磁盘块。"
            ]
          }
        ]
      },

      /* ==================== TOPIC 7: DISTRIBUTED SYSTEMS (L23-26) ==================== */
      {
        id: "3150-distributed-sync",
        title: "期中后核心 V · 存储可靠性、分布式系统与数据处理 (L23–L26)",
        subtitle: "已同步 L23 (Reliability / RPC / NFS / E2E) 与 L24 (MapReduce / Spark RDD / 2PC / Paxos) · 覆盖样卷 Q8",
        priority: "must",
        tags: ["必考", "分布式"],
        weightHint: "样卷 Q8 占 6% · L23–L24 已同步",
        summary: "已从 Blackboard 完整同步 **L23 (`lec23-reliability-and-distributed-systems.pdf`)** 与 **L24 (`lec24-internet-and-data-processing-systems.pdf`)**，覆盖存储崩溃一致性（Careful Ordering / CoW / Journaling）、RPC 与序列化、NFS 弱一致性、Internet 沙漏模型与端到端原则、MapReduce / Spark RDD 容错，以及两将军问题与 Two-Phase Commit (2PC)。L25（Modern FS 论文）与 L26（Dec 17 复习课）待发布后增量补充。",
        refs: [
          { label: "L23 Reliability & Distributed Systems (PDF)", path: "../data/CSC3150/bb/Lectures/lec23-reliability-and-distributed-systems.pdf" },
          { label: "L24 Internet & Data Processing Systems (PDF)", path: "../data/CSC3150/bb/Lectures/lec24-internet-and-data-processing-systems.pdf" },
          { label: "2026 春季期末样卷 (Q8)", path: "../data/CSC3150/bb/Root/final-2026spring2.docx" }
        ],
        concepts: [
          {
            id: "3150-dist-reliability-rpc",
            title: "存储崩溃可靠性（Careful Ordering / CoW / Journaling）与 RPC 机制 (L23)",
            enTerm: "Reliability, Journaling & RPC",
            importance: "core",
            explanation: "**一、存储可靠性三种机制（L23 p.4–16）**：文件系统存在多块更新与缓存重排，断电会导致悬空指针或块泄漏。\n\n- **Careful Ordering（Berkeley FFS）**：按依赖顺序落盘（创建文件先写数据块 → inode → 目录项），避免悬空引用，但可能残留孤立块且同步写性能受限。\n- **Copy-on-Write (CoW)**：不原地覆写旧块，而是将修改写入新块并自底向上新建路径，最后原子替换根节点指针。\n- **Transactions & Journaling（WAL 日志）**：将一次文件系统操作封装为具备原子性、持久性的事务——先将变更顺序写入日志并落盘 Commit 记录，再异步 checkpoint 回主文件系统；崩溃恢复时重放已提交日志（Redo）并忽略未提交事务。\n\n**二、消息传递与 RPC（L23 p.26–44）**：\n\n- **数据表示与序列化**：跨主机通信需解决字节序差异（Big/Little Endian）与复杂对象扁平化（Protobuf / JSON / XML）。\n- **Remote Procedure Call (RPC)**：通过客户端 Stub（Marshaling 参数打包）与服务端 Stub（Unmarshaling 解包并分发）将远程调用封装为本地函数调用接口。\n- **核心局限**：**非原子故障（Partial / Non-atomic Failure）**——客户端超时后无法区分请求丢失、服务端执行前崩溃、还是执行后应答丢失；**性能开销**显著高于本地函数调用。",
            refs: [
              { label: "L23 Reliability & Distributed Systems (PDF)", path: "../data/CSC3150/bb/Lectures/lec23-reliability-and-distributed-systems.pdf" }
            ]
          },
          {
            id: "3150-dist-mapreduce-spark",
            title: "分布式数据处理：MapReduce、Spark RDD 与 HDFS (L24)",
            enTerm: "MapReduce, Spark RDD & HDFS",
            importance: "core",
            explanation: "**一、MapReduce 编程模型与容错（L24 p.28–45）**：\n\n- **四阶段数据流**：输入切分为 `(k1, v1)` → **Map** 并行生成中间键值对 `(k2, v2)` → **Shuffle & Sort** 按键哈希分区并聚合为 `(k2, list(v2))` → **Reduce** 归约输出最终结果至分布式存储（如 GFS / HDFS）。\n- **容错机制**：Master 周期性通过心跳检测 Worker 存活。若 **Map Worker 崩溃**，由于中间结果保存在本地磁盘，无论已完成还是进行中均需重算；若 **Reduce Worker 崩溃**，仅需重算未完成任务（已完成输出已写入全局持久化文件系统）。对**慢节点（Stragglers）**通过启动备份任务（Backup Tasks）缓解长尾延迟。\n\n**二、Apache Spark 与 RDD（L24 p.46–53）**：\n\n- **局限改进**：MapReduce 每次迭代均需将中间结果落盘至 HDFS，迭代型算法（如机器学习、日志挖掘）I/O 开销极大。\n- **RDD (Resilient Distributed Dataset)**：只读、分区的内存数据集。容错不依赖数据复制或检查点，而是记录**血缘图（Lineage Graph，即确定性转换算子序列）**——当某分区丢失时，仅需沿血缘图对该分区重新计算即可恢复。",
            refs: [
              { label: "L24 Internet & Data Processing Systems (PDF)", path: "../data/CSC3150/bb/Lectures/lec24-internet-and-data-processing-systems.pdf" }
            ]
          },
          {
            id: "3150-dist-schedule-sync",
            title: "后续讲义安排（L25 Modern FS 论文 & L26 Final Review）",
            enTerm: "L25–L26 Schedule",
            importance: "optional",
            explanation: "L23 与 L24 讲义已完成同步，剩余两讲排课如下：\n\n- **Lecture 25（Tue 12/15）· Modern Computer Systems: File System**：**Strata** (SOSP'17，跨介质 NVM/SSD/HDD 文件系统)、**Assise** (OSDI'20，利用客户端本地 NVM 提升分布式文件系统性能与可用性)、**Gemini** (SOSP'23，分布式训练内存检查点快速故障恢复)。\n- **Lecture 26（Thu 12/17）· Final Review**：期末总复习课，届时应确认机房考试题型、范围边界与允许携带的辅助材料。",
            refs: [
              { label: "Course Schedule (HTML)", path: "../data/CSC3150/site/schedule.html" }
            ]
          },
          {
            id: "3150-dist-nfs",
            title: "分布式文件系统与 NFS 弱一致性（Sample Paper Q8.1）",
            enTerm: "NFS Stateless & Weak Consistency",
            importance: "core",
            explanation: "**架构机制**：**NFS (Network File System)** 在 VFS 虚拟文件系统层下通过 RPC 将文件操作转发至远端服务器，使客户端能够以与本地文件一致的系统调用接口访问远端文件。\n\n- **无状态服务器 (Stateless Server)**：服务端不维护客户端打开文件表或当前读写偏移量，每个 RPC 请求自包含文件句柄（File Handle）、偏移量与字节数，且读写设计为**幂等 (Idempotent)**。因此服务端重启后客户端仅需重试请求即可恢复，无需重建崩溃前会话状态。\n- **客户端缓存与弱一致性 (Weak Consistency)**：\n  - 为避免每次读写均经网络传输，客户端在本地缓存数据块与文件属性。\n  - **变更检测**：客户端定时发送 `GETATTR` 轮询服务端比对修改时间戳 `mtime`（典型间隔 3–60 秒），或在重新 `open()` 时重新校验（Close-to-Open 语义）；若服务端版本更新，则令本地缓存失效并重新拉取。\n  - **陈旧读 (Stale Read)**：在缓存有效期未满前，或写入端本地写回缓存尚未刷回服务端前，其他客户端读取本地缓存会观测到旧版本数据。\n  - **并发写冲突**：由于缺乏跨客户端写锁且采用块级异步写回，多客户端并发写同一文件会产生块交错覆写或更新丢失（Lost Update）。",
            pitfalls: [
              "**对比 AFS (Andrew File System)**：AFS 服务端为有状态设计并维护 **Callback** 承诺，文件被修改时由服务端主动向持有缓存的客户端推送失效通知（整文件缓存 + Close-to-Open）；而 NFS 为**无状态服务端 + 客户端定期轮询**。"
            ]
          },
          {
            id: "3150-dist-2pc",
            title: "分布式原子提交：Two-Phase Commit (2PC) 与阻塞分析（Sample Paper Q8.2）",
            enTerm: "Two-Phase Commit (2PC)",
            importance: "core",
            explanation: "**协议目标与状态机**：2PC 确保跨多个分布式参与者节点的事务满足**全提交或全中止的原子性**，由单个 **Coordinator** 与若干 **Participants** 配合各自本地持久 WAL 日志执行：\n\n- **Phase 1（准备与投票阶段）**：\n  1. Coordinator 将 `START-2PC` 写入日志并广播 `VOTE-REQ`。\n  2. 各 Participant 检验本地提交条件：若可提交，先将 `PREPARED / VOTE-YES` **落盘写入持久日志**（随即进入**不确定态 Uncertain**，持锁等待且承诺服从协调者裁决），随后回复 `VOTE-YES`；否则写入 `ABORT` 日志立即本地中止并回复 `VOTE-NO`。\n- **Phase 2（决策与提交阶段）**：\n  1. Coordinator 收齐全部 `VOTE-YES` 后将 `GLOBAL-COMMIT` 写入持久日志（即**提交决策点 Commit Point**）并广播 `GLOBAL-COMMIT`；若收到任一 `VOTE-NO` 或发生超时，则写入 `GLOBAL-ABORT` 并广播 `GLOBAL-ABORT`。\n  2. Participant 收到最终决定后写日志执行提交或回滚，释放资源锁并回复 `ACK`。",
            table: {
              caption: "2PC 三类典型崩溃场景与阻塞性对照（对应样卷 Q8.2）",
              headers: ["故障场景", "协议行为与日志恢复", "阻塞判定"],
              rows: [
                ["**场景 1**：协调者在发完 `VOTE-REQ` 前崩溃", "未收到请求的参与者超时自行 `ABORT`；协调者恢复后日志无 `COMMIT` 记录，广播 `GLOBAL-ABORT`", "未投 `YES` 节点**不阻塞**；已提前回复 `YES` 的节点处于不确定态，**阻塞**至获知中止决定"],
                ["**场景 2**：全员投 `YES`，协调者在发送决定前崩溃", "各参与者无法获知协调者是在落盘 `COMMIT` 日志之前还是之后崩溃；即使彼此通信也均处于不确定态", "**全部参与者阻塞**（2PC 单点协调者故障的核心局限）"],
                ["**场景 3**：$P_1$ 已收 `GLOBAL-COMMIT`，$P_2$ 等待时协调者崩溃", "$P_1$ 已执行提交；若启用协作终止协议，$P_2$ 向 $P_1$ 查询即可得知 `GLOBAL-COMMIT` 并直接提交", "支持协作终止时 $P_2$ **不阻塞**；基础 2PC 下 $P_2$ **阻塞**至协调者恢复重发"]
              ]
            }
          }
        ]
      },

      /* ==================== TOPIC 8: PRE-MIDTERM OS & POSIX C ==================== */
      {
        id: "3150-posix-ipc",
        title: "期中前高频 I · OS 概念、进程、FD、Pipe 与 Socket (L1–L6 + Code/)",
        subtitle: "Dual Mode · fork/exec/wait · Signals · High/Low File I/O · Pipes & TCP Sockets",
        priority: "high",
        tags: ["高频", "回顾", "C/系统编程"],
        weightHint: "样卷 Q1 (10%) + Q2 (8%) + 机考 C 编程基础",
        summary: "系统梳理操作系统基本抽象与 POSIX C 系统编程接口，聚焦 `fork()` 缓冲与 FD 共享边界、Pthreads 指针参数语义、管道端关闭规范以及并发 TCP Socket 服务端流程。",
        refs: [
          { label: "L2 Four OS Concepts", path: "../data/CSC3150/bb/Lectures/lec02-concepts(1).pdf" },
          { label: "L3 Threads & Processes", path: "../data/CSC3150/bb/Lectures/lec03-thread-process(1).pdf" },
          { label: "L4 Process API", path: "../data/CSC3150/bb/Lectures/lec04-process.pdf" },
          { label: "L5 Files & Buffering", path: "../data/CSC3150/bb/Lectures/lec05-files.pdf" },
          { label: "L6 Sockets & Pipes", path: "../data/CSC3150/bb/Lectures/lec06-sockets-pipes.pdf" }
        ],
        concepts: [
          {
            id: "3150-concepts-dualmode",
            title: "OS 三项核心职责、四大基本抽象与三类模式切换",
            enTerm: "Four Concepts & Mode Transfer",
            importance: "core",
            explanation: "- **OS 三项核心职责（L2）**：资源仲裁与保护隔离（Referee）、硬件虚拟化抽象（Illusionist）以及文件系统与网络等公共系统服务（Glue）。\n- **四大基本概念**：**Thread**（活跃并发执行上下文）、**Address Space**（被动内存保护域）、**Process**（受保护地址空间与 $\\ge 1$ 线程的组合）、**Dual Mode**（硬件特权级隔离机制）。\n- **三类非程序化控制转移（均经硬件查询 Interrupt Vector 表原子切换特权级并跳转至内核入口）**：\n  1. **Syscall（系统调用）**：用户进程主动将调用号与参数置入寄存器并执行 trap 指令请求内核服务。\n  2. **Interrupt（中断）**：**外部异步**硬件事件（时钟、网卡、磁盘 I/O 完成），与当前正在执行的指令无直接因果关系。\n  3. **Trap / Exception（陷阱与异常）**：**内部同步**事件（缺页、越界、除零、非法指令），由当前指令执行直接触发。",
            pitfalls: [
              "**区分并发 (Concurrency) 与并行 (Parallelism)**：单核多线程通过时间片交替推进属于并发（同一时段处理多任务）；多核在同一物理时刻同时执行多条指令流才属于并行。"
            ]
          },
          {
            id: "3150-fork-exec-signal",
            title: "POSIX 进程管理（`fork`/`exec`/`wait`/`sigaction`）与 Shell 执行模式",
            enTerm: "fork / exec / wait / Signals",
            importance: "core",
            explanation: "**设计机理**：UNIX 将进程创建（`fork`）与程序映像加载（`exec`）拆分为两个独立系统调用，使父进程得以在 `fork()` 返回之后、`exec()` 执行之前，在子进程上下文中通过编程方式调整运行环境（例如调用 `dup2` 重定向标准输入输出、关闭无用 FD、设置环境变量）。\n\n- **标准 Shell 执行流程**：`pid = fork(); if (pid == 0) { execv(...); perror(...); exit(1); } else { wait(&status); }`。`exec` 成功加载新映像后不会返回，因此执行至下一语句仅发生在加载失败时。\n- **信号机制 (Signals)**：通过 `sigaction()` 注册自定义信号处理函数；但 **`SIGKILL` 与 `SIGSTOP` 不可被进程捕获、阻塞或忽略**，以保证内核与管理员始终具备强制终止或挂起失控进程的能力。",
            code: {
              lang: "c",
              title: "管道结合 fork、dup2 与 exec 重定向标准模式（`lec04` 与 `lec06`）",
              content: String.raw`int pfd[2];
pipe(pfd);                     // pfd[0] 读端, pfd[1] 写端
pid_t pid = fork();
if (pid == 0) {
  close(pfd[1]);               // 子进程不写入，先关闭写端
  dup2(pfd[0], STDIN_FILENO);  // 将管道读端重定向至标准输入
  close(pfd[0]);
  char *args[] = {"wc", "-l", NULL};
  execvp("wc", args);
  perror("execvp");
  exit(1);
} else {
  close(pfd[0]);               // 父进程不读取，先关闭读端
  write(pfd[1], "hello\n", 6);
  close(pfd[1]);               // 关闭写端后子进程 read() 方可收到 EOF(0)
  waitpid(pid, NULL, 0);
}`
            },
            refs: [
              { label: "lec04 C Demos (ZIP)", path: "../data/CSC3150/bb/Code/lec04.zip" }
            ]
          },
          {
            id: "3150-fd-pipe-socket",
            title: "FD 别名共享、`stdio` 缓冲边界与 TCP Socket 通信选型",
            enTerm: "FD Aliasing, Pipes & Sockets",
            importance: "core",
            explanation: "- **内核三级映射结构**：每个进程持有独立的 **File Descriptor Table**（默认 `0=stdin, 1=stdout, 2=stderr`）→ 指向内核全局 **Open File Description**（维护读写偏移 `offset`、打开标志与引用计数）→ 指向底层 **Inode / Pipe / Socket**。\n- **`fork()` 后的 FD 别名共享 (Aliasing)**：子进程复制父进程 FD 表项，二者指向**同一个 Open File Description**。因此父进程执行 `read(3, buf, 100)` 将 `offset` 推进至 100 后，子进程继续 `read(3, ...)` 将从偏移 100 开始读取；任一方 `close(3)` 仅递减引用计数，直至引用计数归零才销毁该内核对象。\n- **TCP Socket 服务端标准建立流程（`lec06-socket-server.c`）**：`getaddrinfo(NULL, port, AI_PASSIVE)` → `socket()` → `setsockopt(SO_REUSEADDR)` → `bind()` → `listen()` → 循环 `conn = accept()`。若采用多进程隔离并发（`fork`），子进程须关闭监听 `server_socket`、父进程须关闭已连接 `conn_socket`；高并发服务常采用固定规模线程池以避免无界创建线程导致调度与内存开销剧增。同时需设置 `signal(SIGPIPE, SIG_IGN)` 避免向已关闭连接写入触发进程终止，并在循环中处理 `write()` 的部分写（partial write）。",
            table: {
              caption: "UNIX 通信机制选型对照表（L6 Slide 60）",
              headers: ["通信范围", "推荐机制", "机制特点"],
              rows: [
                ["同一线程内", "Function calls", "无内核切换开销"],
                ["同进程跨线程", "Shared memory（堆与全局变量）", "共享虚拟地址空间，需配合互斥锁或条件变量同步"],
                ["父子进程间", "**Pipe（匿名管道）**", "Fork-native 单向字节流队列，无需文件系统命名"],
                ["同机无关进程", "**UNIX Domain Socket** / 命名共享内存 / 文件", "借助全局命名空间建立连接，无需共同祖先进程"],
                ["跨机器进程", "**TCP/UDP Socket**", "以五元组 `(srcIP, dstIP, srcPort, dstPort, proto)` 标识双向连接"]
              ]
            },
            pitfalls: [
              "**`lec05-fd.c` 与 `lec05-fd2.c` 缓冲与 FD 分配边界**：标准库 `printf` 在用户态维护缓冲（连接终端时默认行缓冲，重定向至普通文件时默认全缓冲）。若在 `fork()` 前写入不含 `\\n` 的输出且未调用 `fflush(stdout)`，用户态缓冲会被复制至子进程导致重复输出；此外，执行 `close(STDOUT_FILENO)` 后紧接 `open(\"/dev/tty\", O_WRONLY)` 将按「分配最小可用整数 FD」规则重新获得 `fd = 1`。"
            ],
            refs: [
              { label: "lec05-fd C Demos (ZIP)", path: "../data/CSC3150/bb/Code/lec05.zip" },
              { label: "lec06 Pipe & Socket Demos (ZIP)", path: "../data/CSC3150/bb/Code/lec06.zip" }
            ]
          }
        ]
      },

      /* ==================== TOPIC 9: SYNC & DEADLOCK ==================== */
      {
        id: "3150-sync-deadlock",
        title: "期中前高频 II · 并发同步原语与死锁 (L7–L10, L13)",
        subtitle: "Lock Implementation (T&S / CAS / futex) · Semaphores · Mesa Monitors · Deadlock & Banker's",
        priority: "high",
        tags: ["高频", "回顾", "同步", "死锁"],
        weightHint: "极高 · 样卷 Q3 (16%) + Q5 (12%)",
        summary: "由底层硬件原子指令出发，系统推导内核锁实现、信号量、Mesa 管程语义、死锁检测与避免（银行家算法）以及优先级反转机制。",
        refs: [
          { label: "L7 Concurrency 1", path: "../data/CSC3150/bb/Lectures/lec07-concurrency1.pdf" },
          { label: "L8 Lock Impl & Semaphores", path: "../data/CSC3150/bb/Lectures/lec08-concurrency2.pdf" },
          { label: "L9 Semaphores & Monitors", path: "../data/CSC3150/bb/Lectures/lec09-concurrency3(1).pdf" },
          { label: "L10 Modern Systems: Concurrency", path: "../data/CSC3150/bb/Lectures/lec10-modern-currency(1).pdf" },
          { label: "L13 Real-Time & Deadlocks", path: "../data/CSC3150/bb/Lectures/lec13-scheduling3.pdf" }
        ],
        concepts: [
          {
            id: "3150-locks-impl",
            title: "锁的底层实现演进：关中断、原子 RMW、Test&Test&Set 与 Linux `futex`",
            enTerm: "Lock Implementation & futex",
            importance: "core",
            explanation: "**背景**：纯软件 Peterson 算法（Too Much Milk #3）依赖顺序一致性模型、难以扩展至 $N$ 线程且存在忙等开销。真实操作系统按硬件能力分层构建锁原语：\n\n- **实现 1：关中断（仅限单核内核态）**：不可在整个临界区期间长期关中断（否则会阻塞时钟与外设中断且易因死循环锁死系统），仅在操作锁标志与等待队列的极短代码段内关闭中断。**关键不变量**：线程阻塞进入 `sleep()` 前不得提前重开中断（否则在切出前到达的唤醒信号将丢失，即 **Missed Wakeup**），必须保持关中断进入调度器，交由**下一个被调度运行的线程负责重新开启中断**（系统常驻 idle 线程确保总有可运行目标）。\n- **实现 2：硬件原子 Read-Modify-Write（支持多核）**：如 `test&set`、`swap` 与 `compare&swap (CAS)`（CAS 可用于构造无锁数据结构）。\n  - 朴素自旋锁 `while (test&set(&lock));` 在每次迭代均执行原子写操作，引发多核间频繁的缓存行失效与总线流量（Cache Coherency Traffic）；优化为 **Test-and-Test-and-Set (`do { while(val); } while(test&set(&val));`)**，等锁核心先在本地缓存只读自旋，待锁释放导致缓存行失效后再发起原子写竞争。\n- **实现 3：阻塞睡眠锁与 Linux `futex`**：内核中以短自旋 `guard` 保护锁等待队列；用户态通过 Linux `futex(uaddr, FUTEX_WAIT/WAKE, val)` 实现快速路径与慢速路径分离——无竞争时纯用户态原子操作完成加解锁（零内核切换），仅在发生竞争时调用 `FUTEX_WAIT` 在内核内原子检查 `*uaddr == val` 后入睡，消除 Missed Wakeup。",
            pitfalls: [
              "**单核系统中的自旋锁低效性**：单核上等待线程空转持续占用 CPU 时间片，反而推迟持锁线程获得调度以释放锁；自旋锁仅适用于多核短临界区或硬件中断上下文。"
            ]
          },
          {
            id: "3150-sem-monitor",
            title: "信号量、Mesa 与 Hoare 管程及 L10 现代系统并发",
            enTerm: "Semaphores & Mesa Monitors",
            importance: "core",
            explanation: "- **信号量 (Semaphore)**：由非负整数计数器与两项原子操作 **`P()` / `Down()` / `sem_wait()`**（等待计数器 $> 0$ 后减 1）及 **`V()` / `Up()` / `sem_post()`**（计数器加 1 并唤醒等待线程）构成。初值 1 可作二值互斥锁，初值 0 可作事件调度约束（如 `ThreadJoin`）。其主要局限在于将互斥与调度混用，调换 `P()` 次序极易引发死锁。\n- **管程 (Monitor) = 1 把 Lock + 0 或多个 Condition Variable**：将互斥保护与条件等待彻底分离。`cond_wait(&cv, &lock)` 必须在已持有 `lock` 时调用，其内部**原子地释放锁并将调用线程置入等待队列**，待被唤醒且重新获取 `lock` 后才返回。\n- **Mesa 语义与 Hoare 语义**：\n  - **Hoare 语义**：`signal()` 立即将锁与 CPU 控制权移交被唤醒线程，唤醒条件在恢复执行瞬间必仍成立，因此可用 `if`（极少在工程 OS 中采用）。\n  - **Mesa 语义（POSIX Pthreads / Java / 主流操作系统）**：`signal()` 仅将等待线程移入就绪队列，发信号线程继续持锁执行。待被唤醒线程重新获得锁时，共享条件可能已被其他先获取锁的线程改变（或发生虚假唤醒 Spurious Wakeup），因此**必须始终使用 `while (!cond) cond_wait(&cv, &lock);` 循环重检**（此结构并非忙等，每次条件不满足即立即释放锁并再次阻塞）。\n- **L10 现代 AI 系统并发要点**：`PipeDream` (SOSP'19，DNN 流水线并行结合权重版本化以减少流水线气泡)、`Orca` (NSDI'22，LLM 推理迭代级连续批处理 Iteration-level Continuous Batching)、`DistServe` (OSDI'24，解耦 Prefill 与 Decode 阶段消除干扰以提升 Goodput)。",
            pitfalls: [
              "**错误分支遗漏解锁**：C 语言中缺少作用域析构机制，函数内所有提前 `return` 的错误路径均须配对释放已持有的全部锁，否则会引发后续线程永久阻塞（C++ 可用 `std::lock_guard`，Python 可用 `with lock:`）。"
            ]
          },
          {
            id: "3150-deadlock-all",
            title: "死锁四大条件、检测/预防/避免（银行家算法）与优先级反转",
            enTerm: "Deadlock, Banker's & Priority Inversion",
            importance: "core",
            explanation: "- **死锁与饥饿的逻辑关系**：死锁必然伴随饥饿，但饥饿未必是死锁（饥饿进程在调度变化后仍有机会推进，死锁集合在无外部干预时永久无法推进）。\n- **死锁四大必要条件**：(1) **Mutual Exclusion（互斥）**、(2) **Hold and Wait（占有且等待）**、(3) **No Preemption（不可抢占）**、(4) **Circular Wait（循环等待）**。\n- **资源分配图 (RAG) 判定规则**：无环必无死锁；存在有向环时，若涉及资源均为**单实例**则环路是死锁的**充要条件**，若存在**多实例**资源则环路仅为必要非充分条件，须运行多实例死锁检测算法确认。\n- **死锁检测与银行家算法 (Banker's Algorithm) 对比**：\n  - **死锁检测**：基于当前已提交的请求矩阵，迭代查找满足 **`Request[i] <= Avail`** 的进程并回收其 `Alloc[i]`；迭代终止后仍留存于 `UNFINISHED` 集合中的进程构成死锁集。\n  - **银行家算法（死锁避免）**：要求各进程预先声明最大资源需求 `Max`；对新请求先进行试探性模拟分配，再检验是否存在安全序列使所有进程依次满足 **`Need[i] = Max[i] - Alloc[i] <= Avail`** 并释放 `Alloc[i]`。若存在安全序列则系统处于 **Safe State**（批准分配），否则处于 **Unsafe State**（拒绝或推迟请求；注意 Unsafe 状态不等于已死锁，而是无法排除未来进入死锁的路径）。\n- **四类应对策略**：(1) **Prevention** 静态破坏四条件之一（工程上最常用：**全局固定加锁全序**破坏循环等待，或一次性原子申请全部资源破坏占有且等待）；(2) **Avoidance**（银行家算法）；(3) **Detection & Recovery**（终止进程或抢占回滚）；(4) **Ostrich Policy**（忽略处理，交由用户或管理员外部介入）。\n- **优先级反转 (Priority Inversion) 与火星探路者号案例**：高优先级线程 H 等待低优先级线程 L 持有的锁，而中优先级线程 M 持续抢占 L，导致 L 无法完成临界区、H 无限期延迟（火星探路者号 VxWorks 因此触发看门狗复位）。**解决方案**：**Priority Inheritance / Donation（优先级继承）**——当高优先级线程阻塞于某锁时，当前持锁线程 L 临时继承 H 的优先级以尽快退出临界区并释放锁。",
            formulas: [
              {
                label: "死锁检测与银行家安全性判定核心不等式",
                latex: String.raw`\text{Detection: } \text{Request}_i \le \text{Avail} \qquad\text{vs.}\qquad \text{Banker's (Avoidance): } \text{Max}_i - \text{Alloc}_i \le \text{Avail}`,
                note: "两算法的不动点迭代结构一致，核心差异在于判定式使用当前请求 `Request` 还是剩余最大需求 `Need = Max - Alloc`。"
              }
            ]
          }
        ]
      },

      /* ==================== TOPIC 10: CPU SCHEDULING ==================== */
      {
        id: "3150-scheduling",
        title: "期中前高频 III · CPU 调度算法、公平共享与实时调度 (L11–L14)",
        subtitle: "FCFS · RR · SJF/SRTF · MLFQ · Max-Min / Lottery / WFQ / EEVDF · EDF",
        priority: "review",
        tags: ["回顾", "调度"],
        weightHint: "样卷 Q4 (16%) + P2 调度理论基础",
        summary: "系统梳理调度指标权衡（响应时间、吞吐量与公平性）、经典调度策略、比例共享家族（Max-Min / Lottery / WFQ / Linux EEVDF）与硬实时 EDF 可行性充要条件。",
        refs: [
          { label: "L11 Scheduling Concepts & Classic", path: "../data/CSC3150/bb/Lectures/lec11-scheduling1.pdf" },
          { label: "L12 MLFQ, Fair Sharing & EEVDF", path: "../data/CSC3150/bb/Lectures/lec12-scheduling2.pdf" },
          { label: "L13 Real-Time & Deadlocks", path: "../data/CSC3150/bb/Lectures/lec13-scheduling3.pdf" },
          { label: "L14 Modern Systems: Scheduling", path: "../data/CSC3150/bb/Lectures/lec14-modern-scheduling.pdf" }
        ],
        concepts: [
          {
            id: "3150-sched-classic",
            title: "核心指标与经典策略（FCFS / RR / SJF / SRTF）",
            enTerm: "FCFS, RR, SJF & SRTF",
            importance: "core",
            explanation: "- **三大基础指标**：$\\text{Turnaround} = T_{\\text{finish}} - T_{\\text{arrive}}$；$\\text{Response} = T_{\\text{first\\_run}} - T_{\\text{arrive}}$；$\\text{Waiting} = \\text{Turnaround} - T_{\\text{CPU}} - T_{\\text{I/O}}$。\n- **FCFS / FIFO**：非抢占，无额外上下文切换开销且吞吐率高，但存在**护航效应 (Convoy Effect)**（短任务排在长计算任务之后导致平均响应时间恶化）。\n- **Round Robin (RR)**：按固定时间片 $q$ 轮转（典型值 10–100 ms，上下文切换约 0.1–1 ms）。当 $q \\to \\infty$ 时退化为 FCFS；当 $q$ 过小时上下文切换开销主导执行时间，系统吞吐量显著下降。**边界性质**：当 $n$ 个作业长度相等时，RR 的平均完工时间远劣于 FCFS（例如 10 个 100s 作业，FCFS 平均完工 550s，而 RR 在 $q=1$ 下全部集中于 991–1000s 区间内完成）。\n- **SJF / SRTF（抢占式最短剩余时间优先）**：在最小化平均完工与响应时间上具有理论最优性，且能使 I/O 密集型作业迅速发起磁盘请求以保持高设备利用率；但要求预知突发长度（工程上可用**指数加权移动平均** $\\tau_n = \\alpha t_{n-1} + (1-\\alpha)\\tau_{n-1}$ 预测），且持续到达的短作业会导致长作业**饥饿**。",
            formulas: [
              {
                label: "CPU 突发长度指数平均预测与 RR 单轮最大等待界",
                latex: String.raw`\tau_n = \alpha t_{n-1} + (1-\alpha)\tau_{n-1}\ (0<\alpha<1),\qquad \text{RR max wait per turn} \le (n-1)q`,
                note: "多核调度重视 **Affinity Scheduling（亲和性调度）**，优先将线程重新调度至原运行核心以复用其私有 L1/L2 缓存与分支预测器状态。"
              }
            ]
          },
          {
            id: "3150-sched-mlfq-fair",
            title: "MLFQ、公平共享（Max-Min / Lottery / WFQ / EEVDF）与实时 EDF",
            enTerm: "MLFQ, Fair Sharing, EEVDF & EDF",
            importance: "core",
            explanation: "- **MLFQ**：结合多优先级队列与执行时间反馈降级，在未知未来突发长度条件下自动区分交互式与计算密集型任务以近似 SRTF。防止睡眠规避降级与饥饿的具体实现详见 Project 2（跨睡眠累计 `used` 预算与周期性优先级提升）。\n- **Max-Min Fairness（最大最小公平）**：将总容量 $C$ 均分给 $n$ 个任务得初步份额 $f = C/n$；需求小于 $f$ 的任务按需满足，剩余容量递归均分给未满足任务直至分配完毕（加权形式满足 $\\sum \\min(r_i, f \\cdot w_i) = C$）。\n- **Lottery Scheduling（彩票调度）**：按权重分配彩票并以随机抽签选取运行任务，调度复杂度 $O(1)$ 且无饥饿，但短时间窗口内存在统计方差（服务偏差界为 $O(\\sqrt{n})\\cdot q$）。\n- **WFQ / GPS 与 Linux EEVDF**：在理想流体模型 (GPS) 中，系统虚拟时间增速为 $\\partial V(t)/\\partial t = C/N(t)$，第 $k+1$ 次请求虚拟完成时间为 $F_i^{k+1} = \\max(V(a_i^{k+1}), F_i^k) + L_i^{k+1}/w_i$。经典 WFQ 的最坏服务滞后（Lag）达 $O(n)\\cdot q$；**EEVDF（Earliest Eligible Virtual Deadline First，现代 Linux 默认调度器）** 仅从**已具资格 (Eligible，满足虚拟起始时间 $\\le V(t)$)** 的任务中选取最早虚拟截止时间者，将 Lag 严格控制在 **$O(1)\\cdot q$**（与并发任务数 $n$ 无关）。\n- **硬实时调度 EDF (Earliest Deadline First)**：动态优先调度绝对截止时间最早的任务，在单核抢占式模型下达到理论最优利用率界。\n- **L14 现代集群调度要点**：`Firmament` (OSDI'16，基于最小费用流实现万级节点集中式调度)、`Gandiva` (OSDI'18，利用深度学习迭代周期特征实现细粒度时分复用与迁移)、`Synergy` (OSDI'22，打破按 GPU 等比绑定 CPU 与内存的多资源联合调度)。",
            formulas: [
              {
                label: "WFQ 虚拟时间与硬实时 EDF 可行性充要条件",
                latex: String.raw`\frac{\partial V(t)}{\partial t} = \frac{C}{N(t)},\qquad \text{EDF Feasible} \iff \sum_{i=1}^{n} \frac{C_i}{D_i} \le 1`,
                note: "依据排队论，当系统利用率逼近 100% 时响应时间进入非线性上升区间（Knee of Curve），此时仅依赖调整调度算法无法有效降低延迟，需扩展硬件容量。"
              }
            ],
            table: {
              caption: "比例共享调度算法对比（L12 Slide 63）",
              headers: ["调度器", "截止时间偏差", "与流体模型 Lag", "调度复杂度"],
              rows: [
                ["**WFQ / Fair Queueing**", "$q$", "$O(n) \\cdot q$", "$O(\\log n)$"],
                ["**EEVDF (Linux 默认)**", "$q$", "**$O(1) \\cdot q$**（与 $n$ 无关）", "$O(\\log n)$"],
                ["**Lottery Scheduling**", "$O(\\sqrt{n}) \\cdot q$", "$O(\\sqrt{n}) \\cdot q$", "$O(1)$"],
                ["**Round Robin**", "$q$", "$O(n) \\cdot q$", "$O(n)$"]
              ]
            }
          }
        ]
      }
    ],

    quizBank: [
      /* --- Projects & Lab (Q1-Q7) --- */
      {
        id: "3150-q01",
        type: "tf",
        tags: ["Projects & Lab", "Sync & Deadlock", "Sample Paper"],
        difficulty: "basic",
        question: "在 Project 1 Part 2（及 2026 春季样卷 Q3.3）的有界缓冲区 `bb_put()` 中，若将 `pthread_mutex_lock(&q->m)` 置于 `sem_wait(&q->empty)` 之前，只要消费者 `bb_take()` 保持原有顺序，程序仍不会发生死锁。",
        answer: false,
        explanation: "错误。当缓冲区满（`empty == 0`）时，生产者先获取互斥锁 `m`，再调用 `sem_wait(&q->empty)` 进入阻塞，且 `sem_wait` 不会释放锁 `m`。随后消费者在 `bb_take()` 中通过 `sem_wait(&q->full)` 后试图获取 `m` 以取出元素并调用 `sem_post(&q->empty)`，但因 `m` 被休眠的生产者持续持有而永久阻塞，形成死锁。",
        trap: "`sem_wait()` 与 `pthread_cond_wait()` 语义本质不同：前者不释放已持有的互斥锁，后者会原子释放锁并阻塞。",
        topicId: "3150-projects-p1-p2"
      },
      {
        id: "3150-q02",
        type: "mcq",
        tags: ["Projects & Lab", "Sync & Deadlock"],
        difficulty: "medium",
        question: "在 Project 1 Part 3（分批公平管程读写锁 `rwlock_monitor_t`，批次上限 $K=2$）中，当第 2 个连续写者 W2 退出并将 `phase` 设为 `RWM_PHASE_READER` 且调用 `pthread_cond_broadcast(&ok_to_read)` 后，新到达的写者 W3 在等待读者进入前先获取了互斥锁 `m`（此时 `AR == 0, AW == 0, WR == 3`）。为防止 W3 破坏批次公平性，`rwm_wlock()` 的 `while` 等待条件必须包含哪一项？",
        options: [
          "`rw->AW > 0 || rw->AR > 0` 即可，因为 `broadcast` 会强制让读者先于 W3 获取互斥锁",
          "`rw->AW > 0 || rw->AR > 0 || (rw->phase == RWM_PHASE_READER && rw->WR > 0)`",
          "`rw->AW > 0 || rw->AR > 0 || rw->WR > 0`（只要存在等待读者，写者始终让行）",
          "`rw->writer_batch_count >= RWM_WRITER_BATCH`（无需 `phase` 字段）"
        ],
        answer: 1,
        explanation: "在 Mesa 管程语义下，`broadcast` 仅将等待读者移入就绪队列，并不直接移交互斥锁，因此外部新线程 W3 可能先于被唤醒读者获取锁（此时 `AR == 0, AW == 0`）。必须依赖 `(rw->phase == RWM_PHASE_READER && rw->WR > 0)` 阻止 W3 进入，待该批读者进入后再切回写者阶段；选项 C 会退化为读者优先引发写者饥饿；选项 D 在 `wunlock` 清零 `writer_batch_count` 后已失效。",
        trap: "在 Mesa 管程中不可假设 `pthread_cond_broadcast` 唤醒的线程必然先于新到达线程获得互斥锁。",
        topicId: "3150-projects-p1-p2"
      },
      {
        id: "3150-q03",
        type: "mcq",
        tags: ["Projects & Lab", "Scheduling"],
        difficulty: "medium",
        question: "在 Project 2（xv6 两级 MLFQ `kernel/policy.c`）的 starter 代码中，`policy_wake(struct sched_state *s)` 默认包含 `s->used = 0;`。关于该语句及 `policy_boost_due(unsigned int elapsed)` 的规范实现，下列哪项正确？",
        options: [
          "保留 `s->used = 0;`（I/O 唤醒后重置时间片），且 `policy_boost_due(0)` 应返回 `1`",
          "删除 `s->used = 0;`（唤醒时保持 `level` 与 `used` 不变），且 `policy_boost_due` 仅在 `elapsed > 0 && elapsed % 50 == 0` 时返回 `1`",
          "将 `policy_wake` 改为 `s->level = 0; s->used = 0;` 以提升交互式任务优先级",
          "删除 `s->used = 0;`，但 `policy_boost_due(0)` 应返回 `1` 以初始化第 0 拍"
        ],
        answer: 1,
        explanation: "依据 `student_project2.pdf` 规则 5 与规则 7：睡眠不消耗 CPU 预算，唤醒时须保持原 `level` 与 `used` 不变（防止进程通过周期性睡眠重置 Q0 预算以规避降级），故 `policy_wake` 应为空操作；周期性提升仅发生于 `elapsed = 50, 100, 150, ...`，`elapsed == 0` 必须返回 `0`（对应自动化测试 T7–T10）。",
        trap: "若直接套用早期简化版 MLFQ 规则而未核对 Project 2 规范，易遗漏删除 starter 预置的 `s->used = 0;` 或忽略 `elapsed > 0` 边界检查。",
        topicId: "3150-projects-p1-p2"
      },
      {
        id: "3150-q04",
        type: "mcq",
        tags: ["Projects & Lab", "Memory"],
        difficulty: "hard",
        question: "在 Project 3 Task 3 实现 RISC-V Sv39 的 `sys_mprotect(addr, len, prot)` 时，以下哪项实现会导致 `mprotecttest` 失败或违反硬件与安全规范？",
        options: [
          "采用两轮遍历：首轮校验全区间页对齐、`< p->sz` 及 `PTE_V | PTE_U`，次轮统一改写权限",
          "当 `(prot & PROT_WRITE) && !(prot & PROT_READ)` 时返回 `-1`（拒绝只写页）",
          "改写 PTE 时执行 `*pte = PA2PTE(PTE2PA(*pte)) | newperm | PTE_V | PTE_U;`（未保留原有 `PTE_A`/`PTE_D`）且未调用 `sfence_vma()`",
          "当 `(prot & PROT_WRITE) && (prot & PROT_EXEC)` 时返回 `-1`（强制实施 W^X）"
        ],
        answer: 2,
        explanation: "Project 3 规范明确规定：(1) 修改权限时须保留原有的 `PTE_A` 与 `PTE_D` 位（应采用 `*pte = (*pte & ~(PTE_R | PTE_W | PTE_X)) | newperm;`）；(2) 修改页表完成后必须调用 `sfence_vma()` 刷新 TLB，否则处理器继续使用 TLB 缓存的旧权限（例如页已改为只读后仍允许写入）。",
        trap: "重新拼接整个 PTE 会误清 `PTE_A`/`PTE_D`，而遗漏 `sfence_vma()` 将导致 TLB 与页表权限不一致。",
        topicId: "3150-projects-p3-a4"
      },
      {
        id: "3150-q05",
        type: "short",
        tags: ["Projects & Lab", "Memory"],
        difficulty: "hard",
        question: "在 Project 3 Task 4（自动增长用户栈）中：(1) 为什么进程退出时若不修改 `uvmfree()` 会触发 `panic: freewalk: leaf`？(2) 为什么当用户访问当前栈底下方第 2 页（跨越 Guard Page）时，`vmfault()` 必须返回 `0` 终止进程而非扩展栈？",
        answer: "1. **`panic: freewalk: leaf` 成因**：自动增长用户栈位于高地址区间 `[STACK_LIMIT, STACK_TOP)`，而 `p->sz` 仅覆盖低地址 `[0, heap_end)`。原版 `uvmfree(pagetable, sz)` 仅对 `[0, sz)` 执行 `uvmunmap`，高地址已映射栈页的叶子 PTE 仍保持 `PTE_V = 1`；随后的 `freewalk()` 在递归释放页表页时检测到未解除映射的叶子 PTE，触发 `panic(\"freewalk: leaf\")`。必须在 `freewalk` 前额外对已映射栈区执行 `uvmunmap`。\n\n2. **拒绝跨页访问（`reject-gap`）原因**：合法的栈增长按自顶向下顺序连续触碰紧邻 `stack_bottom` 下方的单页 Guard Page；跳过该页访问更低地址通常源于无效指针解引用或数组负越界，若静默分配物理页将掩盖内存错误，故仅允许 `PGROUNDDOWN(va) == stack_bottom - PGSIZE` 且 `>= STACK_LIMIT` 的缺页触发扩栈。",
        rubric: [
          "指出 `p->sz` 不包含高地址栈窗口，原 `uvmfree` 遗漏解除栈页映射导致 `freewalk` 触发 panic",
          "指出合法栈增长限定为紧邻 `stack_bottom` 下方的单页，跨页缺页属于非法访问（`reject-gap`）"
        ],
        explanation: "对应 `kernel/vm.c`（`freewalk` 与 `uvmfree`）及 `Project3.pdf` Task 4 规范；`kfork()` 的 `uvmcopy` 存在相同区间覆盖边界，同样须额外复制已映射栈页。",
        topicId: "3150-projects-p3-a4"
      },
      {
        id: "3150-q06",
        type: "proof",
        tags: ["Projects & Lab", "File System"],
        difficulty: "medium",
        question: "Assignment 4 Written Q1：修改后的 xv6 inode 含 10 个直接指针、1 个一级间接指针、2 个二级间接指针（共 13 槽），`BSIZE = 1024 B`，每块号 4 字节。推导零基逻辑块号 `bn = 266`、`65,801`、`65,802` 对应的 `ip->addrs[i]` 槽位与各级间接块索引，并计算最大文件块数 `131,338`。",
        answer: "- **基础参数**：`NDIRECT = 10`，`NINDIRECT = 1024 / 4 = 256`，`DNINDIRECT = 256 × 256 = 65,536`。\n- **区间划分**：`0..9` 对应 `addrs[0..9]`；`10..265` 对应 `addrs[10]`；`266..65,801` 对应 `addrs[11]`；`65,802..131,337` 对应 `addrs[12]`。\n- **`bn = 266`**：余量 $r = 266 - 266 = 0 \\implies$ 槽位 **`ip->addrs[11]`**，L1 下标 $= \\lfloor 0/256 \\rfloor = 0$，L2 下标 $= 0 \\bmod 256 = 0$。\n- **`bn = 65,801`**：余量 $r = 65,801 - 266 = 65,535 \\implies$ 槽位 **`ip->addrs[11]`**，L1 下标 $= \\lfloor 65,535/256 \\rfloor = 255$，L2 下标 $= 65,535 \\bmod 256 = 255$。\n- **`bn = 65,802`**：余量 $r = 65,802 - 266 = 65,536 \\implies$ 槽位 **`ip->addrs[12]`**，槽内偏移 $0$，L1 下标 $= 0$，L2 下标 $= 0$。\n- **最大容量**：总槽位数保持 $10 + 1 + 2 = 13$，总数据块数为 $10 + 256 + 2 \\times 65,536 = 131,338$ 块（$134,490,112$ 字节）。",
        rubric: [
          "正确推导 `NINDIRECT = 256`、`DNINDIRECT = 65536`",
          "三个边界块号 `266 / 65801 / 65802` 的槽位与 `(L1, L2)` 下标计算准确无 off-by-one 误差",
          "阐明减少 2 个直接槽以腾出 2 个二级间接槽，从而在 13 槽 `dinode` 尺寸不变下扩展容量"
        ],
        explanation: "上述三组块号分别对应第 1 个二级间接槽起点、末块及第 2 个二级间接槽起点，是检验 `bmap()` 边界索引逻辑的典型测试用例。",
        topicId: "3150-projects-p3-a4"
      },
      {
        id: "3150-q07",
        type: "short",
        tags: ["Projects & Lab", "File System"],
        difficulty: "medium",
        question: "在 Assignment 4 Task 2 实现 xv6 符号链接（`sys_symlink` 与 `sys_open`）时：(1) `sys_open` 在 `while (ip->type == T_SYMLINK)` 循环中，为何必须在调用 `namei(target)` 前先调用 `iunlockput(ip)`？(2) 对已存在路径再次调用 `symlink()` 应返回什么？(3) 携带 `O_NOFOLLOW` 打开软链将打开哪个 inode？",
        answer: "1. **先 `iunlockput(ip)` 再 `namei(target)` 的原因**：防止**自死锁**与 inode 引用泄漏。若存在自环软链（`a -> a`）或指向祖先目录的链接，`namei(target)` 返回同一 `ip` 后再次调用 `ilock(ip)` 将导致线程阻塞于自身持有的 sleeplock；同时及时释放中间软链引用可避免耗尽 `itable`。\n2. **重复路径调用 `symlink()`**：返回 **`-1`** 且**不覆盖**原有目录项（`create(path, T_SYMLINK, 0, 0)` 在路径已存在且非创建普通文件时返回 `0`）。\n3. **`O_NOFOLLOW` 标志语义**：跳过符号链接追踪循环，直接打开**该符号链接自身的 `T_SYMLINK` inode**，从而 `fstat()` 返回类型为 `T_SYMLINK`。",
        rubric: [
          "说明持 `ip` 锁调用 `namei` 在循环链接场景下引发自死锁且会泄漏 `ip` 引用",
          "说明重复路径返回 `-1` 且不覆盖既有链接",
          "说明 `O_NOFOLLOW` 直接打开软链自身 `T_SYMLINK` inode"
        ],
        explanation: "同时须在 `sys_open` 追踪循环中设定最大深度上限（如 10）以打破环路，并在追踪完成后若目标为 `T_DIR` 且 `omode != O_RDONLY` 时返回 `-1`。",
        topicId: "3150-projects-p3-a4"
      },

      /* --- Memory & Sample Paper (Q8-Q13) --- */
      {
        id: "3150-q08",
        type: "mcq",
        tags: ["Memory", "Sample Paper"],
        difficulty: "basic",
        question: "在 48 位虚拟地址空间（x86_64）中，页大小为 4 KB，每个 PTE 占 8 字节。若采用单级扁平页表，单个进程的页表需要多大内存？若采用使每张表恰好占 4 KB 的多级页表，需要几级？",
        options: [
          "单级 4 MB；2 级（`18-18-12`）",
          "单级 512 GB；4 级（`9-9-9-9-12`）",
          "单级 64 GB；3 级（`12-12-12-12`）",
          "单级 256 GB；4 级（`9-9-9-9-12`）"
        ],
        answer: 1,
        explanation: "页内偏移为 $\\log_2(4096) = 12$ 位，故 VPN 占 $48 - 12 = 36$ 位，共 $2^{36}$ 个虚拟页。单级扁平页表需 $2^{36} \\times 8\\text{ B} = 2^{39}\\text{ B} = 512\\text{ GB}$。单张 4 KB 页表可容纳 $4096 / 8 = 512 = 2^9$ 项，每级索引占 9 位，因此共需 $36 / 9 = 4$ 级（`9-9-9-9-12`）。",
        trap: "计算时须核对有效虚拟地址宽度（48 位而非 32 位）以及单个 PTE 字节数（8 字节而非 4 字节）。",
        topicId: "3150-vm-translation"
      },
      {
        id: "3150-q09",
        type: "tf",
        tags: ["Memory"],
        difficulty: "basic",
        question: "对于所有页面置换算法，只要增加进程分配到的物理内存帧数，其缺页次数必然单调不增。",
        answer: false,
        explanation: "错误。该命题被 **Bélády 异常 (Bélády's Anomaly)** 证伪：FIFO 不满足栈性质（Stack Property），在引用序列 `A, B, C, D, A, B, E, A, B, C, D, E` 上，3 帧缺页 9 次，增至 4 帧后缺页反升至 10 次。仅满足栈性质的置换算法（如 **LRU** 与 **MIN/OPT**）保证缺页次数随帧数单调不增。",
        trap: "FIFO 的置换队列仅取决于页面载入时间，帧数变化后驻留集合不满足包含关系。",
        topicId: "3150-tlb-demand-paging"
      },
      {
        id: "3150-q10",
        type: "proof",
        tags: ["Memory", "Sample Paper"],
        difficulty: "medium",
        question: "2026 春季样卷 Q6.4：已知 TLB 查询 10 ns，Cache 访问 5 ns，主存访问 100 ns，TLB 命中率 90%，Cache 命中率 80%（单级页表，忽略缺页，遵循讲义 `MissTime = HitTime + MissPenalty`）。计算四种组合的访问时间以及总体期望 EAT。",
        answer: "- **(a) TLB 命中 + Cache 命中**（概率 $0.9 \\times 0.8 = 0.72$）：$10 + 5 = \\mathbf{15\\text{ ns}}$。\n- **(b) TLB 命中 + Cache 缺失**（概率 $0.9 \\times 0.2 = 0.18$）：$10 + 5 + 100 = \\mathbf{115\\text{ ns}}$。\n- **(c) TLB 缺失 + Cache 命中**（概率 $0.1 \\times 0.8 = 0.08$）：$10 + 100 + 5 = \\mathbf{115\\text{ ns}}$。\n- **(d) TLB 缺失 + Cache 缺失**（概率 $0.1 \\times 0.2 = 0.02$）：$10 + 100 + 5 + 100 = \\mathbf{215\\text{ ns}}$。\n- **总体期望 EAT**：$0.72(15) + 0.18(115) + 0.08(115) + 0.02(215) = 10.8 + 20.7 + 9.2 + 4.3 = \\mathbf{45\\text{ ns}}$（由期望线性性亦可直接验证：$10 + 0.1\\times 100 + 5 + 0.2\\times 100 = 45\\text{ ns}$）。",
        rubric: [
          "四种情形均正确计入 TLB 查询 10 ns 与 Cache 查询 5 ns",
          "TLB 缺失时累加 1 次主存读 PTE（100 ns），Cache 缺失时累加 1 次主存读数据（100 ns）",
          "总体期望 EAT 计算为 45 ns"
        ],
        explanation: "利用期望线性性 $T_{\\text{TLB}} + (1-h_{\\text{TLB}})T_{\\text{mem}} + T_{\\text{cache}} + (1-h_{\\text{cache}})T_{\\text{mem}}$ 可独立验算四项加权和。",
        topicId: "3150-tlb-demand-paging"
      },
      {
        id: "3150-q11",
        type: "mcq",
        tags: ["Memory", "Sample Paper"],
        difficulty: "hard",
        question: "2026 春季样卷 Q6.1–Q6.2：3 个物理帧，页面引用序列 `A, B, C, A, D, B, A, E, B, A, C`。FIFO、LRU、MIN、Clock 的缺页次数及 Clock 指针走过的完整圈数（每 3 步为 1 整圈）依次是？",
        options: [
          "FIFO=8, LRU=7, MIN=6, Clock=8（17 步 / 5 整圈）",
          "FIFO=8, LRU=8, MIN=6, Clock=7（15 步 / 5 整圈）",
          "FIFO=7, LRU=7, MIN=6, Clock=8（14 步 / 4 整圈）",
          "FIFO=9, LRU=7, MIN=5, Clock=8（17 步 / 5 整圈）"
        ],
        answer: 0,
        explanation: "逐拍推导结果：FIFO 缺页 **8** 次（终态 `[B,C,E]`）；LRU 缺页 **7** 次（终态 `[A,C,B]`）；MIN 缺页 **6** 次（终态 `[A,B,C]`）；Clock 缺页 **8** 次（终态 `[B,C,A]`，R=`[0,1,0]`，hand=`2`），指针总前进步数为 **17**（前 3 次加载 3 步加后续 5 次替换 `4+2+2+2+4 = 14` 步），完整 3 帧圈数为 $\\lfloor 17/3 \\rfloor = \\mathbf{5}$ 整圈。",
        trap: "Clock 算法命中时仅置对应帧 `R = 1` 且不移动指针；缺页载入新页置 `R = 1` 后指针必须前移 1 格。",
        topicId: "3150-tlb-demand-paging"
      },
      {
        id: "3150-q12",
        type: "tf",
        tags: ["Memory"],
        difficulty: "medium",
        question: "若硬件 PTE 不提供自动维护的 `Accessed (Use)` 位与 `Dirty (Modified)` 位，操作系统将无法实现 Clock 页面置换算法与脏页写回优化。",
        answer: false,
        explanation: "错误。Lecture 18（Slides 40–42）给出了纯软件模拟机制：(1) **模拟 Dirty 位**：将所有可写页的 PTE 初始设为只读（`W = 0`），首次写入触发缺页异常后，内核校验逻辑权限合法，在软件页表中置 `D = 1` 并将 PTE 改为 `W = 1`；(2) **模拟 Use 位**：将驻留内存的页标为无效（`V = 0`），首次读写陷入内核置软件 `Use = 1` 后恢复有效权限，时钟指针扫过时再重新标为无效。",
        trap: "硬件维护 A/D 位用于消除首次访问的内核陷入开销（性能优化），并非功能实现上的绝对前提。",
        topicId: "3150-tlb-demand-paging"
      },
      {
        id: "3150-q13",
        type: "mcq",
        tags: ["Memory"],
        difficulty: "medium",
        question: "根据 Lecture 19（Modern Computer Systems: Memory），以下哪组「系统 → 核心机制」对应关系完全准确？",
        options: [
          "AIFM → 依赖内核 Page Fault 换出 4 KB 页；PagedAttention → 离线微调 LLM 预测预取；PF-LLM → KV Block 分页",
          "AIFM → 用户态运行时按对象粒度管理远端内存（`DerefScope` + Pauseless Evacuator + Remote Agent）；PagedAttention → 将 KV Cache 分页为非连续固定块并结合 CoW 引用计数共享；PF-LLM → 编译期用微调 0.5B LLM 为每条 load 生成 PHT 提示硬件预取",
          "AIFM → 消除 SSD 写放大的 FTL 映射；PagedAttention → 采用大页 (Huge Pages) 降低 TLB 缺失；PF-LLM → 在 GPU 上在线运行 70B LLM 执行页面置换",
          "AIFM → 仅支持静态数组；PagedAttention → 将内部碎片完全降为 0%；PF-LLM → 完全替代片上硬件预取器"
        ],
        answer: 1,
        explanation: "对应 `lec19-modern-memory.pdf` 三篇论文：AIFM (OSDI'20) 以用户态对象级远端内存消除 OS 分页语义鸿沟与内核开销；PagedAttention (SOSP'23) 将固定块分页与引用计数 CoW 引入 LLM KV Cache，将显存浪费压至 $<4\\%$（序列末尾仍存在小于 1 个 block 的内部碎片，非绝对 0%）；PF-LLM (ASPLOS'26) 离线微调 0.5B 模型生成 PHT，运行时由轻量硬件提示缓存路由底层预取器组合。",
        topicId: "3150-modern-memory"
      },

      /* --- File Systems & Distributed & Sample Paper (Q14-Q19) --- */
      {
        id: "3150-q14",
        type: "mcq",
        tags: ["File System"],
        difficulty: "basic",
        question: "某 UNIX 文件系统块大小 4 KB，块指针 4 字节，每个 inode 含 12 个直接指针、1 个一级间接、1 个二级间接、1 个三级间接指针。若该文件的 inode 已缓存在内存，读取逻辑块 `#1100` 需要几次磁盘访问？",
        options: [
          "1 次",
          "2 次",
          "3 次",
          "4 次"
        ],
        answer: 2,
        explanation: "每间接块含 $4096 / 4 = 1024$ 个指针。直接指针覆盖 `0..11`（12 块）；一级间接覆盖 `12..1035`（1024 块）；`#1100 >= 1036` 落入二级间接区，须依次读取**二级间接块 → 一级间接块 → 目标数据块**，共 **3 次**磁盘访问（L21 Slide 28 算例）。",
        trap: "须审清前提「inode 是否已缓存在内存」：若未缓存，则需额外加 1 次磁盘读加载 inode。",
        topicId: "3150-storage-fs"
      },
      {
        id: "3150-q15",
        type: "tf",
        tags: ["File System", "Sample Paper"],
        difficulty: "basic",
        question: "在 MS-DOS FAT 文件系统中，文件属性（如大小、时间戳）存储在独立的 inode 数组中，因此 FAT 支持 $O(1)$ 随机访问任意文件偏移块。",
        answer: false,
        explanation: "错误。FAT 不存在独立 inode 结构，文件属性直接保存于目录项中；且 FAT 通过单向链表串联数据块，随机定位第 $k$ 块须从首块顺链遍历 $k$ 步，时间复杂度为 **$O(N)$**。",
        trap: "即便 FAT 表常驻内存加速遍历，从数据结构复杂度与磁盘布局本质上仍属链式分配而非索引分配（样卷 Q7.2 考点）。",
        topicId: "3150-storage-fs"
      },
      {
        id: "3150-q16",
        type: "mcq",
        tags: ["File System"],
        difficulty: "medium",
        question: "关于现代 SSD 与 Flash Translation Layer (FTL)，下列哪项表述最准确？",
        options: [
          "SSD 可与 DRAM 相同按 4 KB 页直接原地覆写，无需擦除",
          "SSD 读写粒度为 Page（几 KB），但擦除粒度为更大的 Block（128–256 KB）且擦写寿命有限；FTL 借助间接映射表与 Copy-on-Write 日志式写入避免频繁原地擦除，并配合 GC 与磨损均衡抑制写放大",
          "SSD 的主要延迟瓶颈在于磁头寻道时间与盘片旋转延迟",
          "MLC 闪存的擦写寿命约为 SLC 闪存的 10 倍"
        ],
        answer: 1,
        explanation: "SSD 无机械寻道与旋转部件，且 SLC 擦写寿命（50k–100k）远高于 MLC（1k–10k）。受限于毫秒级整块擦除约束，FTL 通过逻辑块到物理页的间接映射表配合 CoW 写入新空闲页、后台垃圾回收及磨损均衡来控制写放大并延长寿命。",
        topicId: "3150-storage-fs"
      },
      {
        id: "3150-q17",
        type: "short",
        tags: ["File System", "Sample Paper"],
        difficulty: "medium",
        question: "2026 春季样卷 Q7.3：说明日志文件系统（Journaling File System）解决的核心问题，阐述崩溃重启后恢复程序如何处理日志中的两类事务，并解释现代文件系统通常仅日志元数据（Metadata-only Journaling）的原因。",
        answer: "1. **核心问题**：保障跨多块元数据修改（位图、inode、目录项）的**崩溃一致性与原子性**（全生效或全不生效），避免断电残留孤立块与悬空目录项，同时避免 `fsck` 全盘扫描的 $O(\\text{磁盘容量})$ 恢复耗时。\n2. **恢复规则**：顺序扫描日志——对**已提交事务**（同时具备 `start` 与 `commit` 标记）执行**重放 (Redo)** 写回主文件系统；对**未提交事务**（仅有 `start` 无 `commit` 标记）直接**丢弃 (Discard)**。\n3. **仅日志元数据原因**：全数据日志需将文件内容写入磁盘两次（日志区与主数据区各写一次），有效写带宽减半；仅日志元数据可在保证结构一致性的前提下维持高写入吞吐。",
        rubric: [
          "说明跨多块更新的原子性与崩溃一致性，以及免除全盘 `fsck` 扫描",
          "准确区分已提交事务（Redo 重放）与未提交事务（Discard 丢弃）",
          "指出全数据日志造成双倍数据写入开销"
        ],
        explanation: "对应 L22 Slides 55–60，亦是 xv6 `kernel/log.c`（`begin_op` / `log_write` / `end_op`）的底层事务机制。",
        topicId: "3150-storage-fs"
      },
      {
        id: "3150-q18",
        type: "short",
        tags: ["File System", "Sample Paper"],
        difficulty: "medium",
        question: "2026 春季样卷 Q8.1：阐述 NFS 弱一致性（Weak Consistency）的含义，并说明：(a) 客户端如何检测文件变更；(b) 为何可能读到陈旧数据；(c) 多客户端并发写同一文件会产生什么后果。",
        answer: "- **含义**：某一客户端的写入不保证立即对其他客户端可见，各客户端缓存数据与属性并仅定期或在 `open/close` 边界向无状态服务器校验。\n- **(a) 变更检测**：客户端定时发送 `GETATTR` 轮询服务端比对修改时间戳 `mtime`，或在重新 `open` 时检查；若服务端已更新，则作废本地缓存并重新拉取。\n- **(b) 陈旧读 (Stale Read)**：在缓存有效重校验窗口内，或写入端本地写回缓存尚未刷新至服务器前，读端命中本地旧缓存。\n- **(c) 并发写后果**：因无跨客户端自动写锁且按块延迟写回，多客户端并发写可导致块级内容**交错损坏**或**后写覆盖先写（Lost Update）**。",
        rubric: [
          "说明客户端缓存机制与 `GETATTR` / `mtime` 定期轮询校验",
          "说明校验间隔或延迟刷盘引发陈旧读",
          "说明并发写导致块交错损坏或更新丢失"
        ],
        explanation: "对应 L23 Distributed File Systems（待讲义上传后运行 `sync.py` 核对课堂补充细节）。",
        topicId: "3150-distributed-sync"
      },
      {
        id: "3150-q19",
        type: "proof",
        tags: ["File System", "Sample Paper"],
        difficulty: "hard",
        question: "2026 春季样卷 Q8.2：在 Two-Phase Commit (2PC) 中分析三种协调者崩溃场景的系统行为与阻塞性：(1) 协调者未发完 `VOTE-REQ` 前崩溃；(2) 全员投 `YES` 但协调者发决定前崩溃；(3) 参与者 $P_1$ 已收 `GLOBAL-COMMIT`、$P_2$ 仍在等待时协调者崩溃。",
        answer: "1. **发 `VOTE-REQ` 途中崩溃**：未收到请求或投 `NO` 的参与者尚未进入不确定态，超时后可自行 `ABORT`（**不阻塞**）；协调者恢复后日志无 `COMMIT` 记录，广播 `GLOBAL-ABORT`。若已有部分参与者先收到请求并回复 `VOTE-YES`，则进入不确定态并**阻塞**直至协调者恢复（或经协作协议获知中止）。\n2. **全员 `YES` 后发决定前崩溃**：**全部参与者阻塞**。所有参与者已落盘 `PREPARED` 承诺服从协调者，却无法判定协调者是在将 `COMMIT` 写入持久日志**之前**还是**之后**崩溃，即使彼此通信也无法裁决，只能持锁等待协调者恢复（2PC 协议的核心阻塞局限）。\n3. **$P_1$ 已收 `GLOBAL-COMMIT` 而 $P_2$ 等待时崩溃**：$P_1$ 已提交。若支持**协作终止协议**，$P_2$ 向 $P_1$ 查询获知 `GLOBAL-COMMIT` 即可直接提交（**不阻塞**）；在无节点互询的基础 2PC 下，$P_2$ **阻塞**至协调者恢复并重发 `GLOBAL-COMMIT`。",
        rubric: [
          "场景 1 区分未投 YES（超时自中止不阻塞）与已投 YES（进入不确定态阻塞）",
          "场景 2 明确全员阻塞及根本原因（无法判定协调者崩溃前是否已落盘 COMMIT）",
          "场景 3 指出 $P_1$ 已提交，并区分协作互询（不阻塞）与基础 2PC（阻塞等恢复）"
        ],
        explanation: "分析关键在于状态转换边界：参与者一旦将 `PREPARED / VOTE-YES` 写入持久日志即进入**不确定态 (Uncertain)**，失去单方面中止事务的权限。",
        topicId: "3150-distributed-sync"
      },

      /* --- Processes & C, Sync & Deadlock, Scheduling (Q20-Q26) --- */
      {
        id: "3150-q20",
        type: "mcq",
        tags: ["Processes & C", "Sample Paper"],
        difficulty: "basic",
        question: "关于 `pthread_join(pthread_t thread, void **value_ptr)`（样卷 Q1.4 与 `lec03-pthread-exit.c`），为何第二个参数为二级指针 `void **` 而非 `void *`，且子线程为何不能返回局部变量地址？",
        options: [
          "`pthread_join` 需通过输出参数改写调用者的 `void *ret` 变量，故须传 `&ret`；且子线程退出后其私有栈帧被回收，返回栈变量地址将产生悬空指针与未定义行为",
          "`pthread_join` 支持一次等待多个线程并返回指针数组",
          "C 语言语法不允许函数参数声明为一级 `void *`",
          "子线程与主线程共享同一栈帧，返回局部变量地址安全"
        ],
        answer: 0,
        explanation: "`pthread_join` 的函数返回值用于返回 `int` 错误码，因此需借 `void **value_ptr` 将子线程经 `pthread_exit(r)` 传出的 `void *` 写回调用者的 `ret` 变量（传入 `&ret`）。子线程退出时私有栈即失效，故返回结构体须由 `malloc` 分配在堆上（参见 `lec03-pthread-exit.c`），由主线程负责 `free`。",
        topicId: "3150-posix-ipc"
      },
      {
        id: "3150-q21",
        type: "tf",
        tags: ["Processes & C", "Sample Paper"],
        difficulty: "basic",
        question: "调用 `fork()` 创建子进程后，父子进程不仅共享同一个已打开文件的内核读写偏移（Open File Description），而且对全局变量的修改也会相互可见。",
        answer: false,
        explanation: "错误。`fork()` 后父子进程确实**共享**内核底层的 **Open File Description**（因此共享文件读写偏移 `offset`），但虚拟地址空间属于**逻辑独立复制**（采用 Copy-on-Write 机制），任一方修改全局变量、堆或栈对另一方**不可见**。",
        trap: "需严格区分线程（共享同一虚拟地址空间）与 `fork()` 子进程（仅共享内核 Open File Description，不共享用户态内存写入）。",
        topicId: "3150-posix-ipc"
      },
      {
        id: "3150-q22",
        type: "mcq",
        tags: ["Processes & C", "Sample Paper"],
        difficulty: "medium",
        question: "考虑以下在标准输出重定向至普通文件时运行的 C 代码片段（源自 `lec05` 缓冲机制），最终输出文件中会出现什么内容？原因是什么？",
        code: {
          lang: "c",
          title: "重定向至文件时的 stdio 缓冲与 fork()",
          content: String.raw`printf("Hello ");
fork();
printf("World\n");`
        },
        options: [
          "`Hello World` 一行，因为 `printf` 每次调用均立即触发 `write()` 系统调用",
          "`Hello World` 两行，因为重定向至文件时 `stdout` 为全缓冲，`fork()` 将未刷新的用户态缓冲中的 `\"Hello \"` 一并复制给了子进程",
          "仅 `World` 两行，因为 `fork()` 会自动清空 `stdio` 缓冲区",
          "编译错误，`fork()` 之后不能调用 `printf`"
        ],
        answer: 1,
        explanation: "高层 I/O（`stdio`）在用户态 `FILE` 结构内缓存输出。重定向至普通文件时默认采用全缓冲模式，`\"Hello \"` 滞留于用户态缓冲区；随后 `fork()` 复制整个用户地址空间（含该未刷新缓冲区），父子进程各自再写入 `\"World\\n\"` 并在退出刷新缓冲时输出两行 `Hello World`。规避方法：`fork()` 前调用 `fflush(stdout)`，或使用 `setvbuf(..., _IONBF, 0)` 及底层 `write()`。",
        topicId: "3150-posix-ipc"
      },
      {
        id: "3150-q23",
        type: "tf",
        tags: ["Sync & Deadlock"],
        difficulty: "basic",
        question: "在 POSIX Pthreads（Mesa 语义管程）中，若仅有一个生产者调用 `pthread_cond_signal(&not_empty)`，则消费者可将 `while (is_empty()) pthread_cond_wait(...)` 替换为 `if (is_empty()) pthread_cond_wait(...)` 而不引入竞态。",
        answer: false,
        explanation: "错误。在 Mesa 语义下，即使仅存在单个生产者，当消费者 C1 被唤醒进入就绪队列后、尚未重新获取互斥锁前，另一消费者 C2 可能先获取锁并消费队列中唯一元素；C1 随后拿到锁若以 `if` 直接继续，将对空队列执行 `dequeue()` 引发越界或崩溃（此外还须防范虚假唤醒 Spurious Wakeup）。",
        trap: "Mesa 管程中条件等待必须始终使用 `while` 循环重检，仅理论上的 Hoare 管程允许使用 `if`。",
        topicId: "3150-sync-deadlock"
      },
      {
        id: "3150-q24",
        type: "proof",
        tags: ["Sync & Deadlock", "Sample Paper"],
        difficulty: "medium",
        question: "2026 春季样卷 Q5 Part B：系统总资源 $A=2, B=1$；当前分配 $P_1=(1,0), P_2=(1,0), P_3=(0,1)$；当前请求 $P_1=(0,1), P_2=(0,1), P_3=(1,0)$。执行死锁检测算法判定系统是否死锁，并说明死锁检测与银行家算法（死锁避免）在输入矩阵与判定条件上的核心区别。",
        answer: "1. **计算可用向量**：$\\text{Avail} = (2,1) - [(1,0)+(1,0)+(0,1)] = (0,0)$，初始化 `UNFINISHED = {P1, P2, P3}`。\n2. **扫描未完成进程**：\n   - $P_1$: $\\text{Request}=(0,1) \\not\\le (0,0)$\n   - $P_2$: $\\text{Request}=(0,1) \\not\\le (0,0)$\n   - $P_3$: $\\text{Request}=(1,0) \\not\\le (0,0)$\n3. **结论**：无进程可释放资源，算法终止时 `UNFINISHED = {P1, P2, P3}` 非空，判定**系统已发生死锁**（可终止 $P_3$ 释放 $B=1$ 依次完成 $P_1, P_2$，或终止 $P_1$ 释放 $A=1$ 依次完成 $P_3, P_2$）。\n4. **与银行家算法的区别**：死锁检测以**当前已提交请求矩阵 `Request`** 为输入（判定 `Request[i] <= Avail`），用于确认**当前是否已经死锁**；银行家算法要求各进程预先声明**最大需求矩阵 `Max`**，在试探性模拟分配后判定 `Need[i] = Max[i] - Alloc[i] <= Avail`，用于确认系统是否仍维持**安全状态 (Safe State)** 以提前避免死锁。",
        rubric: [
          "正确计算 `Avail = (0, 0)`",
          "验证三个进程请求均不小于等于 `Avail`，得出全部死锁结论并给出有效解除方案",
          "准确区分 `Request <= Avail`（检测）与 `Max - Alloc <= Avail`（银行家避免）"
        ],
        explanation: "多实例资源分配图有环仅为必要非充分条件，须运行检测算法判定；银行家算法的 Unsafe 状态亦不等价于当前已死锁，仅表示无法排除后续死锁路径。",
        topicId: "3150-sync-deadlock"
      },
      {
        id: "3150-q25",
        type: "proof",
        tags: ["Scheduling", "Sample Paper"],
        difficulty: "hard",
        question: "2026 春季样卷 Q4：三级 MLFQ（Q0 $q=2$, Q1 $q=3$, Q2 FCFS，高优先级抢占，无 boost）。$t=0$ 到达 A（6 CPU），$t=1$ 到达 B（3 CPU），$t=2$ 到达 C（1 CPU → 2 I/O → 1 CPU → 2 I/O → 1 CPU，I/O 结束后返回原队列）。写出全部 12 拍调度轨迹、降级时刻、完工时刻与各作业等待时间。",
        answer: "- **逐拍轨迹**：`0-1 A(Q0)`, `1-2 A(Q0)` [A 降 Q1 @ $t=2$], `2-3 B(Q0)`, `3-4 B(Q0)` [B 降 Q1 @ $t=4$], `4-5 C(Q0)` [C 阻塞 I/O `5-7` 保持 Q0], `5-6 A(Q1)`, `6-7 A(Q1)` [C 回 Q0 @ $t=7$ 抢占 A], `7-8 C(Q0)` [C 阻塞 I/O `8-10` 保持 Q0], `8-9 A(Q1)` [A 用满 3 拍降 Q2 @ $t=9$], `9-10 B(Q1)` [B 完工 @ $t=10$；C 回 Q0 @ $t=10$], `10-11 C(Q0)` [C 完工 @ $t=11$], `11-12 A(Q2)` [A 完工 @ $t=12$]。\n- **降级时刻**：$t=2$（A: Q0→Q1）、$t=4$（B: Q0→Q1）、$t=9$（A: Q1→Q2）。\n- **C 返回 I/O 时刻**：$t=7$ 与 $t=10$。\n- **完工时刻**：A = **12**，B = **10**，C = **11**。\n- **等待时间**：$\\text{Wait}(A) = 12 - 6 = \\mathbf{6}$；$\\text{Wait}(B) = (10-1) - 3 = \\mathbf{6}$；$\\text{Wait}(C) = (11-2) - 3 - 4_{\\text{I/O}} = \\mathbf{2}$。",
        rubric: [
          "12 拍轨迹准确（含 `t=7` C 抢占 A 以及 `t=8-9` A 耗尽第 3 拍 Q1 预算后降级至 Q2）",
          "降级时刻 `2, 4, 9` 与完工时刻 `A=12, B=10, C=11` 无误",
          "计算 C 等待时间时扣除 4 单位 I/O 阻塞时间得出 `Wait(C) = 2`"
        ],
        explanation: "A 的总计算量 $6 = 2_{\\text{Q0}} + 3_{\\text{Q1}} + 1_{\\text{Q2}}$，从而完整覆盖 Q0、Q1、Q2 三级队列的逐级降级过程。",
        topicId: "3150-scheduling"
      },
      {
        id: "3150-q26",
        type: "mcq",
        tags: ["Scheduling"],
        difficulty: "medium",
        question: "关于现代调度器 EEVDF、硬实时调度 EDF 与优先级反转，下列哪项表述正确？",
        options: [
          "WFQ 的服务滞后（Lag）为 $O(1)\\cdot q$，而 EEVDF 为 $O(n)\\cdot q$",
          "EEVDF 仅从已具资格（Eligible）的任务中选取最早虚拟截止时间者，将 Lag 降至 $O(1)\\cdot q$；单核周期任务 EDF 可行充要条件为 $\\sum C_i/D_i \\le 1$；优先级反转可通过优先级继承（Priority Inheritance）解决",
          "Lottery Scheduling 在最坏情况下保证 $O(1)\\cdot q$ 的滞后界且无统计波动",
          "解决火星探路者号优先级反转的方案是彻底禁用互斥锁"
        ],
        answer: 1,
        explanation: "Linux 默认调度器 EEVDF 引入 Eligibility 约束，克服了 WFQ 最坏 $O(n)\\cdot q$ Lag 缺陷，达到与任务数 $n$ 无关的 $O(1)\\cdot q$ 滞后界；EDF 满足 $\\sum C_i/D_i \\le 1$ 当且仅当存在可行单核抢占调度；火星探路者号通过远程启用 VxWorks 的 Priority Inheritance 修复了复位故障。",
        topicId: "3150-scheduling"
      }
    ],

    flashcards: [
      {
        id: "3150-fc01",
        tags: ["Projects & Lab", "Sync & Deadlock"],
        front: "Project 1 有界缓冲区 `bb_put` / `bb_take` 中，信号量 `sem_wait` 与互斥锁 `pthread_mutex_lock` 的正确调用顺序是什么？反序会导致什么后果？",
        hint: "分析缓冲区满时生产者与消费者的锁持有关系",
        back: "**先 `sem_wait(empty/full)`，再 `pthread_mutex_lock(m)`**；操作完毕释放互斥锁后再执行 `sem_post(full/empty)`。\n\n若先获取互斥锁 `m` 再调用 `sem_wait`，当缓冲区满或空时线程会**持锁阻塞**（`sem_wait` 不释放锁），导致对侧线程无法进入临界区发出信号，形成死锁。"
      },
      {
        id: "3150-fc02",
        tags: ["Projects & Lab", "Sync & Deadlock"],
        front: "Project 1 Part 3 分批公平管程（`RWM_WRITER_BATCH = 2`）中，`rwm_wlock()` 为何不能仅判断 `while (AW > 0 || AR > 0)`？",
        hint: "分析 W2 广播唤醒读者后、读者尚未获得锁的窗口期",
        back: "在 Mesa 语义下，W2 切换 `phase = RWM_PHASE_READER` 并调用 `broadcast(&ok_to_read)` 时，`AR` 仍为 `0`。须在等待条件中加入：\n`while (AW > 0 || AR > 0 || (phase == RWM_PHASE_READER && WR > 0))`\n以阻止新到达写者 W3 在当前读者批次进入前抢先获取写锁。"
      },
      {
        id: "3150-fc03",
        tags: ["Projects & Lab", "Scheduling"],
        front: "Project 2（xv6 `kernel/policy.c`）的 3 个常量、5 个函数契约与 2 处易错边界分别是什么？",
        hint: "重点检查 `policy_wake` 与 `elapsed == 0`",
        back: "- **常量**：`P2_HIGH = 2` (Q0)、`P2_LOW = 4` (Q1)、`P2_BOOST = 50`。\n- **边界 1**：`policy_wake` 必须为空操作（保持 `level` 与 `used` 不变），须删除 starter 中预置的 `s->used = 0;`。\n- **边界 2**：`policy_boost_due(elapsed)` 对 `elapsed == 0` 返回 `0`，仅在 `elapsed > 0 && elapsed % 50 == 0` 时返回 `1`。\n- **恒等式**：`elapsed = run + ready + sleep`。"
      },
      {
        id: "3150-fc04",
        tags: ["Projects & Lab", "Memory"],
        front: "RISC-V Sv39（Project 3 xv6）的 39 位虚拟地址如何拆分？写出 `PX(level, va)`、`PTE2PA(pte)` 及权限码 `0x5B / 0x07 / 0xD7` 的含义。",
        hint: "3 级页表，每级 512 项 × 8B = 4KB",
        back: "- **位拆分**：`L2 (9b: 38..30) | L1 (9b: 29..21) | L0 (9b: 20..12) | Offset (12b: 11..0)`。\n- `PX(level, va) = (va >> (12 + 9*level)) & 0x1FF`；`PTE2PA(pte) = (pte >> 10) << 12`。\n- **权限码（Bit 7..0 = D A G U X W R V）**：`0x5B` = `VRXUA`（用户代码）；`0xD7` = `VRWUAD`（已读写数据/栈）；`0x07` = `VRW` 无 U（Guard Page）。"
      },
      {
        id: "3150-fc05",
        tags: ["Projects & Lab", "Memory"],
        front: "Project 3 `sys_mprotect()` 必须满足的 6 项校验与实现约束是什么？",
        hint: "两轮遍历、W^X、RISC-V 约束、A/D 位、TLB 刷新",
        back: "1. `addr` 页对齐、`len > 0`、无溢出且全区间 `< p->sz`。\n2. **两轮遍历**（首轮全量校验 `PTE_V | PTE_U`，次轮统一更新，保证原子性）。\n3. **W^X**：禁止同时设置 `PROT_WRITE | PROT_EXEC`。\n4. **RISC-V 硬件约束**：`PROT_WRITE` 必须伴随 `PROT_READ`（禁止只写页）。\n5. **保留 `PTE_A` 与 `PTE_D` 位**。\n6. 修改结束后调用 **`sfence_vma()`** 刷新 TLB。"
      },
      {
        id: "3150-fc06",
        tags: ["Projects & Lab", "Memory"],
        front: "Project 3 Task 4（自动增长用户栈）引发 `panic: freewalk: leaf` 与 `reject-gap` 失败的原因分别是什么？",
        hint: "栈窗口 `[STACK_LIMIT, STACK_TOP)` 独立于低地址 `[0, p->sz)`",
        back: "- **`freewalk: leaf`**：`uvmfree(pt, sz)` 默认仅解除 `[0, sz)` 映射，高地址已映射栈页的叶子 PTE 残留导致 `freewalk` 触发 panic，故进程退出及 `exec` 失败路径均须额外 unmap 栈区间（同理 `kfork` 须额外拷贝栈区间）。\n- **`reject-gap`**：`vmfault` 仅允许缺页落在紧邻 `stack_bottom` 下方的单页且 `>= STACK_LIMIT`，跳过 Guard Page 访问更低地址必须返回 `0` 终止进程。"
      },
      {
        id: "3150-fc07",
        tags: ["Projects & Lab", "File System"],
        front: "Assignment 4（xv6 Large Files）修改后的 Inode 布局、边界逻辑块号与最大容量是多少？",
        hint: "保持 13 槽不变，BSIZE = 1024 B",
        back: "- **10 直接 (`0..9`) + 1 一级间接 (`10..265`, `addrs[10]`) + 2 二级间接 (`266..65,801` `addrs[11]` 与 `65,802..131,337` `addrs[12]`)**。\n- `NINDIRECT = 256`，`DNINDIRECT = 65,536`。\n- `MAXFILE = 10 + 256 + 2 × 65,536 = 131,338` 块（`134,490,112` 字节）。\n- 须同步修改 `fs.h` 与 `file.h`，并在 `bmap/itrunc` 中配对调用 `log_write` 与 `brelse`。"
      },
      {
        id: "3150-fc08",
        tags: ["Projects & Lab", "File System"],
        front: "Assignment 4（xv6 Symlinks）在 `sys_open` 追踪软链时的 4 项关键实现要求是什么？",
        hint: "标志位判断、深度上限、加锁顺序、目录权限检查",
        back: "1. 仅在**无 `O_CREATE` 且无 `O_NOFOLLOW`** 时追踪；携带 `O_NOFOLLOW` 时直接打开软链自身的 `T_SYMLINK` inode。\n2. 设定**最大追踪深度（如 10）**以打破循环链接并返回 `-1`。\n3. 每次 `readi` 读出目标路径后**先 `iunlockput(ip)` 再调用 `namei(target)`**，避免自环死锁与引用泄漏。\n4. 追踪落至 `T_DIR` 且 `omode != O_RDONLY` 时返回 `-1`；`symlink` 遇重复路径返回 `-1` 且不覆盖。"
      },
      {
        id: "3150-fc09",
        tags: ["Memory", "Sample Paper"],
        front: "写出单级页表下同时含 TLB 与 Cache 的四种组合访问时间与期望 EAT 公式。",
        hint: "可利用期望线性性合并各项",
        back: "按讲义 `MissTime = HitTime + MissPenalty`：\n- TLB Hit + Cache Hit：$T_{\\text{TLB}} + T_{\\text{cache}}$\n- TLB Hit + Cache Miss：$T_{\\text{TLB}} + T_{\\text{cache}} + T_{\\text{mem}}$\n- TLB Miss + Cache Hit：$T_{\\text{TLB}} + T_{\\text{mem}} + T_{\\text{cache}}$\n- TLB Miss + Cache Miss：$T_{\\text{TLB}} + T_{\\text{mem}} + T_{\\text{cache}} + T_{\\text{mem}}$\n- **总期望**：$T_{\\text{TLB}} + (1-h_{\\text{TLB}})T_{\\text{mem}} + T_{\\text{cache}} + (1-h_{\\text{cache}})T_{\\text{mem}}$"
      },
      {
        id: "3150-fc10",
        tags: ["Memory"],
        front: "硬件缓存的 4C 缺失分别是什么？各自对应何种缓解手段？按需分页缓存中哪一类不存在？",
        hint: "Compulsory / Capacity / Conflict / Coherence",
        back: "1. **Compulsory**（冷启动缺失）→ 预取 (Prefetching)。\n2. **Capacity**（容量缺失）→ 增大容量。\n3. **Conflict**（冲突缺失）→ 增大容量或提高相联度。\n4. **Coherence**（一致性缺失）→ 多核/I/O 失效。\n- **按需分页为全相联映射**，故不存在 Conflict Miss，但存在因置换策略引起的 **Policy Miss**。"
      },
      {
        id: "3150-fc11",
        tags: ["Memory"],
        front: "为何多级页表优于单级扁平页表？写出 x86 32-bit 与 x86_64 48-bit 的标准位拆分。",
        hint: "稀疏地址空间与单页尺寸页表",
        back: "单级扁平页表须按整个虚拟地址空间连续分配（48-bit 下高达 512 GB/进程）；多级页表构成树状结构，**仅为实际已使用虚拟区域分配下级页表**且每张子表恰好 1 页（4 KB），无需大块连续物理内存。\n- **x86 32-bit (4B PTE)**：`10-10-12`（2 级）\n- **x86_64 48-bit (8B PTE)**：`9-9-9-9-12`（4 级）"
      },
      {
        id: "3150-fc12",
        tags: ["Memory", "Sample Paper"],
        front: "什么是 Bélády 异常？哪些置换算法满足栈性质而不受影响？给出讲义中的反例序列。",
        hint: "帧数增加但缺页次数上升",
        back: "**Bélády 异常**：增加可用物理帧数反而导致缺页次数上升。\n- **LRU** 与 **MIN/OPT** 满足**栈性质**（$X$ 帧页面集合恒为 $X+1$ 帧页面集合的子集），不会发生该异常。\n- **FIFO** 不满足栈性质，在 `A B C D A B E A B C D E` 上 3 帧缺页 **9 次**，4 帧缺页反升至 **10 次**。"
      },
      {
        id: "3150-fc13",
        tags: ["Memory"],
        front: "若硬件 PTE 不提供 `Dirty` 位与 `Use` 位，操作系统如何通过软件机制模拟以支持 Clock 算法与脏页追踪？",
        hint: "借助硬件权限位与有效位触发可控缺页异常",
        back: "- **模拟 Dirty 位**：将可写页 PTE 初始标为只读（`W = 0`）；首次写入触发异常陷入内核，校验合法后在软件页表中置 `D = 1` 并改回 `W = 1`。\n- **模拟 Use 位**：将驻留内存的页标为无效（`V = 0`）；首次读写陷入内核置软件 `Use = 1` 后恢复有效访问权，时钟指针扫过时重新置为无效。"
      },
      {
        id: "3150-fc14",
        tags: ["Memory"],
        front: "简述 Lecture 19 三篇现代内存论文（AIFM、PagedAttention、PF-LLM）的核心问题与机制突破。",
        hint: "对象级远端内存 / LLM KV 分页 / 离线 LLM 提示预取",
        back: "- **AIFM (OSDI'20)**：用户态对象级远端内存运行时（`DerefScope` + Pauseless Evacuator + Remote Agent），消除 OS 分页语义鸿沟与内核开销（较 Fastswap 提升 13×）。\n- **PagedAttention (SOSP'23)**：将固定块分页与引用计数 CoW 应用于 LLM KV Cache，消除连续预留碎片（浪费由 60–80% 降至 $<4\\%$）。\n- **PF-LLM (ASPLOS'26)**：编译期用微调 0.5B LLM 解析汇编生成预取提示表 PHT，运行时以轻量硬件缓存路由底层预取器（+9.8% IPC）。"
      },
      {
        id: "3150-fc15",
        tags: ["File System"],
        front: "写出 HDD 单次 I/O 请求耗时公式，并对比 4 种磁盘调度算法（FIFO / SSTF / SCAN / C-SCAN）。",
        hint: "平均旋转延迟等于盘片半周耗时",
        back: "$T = T_{\\text{queue}} + T_{\\text{ctrl}} + T_{\\text{seek}} + T_{\\text{rot}} + T_{\\text{xfer}}$（$\\overline{T}_{\\text{rot}} = \\frac{1}{2} \\cdot \\frac{60000}{\\text{RPM}}$ ms）。\n- **FIFO**：按到达顺序服务，公平但随机寻道开销大。\n- **SSTF**：优先服务最近磁道，存在远端请求饥饿风险。\n- **SCAN**：单向扫描至盘端折返，无饥饿但偏向中间磁道。\n- **C-SCAN**：仅单向提供服务、回程空返，各磁道延迟更均衡。"
      },
      {
        id: "3150-fc16",
        tags: ["File System"],
        front: "SSD 为何需要 FTL（Flash Translation Layer）？FTL 依赖哪两项核心系统机制？",
        hint: "页读写粒度与块擦除粒度的不对称及寿命限制",
        back: "闪存按 **Page（几 KB）** 读写，但覆写前必须按 **Block（128–256 KB）** 执行擦除（毫秒级且擦写次数有限，约 1k–100k 次）。\n\nFTL 结合 **1. 间接映射 (Indirection)**（DRAM 映射表维护 LBA 到物理页映射）与 **2. Copy-on-Write 日志式写入**（写入新空闲页并辅以后台 GC 与磨损均衡 Wear Leveling），有效抑制写放大并延长闪存寿命。"
      },
      {
        id: "3150-fc17",
        tags: ["File System"],
        front: "BSD 4.1 UNIX Inode（4 KB 块、4 B 指针、12 直接 + 1/2/3 级间接）各层容量上限与磁盘读次数（假设 inode 已缓存）？",
        hint: "每间接块容纳 1024 个指针",
        back: "- **12 直接**（`0..11`）：$48\\text{ KB}$，**1 次**磁盘读。\n- **+1 一级间接**（`12..1035`）：$+4\\text{ MB}$，**2 次**磁盘读。\n- **+1 二级间接**（`1036..1049611`）：$+4\\text{ GB}$，**3 次**磁盘读。\n- **+1 三级间接**：$+4\\text{ TB}$，**4 次**磁盘读。"
      },
      {
        id: "3150-fc18",
        tags: ["File System", "Sample Paper"],
        front: "Buffer Cache 与 Demand Paging 在「置换策略」与「脏块回写策略」上有哪两项核心差异？",
        hint: "L22 Slide 34 对比要点",
        back: "1. **置换策略**：Demand Paging 触发频率极高，仅能采用 Clock 近似 LRU；Buffer Cache 经由系统调用访问，频率较低，**可直接维护完整精确 LRU**（全盘顺序扫描可结合 `Use-Once` 提示防污染）。\n2. **写回策略**：Demand Paging 仅在物理帧不足淘汰脏页时写回；Buffer Cache **即使脏块仍处活跃状态也按固定周期强制刷盘**（Linux 默认 30s，或经 `fsync()` 立即落盘）以控制断电数据丢失窗口。"
      },
      {
        id: "3150-fc19",
        tags: ["File System", "Sample Paper"],
        front: "Journaling File System 崩溃恢复如何处理日志？Journaled FS 与 Log-Structured FS 的本质区别是什么？",
        hint: "Redo vs Discard；日志是否为最终存储形态",
        back: "- **恢复规则**：扫描日志区——同时存在 `start` 与 `commit` 标记的已提交事务执行 **Redo 重放**写回主文件系统；仅有 `start` 无 `commit` 标记的未提交事务执行 **Discard 丢弃**。\n- **本质区别**：**Log-Structured FS** 中全部文件数据永久以日志形态存储；**Journaled FS**（如 `ext3`/`ext4`）中日志仅用于保障崩溃恢复，数据最终仍写回主文件系统固定结构。"
      },
      {
        id: "3150-fc20",
        tags: ["File System", "Sample Paper"],
        front: "为何 Two-Phase Commit (2PC) 被称为阻塞协议（Blocking Protocol）？",
        hint: "分析参与者回复 `VOTE-YES` 后的不确定态",
        back: "一旦所有参与者将 `PREPARED` 落盘并回复 **`VOTE-YES`** 进入不确定态，若**协调者在发送最终决定前发生崩溃**，各参与者既无法判断协调者是否在崩溃前已将 `COMMIT` 写入持久日志，亦无法通过彼此通信安全裁决，因此必须持锁持续阻塞直至协调者恢复。"
      },
      {
        id: "3150-fc21",
        tags: ["Processes & C", "Sample Paper"],
        front: "区分三类用户态至内核态的控制转移（Syscall / Interrupt / Trap-Exception），并指出哪两个信号不可被 `sigaction` 捕获。",
        hint: "同步与异步；内部与外部事件",
        back: "- **Syscall**：用户进程主动请求的同步内核服务。\n- **Interrupt**：**外部异步**事件（时钟、I/O 设备完成）。\n- **Trap / Exception**：**内部同步**事件（缺页、段错误、除零）。\n- **`SIGKILL`** 与 **`SIGSTOP`** 不可被进程捕获、忽略或阻塞。"
      },
      {
        id: "3150-fc22",
        tags: ["Processes & C", "Sample Paper"],
        front: "在同一台机器的两个无关进程间通信，Anonymous Pipe、Socket 与 Shared Memory 分别是否适用？",
        hint: "样卷 Q2.2 与 L6 Slide 60",
        back: "- **Anonymous Pipe**：**不适用**（无文件系统路径名，仅支持由共同祖先经 `fork()` 继承 FD）。\n- **Socket**：**适用**（UNIX Domain Socket `AF_UNIX` 或本机回环 TCP/UDP，具备全局命名空间）。\n- **Shared Memory**：**适用**（命名共享内存 `shm_open` + `mmap`，零拷贝高效传输，须搭配同步原语）。"
      },
      {
        id: "3150-fc23",
        tags: ["Sync & Deadlock", "Sample Paper"],
        front: "死锁的四个必要条件是什么？RAG 存在有向环何时为死锁的充要条件？死锁检测与银行家算法的判定不等式有何区别？",
        hint: "单实例与多实例；Request 与 Need",
        back: "- **四个必要条件**：Mutual Exclusion、Hold and Wait、No Preemption、Circular Wait。\n- **RAG 判据**：所有资源均为**单实例**时，环路是死锁的充要条件；存在**多实例**资源时，环路仅为必要非充分条件。\n- **判定不等式区别**：死锁检测验证 `Request[i] <= Avail`；银行家避免算法验证 `Max[i] - Alloc[i] <= Avail`。"
      },
      {
        id: "3150-fc24",
        tags: ["Scheduling"],
        front: "针对不同优化目标，应分别选用哪类 CPU 调度器？（L13 Slide 13 决策对照）",
        hint: "吞吐量 / 响应时间 / 公平性 / 硬实时 / 关键任务",
        back: "- **CPU 吞吐量** → **FCFS**\n- **平均响应时间与 I/O 利用率** → **SRTF 近似（MLFQ）**\n- **CPU 时间公平共享** → **RR / Max-Min / Lottery / EEVDF**（Lag $O(1)\\cdot q$）\n- **硬实时截止时间保证** → **EDF**（$\\sum C_i/D_i \\le 1$）\n- **高优先级关键任务** → **Priority + Priority Inheritance**（消除优先级反转）"
      }
    ],

    cheatSheet: {
      title: "CSC3150 操作系统 · 双面 A4 考试速查表（含 Project 1–4 代码模板）",
      subtitle: "覆盖 4 项实验与 xv6 内核代码模板 · VM/TLB/EAT · 页面置换 · Inode/FAT/Journaling · NFS/2PC · POSIX/同步/死锁/调度",
      printTip: "可使用「A4 紧凑双栏打印」输出：若考前公告允许携带 1 张双面 A4 手写笔记（参考 2026 春季样卷），本页可作为结构化抄写蓝图；机考前重点核对第一节实验约束与内核模板。",
      sections: [
        {
          title: "1. Project 1–4 与 xv6 机考核心 API 及关键约束",
          badge: "实验核心",
          table: {
            headers: ["Project", "核心文件", "关键契约与常量", "常见错误边界"],
            rows: [
              ["**P1 并发**", "`sync_utils.{h,c}`, `readers_writers.c`, `rwlock_monitor.c`", "`bb_t` (cap=8); `rwlock_t` (读者优先); `rwlock_monitor_t` (`RWM_WRITER_BATCH=2`)", "先 `sem_wait` 再 `mutex_lock`；Mesa 始终用 `while`；W3 须检 `phase==READER && WR>0`；消费后 `free_food_tray`"],
              ["**P2 调度**", "`xv6/kernel/policy.c`", "`P2_HIGH=2`, `P2_LOW=4`, `P2_BOOST=50`; `elapsed = run + ready + sleep`", "`policy_wake` 须删除 `s->used=0` 保留预算；`policy_boost_due(0)` 须返回 `0`"],
              ["**P3 虚存**", "`vm.c`, `sysproc.c`, `trap.c`, `memlayout.h`", "Sv39 `9-9-9-12`; `MAX_STACK_PAGES=16`; `STACK_TOP=USYSCALL-PGSIZE`", "`mprotect` 两轮校验 + W^X + 禁只写 + 保 `A/D` + **`sfence_vma()`**；`kfork`/`uvmfree` 同步处理栈窗口（防 `freewalk: leaf`）"],
              ["**A4 文件**", "`fs.h`, `file.h`, `fs.c`, `sysfile.c`", "`NDIRECT=10`, 1 单 + 2 双 (`addrs[13]`), `MAXFILE=131338`; `T_SYMLINK`, `O_NOFOLLOW`", "`fs.h` 与 `file.h` 同步修改；`log_write`+`brelse` 成对；`sys_open` 追踪软链先 `iunlockput(ip)` 再 `namei`；改布局后 `make clean`"]
            ]
          },
          code: {
            lang: "c",
            title: "xv6 核心表达式速查（P3 与 A4）",
            content: String.raw`// P3 Sv39: PX(lvl,va) = (va>>(12+9*lvl))&0x1FF | PTE2PA(pte) = (pte>>10)<<12
// P3 mprotect: *pte = (*pte & ~(PTE_R|PTE_W|PTE_X)) | newperm; sfence_vma();
// A4 bmap: r = bn - 266; slot = 11 + r/65536; i1 = (r%65536)/256; i2 = r%256;
// A4 symlink open: readi(ip,...) -> target[n]=0 -> iunlockput(ip) -> namei(target) -> ilock(ip);`
          }
        },
        {
          title: "2. 虚拟内存、多级页表与 Sv39 PTE 解码",
          badge: "必考 · L15–16",
          items: [
            { label: "页表位拆分", value: "Offset $= \\log_2(\\text{PageSize})$；单表项数 $= \\text{PageSize}/\\text{PTE}$；每级位数 $= \\log_2(\\text{项数})$" },
            { label: "三大架构", value: "x86-32 (4B PTE): `10-10-12` (2 级)；x86_64 48b (8B): `9-9-9-9-12` (4 级)；RISC-V Sv39: `9-9-9-12` (3 级)" },
            { label: "Sv39 PTE 低 8 位", value: "Bit 7..0 = `D A G U X W R V`：`0x5B`=`VRXUA`(代码) · `0xD7`=`VRWUAD`(数据/栈) · `0x07`=`VRW`(Guard)" },
            { label: "PTE 扩展机制", value: "Demand Paging (`P=0` 存磁盘块号) · Copy-on-Write (`W=0` 写缺页复制) · Zero-Fill-on-Demand" },
            { label: "反向页表", value: "按**物理内存**建全局哈希表 `Hash(PID, VPN)→PPN`，降低 64 位空间开销，但局部性差、冲突管理复杂且共享困难" }
          ]
        },
        {
          title: "3. TLB、Cache、AMAT/EAT 与页面置换",
          badge: "必考 · L16–18",
          items: [
            { label: "AMAT", value: "$\\text{AMAT} = T_{\\text{hit}} + (1 - h) \\cdot T_{\\text{penalty}}$（多级缓存递归展开）" },
            { label: "TLB + Cache EAT", value: "$\\text{EAT} = T_{\\text{TLB}} + (1-h_{\\text{TLB}})k T_{\\text{mem}} + T_{\\text{cache}} + (1-h_{\\text{cache}})T_{\\text{mem}}$（单级 $k=1$）", note: "样卷 Q6.4: `15 / 115 / 115 / 215 ns`，期望 `45 ns`" },
            { label: "Demand Paging EAT", value: "$\\text{EAT} = T_{\\text{mem}} + p \\cdot T_{\\text{pf}}$（$T_{\\text{mem}}=200\\text{ ns}, T_{\\text{pf}}=8\\text{ ms} \\implies$ 性能退化 $<10\\%$ 需 $p < 2.5\\times 10^{-6}$）" },
            { label: "4C 缺失", value: "Compulsory(预取) · Capacity(扩容) · Conflict(提高相联度；按需分页无此项) · Coherence(多核/I/O)" },
            { label: "页面置换", value: "MIN 理论最优；LRU/MIN 满足栈性质无异常；**FIFO 存在 Bélády 异常** (`ABCDABEABCDE`: 3 帧 9 缺 → 4 帧 10 缺)" },
            { label: "Clock 规则", value: "命中置 `R=1` 不移指针；缺页遇 `R=1` 清 `0` 前进，遇 `R=0` 替换置 `R=1` 后前进（样卷 Q6.2: 8 缺 / 17 步 / 5 整圈）" }
          ]
        },
        {
          title: "4. 现代内存系统 (L19 三篇论文)",
          badge: "L19",
          table: {
            headers: ["系统", "目标与核心机制", "关键收益"],
            rows: [
              ["**AIFM** (OSDI'20)", "用户态对象级远端内存（`DerefScope` + Shenango 协程 Yield + Pauseless Evacuator + Remote Agent）", "消除语义鸿沟与缺页忙等，较 Fastswap 提升 13×"],
              ["**PagedAttention** (SOSP'23)", "LLM KV Cache 固定块分页 + Block Table + CoW 引用计数共享 Prompt", "消除分段预留碎片，浪费 $<4\\%$（利用率 3–5×）"],
              ["**PF-LLM** (ASPLOS'26)", "离线 0.5B LLM 解析汇编生成 PHT（PF Sel/Degree/Filter）+ 运行时轻量 PHB", "消除在线收敛延迟，SPEC 2017 +9.8% IPC"]
            ]
          }
        },
        {
          title: "5. 存储设备、UNIX Inode / FFS 与 FAT / NTFS",
          badge: "必考 · L20–21",
          items: [
            { label: "I/O 与驱动", value: "PMIO (`in/out`) vs MMIO (`load/store`)；PIO vs DMA（控制器直写 RAM + 完毕中断）；Driver Top/Bottom Half" },
            { label: "HDD 延迟", value: "$T_{\\text{seek}} + \\overline{T}_{\\text{rot}}(=\\frac{30000}{\\text{RPM}}\\text{ ms}) + T_{\\text{xfer}}$；调度：FIFO / SSTF(易饥饿) / SCAN / C-SCAN(单向均衡)" },
            { label: "SSD 与 FTL", value: "按 Page 读写，按 Block(128–256 KB) 擦除；FTL = 间接映射 + CoW 日志写 + GC + Wear Leveling" },
            { label: "BSD 4.1 Inode", value: "4 KB 块 / 4 B 指针 (1024/块)：12 直(48 KB, 1 读) + 1 单(+4 MB, 2 读) + 1 双(+4 GB, 3 读) + 1 三(+4 TB, 4 读)" },
            { label: "FFS 优化", value: "Cylinder/Block Groups（inode 与数据同组存放）、Bitmap First-Free、预留 10% 空间、Skip-sector 与 Read-ahead" },
            { label: "FAT vs NTFS", value: "FAT：全局链表 $O(N)$ 随机读、属性存于目录；NTFS：MFT `<attr:val>`、小文件 Resident Data、中大文件 Extents、B-Tree 目录" }
          ]
        },
        {
          title: "6. Buffer Cache、Journaling 与分布式系统 (L22–24)",
          badge: "必考 · Q7/Q8",
          items: [
            { label: "Buffer Cache", value: "支持精确 LRU（全盘扫描用 `Use-Once`）；写回延迟写 + 每 30s 周期刷盘（或 `fsync()`）限制断电丢失窗口" },
            { label: "崩溃一致性", value: "`fsck` 扫描全盘 $O(\\text{盘容量})$；CoW (ZFS/WAFL) 不原地覆写；**Journaling** 仅扫描日志：**有 Commit → Redo，无 Commit → Discard**" },
            { label: "NFS 弱一致性", value: "无状态服务器 + 客户端缓存 + 定期 `GETATTR`/`mtime` 轮询 → 重验窗口内存在陈旧读，多写者无锁会块交错或更新丢失" },
            { label: "2PC 阻塞性", value: "Phase 1 `VOTE-REQ`→`VOTE-YES`(落盘 `PREPARED` 进入不确定态)；Phase 2 `GLOBAL-COMMIT/ABORT`。**全员 YES 后协调者发决定前崩溃导致全员阻塞**" }
          ]
        },
        {
          title: "7. POSIX C 系统编程、缓冲与 IPC 速查",
          badge: "高频 · L1–6",
          items: [
            { label: "3 类模式切换", value: "Syscall（主动同步）· Interrupt（外部异步）· Trap/Exception（内部同步）；`SIGKILL`/`SIGSTOP` 不可捕获" },
            { label: "`fork()` 共享边界", value: "父返 child PID，子返 0；**内存逻辑独立复制(CoW 不共享写入)**，**内核 Open File Description 共享(同 offset)**" },
            { label: "Pthreads 指针", value: "`create(&tid, ..., arg)` 输出 tid + 泛型入参；`exit(void*)` 泛型出参(须堆分配)；`join(tid, &ret)` `void**` 写回" },
            { label: "高/低层 I/O", value: "高层 `FILE*` 用户态缓冲（少 syscall、`fork` 前须 `fflush`）；底层 `fd` 立即提交内核、支持 pipe/socket/`dup2`" },
            { label: "同机无关进程 IPC", value: "匿名 `pipe()` **不适用**（fork-native）；**UNIX Domain Socket** 与 **命名 Shared Memory** 均适用" }
          ]
        },
        {
          title: "8. 并发同步与死锁模板",
          badge: "高频 · L7–9, L13",
          items: [
            { label: "底层锁实现", value: "单核内核：短关中断（`sleep` 由下一调度线程重开防 Missed Wakeup）；多核：`test&test&set` 降缓存一致性流量 + Linux `futex`" },
            { label: "Mesa 管程法则", value: "须在持锁状态下调用 `cond_wait`，且始终使用 **`while (!cond)`** 包裹以防状态变更与虚假唤醒" },
            { label: "死锁四条件", value: "Mutual Exclusion · Hold and Wait · No Preemption · Circular Wait（全局固定加锁全序可消除循环等待）" },
            { label: "检测 vs 银行家", value: "检测：`Request[i] <= Avail`（单实例 RAG 环为充要条件）；银行家避免：`Max[i] - Alloc[i] <= Avail`（维护 Safe State）" },
            { label: "优先级反转", value: "高优 H 等低优 L 锁，中优 M 抢占 L（火星探路者号）→ 解法：**Priority Inheritance / Donation**" }
          ]
        },
        {
          title: "9. CPU 调度指标、MLFQ 与比例/实时调度",
          badge: "高频 · L11–13",
          items: [
            { label: "三大指标", value: "Turnaround $= T_{\\text{end}}-T_{\\text{arr}}$；Response $= T_{\\text{first}}-T_{\\text{arr}}$；Waiting $= \\text{Turnaround} - T_{\\text{CPU}} - T_{\\text{I/O}}$" },
            { label: "经典策略", value: "FCFS 护航效应；RR 等长任务平均完工劣于 FCFS；SJF/SRTF 平均响应最优（指数预测 $\\tau_n = \\alpha t_{n-1}+(1-\\alpha)\\tau_{n-1}$）" },
            { label: "MLFQ 规则", value: "新任务入 Q0；耗尽预算降级；I/O 让出保持原级（P2 累计 `used` 防止规避降级）；周期 Boost 防饥饿" },
            { label: "公平与实时", value: "Max-Min 均分递推；Lottery $O(1)$ 但方差 $O(\\sqrt{n})q$；**EEVDF** 仅选 Eligible 达 $O(1)q$ Lag；**EDF** $\\sum C_i/D_i \\le 1$" }
          ]
        }
      ]
    },

    checklist: [
      {
        group: "实验与机考核心 · Project 1–4 与 xv6 内核编程",
        priority: "must",
        items: [
          { id: "3150-chk-01", text: "能独立编写 Project 1 `bb_put/bb_take/bb_count` 并准确解释为何 `sem_wait` 必须置于 `mutex_lock` 之前", hint: "Project 1 Part 2 / sync_utils.c", topicId: "3150-projects-p1-p2" },
          { id: "3150-chk-02", text: "能独立编写 Project 1 Part 1 读者优先锁与 Part 3 分批公平管程（`RWM_WRITER_BATCH=2` 及 `phase` 防新写者抢占）", hint: "Project 1 Part 1 & 3", topicId: "3150-projects-p1-p2" },
          { id: "3150-chk-03", text: "能完整编写 Project 2 `kernel/policy.c` 全部 5 个函数，确保 `policy_wake` 不清零 `used` 且 `boost_due(0)==0`", hint: "Project 2 / policy.c", topicId: "3150-projects-p1-p2" },
          { id: "3150-chk-04", text: "能准确解码 RISC-V Sv39 PTE 权限码（`0x5B/0x17/0xD7/0x07/0xC7/0x4B`）并推导 Guard Page 进程终止路径", hint: "Project 3 Task 1–2 / vm.c / trap.c", topicId: "3150-projects-p3-a4" },
          { id: "3150-chk-05", text: "能完整实现 Project 3 `sys_mprotect()`（两轮校验、W^X、禁只写、保 `A/D`、`sfence_vma()`）与 Task 4 自动增长栈边界检查", hint: "Project 3 Task 3–4 / sysproc.c", topicId: "3150-projects-p3-a4" },
          { id: "3150-chk-06", text: "**Dec 20 前完成提交 Assignment 4**：通过 `bigfile`（131,338 块）、`bigfile2` 截断回收与 `symlinktest` 全部测试", hint: "A4 Due Dec 20 (与 CSC3120 期末同日)", topicId: "3150-projects-p3-a4" },
          { id: "3150-chk-07", text: "完成 A4 Written Q1（`bn = 266, 65801, 65802` 定位）与 Q2（链式软链、重名拒绝、`O_NOFOLLOW`）并按规范目录打包", hint: "Assignment_4_<studentID>.zip", topicId: "3150-projects-p3-a4" }
        ]
      },
      {
        group: "期中后核心 · 虚拟内存、TLB、置换与 L19 现代内存",
        priority: "must",
        items: [
          { id: "3150-chk-08", text: "能准确计算任意虚拟地址位宽下的多级页表位拆分与稀疏地址空间内存节省量", hint: "L15–L16", topicId: "3150-vm-translation" },
          { id: "3150-chk-09", text: "能系统对比 Segmentation、Single/Multi-Level Paging 与 Inverted Page Table 的优缺点及硬件开销", hint: "L16 Slide 32", topicId: "3150-vm-translation" },
          { id: "3150-chk-10", text: "能准确区分 4C 缓存缺失、Write-Through 与 Write-Back、PIPT 与 VIPT 并行查表条件", hint: "L16–L17", topicId: "3150-tlb-demand-paging" },
          { id: "3150-chk-11", text: "能无误计算 TLB+Cache 四情形 EAT 与按需分页 EAT（含给定性能退化上限反求最大缺页率 $p$）", hint: "L17–L18 / 样卷 Q6.4", topicId: "3150-tlb-demand-paging" },
          { id: "3150-chk-12", text: "能手推 FIFO（含 Bélády 异常）、LRU、MIN、Clock（含指针步数与整圈数）及无硬件支持时 A/D 位软件模拟", hint: "L18 / 样卷 Q6.1–6.2", topicId: "3150-tlb-demand-paging" },
          { id: "3150-chk-13", text: "掌握 L19 三篇现代内存论文核心机制：AIFM、PagedAttention (vLLM)、PF-LLM", hint: "L19 lec19-modern-memory.pdf", topicId: "3150-modern-memory" }
        ]
      },
      {
        group: "期中后核心 · 存储、文件系统与分布式 (L20–L25)",
        priority: "must",
        items: [
          { id: "3150-chk-14", text: "掌握 PIO 与 DMA、Driver Top/Bottom Half、HDD 随机与顺序带宽计算及 SCAN/C-SCAN 调度", hint: "L20", topicId: "3150-storage-fs" },
          { id: "3150-chk-15", text: "能清晰阐述 SSD 页读写与块擦除粒度差异，以及 FTL（间接映射、CoW、GC 与磨损均衡）降低写放大的机制", hint: "L20–L21", topicId: "3150-storage-fs" },
          { id: "3150-chk-16", text: "能快速计算 UNIX BSD Inode 与 xv6 Inode 最大文件大小及指定逻辑块磁盘读次数，并对比 FFS / FAT / NTFS", hint: "L21 / 样卷 Q7.2", topicId: "3150-storage-fs" },
          { id: "3150-chk-17", text: "掌握 Buffer Cache 与 Demand Paging 差异，以及 `fsck`、CoW、Journaling (Redo/Discard, Metadata vs Data) 崩溃恢复", hint: "L22 / 样卷 Q7.3", topicId: "3150-storage-fs" },
          { id: "3150-chk-18", text: "掌握 NFS 弱一致性与 2PC 三类崩溃阻塞场景；L23–L26 讲义上传后运行 `sync.py` 增量同步核对", hint: "L23–L25 / 样卷 Q8", topicId: "3150-distributed-sync" }
        ]
      },
      {
        group: "往年样卷复盘 · 2026 春季期末样卷 8 题",
        priority: "must",
        items: [
          { id: "3150-chk-19", text: "独立完成样卷 Q1–Q2（进程/线程、双模式、Pthreads 4 指针、`fork()` 共享边界、无关进程 IPC、文件抽象）", hint: "final-2026spring2.docx Q1–Q2", topicId: "3150-posix-ipc" },
          { id: "3150-chk-20", text: "独立完成样卷 Q3（有界缓冲区代码、删锁反例、交换 `wait/lock` 死锁分析）", hint: "final-2026spring2.docx Q3 (16%)", topicId: "3150-projects-p1-p2" },
          { id: "3150-chk-21", text: "独立完成样卷 Q4（三级 MLFQ 12 拍轨迹、降级 `2/4/9`、完工 `12/10/11`、等待 `6/6/2`）", hint: "final-2026spring2.docx Q4 (16%)", topicId: "3150-scheduling" },
          { id: "3150-chk-22", text: "独立完成样卷 Q5（单实例 RAG 环 + 多实例检测算法得 `Avail=(0,0)` 全死锁及解除方案）", hint: "final-2026spring2.docx Q5 (12%)", topicId: "3150-sync-deadlock" },
          { id: "3150-chk-23", text: "独立完成样卷 Q6–Q8（FIFO=8 / LRU=7 / MIN=6 / Clock=8 [17 步 5 圈]、EAT=45ns、Inode vs FAT、Journaling、NFS 与 2PC）", hint: "final-2026spring2.docx Q6–Q8 (38%)", topicId: "3150-tlb-demand-paging" }
        ]
      },
      {
        group: "期中前回顾与考前日程 · L1–L14 与 L26 Final Review",
        priority: "high",
        items: [
          { id: "3150-chk-24", text: "复习 `fork/exec/wait/pipe/dup2/socket` C 编程规范（关闭未用管道端、忽略 `SIGPIPE`、`fflush` 避免重复输出）", hint: "L4–L6 + Code/", topicId: "3150-posix-ipc" },
          { id: "3150-chk-25", text: "复习底层锁演进（关中断重开时机防 Missed Wakeup、`test&test&set`、`futex`）与 Mesa `while` 语义", hint: "L7–L9", topicId: "3150-sync-deadlock" },
          { id: "3150-chk-26", text: "复习银行家算法安全性检验（`Need <= Avail`）与 Priority Inversion / Inheritance 机制", hint: "L13", topicId: "3150-sync-deadlock" },
          { id: "3150-chk-27", text: "复习 Max-Min Fairness、Lottery、WFQ、EEVDF（$O(1)q$ Lag）与 EDF 可行性（$\\sum C_i/D_i \\le 1$）", hint: "L11–L13", topicId: "3150-scheduling" },
          { id: "3150-chk-28", text: "**参加 Thu Dec 17 L26 Final Review**，确认机房考试环境与携带资料政策，并运行 `sync.py` 同步最新讲义与公告", hint: "Dec 17 10:30 AM · E101", topicId: "3150-distributed-sync" }
        ]
      }
    ]
  };
})();
