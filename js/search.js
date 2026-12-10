/**
 * search.js — Instant Global Search Modal (Cmd/Ctrl+K)
 * Indexes all 4 courses (concepts, theorems, formulas, worked examples, quizzes,
 * flashcards, reference sheets), announcements, and course materials.
 */
(function (global) {
  "use strict";

  var S = global.FRState;
  var R = global.FRRender;

  var index = [];
  var indexed = false;
  var activeScope = "ALL";
  var selectedIdx = 0;
  var lastResults = [];

  function flattenText(parts) {
    return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  }

  function buildIndex() {
    index = [];
    S.COURSE_ORDER.forEach(function (code) {
      var mod = S.getCourseModule(code);
      if (!mod) return;

      var specials = global.FRViews ? global.FRViews.getSpecialSections(mod) : [];
      specials.forEach(function (sp) {
        var text = flattenText([
          sp.title, sp.subtitle, sp.badge, sp.summary,
          (sp.highlights || []).join(" "),
          (sp.items || []).map(function (it) { return flattenText([it.title, it.tag, it.detail, it.formula]); }).join(" ")
        ]);
        index.push({
          scope: "concept",
          kindLabel: "专题",
          course: code,
          title: sp.title || (code + " 专题复习"),
          text: text,
          hash: "#course/" + code + "/" + (sp.id || "focus")
        });
      });

      (mod.topics || []).forEach(function (tp) {
        index.push({
          scope: "concept",
          kindLabel: "章节",
          course: code,
          title: tp.title || "",
          text: flattenText([tp.title, tp.subtitle, tp.summary, (tp.tags || []).join(" ")]),
          hash: "#course/" + code + "/topic/" + tp.id
        });

        (tp.concepts || []).forEach(function (c) {
          var formulasText = (c.formulas || []).map(function (f) { return flattenText([f.label, f.latex, f.note]); }).join(" ");
          var exList = [];
          if (c.workedExample) exList.push(c.workedExample);
          if (Array.isArray(c.workedExamples)) exList = exList.concat(c.workedExamples);
          var exText = exList.map(function (ex) {
            return flattenText([ex.title, ex.problem, (ex.steps || []).join(" "), ex.answer]);
          }).join(" ");
          var codeText = (c.code ? c.code.content : "") + " " +
            (c.codes || []).map(function (cd) { return cd.content || ""; }).join(" ");

          index.push({
            scope: "concept",
            kindLabel: "知识点",
            course: code,
            title: c.title + (c.enTerm ? " · " + c.enTerm : ""),
            text: flattenText([tp.title, c.title, c.enTerm, c.explanation, formulasText, (c.pitfalls || []).join(" "), exText, codeText]),
            hash: "#course/" + code + "/concept/" + c.id
          });
        });
      });

      (mod.quizBank || []).forEach(function (q, i) {
        index.push({
          scope: "quiz",
          kindLabel: "自测题",
          course: code,
          title: String(i + 1).padStart(2, "0") + " · " + String(q.question || "").slice(0, 72),
          text: flattenText([q.question, q.explanation, q.trap, (q.tags || []).join(" "), typeof q.answer === "string" ? q.answer : ""]),
          hash: "#course/" + code + "/quiz?focus=quiz-" + encodeURIComponent(q.id)
        });
      });

      (mod.flashcards || []).forEach(function (fc) {
        index.push({
          scope: "quiz",
          kindLabel: "闪卡",
          course: code,
          title: String(fc.front || "").slice(0, 72),
          text: flattenText([fc.front, fc.back, fc.hint, (fc.tags || []).join(" ")]),
          hash: "#course/" + code + "/quiz?mode=flashcards"
        });
      });

      if (mod.cheatSheet && Array.isArray(mod.cheatSheet.sections)) {
        mod.cheatSheet.sections.forEach(function (sec) {
          var itemsText = (sec.items || []).map(function (it) { return flattenText([it.label, it.value, it.note]); }).join(" ");
          var tblText = sec.table ? flattenText([sec.table.headers.join(" "), (sec.table.rows || []).map(function (r) { return r.join(" "); }).join(" ")]) : "";
          index.push({
            scope: "cheatsheet",
            kindLabel: "速查表",
            course: code,
            title: sec.title || "速查表",
            text: flattenText([sec.title, sec.badge, itemsText, tblText, (sec.bullets || []).join(" "), sec.code ? sec.code.content : ""]),
            hash: "#course/" + code + "/cheatsheet"
          });
        });
      }
    });

    S.getAnnouncements("ALL").forEach(function (a) {
      index.push({
        scope: "announcement",
        kindLabel: "公告",
        course: a.course || "",
        title: a.title || "课程公告",
        text: flattenText([a.title, a.bodyText, (a.tags || []).join(" "), a.postedIso]),
        hash: "#announcements?course=" + encodeURIComponent(a.course || "ALL")
      });
    });

    S.COURSE_ORDER.forEach(function (code) {
      S.getMaterialsByCourse(code).forEach(function (grp) {
        (grp.items || []).forEach(function (it) {
          index.push({
            scope: "material",
            kindLabel: "资料",
            course: code,
            title: it.title || "资料文件",
            text: flattenText([grp.group, it.title, it.kind, it.note, it.localPath]),
            externalUrl: R.safeHref(it.localPath || it.sourceUrl),
            hash: "#materials?course=" + encodeURIComponent(code)
          });
        });
      });
    });

    indexed = true;
  }

  function makeSnippet(text, terms) {
    var clean = String(text || "");
    var lower = clean.toLowerCase();
    var pos = -1;
    for (var i = 0; i < terms.length; i++) {
      var p = lower.indexOf(terms[i]);
      if (p >= 0 && (pos < 0 || p < pos)) pos = p;
    }
    var start = Math.max(0, pos - 38);
    var slice = (start > 0 ? "…" : "") + clean.slice(start, start + 150) + (start + 150 < clean.length ? "…" : "");
    var escaped = R.escapeHtml(slice);
    terms.forEach(function (t) {
      if (!t || t.length < 2) return;
      var re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      escaped = escaped.replace(re, "<mark>$1</mark>");
    });
    return escaped;
  }

  function runQuery(query) {
    if (!indexed) buildIndex();
    var q = String(query || "").trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];

    var scored = [];
    for (var i = 0; i < index.length; i++) {
      var item = index[i];
      if (activeScope !== "ALL" && item.scope !== activeScope) continue;
      if (!terms.length) {
        if (scored.length < 18) scored.push({ item: item, score: 1 });
        continue;
      }
      var titleL = (item.title || "").toLowerCase();
      var courseL = (item.course || "").toLowerCase();
      var textL = (item.text || "").toLowerCase();
      var score = 0;
      var ok = true;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (titleL.indexOf(term) >= 0) score += 12;
        else if (courseL.indexOf(term) >= 0) score += 8;
        else if (textL.indexOf(term) >= 0) score += 3;
        else { ok = false; break; }
      }
      if (ok) {
        if (item.scope === "concept") score += 2;
        scored.push({ item: item, score: score });
      }
    }

    scored.sort(function (a, b) { return b.score - a.score; });
    lastResults = scored.slice(0, 36).map(function (s) { return s.item; });
    selectedIdx = 0;
    paintResults(terms);
  }

  function paintResults(terms) {
    var box = document.getElementById("search-results");
    var countEl = document.getElementById("search-count");
    if (!box) return;
    if (countEl) countEl.textContent = lastResults.length + " 条匹配（总索引 " + index.length + "）";

    if (!lastResults.length) {
      box.innerHTML = '<div class="empty-state" style="border:none;"><h3>无匹配条目</h3><p>可尝试输入英文术语、课程代码或中文关键词。</p></div>';
      return;
    }

    box.innerHTML = lastResults.map(function (it, idx) {
      return (
        '<button class="search-result-item' + (idx === selectedIdx ? " selected" : "") + '" type="button" data-search-idx="' + idx + '" data-course-accent="' + R.escapeAttr(it.course || "") + '">' +
        '<div class="search-result-head">' +
        "<span>" + R.escapeHtml(it.title) + "</span>" +
        '<span style="display:inline-flex;gap:5px;flex-shrink:0;">' +
        (it.course ? '<span class="badge badge-accent">' + R.escapeHtml(it.course) + "</span>" : "") +
        '<span class="badge">' + R.escapeHtml(it.kindLabel) + "</span>" +
        "</span>" +
        "</div>" +
        '<div class="search-result-snippet">' + makeSnippet(it.text, terms) + "</div>" +
        "</button>"
      );
    }).join("");

    box.querySelectorAll("[data-search-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateResult(parseInt(btn.getAttribute("data-search-idx"), 10));
      });
    });
  }

  function activateResult(idx) {
    var item = lastResults[idx];
    if (!item) return;
    closeModal();
    if (item.scope === "material" && item.externalUrl) {
      window.open(item.externalUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.hash) {
      window.location.hash = item.hash;
      if (global.FRApp && global.FRApp.handleRoute) {
        global.FRApp.handleRoute();
      }
    }
  }

  function paintScopePills() {
    var row = document.getElementById("search-scope-pills");
    if (!row) return;
    var scopes = [
      { id: "ALL", label: "全部" },
      { id: "concept", label: "知识点与例题" },
      { id: "quiz", label: "自测与闪卡" },
      { id: "cheatsheet", label: "速查表" },
      { id: "announcement", label: "公告" },
      { id: "material", label: "资料" }
    ];
    row.innerHTML = scopes.map(function (sc) {
      return '<button class="pill' + (activeScope === sc.id ? " active" : "") + '" type="button" data-sscope="' + sc.id + '">' + sc.label + "</button>";
    }).join("");

    row.querySelectorAll("[data-sscope]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeScope = btn.getAttribute("data-sscope");
        paintScopePills();
        var inp = document.getElementById("search-modal-input");
        runQuery(inp ? inp.value : "");
      });
    });
  }

  function openModal() {
    if (!indexed) buildIndex();
    var modal = document.getElementById("search-modal");
    var inp = document.getElementById("search-modal-input");
    if (!modal) return;
    modal.classList.add("open");
    paintScopePills();
    if (inp) {
      inp.focus();
      inp.select();
      runQuery(inp.value);
    }
  }

  function closeModal() {
    var modal = document.getElementById("search-modal");
    if (modal) modal.classList.remove("open");
  }

  function init() {
    var openBtn = document.getElementById("open-search-btn");
    var closeBtn = document.getElementById("close-search-btn");
    var modal = document.getElementById("search-modal");
    var inp = document.getElementById("search-modal-input");

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }
    if (inp) {
      inp.addEventListener("input", function () { runQuery(inp.value); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (lastResults.length) {
            selectedIdx = (selectedIdx + 1) % lastResults.length;
            updateSelectionHighlight();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (lastResults.length) {
            selectedIdx = (selectedIdx - 1 + lastResults.length) % lastResults.length;
            updateSelectionHighlight();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          activateResult(selectedIdx);
        } else if (e.key === "Escape") {
          closeModal();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal && modal.classList.contains("open")) closeModal();
        else openModal();
      } else if (e.key === "Escape" && modal && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  function updateSelectionHighlight() {
    var box = document.getElementById("search-results");
    if (!box) return;
    var items = box.querySelectorAll(".search-result-item");
    items.forEach(function (el, i) {
      el.classList.toggle("selected", i === selectedIdx);
      if (i === selectedIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  global.FRSearch = {
    init: init,
    rebuild: function () { indexed = false; buildIndex(); },
    open: openModal,
    close: closeModal
  };
})(window);
