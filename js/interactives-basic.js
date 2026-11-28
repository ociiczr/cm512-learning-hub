(function () {
  var labs = window.CM512.labs;

  // =========================================================================
  // Ch 01: Business Expected Value Calculator (sum(p * v))
  // =========================================================================
  labs["ch01-ev"] = function (el) {
    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 01 互動實驗室</span><h3>商業決策期望值計算機（向量運算 sum(p * v)）</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">延續第一單元經典範例：拖動三種市場情境的發生機率與損益，體會為什麼 R 只需要一行 <code>sum(p * v)</code> 就能幫經理人算期望值。</p>' +
      '  <div class="lab-controls">' +
      '    <div class="grid-3">' +
      '      <div><div class="slider-label"><span>情境 A（大賣）機率</span><span class="val" id="ev-p1-v">0.50</span></div><input type="range" id="ev-p1" min="0" max="1" step="0.05" value="0.5"><div class="slider-label" style="margin-top:8px;"><span>情境 A 損益 (萬)</span><span class="val" id="ev-v1-v">50</span></div><input type="range" id="ev-v1" min="-150" max="150" step="10" value="50"></div>' +
      '      <div><div class="slider-label"><span>情境 B（滯銷）機率</span><span class="val" id="ev-p2-v">0.30</span></div><input type="range" id="ev-p2" min="0" max="1" step="0.05" value="0.3"><div class="slider-label" style="margin-top:8px;"><span>情境 B 損益 (萬)</span><span class="val" id="ev-v2-v">-100</span></div><input type="range" id="ev-v2" min="-150" max="150" step="10" value="-100"></div>' +
      '      <div><div class="slider-label"><span>情境 C（持平）機率</span><span class="val" id="ev-p3-v">0.20</span></div><input type="range" id="ev-p3" min="0" max="1" step="0.05" value="0.2"><div class="slider-label" style="margin-top:8px;"><span>情境 C 損益 (萬)</span><span class="val" id="ev-v3-v">80</span></div><input type="range" id="ev-v3" min="-150" max="150" step="10" value="80"></div>' +
      "    </div>" +
      "  </div>" +
      '  <div id="ev-output"></div>' +
      "</div>";

    function update() {
      var p1 = parseFloat(el.querySelector("#ev-p1").value);
      var p2 = parseFloat(el.querySelector("#ev-p2").value);
      var p3 = parseFloat(el.querySelector("#ev-p3").value);
      var v1 = parseFloat(el.querySelector("#ev-v1").value);
      var v2 = parseFloat(el.querySelector("#ev-v2").value);
      var v3 = parseFloat(el.querySelector("#ev-v3").value);

      el.querySelector("#ev-p1-v").textContent = p1.toFixed(2);
      el.querySelector("#ev-p2-v").textContent = p2.toFixed(2);
      el.querySelector("#ev-p3-v").textContent = p3.toFixed(2);
      el.querySelector("#ev-v1-v").textContent = v1;
      el.querySelector("#ev-v2-v").textContent = v2;
      el.querySelector("#ev-v3-v").textContent = v3;

      var pSum = p1 + p2 + p3;
      var warn = Math.abs(pSum - 1) > 0.001;
      var ev = p1 * v1 + p2 * v2 + p3 * v3;
      var normEv = pSum > 0 ? ev / pSum : 0;

      el.querySelector("#ev-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">機率總和</div><div class="kpi-value" style="color:' + (warn ? "#BE123C" : "#0F766E") + ';">' + pSum.toFixed(2) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">期望值 sum(p * v)</div><div class="kpi-value" style="color:' + (ev >= 0 ? "#0F766E" : "#BE123C") + ';">' + ev.toFixed(1) + " 萬</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">商業建議</div><div class="kpi-value" style="font-size:14px;">' + (warn ? "⚠️ 請讓三機率相加 = 1" : ev > 0 ? "✅ 期望獲利為正，可投資" : "⛔ 期望值為負，建議喊卡") + "</div></div>" +
        "</div>" +
        (warn ? '<div style="font-size:13px;color:#B45309;margin-bottom:8px;">提示：目前三種情境機率相加為 ' + pSum.toFixed(2) + "（正規化後期望值為 " + normEv.toFixed(1) + " 萬），真實決策中總機率應剛好為 1.00。</div>" : "") +
        '<pre class="code-block">p = c(' + p1.toFixed(2) + ", " + p2.toFixed(2) + ", " + p3.toFixed(2) + ")\nv = c(" + v1 + ", " + v2 + ", " + v3 + ")\nsum(p * v)  # => " + ev.toFixed(2) + "</pre>";
    }

    el.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", update);
    });
    update();
  };

  // =========================================================================
  // Ch 02: Comics Dataset Indexing & table() Sandbox
  // =========================================================================
  labs["ch02-index"] = function (el) {
    var comics = [
      { name: "Spider-Man", sex: "Male", align: "Good", eye: "Hazel", appearances: 4043 },
      { name: "Batman", sex: "Male", align: "Good", eye: "Blue", appearances: 3093 },
      { name: "Captain America", sex: "Male", align: "Good", eye: "Blue", appearances: 3360 },
      { name: "Wonder Woman", sex: "Female", align: "Good", eye: "Blue", appearances: 1231 },
      { name: "Black Widow", sex: "Female", align: "Good", eye: "Green", appearances: 1112 },
      { name: "Joker", sex: "Male", align: "Bad", eye: "Green", appearances: 517 },
      { name: "Harley Quinn", sex: "Female", align: "Bad", eye: "Blue", appearances: 390 },
      { name: "Magneto", sex: "Male", align: "Bad", eye: "Gray", appearances: 1120 }
    ];

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 02 互動實驗室</span><h3>漫畫人物資料框索引 [列, 欄] 與 table() 沙盒</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">體驗 Unit 02D 漫畫角色資料集：切換篩選條件，觀察表格哪些「列」被選中，以及 R 的邏輯索引怎麼寫。</p>' +
      '  <div class="lab-controls">' +
      '    <div class="grid-3">' +
      '      <div><label style="font-size:13px;font-weight:700;">陣營 (align)</label><select id="idx-align" class="search-input" style="margin:4px 0 0;padding:6px 10px;"><option value="ALL">全部陣營</option><option value="Good">Good (正派)</option><option value="Bad">Bad (反派)</option></select></div>' +
      '      <div><label style="font-size:13px;font-weight:700;">性別 (sex)</label><select id="idx-sex" class="search-input" style="margin:4px 0 0;padding:6px 10px;"><option value="ALL">全部性別</option><option value="Male">Male</option><option value="Female">Female</option></select></div>' +
      '      <div><label style="font-size:13px;font-weight:700;">最低出場次數 (&gt;=)</label><select id="idx-app" class="search-input" style="margin:4px 0 0;padding:6px 10px;"><option value="0">0 次（全部）</option><option value="1000">1,000 次以上</option><option value="3000">3,000 次以上</option></select></div>' +
      "    </div>" +
      "  </div>" +
      '  <div id="idx-output"></div>' +
      "</div>";

    function update() {
      var align = el.querySelector("#idx-align").value;
      var sex = el.querySelector("#idx-sex").value;
      var minApp = parseInt(el.querySelector("#idx-app").value, 10);

      var conds = [];
      if (align !== "ALL") conds.push('D$align == "' + align + '"');
      if (sex !== "ALL") conds.push('D$sex == "' + sex + '"');
      if (minApp > 0) conds.push("D$appearances >= " + minApp);

      var rCode = conds.length ? "D[ " + conds.join(" & ") + ", ]" : "D  # 不加條件，顯示全部 8 筆";

      var matched = comics.filter(function (c) {
        return (align === "ALL" || c.align === align) && (sex === "ALL" || c.sex === sex) && c.appearances >= minApp;
      });

      var avgApp = matched.length ? Math.round(matched.reduce(function (s, c) { return s + c.appearances; }, 0) / matched.length) : 0;

      var rowsHtml = comics
        .map(function (c) {
          var ok = (align === "ALL" || c.align === align) && (sex === "ALL" || c.sex === sex) && c.appearances >= minApp;
          return (
            '<tr class="' + (ok ? "row-highlight" : "") + '" style="' + (ok ? "" : "opacity:0.42;") + '">' +
            "<td>" + (ok ? "✅" : "—") + "</td>" +
            "<td>" + c.name + "</td><td>" + c.sex + "</td><td>" + c.align + "</td><td>" + c.eye + "</td><td>" + c.appearances + "</td>" +
            "</tr>"
          );
        })
        .join("");

      el.querySelector("#idx-output").innerHTML =
        '<pre class="code-block" style="margin-bottom:10px;">' + rCode + "</pre>" +
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">符合筆數 nrow()</div><div class="kpi-value">' + matched.length + " / 8</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">平均出場次數</div><div class="kpi-value">' + avgApp + "</div></div>" +
        "</div>" +
        '<div style="overflow-x:auto;"><table class="data-table"><thead><tr><th>選中</th><th>name</th><th>sex</th><th>align</th><th>eye</th><th>appearances</th></tr></thead><tbody>' +
        rowsHtml +
        "</tbody></table></div>";
    }

    el.querySelectorAll("select").forEach(function (s) {
      s.addEventListener("change", update);
    });
    update();
  };

  // =========================================================================
  // Ch 03: Digital Detective Heatmap & Stock Trend Switcher
  // =========================================================================
  labs["ch03-heatmap"] = function (el) {
    var days = ["週一", "週二", "週三", "週四", "週五", "週六", "週日"];
    var slots = ["00-04", "04-08", "08-12", "12-16", "16-20", "20-24"];
    // Simulated crime / store traffic counts (7 days x 6 slots)
    var theftData = [
      [18, 12, 35, 48, 62, 54],
      [15, 11, 38, 50, 58, 49],
      [16, 13, 36, 52, 65, 51],
      [20, 14, 40, 55, 68, 60],
      [25, 15, 44, 62, 85, 92],
      [42, 18, 39, 58, 76, 88],
      [38, 16, 30, 45, 64, 52]
    ];
    var retailData = [
      [2, 8, 42, 55, 78, 40],
      [2, 9, 44, 53, 75, 38],
      [3, 8, 46, 58, 82, 42],
      [3, 9, 48, 60, 84, 46],
      [5, 10, 52, 68, 95, 74],
      [8, 14, 65, 89, 98, 82],
      [6, 12, 60, 85, 86, 50]
    ];
    var currentMode = "theft";

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 03 互動實驗室</span><h3>數位偵探熱圖 (Heatmap)：從時間紀錄抓出異常熱點</h3></div>' +
      '    <div class="btn-row"><button id="hm-theft" class="btn btn-sm btn-primary">AS3-1 竊盜時段熱圖</button><button id="hm-retail" class="btn btn-sm btn-secondary">超商來客尖峰熱圖</button></div>' +
      "  </div>" +
      '  <p class="muted-text" style="margin-top:0;">點擊或滑鼠移過下方任一格，觀察 <code>table(星期, 時段)</code> 轉成顏色深淺後，如何一秒看出高峰時段。</p>' +
      '  <div id="hm-svg-wrap" class="svg-wrap"></div>' +
      '  <div id="hm-hover-info" class="callout callout-teal" style="margin-top:12px;margin-bottom:0;">將滑鼠移到任一熱圖色塊上，查看該時段詳細數據與管理解讀。</div>' +
      "</div>";

    function draw() {
      var matrix = currentMode === "theft" ? theftData : retailData;
      var maxVal = currentMode === "theft" ? 95 : 100;
      var cellW = 86, cellH = 34, ox = 72, oy = 36;
      var w = ox + slots.length * cellW + 20;
      var h = oy + days.length * cellH + 24;

      var cells = [];
      slots.forEach(function (sl, j) {
        cells.push('<text x="' + (ox + j * cellW + cellW / 2) + '" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A5F">' + sl + "</text>");
      });

      days.forEach(function (d, i) {
        cells.push('<text x="' + (ox - 10) + '" y="' + (oy + i * cellH + 22) + '" text-anchor="end" font-size="12.5" font-weight="700" fill="#1E293B">' + d + "</text>");
        slots.forEach(function (sl, j) {
          var val = matrix[i][j];
          var ratio = val / maxVal;
          // Interpolate cream -> amber -> coral/navy
          var fill = currentMode === "theft"
            ? "rgba(190, 18, 60, " + (0.1 + ratio * 0.85).toFixed(2) + ")"
            : "rgba(15, 118, 110, " + (0.1 + ratio * 0.85).toFixed(2) + ")";
          var textColor = ratio > 0.55 ? "#FFFFFF" : "#1E293B";
          cells.push(
            '<g class="hm-cell" data-d="' + d + '" data-s="' + sl + '" data-v="' + val + '" style="cursor:pointer;">' +
            '<rect x="' + (ox + j * cellW + 2) + '" y="' + (oy + i * cellH + 2) + '" width="' + (cellW - 4) + '" height="' + (cellH - 4) + '" rx="4" fill="' + fill + '" stroke="#E2E8F0"/>' +
            '<text x="' + (ox + j * cellW + cellW / 2) + '" y="' + (oy + i * cellH + 21) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + textColor + '">' + val + "</text>" +
            "</g>"
          );
        });
      });

      el.querySelector("#hm-svg-wrap").innerHTML = '<svg viewBox="0 0 ' + w + " " + h + '">' + cells.join("") + "</svg>";
      el.querySelectorAll(".hm-cell").forEach(function (g) {
        g.addEventListener("mouseenter", function () {
          var d = g.getAttribute("data-d"), s = g.getAttribute("data-s"), v = parseInt(g.getAttribute("data-v"), 10);
          var tag = v >= 75 ? "🔥 極高熱區（建議加派人力／巡邏）" : v <= 20 ? "🌙 低峰時段（可安排補貨或精簡人力）" : "📊 一般常態時段";
          el.querySelector("#hm-hover-info").innerHTML =
            "<strong>" + d + " " + s + " 點</strong>：事件／來客數 = <strong>" + v + "</strong> ｜ " + tag;
        });
      });
    }

    el.querySelector("#hm-theft").addEventListener("click", function () {
      currentMode = "theft";
      el.querySelector("#hm-theft").className = "btn btn-sm btn-primary";
      el.querySelector("#hm-retail").className = "btn btn-sm btn-secondary";
      draw();
    });
    el.querySelector("#hm-retail").addEventListener("click", function () {
      currentMode = "retail";
      el.querySelector("#hm-retail").className = "btn btn-sm btn-primary";
      el.querySelector("#hm-theft").className = "btn btn-sm btn-secondary";
      draw();
    });
    draw();
  };

  // =========================================================================
  // Ch 04: dplyr Pipeline Simulator
  // =========================================================================
  labs["ch04-dplyr"] = function (el) {
    var pos = [
      { date: "01/02", cust: "C001", prod: "鮮奶", qty: 2, cost: 120, price: 180 },
      { date: "01/02", cust: "C001", prod: "吐司", qty: 1, cost: 35, price: 55 },
      { date: "01/15", cust: "C001", prod: "咖啡豆", qty: 1, cost: 280, price: 450 },
      { date: "01/05", cust: "C002", prod: "泡麵", qty: 3, cost: 60, price: 90 },
      { date: "01/09", cust: "C002", prod: "啤酒", qty: 1, cost: 80, price: 110 },
      { date: "01/11", cust: "C003", prod: "牛排", qty: 2, cost: 500, price: 780 },
      { date: "01/11", cust: "C003", prod: "紅酒", qty: 1, cost: 400, price: 650 },
      { date: "01/20", cust: "C003", prod: "起司", qty: 1, cost: 150, price: 240 }
    ];

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 04 互動實驗室</span><h3>dplyr 流水線模擬器：把「商品明細」變成「顧客分析表」</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">依序勾選下列步驟，親自看看 8 筆雜亂的 POS 結帳明細如何一步步被壓縮成 3 位顧客的獲利排行榜！</p>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row">' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="dp-filter" /> 1. filter(price >= 100)</label>' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="dp-mutate" checked /> 2. mutate(profit = price - cost)</label>' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="dp-group" checked /> 3. group_by(cust) + summarise()</label>' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="dp-arrange" checked /> 4. arrange(desc(total_rev))</label>' +
      "    </div>" +
      "  </div>" +
      '  <div id="dp-output"></div>' +
      "</div>";

    function update() {
      var useFilter = el.querySelector("#dp-filter").checked;
      var useMutate = el.querySelector("#dp-mutate").checked;
      var useGroup = el.querySelector("#dp-group").checked;
      var useArrange = el.querySelector("#dp-arrange").checked;

      var rows = pos.slice();
      var codeLines = ["POS"];
      if (useFilter) {
        rows = rows.filter(function (r) { return r.price >= 100; });
        codeLines.push("  filter(price >= 100)");
      }
      if (useMutate) {
        rows = rows.map(function (r) {
          return Object.assign({}, r, { profit: r.price - r.cost });
        });
        codeLines.push("  mutate(profit = price - cost)");
      }

      var tableHtml = "";
      if (useGroup) {
        var map = {};
        rows.forEach(function (r) {
          if (!map[r.cust]) map[r.cust] = { cust: r.cust, items: 0, dates: {}, total_rev: 0, total_profit: 0 };
          map[r.cust].items += 1;
          map[r.cust].dates[r.date] = true;
          map[r.cust].total_rev += r.price;
          if (useMutate) map[r.cust].total_profit += r.profit;
        });
        var grouped = Object.keys(map).map(function (k) {
          var g = map[k];
          return {
            cust: g.cust,
            visits: Object.keys(g.dates).length,
            items: g.items,
            total_rev: g.total_rev,
            total_profit: useMutate ? g.total_profit : "（需勾步驟2）"
          };
        });
        codeLines.push(
          "  group_by(cust) %>%\n  summarise(visits = n_distinct(date), items = n(), total_rev = sum(price)" +
          (useMutate ? ", total_profit = sum(profit))" : ")")
        );
        if (useArrange) {
          grouped.sort(function (a, b) { return b.total_rev - a.total_rev; });
          codeLines.push("  arrange(desc(total_rev))");
        }
        tableHtml =
          '<table class="data-table"><thead><tr><th>cust（分析對象）</th><th>visits (來店天數)</th><th>items (明細筆數)</th><th>total_rev (總消費)</th><th>total_profit (總毛利)</th></tr></thead><tbody>' +
          grouped.map(function (g) {
            return "<tr><td><strong>" + g.cust + "</strong></td><td>" + g.visits + "</td><td>" + g.items + "</td><td>$" + g.total_rev + "</td><td>" + (typeof g.total_profit === "number" ? "$" + g.total_profit : g.total_profit) + "</td></tr>";
          }).join("") +
          "</tbody></table>";
      } else {
        if (useArrange) {
          rows.sort(function (a, b) { return b.price - a.price; });
          codeLines.push("  arrange(desc(price))");
        }
        tableHtml =
          '<table class="data-table"><thead><tr><th>date</th><th>cust</th><th>prod</th><th>qty</th><th>cost</th><th>price</th>' + (useMutate ? "<th>profit</th>" : "") + "</tr></thead><tbody>" +
          rows.map(function (r) {
            return "<tr><td>" + r.date + "</td><td>" + r.cust + "</td><td>" + r.prod + "</td><td>" + r.qty + "</td><td>$" + r.cost + "</td><td>$" + r.price + "</td>" + (useMutate ? "<td><strong>$" + r.profit + "</strong></td>" : "") + "</tr>";
          }).join("") +
          "</tbody></table>";
      }

      el.querySelector("#dp-output").innerHTML =
        '<pre class="code-block" style="margin-bottom:10px;">' + codeLines.join(" %>%\n") + "</pre>" +
        '<div style="font-size:13px;color:#475569;margin-bottom:8px;">目前表格列數：<strong>' +
        (useGroup ? Object.keys(rows.reduce(function (m, r) { m[r.cust] = 1; return m; }, {})).length + " 位顧客" : rows.length + " 筆交易明細") +
        "</strong></div>" +
        '<div style="overflow-x:auto;">' + tableHtml + "</div>";
    }

    el.querySelectorAll("input").forEach(function (inp) { inp.addEventListener("change", update); });
    update();
  };

  // =========================================================================
  // Ch 05A: ggplot2 Layer Builder
  // =========================================================================
  labs["ch05-ggplot"] = function (el) {
    var pts = [
      { v: 2, s: 420, seg: "一般客" }, { v: 3, s: 510, seg: "一般客" }, { v: 4, s: 590, seg: "一般客" },
      { v: 5, s: 640, seg: "一般客" }, { v: 6, s: 720, seg: "一般客" }, { v: 4, s: 680, seg: "一般客" },
      { v: 8, s: 1120, seg: "VIP" }, { v: 10, s: 1290, seg: "VIP" }, { v: 11, s: 1410, seg: "VIP" },
      { v: 12, s: 1490, seg: "VIP" }, { v: 14, s: 1680, seg: "VIP" }, { v: 9, s: 1220, seg: "VIP" }
    ];

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 05 互動實驗室 1</span><h3>ggplot2 圖層疊加體驗器（用 + 號一層層加上去）</h3></div></div>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row">' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="gg-pts" checked /> + geom_point() 散佈點</label>' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="gg-col" checked /> aes(color = segment) 依客群上色</label>' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="gg-smooth" /> + geom_smooth(method="lm") 趨勢線</label>' +
      "    </div>" +
      "  </div>" +
      '  <div id="gg-output"></div>' +
      "</div>";

    function update() {
      var showPts = el.querySelector("#gg-pts").checked;
      var useCol = el.querySelector("#gg-col").checked;
      var showLine = el.querySelector("#gg-smooth").checked;

      var code = 'ggplot(D, aes(x = visits, y = spend' + (useCol ? ", color = segment" : "") + "))";
      if (showPts) code += " +\n  geom_point(size = 3)";
      if (showLine) code += ' +\n  geom_smooth(method = "lm", se = FALSE)';

      var w = 560, h = 240, padL = 55, padB = 38, padT = 18, padR = 24;
      var pw = w - padL - padR, ph = h - padT - padB;
      function sx(x) { return padL + (x / 16) * pw; }
      function sy(y) { return padT + ph - (y / 1900) * ph; }

      var svgEls = [
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<text x="' + (padL + pw / 2) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="12" fill="#475569">來店次數 (visits)</text>',
        '<text x="16" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">消費金額 (spend)</text>'
      ];

      if (showPts) {
        pts.forEach(function (p) {
          var c = useCol ? (p.seg === "VIP" ? "#BE123C" : "#0F766E") : "#1E3A5F";
          svgEls.push('<circle cx="' + sx(p.v).toFixed(1) + '" cy="' + sy(p.s).toFixed(1) + '" r="5" fill="' + c + '" fill-opacity="0.85"/>');
        });
      }
      if (showLine) {
        if (useCol) {
          svgEls.push('<line x1="' + sx(2) + '" y1="' + sy(435) + '" x2="' + sx(6.5) + '" y2="' + sy(750) + '" stroke="#0F766E" stroke-width="2.5"/>');
          svgEls.push('<line x1="' + sx(7.5) + '" y1="' + sy(1080) + '" x2="' + sx(14.5) + '" y2="' + sy(1720) + '" stroke="#BE123C" stroke-width="2.5"/>');
        } else {
          svgEls.push('<line x1="' + sx(1.5) + '" y1="' + sy(350) + '" x2="' + sx(14.5) + '" y2="' + sy(1700) + '" stroke="#2563EB" stroke-width="2.5"/>');
        }
      }
      if (useCol) {
        svgEls.push('<circle cx="465" cy="28" r="4.5" fill="#0F766E"/><text x="475" y="32" font-size="11.5" fill="#1E293B">一般客</text>');
        svgEls.push('<circle cx="465" cy="46" r="4.5" fill="#BE123C"/><text x="475" y="50" font-size="11.5" fill="#1E293B">VIP</text>');
      }

      el.querySelector("#gg-output").innerHTML =
        '<pre class="code-block" style="margin-bottom:10px;">' + code + "</pre>" +
        '<div class="svg-wrap"><svg viewBox="0 0 ' + w + " " + h + '">' + svgEls.join("") + "</svg></div>";
    }

    el.querySelectorAll("input").forEach(function (inp) { inp.addEventListener("change", update); });
    update();
  };

  // =========================================================================
  // Ch 05B: Anscombe's Quartet Interactive Switcher
  // =========================================================================
  labs["ch05-anscombe"] = function (el) {
    var sets = {
      1: { name: "第 1 組：標準線性趨勢", note: "數據規律地沿直線上升，適合直接用線性模型。", pts: [[10,8.04],[8,6.95],[13,7.58],[9,8.81],[11,8.33],[14,9.96],[6,7.24],[4,4.26],[12,10.84],[7,4.82],[5,5.68]] },
      2: { name: "第 2 組：彎曲的拋物線", note: "其實是非線性曲線！硬用直線預測會在頭尾嚴重失準。", pts: [[10,9.14],[8,8.14],[13,8.74],[9,8.77],[11,9.26],[14,8.10],[6,6.13],[4,3.10],[12,9.13],[7,7.26],[5,4.74]] },
      3: { name: "第 3 組：被一顆離群值拉歪", note: "除了一顆極端高點 (13, 12.74) 以外原本是一條斜率更平的直線！", pts: [[10,7.46],[8,6.77],[13,12.74],[9,7.11],[11,7.81],[14,8.84],[6,6.08],[4,5.39],[12,8.15],[7,6.42],[5,5.73]] },
      4: { name: "第 4 組：全靠單一極端點撐場面", note: "幾乎所有點 X 都擠在 8，整條迴歸線完全被右側一顆 (19, 12.5) 控制。", pts: [[8,6.58],[8,5.76],[8,7.71],[8,8.84],[8,8.47],[8,7.04],[8,5.25],[19,12.50],[8,5.56],[8,7.91],[8,6.89]] }
    };
    var active = 1;

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 05 互動實驗室 2</span><h3>Anscombe 四重奏：為什麼一定要畫圖？</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">點選下方 4 組數據，注意看：它們的 <strong>X 平均 = 9.0、Y 平均 = 7.5、相關係數 r = 0.82</strong> 幾乎一模一樣，但圖形完全不同！</p>' +
      '  <div class="btn-row" style="margin-bottom:12px;">' +
      '    <button class="btn btn-sm btn-primary" data-set="1">Set 1 (正常)</button>' +
      '    <button class="btn btn-sm btn-secondary" data-set="2">Set 2 (曲線)</button>' +
      '    <button class="btn btn-sm btn-secondary" data-set="3">Set 3 (離群值)</button>' +
      '    <button class="btn btn-sm btn-secondary" data-set="4">Set 4 (極端點)</button>' +
      "  </div>" +
      '  <div id="ans-output"></div>' +
      "</div>";

    function render() {
      var d = sets[active];
      var w = 520, h = 210, padL = 45, padB = 30, padT = 16, padR = 20;
      var pw = w - padL - padR, ph = h - padT - padB;
      function sx(x) { return padL + ((x - 2) / 18) * pw; }
      function sy(y) { return padT + ph - ((y - 2) / 12) * ph; }

      var svgEls = [
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + sx(3) + '" y1="' + sy(3 + 0.5 * 3) + '" x2="' + sx(19) + '" y2="' + sy(3 + 0.5 * 19) + '" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,4"/>'
      ];
      d.pts.forEach(function (p) {
        svgEls.push('<circle cx="' + sx(p[0]).toFixed(1) + '" cy="' + sy(p[1]).toFixed(1) + '" r="5" fill="#BE123C"/>');
      });

      el.querySelector("#ans-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">X 平均 / Y 平均</div><div class="kpi-value">9.0 / 7.5</div></div>' +
        '  <div class="kpi-box"><div class="kpi-label">相關係數 r</div><div class="kpi-value">0.816</div></div>' +
        '  <div class="kpi-box"><div class="kpi-label">迴歸線方程式</div><div class="kpi-value" style="font-size:15px;">y = 3 + 0.5x</div></div>' +
        "</div>" +
        '<div class="svg-wrap"><svg viewBox="0 0 ' + w + " " + h + '">' + svgEls.join("") + "</svg></div>" +
        '<div class="callout callout-amber" style="margin-top:10px;margin-bottom:0;"><strong>' + d.name + "：</strong>" + d.note + "</div>";
    }

    el.querySelectorAll("button[data-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        active = parseInt(btn.getAttribute("data-set"), 10);
        el.querySelectorAll("button[data-set]").forEach(function (b) {
          b.className = parseInt(b.getAttribute("data-set"), 10) === active ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        render();
      });
    });
    render();
  };

  // =========================================================================
  // Ch 06: Counts vs Row/Col Conditional Proportions
  // =========================================================================
  labs["ch06-margin-cond"] = function (el) {
    var ages = ["25歲以下", "25-39歲", "40歲以上"];
    var cats = ["生鮮蔬果", "零食飲料", "日用百貨", "高價紅酒"];
    // Realistic counts where 25-39 is huge in volume, but 40+ has highest affinity for wine
    var counts = [
      [30, 120, 40, 10],   // sum = 200
      [250, 200, 220, 80], // sum = 750
      [90, 40, 60, 110]    // sum = 300
    ];
    var mode = "count"; // 'count' | 'row' | 'col'

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 06 互動實驗室</span><h3>數量 vs. 比例：三種視角看穿同一張交叉表</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">切換「絕對數量」、「列條件比例」與「欄條件比例」，觀察為什麼看絕對數量會以為 25-39 歲最愛買紅酒，但換成條件比例卻發現主力其實是 40 歲以上！</p>' +
      '  <div class="btn-row" style="margin-bottom:12px;">' +
      '    <button class="btn btn-sm btn-primary" data-m="count">1. 絕對數量 table(age, cat)</button>' +
      '    <button class="btn btn-sm btn-secondary" data-m="row">2. 列條件比例 prop.table(mx, 1)</button>' +
      '    <button class="btn btn-sm btn-secondary" data-m="col">3. 欄條件比例 prop.table(mx, 2)</button>' +
      "  </div>" +
      '  <div id="mc-output"></div>' +
      "</div>";

    function render() {
      var rowSums = counts.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
      var colSums = cats.map(function (_, j) { return counts.reduce(function (a, r) { return a + r[j]; }, 0); });

      var thead = "<tr><th>年齡 \\ 品類</th>" + cats.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "<th>列加總</th></tr>";
      var tbody = counts.map(function (row, i) {
        var cells = row.map(function (val, j) {
          var disp = "";
          var intensity = 0;
          if (mode === "count") {
            disp = val + " 筆";
            intensity = val / 250;
          } else if (mode === "row") {
            var rp = val / rowSums[i];
            disp = (rp * 100).toFixed(1) + "%";
            intensity = rp / 0.65;
          } else {
            var cp = val / colSums[j];
            disp = (cp * 100).toFixed(1) + "%";
            intensity = cp / 0.70;
          }
          var bg = "rgba(37, 99, 235, " + Math.min(0.85, 0.08 + intensity * 0.72).toFixed(2) + ")";
          var fg = intensity > 0.55 ? "#FFFFFF" : "#1E293B";
          return '<td style="background:' + bg + ";color:" + fg + ';font-weight:700;text-align:center;">' + disp + "</td>";
        }).join("");
        var rowTot = mode === "row" ? "100.0%" : rowSums[i] + " 筆";
        return "<tr><th>" + ages[i] + "</th>" + cells + '<td style="text-align:center;font-weight:700;">' + rowTot + "</td></tr>";
      }).join("");

      var insight =
        mode === "count"
          ? "👀 <strong>數量視角：</strong>25-39 歲人數最多 (750 筆)，幾乎每個品類都看起來銷量最大；若只看數量做行銷，容易把資源全丟給中間客群。"
          : mode === "row"
          ? "🎯 <strong>列條件比例（每列加總 100%）：</strong>比較各年齡層的「購物籃偏好」——25歲以下高達 60% 都在買零食飲料；40 歲以上則有 36.7% 預算花在高價紅酒。"
          : "🍷 <strong>欄條件比例（每欄加總 100%）：</strong>如果要為「高價紅酒」找目標客群，40 歲以上貢獻了 55% 的紅酒銷量（遠高於人數比），是最精準的推廣對象！";

      el.querySelector("#mc-output").innerHTML =
        '<div style="overflow-x:auto;"><table class="cm-table"><thead>' + thead + "</thead><tbody>" + tbody + "</tbody></table></div>" +
        '<div class="callout callout-teal" style="margin-top:12px;margin-bottom:0;">' + insight + "</div>";
    }

    el.querySelectorAll("button[data-m]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mode = btn.getAttribute("data-m");
        el.querySelectorAll("button[data-m]").forEach(function (b) {
          b.className = b.getAttribute("data-m") === mode ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        render();
      });
    });
    render();
  };
})();
