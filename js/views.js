/**
 * views.js — Swiss Editorial view renderers for Overview, Announcements,
 * Materials Index, and the 5-tab Course Deep-Review monograph.
 */
(function (global) {
  "use strict";

  var S = global.FRState;
  var R = global.FRRender;

  var uiFilters = {
    ann: { course: "ALL", tag: "ALL", q: "" },
    mat: { course: "ALL", source: "ALL", scope: "ALL", q: "" },
    guide: {},
    quiz: {},
    checklist: {}
  };

  function getCourseQuizState(code) {
    if (!uiFilters.quiz[code]) {
      uiFilters.quiz[code] = {
        mode: "quiz",
        tag: "ALL",
        type: "ALL",
        onlyMistakes: false,
        order: null,
        revealed: {},
        fcTag: "ALL",
        fcOnlyUnmastered: false,
        fcIdx: 0,
        fcFlipped: false,
        fcOrder: null
      };
    }
    return uiFilters.quiz[code];
  }

  function setQuizTagPreset(code, tag) {
    var qs = getCourseQuizState(code);
    qs.mode = "quiz";
    qs.tag = tag || "ALL";
    qs.onlyMistakes = false;
  }

  function parseDurationHours(durStr) {
    var m = String(durStr || "").match(/(\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) : 2;
  }

  function normalizeSourceType(src) {
    var s = String(src || "").toLowerCase();
    if (s.indexOf("blackboard") >= 0 || s === "bb") return "blackboard";
    return "external";
  }

  function isQuiz4Material(code, group, item) {
    if (code !== "CSC4010") return false;
    if (group && String(group.inFinalScope || "").toLowerCase() === "quiz4") return true;
    var hay = [
      group && group.group,
      item && item.title,
      item && item.note,
      item && item.localPath
    ].join(" ").toLowerCase();
    return /quiz\s*4|crypto|l2[0-8]|lecture\s*2[0-8]|lec\s*2[0-8]|ps\s*[89]|problem\s*set\s*[89]|space|savitch|nl/.test(hay);
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function renderAnnouncementCard(a, isLatest) {
    var code = a.course || "";
    var tags = Array.isArray(a.tags) ? a.tags : [];
    var links = Array.isArray(a.links) ? a.links : [];
    var attachments = Array.isArray(a.localAttachments) ? a.localAttachments : [];
    var refList = [];

    var bodyHtml = a.bodyHtml
      ? R.sanitizeAnnouncementHtml(a.bodyHtml)
      : R.renderRichText(a.bodyText || "");

    var imagePreviews = [];
    attachments.forEach(function (att) {
      if (!att) return;
      var p = typeof att === "string" ? att : (att.path || att.localPath);
      var lbl = typeof att === "string" ? att.split("/").pop() : (att.label || att.name || (p || "").split("/").pop());
      if (p) {
        refList.push({ label: lbl, path: p });
        var safeP = R.safeHref(p);
        var alreadyInline = safeP && (bodyHtml.indexOf(safeP) >= 0 || bodyHtml.indexOf(encodeURI(safeP)) >= 0);
        if (/\.(?:png|jpe?g|gif|webp)$/i.test(p) && !alreadyInline) {
          imagePreviews.push({ label: lbl, path: safeP });
        }
      }
    });

    links.forEach(function (lk) {
      if (!lk) return;
      if (typeof lk === "string") {
        refList.push({ label: lk.replace(/^https?:\/\//, "").slice(0, 42), url: lk });
      } else {
        refList.push({ label: lk.label || lk.text || lk.title || "外部链接", url: lk.url || lk.href });
      }
    });

    return (
      '<article class="announcement-card' + (isLatest ? " is-latest" : "") + '" data-course-accent="' + R.escapeAttr(code) + '">' +
      '<div class="announcement-head">' +
      "<div>" +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:5px;">' +
      '<span class="badge badge-accent">' + R.escapeHtml(code) + "</span>" +
      (isLatest ? '<span class="badge badge-urgent">最新</span>' : "") +
      tags.map(function (t) { return '<span class="badge">' + R.escapeHtml(t) + "</span>"; }).join("") +
      "</div>" +
      '<h3 class="announcement-title">' + R.escapeHtml(a.title || "无标题公告") + "</h3>" +
      "</div>" +
      '<span class="badge">' +
      R.escapeHtml(a.postedIso ? a.postedIso.slice(0, 10) : (a.postedRaw || "")) +
      (a.postedBy ? " · " + R.escapeHtml(a.postedBy) : "") +
      "</span>" +
      "</div>" +
      '<div class="announcement-body">' + bodyHtml + "</div>" +
      (imagePreviews.length
        ? '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;">' +
          imagePreviews.map(function (im) {
            return '<a href="' + R.escapeAttr(im.path) + '" target="_blank" rel="noopener noreferrer" title="' + R.escapeAttr(im.label) + '"><img src="' + R.escapeAttr(im.path) + '" alt="' + R.escapeAttr(im.label) + '" loading="lazy" style="max-height:180px;max-width:100%;border:1px solid var(--border);" /></a>';
          }).join("") +
          "</div>"
        : "") +
      R.renderRefLinks(refList) +
      "</article>"
    );
  }

  function renderMaterialGroupsHtml(entries) {
    if (!entries.length) {
      return '<div class="empty-state"><h3>暂无匹配资料</h3><p>可调整课程、来源、范围筛选条件或清空检索词。</p></div>';
    }
    return entries.map(function (entry) {
      var code = entry.code;
      var grp = entry.group;
      var items = entry.items;
      var srcType = normalizeSourceType(grp.source);
      var inScope = grp.inFinalScope !== false;

      var rows = items.map(function (it) {
        var size = R.formatBytes(it.sizeBytes);
        var localHref = R.safeHref(it.localPath);
        var extHref = R.safeHref(it.sourceUrl);
        var kind = it.kind ? '<span class="badge">' + R.escapeHtml(it.kind) + "</span>" : "";
        var q4 = isQuiz4Material(code, grp, it) ? '<span class="badge badge-quiz4">Quiz 4</span>' : "";
        return (
          '<div class="material-row">' +
          '<div class="material-main">' +
          '<div class="material-title">' + R.escapeHtml(it.title || "未命名文件") + " " + kind + " " + q4 + "</div>" +
          (it.note || size
            ? '<div class="material-note">' +
              (size ? "<span>" + R.escapeHtml(size) + "</span>" : "") +
              (size && it.note ? " · " : "") +
              (it.note ? R.escapeHtml(it.note) : "") +
              "</div>"
            : "") +
          "</div>" +
          '<div class="material-actions">' +
          (localHref
            ? '<a class="btn btn-soft btn-sm" href="' + R.escapeAttr(localHref) + '" target="_blank" rel="noopener noreferrer">' + R.icon("file", "ui-icon-sm") + " 本地文件</a>"
            : "") +
          (extHref
            ? '<a class="btn btn-sm" href="' + R.escapeAttr(extHref) + '" target="_blank" rel="noopener noreferrer">在线链接 ' + R.icon("external", "ui-icon-sm") + "</a>"
            : "") +
          "</div>" +
          "</div>"
        );
      }).join("");

      return (
        '<section class="materials-group" data-course-accent="' + R.escapeAttr(code) + '">' +
        '<div class="materials-group-head">' +
        '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<span class="badge badge-accent">' + R.escapeHtml(code) + "</span>" +
        "<strong>" + R.escapeHtml(grp.group || "资料分组") + "</strong>" +
        '<span class="badge">' + R.escapeHtml(grp.source || (srcType === "blackboard" ? "Blackboard" : "外部课程站")) + "</span>" +
        (inScope
          ? '<span class="badge badge-success">Final 范围</span>'
          : '<span class="badge badge-optional">非考范围索引</span>') +
        "</div>" +
        '<span class="badge">' + items.length + " 项</span>" +
        "</div>" +
        '<div class="materials-list">' + rows + "</div>" +
        "</section>"
      );
    }).join("");
  }

  /* ========================================================================
     VIEW 1: Overview (考试总览)
     ======================================================================== */
  function renderOverview(root) {
    root.removeAttribute("data-course-accent");
    var exams = S.getAllExams();
    var events = S.getUpcomingEvents();
    var live = S.getLiveData();
    var q4Cd = R.formatCountdown("2026-12-15T19:00:00+08:00", 0.34);

    var shortFormatMap = {
      CSC3120: "机房 Agda · 最高 70%",
      CSC3150: "机房期末 · 30%",
      CSC4010: "纸笔闭卷 · 30%",
      CSC4120: "严格闭卷 · 30% (≥20% 门槛)"
    };

    var examCardsHtml = exams.map(function (ex, idx) {
      var prog = S.getCourseProgress(ex.code);
      var cd = R.formatCountdown(ex.isoStart, parseDurationHours(ex.duration));
      var qj = ex.quickJump || { label: "进入课程", targetHash: "#course/" + ex.code };
      var fb = S.FALLBACK_EXAMS[ex.code] || {};
      var shortDate = R.formatShortDate(ex.isoStart || ex.date);
      var timeChip = shortDate + (ex.startTime ? " · " + ex.startTime + (ex.endTime ? "–" + ex.endTime : "") : "");
      var focusSummary = fb.ruleHighlight || ex.scopeSummary || ex.format || "";
      var formatChip = shortFormatMap[ex.code] || "";

      return (
        '<article class="exam-card" data-course-accent="' + R.escapeAttr(ex.code) + '">' +
        '<div class="exam-card-top">' +
        "<div>" +
        '<div class="exam-code">' + pad2(idx + 1) + " · " + R.escapeHtml(ex.code) + "</div>" +
        '<h3 class="exam-name">' + R.escapeHtml(ex.zhTitle || ex.title) + "</h3>" +
        '<div class="exam-instructor">' + R.escapeHtml(ex.title || "") + (ex.instructor ? " — " + R.escapeHtml(ex.instructor) : "") + "</div>" +
        "</div>" +
        '<div class="countdown-box">' +
        '<div class="countdown-val" data-countdown-iso="' + R.escapeAttr(ex.isoStart || "") + '" data-countdown-dur="' + parseDurationHours(ex.duration) + '">' + R.escapeHtml(cd.label) + "</div>" +
        '<div class="countdown-sub">' + R.escapeHtml(cd.sub || shortDate) + "</div>" +
        "</div>" +
        "</div>" +
        '<div class="exam-fact-strip">' +
        '<span class="exam-fact-chip">' + R.escapeHtml(timeChip) + "</span>" +
        (ex.venue ? '<span class="exam-fact-chip exam-venue-chip">' + R.escapeHtml(ex.venue) + "</span>" : "") +
        (formatChip ? '<span class="exam-fact-chip">' + R.escapeHtml(formatChip) + "</span>" : "") +
        "</div>" +
        '<p class="exam-focus-line">' + R.escapeHtml(focusSummary) + "</p>" +
        '<div class="progress-row">' +
        '<div class="progress-labels">' +
        "<span>清单 " + prog.checklistDone + "/" + prog.checklistTotal + " · 自测 " + prog.quizCorrect + "/" + prog.quizTotal + (prog.mistakesCount ? " · 错题 " + prog.mistakesCount : "") + "</span>" +
        "<span>" + prog.overallPct + "%</span>" +
        "</div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + prog.overallPct + '%"></div></div>' +
        "</div>" +
        '<div class="exam-card-actions">' +
        '<a class="btn btn-primary btn-sm" href="#course/' + R.escapeAttr(ex.code) + '/guide">进入精讲 ' + R.icon("external", "ui-icon-sm") + "</a>" +
        '<a class="plate-link" href="' + R.escapeAttr(qj.targetHash) + '">' + R.escapeHtml(qj.label) + "</a>" +
        '<a class="plate-link" href="#course/' + R.escapeAttr(ex.code) + '/quiz">自测</a>' +
        '<a class="plate-link" href="#course/' + R.escapeAttr(ex.code) + '/cheatsheet">速查表</a>' +
        "</div>" +
        "</article>"
      );
    }).join("");

    var nowIsoDate = new Date().toISOString().slice(0, 10);
    var timelineHtml = events.map(function (ev) {
      var evDate = String(ev.date || "").slice(0, 10);
      var isPast = evDate && evDate < nowIsoDate;
      var kindMap = {
        exam: { label: "FINAL", cls: "badge-must" },
        quiz: { label: "QUIZ", cls: "badge-urgent" },
        homework: { label: "DDL", cls: "badge-high" },
        review: { label: "复习课", cls: "badge-review" },
        logistics: { label: "考务", cls: "badge-optional" }
      };
      var km = kindMap[ev.kind] || { label: ev.kind || "日程", cls: "" };
      var targetHash = ev.course && S.COURSE_ORDER.indexOf(ev.course) >= 0
        ? (ev.course === "CSC4010" && ev.kind === "quiz" ? "#course/CSC4010/quiz4" : "#course/" + ev.course)
        : "#overview";

      return (
        '<div class="timeline-item' + (isPast ? " is-past" : "") + '" data-course-accent="' + R.escapeAttr(ev.course || "") + '">' +
        '<div class="timeline-date">' + R.escapeHtml(R.formatShortDate(evDate)) + "</div>" +
        '<div class="timeline-body">' +
        '<div class="timeline-title">' +
        '<a href="' + R.escapeAttr(targetHash) + '" style="color:var(--ink);">' + R.escapeHtml(ev.title || "") + "</a>" +
        (ev.course ? '<span class="badge badge-accent">' + R.escapeHtml(ev.course) + "</span>" : "") +
        '<span class="badge ' + km.cls + '">' + R.escapeHtml(km.label) + "</span>" +
        "</div>" +
        (ev.detail ? '<div class="timeline-detail">' + R.escapeHtml(ev.detail) + "</div>" : "") +
        "</div>" +
        "</div>"
      );
    }).join("");

    var rulesRowsHtml = exams.map(function (ex) {
      var fb = S.FALLBACK_EXAMS[ex.code] || {};
      return (
        '<tr data-course-accent="' + R.escapeAttr(ex.code) + '">' +
        '<td><a href="#course/' + R.escapeAttr(ex.code) + '" style="font-family:var(--font-mono);font-weight:600;color:var(--accent-ink);">' + R.escapeHtml(ex.code) + '</a><br><span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-muted);">' + R.escapeHtml(R.formatShortDate(ex.isoStart || ex.date)) + "</span></td>" +
        "<td>" + R.escapeHtml(ex.weight || fb.weight || "") + "</td>" +
        "<td>" + R.escapeHtml(ex.aids || fb.aids || "") + "</td>" +
        "<td>" + R.escapeHtml(fb.ruleHighlight || ex.scopeSummary || "") + "</td>" +
        "</tr>"
      );
    }).join("");

    var timetableLink = live && live.timetablePdf
      ? '<a class="btn btn-sm" href="' + R.escapeAttr(R.safeHref(live.timetablePdf)) + '" target="_blank" rel="noopener noreferrer">' + R.icon("file", "ui-icon-sm") + " 官方期末时间表 PDF</a>"
      : "";

    var syncMeta = live && live.generatedAt
      ? "Synced " + R.escapeHtml(live.generatedAt.replace("T", " ").slice(0, 16))
      : "离线骨架模式";

    root.innerHTML =
      '<div class="page-header">' +
      "<div>" +
      '<div class="page-kicker">CUHK-SZ · AY2026-27 Term 1 Examination Guide</div>' +
      '<h1 class="page-title">期末考试总览</h1>' +
      '<p class="page-subtitle">按考试时间顺序（Dec 20 — Dec 25）汇总四门课程的考纲精讲、自测题库、速查表、复习清单与本地课程资料。</p>' +
      "</div>" +
      '<div class="header-meta-strip">' +
      timetableLink +
      "<span>" + syncMeta + "</span>" +
      "</div>" +
      "</div>" +

      // Composed Swiss-Editorial Quiz 4 Notice Bar
      '<section class="notice-bar" data-course-accent="CSC4010">' +
      '<div class="notice-bar-main">' +
      '<div class="notice-meta">' +
      "<span>CSC4010 · 近期测验提示</span>" +
      "<span>—</span>" +
      "<span>Tue Dec 15, 19:00–19:20</span>" +
      "<span>—</span>" +
      '<span data-countdown-iso="2026-12-15T19:00:00+08:00" data-countdown-dur="0.34">' + R.escapeHtml(q4Cd.label) + "</span>" +
      "</div>" +
      '<div class="notice-title">CSC4010 Quiz 4 专题复习（Tutorial 前 20 分钟 · Dec 10 公告已确认范围）</div>' +
      '<div class="notice-desc">四次测验取较高三次共占总评 40%。官方公告确认 Quiz 4 范围为 <strong>Lectures 19–23（密码学之前）</strong>：Savitch 定理、对数空间归约与 NL-完备性（PS8）、亚对数空间与 2DFA/DFA/泵引理（PS9）；不含 L24 密码学部分。另须于 Dec 16 前归还已批改的 Midterm 与往期 Quizzes 原卷。</div>' +
      "</div>" +
      '<div class="notice-actions">' +
      '<a class="btn btn-primary btn-sm" href="#course/CSC4010/quiz4">进入专题复习 ' + R.icon("external", "ui-icon-sm") + "</a>" +
      '<a class="btn btn-sm" href="#course/CSC4010/quiz?tag=Quiz%204">Quiz 4 自测</a>' +
      "</div>" +
      "</section>" +

      '<div class="section-heading"><h2>课程考试与复习进度</h2><span class="muted">按考试日期排序 · 进度保存于本机</span></div>' +
      '<section class="exam-grid">' + examCardsHtml + "</section>" +

      '<div class="overview-lower">' +
      '<section class="ledger-block">' +
      '<div class="ledger-header"><h2>近期日程与截止时间</h2><span>' + events.length + " 项</span></div>" +
      '<div class="timeline">' + timelineHtml + "</div>" +
      "</section>" +
      '<section class="ledger-block">' +
      '<div class="ledger-header"><h2>考试规则与评分标准</h2><span>开考前请核对允许携带物品</span></div>' +
      '<div class="table-wrap"><table class="data-table">' +
      "<thead><tr><th>课程</th><th>评分权重</th><th>允许携带材料</th><th>核心规则说明</th></tr></thead>" +
      "<tbody>" + rulesRowsHtml + "</tbody>" +
      "</table></div>" +
      "</section>" +
      "</div>";
  }

  /* ========================================================================
     VIEW 2: Announcements Hub (公告中心)
     ======================================================================== */
  function renderAnnouncements(root, queryParams) {
    root.removeAttribute("data-course-accent");
    if (queryParams && queryParams.course) uiFilters.ann.course = queryParams.course;
    if (queryParams && queryParams.tag) uiFilters.ann.tag = queryParams.tag;

    var all = S.getAnnouncements("ALL");
    var tagSet = ["exam", "quiz", "homework", "review", "logistics"];
    all.forEach(function (a) {
      (a.tags || []).forEach(function (t) {
        if (tagSet.indexOf(t) < 0) tagSet.push(t);
      });
    });

    function paintList() {
      var st = uiFilters.ann;
      var q = st.q.trim().toLowerCase();
      var filtered = all.filter(function (a) {
        if (st.course !== "ALL" && a.course !== st.course) return false;
        if (st.tag !== "ALL" && (!Array.isArray(a.tags) || a.tags.indexOf(st.tag) < 0)) return false;
        if (q) {
          var hay = ((a.title || "") + " " + (a.bodyText || "") + " " + (a.course || "") + " " + (a.tags || []).join(" ")).toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });

      var countEl = root.querySelector("#ann-count");
      if (countEl) countEl.textContent = filtered.length + " / " + all.length + " 条公告";

      var box = root.querySelector("#ann-list");
      if (!box) return;
      if (!all.length) {
        box.innerHTML = '<div class="empty-state"><h3>暂无公告记录</h3><p>尚未载入 <code>data/live_data.js</code>，或公告列表为空。运行同步脚本后刷新页面即可查看全部课程公告。</p></div>';
        return;
      }
      if (!filtered.length) {
        box.innerHTML = '<div class="empty-state"><h3>无匹配公告</h3><p>可调整课程、标签筛选或清空检索关键词。</p></div>';
        return;
      }
      var newestDate = all[0] && all[0].postedIso ? all[0].postedIso.slice(0, 10) : "";
      box.innerHTML = filtered.map(function (a, idx) {
        var d = a.postedIso ? a.postedIso.slice(0, 10) : "";
        var isLatest = idx < 3 || (newestDate && d && d >= newestDate);
        return renderAnnouncementCard(a, isLatest && st.course === "ALL" && st.tag === "ALL" && !q ? idx < 3 : idx === 0);
      }).join("");
    }

    var coursePills = ["ALL"].concat(S.COURSE_ORDER).map(function (c) {
      return '<button class="pill' + (uiFilters.ann.course === c ? " active" : "") + '" type="button" data-ann-course="' + c + '">' + (c === "ALL" ? "全部课程" : c) + "</button>";
    }).join("");

    var tagPills = ["ALL"].concat(tagSet).map(function (t) {
      return '<button class="pill' + (uiFilters.ann.tag === t ? " active" : "") + '" type="button" data-ann-tag="' + R.escapeAttr(t) + '">' + (t === "ALL" ? "全部标签" : t) + "</button>";
    }).join("");

    root.innerHTML =
      '<div class="page-header">' +
      "<div>" +
      '<div class="page-kicker">Blackboard Announcements Archive</div>' +
      '<h1 class="page-title">公告中心</h1>' +
      '<p class="page-subtitle">汇总四门课程 Blackboard 公告，支持按课程、分类标签与正文关键词检索，附本地附件直达。</p>' +
      "</div>" +
      '<div class="header-meta-strip"><span id="ann-count"></span></div>' +
      "</div>" +
      '<div class="filter-bar">' + coursePills + "</div>" +
      '<div class="filter-bar">' +
      tagPills +
      '<input class="search-input" id="ann-search" type="search" placeholder="筛选公告标题或正文（例如 Quiz 4、calculator、seat）" value="' + R.escapeAttr(uiFilters.ann.q) + '" />' +
      "</div>" +
      '<div id="ann-list"></div>';

    root.querySelectorAll("[data-ann-course]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiFilters.ann.course = btn.getAttribute("data-ann-course");
        root.querySelectorAll("[data-ann-course]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        paintList();
      });
    });

    root.querySelectorAll("[data-ann-tag]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiFilters.ann.tag = btn.getAttribute("data-ann-tag");
        root.querySelectorAll("[data-ann-tag]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        paintList();
      });
    });

    var searchEl = root.querySelector("#ann-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        uiFilters.ann.q = searchEl.value;
        paintList();
      });
    }

    paintList();
  }

  /* ========================================================================
     VIEW 3: Materials Browser (资料索引)
     ======================================================================== */
  function renderMaterials(root, queryParams) {
    root.removeAttribute("data-course-accent");
    if (queryParams && queryParams.course) uiFilters.mat.course = queryParams.course;
    if (queryParams && queryParams.scope) uiFilters.mat.scope = queryParams.scope;

    function paintMaterials() {
      var st = uiFilters.mat;
      var q = st.q.trim().toLowerCase();
      var courses = st.course === "ALL" ? S.COURSE_ORDER : [st.course];
      var entries = [];
      var totalFiles = 0;

      courses.forEach(function (code) {
        var groups = S.getMaterialsByCourse(code);
        groups.forEach(function (grp) {
          var srcType = normalizeSourceType(grp.source);
          if (st.source !== "ALL" && srcType !== st.source) return;
          if (st.scope === "final" && grp.inFinalScope === false) return;
          if (st.scope === "nonfinal" && grp.inFinalScope !== false) return;

          var matchedItems = (grp.items || []).filter(function (it) {
            if (st.scope === "quiz4" && !isQuiz4Material(code, grp, it)) return false;
            if (q) {
              var hay = [code, grp.group, it.title, it.kind, it.note, it.localPath].join(" ").toLowerCase();
              if (hay.indexOf(q) < 0) return false;
            }
            return true;
          });

          if (matchedItems.length) {
            totalFiles += matchedItems.length;
            entries.push({ code: code, group: grp, items: matchedItems });
          }
        });
      });

      var countEl = root.querySelector("#mat-count");
      if (countEl) countEl.textContent = totalFiles + " 项资料";

      var box = root.querySelector("#mat-list");
      if (!box) return;
      var live = S.getLiveData();
      if (!live || !live.materials) {
        box.innerHTML = '<div class="empty-state"><h3>暂无本地资料索引</h3><p>运行 <code>sync.py</code> 生成 <code>data/live_data.js</code> 后，本地文件与课程网站链接将在此汇总。</p></div>';
        return;
      }
      box.innerHTML = renderMaterialGroupsHtml(entries);
    }

    var coursePills = ["ALL"].concat(S.COURSE_ORDER).map(function (c) {
      return '<button class="pill' + (uiFilters.mat.course === c ? " active" : "") + '" type="button" data-mat-course="' + c + '">' + (c === "ALL" ? "全部课程" : c) + "</button>";
    }).join("");

    var sourcePills = [
      { id: "ALL", label: "全部来源" },
      { id: "blackboard", label: "Blackboard" },
      { id: "external", label: "外部课程站 / 录屏" }
    ].map(function (s) {
      return '<button class="pill' + (uiFilters.mat.source === s.id ? " active" : "") + '" type="button" data-mat-source="' + s.id + '">' + s.label + "</button>";
    }).join("");

    var scopePills = [
      { id: "ALL", label: "全部范围" },
      { id: "final", label: "Final 范围" },
      { id: "quiz4", label: "Quiz 4 相关" },
      { id: "nonfinal", label: "非考范围索引" }
    ].map(function (s) {
      return '<button class="pill' + (uiFilters.mat.scope === s.id ? " active" : "") + '" type="button" data-mat-scope="' + s.id + '">' + s.label + "</button>";
    }).join("");

    root.innerHTML =
      '<div class="page-header">' +
      "<div>" +
      '<div class="page-kicker">Course Files &amp; External References</div>' +
      '<h1 class="page-title">资料索引</h1>' +
      '<p class="page-subtitle">集中索引本地讲义 PDF、代码、作业解答以及外部课程网站与录屏链接，支持离线文件直接打开。</p>' +
      "</div>" +
      '<div class="header-meta-strip"><span id="mat-count"></span></div>' +
      "</div>" +
      '<div class="filter-bar">' + coursePills + "</div>" +
      '<div class="filter-bar">' + sourcePills + '<span style="width:1px;height:16px;background:var(--border-strong);margin:0 4px;"></span>' + scopePills + "</div>" +
      '<div class="filter-bar">' +
      '<input class="search-input" id="mat-search" type="search" placeholder="按文件名、周次或主题检索（例如 lec24、xv6、HW10、PLFA）" value="' + R.escapeAttr(uiFilters.mat.q) + '" />' +
      "</div>" +
      '<div id="mat-list"></div>';

    root.querySelectorAll("[data-mat-course]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiFilters.mat.course = btn.getAttribute("data-mat-course");
        root.querySelectorAll("[data-mat-course]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        paintMaterials();
      });
    });

    root.querySelectorAll("[data-mat-source]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiFilters.mat.source = btn.getAttribute("data-mat-source");
        root.querySelectorAll("[data-mat-source]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        paintMaterials();
      });
    });

    root.querySelectorAll("[data-mat-scope]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        uiFilters.mat.scope = btn.getAttribute("data-mat-scope");
        root.querySelectorAll("[data-mat-scope]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        paintMaterials();
      });
    });

    var searchEl = root.querySelector("#mat-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        uiFilters.mat.q = searchEl.value;
        paintMaterials();
      });
    }

    paintMaterials();
  }

  /* ========================================================================
     VIEW 4: Course Deep-Review View (5 Editorial Sub-Tabs)
     ======================================================================== */
  function getSpecialSections(mod) {
    if (!mod) return [];
    var out = [];
    if (mod.specialSection && typeof mod.specialSection === "object") out.push(mod.specialSection);
    if (Array.isArray(mod.specialSections)) {
      mod.specialSections.forEach(function (s) { if (s) out.push(s); });
    }
    return out;
  }

  function renderCourse(root, code, tab, options) {
    options = options || {};
    root.setAttribute("data-course-accent", code);

    var exam = S.getExamInfo(code);
    var mod = S.getCourseModule(code);
    var meta = (mod && mod.meta) || {};
    var prog = S.getCourseProgress(code);
    var cd = R.formatCountdown(exam.isoStart, parseDurationHours(exam.duration));
    var extLinks = R.normalizeExternalUrls(exam.externalUrls);

    var strategyHtml = Array.isArray(meta.strategy) && meta.strategy.length
      ? '<div class="strategy-box">' +
        '<div class="strategy-box-title">复习要点与考试策略</div>' +
        '<ul class="strategy-list">' +
        meta.strategy.map(function (s) { return "<li>" + R.renderInline(s) + "</li>"; }).join("") +
        "</ul></div>"
      : "";

    var courseAnnCount = S.getAnnouncements(code).length;
    var courseMatGroups = S.getMaterialsByCourse(code);
    var courseMatCount = courseMatGroups.reduce(function (acc, g) { return acc + (g.items ? g.items.length : 0); }, 0);

    var tabs = [
      { id: "guide", label: "考纲精讲", count: mod && mod.topics ? mod.topics.length : 0 },
      { id: "quiz", label: "自测与闪卡", count: mod ? ((mod.quizBank || []).length + (mod.flashcards || []).length) : 0 },
      { id: "cheatsheet", label: "速查表", count: mod && mod.cheatSheet && mod.cheatSheet.sections ? mod.cheatSheet.sections.length : 0 },
      { id: "checklist", label: "复习清单", count: prog.checklistDone + "/" + prog.checklistTotal },
      { id: "resources", label: "课程公告与资料", count: courseAnnCount + courseMatCount }
    ];

    var tabsHtml = tabs.map(function (t) {
      return (
        '<a class="course-tab' + (tab === t.id ? " active" : "") + '" href="#course/' + R.escapeAttr(code) + "/" + t.id + '">' +
        "<span>" + t.label + "</span>" +
        '<span class="tab-count">' + R.escapeHtml(String(t.count)) + "</span>" +
        "</a>"
      );
    }).join("");

    var fb = S.FALLBACK_EXAMS[code] || {};
    var quickFacts = [];
    if (exam.venue) quickFacts.push({ text: exam.venue, isVenue: true });
    if (exam.duration) quickFacts.push({ text: exam.duration, isVenue: false });
    if (fb.ruleHighlight) quickFacts.push({ text: fb.ruleHighlight, isVenue: false });

    var heroHtml =
      '<section class="course-hero">' +
      '<div class="course-hero-top">' +
      "<div>" +
      '<div class="page-kicker">' + R.escapeHtml(code) + (meta.instructor || exam.instructor ? " · " + R.escapeHtml(meta.instructor || exam.instructor) : "") + "</div>" +
      '<h1 class="page-title">' + R.escapeHtml(meta.zhTitle || exam.zhTitle || code) + ' <span class="course-en-sub">' + R.escapeHtml(meta.title || exam.title || "") + "</span></h1>" +
      "</div>" +
      '<div class="countdown-box">' +
      '<div class="countdown-val" data-countdown-iso="' + R.escapeAttr(exam.isoStart || "") + '" data-countdown-dur="' + parseDurationHours(exam.duration) + '">' + R.escapeHtml(cd.label) + "</div>" +
      '<div class="countdown-sub">' + R.escapeHtml((exam.date || "") + " " + (exam.startTime || "") + (exam.endTime ? "–" + exam.endTime : "")) + "</div>" +
      "</div>" +
      "</div>" +
      '<div class="course-hero-bar">' +
      '<div class="course-quick-facts">' +
      quickFacts.map(function (f) { return '<span class="exam-fact-chip' + (f.isVenue ? " exam-venue-chip" : "") + '">' + R.escapeHtml(f.text) + "</span>"; }).join("") +
      (extLinks.length ? '<span class="course-ext-inline">' + extLinks.map(function (lk) {
        return '<a class="ref-link" href="' + R.escapeAttr(R.safeHref(lk.url || lk.path)) + '" target="_blank" rel="noopener noreferrer">' + R.escapeHtml(lk.label) + " " + R.icon("external", "ui-icon-sm") + "</a>";
      }).join("") + "</span>" : "") +
      "</div>" +
      '<button class="btn btn-sm course-rules-toggle no-print" type="button" id="toggle-course-rules" aria-expanded="false">考试规则与复习策略 ' + R.icon("chevron", "ui-icon-sm") + "</button>" +
      "</div>" +
      '<div class="course-rules-drawer" id="course-rules-drawer">' +
      '<div class="course-hero-meta">' +
      '<div class="course-meta-item"><span class="course-meta-label">Weight</span>' + R.escapeHtml(meta.weightNote || exam.weight || "") + "</div>" +
      '<div class="course-meta-item"><span class="course-meta-label">Format</span>' + R.escapeHtml(meta.formatNote || exam.format || "") + "</div>" +
      '<div class="course-meta-item"><span class="course-meta-label">Scope</span>' + R.escapeHtml(meta.scopeNote || exam.scopeSummary || "") + "</div>" +
      "</div>" +
      strategyHtml +
      "</div>" +
      "</section>" +
      '<nav class="course-tabs" aria-label="课程视图切换">' + tabsHtml + "</nav>" +
      '<div id="course-tab-panel"></div>';

    root.innerHTML = heroHtml;
    var rulesBtn = root.querySelector("#toggle-course-rules");
    var rulesDrawer = root.querySelector("#course-rules-drawer");
    if (rulesBtn && rulesDrawer) {
      rulesBtn.addEventListener("click", function () {
        var open = rulesDrawer.classList.toggle("open");
        rulesBtn.classList.toggle("active", open);
        rulesBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var panel = root.querySelector("#course-tab-panel");

    if (tab === "resources") {
      renderCourseResourcesTab(panel, code);
    } else if (!mod) {
      panel.innerHTML =
        '<div class="empty-state">' +
        "<h3>" + R.escapeHtml(code) + " 考纲精讲模块尚未载入</h3>" +
        "<p>未检测到 <code>data/course_" + R.escapeHtml(code.replace(/^CSC/i, "")) + ".js</code>。可先查阅本课程公告与本地资料。</p>" +
        '<div style="margin-top:14px;"><a class="btn btn-primary" href="#course/' + R.escapeAttr(code) + '/resources">查看课程公告与资料 ' + R.icon("external", "ui-icon-sm") + "</a></div>" +
        "</div>";
    } else if (tab === "guide") {
      renderCourseGuideTab(panel, code, mod, options);
    } else if (tab === "quiz") {
      renderCourseQuizTab(panel, code, mod, options);
    } else if (tab === "cheatsheet") {
      renderCourseCheatSheetTab(panel, code, mod);
    } else if (tab === "checklist") {
      renderCourseChecklistTab(panel, code, mod);
    }

    if (tab !== "guide" && global.FRApp && global.FRApp.setActiveToc) {
      global.FRApp.setActiveToc(null);
    }

    R.renderMath(root);
    bindCodeCopyButtons(root);

    if (options.focusId) {
      setTimeout(function () {
        var target = document.getElementById(options.focusId);
        if (target) {
          if (target.classList.contains("concept-card") && !target.classList.contains("open")) {
            target.classList.add("open");
            var tBtn = target.querySelector(".concept-toggle");
            if (tBtn) tBtn.setAttribute("aria-expanded", "true");
            var cid = target.getAttribute("data-concept-id");
            if (cid) S.setConceptExpanded(cid, true);
          }
          if (options.focusId.indexOf("concept-") === 0) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
          target.classList.add("highlight-pulse");
          setTimeout(function () { target.classList.remove("highlight-pulse"); }, 1800);
        }
      }, 40);
    }
  }

  /* ---- Tab 1: Study Guide (考纲精讲 — Focus-First Chapter Workspace) ---- */
  function renderConceptCard(c, defaultOpen, cIdx) {
    var open = S.isConceptExpanded(c.id, defaultOpen);
    var isCore = c.importance === "core";
    var impBadge = c.importance === "optional"
      ? '<span class="badge badge-optional">选学</span>'
      : (isCore ? '<span class="badge badge-accent">核心</span>' : "");

    var formulas = Array.isArray(c.formulas) ? c.formulas : [];
    var codes = [];
    if (c.code) codes.push(c.code);
    if (Array.isArray(c.codes)) codes = codes.concat(c.codes);
    var examples = [];
    if (c.workedExample) examples.push(c.workedExample);
    if (Array.isArray(c.workedExamples)) examples = examples.concat(c.workedExamples);
    var pitfalls = Array.isArray(c.pitfalls) ? c.pitfalls : [];

    var examplesHtml = examples.map(function (ex) {
      if (!ex) return "";
      var steps = Array.isArray(ex.steps)
        ? '<ol class="worked-steps">' + ex.steps.map(function (st) { return "<li>" + R.renderInline(st) + "</li>"; }).join("") + "</ol>"
        : "";
      return (
        '<details class="worked-example">' +
        "<summary><span>例题：" + R.escapeHtml(ex.title || "推导与解析") + '</span><span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-muted);">展开步骤</span></summary>' +
        '<div class="worked-example-body">' +
        (ex.problem ? '<div style="margin-bottom:8px;"><strong>题目：</strong>' + R.renderRichText(ex.problem) + "</div>" : "") +
        steps +
        (ex.code ? R.renderCodeBlock(ex.code) : "") +
        (ex.answer ? '<div class="worked-answer"><strong>结论：</strong> ' + R.renderInline(ex.answer) + "</div>" : "") +
        "</div>" +
        "</details>"
      );
    }).join("");

    return (
      '<article class="concept-card' + (open ? " open" : "") + (isCore ? " is-core" : "") + '" id="concept-' + R.escapeAttr(c.id) + '" data-concept-id="' + R.escapeAttr(c.id) + '">' +
      '<button class="concept-toggle" type="button" aria-expanded="' + (open ? "true" : "false") + '">' +
      '<div class="concept-title-group">' +
      (typeof cIdx === "number" ? '<span class="concept-idx">' + pad2(cIdx + 1) + "</span>" : "") +
      '<span class="concept-title">' + R.escapeHtml(c.title || "") + "</span>" +
      (c.enTerm ? '<span class="en-term">' + R.escapeHtml(c.enTerm) + "</span>" : "") +
      impBadge +
      "</div>" +
      '<span class="chevron">' + R.icon("chevron") + "</span>" +
      "</button>" +
      '<div class="concept-body">' +
      R.renderRichText(c.explanation || "") +
      (formulas.length ? '<div class="formula-list">' + formulas.map(R.renderFormulaBox).join("") + "</div>" : "") +
      codes.map(R.renderCodeBlock).join("") +
      (c.table ? R.renderTable(c.table) : "") +
      (pitfalls.length
        ? '<div class="pitfall-box"><div class="pitfall-title">易错点与反例</div><ul>' +
          pitfalls.map(function (p) { return "<li>" + R.renderInline(p) + "</li>"; }).join("") +
          "</ul></div>"
        : "") +
      examplesHtml +
      R.renderRefLinks(c.refs) +
      "</div>" +
      "</article>"
    );
  }

  function renderSpecialPanel(sp, code) {
    var levelCls = sp.alertLevel === "urgent" ? " level-urgent" : (sp.alertLevel === "warn" ? " level-warn" : "");
    var highlights = Array.isArray(sp.highlights) && sp.highlights.length
      ? '<details class="special-highlights-toggle">' +
        "<summary><span>核心约束与复习提示（" + sp.highlights.length + ' 条）</span><span class="special-hl-hint">展开</span></summary>' +
        '<ul class="strategy-list">' + sp.highlights.map(function (h) { return "<li>" + R.renderInline(h) + "</li>"; }).join("") + "</ul>" +
        "</details>"
      : "";
    var items = Array.isArray(sp.items) && sp.items.length
      ? '<div class="special-items-wrap">' +
        '<div class="special-items-bar">' +
        '<span class="special-items-count">专题条目 · ' + String(sp.items.length).padStart(2, "0") + " 项</span>" +
        '<div class="special-items-actions no-print">' +
        '<button class="btn btn-sm" type="button" data-special-expand>展开全部</button>' +
        '<button class="btn btn-sm" type="button" data-special-collapse>收起全部</button>' +
        "</div>" +
        "</div>" +
        '<div class="special-items-list">' +
        sp.items.map(function (it, idx) {
          var isOpen = idx === 0;
          var idxLabel = String(idx + 1).padStart(2, "0");
          var cleanTitle = String(it.title || "").replace(/^\s*\d{1,2}\.\s+/, "");
          return (
            '<article class="special-item-row' + (isOpen ? " open" : "") + '">' +
            '<button class="special-item-toggle" type="button" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
            '<span class="special-item-idx">' + idxLabel + "</span>" +
            '<span class="special-item-heading">' + R.escapeHtml(cleanTitle) + "</span>" +
            '<span class="special-item-meta">' +
            (it.tag ? '<span class="badge badge-accent">' + R.escapeHtml(it.tag) + "</span>" : "") +
            '<span class="chevron">' + R.icon("chevron") + "</span>" +
            "</span>" +
            "</button>" +
            '<div class="special-item-body">' +
            R.renderRichText(it.detail || "") +
            (it.formula ? R.renderFormulaBox({ latex: it.formula }) : "") +
            (it.code ? R.renderCodeBlock(it.code) : "") +
            R.renderRefLinks(it.refs) +
            "</div>" +
            "</article>"
          );
        }).join("") +
        "</div>" +
        "</div>"
      : "";

    var ctaBtn = sp.ctaQuizTag
      ? '<a class="btn btn-primary btn-sm" href="#course/' + R.escapeAttr(code) + "/quiz?tag=" + encodeURIComponent(sp.ctaQuizTag) + '">' + R.escapeHtml(sp.ctaQuizTag) + " 专题自测 " + R.icon("external", "ui-icon-sm") + "</a>"
      : "";

    return (
      '<section class="special-panel' + levelCls + '" id="special-' + R.escapeAttr(sp.id || "focus") + '">' +
      '<div class="special-header">' +
      "<div>" +
      (sp.badge ? '<span class="badge ' + (sp.alertLevel === "urgent" ? "badge-urgent" : "badge-accent") + '">' + R.escapeHtml(sp.badge) + "</span>" : "") +
      '<h2 class="special-title">' + R.escapeHtml(sp.title || "") + "</h2>" +
      (sp.subtitle ? '<div class="special-subtitle">' + R.escapeHtml(sp.subtitle) + "</div>" : "") +
      "</div>" +
      ctaBtn +
      "</div>" +
      (sp.summary ? '<div class="special-summary">' + R.renderRichText(sp.summary) + "</div>" : "") +
      highlights +
      items +
      "</section>"
    );
  }

  function renderCourseGuideTab(panel, code, mod, options) {
    var topics = Array.isArray(mod.topics) ? mod.topics : [];
    var specials = getSpecialSections(mod);

    // Build unified ordered section list: specials first, then chapters
    var sections = [];
    specials.forEach(function (sp) {
      sections.push({
        kind: "special",
        sectionId: "special-" + (sp.id || "focus"),
        hash: "#course/" + code + "/" + (sp.id || "focus"),
        shortLabel: "专题",
        title: sp.title || "专题复习",
        data: sp
      });
    });
    topics.forEach(function (tp, idx) {
      sections.push({
        kind: "topic",
        sectionId: "topic-" + tp.id,
        hash: "#course/" + code + "/topic/" + tp.id,
        shortLabel: pad2(idx + 1),
        chapterNum: idx + 1,
        title: tp.title || tp.id,
        data: tp
      });
    });

    if (!uiFilters.guide[code]) {
      uiFilters.guide[code] = {
        mode: "focus",
        filter: "ALL",
        activeSection: topics.length ? ("topic-" + topics[0].id) : (sections.length ? sections[0].sectionId : null)
      };
    }
    var gState = uiFilters.guide[code];

    // Resolve deep-link focusId into active section
    if (options && options.focusId) {
      var fid = options.focusId;
      if (fid.indexOf("special-") === 0 || fid.indexOf("topic-") === 0) {
        if (sections.some(function (s) { return s.sectionId === fid; })) {
          gState.activeSection = fid;
          gState.mode = "focus";
        }
      } else if (fid.indexOf("concept-") === 0) {
        var cidTarget = fid.slice("concept-".length);
        for (var ti = 0; ti < topics.length; ti++) {
          var cs = topics[ti].concepts || [];
          if (cs.some(function (c) { return c.id === cidTarget; })) {
            gState.activeSection = "topic-" + topics[ti].id;
            gState.mode = "focus";
            break;
          }
        }
      }
    }

    if (!gState.activeSection && sections.length) {
      gState.activeSection = topics.length ? ("topic-" + topics[0].id) : sections[0].sectionId;
    }

    function bindSpecialEvents(scopeEl) {
      scopeEl.querySelectorAll(".special-item-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var row = btn.closest(".special-item-row");
          if (!row) return;
          var nowOpen = row.classList.toggle("open");
          btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
        });
      });

      scopeEl.querySelectorAll(".special-panel").forEach(function (spEl) {
        var expBtn = spEl.querySelector("[data-special-expand]");
        var colBtn = spEl.querySelector("[data-special-collapse]");
        if (expBtn) {
          expBtn.addEventListener("click", function () {
            spEl.querySelectorAll(".special-item-row").forEach(function (r) {
              r.classList.add("open");
              var t = r.querySelector(".special-item-toggle");
              if (t) t.setAttribute("aria-expanded", "true");
            });
          });
        }
        if (colBtn) {
          colBtn.addEventListener("click", function () {
            spEl.querySelectorAll(".special-item-row").forEach(function (r) {
              r.classList.remove("open");
              var t = r.querySelector(".special-item-toggle");
              if (t) t.setAttribute("aria-expanded", "false");
            });
          });
        }
      });
    }

    function paintGuide() {
      var curIdx = -1;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].sectionId === gState.activeSection) {
          curIdx = i;
          break;
        }
      }
      if (curIdx < 0 && sections.length) {
        curIdx = 0;
        gState.activeSection = sections[0].sectionId;
      }

      if (global.FRApp && global.FRApp.setActiveToc) {
        global.FRApp.setActiveToc(gState.mode === "focus" ? gState.activeSection : null);
      }

      var curSec = sections[curIdx] || null;
      var prevSec = curIdx > 0 ? sections[curIdx - 1] : null;
      var nextSec = curIdx >= 0 && curIdx < sections.length - 1 ? sections[curIdx + 1] : null;

      // Special quick-jump chips in focus bar
      var specialChips = specials.map(function (sp) {
        var sid = "special-" + (sp.id || "focus");
        var isActive = gState.mode === "focus" && gState.activeSection === sid;
        var shortTitle = String(sp.title || "专题").split(/[（(：:]/)[0].trim();
        if (shortTitle.length > 16) shortTitle = shortTitle.slice(0, 16) + "…";
        return (
          '<button class="guide-special-chip' + (isActive ? " active" : "") + '" type="button" data-jump-section="' + R.escapeAttr(sid) + '">' +
          '<span class="chip-kicker">专题</span>' + R.escapeHtml(shortTitle) +
          "</button>"
        );
      }).join("");

      var focusBarHtml =
        '<div class="guide-focus-bar no-print">' +
        '<div class="guide-focus-left">' +
        '<div class="mode-switch">' +
        '<button class="mode-switch-btn' + (gState.mode === "focus" ? " active" : "") + '" type="button" data-guide-mode="focus">专注精读</button>' +
        '<button class="mode-switch-btn' + (gState.mode === "index" ? " active" : "") + '" type="button" data-guide-mode="index">全章目录 (' + topics.length + ")</button>" +
        "</div>" +
        (specialChips ? '<div class="guide-special-chips">' + specialChips + "</div>" : "") +
        "</div>" +
        (gState.mode === "focus" && curSec
          ? '<div class="guide-focus-nav">' +
            '<span class="guide-sec-counter">' + (curSec.kind === "topic" ? "第 " + pad2(curSec.chapterNum) + " / " + pad2(topics.length) + " 章" : "专题模块") + "</span>" +
            '<button class="btn btn-sm" type="button" data-step-sec="prev"' + (prevSec ? "" : " disabled") + ">← 上一节</button>" +
            '<button class="btn btn-sm" type="button" data-step-sec="next"' + (nextSec ? "" : " disabled") + ">下一节 →</button>" +
            "</div>"
          : "") +
        "</div>";

      var bodyHtml = "";

      if (gState.mode === "index") {
        // Clean 4-option priority filter (no 16-tag clutter)
        var prioFilters = [
          { id: "ALL", label: "全部章节" },
          { id: "must", label: "必考" },
          { id: "high", label: "高频" },
          { id: "review", label: "回顾" },
          { id: "optional", label: "选学" }
        ].filter(function (pf) {
          return pf.id === "ALL" || topics.some(function (tp) { return tp.priority === pf.id; });
        });

        var matchedTopics = topics.filter(function (tp) {
          return gState.filter === "ALL" || tp.priority === gState.filter;
        });

        var specialRowsHtml = specials.length
          ? '<div class="dir-section-label">专题模块</div>' +
            '<div class="dir-special-list">' +
            specials.map(function (sp) {
              var sid = "special-" + (sp.id || "focus");
              return (
                '<button class="dir-special-row" type="button" data-jump-section="' + R.escapeAttr(sid) + '">' +
                '<span class="badge ' + (sp.alertLevel === "urgent" ? "badge-urgent" : "badge-accent") + '">专题</span>' +
                '<span class="dir-special-main">' +
                '<span class="dir-special-title">' + R.escapeHtml(sp.title || "") + "</span>" +
                (sp.subtitle ? '<span class="dir-special-sub">' + R.escapeHtml(sp.subtitle) + "</span>" : "") +
                "</span>" +
                '<span class="dir-arrow">进入 →</span>' +
                "</button>"
              );
            }).join("") +
            "</div>"
          : "";

        var topicDirHtml = matchedTopics.map(function (tp) {
          var tIndex = topics.indexOf(tp);
          var concepts = Array.isArray(tp.concepts) ? tp.concepts : [];
          return (
            '<article class="dir-topic-card">' +
            '<div class="dir-topic-head">' +
            '<div class="dir-topic-title-wrap">' +
            '<span class="dir-topic-num">' + pad2(tIndex + 1) + "</span>" +
            "<div>" +
            '<button class="dir-topic-link" type="button" data-jump-section="topic-' + R.escapeAttr(tp.id) + '">' + R.escapeHtml(tp.title || "") + "</button>" +
            (tp.subtitle ? '<div class="dir-topic-sub">' + R.escapeHtml(tp.subtitle) + "</div>" : "") +
            "</div>" +
            "</div>" +
            '<div class="dir-topic-meta">' +
            R.priorityBadge(tp.priority) +
            '<span class="badge">' + concepts.length + " 考点</span>" +
            '<button class="btn btn-sm" type="button" data-jump-section="topic-' + R.escapeAttr(tp.id) + '">精读 →</button>' +
            "</div>" +
            "</div>" +
            (concepts.length
              ? '<div class="dir-concept-chips">' +
                concepts.map(function (c, cIdx) {
                  return (
                    '<button class="dir-concept-chip' + (c.importance === "core" ? " is-core" : "") + '" type="button" data-jump-topic="topic-' + R.escapeAttr(tp.id) + '" data-jump-concept="concept-' + R.escapeAttr(c.id) + '">' +
                    '<span class="chip-num">' + pad2(cIdx + 1) + "</span>" +
                    "<span>" + R.escapeHtml(c.title || "") + "</span>" +
                    "</button>"
                  );
                }).join("") +
                "</div>"
              : "") +
            "</article>"
          );
        }).join("");

        bodyHtml =
          specialRowsHtml +
          '<div class="dir-toolbar">' +
          '<div class="dir-section-label" style="margin:0;">考纲章节 · ' + matchedTopics.length + " 章</div>" +
          '<div class="dir-filter-pills">' +
          prioFilters.map(function (pf) {
            return '<button class="pill' + (gState.filter === pf.id ? " active" : "") + '" type="button" data-dir-filter="' + R.escapeAttr(pf.id) + '">' + pf.label + "</button>";
          }).join("") +
          "</div>" +
          "</div>" +
          '<div class="dir-topic-list">' + (topicDirHtml || '<div class="empty-state"><h3>当前筛选下暂无章节</h3></div>') + "</div>";
      } else if (curSec && curSec.kind === "special") {
        bodyHtml = renderSpecialPanel(curSec.data, code);
      } else if (curSec && curSec.kind === "topic") {
        var tp = curSec.data;
        var concepts = Array.isArray(tp.concepts) ? tp.concepts : [];
        var relatedQuizCount = (mod.quizBank || []).filter(function (q) { return q.topicId === tp.id; }).length;

        var conceptMapHtml = concepts.length
          ? '<div class="concept-jump-bar">' +
            '<div class="concept-jump-head">' +
            '<span class="concept-jump-label">本章考点索引 · ' + concepts.length + " 项</span>" +
            '<div class="concept-jump-actions no-print">' +
            '<button class="btn btn-sm" type="button" id="expand-all-concepts">全部展开</button>' +
            '<button class="btn btn-sm" type="button" id="collapse-all-concepts">全部收起</button>' +
            "</div>" +
            "</div>" +
            '<div class="concept-jump-strip">' +
            concepts.map(function (c, cIdx) {
              return (
                '<button class="concept-jump-pill' + (c.importance === "core" ? " is-core" : "") + '" type="button" data-scroll-concept="concept-' + R.escapeAttr(c.id) + '">' +
                '<span class="chip-num">' + pad2(cIdx + 1) + "</span>" +
                "<span>" + R.escapeHtml(c.title || "") + "</span>" +
                "</button>"
              );
            }).join("") +
            "</div>" +
            "</div>"
          : "";

        bodyHtml =
          '<section class="topic-block focused-topic" id="topic-' + R.escapeAttr(tp.id) + '">' +
          '<div class="topic-header">' +
          '<div class="topic-header-top">' +
          "<div>" +
          '<div class="topic-kicker">CHAPTER ' + pad2(curSec.chapterNum) + (tp.weightHint ? " · " + R.escapeHtml(tp.weightHint) : "") + "</div>" +
          '<h2 class="topic-title">' + R.escapeHtml(tp.title || "") + "</h2>" +
          (tp.subtitle ? '<div class="topic-subtitle">' + R.escapeHtml(tp.subtitle) + "</div>" : "") +
          "</div>" +
          '<div class="topic-badges">' +
          R.priorityBadge(tp.priority) +
          (relatedQuizCount ? '<a class="btn btn-sm" href="#course/' + R.escapeAttr(code) + '/quiz">相关自测 (' + relatedQuizCount + ")</a>" : "") +
          "</div>" +
          "</div>" +
          (tp.summary ? '<div class="topic-summary">' + R.renderRichText(tp.summary) + "</div>" : "") +
          R.renderRefLinks(tp.refs) +
          "</div>" +
          conceptMapHtml +
          '<div class="topic-concepts">' +
          concepts.map(function (c, cIdx) { return renderConceptCard(c, cIdx < 3, cIdx); }).join("") +
          "</div>" +
          "</section>";
      }

      var pagerHtml = gState.mode === "focus" && curSec
        ? '<nav class="chapter-pager no-print" aria-label="章节切换">' +
          (prevSec
            ? '<button class="pager-btn pager-prev" type="button" data-step-sec="prev"><span class="pager-dir">← 上一节</span><span class="pager-title">' + R.escapeHtml(prevSec.title) + "</span></button>"
            : "<div></div>") +
          (nextSec
            ? '<button class="pager-btn pager-next" type="button" data-step-sec="next"><span class="pager-dir">下一节 →</span><span class="pager-title">' + R.escapeHtml(nextSec.title) + "</span></button>"
            : "<div></div>") +
          "</nav>"
        : "";

      panel.innerHTML = focusBarHtml + '<div id="guide-workspace">' + bodyHtml + "</div>" + pagerHtml;

      // Bind mode switch
      panel.querySelectorAll("[data-guide-mode]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          gState.mode = btn.getAttribute("data-guide-mode");
          paintGuide();
        });
      });

      // Bind section jumps (special chips, directory items)
      panel.querySelectorAll("[data-jump-section]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          gState.activeSection = btn.getAttribute("data-jump-section");
          gState.mode = "focus";
          paintGuide();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      // Bind directory direct concept jump
      panel.querySelectorAll("[data-jump-concept]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var tSec = btn.getAttribute("data-jump-topic");
          var cDomId = btn.getAttribute("data-jump-concept");
          gState.activeSection = tSec;
          gState.mode = "focus";
          paintGuide();
          setTimeout(function () {
            var el = document.getElementById(cDomId);
            if (el) {
              if (!el.classList.contains("open")) {
                el.classList.add("open");
                var tBtn = el.querySelector(".concept-toggle");
                if (tBtn) tBtn.setAttribute("aria-expanded", "true");
                var cid = el.getAttribute("data-concept-id");
                if (cid) S.setConceptExpanded(cid, true);
              }
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              el.classList.add("highlight-pulse");
              setTimeout(function () { el.classList.remove("highlight-pulse"); }, 1600);
            }
          }, 30);
        });
      });

      // Bind prev/next stepper
      panel.querySelectorAll("[data-step-sec]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var dir = btn.getAttribute("data-step-sec");
          var target = dir === "prev" ? prevSec : nextSec;
          if (!target) return;
          gState.activeSection = target.sectionId;
          gState.mode = "focus";
          paintGuide();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      // Bind directory priority filter
      panel.querySelectorAll("[data-dir-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          gState.filter = btn.getAttribute("data-dir-filter");
          paintGuide();
        });
      });

      // Bind in-chapter concept quick jump pills
      panel.querySelectorAll("[data-scroll-concept]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var el = document.getElementById(btn.getAttribute("data-scroll-concept"));
          if (!el) return;
          if (!el.classList.contains("open")) {
            el.classList.add("open");
            var tBtn = el.querySelector(".concept-toggle");
            if (tBtn) tBtn.setAttribute("aria-expanded", "true");
            var cid = el.getAttribute("data-concept-id");
            if (cid) S.setConceptExpanded(cid, true);
          }
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.classList.add("highlight-pulse");
          setTimeout(function () { el.classList.remove("highlight-pulse"); }, 1400);
        });
      });

      // Bind concept accordions
      panel.querySelectorAll(".concept-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var card = btn.closest(".concept-card");
          if (!card) return;
          var nowOpen = card.classList.toggle("open");
          btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
          var cid = card.getAttribute("data-concept-id");
          if (cid) S.setConceptExpanded(cid, nowOpen);
        });
      });

      var expandBtn = panel.querySelector("#expand-all-concepts");
      var collapseBtn = panel.querySelector("#collapse-all-concepts");
      if (expandBtn) {
        expandBtn.addEventListener("click", function () {
          panel.querySelectorAll(".concept-card").forEach(function (c) {
            c.classList.add("open");
            var tBtn = c.querySelector(".concept-toggle");
            if (tBtn) tBtn.setAttribute("aria-expanded", "true");
            var cid = c.getAttribute("data-concept-id");
            if (cid) S.setConceptExpanded(cid, true);
          });
        });
      }
      if (collapseBtn) {
        collapseBtn.addEventListener("click", function () {
          panel.querySelectorAll(".concept-card").forEach(function (c) {
            c.classList.remove("open");
            var tBtn = c.querySelector(".concept-toggle");
            if (tBtn) tBtn.setAttribute("aria-expanded", "false");
            var cid = c.getAttribute("data-concept-id");
            if (cid) S.setConceptExpanded(cid, false);
          });
        });
      }

      bindSpecialEvents(panel);
      R.renderMath(panel);
      bindCodeCopyButtons(panel);
    }

    paintGuide();
  }

  /* ---- Tab 2: Flattened Quiz Ledger & 3D Flashcards ---- */
  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function renderCourseQuizTab(panel, code, mod, options) {
    var qs = getCourseQuizState(code);
    if (options && options.quizTag) {
      qs.mode = "quiz";
      qs.tag = options.quizTag;
      qs.onlyMistakes = false;
    } else if (options && options.quizMode === "flashcards") {
      qs.mode = "flashcards";
    } else if (options && options.focusId && options.focusId.indexOf("quiz-") === 0) {
      qs.mode = "quiz";
      qs.tag = "ALL";
      qs.type = "ALL";
      qs.onlyMistakes = false;
    }

    var quizBank = Array.isArray(mod.quizBank) ? mod.quizBank : [];
    var flashcards = Array.isArray(mod.flashcards) ? mod.flashcards : [];

    function paintSubMode() {
      panel.innerHTML =
        '<div class="mode-switch">' +
        '<button class="mode-switch-btn' + (qs.mode === "quiz" ? " active" : "") + '" type="button" data-qmode="quiz">自测练习 (' + quizBank.length + ")</button>" +
        '<button class="mode-switch-btn' + (qs.mode === "flashcards" ? " active" : "") + '" type="button" data-qmode="flashcards">记忆闪卡 (' + flashcards.length + ")</button>" +
        "</div>" +
        '<div id="quiz-sub-body"></div>';

      panel.querySelectorAll("[data-qmode]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          qs.mode = btn.getAttribute("data-qmode");
          paintSubMode();
        });
      });

      var body = panel.querySelector("#quiz-sub-body");
      if (qs.mode === "quiz") {
        paintQuizRunner(body, code, quizBank, qs);
      } else {
        paintFlashcards(body, code, flashcards, qs);
      }
      R.renderMath(panel);
      bindCodeCopyButtons(panel);
    }

    paintSubMode();
  }

  function paintQuizRunner(container, code, quizBank, qs) {
    if (!quizBank.length) {
      container.innerHTML = '<div class="empty-state"><h3>本课程暂未录入自测题目</h3></div>';
      return;
    }

    var tags = ["ALL"];
    quizBank.forEach(function (q) {
      (q.tags || []).forEach(function (t) {
        if (tags.indexOf(t) < 0) tags.push(t);
      });
    });

    var types = [
      { id: "ALL", label: "全部题型" },
      { id: "tf", label: "判断 (T/F)" },
      { id: "mcq", label: "单选" },
      { id: "short", label: "简答" },
      { id: "proof", label: "证明与推导" }
    ].filter(function (tp) {
      return tp.id === "ALL" || quizBank.some(function (q) { return q.type === tp.id; });
    });

    var ordered = qs.order
      ? qs.order.map(function (id) { return quizBank.find(function (q) { return q.id === id; }); }).filter(Boolean)
      : quizBank.slice();

    var filtered = ordered.filter(function (q) {
      if (qs.tag !== "ALL" && (!Array.isArray(q.tags) || q.tags.indexOf(qs.tag) < 0)) return false;
      if (qs.type !== "ALL" && q.type !== qs.type) return false;
      if (qs.onlyMistakes && !S.isMistake(q.id)) return false;
      return true;
    });

    var prog = S.getCourseProgress(code);
    var accPct = prog.quizAnswered ? Math.round((prog.quizCorrect / prog.quizAnswered) * 100) : 0;

    var cardsHtml = filtered.length ? '<div class="quiz-ledger-list">' + filtered.map(function (q, idx) {
      var rec = S.getQuizRecord(q.id);
      var flagged = S.isMistake(q.id);
      var typeLabels = { tf: "判断", mcq: "单选", short: "简答", proof: "证明与推导" };
      var diffLabels = { basic: "基础", medium: "中等", hard: "进阶" };
      var interactionHtml = "";

      if (q.type === "tf") {
        var tCls = rec ? (q.answer === true ? " correct" : (rec.userChoice === true ? " wrong" : "")) : "";
        var fCls = rec ? (q.answer === false ? " correct" : (rec.userChoice === false ? " wrong" : "")) : "";
        interactionHtml =
          '<div class="quiz-tf-row">' +
          '<button class="quiz-option-btn' + tCls + '" type="button" data-tf-id="' + R.escapeAttr(q.id) + '" data-tf-val="true"><span class="quiz-option-key">T</span><span>True（正确）</span></button>' +
          '<button class="quiz-option-btn' + fCls + '" type="button" data-tf-id="' + R.escapeAttr(q.id) + '" data-tf-val="false"><span class="quiz-option-key">F</span><span>False（错误）</span></button>' +
          "</div>";
      } else if (q.type === "mcq") {
        var opts = Array.isArray(q.options) ? q.options : [];
        interactionHtml = '<div class="quiz-options">' + opts.map(function (opt, oIdx) {
          var cls = "";
          if (rec) {
            if (oIdx === q.answer) cls = " correct";
            else if (rec.userChoice === oIdx) cls = " wrong";
          }
          var letter = String.fromCharCode(65 + oIdx);
          return (
            '<button class="quiz-option-btn' + cls + '" type="button" data-mcq-id="' + R.escapeAttr(q.id) + '" data-mcq-idx="' + oIdx + '">' +
            '<span class="quiz-option-key">' + letter + "</span>" +
            "<span>" + R.renderInline(opt) + "</span>" +
            "</button>"
          );
        }).join("") + "</div>";
      } else {
        var revealed = !!(qs.revealed[q.id] || rec);
        interactionHtml =
          '<textarea class="quiz-self-input" placeholder="可先在此记录解题思路、核心不变量或证明骨架，随后展开参考解答进行核对"></textarea>' +
          (!revealed
            ? '<button class="btn btn-primary btn-sm" type="button" data-reveal-id="' + R.escapeAttr(q.id) + '">展开参考解答与评分要点</button>'
            : "");
      }

      var showFeedback = !!rec || !!qs.revealed[q.id];
      var feedbackHtml = "";
      if (showFeedback) {
        var statusCls = rec ? (rec.status === "correct" ? " is-correct" : " is-wrong") : "";
        var verdict = "";
        if (q.type === "tf") {
          verdict = rec && rec.status === "correct"
            ? '<strong style="color:var(--success);">回答正确</strong> — 答案：<strong>' + (q.answer ? "True" : "False") + "</strong>"
            : '<strong style="color:var(--danger);">回答有误</strong> — 正确答案：<strong>' + (q.answer ? "True" : "False") + "</strong>";
        } else if (q.type === "mcq") {
          var corrLetter = String.fromCharCode(65 + Number(q.answer || 0));
          verdict = rec && rec.status === "correct"
            ? '<strong style="color:var(--success);">回答正确</strong>（选项 ' + corrLetter + "）"
            : '<strong style="color:var(--danger);">回答有误</strong> — 正确答案：<strong>选项 ' + corrLetter + "</strong>";
        } else {
          verdict = "<strong>参考解答与证明要点</strong>" + R.renderRichText(q.answer || "");
          if (Array.isArray(q.rubric) && q.rubric.length) {
            verdict += '<div style="margin-top:8px;"><strong>核对要点：</strong><ul style="margin:4px 0 0;padding-left:18px;">' +
              q.rubric.map(function (rb) { return "<li>" + R.renderInline(rb) + "</li>"; }).join("") +
              "</ul></div>";
          }
        }

        var selfGradeHtml = (q.type === "short" || q.type === "proof")
          ? '<div class="self-grade-row">' +
            '<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);">自我评估：</span>' +
            '<button class="btn btn-sm' + (rec && rec.status === "correct" ? " btn-primary" : "") + '" type="button" data-selfgrade-id="' + R.escapeAttr(q.id) + '" data-selfgrade="correct">' + R.icon("check", "ui-icon-sm") + " 已掌握</button>" +
            '<button class="btn btn-sm' + (rec && rec.status === "wrong" ? " btn-primary" : "") + '" type="button" data-selfgrade-id="' + R.escapeAttr(q.id) + '" data-selfgrade="wrong">' + R.icon("close", "ui-icon-sm") + " 待重做（加入错题）</button>" +
            "</div>"
          : "";

        feedbackHtml =
          '<div class="quiz-feedback' + statusCls + '">' +
          "<div>" + verdict + "</div>" +
          (q.explanation ? '<div style="margin-top:8px;"><strong>解析：</strong>' + R.renderRichText(q.explanation) + "</div>" : "") +
          (q.trap ? '<div class="quiz-trap"><strong>常见误区与反例：</strong> ' + R.renderInline(q.trap) + "</div>" : "") +
          selfGradeHtml +
          "</div>";
      }

      return (
        '<article class="quiz-card' + (flagged ? " flagged" : "") + '" id="quiz-' + R.escapeAttr(q.id) + '">' +
        '<div class="quiz-index">' + pad2(idx + 1) + "</div>" +
        '<div class="quiz-main">' +
        '<div class="quiz-card-meta">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
        '<span class="badge badge-accent">' + (typeLabels[q.type] || q.type) + "</span>" +
        (q.difficulty ? '<span class="badge">' + (diffLabels[q.difficulty] || q.difficulty) + "</span>" : "") +
        (q.tags || []).map(function (t) { return '<span class="badge">' + R.escapeHtml(t) + "</span>"; }).join("") +
        "</div>" +
        '<div style="display:flex;align-items:center;gap:6px;">' +
        (q.topicId ? '<a class="btn btn-ghost btn-sm" href="#course/' + R.escapeAttr(code) + "/topic/" + R.escapeAttr(q.topicId) + '">查看对应章节 ' + R.icon("external", "ui-icon-sm") + "</a>" : "") +
        '<button class="btn btn-sm' + (flagged ? " btn-soft" : "") + '" type="button" data-mistake-id="' + R.escapeAttr(q.id) + '">' +
        R.icon(flagged ? "bookmarkFilled" : "bookmark", "ui-icon-sm") + (flagged ? " 已标记错题" : " 标记错题") +
        "</button>" +
        "</div>" +
        "</div>" +
        '<div class="quiz-question">' + R.renderRichText(q.question || "") + "</div>" +
        (q.code ? R.renderCodeBlock(q.code) : "") +
        interactionHtml +
        feedbackHtml +
        "</div>" +
        "</article>"
      );
    }).join("") + "</div>" : '<div class="empty-state"><h3>当前筛选下暂无题目</h3><p>可切换专题标签或关闭「仅看错题」。</p></div>';

    container.innerHTML =
      '<div class="quiz-ledger-bar">' +
      '<div class="quiz-stats-numbers">' +
      "<span>已答 " + prog.quizAnswered + "/" + prog.quizTotal + "</span>" +
      "<span>正确 " + prog.quizCorrect + " (" + accPct + "%)</span>" +
      "<span>错题标记 " + prog.mistakesCount + "</span>" +
      "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
      '<button class="btn btn-sm' + (qs.onlyMistakes ? " btn-primary" : "") + '" type="button" id="toggle-mistakes-btn">' + R.icon("bookmark", "ui-icon-sm") + " 仅看错题 (" + prog.mistakesCount + ")</button>" +
      '<button class="btn btn-sm" type="button" id="shuffle-quiz-btn">' + R.icon("shuffle", "ui-icon-sm") + " 乱序</button>" +
      '<button class="btn btn-sm" type="button" id="reset-quiz-btn">' + R.icon("reset", "ui-icon-sm") + " 重置答题</button>" +
      "</div>" +
      "</div>" +
      '<div class="filter-bar">' +
      tags.map(function (t) {
        return '<button class="pill' + (qs.tag === t ? " active" : "") + '" type="button" data-qtag="' + R.escapeAttr(t) + '">' + (t === "ALL" ? "全部专题" : R.escapeHtml(t)) + "</button>";
      }).join("") +
      "</div>" +
      (types.length > 2
        ? '<div class="filter-bar">' + types.map(function (tp) {
            return '<button class="pill' + (qs.type === tp.id ? " active" : "") + '" type="button" data-qtype="' + tp.id + '">' + tp.label + "</button>";
          }).join("") + "</div>"
        : "") +
      cardsHtml;

    function rerender() {
      paintQuizRunner(container, code, quizBank, qs);
      R.renderMath(container);
      bindCodeCopyButtons(container);
      if (global.FRApp && global.FRApp.refreshSidebar) global.FRApp.refreshSidebar();
    }

    container.querySelectorAll("[data-qtag]").forEach(function (btn) {
      btn.addEventListener("click", function () { qs.tag = btn.getAttribute("data-qtag"); rerender(); });
    });
    container.querySelectorAll("[data-qtype]").forEach(function (btn) {
      btn.addEventListener("click", function () { qs.type = btn.getAttribute("data-qtype"); rerender(); });
    });
    var mBtn = container.querySelector("#toggle-mistakes-btn");
    if (mBtn) mBtn.addEventListener("click", function () { qs.onlyMistakes = !qs.onlyMistakes; rerender(); });

    var shufBtn = container.querySelector("#shuffle-quiz-btn");
    if (shufBtn) {
      shufBtn.addEventListener("click", function () {
        qs.order = shuffleArray(quizBank.map(function (q) { return q.id; }));
        rerender();
      });
    }

    var resetBtn = container.querySelector("#reset-quiz-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (confirm("确认清空 " + code + " 的自测答题记录？（错题标记将保留）")) {
          S.resetCourseQuiz(code);
          qs.revealed = {};
          rerender();
        }
      });
    }

    container.querySelectorAll("[data-tf-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-tf-id");
        var val = btn.getAttribute("data-tf-val") === "true";
        var q = quizBank.find(function (x) { return x.id === id; });
        if (!q) return;
        S.recordQuizAnswer(id, val === q.answer ? "correct" : "wrong", val);
        rerender();
      });
    });

    container.querySelectorAll("[data-mcq-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-mcq-id");
        var idx = parseInt(btn.getAttribute("data-mcq-idx"), 10);
        var q = quizBank.find(function (x) { return x.id === id; });
        if (!q) return;
        S.recordQuizAnswer(id, idx === q.answer ? "correct" : "wrong", idx);
        rerender();
      });
    });

    container.querySelectorAll("[data-reveal-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        qs.revealed[btn.getAttribute("data-reveal-id")] = true;
        rerender();
      });
    });

    container.querySelectorAll("[data-selfgrade-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-selfgrade-id");
        var st = btn.getAttribute("data-selfgrade");
        S.recordQuizAnswer(id, st, st);
        rerender();
      });
    });

    container.querySelectorAll("[data-mistake-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        S.toggleMistake(btn.getAttribute("data-mistake-id"));
        rerender();
      });
    });
  }

  function paintFlashcards(container, code, flashcards, qs) {
    if (!flashcards.length) {
      container.innerHTML = '<div class="empty-state"><h3>本课程暂未录入记忆闪卡</h3></div>';
      return;
    }

    var tags = ["ALL"];
    flashcards.forEach(function (fc) {
      (fc.tags || []).forEach(function (t) {
        if (tags.indexOf(t) < 0) tags.push(t);
      });
    });

    var ordered = qs.fcOrder
      ? qs.fcOrder.map(function (id) { return flashcards.find(function (c) { return c.id === id; }); }).filter(Boolean)
      : flashcards.slice();

    var deck = ordered.filter(function (fc) {
      if (qs.fcTag !== "ALL" && (!Array.isArray(fc.tags) || fc.tags.indexOf(qs.fcTag) < 0)) return false;
      if (qs.fcOnlyUnmastered && S.getFlashcardStatus(fc.id) === "mastered") return false;
      return true;
    });

    if (qs.fcIdx >= deck.length) qs.fcIdx = 0;
    var masteredTotal = flashcards.filter(function (c) { return S.getFlashcardStatus(c.id) === "mastered"; }).length;
    var card = deck[qs.fcIdx] || null;
    var status = card ? S.getFlashcardStatus(card.id) : null;

    var stageHtml = card
      ? '<div class="flashcard-stage">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);">' +
        "<span>Card " + pad2(qs.fcIdx + 1) + " / " + pad2(deck.length) + "</span>" +
        '<span>点击卡片或按 <kbd class="kbd-hint">Space</kbd> 翻面 · <kbd class="kbd-hint">←</kbd> <kbd class="kbd-hint">→</kbd> 切换</span>' +
        "</div>" +
        '<div class="flashcard-scene' + (qs.fcFlipped ? " flipped" : "") + '" id="fc-scene" tabindex="0">' +
        '<div class="flashcard-inner">' +
        '<div class="flashcard-face flashcard-face-front">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
        '<span class="badge badge-accent">正面 · 题目与定义</span>' +
        '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
        (card.tags || []).map(function (t) { return '<span class="badge">' + R.escapeHtml(t) + "</span>"; }).join("") +
        (status === "mastered" ? '<span class="badge badge-success">已掌握</span>' : (status === "review" ? '<span class="badge badge-urgent">待重温</span>' : "")) +
        "</div></div>" +
        '<div class="flashcard-content">' + R.renderRichText(card.front || "") + "</div>" +
        '<div class="flashcard-hint">' + (card.hint ? "提示：" + R.renderInline(card.hint) : "点击卡片查看背面结论") + "</div>" +
        "</div>" +
        '<div class="flashcard-face flashcard-face-back">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
        '<span class="badge badge-success">背面 · 核心结论</span>' +
        '<span class="badge">再次点击翻回正面</span>' +
        "</div>" +
        '<div class="flashcard-content">' + R.renderRichText(card.back || "") + "</div>" +
        '<div class="flashcard-hint">请在下方标记当前掌握状态</div>' +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="flashcard-controls">' +
        '<div style="display:flex;gap:8px;">' +
        '<button class="btn btn-sm" type="button" id="fc-prev">上一张</button>' +
        '<button class="btn btn-sm" type="button" id="fc-flip">' + R.icon("flip", "ui-icon-sm") + " 翻面</button>" +
        '<button class="btn btn-sm" type="button" id="fc-next">下一张</button>' +
        "</div>" +
        '<div style="display:flex;gap:8px;">' +
        '<button class="btn btn-sm' + (status === "review" ? " btn-soft" : "") + '" type="button" id="fc-mark-review">' + R.icon("reset", "ui-icon-sm") + " 待重温</button>" +
        '<button class="btn btn-primary btn-sm" type="button" id="fc-mark-mastered">' + R.icon("check", "ui-icon-sm") + " 已掌握</button>" +
        "</div>" +
        "</div>" +
        "</div>"
      : '<div class="empty-state"><h3>当前筛选条件下的闪卡均已标记为掌握</h3><p>可取消「仅看未掌握」以重新浏览全部卡片。</p></div>';

    container.innerHTML =
      '<div class="quiz-ledger-bar">' +
      '<div class="quiz-stats-numbers"><span>已掌握 ' + masteredTotal + " / " + flashcards.length + " (" + Math.round((masteredTotal / flashcards.length) * 100) + "%)</span></div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<button class="btn btn-sm' + (qs.fcOnlyUnmastered ? " btn-primary" : "") + '" type="button" id="fc-only-unmastered">仅看未掌握</button>' +
      '<button class="btn btn-sm" type="button" id="fc-shuffle">' + R.icon("shuffle", "ui-icon-sm") + " 乱序</button>" +
      "</div>" +
      "</div>" +
      '<div class="filter-bar">' +
      tags.map(function (t) {
        return '<button class="pill' + (qs.fcTag === t ? " active" : "") + '" type="button" data-fctag="' + R.escapeAttr(t) + '">' + (t === "ALL" ? "全部闪卡" : R.escapeHtml(t)) + "</button>";
      }).join("") +
      "</div>" +
      stageHtml;

    function rerender() {
      paintFlashcards(container, code, flashcards, qs);
      R.renderMath(container);
      if (global.FRApp && global.FRApp.refreshSidebar) global.FRApp.refreshSidebar();
    }

    container.querySelectorAll("[data-fctag]").forEach(function (btn) {
      btn.addEventListener("click", function () { qs.fcTag = btn.getAttribute("data-fctag"); qs.fcIdx = 0; qs.fcFlipped = false; rerender(); });
    });

    var onlyBtn = container.querySelector("#fc-only-unmastered");
    if (onlyBtn) onlyBtn.addEventListener("click", function () { qs.fcOnlyUnmastered = !qs.fcOnlyUnmastered; qs.fcIdx = 0; qs.fcFlipped = false; rerender(); });

    var shufBtn = container.querySelector("#fc-shuffle");
    if (shufBtn) shufBtn.addEventListener("click", function () { qs.fcOrder = shuffleArray(flashcards.map(function (c) { return c.id; })); qs.fcIdx = 0; qs.fcFlipped = false; rerender(); });

    if (card) {
      var scene = container.querySelector("#fc-scene");
      var flipFn = function () {
        qs.fcFlipped = !qs.fcFlipped;
        if (scene) scene.classList.toggle("flipped", qs.fcFlipped);
      };
      if (scene) scene.addEventListener("click", flipFn);
      var flipBtn = container.querySelector("#fc-flip");
      if (flipBtn) flipBtn.addEventListener("click", flipFn);

      var prevBtn = container.querySelector("#fc-prev");
      if (prevBtn) prevBtn.addEventListener("click", function () { qs.fcIdx = (qs.fcIdx - 1 + deck.length) % deck.length; qs.fcFlipped = false; rerender(); });

      var nextBtn = container.querySelector("#fc-next");
      if (nextBtn) nextBtn.addEventListener("click", function () { qs.fcIdx = (qs.fcIdx + 1) % deck.length; qs.fcFlipped = false; rerender(); });

      var mBtn = container.querySelector("#fc-mark-mastered");
      if (mBtn) {
        mBtn.addEventListener("click", function () {
          S.setFlashcardStatus(card.id, "mastered");
          qs.fcIdx = (qs.fcIdx + 1) % Math.max(1, deck.length);
          qs.fcFlipped = false;
          rerender();
        });
      }
      var rBtn = container.querySelector("#fc-mark-review");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          S.setFlashcardStatus(card.id, "review");
          qs.fcIdx = (qs.fcIdx + 1) % Math.max(1, deck.length);
          qs.fcFlipped = false;
          rerender();
        });
      }
    }
  }

  /* ---- Tab 3: Cheat Sheet (速查表 & A4 Print) ---- */
  function renderCourseCheatSheetTab(panel, code, mod) {
    var cs = mod.cheatSheet;
    if (!cs || !Array.isArray(cs.sections) || !cs.sections.length) {
      panel.innerHTML = '<div class="empty-state"><h3>本课程暂未配置速查表</h3></div>';
      return;
    }

    var a4Preview = S.getA4Preview();
    var sectionsHtml = cs.sections.map(function (sec) {
      var kvHtml = Array.isArray(sec.items) && sec.items.length
        ? '<div class="cs-kv-list">' + sec.items.map(function (it) {
            return (
              '<div class="cs-kv-row">' +
              '<span class="cs-kv-label">' + R.renderInline(it.label || "") + "</span>" +
              "<span>" + R.renderInline(it.value || "") + "</span>" +
              (it.note ? '<span class="cs-kv-note">' + R.renderInline(it.note) + "</span>" : "") +
              "</div>"
            );
          }).join("") + "</div>"
        : "";

      var bulletsHtml = Array.isArray(sec.bullets) && sec.bullets.length
        ? '<ul style="margin:6px 0 0;padding-left:16px;font-size:0.83rem;">' +
          sec.bullets.map(function (b) { return '<li style="margin:3px 0;">' + R.renderInline(b) + "</li>"; }).join("") +
          "</ul>"
        : "";

      return (
        '<article class="cs-card">' +
        '<div class="cs-card-header">' +
        '<h3 class="cs-card-title">' + R.escapeHtml(sec.title || "") + "</h3>" +
        (sec.badge ? '<span class="badge badge-accent">' + R.escapeHtml(sec.badge) + "</span>" : "") +
        "</div>" +
        kvHtml +
        (sec.table ? R.renderTable(sec.table) : "") +
        (sec.code ? R.renderCodeBlock(sec.code) : "") +
        bulletsHtml +
        "</article>"
      );
    }).join("");

    panel.innerHTML =
      '<div class="' + (a4Preview ? "a4-preview-mode" : "") + '" id="cheatsheet-wrapper">' +
      '<div class="cheatsheet-toolbar no-print">' +
      "<div>" +
      '<strong style="font-family:var(--font-serif);font-size:1.05rem;">' + R.escapeHtml(cs.title || code + " 速查表") + "</strong>" +
      (cs.subtitle ? '<div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:2px;">' + R.escapeHtml(cs.subtitle) + "</div>" : "") +
      (cs.printTip ? '<div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);margin-top:2px;">' + R.escapeHtml(cs.printTip) + "</div>" : "") +
      "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
      '<button class="btn btn-sm' + (a4Preview ? " btn-soft" : "") + '" type="button" id="toggle-a4-preview-btn">' + R.icon("layout", "ui-icon-sm") + (a4Preview ? " 退出 A4 预览" : " A4 双栏预览") + "</button>" +
      '<button class="btn btn-sm" type="button" id="print-normal-btn">' + R.icon("print", "ui-icon-sm") + " 打印速查表</button>" +
      '<button class="btn btn-primary btn-sm" type="button" id="print-a4-btn">' + R.icon("print", "ui-icon-sm") + " A4 紧凑双栏打印</button>" +
      "</div>" +
      "</div>" +
      '<div class="cheatsheet-print-root">' +
      '<div class="cheatsheet-print-header" style="display:none;">' +
      "<h2>" + R.escapeHtml(cs.title || code + " Reference Sheet") + "</h2>" +
      (cs.subtitle ? "<p>" + R.escapeHtml(cs.subtitle) + "</p>" : "") +
      "</div>" +
      '<div class="cheatsheet-grid">' + sectionsHtml + "</div>" +
      "</div>" +
      "</div>";

    var previewBtn = panel.querySelector("#toggle-a4-preview-btn");
    if (previewBtn) {
      previewBtn.addEventListener("click", function () {
        var next = !S.getA4Preview();
        S.setA4Preview(next);
        renderCourseCheatSheetTab(panel, code, mod);
        R.renderMath(panel);
        bindCodeCopyButtons(panel);
      });
    }

    var printNorm = panel.querySelector("#print-normal-btn");
    if (printNorm) {
      printNorm.addEventListener("click", function () {
        if (global.FRApp) global.FRApp.printCheatSheet(false);
      });
    }

    var printA4 = panel.querySelector("#print-a4-btn");
    if (printA4) {
      printA4.addEventListener("click", function () {
        if (global.FRApp) global.FRApp.printCheatSheet(true);
      });
    }
  }

  /* ---- Tab 4: Checklist (复习清单) ---- */
  function renderCourseChecklistTab(panel, code, mod) {
    if (!uiFilters.checklist[code]) uiFilters.checklist[code] = { onlyUnchecked: false };
    var groups = Array.isArray(mod.checklist) ? mod.checklist : [];
    if (!groups.length) {
      panel.innerHTML = '<div class="empty-state"><h3>本课程暂未配置复习清单</h3></div>';
      return;
    }

    function paintChecklist() {
      var onlyUnchecked = uiFilters.checklist[code].onlyUnchecked;
      var prog = S.getCourseProgress(code);

      var groupsHtml = groups.map(function (grp) {
        var allItems = grp.items || [];
        var doneCount = allItems.filter(function (it) { return S.isChecked(it.id); }).length;
        var visible = onlyUnchecked
          ? allItems.filter(function (it) { return !S.isChecked(it.id); })
          : allItems;

        var rows = visible.length ? visible.map(function (it) {
          var checked = S.isChecked(it.id);
          return (
            '<label class="check-row' + (checked ? " checked" : "") + '">' +
            '<input type="checkbox" data-chk-id="' + R.escapeAttr(it.id) + '"' + (checked ? " checked" : "") + " />" +
            '<span class="check-text">' +
            R.renderInline(it.text || "") +
            (it.hint ? '<span class="check-hint">' + R.escapeHtml(it.hint) + "</span>" : "") +
            "</span>" +
            (it.topicId ? '<a class="btn btn-ghost btn-sm" href="#course/' + R.escapeAttr(code) + "/topic/" + R.escapeAttr(it.topicId) + '" onclick="event.stopPropagation()">章节 ' + R.icon("external", "ui-icon-sm") + "</a>" : "") +
            "</label>"
          );
        }).join("") : '<div style="font-size:0.84rem;color:var(--success);padding:8px 6px;">本组条目均已完成。</div>';

        return (
          '<section class="checklist-group">' +
          '<div class="checklist-group-header">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<strong style="font-family:var(--font-serif);font-size:1.02rem;">' + R.escapeHtml(grp.group || "清单分组") + "</strong>" +
          R.priorityBadge(grp.priority) +
          "</div>" +
          '<span class="badge">' + doneCount + " / " + allItems.length + "</span>" +
          "</div>" +
          '<div class="checklist-items">' + rows + "</div>" +
          "</section>"
        );
      }).join("");

      panel.innerHTML =
        '<div class="quiz-ledger-bar">' +
        '<div style="flex:1;min-width:220px;">' +
        '<div class="progress-labels"><span>' + R.escapeHtml(code) + " 复习清单完成度</span><span>" + prog.checklistDone + " / " + prog.checklistTotal + " (" + prog.checklistPct + "%)</span></div>" +
        '<div class="progress-track" style="margin-top:6px;"><div class="progress-fill" style="width:' + prog.checklistPct + '%"></div></div>' +
        "</div>" +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<button class="btn btn-sm' + (onlyUnchecked ? " btn-primary" : "") + '" type="button" id="chk-only-unchecked">仅看未完成</button>' +
        '<button class="btn btn-sm" type="button" id="chk-reset-btn">' + R.icon("reset", "ui-icon-sm") + " 重置清单</button>" +
        "</div>" +
        "</div>" +
        groupsHtml;

      panel.querySelectorAll("[data-chk-id]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          S.toggleChecklist(inp.getAttribute("data-chk-id"));
          paintChecklist();
          R.renderMath(panel);
          if (global.FRApp && global.FRApp.refreshSidebar) global.FRApp.refreshSidebar();
        });
      });

      var onlyBtn = panel.querySelector("#chk-only-unchecked");
      if (onlyBtn) {
        onlyBtn.addEventListener("click", function () {
          uiFilters.checklist[code].onlyUnchecked = !uiFilters.checklist[code].onlyUnchecked;
          paintChecklist();
          R.renderMath(panel);
        });
      }

      var resetBtn = panel.querySelector("#chk-reset-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (confirm("确认清空 " + code + " 的复习清单勾选记录？")) {
            S.resetCourseChecklist(code);
            paintChecklist();
            R.renderMath(panel);
            if (global.FRApp && global.FRApp.refreshSidebar) global.FRApp.refreshSidebar();
          }
        });
      }
    }

    paintChecklist();
  }

  /* ---- Tab 5: Course Announcements & Materials ---- */
  function renderCourseResourcesTab(panel, code) {
    var anns = S.getAnnouncements(code);
    var matGroups = S.getMaterialsByCourse(code);
    var entries = matGroups.map(function (g) {
      return { code: code, group: g, items: g.items || [] };
    }).filter(function (e) { return e.items.length > 0; });

    panel.innerHTML =
      '<div class="section-heading" style="margin-top:0;"><h2>' + R.escapeHtml(code) + ' 课程资料</h2><a class="btn btn-sm" href="#materials?course=' + R.escapeAttr(code) + '">在资料索引中筛选 ' + R.icon("external", "ui-icon-sm") + "</a></div>" +
      (entries.length ? renderMaterialGroupsHtml(entries) : '<div class="empty-state"><h3>暂无课程资料</h3><p>同步 <code>live_data.js</code> 后将自动显示本地讲义与链接。</p></div>') +
      '<div class="section-heading"><h2>' + R.escapeHtml(code) + " 课程公告 (" + anns.length + ')</h2><a class="btn btn-sm" href="#announcements?course=' + R.escapeAttr(code) + '">在公告中心查看 ' + R.icon("external", "ui-icon-sm") + "</a></div>" +
      (anns.length ? anns.map(function (a, i) { return renderAnnouncementCard(a, i === 0); }).join("") : '<div class="empty-state"><h3>暂无课程公告</h3></div>');
  }

  function bindCodeCopyButtons(root) {
    root.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      if (btn.dataset.boundCopy) return;
      btn.dataset.boundCopy = "1";
      btn.addEventListener("click", function () {
        var pre = document.getElementById(btn.getAttribute("data-copy-code"));
        if (!pre) return;
        var text = pre.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.textContent = "已复制";
            setTimeout(function () { btn.textContent = "复制"; }, 1400);
          }).catch(function () {});
        }
      });
    });
  }

  // Keyboard shortcuts for flashcards when visible
  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    var scene = document.getElementById("fc-scene");
    if (!scene) return;
    if (e.code === "Space") {
      e.preventDefault();
      var flipBtn = document.getElementById("fc-flip");
      if (flipBtn) flipBtn.click();
    } else if (e.code === "ArrowRight") {
      var nextBtn = document.getElementById("fc-next");
      if (nextBtn) nextBtn.click();
    } else if (e.code === "ArrowLeft") {
      var prevBtn = document.getElementById("fc-prev");
      if (prevBtn) prevBtn.click();
    }
  });

  global.FRViews = {
    renderOverview: renderOverview,
    renderAnnouncements: renderAnnouncements,
    renderMaterials: renderMaterials,
    renderCourse: renderCourse,
    setQuizTagPreset: setQuizTagPreset,
    getSpecialSections: getSpecialSections
  };
})(window);
