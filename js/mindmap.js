(function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.CM512.renderMapView = function (container, state, helpers) {
    var stages = window.CM512.stages;
    var chapters = helpers.getAllChapters();
    var workflowSteps = window.CM512.workflowSteps;

    var selectedId = state.mapSelectedChapter || "ch-11";
    var viewMode = state.mapMode || "mindmap"; // 'mindmap' | 'outline'

    var completedCount = chapters.filter(function (c) {
      return state.completed[c.id];
    }).length;

    var workflowHtml = workflowSteps
      .map(function (w) {
        return (
          '<div class="workflow-step">' +
          '<div class="workflow-step-num">' + esc(w.step) + "</div>" +
          '<div class="workflow-step-title">' + esc(w.title) + "</div>" +
          '<div class="workflow-step-desc">' + esc(w.desc) + "</div>" +
          "</div>"
        );
      })
      .join("");

    container.innerHTML =
      '<div class="page-header">' +
      '  <div class="eyebrow">第一次快速理解｜全課程鳥瞰</div>' +
      "  <h1>CM512 智慧商業分析實務｜課程學習地圖</h1>" +
      '  <p class="lead-text">卓雍然老師這門課的本質不是背 R 語法，而是學會「從原始資料整理 → 視覺探索 → 機率預測 → 商業決策」的完整思維。</p>' +
      "</div>" +
      '<div class="callout callout-teal">' +
      '  <div class="callout-title">👋 給統計底子比較弱的你：先別怕！</div>' +
      '  <div style="font-size:14.5px;">本網站將每個互動圖表<strong>嚴格收進對應章節</strong>，不在首頁塞滿複雜圖表。你可以先用下方「5 分鐘商業決策主線」看懂全貌，點選心智圖任何一章預覽重點，再直接進入最新的 <strong>Ch 11 從預測到決策</strong> 或從 <strong>Ch 01</strong> 循序漸進。</div>' +
      '  <div class="btn-row" style="margin-top:12px;">' +
      '    <a href="#ch-11" class="btn btn-primary btn-sm">直接學習：第 11 章 從預測到決策 →</a>' +
      '    <a href="#ch-10" class="btn btn-secondary btn-sm">複習第 10 章 邏輯式迴歸</a>' +
      '    <a href="#ch-01" class="btn btn-secondary btn-sm">從第 01 章從頭開始</a>' +
      '    <a href="#ai-bridge" class="btn btn-ghost btn-sm">看統計與 AI / ML 的連結</a>' +
      "  </div>" +
      "</div>" +
      '<div class="card">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
      '    <div><h2 style="margin:0;">5 分鐘看懂整門課在做什麼</h2><div class="muted-text">從一疊雜亂的交易明細，變成能幫企業多賺錢的決策</div></div>' +
      '    <span class="pill-badge">目前進度：' + completedCount + " / " + chapters.length + " 章</span>" +
      "  </div>" +
      '  <div class="workflow-strip">' + workflowHtml + "</div>" +
      "</div>" +
      '<div class="card">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
      '    <div><h2 style="margin:0;">課程結構導覽（點擊任一章節查看預覽）</h2><div class="muted-text">可自由切換「心智圖模式」或「四階段大綱模式」</div></div>' +
      '    <div class="btn-row">' +
      '      <button id="mode-mindmap-btn" class="btn btn-sm ' + (viewMode === "mindmap" ? "btn-primary" : "btn-secondary") + '">🧠 心智圖模式</button>' +
      '      <button id="mode-outline-btn" class="btn btn-sm ' + (viewMode === "outline" ? "btn-primary" : "btn-secondary") + '">📋 結構化大綱模式</button>' +
      "    </div>" +
      "  </div>" +
      '  <div id="map-visual-area"></div>' +
      '  <div id="map-preview-panel" style="margin-top:16px;"></div>' +
      "</div>";

    var visualArea = document.getElementById("map-visual-area");
    var previewPanel = document.getElementById("map-preview-panel");

    function renderPreview(chId) {
      var ch = chapters.find(function (c) { return c.id === chId; }) || chapters[0];
      var stage = stages.find(function (s) { return s.id === ch.stageId; }) || stages[0];
      var done = !!state.completed[ch.id];
      var labCount = (ch.interactiveIds || []).length;

      previewPanel.innerHTML =
        '<div style="border:1.5px solid ' + stage.color + ';border-radius:10px;padding:16px 18px;background:#FCFCFA;">' +
        '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">' +
        "    <div>" +
        '      <span class="pill-badge" style="background:' + stage.bg + ";color:" + stage.color + ';margin-bottom:6px;display:inline-block;">' + esc(stage.title) + "</span>" +
        '      <h3 style="margin:4px 0;font-size:18px;color:#1E3A5F;">Ch ' + esc(ch.num) + "｜" + esc(ch.title) + (done ? " ✅" : "") + "</h3>" +
        '      <div class="muted-text" style="margin-bottom:8px;">' + esc(ch.subtitle) + "</div>" +
        "    </div>" +
        '    <a href="#' + esc(ch.id) + '" class="btn btn-primary">進入本章學習 →</a>' +
        "  </div>" +
        '  <p style="margin:8px 0 10px;font-size:15px;"><strong>💡 一句話懂本章：</strong>' + esc(ch.oneLiner) + "</p>" +
        '  <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:13px;">' +
        '    <span class="pill-badge">🤖 AI 連結：' + esc(ch.aiLink ? ch.aiLink.aiConcept : "商業分析邏輯") + "</span>" +
        '    <span class="pill-badge">🧪 內含互動實驗室：' + labCount + " 個（進入該章即可操作）</span>" +
        '    <span class="pill-badge">📝 隨堂測驗：' + (ch.quizzes ? ch.quizzes.length : 0) + " 題</span>" +
        "  </div>" +
        "</div>";
    }

    function renderMindMap() {
      var stagePositions = [
        { id: "stage-1", x: 350, y: 78 },
        { id: "stage-2", x: 350, y: 205 },
        { id: "stage-3", x: 350, y: 332 },
        { id: "stage-4", x: 350, y: 455 }
      ];

      // Build chapter nodes layout dynamically per stage
      var lines = [];
      var stageNodes = [];
      var chNodes = [];

      var rootX = 95, rootY = 250;

      // Collect chapters per stage
      var chIndexMap = {};
      stages.forEach(function (st, sIdx) {
        var stChapters = chapters.filter(function (c) { return c.stageId === st.id; });
        var sp = stagePositions[sIdx] || { x: 350, y: 80 + sIdx * 115 };
        // Line root -> stage
        lines.push(
          '<path d="M ' + (rootX + 75) + " " + rootY +
          " C " + (rootX + 140) + " " + rootY + ", " + (sp.x - 100) + " " + sp.y + ", " + (sp.x - 85) + " " + sp.y +
          '" fill="none" stroke="' + st.color + '" stroke-width="2.2" stroke-opacity="0.45"/>'
        );

        stageNodes.push(
          '<g>' +
          '<rect x="' + (sp.x - 85) + '" y="' + (sp.y - 22) + '" width="170" height="44" rx="8" fill="' + st.bg + '" stroke="' + st.color + '" stroke-width="1.6"/>' +
          '<text x="' + sp.x + '" y="' + (sp.y - 3) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + st.color + '">' + esc(st.title.split("｜")[0]) + "</text>" +
          '<text x="' + sp.x + '" y="' + (sp.y + 13) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">' + esc(st.title.split("｜")[1] || "") + "</text>" +
          "</g>"
        );

        var count = stChapters.length;
        var spacing = count > 3 ? 38 : 40;
        var startY = sp.y - ((count - 1) * spacing) / 2;

        stChapters.forEach(function (ch, cIdx) {
          var cy = startY + cIdx * spacing;
          var cx = 640;
          var isSelected = ch.id === selectedId;
          var isDone = !!state.completed[ch.id];

          lines.push(
            '<path d="M ' + (sp.x + 85) + " " + sp.y +
            " C " + (sp.x + 125) + " " + sp.y + ", " + (cx - 145) + " " + cy + ", " + (cx - 115) + " " + cy +
            '" fill="none" stroke="' + (isSelected ? st.color : "#CBD5E1") + '" stroke-width="' + (isSelected ? "2.4" : "1.4") + '"/>'
          );

          var shortTitle = ch.title.split("：")[0];
          if (shortTitle.length > 13) shortTitle = shortTitle.slice(0, 12) + "…";

          chNodes.push(
            '<g class="mindmap-node" data-ch="' + esc(ch.id) + '">' +
            '<rect x="' + (cx - 115) + '" y="' + (cy - 15) + '" width="235" height="30" rx="6" ' +
            'fill="' + (isSelected ? st.color : "#FFFFFF") + '" ' +
            'stroke="' + (isSelected ? st.color : isDone ? "#10B981" : "#CBD5E1") + '" ' +
            'stroke-width="' + (isSelected ? "2" : "1.3") + '"/>' +
            '<text x="' + (cx - 102) + '" y="' + (cy + 4) + '" font-size="12" font-weight="700" fill="' + (isSelected ? "#FFFFFF" : st.color) + '">Ch ' + esc(ch.num) + "</text>" +
            '<text x="' + (cx - 56) + '" y="' + (cy + 4) + '" font-size="12.5" font-weight="600" fill="' + (isSelected ? "#FFFFFF" : "#1E293B") + '">' + esc(shortTitle) + "</text>" +
            (isDone ? '<text x="' + (cx + 106) + '" y="' + (cy + 4) + '" text-anchor="end" font-size="12" fill="' + (isSelected ? "#FFFFFF" : "#0F766E") + '">✓</text>' : "") +
            "</g>"
          );
          chIndexMap[ch.id] = true;
        });
      });

      var maxH = Math.max(540, 455 + 85);
      visualArea.innerHTML =
        '<div class="svg-wrap" style="background:#FCFBF9;">' +
        '<svg viewBox="0 0 800 ' + maxH + '" role="img" aria-label="CM512 課程心智圖">' +
        lines.join("") +
        '<g>' +
        '  <rect x="' + (rootX - 75) + '" y="' + (rootY - 34) + '" width="150" height="68" rx="12" fill="#1E3A5F"/>' +
        '  <text x="' + rootX + '" y="' + (rootY - 6) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#FFFFFF">CM512</text>' +
        '  <text x="' + rootX + '" y="' + (rootY + 14) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#DBEAFE">智慧商業分析</text>' +
        "</g>" +
        stageNodes.join("") +
        chNodes.join("") +
        "</svg>" +
        "</div>";

      visualArea.querySelectorAll(".mindmap-node").forEach(function (el) {
        el.addEventListener("click", function () {
          selectedId = el.getAttribute("data-ch");
          state.mapSelectedChapter = selectedId;
          renderMindMap();
          renderPreview(selectedId);
        });
      });
    }

    function renderOutline() {
      visualArea.innerHTML = stages
        .map(function (st) {
          var stChapters = chapters.filter(function (c) { return c.stageId === st.id; });
          var cards = stChapters
            .map(function (ch) {
              var isDone = !!state.completed[ch.id];
              var isSel = ch.id === selectedId;
              return (
                '<div class="chapter-mini-card" data-ch="' + esc(ch.id) + '" style="cursor:pointer;' + (isSel ? "border-color:" + st.color + ";background:#fff;" : "") + '">' +
                '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
                '    <span style="font-weight:700;font-size:13px;color:' + st.color + ';">Ch ' + esc(ch.num) + "</span>" +
                '    <span style="font-size:12px;color:#0F766E;font-weight:700;">' + (isDone ? "✓ 已完成" : "") + "</span>" +
                "  </div>" +
                '  <div style="font-weight:700;font-size:14.5px;margin-bottom:4px;">' + esc(ch.title.split("：")[0]) + "</div>" +
                '  <div style="font-size:12.5px;color:#475569;line-height:1.45;">' + esc(ch.oneLiner.slice(0, 48)) + "…</div>" +
                "</div>"
              );
            })
            .join("");

          return (
            '<div class="stage-card" style="border-left:4px solid ' + st.color + ';">' +
            '  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
            '    <h3 style="margin:0;color:' + st.color + ';">' + esc(st.title) + "</h3>" +
            '    <span class="muted-text" style="font-size:13px;">' + esc(st.goal) + "</span>" +
            "  </div>" +
            '  <div class="grid-3">' + cards + "</div>" +
            "</div>"
          );
        })
        .join("");

      visualArea.querySelectorAll(".chapter-mini-card").forEach(function (el) {
        el.addEventListener("click", function () {
          selectedId = el.getAttribute("data-ch");
          state.mapSelectedChapter = selectedId;
          renderOutline();
          renderPreview(selectedId);
        });
      });
    }

    if (viewMode === "mindmap") {
      renderMindMap();
    } else {
      renderOutline();
    }
    renderPreview(selectedId);

    document.getElementById("mode-mindmap-btn").addEventListener("click", function () {
      state.mapMode = "mindmap";
      window.CM512.renderMapView(container, state, helpers);
    });
    document.getElementById("mode-outline-btn").addEventListener("click", function () {
      state.mapMode = "outline";
      window.CM512.renderMapView(container, state, helpers);
    });
  };
})();
