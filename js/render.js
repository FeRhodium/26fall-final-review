/**
 * render.js — Safe RichText + KaTeX rendering, geometric hairline SVG icons,
 * syntax-highlighted code blocks, tables, reference links, and date formatters.
 */
(function (global) {
  "use strict";

  var SVG_PATHS = {
    file: '<path d="M4 2h5.5L13 5.5V14H4z"/><path d="M9.5 2v3.5H13"/>',
    external: '<path d="M6.5 3.5H12.5V9.5"/><line x1="12.5" y1="3.5" x2="4" y2="12"/>',
    chevron: '<polyline points="4 6 8 10 12 6"/>',
    bookmark: '<path d="M4 2.5h8v11.5l-4-2.8-4 2.8z"/>',
    bookmarkFilled: '<path d="M4 2.5h8v11.5l-4-2.8-4 2.8z" fill="currentColor"/>',
    shuffle: '<path d="M2 5h3l5 6h4"/><path d="M12 9l2 2-2 2"/><path d="M2 11h3l1.8-2.2"/><path d="M10 5h4"/><path d="M12 3l2 2-2 2"/>',
    reset: '<path d="M3.5 8a4.5 4.5 0 1 0 1.2-3.1"/><polyline points="3.5 2.5 3.5 5.5 6.5 5.5"/>',
    print: '<path d="M4.5 5.5V2.5h7v3"/><rect x="2.5" y="5.5" width="11" height="5"/><rect x="4.5" y="9.5" width="7" height="4" fill="var(--surface)"/>',
    layout: '<rect x="2.5" y="2.5" width="11" height="11"/><line x1="8" y1="2.5" x2="8" y2="13.5"/>',
    check: '<polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/>',
    close: '<line x1="4" y1="4" x2="12" y2="12"/><line x1="12" y1="4" x2="4" y2="12"/>',
    flip: '<path d="M3 7a5 5 0 0 1 9.2-2.2"/><polyline points="12.5 2.5 12.5 5.2 9.8 5.2"/><path d="M13 9a5 5 0 0 1-9.2 2.2"/><polyline points="3.5 13.5 3.5 10.8 6.2 10.8"/>',
    download: '<path d="M8 2.5v7.5"/><polyline points="5 7.5 8 10.5 11 7.5"/><path d="M2.5 12v1.5h11V12"/>',
    upload: '<path d="M8 10.5V3"/><polyline points="5 5.5 8 2.5 11 5.5"/><path d="M2.5 12v1.5h11V12"/>',
    copy: '<rect x="5" y="5" width="8" height="8.5"/><path d="M3 10.5V3h7.5"/>',
    trash: '<line x1="3" y1="4.5" x2="13" y2="4.5"/><path d="M5.5 4.5V3h5v1.5"/><path d="M4.5 4.5l.6 9h5.8l.6-9"/>'
  };

  function icon(name, cls) {
    var body = SVG_PATHS[name];
    if (!body) return "";
    return (
      '<svg class="ui-icon' + (cls ? " " + cls : "") +
      '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">' +
      body +
      "</svg>"
    );
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/`/g, "&#96;");
  }

  function safeHref(url) {
    var s = String(url || "").trim();
    if (!s) return "";
    if (/^(?:javascript|data|vbscript):/i.test(s)) return "";
    return s;
  }

  /**
   * Inline Markdown + protected LaTeX ($...$, $$...$$, \(...\), \[...\]) and `inline code`.
   */
  function renderInline(str) {
    if (str == null || str === "") return "";
    var text = String(str);
    var tokens = [];

    function stash(html) {
      var key = "\uE000" + tokens.length + "\uE001";
      tokens.push(html);
      return key;
    }

    text = text.replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]/g, function (m) {
      return stash(escapeHtml(m));
    });

    text = text.replace(/`([^`\n]+)`/g, function (_, code) {
      return stash("<code>" + escapeHtml(code) + "</code>");
    });

    text = text.replace(/\\\([\s\S]+?\\\)|\$(?!\s)([^$\n]+?)(?!\s)\$/g, function (m) {
      return stash(escapeHtml(m));
    });

    text = escapeHtml(text);

    text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, href) {
      var clean = safeHref(href);
      if (!clean) return label;
      var external = /^https?:\/\//i.test(clean) || clean.indexOf("../data/") === 0;
      var target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<a href="' + escapeAttr(clean) + '"' + target + ">" + label + "</a>";
    });

    text = text.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");

    text = text.replace(/\uE000(\d+)\uE001/g, function (_, idx) {
      return tokens[Number(idx)] || "";
    });

    return text;
  }

  /**
   * Block RichText: paragraphs separated by blank lines + "- " bullet lists.
   */
  function renderRichText(str) {
    if (str == null || str === "") return "";
    var blocks = String(str).replace(/\r\n/g, "\n").trim().split(/\n{2,}/);
    var html = [];

    for (var i = 0; i < blocks.length; i++) {
      var block = blocks[i].trim();
      if (!block) continue;
      var lines = block.split("\n");
      var isList = lines.every(function (l) {
        return /^\s*[-*•]\s+/.test(l) || l.trim() === "";
      });
      if (isList) {
        var items = lines
          .filter(function (l) { return /^\s*[-*•]\s+/.test(l); })
          .map(function (l) {
            return "<li>" + renderInline(l.replace(/^\s*[-*•]\s+/, "")) + "</li>";
          });
        html.push("<ul>" + items.join("") + "</ul>");
      } else {
        var bufP = [];
        var bufLi = [];
        function flushP() {
          if (bufP.length) {
            html.push("<p>" + bufP.map(renderInline).join("<br>") + "</p>");
            bufP = [];
          }
        }
        function flushLi() {
          if (bufLi.length) {
            html.push("<ul>" + bufLi.map(function (x) { return "<li>" + renderInline(x) + "</li>"; }).join("") + "</ul>");
            bufLi = [];
          }
        }
        for (var j = 0; j < lines.length; j++) {
          var line = lines[j];
          if (/^\s*[-*•]\s+/.test(line)) {
            flushP();
            bufLi.push(line.replace(/^\s*[-*•]\s+/, ""));
          } else {
            flushLi();
            bufP.push(line);
          }
        }
        flushP();
        flushLi();
      }
    }

    return '<div class="richtext">' + html.join("") + "</div>";
  }

  function stripOuterMathDelimiters(latex) {
    var s = String(latex || "").trim();
    if (s.indexOf("$$") === 0 && s.lastIndexOf("$$") === s.length - 2 && s.length > 4) {
      return s.slice(2, -2).trim();
    }
    if (s.indexOf("\\[") === 0 && s.lastIndexOf("\\]") === s.length - 2 && s.length > 4) {
      return s.slice(2, -2).trim();
    }
    return s;
  }

  function renderFormulaBox(f) {
    if (!f) return "";
    var latex = typeof f === "string" ? f : f.latex;
    var cleanLatex = stripOuterMathDelimiters(latex);
    if (!cleanLatex) return "";
    var out = '<div class="formula-box">';
    if (f.label) {
      out += '<div class="formula-label">' + renderInline(f.label) + "</div>";
    }
    out += '<div class="formula-math">$$' + escapeHtml(cleanLatex) + "$$</div>";
    if (f.note) {
      out += '<div class="formula-note">' + renderInline(f.note) + "</div>";
    }
    out += "</div>";
    return out;
  }

  var codeCounter = 0;

  function renderCodeBlock(codeObj) {
    if (!codeObj || !codeObj.content) return "";
    var lang = String(codeObj.lang || "text").trim();
    var highlighted = global.HighlightLite
      ? global.HighlightLite.highlight(codeObj.content, lang)
      : escapeHtml(codeObj.content);
    var id = "code-" + (++codeCounter);
    var titleHtml = codeObj.title
      ? "<span>" + escapeHtml(codeObj.title) + "</span>"
      : "<span></span>";
    return (
      '<div class="code-block">' +
      '<div class="code-block-header">' +
      '<div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
      '<span class="code-lang-pill">' + escapeHtml(lang) + "</span>" +
      titleHtml +
      "</div>" +
      '<button class="code-copy-btn no-print" type="button" data-copy-code="' + id + '">复制</button>' +
      "</div>" +
      '<pre id="' + id + '"><code>' + highlighted + "</code></pre>" +
      "</div>"
    );
  }

  function renderTable(tbl) {
    if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return "";
    var out = '<div class="table-wrap" style="margin:14px 0;">';
    if (tbl.caption) {
      out += '<div style="padding:8px 11px;font-family:var(--font-mono);font-size:0.74rem;font-weight:600;color:var(--ink-secondary);border-bottom:1px solid var(--border);background:var(--bg);">' + renderInline(tbl.caption) + "</div>";
    }
    out += '<table class="data-table"><thead><tr>';
    tbl.headers.forEach(function (h) {
      out += "<th>" + renderInline(h) + "</th>";
    });
    out += "</tr></thead><tbody>";
    tbl.rows.forEach(function (row) {
      out += "<tr>";
      (row || []).forEach(function (cell) {
        out += "<td>" + renderInline(cell) + "</td>";
      });
      out += "</tr>";
    });
    out += "</tbody></table></div>";
    return out;
  }

  function renderRefLinks(refs) {
    if (!Array.isArray(refs) || !refs.length) return "";
    var chips = [];
    refs.forEach(function (r) {
      if (!r) return;
      var label = r.label || r.title || r.path || r.url || "参考资料";
      if (r.path) {
        var href = safeHref(r.path);
        if (href) {
          chips.push(
            '<a class="ref-chip" href="' + escapeAttr(href) + '" target="_blank" rel="noopener noreferrer">' +
            icon("file", "ui-icon-sm") + " " + escapeHtml(label) + "</a>"
          );
        }
      }
      if (r.url) {
        var ext = safeHref(r.url);
        if (ext) {
          chips.push(
            '<a class="ref-chip" href="' + escapeAttr(ext) + '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(r.path ? label + " (在线)" : label) + " " + icon("external", "ui-icon-sm") + "</a>"
          );
        }
      }
    });
    return chips.length ? '<div class="ref-list">' + chips.join("") + "</div>" : "";
  }

  /**
   * Client-side defensive HTML sanitizer for Blackboard announcement bodyHtml.
   */
  function sanitizeAnnouncementHtml(html) {
    if (!html) return "";
    try {
      var tpl = document.createElement("template");
      tpl.innerHTML = String(html);
      var forbidden = tpl.content.querySelectorAll("script, style, iframe, object, embed, form, input, button, link, meta");
      for (var i = 0; i < forbidden.length; i++) {
        forbidden[i].remove();
      }
      var all = tpl.content.querySelectorAll("*");
      for (var j = 0; j < all.length; j++) {
        var el = all[j];
        var attrs = Array.prototype.slice.call(el.attributes);
        for (var k = 0; k < attrs.length; k++) {
          var name = attrs[k].name.toLowerCase();
          var val = attrs[k].value || "";
          if (name.indexOf("on") === 0 || name === "style") {
            el.removeAttribute(attrs[k].name);
          } else if ((name === "href" || name === "src") && /^\s*(?:javascript|vbscript):/i.test(val)) {
            el.removeAttribute(attrs[k].name);
          }
        }
        if (el.tagName === "A") {
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
        }
      }
      return tpl.innerHTML;
    } catch (e) {
      return renderRichText(html);
    }
  }

  function renderMath(rootEl) {
    if (!rootEl || typeof global.renderMathInElement !== "function") return;
    try {
      global.renderMathInElement(rootEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: "ignore",
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } catch (e) {
      // Never crash view if malformed LaTeX exists
    }
  }

  function formatCountdown(isoStart, durationHours) {
    if (!isoStart) return { label: "TBA", sub: "", isPast: false, isSoon: false };
    var target = new Date(isoStart).getTime();
    if (isNaN(target)) return { label: "TBA", sub: "", isPast: false, isSoon: false };
    var now = Date.now();
    var diff = target - now;
    var durMs = (durationHours || 2) * 3600 * 1000;

    if (diff <= 0 && diff > -durMs) {
      return { label: "进行中", sub: "In Progress", isPast: false, isSoon: true };
    }
    if (diff <= -durMs) {
      return { label: "已结束", sub: "Completed", isPast: true, isSoon: false };
    }

    var totalMins = Math.floor(diff / 60000);
    var days = Math.floor(totalMins / (60 * 24));
    var hours = Math.floor((totalMins % (60 * 24)) / 60);
    var mins = totalMins % 60;

    if (days >= 1) {
      return {
        label: days + " 天 " + String(hours).padStart(2, "0") + " 时",
        sub: "距开考",
        isPast: false,
        isSoon: days <= 3
      };
    }
    return {
      label: hours + " 时 " + String(mins).padStart(2, "0") + " 分",
      sub: "即将开考",
      isPast: false,
      isSoon: true
    };
  }

  function formatBytes(bytes) {
    if (bytes == null || isNaN(Number(bytes)) || Number(bytes) <= 0) return "";
    var n = Number(bytes);
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(1) + " MB";
  }

  var PRIORITY_META = {
    must: { label: "必考", cls: "badge-must" },
    quiz4: { label: "Quiz 4", cls: "badge-quiz4" },
    high: { label: "高频", cls: "badge-high" },
    review: { label: "回顾", cls: "badge-review" },
    optional: { label: "选学", cls: "badge-optional" }
  };

  function priorityBadge(priority) {
    var m = PRIORITY_META[priority];
    if (!m) return "";
    return '<span class="badge ' + m.cls + '">' + m.label + "</span>";
  }

  function priorityLabel(priority) {
    return PRIORITY_META[priority] ? PRIORITY_META[priority].label : priority;
  }

  function formatShortDate(dateStr) {
    if (!dateStr) return "";
    var s = String(dateStr).trim();
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
      var mon = months[parseInt(m[2], 10) - 1] || m[2];
      return mon + " " + parseInt(m[3], 10);
    }
    var mText = s.match(/\b(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(\d{1,2})\b/i);
    if (mText) {
      var abbr = mText[1].slice(0, 3);
      abbr = abbr.charAt(0).toUpperCase() + abbr.slice(1).toLowerCase();
      return abbr + " " + parseInt(mText[2], 10);
    }
    return s.slice(0, 12).trim();
  }

  function normalizeExternalUrls(ext) {
    if (!ext) return [];
    if (Array.isArray(ext)) {
      return ext.map(function (item) {
        if (typeof item === "string") return { label: item.replace(/^https?:\/\//, "").slice(0, 32), url: item };
        return { label: item.label || item.title || item.name || "外部链接", url: item.url || item.href || "" };
      }).filter(function (x) { return !!x.url; });
    }
    if (typeof ext === "object") {
      return Object.keys(ext).map(function (k) {
        return { label: k, url: ext[k] };
      }).filter(function (x) { return !!x.url; });
    }
    return [];
  }

  global.FRRender = {
    icon: icon,
    escapeHtml: escapeHtml,
    escapeAttr: escapeAttr,
    safeHref: safeHref,
    renderInline: renderInline,
    renderRichText: renderRichText,
    renderFormulaBox: renderFormulaBox,
    renderCodeBlock: renderCodeBlock,
    renderTable: renderTable,
    renderRefLinks: renderRefLinks,
    sanitizeAnnouncementHtml: sanitizeAnnouncementHtml,
    renderMath: renderMath,
    formatCountdown: formatCountdown,
    formatBytes: formatBytes,
    priorityBadge: priorityBadge,
    priorityLabel: priorityLabel,
    formatShortDate: formatShortDate,
    normalizeExternalUrls: normalizeExternalUrls
  };
})(window);
