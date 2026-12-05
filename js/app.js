(function () {
  var STORAGE_KEY = "cm512_hub_v1";

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadState() {
    var def = {
      completed: {},
      notes: {},
      quizAnswers: {},
      customChapters: [],
      mapMode: "mindmap",
      mapSelectedChapter: "ch-11"
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      return Object.assign(def, parsed);
    } catch (e) {
      return def;
    }
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors in restricted modes
    }
  }

  function getAllChapters() {
    var base = window.CM512.chapters || [];
    var custom = Array.isArray(state.customChapters) ? state.customChapters : [];
    return base.concat(custom);
  }

  var helpers = {
    getAllChapters: getAllChapters,
    saveState: saveState
  };

  // =========================================================================
  // Sidebar & Progress Rendering
  // =========================================================================
  function renderSidebar() {
    var chapters = getAllChapters();
    var stages = window.CM512.stages;
    var doneCount = chapters.filter(function (c) { return !!state.completed[c.id]; }).length;
    var pct = chapters.length ? Math.round((doneCount / chapters.length) * 100) : 0;

    document.getElementById("progress-text").textContent = doneCount + " / " + chapters.length + " 章完成";
    document.getElementById("progress-fill").style.width = pct + "%";
    document.getElementById("mobile-progress-pill").textContent = doneCount + "/" + chapters.length;

    var groupsEl = document.getElementById("chapter-nav-groups");
    groupsEl.innerHTML = stages
      .map(function (st) {
        var stChs = chapters.filter(function (c) { return c.stageId === st.id; });
        if (!stChs.length) return "";
        var items = stChs
          .map(function (ch) {
            var isDone = !!state.completed[ch.id];
            return (
              '<a href="#' + esc(ch.id) + '" class="nav-item" data-route="' + esc(ch.id) + '">' +
              '  <span class="nav-num">' + esc(ch.num) + "</span>" +
              '  <span class="nav-title-text">' + esc(ch.title.split("：")[0]) + "</span>" +
              (isDone ? '<span class="nav-done-check" title="已完成">✓</span>' : "") +
              "</a>"
            );
          })
          .join("");

        return (
          '<div class="nav-stage-label">' +
          '  <span class="stage-dot" style="background:' + st.color + ';"></span>' +
          "  <span>" + esc(st.title) + "</span>" +
          "</div>" +
          items
        );
      })
      .join("");

    highlightActiveNav();
  }

  function highlightActiveNav() {
    var route = getCurrentRoute();
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(function (a) {
      if (a.getAttribute("data-route") === route) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    });
  }

  // =========================================================================
  // Global View: Statistics x AI / ML Bridge (#ai-bridge)
  // =========================================================================
  function renderAiBridgeView(container) {
    var spectrumHtml = window.CM512.aiSpectrum
      .map(function (t) {
        return (
          '<div class="spectrum-tier">' +
          "  <div>" +
          '    <div style="font-size:12px;font-weight:700;color:#1E3A5F;">' + esc(t.tier) + "</div>" +
          '    <div style="font-weight:700;font-size:15px;">' + esc(t.cm512) + "</div>" +
          "  </div>" +
          '  <div class="spectrum-arrow">⇄</div>' +
          "  <div>" +
          '    <div style="font-size:12px;font-weight:700;color:#6D28D9;">AI / Machine Learning 對應</div>' +
          '    <div style="font-weight:700;font-size:15px;color:#5B21B6;">' + esc(t.ai) + "</div>" +
          '    <div style="font-size:13.5px;color:#475569;margin-top:4px;">' + esc(t.plain) + "</div>" +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    var rowsHtml = window.CM512.aiBridgeRows
      .map(function (r) {
        return (
          "<tr>" +
          "<td><strong>" + esc(r.tool) + "</strong></td>" +
          "<td>" + esc(r.plain) + "</td>" +
          '<td style="color:#5B21B6;font-weight:600;">' + esc(r.ai) + "</td>" +
          "<td>" + esc(r.biz) + "</td>" +
          '<td><a href="#' + esc(r.ch) + '" class="pill-badge">' + esc(r.ch.toUpperCase()) + "</a></td>" +
          "</tr>"
        );
      })
      .join("");

    container.innerHTML =
      '<div class="page-header">' +
      '  <div class="eyebrow">跨界連結｜從商管統計到現代人工智慧</div>' +
      "  <h1>統計分析 × AI 人工智慧 / 機器學習 對照地圖</h1>" +
      '  <p class="lead-text">企管同學常以為這門課只是傳統統計——其實 Ch 01 到 Ch 11 正是所有「分析型 AI (Analytics AI)」與決策最佳化工程的共通地基。</p>' +
      "</div>" +
      '<div class="callout callout-violet">' +
      '  <div class="callout-title">🤖 卓老師第一單元關鍵觀念：Analytics AI vs. Generative AI</div>' +
      '  <div class="grid-2" style="margin-top:10px;">' +
      '    <div style="background:#fff;padding:12px 14px;border-radius:8px;border:1px solid #DDD6FE;">' +
      '      <div style="font-weight:700;color:#1E3A5F;margin-bottom:4px;">📊 分析型 AI（本課程核心：Ch 07–11）</div>' +
      '      <div style="font-size:14px;">吃進<strong>結構化表格資料</strong>（交易紀錄、醫療指標、會員資料），用集群分析、線性迴歸、邏輯式迴歸與報償策略模擬，產出精確的<strong>量化預測與最佳商業決策</strong>。</div>' +
      "    </div>" +
      '    <div style="background:#fff;padding:12px 14px;border-radius:8px;border:1px solid #DDD6FE;">' +
      '      <div style="font-weight:700;color:#6D28D9;margin-bottom:4px;">💬 生成式 AI（ChatGPT / Claude / Gemini）</div>' +
      '      <div style="font-size:14px;">用海量文字預訓練出來，能幫你寫 R 程式碼、整理摘要。但若你自己不懂「分析單位、共線性、報償矩陣與 Threshold 門檻」，就沒辦法檢查 AI 寫出來的分析對不對！</div>' +
      "    </div>" +
      "  </div>" +
      "</div>" +
      '<div class="card">' +
      "  <h2>" + window.CM512.aiSpectrum.length + " 層演進光譜：CM512 每一階段如何直接升級成 AI？</h2>" +
      spectrumHtml +
      "</div>" +
      '<div class="card">' +
      "  <h2>" + window.CM512.aiBridgeRows.length + " 項核心工具白話對照表（點擊右側章節可直接學習）</h2>" +
      '  <div style="overflow-x:auto;">' +
      '    <table class="data-table">' +
      "      <thead><tr><th>CM512 統計與 R 工具</th><th>白話意思</th><th>對應 AI / ML 技術</th><th>企業實戰應用</th><th>章節</th></tr></thead>" +
      "      <tbody>" + rowsHtml + "</tbody>" +
      "    </table>" +
      "  </div>" +
      "</div>";
  }

  // =========================================================================
  // Global View: Plain-Language MBA Glossary (#glossary)
  // =========================================================================
  function renderGlossaryView(container) {
    var terms = window.CM512.glossary || [];

    container.innerHTML =
      '<div class="page-header">' +
      '  <div class="eyebrow">隨查即懂｜零數學恐懼</div>' +
      "  <h1>名詞白話詞典（給企管人的翻譯機）</h1>" +
      '  <p class="lead-text">忘記 Logit、Odds Ratio、AUC 或 共線性 是什麼意思時，直接搜尋關鍵字，用白話翻譯＋商業例子 10 秒找回感覺。</p>' +
      "</div>" +
      '<div class="card">' +
      '  <input type="text" id="glossary-search" class="search-input" placeholder="搜尋名詞或關鍵字（例如：AUC、勝率、共線性、dplyr、門檻）..." />' +
      '  <div id="glossary-filter-pills" class="btn-row" style="margin-bottom:14px;">' +
      '    <button class="btn btn-sm btn-primary" data-ch="ALL">全部 (' + terms.length + ")</button>" +
      '    <button class="btn btn-sm btn-secondary" data-ch="ch-01..06">Ch 01–06 整理與探索</button>' +
      '    <button class="btn btn-sm btn-secondary" data-ch="ch-07..09">Ch 07–09 分群/機率/迴歸</button>' +
      '    <button class="btn btn-sm btn-secondary" data-ch="ch-10">Ch 10 邏輯式迴歸</button>' +
      '    <button class="btn btn-sm btn-secondary" data-ch="ch-11">Ch 11 預測與決策</button>' +
      "  </div>" +
      '  <div id="glossary-list"></div>' +
      "</div>";

    var activeGroup = "ALL";

    function renderList() {
      var q = document.getElementById("glossary-search").value.trim().toLowerCase();
      var filtered = terms.filter(function (t) {
        var groupMatch =
          activeGroup === "ALL" ||
          (activeGroup === "ch-11" && t.ch === "ch-11") ||
          (activeGroup === "ch-10" && t.ch === "ch-10") ||
          (activeGroup === "ch-07..09" && (t.ch === "ch-07" || t.ch === "ch-08" || t.ch === "ch-09")) ||
          (activeGroup === "ch-01..06" && parseInt(t.ch.replace("ch-", ""), 10) <= 6);
        if (!groupMatch) return false;
        if (!q) return true;
        return (
          t.term.toLowerCase().indexOf(q) !== -1 ||
          t.en.toLowerCase().indexOf(q) !== -1 ||
          t.plain.toLowerCase().indexOf(q) !== -1 ||
          t.example.toLowerCase().indexOf(q) !== -1
        );
      });

      var listEl = document.getElementById("glossary-list");
      if (!filtered.length) {
        listEl.innerHTML = '<div class="muted-text">找不到符合「' + esc(q) + '」的名詞，試試看換個關鍵字。</div>';
        return;
      }

      listEl.innerHTML = filtered
        .map(function (t) {
          return (
            '<div class="glossary-card">' +
            '  <div class="glossary-head">' +
            '    <div><strong style="font-size:16px;color:#1E3A5F;">' + esc(t.term) + '</strong> <code style="margin-left:6px;">' + esc(t.en) + "</code></div>" +
            '    <a href="#' + esc(t.ch) + '" class="pill-badge">出處：' + esc(t.ch.toUpperCase()) + " →</a>" +
            "  </div>" +
            '  <div style="font-size:14.5px;margin-bottom:6px;"><strong>白話翻譯：</strong>' + esc(t.plain) + "</div>" +
            '  <div style="font-size:14px;color:#0F766E;"><strong>商業例子：</strong>' + esc(t.example) + "</div>" +
            (t.dontConfuseWith
              ? '<div style="font-size:13.5px;color:#B45309;margin-top:5px;"><strong>⚠️ 別搞混：</strong>' + esc(t.dontConfuseWith) + "</div>"
              : "") +
            "</div>"
          );
        })
        .join("");
    }

    document.getElementById("glossary-search").addEventListener("input", renderList);
    document.querySelectorAll("#glossary-filter-pills button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeGroup = btn.getAttribute("data-ch");
        document.querySelectorAll("#glossary-filter-pills button").forEach(function (b) {
          b.className = b.getAttribute("data-ch") === activeGroup ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        renderList();
      });
    });

    renderList();
  }

  // =========================================================================
  // Chapter View (#ch-01 .. #ch-10 + custom chapters)
  // Strictly scopes interactive labs to ONLY the chapter they belong to.
  // =========================================================================
  function renderChapterView(container, chId) {
    var chapters = getAllChapters();
    var idx = chapters.findIndex(function (c) { return c.id === chId; });
    if (idx === -1) {
      window.location.hash = "#map";
      return;
    }

    var ch = chapters[idx];
    var stage = window.CM512.stages.find(function (s) { return s.id === ch.stageId; }) || window.CM512.stages[0];
    var prevCh = idx > 0 ? chapters[idx - 1] : null;
    var nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    var isDone = !!state.completed[ch.id];

    var conceptsHtml = (ch.coreConcepts || [])
      .map(function (cc) {
        var bulletsHtml = (cc.bullets || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
        return (
          '<div class="concept-item">' +
          "  <h3>" + esc(cc.title) + "</h3>" +
          '  <p style="margin:4px 0 0;font-size:15px;">' + esc(cc.summary) + "</p>" +
          (bulletsHtml ? "<ul>" + bulletsHtml + "</ul>" : "") +
          (cc.highlight ? '<div class="concept-highlight">' + esc(cc.highlight) + "</div>" : "") +
          "</div>"
        );
      })
      .join("");

    var labPlaceholders = (ch.interactiveIds || [])
      .map(function (lid) {
        return '<div id="lab-mount-' + esc(lid) + '"></div>';
      })
      .join("");

    var rHtml = (ch.rCheatsheet || [])
      .map(function (r, i) {
        return (
          '<div class="code-block-wrap">' +
          '  <div class="code-block-head">' +
          "    <span>" + esc(r.label) + "</span>" +
          '    <button class="btn btn-sm btn-ghost copy-r-btn" data-ridx="' + i + '">📋 複製語法</button>' +
          "  </div>" +
          '  <pre class="code-block">' + esc(r.code) + "</pre>" +
          (r.note ? '<div class="code-note">💡 ' + esc(r.note) + "</div>" : "") +
          "</div>"
        );
      })
      .join("");

    var pitfallsHtml = (ch.pitfalls || [])
      .map(function (p) {
        return (
          '<div class="pitfall-row">' +
          '  <div class="pitfall-wrong"><strong>❌ 常見誤解：</strong>' + esc(p.wrong) + "</div>" +
          '  <div class="pitfall-right"><strong>✅ 正確觀念：</strong>' + esc(p.right) + "</div>" +
          "</div>"
        );
      })
      .join("");

    var quizHtml = (ch.quizzes || [])
      .map(function (q, qIdx) {
        var savedAns = state.quizAnswers[q.id];
        var hasAnswered = typeof savedAns === "number";
        var optsHtml = q.options
          .map(function (opt, oIdx) {
            var cls = "quiz-opt";
            if (hasAnswered) {
              if (oIdx === q.answer) cls += " correct";
              else if (oIdx === savedAns) cls += " incorrect";
            }
            return '<button class="' + cls + '" data-qid="' + esc(q.id) + '" data-oidx="' + oIdx + '">' + String.fromCharCode(65 + oIdx) + ". " + esc(opt) + "</button>";
          })
          .join("");

        return (
          '<div class="quiz-item" id="quiz-box-' + esc(q.id) + '">' +
          '  <div class="quiz-question">Q' + (qIdx + 1) + ". " + esc(q.question) + "</div>" +
          '  <div class="quiz-options">' + optsHtml + "</div>" +
          (hasAnswered
            ? '<div class="quiz-explanation"><strong>' + (savedAns === q.answer ? "✅ 答對了！" : "❌ 再想一下：") + "</strong>" + esc(q.explanation) + "</div>"
            : '<div class="quiz-explanation" style="display:none;"></div>') +
          "</div>"
        );
      })
      .join("");

    var hasLabs = (ch.interactiveIds || []).length > 0;

    container.innerHTML =
      '<div class="page-header">' +
      '  <div class="eyebrow" style="background:' + stage.bg + ";color:" + stage.color + ';">' + esc(stage.title) + " · Ch " + esc(ch.num) + "</div>" +
      "  <h1>" + esc(ch.title) + "</h1>" +
      '  <p class="lead-text">' + esc(ch.subtitle) + "</p>" +
      "</div>" +
      '<div class="section-pills">' +
      '  <button class="section-pill" data-jump="sec-analogy">💡 白話與比喻</button>' +
      '  <button class="section-pill" data-jump="sec-concepts">📘 核心觀念</button>' +
      (hasLabs ? '<button class="section-pill" data-jump="sec-labs">🧪 互動實驗室</button>' : "") +
      '  <button class="section-pill" data-jump="sec-r">💻 R 語法速查</button>' +
      '  <button class="section-pill" data-jump="sec-ai">🤖 AI 連結與避坑</button>' +
      '  <button class="section-pill" data-jump="sec-quiz">📝 隨堂測驗</button>' +
      '  <button class="section-pill" data-jump="sec-notes">✍️ 我的筆記</button>' +
      "</div>" +
      '<section id="sec-analogy">' +
      '  <div class="callout callout-teal">' +
      '    <div class="callout-title">🎯 一句話掌握本章</div>' +
      '    <div style="font-size:15.5px;font-weight:600;">' + esc(ch.oneLiner) + "</div>" +
      "  </div>" +
      '  <div class="callout callout-amber">' +
      '    <div class="callout-title">☕ 企管生活比喻：' + esc(ch.mbaAnalogy ? ch.mbaAnalogy.title : "") + "</div>" +
      '    <div style="font-size:14.5px;">' + esc(ch.mbaAnalogy ? ch.mbaAnalogy.story : "") + "</div>" +
      "  </div>" +
      "</section>" +
      '<section id="sec-concepts" class="card">' +
      "  <h2>核心觀念拆解</h2>" +
      conceptsHtml +
      "</section>" +
      (hasLabs ? '<section id="sec-labs">' + labPlaceholders + "</section>" : "") +
      '<section id="sec-r" class="card">' +
      "  <h2>R 語言實戰速查</h2>" +
      (rHtml || '<div class="muted-text">本章節暫無 R 程式碼範例。</div>') +
      "</section>" +
      '<section id="sec-ai">' +
      (ch.aiLink
        ? '<div class="callout callout-violet">' +
          '  <div class="callout-title">🤖 統計與 AI / ML 的橋樑：' + esc(ch.aiLink.title) + "</div>" +
          '  <div style="font-size:14px;margin-bottom:6px;"><strong>傳統統計：</strong>' + esc(ch.aiLink.statsConcept) + " &nbsp;⇄&nbsp; <strong>現代 AI：</strong>" + esc(ch.aiLink.aiConcept) + "</div>" +
          '  <div style="font-size:14.5px;">' + esc(ch.aiLink.explanation) + "</div>" +
          "</div>"
        : "") +
      '  <div class="card">' +
      "    <h2>⚠️ 企管人最常踩的坑</h2>" +
      (pitfallsHtml || '<div class="muted-text">無特殊提醒。</div>') +
      "  </div>" +
      "</section>" +
      '<section id="sec-quiz" class="card">' +
      "  <h2>隨堂檢核（立即對答案）</h2>" +
      (quizHtml || '<div class="muted-text">本章無測驗題。</div>') +
      "</section>" +
      '<section id="sec-notes" class="card">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">' +
      '    <h2 style="margin:0;">✍️ 我的本章筆記（自動儲存在瀏覽器）</h2>' +
      '    <span id="note-saved-badge" class="muted-text" style="font-size:12.5px;">自動儲存中</span>' +
      "  </div>" +
      '  <textarea id="chapter-note-input" class="note-textarea" rows="4" placeholder="記下老師課堂強調的重點、你的 R 實作心得或疑問...">' + esc(state.notes[ch.id] || "") + "</textarea>" +
      "</section>" +
      '<div class="chapter-footer-nav">' +
      '  <div>' + (prevCh ? '<a href="#' + esc(prevCh.id) + '" class="btn btn-secondary">← 上一章：Ch ' + esc(prevCh.num) + "</a>" : '<a href="#map" class="btn btn-secondary">← 回到學習地圖</a>') + "</div>" +
      '  <button id="toggle-complete-btn" class="btn ' + (isDone ? "btn-teal" : "btn-primary") + '">' + (isDone ? "✅ 已學會本章（點擊取消）" : "☑️ 標記本章已學會") + "</button>" +
      '  <div>' + (nextCh ? '<a href="#' + esc(nextCh.id) + '" class="btn btn-secondary">下一章：Ch ' + esc(nextCh.num) + " →</a>" : '<a href="#ai-bridge" class="btn btn-secondary">查看 AI 對照總表 →</a>') + "</div>" +
      "</div>";

    // Mount strictly scoped interactive labs for THIS chapter only
    (ch.interactiveIds || []).forEach(function (lid) {
      var mountEl = document.getElementById("lab-mount-" + lid);
      var renderer = window.CM512.labs[lid];
      if (mountEl && typeof renderer === "function") {
        renderer(mountEl);
      }
    });

    // Section smooth jump
    container.querySelectorAll(".section-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-jump"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Copy R snippet
    container.querySelectorAll(".copy-r-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rItem = ch.rCheatsheet[parseInt(btn.getAttribute("data-ridx"), 10)];
        if (rItem && navigator.clipboard) {
          navigator.clipboard.writeText(rItem.code).then(function () {
            btn.textContent = "✅ 已複製";
            setTimeout(function () { btn.textContent = "📋 複製語法"; }, 1400);
          });
        }
      });
    });

    // Quiz interaction
    container.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-qid");
        var oidx = parseInt(btn.getAttribute("data-oidx"), 10);
        var qObj = (ch.quizzes || []).find(function (qq) { return qq.id === qid; });
        if (!qObj) return;

        state.quizAnswers[qid] = oidx;
        saveState();

        var box = document.getElementById("quiz-box-" + qid);
        box.querySelectorAll(".quiz-opt").forEach(function (ob, i) {
          ob.classList.remove("correct", "incorrect");
          if (i === qObj.answer) ob.classList.add("correct");
          else if (i === oidx) ob.classList.add("incorrect");
        });
        var expEl = box.querySelector(".quiz-explanation");
        expEl.style.display = "block";
        expEl.innerHTML = "<strong>" + (oidx === qObj.answer ? "✅ 答對了！" : "❌ 再想一下：") + "</strong>" + esc(qObj.explanation);
      });
    });

    // Notes autosave
    var noteEl = document.getElementById("chapter-note-input");
    noteEl.addEventListener("input", function () {
      state.notes[ch.id] = noteEl.value;
      saveState();
      var badge = document.getElementById("note-saved-badge");
      badge.textContent = "已儲存 (" + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + ")";
    });

    // Mark complete toggle
    document.getElementById("toggle-complete-btn").addEventListener("click", function () {
      if (state.completed[ch.id]) delete state.completed[ch.id];
      else state.completed[ch.id] = true;
      saveState();
      renderSidebar();
      renderChapterView(container, ch.id);
    });
  }

  // =========================================================================
  // Router & Mobile Drawer & Utility Modal
  // =========================================================================
  function getCurrentRoute() {
    var h = window.location.hash.replace(/^#/, "").trim();
    return h || "map";
  }

  function renderRoute() {
    var route = getCurrentRoute();
    var root = document.getElementById("view-root");
    highlightActiveNav();
    closeMobileDrawer();

    if (route === "map") {
      window.CM512.renderMapView(root, state, helpers);
    } else if (route === "ai-bridge") {
      renderAiBridgeView(root);
    } else if (route === "glossary") {
      renderGlossaryView(root);
    } else {
      renderChapterView(root, route);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function openMobileDrawer() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("drawer-overlay").classList.add("active");
  }

  function closeMobileDrawer() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("drawer-overlay").classList.remove("active");
  }

  function downloadFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function initUtilityModal() {
    var modal = document.getElementById("utility-modal");
    document.getElementById("open-utility-btn").addEventListener("click", function () {
      document.getElementById("import-feedback").textContent = "";
      modal.hidden = false;
    });
    document.getElementById("close-modal-btn").addEventListener("click", function () {
      modal.hidden = true;
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.hidden = true;
    });

    document.getElementById("export-md-btn").addEventListener("click", function () {
      var chapters = getAllChapters();
      var lines = ["# CM512 智慧商業分析實務｜我的學習筆記", ""];
      chapters.forEach(function (ch) {
        var mark = state.completed[ch.id] ? "✅ 已完成" : "⬜ 未完成";
        lines.push("## Ch " + ch.num + "：" + ch.title + " (" + mark + ")");
        lines.push("- **一句話重點**：" + ch.oneLiner);
        if (state.notes[ch.id] && state.notes[ch.id].trim()) {
          lines.push("\n### 個人筆記\n" + state.notes[ch.id].trim());
        }
        lines.push("");
      });
      downloadFile("CM512_我的學習筆記.md", lines.join("\n"), "text/markdown;charset=utf-8");
    });

    document.getElementById("reset-progress-btn").addEventListener("click", function () {
      if (window.confirm("確定要清除所有章節完成打勾與測驗作答紀錄嗎？（筆記與自訂章節會保留）")) {
        state.completed = {};
        state.quizAnswers = {};
        saveState();
        renderSidebar();
        renderRoute();
        modal.hidden = true;
      }
    });

    document.getElementById("download-template-btn").addEventListener("click", function () {
      var tpl = {
        id: "ch-12",
        num: "12",
        stageId: "stage-4",
        title: "決策樹與隨機森林：非線性分類進階",
        subtitle: "UNIT 12｜從單一邏輯直線走向像流程圖一樣的決策規則",
        oneLiner: "決策樹就像玩「二十個問題」，透過層層切分條件找出高風險或高價值客群。",
        mbaAnalogy: {
          title: "銀行專員的審核流程圖",
          story: "第一關先問年收入是否大於 60 萬，再問有沒有遲繳紀錄……這就是決策樹。"
        },
        coreConcepts: [
          {
            title: "1. 決策樹 (CART) 與邏輯式迴歸的差別",
            summary: "不假設變數與結果一定是直線或 S 型關係，直接用門檻切出區塊。",
            bullets: ["優點：規則非常容易向高層主管解釋。", "注意：樹長太深一樣會 Overfitting，需要剪枝。"]
          }
        ],
        interactiveIds: [],
        rCheatsheet: [
          { label: "建立 CART 決策樹", code: "library(rpart)\ntree1 = rpart(PoorCare ~ ., data = TR, method = \"class\")", note: "method = \"class\" 代表做分類樹。" }
        ],
        aiLink: {
          title: "決策樹 → 隨機森林 (Random Forest) → XGBoost",
          statsConcept: "單顆決策樹 CART",
          aiConcept: "Ensemble Learning（集成學習）",
          explanation: "把幾百棵決策樹組隊投票，就是表格資料比賽最強的隨機森林與 XGBoost！"
        },
        pitfalls: [
          { wrong: "沒設複雜度參數 cp 就讓樹無限分枝。", right: "會造成嚴重過度適配，測試集準確率下降。" }
        ],
        quizzes: [
          {
            id: "q11-1",
            question: "為什麼決策樹特別適合向非技術背景的企管主管報告？",
            options: ["因為它能直接印出類似 if-else 的商業規則流程圖", "因為它不需要資料", "因為它只會算平均數", "因為它不能處理類別資料"],
            answer: 0,
            explanation: "樹狀結構的條件規則貼近人類商業決策習慣。"
          }
        ]
      };
      downloadFile("chapter-template.json", JSON.stringify(tpl, null, 2), "application/json;charset=utf-8");
    });

    document.getElementById("import-chapter-btn").addEventListener("click", function () {
      var fb = document.getElementById("import-feedback");
      try {
        var obj = JSON.parse(document.getElementById("custom-chapter-input").value);
        if (!obj.id || !obj.title) throw new Error("JSON 必須包含 id 與 title 欄位");
        if (!obj.stageId) obj.stageId = "stage-4";
        if (!obj.num) obj.num = "++";
        state.customChapters = (state.customChapters || []).filter(function (c) { return c.id !== obj.id; });
        state.customChapters.push(obj);
        saveState();
        renderSidebar();
        fb.style.color = "#0F766E";
        fb.textContent = "✅ 已成功匯入「" + obj.title + "」！已加入左側選單。";
        window.location.hash = "#" + obj.id;
      } catch (err) {
        fb.style.color = "#BE123C";
        fb.textContent = "❌ 匯入失敗：" + err.message;
      }
    });

    document.getElementById("clear-custom-btn").addEventListener("click", function () {
      state.customChapters = [];
      saveState();
      renderSidebar();
      document.getElementById("import-feedback").textContent = "已清除所有自訂章節。";
      window.location.hash = "#map";
    });
  }

  // =========================================================================
  // Boot
  // =========================================================================
  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("menu-toggle").addEventListener("click", openMobileDrawer);
    document.getElementById("drawer-overlay").addEventListener("click", closeMobileDrawer);
    initUtilityModal();
    renderSidebar();
    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  });
})();
