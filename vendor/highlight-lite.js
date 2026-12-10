/**
 * highlight-lite.js — Zero-dependency offline syntax highlighter
 * Supports: Agda (with full Unicode), C, Python, Pseudocode, Bash/Shell.
 * Single-pass tokenizer guarantees HTML safety and zero nested-tag corruption.
 */
(function (global) {
  "use strict";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tokenize(code, rules) {
    var out = [];
    var idx = 0;
    var len = code.length;
    while (idx < len) {
      var best = null;
      for (var i = 0; i < rules.length; i++) {
        var r = rules[i];
        r.re.lastIndex = idx;
        var m = r.re.exec(code);
        if (m && m.index === idx && m[0].length > 0) {
          best = { cls: r.cls, text: m[0] };
          break;
        }
      }
      if (best) {
        if (best.cls) {
          out.push('<span class="hl-' + best.cls + '">' + escapeHtml(best.text) + "</span>");
        } else {
          out.push(escapeHtml(best.text));
        }
        idx += best.text.length;
      } else {
        // Consume one full Unicode code point cleanly (important for surrogate pairs like ℕ, ℤ)
        var cp = code.codePointAt(idx);
        var step = cp > 0xffff ? 2 : 1;
        out.push(escapeHtml(code.slice(idx, idx + step)));
        idx += step;
      }
    }
    return out.join("");
  }

  var LANG_RULES = {
    agda: [
      { cls: "comment", re: /\{-[\s\S]*?-\}/gy },
      { cls: "comment", re: /--[^\n]*/gy },
      { cls: "hole", re: /\{![\s\S]*?!\}/gy },
      { cls: "string", re: /"(?:\\.|[^"\\])*"/gy },
      { cls: "string", re: /'(?:\\.|[^'\\])'/gy },
      {
        cls: "keyword",
        re: /\b(?:module|import|open|public|using|hiding|renaming|data|where|record|field|constructor|infix|infixl|infixr|mutual|postulate|private|abstract|let|in|with|rewrite|pattern|syntax|forall|instance|macro|variable|do|quote|unquote|inductive|coinductive|eta-equality|no-eta-equality)\b/gy
      },
      {
        cls: "type",
        re: /\b(?:Set[₀₁₂₃₄₅₆₇₈₉0-9]*|Prop[₀₁₂₃₄₅₆₇₈₉0-9]*|Level|Bool|Nat|List|Maybe|Fin|Vec|Dec|Reflects|True|False|Zero|Suc|zero|suc|refl|sym|trans|cong|subst|begin|yes|no|inj₁|inj₂|inl|inr|tt|ff|just|nothing|∅)\b/gy
      },
      { cls: "type", re: /[ℕℤℚℝ𝔹⊤⊥ΣΠ]/gy },
      { cls: "operator", re: /≡⟨|⟩|∎|∀|∃|λ|→|↦|←|↔|⊢|⦂|≡|≢|≤|≥|≠|⊎|×|∘|∧|∨|¬|∈|∉|⟨|⟩|::|->|\|/gy },
      { cls: "number", re: /\b\d+(?:\.\d+)?\b/gy },
      { cls: "hole", re: /\?(?=\s|$|[)\]}])/gy },
      { cls: null, re: /[A-Za-z_][A-Za-z0-9_'′₀-₉-]*/gy }
    ],

    c: [
      { cls: "comment", re: /\/\*[\s\S]*?\*\//gy },
      { cls: "comment", re: /\/\/[^\n]*/gy },
      { cls: "meta", re: /#[ \t]*(?:include|define|ifdef|ifndef|endif|if|else|elif|pragma|undef)[^\n]*/gy },
      { cls: "string", re: /"(?:\\.|[^"\\])*"/gy },
      { cls: "string", re: /'(?:\\.|[^'\\])*'/gy },
      {
        cls: "keyword",
        re: /\b(?:auto|break|case|const|continue|default|do|else|enum|extern|for|goto|if|inline|register|restrict|return|sizeof|static|struct|switch|typedef|union|volatile|while)\b/gy
      },
      {
        cls: "type",
        re: /\b(?:void|char|short|int|long|float|double|signed|unsigned|bool|_Bool|size_t|ssize_t|pid_t|off_t|uint|uint8_t|uint16_t|uint32_t|uint64_t|int32_t|int64_t|uintptr_t|pde_t|pte_t|pagetable_t|pthread_t|pthread_mutex_t|pthread_cond_t|sem_t|FILE|NULL|true|false)\b/gy
      },
      {
        cls: "builtin",
        re: /\b(?:fork|exec|execv|execvp|execl|wait|waitpid|exit|_exit|pipe|dup|dup2|open|read|write|close|lseek|stat|fstat|mmap|munmap|sbrk|brk|kill|signal|sigaction|socket|bind|listen|accept|connect|select|poll|epoll_wait|malloc|calloc|realloc|free|printf|fprintf|perror|memcpy|memset|pthread_create|pthread_join|pthread_mutex_init|pthread_mutex_lock|pthread_mutex_unlock|pthread_cond_wait|pthread_cond_signal|pthread_cond_broadcast|sem_init|sem_wait|sem_post|acquire|release|sleep|wakeup|yield|sched|swtch)\b/gy
      },
      { cls: "number", re: /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?[uUlLfF]*)\b/gy },
      { cls: "operator", re: /->|<<|>>|<=|>=|==|!=|&&|\|\||[+\-*/%&|^~!<>?=]/gy },
      { cls: null, re: /[A-Za-z_][A-Za-z0-9_]*/gy }
    ],

    python: [
      { cls: "comment", re: /#[^\n]*/gy },
      { cls: "string", re: /(?:[rRfFbBuU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?''')/gy },
      { cls: "string", re: /(?:[rRfFbBuU]{0,2})(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/gy },
      { cls: "meta", re: /@[A-Za-z_][A-Za-z0-9_.]*/gy },
      {
        cls: "keyword",
        re: /\b(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b/gy
      },
      {
        cls: "type",
        re: /\b(?:True|False|None|int|float|str|bool|list|dict|set|tuple|object|Exception|ValueError|KeyError|inf)\b/gy
      },
      {
        cls: "builtin",
        re: /\b(?:range|len|min|max|sum|sorted|enumerate|zip|map|filter|any|all|abs|pow|print|reversed|heapq|heappush|heappop|deque|defaultdict|lru_cache)\b/gy
      },
      { cls: "number", re: /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/gy },
      { cls: "operator", re: /->|:=|\*\*|\/\/|<=|>=|==|!=|[+\-*/%@&|^~<>?=]/gy },
      { cls: null, re: /[A-Za-z_][A-Za-z0-9_]*/gy }
    ],

    pseudocode: [
      { cls: "comment", re: /(?:\/\/|#|▷)[^\n]*/gy },
      { cls: "string", re: /"(?:\\.|[^"\\])*"/gy },
      {
        cls: "keyword",
        re: /\b(?:Algorithm|Procedure|Function|Input|Output|Require|Ensure|for|each|to|downto|in|do|while|repeat|until|if|then|else|elseif|elif|end|return|halt|accept|reject|output|guess|verify|choose|pick|sort|let|and|or|not|continue|break)\b/gy
      },
      {
        cls: "type",
        re: /\b(?:true|false|True|False|nil|NIL|null|NULL|EMPTY|INF|OPT|DP|MST|BFS|DFS|LP|SAT|TM)\b/gy
      },
      { cls: "operator", re: /←|→|↔|≤|≥|≠|∈|∉|∪|∩|⊆|⊂|∅|∞|∀|∃|∑|∏|:=|<=|>=|==|!=/gy },
      { cls: "number", re: /\b\d+(?:\.\d+)?\b/gy },
      { cls: null, re: /[A-Za-z_][A-Za-z0-9_']*/gy }
    ],

    bash: [
      { cls: "comment", re: /#[^\n]*/gy },
      { cls: "string", re: /"(?:\\.|[^"\\])*"|'[^']*'/gy },
      { cls: "meta", re: /\$[A-Za-z_][A-Za-z0-9_]*|\$\{[^}]+\}/gy },
      { cls: "keyword", re: /\b(?:if|then|else|fi|for|in|do|done|while|case|esac|export|local|return|cd|exit)\b/gy },
      { cls: "builtin", re: /\b(?:agda|gcc|clang|make|qemu|python3|node|npm|git|curl|ls|cat|grep|find|chmod|mkdir|cp|mv|rm|echo|ps|kill|gdb)\b/gy },
      { cls: "operator", re: /--?[A-Za-z0-9_-]+|\|\||&&|>>|>|<|\|/gy },
      { cls: "number", re: /\b\d+\b/gy },
      { cls: null, re: /[A-Za-z_][A-Za-z0-9_.-]*/gy }
    ]
  };

  var ALIASES = {
    agda: "agda",
    lagda: "agda",
    plfa: "agda",
    c: "c",
    h: "c",
    cpp: "c",
    xv6: "c",
    py: "python",
    python: "python",
    python3: "python",
    pseudo: "pseudocode",
    pseudocode: "pseudocode",
    algo: "pseudocode",
    algorithm: "pseudocode",
    sh: "bash",
    bash: "bash",
    shell: "bash",
    zsh: "bash"
  };

  function highlight(code, lang) {
    if (code == null) return "";
    var normalized = ALIASES[String(lang || "").toLowerCase().trim()];
    if (!normalized || !LANG_RULES[normalized]) {
      return escapeHtml(code);
    }
    return tokenize(String(code), LANG_RULES[normalized]);
  }

  global.HighlightLite = {
    highlight: highlight,
    escapeHtml: escapeHtml
  };
})(window);
