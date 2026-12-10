/**
 * app.js — Hash router, left editorial rail + numbered Course TOC,
 * dynamic breadcrumb header, countdown ticker, theme toggle, print manager,
 * and JSON progress export/import modal.
 */
(function (global) {
  "use strict";

  var S = global.FRState;
  var R = global.FRRender;
  var V = global.FRViews;

  var currentRoute = { view: "overview", course: null, tab: null };

  var TAB_LABELS = {
    guide: "考纲精讲",
    quiz: "自测与闪卡",
    cheatsheet: "速查表",
    checklist: "复习清单",
    resources: "课程公告与资料"
  };

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function parseHash() {
    var raw = (window.location.hash || "#overview").replace(/^#/, "");
    var qIdx = raw.indexOf("?");
    var pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    var queryPart = qIdx >= 0 ? raw.slice(qIdx + 1) : "";
    var params = {};
    if (queryPart) {
      queryPart.split("&").forEach(function (pair) {
        var eq = pair.indexOf("=");
        if (eq >= 0) {
          params[decodeURIComponent(pair.slice(0, eq))] = decodeURIComponent(pair.slice(eq + 1));
        }
      });
    }
    var segs = pathPart.split("/").filter(Boolean);
    return { segs: segs, params: params };
  }

  function updateBreadcrumb(view, course, tab) {
    var el = document.getElementById("topbar-breadcrumb");
    if (!el) return;
    var sep = '<span class="breadcrumb-sep">/</span>';
    if (view === "announcements") {
      el.innerHTML = '<a href="#overview">Final Review</a>' + sep + '<span class="breadcrumb-current">公告中心</span>';
    } else if (view === "materials") {
      el.innerHTML = '<a href="#overview">Final Review</a>' + sep + '<span class="breadcrumb-current">资料索引</span>';
    } else if (view === "course" && course) {
      var tabTitle = TAB_LABELS[tab] || "考纲精讲";
      el.innerHTML =
        '<a href="#overview">Final Review</a>' + sep +
        '<a href="#course/' + R.escapeAttr(course) + '/guide">' + R.escapeHtml(course) + "</a>" + sep +
        '<span class="breadcrumb-current">' + R.escapeHtml(tabTitle) + "</span>";
    } else {
      el.innerHTML = '<span class="breadcrumb-current">CUHK-SZ Final Review</span>' + sep + "<span>考试总览</span>";
    }
  }

  function renderSidebar(activeView, activeCourse) {
    var listEl = document.getElementById("sidebar-course-list");
    if (listEl) {
      var exams = S.getAllExams();
      listEl.innerHTML = exams.map(function (ex, idx) {
        var prog = S.getCourseProgress(ex.code);
        var isActive = activeView === "course" && activeCourse === ex.code;
        var num = String(idx + 1).padStart(2, "0");
        return (
          '<a class="sidebar-course-item' + (isActive ? " active" : "") + '" href="#course/' + R.escapeAttr(ex.code) + '/guide" data-course-accent="' + R.escapeAttr(ex.code) + '">' +
          '<div class="sidebar-course-head">' +
          '<span class="sidebar-course-code"><span class="course-index-num">' + num + "</span>" + R.escapeHtml(ex.code) + "</span>" +
          '<span class="sidebar-course-date">' + R.escapeHtml(R.formatShortDate(ex.isoStart || ex.date)) + " · " + prog.overallPct + "%</span>" +
          "</div>" +
          '<div class="sidebar-course-name">' + R.escapeHtml(ex.zhTitle || ex.title) + "</div>" +
          '<div class="mini-progress"><div class="mini-progress-fill" style="width:' + prog.overallPct + '%"></div></div>' +
          "</a>"
        );
      }).join("");
    }

    document.querySelectorAll("[data-side-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-side-nav") === activeView);
    });

    var tocEl = document.getElementById("sidebar-toc");
    if (!tocEl) return;
    if (activeView !== "course" || !activeCourse) {
      tocEl.style.display = "none";
      tocEl.innerHTML = "";
      return;
    }

    var mod = S.getCourseModule(activeCourse);
    if (!mod || !Array.isArray(mod.topics) || !mod.topics.length) {
      tocEl.style.display = "none";
      tocEl.innerHTML = "";
      return;
    }

    tocEl.style.display = "flex";
    tocEl.setAttribute("data-course-accent", activeCourse);
    var specials = V.getSpecialSections(mod);
    var links = [];
    links.push('<div class="sidebar-section-title" style="margin-bottom:4px;">' + R.escapeHtml(activeCourse) + " 章节导航</div>");
    specials.forEach(function (sp) {
      var sid = "special-" + (sp.id || "focus");
      links.push(
        '<a class="toc-link special" data-toc-id="' + R.escapeAttr(sid) + '" href="#course/' + R.escapeAttr(activeCourse) + "/" + R.escapeAttr(sp.id || "focus") + '">' +
        '<span class="toc-tag">专题</span><span class="toc-label">' + R.escapeHtml(sp.title || "专题复习") + "</span></a>"
      );
    });
    mod.topics.forEach(function (tp, idx) {
      var tid = "topic-" + tp.id;
      var isMust = tp.priority === "must";
      links.push(
        '<a class="toc-link' + (isMust ? " is-must" : "") + '" data-toc-id="' + R.escapeAttr(tid) + '" href="#course/' + R.escapeAttr(activeCourse) + "/topic/" + R.escapeAttr(tp.id) + '">' +
        '<span class="toc-num">' + String(idx + 1).padStart(2, "0") + '</span><span class="toc-label">' + R.escapeHtml(tp.title || tp.id) + "</span>" +
        (isMust ? '<span class="toc-dot" title="必考"></span>' : "") +
        "</a>"
      );
    });
    tocEl.innerHTML = links.join("");
  }

  function setActiveToc(sectionId) {
    var tocEl = document.getElementById("sidebar-toc");
    if (!tocEl) return;
    tocEl.querySelectorAll(".toc-link").forEach(function (a) {
      a.classList.toggle("active", Boolean(sectionId) && a.getAttribute("data-toc-id") === sectionId);
    });
  }

  function handleRoute() {
    var root = document.getElementById("app-root");
    if (!root) return;

    document.body.classList.remove("sidebar-open");

    var parsed = parseHash();
    var segs = parsed.segs;
    var params = parsed.params;
    var primary = (segs[0] || "overview").toLowerCase();

    if (primary === "announcements") {
      currentRoute = { view: "announcements", course: null, tab: null };
      renderSidebar("announcements", null);
      updateBreadcrumb("announcements", null, null);
      V.renderAnnouncements(root, params);
      window.scrollTo({ top: 0 });
      return;
    }

    if (primary === "materials") {
      currentRoute = { view: "materials", course: null, tab: null };
      renderSidebar("materials", null);
      updateBreadcrumb("materials", null, null);
      V.renderMaterials(root, params);
      window.scrollTo({ top: 0 });
      return;
    }

    if (primary === "course" && segs[1]) {
      var code = segs[1].toUpperCase();
      if (S.COURSE_ORDER.indexOf(code) < 0) code = S.COURSE_ORDER[0];
      var sub = (segs[2] || "guide").toLowerCase();
      var validTabs = ["guide", "quiz", "cheatsheet", "checklist", "resources"];
      var tab = "guide";
      var options = {
        quizTag: params.tag || null,
        quizMode: params.mode || null,
        focusId: params.focus || null
      };

      if (validTabs.indexOf(sub) >= 0) {
        tab = sub;
      } else if (sub === "topic" && segs[3]) {
        tab = "guide";
        options.focusId = "topic-" + segs[3];
      } else if (sub === "concept" && segs[3]) {
        tab = "guide";
        options.focusId = "concept-" + segs[3];
      } else {
        tab = "guide";
        options.focusId = "special-" + segs[2];
      }

      currentRoute = { view: "course", course: code, tab: tab };
      renderSidebar("course", code);
      updateBreadcrumb("course", code, tab);
      V.renderCourse(root, code, tab, options);
      if (!options.focusId) window.scrollTo({ top: 0 });
      return;
    }

    currentRoute = { view: "overview", course: null, tab: null };
    renderSidebar("overview", null);
    updateBreadcrumb("overview", null, null);
    V.renderOverview(root);
    window.scrollTo({ top: 0 });
  }

  function tickCountdowns() {
    document.querySelectorAll("[data-countdown-iso]").forEach(function (el) {
      var iso = el.getAttribute("data-countdown-iso");
      var dur = parseFloat(el.getAttribute("data-countdown-dur") || "2");
      var cd = R.formatCountdown(iso, dur);
      el.textContent = cd.label;
    });
  }

  function printCheatSheet(compactA4) {
    document.body.classList.add("print-cheatsheet");
    if (compactA4) document.body.classList.add("print-a4-compact");
    else document.body.classList.remove("print-a4-compact");

    var cleanup = function () {
      document.body.classList.remove("print-cheatsheet");
      document.body.classList.remove("print-a4-compact");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    setTimeout(function () {
      window.print();
      setTimeout(cleanup, 1500);
    }, 60);
  }

  function openBackupModal() {
    var modal = document.getElementById("backup-modal");
    var body = document.getElementById("backup-modal-body");
    if (!modal || !body) return;

    var jsonStr = S.exportJson();
    body.innerHTML =
      '<p style="margin-top:0;font-size:0.86rem;color:var(--ink-secondary);">所有复习清单勾选、自测记录、错题标记及闪卡状态均保存于本机浏览器的 <code>localStorage</code>。可导出为 JSON 文件进行备份或迁移。</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">' +
      '<button class="btn btn-primary btn-sm" type="button" id="backup-download-btn">' + R.icon("download", "ui-icon-sm") + " 导出 JSON 文件</button>" +
      '<button class="btn btn-sm" type="button" id="backup-copy-btn">' + R.icon("copy", "ui-icon-sm") + " 复制 JSON</button>" +
      '<label class="btn btn-sm" style="cursor:pointer;">' + R.icon("upload", "ui-icon-sm") + ' 从文件导入<input type="file" id="backup-file-input" accept=".json,application/json" style="display:none;" /></label>' +
      "</div>" +
      '<label style="display:block;font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);margin-bottom:6px;">进度 JSON（可粘贴后点击「导入文本框数据」）</label>' +
      '<textarea id="backup-textarea" class="quiz-self-input" style="min-height:170px;font-family:var(--font-mono);font-size:0.78rem;">' + R.escapeHtml(jsonStr) + "</textarea>" +
      '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:10px;">' +
      '<button class="btn btn-soft btn-sm" type="button" id="backup-import-text-btn">' + R.icon("check", "ui-icon-sm") + " 导入文本框数据</button>" +
      '<button class="btn btn-sm" type="button" id="backup-clear-btn" style="color:var(--danger);border-color:var(--danger-border);">' + R.icon("trash", "ui-icon-sm") + " 清空全部进度</button>" +
      "</div>";

    modal.classList.add("open");

    body.querySelector("#backup-download-btn").addEventListener("click", function () {
      var blob = new Blob([S.exportJson()], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "cuhksz-final-review-progress-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast("已导出进度 JSON 文件");
    });

    body.querySelector("#backup-copy-btn").addEventListener("click", function () {
      var txt = S.exportJson();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast("已复制到剪贴板"); });
      }
    });

    body.querySelector("#backup-file-input").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          S.importJson(String(reader.result || ""));
          modal.classList.remove("open");
          handleRoute();
          showToast("已从文件恢复学习进度");
        } catch (err) {
          alert("导入失败：" + err.message);
        }
      };
      reader.readAsText(file);
    });

    body.querySelector("#backup-import-text-btn").addEventListener("click", function () {
      var ta = body.querySelector("#backup-textarea");
      try {
        S.importJson(ta.value);
        modal.classList.remove("open");
        handleRoute();
        showToast("已导入学习进度");
      } catch (err) {
        alert("JSON 解析失败：" + err.message);
      }
    });

    body.querySelector("#backup-clear-btn").addEventListener("click", function () {
      if (confirm("确认清空全部四门课程的清单、答题与闪卡记录？此操作不可撤销。")) {
        S.clearAllProgress();
        modal.classList.remove("open");
        handleRoute();
        showToast("已清空全部本机进度");
      }
    });
  }

  function updateThemeButton() {
    var lbl = document.getElementById("theme-toggle-label");
    if (!lbl) return;
    lbl.textContent = S.getTheme() === "dark" ? "浅色" : "深色";
  }

  function updateSidebarFooter() {
    var el = document.getElementById("sidebar-footer");
    if (!el) return;
    var loadedCourses = S.COURSE_ORDER.filter(function (c) { return !!S.getCourseModule(c); }).length;
    var live = S.getLiveData();
    var syncLine = live && live.generatedAt
      ? "Sync " + live.generatedAt.replace("T", " ").slice(0, 16)
      : "Offline skeleton";
    el.innerHTML =
      "<div>Modules " + loadedCourses + " / 4</div>" +
      "<div>" + R.escapeHtml(syncLine) + "</div>";
  }

  function init() {
    updateThemeButton();
    var themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        S.toggleTheme();
        updateThemeButton();
      });
    }

    var menuBtn = document.getElementById("mobile-menu-btn");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        document.body.classList.toggle("sidebar-open");
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        document.body.classList.remove("sidebar-open");
      });
    }

    var backupBtn = document.getElementById("open-backup-btn");
    var closeBackup = document.getElementById("close-backup-btn");
    var backupModal = document.getElementById("backup-modal");
    if (backupBtn) backupBtn.addEventListener("click", openBackupModal);
    if (closeBackup) closeBackup.addEventListener("click", function () { backupModal.classList.remove("open"); });
    if (backupModal) {
      backupModal.addEventListener("click", function (e) {
        if (e.target === backupModal) backupModal.classList.remove("open");
      });
    }

    if (global.FRSearch) global.FRSearch.init();

    updateSidebarFooter();
    window.addEventListener("hashchange", handleRoute);
    handleRoute();

    setInterval(tickCountdowns, 30000);
  }

  global.FRApp = {
    handleRoute: handleRoute,
    refreshSidebar: function () { renderSidebar(currentRoute.view, currentRoute.course); },
    setActiveToc: setActiveToc,
    printCheatSheet: printCheatSheet,
    showToast: showToast
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
