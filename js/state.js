/**
 * state.js — Persistent localStorage state, progress computation, and fallback course metadata.
 * Works identically under file:// and HTTP.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "cuhksz_final_review_v1";
  var THEME_KEY = "cuhksz_final_theme";

  var COURSE_ORDER = ["CSC3120", "CSC3150", "CSC4010", "CSC4120"];

  var FALLBACK_EXAMS = {
    CSC3120: {
      code: "CSC3120",
      title: "Principles of Programming Languages",
      zhTitle: "编程语言原理",
      instructor: "Zachary Sisco",
      date: "2026-12-20",
      startTime: "13:30",
      endTime: "16:30",
      isoStart: "2026-12-20T13:30:00+08:00",
      duration: "3h",
      venue: "Teaching Complex C502 · Seat 11",
      format: "机房上机考试 (Agda 2.8.0 + agda-stdlib v2.3) · 受限白名单网络",
      aids: "仅开放白名单站点（课程主页、PLFA、agda.readthedocs.io）；禁止使用计算器及个人电子设备",
      weight: "基准占比 40%；若有利，较低一次 Midterm (30%) 权重自动转入 Final（最高 70%）",
      scopeSummary: "全学期累计：Part 1 (Naturals–Lists，不含 Equality) + Part 2 (Lambda, Properties, DeBruijn, More[仅 Sums/Empty], Inference)",
      externalUrls: [
        { label: "Course Site", url: "https://mypage.cuhk.edu.cn/zsisco/csc3120/" },
        { label: "Final Practice List", url: "https://mypage.cuhk.edu.cn/zsisco/csc3120/final-practice-list.html" },
        { label: "PLFA Textbook", url: "https://csc3120.initial-algebra.net/" }
      ],
      quickJump: { label: "官方练习清单", targetHash: "#course/CSC3120/practice-list" },
      ruleHighlight: "最高权重 70%（较低 Midterm 自动转移）· 机房 Agda 编程 · 仅白名单文档"
    },
    CSC3150: {
      code: "CSC3150",
      title: "Operating System",
      zhTitle: "操作系统",
      instructor: "Yunming Xiao",
      date: "2026-12-21",
      startTime: "08:30",
      endTime: "10:30",
      isoStart: "2026-12-21T08:30:00+08:00",
      duration: "2h",
      venue: "Teaching Complex C503 · Seat 02",
      format: "闭卷上机编程考试（以编程题为主，Dec 14 公告确认）",
      aids: "严禁携带任何 Cheat Sheet（手写/打印均不允许）及个人电子设备（Dec 15 公告确认）",
      weight: "Final 30% · 4 Projects 50% · Midterm 20%",
      scopeSummary: "以编程题为主：核心为 Project 1–4（Pthreads 并发 + xv6 调度/虚拟内存/文件系统）与 POSIX C / 同步原语；全部讲义在范围内，明确排除 Modern Computer Systems 系列（L19 & L25）",
      externalUrls: [
        { label: "Course Site", url: "https://yunmingxiao.github.io/courses/csc3150-26fall/" }
      ],
      quickJump: { label: "Project 1–4 手写编程总览", targetHash: "#course/CSC3150/projects-lab" },
      ruleHighlight: "闭卷机考编程（禁用任何 Cheat Sheet）· 排除 L19/L25 论文课 · 务必脱离 AI 独立复现 P1–P4"
    },
    CSC4010: {
      code: "CSC4010",
      title: "Introduction to Theoretical Computer Science",
      zhTitle: "理论计算机科学导论",
      instructor: "Aditi Dudeja",
      date: "2026-12-22",
      startTime: "18:30",
      endTime: "20:30",
      isoStart: "2026-12-22T18:30:00+08:00",
      duration: "2h",
      venue: "Teaching A Bldg 317 · Seat 07",
      format: "笔试 · 允许携带 1 张双面可印刷 A4 速查纸",
      aids: "允许携带 1 张双面可印刷 A4 速查纸（double-sided printed A4 cheat paper），禁用电子设备",
      weight: "Final 30% · 4 Quizzes（去最低分，已结束）40% · Midterm 30%",
      scopeSummary: "可计算性 (L1–9)、时间复杂度与 NP (L10–12)、电路与 Cook-Levin (L13–17)、空间复杂度 (L18–23)、随机验证与密码学 (L24–28)",
      externalUrls: [
        { label: "Course Site", url: "https://aditidudeja.github.io/courses/csc4010-f26/" }
      ],
      quickJump: { label: "双面 A4 速查表", targetHash: "#course/CSC4010/cheatsheet" },
      ruleHighlight: "允许 1 张双面可印刷 A4 速查纸 · Dec 16 前归还已批改卷面 · 30–40% 题目与作业高度一致"
    },
    CSC4120: {
      code: "CSC4120",
      title: "Design and Analysis of Algorithms",
      zhTitle: "算法设计与分析",
      instructor: "Costas Courcoubetis",
      date: "2026-12-25",
      startTime: "08:30",
      endTime: "11:30",
      isoStart: "2026-12-25T08:30:00+08:00",
      duration: "3h",
      venue: "Teaching D Bldg 110 · Seat 17",
      format: "闭卷笔试 · 判断题 (T/F) 与简答题（参考 Midterm_2021_solution）",
      aids: "允许携带非编程计算器；禁止携带任何纸质笔记或公式表",
      weight: "Final 30%，设 20% 最低成绩门槛 (0.3 × 1{≥20%} × F)",
      scopeSummary: "仅考 Week 9–13（含 Week 9 Greedy、W10 DP、W11 DP4/Flows、W12 Complexity、W13 近似算法）；Weeks 1–8 不考；MDPs 与 EK/Dinic 为选学",
      externalUrls: [],
      quickJump: { label: "W9–13 范围与规则", targetHash: "#course/CSC4120/exam-scope" },
      ruleHighlight: "严格闭卷 · 20% 最低成绩门槛 · 允许非编程计算器 · 覆盖 Week 9–13"
    }
  };

  var FALLBACK_EVENTS = [
    { date: "2026-12-09", course: "CSC4120", kind: "homework", title: "HW10 截止", detail: "覆盖动态规划与网络流（期末范围内作业）" },
    { date: "2026-12-10", course: "CSC3120", kind: "review", title: "Part 1 复习课 (W14)", detail: "Lecture22-live / Lecture23-live · TA 314" },
    { date: "2026-12-15", course: "CSC4010", kind: "quiz", title: "Quiz 4 (19:00–19:20)", detail: "Tutorial 前 20 分钟；覆盖 L19–L24+ 空间复杂度、正则语言与随机验证" },
    { date: "2026-12-16", course: "CSC4010", kind: "logistics", title: "归还已批改 Midterm 与 Quizzes", detail: "须于 12 月 16 日前归还任课教师" },
    { date: "2026-12-16", course: "CSC4120", kind: "homework", title: "HW11 截止", detail: "覆盖复杂度归约与 NP 近似算法（期末范围内作业）" },
    { date: "2026-12-17", course: "CSC3150", kind: "review", title: "L26 期末总复习课", detail: "课程重点梳理与期末考务说明" },
    { date: "2026-12-20", course: "CSC3150", kind: "homework", title: "Assignment 4 (xv6) 截止", detail: "与 CSC3120 期末考试同日，建议提前完成" },
    { date: "2026-12-20", course: "CSC3120", kind: "exam", title: "CSC3120 Final Exam (13:30–16:30)", detail: "3h · 机房 Agda 考试 · 最高占比 70%" },
    { date: "2026-12-21", course: "CSC3150", kind: "exam", title: "CSC3150 Final Exam (08:30–10:30)", detail: "2h · 机房考试 · 占比 30%" },
    { date: "2026-12-22", course: "CSC4010", kind: "exam", title: "CSC4010 Final Exam (18:30–20:30)", detail: "2h · 笔试 · 占比 30%" },
    { date: "2026-12-25", course: "CSC4120", kind: "exam", title: "CSC4120 Final Exam (08:30–11:30)", detail: "3h · 闭卷 · 允许非编程计算器 · 20% 门槛" },
    { date: "2026-12-27", course: "CSC4120", kind: "homework", title: "Course Project 截止", detail: "期末考试后两天提交" }
  ];

  function defaultState() {
    return {
      version: 1,
      checklist: {},
      quiz: {},
      mistakes: {},
      flashcards: {},
      ui: {
        expandedConcepts: {},
        a4Preview: false
      }
    };
  }

  var state = loadState();

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function normalizeState(obj) {
    var base = defaultState();
    if (!obj || typeof obj !== "object") return base;
    if (obj.checklist && typeof obj.checklist === "object") base.checklist = obj.checklist;
    if (obj.quiz && typeof obj.quiz === "object") base.quiz = obj.quiz;
    if (obj.mistakes && typeof obj.mistakes === "object") base.mistakes = obj.mistakes;
    if (obj.flashcards && typeof obj.flashcards === "object") base.flashcards = obj.flashcards;
    if (obj.ui && typeof obj.ui === "object") {
      base.ui.expandedConcepts = obj.ui.expandedConcepts || {};
      base.ui.a4Preview = !!obj.ui.a4Preview;
    }
    return base;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota or private mode failures gracefully
    }
  }

  function getLiveData() {
    return global.LIVE_DATA && typeof global.LIVE_DATA === "object" ? global.LIVE_DATA : null;
  }

  function getCourseModule(code) {
    return global.COURSE_MODULES && global.COURSE_MODULES[code] ? global.COURSE_MODULES[code] : null;
  }

  function getExamInfo(code) {
    var fb = FALLBACK_EXAMS[code] || { code: code, title: code, zhTitle: code };
    var live = getLiveData();
    var liveExam = null;
    if (live && Array.isArray(live.exams)) {
      for (var i = 0; i < live.exams.length; i++) {
        if (live.exams[i] && live.exams[i].code === code) {
          liveExam = live.exams[i];
          break;
        }
      }
    }
    var mod = getCourseModule(code);
    var merged = Object.assign({}, fb, liveExam || {});
    if (mod && mod.meta) {
      if (mod.meta.zhTitle) merged.zhTitle = mod.meta.zhTitle;
      if (mod.meta.quickJump) merged.quickJump = mod.meta.quickJump;
    }
    return merged;
  }

  function getAllExams() {
    return COURSE_ORDER.map(getExamInfo).sort(function (a, b) {
      return String(a.isoStart || a.date || "").localeCompare(String(b.isoStart || b.date || ""));
    });
  }

  function getUpcomingEvents() {
    var live = getLiveData();
    var list = live && Array.isArray(live.upcomingEvents) && live.upcomingEvents.length
      ? live.upcomingEvents.slice()
      : FALLBACK_EVENTS.slice();
    list.sort(function (a, b) {
      return String(a.date || "").localeCompare(String(b.date || ""));
    });
    return list;
  }

  function getAnnouncements(courseFilter) {
    var live = getLiveData();
    var list = live && Array.isArray(live.announcements) ? live.announcements.slice() : [];
    if (courseFilter && courseFilter !== "ALL") {
      list = list.filter(function (a) { return a.course === courseFilter; });
    }
    list.sort(function (a, b) {
      return String(b.postedIso || b.postedRaw || "").localeCompare(String(a.postedIso || a.postedRaw || ""));
    });
    return list;
  }

  function getMaterialsByCourse(code) {
    var live = getLiveData();
    if (!live || !live.materials || !Array.isArray(live.materials[code])) return [];
    return live.materials[code];
  }

  function getCourseProgress(code) {
    var mod = getCourseModule(code);
    var checklistTotal = 0;
    var checklistDone = 0;
    if (mod && Array.isArray(mod.checklist)) {
      mod.checklist.forEach(function (grp) {
        (grp.items || []).forEach(function (item) {
          checklistTotal++;
          if (state.checklist[item.id]) checklistDone++;
        });
      });
    }

    var quizTotal = 0;
    var quizAnswered = 0;
    var quizCorrect = 0;
    var mistakesCount = 0;
    if (mod && Array.isArray(mod.quizBank)) {
      quizTotal = mod.quizBank.length;
      mod.quizBank.forEach(function (q) {
        var rec = state.quiz[q.id];
        if (rec) {
          quizAnswered++;
          if (rec.status === "correct") quizCorrect++;
        }
        if (state.mistakes[q.id]) mistakesCount++;
      });
    }

    var fcTotal = 0;
    var fcMastered = 0;
    if (mod && Array.isArray(mod.flashcards)) {
      fcTotal = mod.flashcards.length;
      mod.flashcards.forEach(function (fc) {
        if (state.flashcards[fc.id] === "mastered") fcMastered++;
      });
    }

    var checklistPct = checklistTotal ? Math.round((checklistDone / checklistTotal) * 100) : 0;
    var quizPct = quizTotal ? Math.round((quizCorrect / quizTotal) * 100) : 0;
    var fcPct = fcTotal ? Math.round((fcMastered / fcTotal) * 100) : 0;

    var weightSum = 0;
    var scoreSum = 0;
    if (checklistTotal) { weightSum += 55; scoreSum += checklistPct * 55; }
    if (quizTotal) { weightSum += 30; scoreSum += quizPct * 30; }
    if (fcTotal) { weightSum += 15; scoreSum += fcPct * 15; }
    var overallPct = weightSum ? Math.round(scoreSum / weightSum) : 0;

    return {
      loaded: !!mod,
      checklistDone: checklistDone,
      checklistTotal: checklistTotal,
      checklistPct: checklistPct,
      quizAnswered: quizAnswered,
      quizCorrect: quizCorrect,
      quizTotal: quizTotal,
      quizPct: quizPct,
      mistakesCount: mistakesCount,
      flashcardsMastered: fcMastered,
      flashcardsTotal: fcTotal,
      overallPct: overallPct
    };
  }

  function toggleChecklist(id) {
    if (state.checklist[id]) {
      delete state.checklist[id];
    } else {
      state.checklist[id] = true;
    }
    saveState();
    return !!state.checklist[id];
  }

  function isChecked(id) {
    return !!state.checklist[id];
  }

  function recordQuizAnswer(id, status, userChoice) {
    state.quiz[id] = {
      status: status,
      userChoice: userChoice,
      updatedAt: new Date().toISOString()
    };
    if (status === "wrong") {
      state.mistakes[id] = true;
    }
    saveState();
  }

  function getQuizRecord(id) {
    return state.quiz[id] || null;
  }

  function clearQuizRecord(id) {
    delete state.quiz[id];
    saveState();
  }

  function toggleMistake(id) {
    if (state.mistakes[id]) {
      delete state.mistakes[id];
    } else {
      state.mistakes[id] = true;
    }
    saveState();
    return !!state.mistakes[id];
  }

  function isMistake(id) {
    return !!state.mistakes[id];
  }

  function setFlashcardStatus(id, status) {
    if (!status) {
      delete state.flashcards[id];
    } else {
      state.flashcards[id] = status;
    }
    saveState();
  }

  function getFlashcardStatus(id) {
    return state.flashcards[id] || null;
  }

  function isConceptExpanded(id, defaultOpen) {
    if (Object.prototype.hasOwnProperty.call(state.ui.expandedConcepts, id)) {
      return !!state.ui.expandedConcepts[id];
    }
    return !!defaultOpen;
  }

  function setConceptExpanded(id, open) {
    state.ui.expandedConcepts[id] = !!open;
    saveState();
  }

  function setA4Preview(val) {
    state.ui.a4Preview = !!val;
    saveState();
  }

  function getA4Preview() {
    return !!state.ui.a4Preview;
  }

  function resetCourseChecklist(code) {
    var mod = getCourseModule(code);
    if (!mod || !Array.isArray(mod.checklist)) return;
    mod.checklist.forEach(function (g) {
      (g.items || []).forEach(function (it) {
        delete state.checklist[it.id];
      });
    });
    saveState();
  }

  function resetCourseQuiz(code) {
    var mod = getCourseModule(code);
    if (!mod || !Array.isArray(mod.quizBank)) return;
    mod.quizBank.forEach(function (q) {
      delete state.quiz[q.id];
    });
    saveState();
  }

  function exportJson() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      app: "cuhksz-final-review",
      state: state
    }, null, 2);
  }

  function importJson(rawText) {
    var parsed = JSON.parse(rawText);
    var incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || typeof incoming !== "object") {
      throw new Error("无效的 JSON 格式");
    }
    state = normalizeState(incoming);
    saveState();
    return state;
  }

  function clearAllProgress() {
    state = defaultState();
    saveState();
  }

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") || "light";
  }

  function toggleTheme() {
    var next = getTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
    return next;
  }

  global.FRState = {
    COURSE_ORDER: COURSE_ORDER,
    FALLBACK_EXAMS: FALLBACK_EXAMS,
    getLiveData: getLiveData,
    getCourseModule: getCourseModule,
    getExamInfo: getExamInfo,
    getAllExams: getAllExams,
    getUpcomingEvents: getUpcomingEvents,
    getAnnouncements: getAnnouncements,
    getMaterialsByCourse: getMaterialsByCourse,
    getCourseProgress: getCourseProgress,
    toggleChecklist: toggleChecklist,
    isChecked: isChecked,
    recordQuizAnswer: recordQuizAnswer,
    getQuizRecord: getQuizRecord,
    clearQuizRecord: clearQuizRecord,
    toggleMistake: toggleMistake,
    isMistake: isMistake,
    setFlashcardStatus: setFlashcardStatus,
    getFlashcardStatus: getFlashcardStatus,
    isConceptExpanded: isConceptExpanded,
    setConceptExpanded: setConceptExpanded,
    setA4Preview: setA4Preview,
    getA4Preview: getA4Preview,
    resetCourseChecklist: resetCourseChecklist,
    resetCourseQuiz: resetCourseQuiz,
    exportJson: exportJson,
    importJson: importJson,
    clearAllProgress: clearAllProgress,
    getTheme: getTheme,
    toggleTheme: toggleTheme
  };
})(window);
