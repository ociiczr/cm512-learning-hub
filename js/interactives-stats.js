(function () {
  var labs = window.CM512.labs;

  // Deterministic PRNG (Mulberry32)
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Standard Normal CDF approximation (Abramowitz & Stegun)
  function normCDF(z) {
    var sign = z < 0 ? -1 : 1;
    var x = Math.abs(z) / Math.sqrt(2);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return 0.5 * (1 + sign * y);
  }

  // =========================================================================
  // Ch 07A: K-Means Customer Clustering Lab
  // =========================================================================
  labs["ch07-cluster"] = function (el) {
    var rng = mulberry32(42);
    var rawPts = [];
    var centersSpec = [
      { cx: 3, cy: 420, n: 10 },
      { cx: 14, cy: 650, n: 10 },
      { cx: 16, cy: 1950, n: 9 },
      { cx: 5, cy: 1750, n: 7 }
    ];
    centersSpec.forEach(function (sp) {
      for (var i = 0; i < sp.n; i++) {
        var u1 = Math.max(1e-6, rng()), u2 = rng();
        var z1 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        var z2 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
        rawPts.push({
          x: Math.max(1, Math.min(22, sp.cx + z1 * 1.8)),
          y: Math.max(200, Math.min(2500, sp.cy + z2 * 180))
        });
      }
    });

    // Standardize for K-Means (exactly like scale() in R)
    var mx = rawPts.reduce(function (s, p) { return s + p.x; }, 0) / rawPts.length;
    var my = rawPts.reduce(function (s, p) { return s + p.y; }, 0) / rawPts.length;
    var sx = Math.sqrt(rawPts.reduce(function (s, p) { return s + Math.pow(p.x - mx, 2); }, 0) / rawPts.length);
    var sy = Math.sqrt(rawPts.reduce(function (s, p) { return s + Math.pow(p.y - my, 2); }, 0) / rawPts.length);
    var zPts = rawPts.map(function (p) { return { x: (p.x - mx) / sx, y: (p.y - my) / sy }; });

    var palette = ["#1E3A5F", "#0F766E", "#BE123C", "#B45309", "#6D28D9"];
    var currentK = 4;

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 07 互動實驗室 1</span><h3>顧客分群模擬器 (K-Means)：縮小群內差異、拉大群間差異</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">共有 36 位顧客，兩個特徵：「年購買次數」與「平均客單價」。切換群數 K，看演算法如何自動分群並算出每群中心點（★）——記住：「分完群，管理工作才開始！」</p>' +
      '  <div class="btn-row" style="margin-bottom:12px;">' +
      '    <button class="btn btn-sm btn-secondary" data-k="2">K = 2 群</button>' +
      '    <button class="btn btn-sm btn-secondary" data-k="3">K = 3 群</button>' +
      '    <button class="btn btn-sm btn-primary" data-k="4">K = 4 群（推薦）</button>' +
      '    <button class="btn btn-sm btn-secondary" data-k="5">K = 5 群</button>' +
      "  </div>" +
      '  <div id="cl-output"></div>' +
      "</div>";

    function runKMeans(k) {
      // Deterministic initial centroids spread across zPts
      var step = Math.floor(zPts.length / k);
      var centroids = [];
      for (var i = 0; i < k; i++) {
        var idx = (i * step + 2) % zPts.length;
        centroids.push({ x: zPts[idx].x, y: zPts[idx].y });
      }
      var assign = new Array(zPts.length).fill(0);
      for (var iter = 0; iter < 15; iter++) {
        for (var p = 0; p < zPts.length; p++) {
          var bestC = 0, bestD = Infinity;
          for (var c = 0; c < k; c++) {
            var d = Math.pow(zPts[p].x - centroids[c].x, 2) + Math.pow(zPts[p].y - centroids[c].y, 2);
            if (d < bestD) { bestD = d; bestC = c; }
          }
          assign[p] = bestC;
        }
        for (var c2 = 0; c2 < k; c2++) {
          var sumX = 0, sumY = 0, cnt = 0;
          for (var p2 = 0; p2 < zPts.length; p2++) {
            if (assign[p2] === c2) { sumX += zPts[p2].x; sumY += zPts[p2].y; cnt++; }
          }
          if (cnt > 0) { centroids[c2] = { x: sumX / cnt, y: sumY / cnt }; }
        }
      }
      return { assign: assign, centroids: centroids };
    }

    function render() {
      var res = runKMeans(currentK);
      var w = 560, h = 250, padL = 62, padB = 38, padT = 18, padR = 24;
      var pw = w - padL - padR, ph = h - padT - padB;
      function px(x) { return padL + (x / 23) * pw; }
      function py(y) { return padT + ph - (y / 2600) * ph; }

      var els = [
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<text x="' + (padL + pw / 2) + '" y="' + (h - 7) + '" text-anchor="middle" font-size="12" fill="#475569">年購買次數 (次)</text>',
        '<text x="18" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 18 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">平均客單價 (元)</text>'
      ];

      var groupStats = [];
      for (var c = 0; c < currentK; c++) {
        groupStats.push({ id: c + 1, count: 0, sumX: 0, sumY: 0 });
      }
      rawPts.forEach(function (pt, i) {
        var g = res.assign[i];
        groupStats[g].count += 1;
        groupStats[g].sumX += pt.x;
        groupStats[g].sumY += pt.y;
        els.push('<circle cx="' + px(pt.x).toFixed(1) + '" cy="' + py(pt.y).toFixed(1) + '" r="5.2" fill="' + palette[g] + '" fill-opacity="0.82"/>');
      });

      var totalWithin = 0;
      res.centroids.forEach(function (ct, c) {
        var rx = ct.x * sx + mx;
        var ry = ct.y * sy + my;
        els.push('<text x="' + px(rx).toFixed(1) + '" y="' + (py(ry) + 6).toFixed(1) + '" text-anchor="middle" font-size="18" fill="' + palette[c] + '" stroke="#fff" stroke-width="0.8">★</text>');
      });
      zPts.forEach(function (zp, i) {
        var ct = res.centroids[res.assign[i]];
        totalWithin += Math.sqrt(Math.pow(zp.x - ct.x, 2) + Math.pow(zp.y - ct.y, 2));
      });

      var summaryRows = groupStats.map(function (gs, idx) {
        var avgF = gs.count ? (gs.sumX / gs.count).toFixed(1) : "0";
        var avgM = gs.count ? Math.round(gs.sumY / gs.count) : 0;
        var label = avgF >= 10 && avgM >= 1300 ? "🏆 核心 VIP（鎖定留存）"
          : avgF >= 10 && avgM < 1300 ? "🛒 高頻日常買家（適合湊滿額贈）"
          : avgF < 10 && avgM >= 1300 ? "💎 高單價低頻客（適合會員喚醒）"
          : "🌱 潛力／輕量客群（低成本自動化觸及）";
        return (
          "<tr>" +
          '<td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + palette[idx] + ';margin-right:6px;"></span>第 ' + gs.id + " 群</td>" +
          "<td>" + gs.count + " 人</td><td>" + avgF + " 次</td><td>$" + avgM + "</td><td>" + label + "</td>" +
          "</tr>"
        );
      }).join("");

      el.querySelector("#cl-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">分群數 K</div><div class="kpi-value">' + currentK + " 群</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">群內平均距離（越小越緊密）</div><div class="kpi-value">' + (totalWithin / zPts.length).toFixed(2) + "</div></div>" +
        "</div>" +
        '<div class="svg-wrap" style="margin-bottom:12px;"><svg viewBox="0 0 ' + w + " " + h + '">' + els.join("") + "</svg></div>" +
        '<div style="overflow-x:auto;"><table class="data-table"><thead><tr><th>群別</th><th>人數</th><th>平均次數</th><th>平均客單價</th><th>企管命名與策略建議</th></tr></thead><tbody>' +
        summaryRows +
        "</tbody></table></div>";
    }

    el.querySelectorAll("button[data-k]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentK = parseInt(btn.getAttribute("data-k"), 10);
        el.querySelectorAll("button[data-k]").forEach(function (b) {
          b.className = parseInt(b.getAttribute("data-k"), 10) === currentK ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        render();
      });
    });
    render();
  };

  // =========================================================================
  // Ch 07B: Coffee Brand Perceptual Map (Dimension Reduction)
  // =========================================================================
  labs["ch07-perceptual"] = function (el) {
    var brands = [
      { id: "sb", name: "星巴克 Starbucks", x: 0.78, y: 0.65, color: "#0F766E", desc: "高品牌形象、高知名度，但價格親民度較低，主打第三空間質感體驗。" },
      { id: "85", name: "85度C", x: -0.35, y: 0.25, color: "#BE123C", desc: "種類樣式多（結合麵包蛋糕），價格親民，偏大眾日常聚會。" },
      { id: "da", name: "丹堤咖啡", x: 0.05, y: -0.45, color: "#B45309", desc: "各方面表現居中但缺乏鮮明記憶點，容易面臨高價與超商雙重夾殺。" },
      { id: "lo", name: "路易莎 Louisa", x: -0.20, y: 0.52, color: "#1E3A5F", desc: "成功卡位「平價＋高品質咖啡形象＋種類豐富」的甜蜜區間。" },
      { id: "cv", name: "超商咖啡 (7-11/全家)", x: -0.78, y: -0.15, color: "#6D28D9", desc: "極致平價與高便利性，知名度極高，主打外帶快速剛需。" }
    ];
    var vectors = [
      { label: "品牌形象與專業度", dx: 0.85, dy: 0.55 },
      { label: "平價與便利親民", dx: -0.82, dy: -0.15 },
      { label: "產品種類多樣性", dx: -0.15, dy: 0.78 }
    ];
    var selected = "sb";

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 07 互動實驗室 2</span><h3>尺度縮減 (PCA/MDS) 品牌知覺圖：把 8 項評分濃縮進 2D 策略空間</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">點擊圖中任何一個咖啡品牌圓點，觀察降維後如何在同一張二維平面上同時比較「競品距離」與「屬性方向箭頭」。</p>' +
      '  <div id="pm-output"></div>' +
      "</div>";

    function render() {
      var w = 560, h = 280, cx = 280, cy = 140, scale = 190, scaleY = 110;
      var els = [
        '<line x1="30" y1="' + cy + '" x2="530" y2="' + cy + '" stroke="#CBD5E1" stroke-dasharray="4,4"/>',
        '<line x1="' + cx + '" y1="20" x2="' + cx + '" y2="260" stroke="#CBD5E1" stroke-dasharray="4,4"/>',
        '<text x="526" y="' + (cy - 6) + '" text-anchor="end" font-size="11" fill="#64748B">PC1 (63.2% 資訊量)：質感溢價 →</text>',
        '<text x="' + (cx + 6) + '" y="28" font-size="11" fill="#64748B">PC2 (30.1%)：產品多元與特色 ↑</text>'
      ];

      vectors.forEach(function (v) {
        var vx = cx + v.dx * scale * 0.72;
        var vy = cy - v.dy * scaleY * 0.82;
        els.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + vx + '" y2="' + vy + '" stroke="#94A3B8" stroke-width="1.6"/>');
        els.push('<text x="' + vx + '" y="' + (vy - 6) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">↗ ' + v.label + "</text>");
      });

      brands.forEach(function (b) {
        var bx = cx + b.x * scale;
        var by = cy - b.y * scaleY;
        var isSel = b.id === selected;
        els.push(
          '<g class="pm-brand" data-b="' + b.id + '" style="cursor:pointer;">' +
          '<circle cx="' + bx + '" cy="' + by + '" r="' + (isSel ? 11 : 8) + '" fill="' + b.color + '" stroke="' + (isSel ? "#1E293B" : "#fff") + '" stroke-width="' + (isSel ? 2.5 : 1.5) + '"/>' +
          '<text x="' + bx + '" y="' + (by + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + b.color + '">' + b.name + "</text>" +
          "</g>"
        );
      });

      var cur = brands.find(function (b) { return b.id === selected; }) || brands[0];
      el.querySelector("#pm-output").innerHTML =
        '<div class="svg-wrap" style="margin-bottom:10px;"><svg viewBox="0 0 ' + w + " " + h + '">' + els.join("") + "</svg></div>" +
        '<div class="callout callout-teal" style="margin-bottom:0;"><strong>' + cur.name + " 策略定位解析：</strong>" + cur.desc + "</div>";

      el.querySelectorAll(".pm-brand").forEach(function (g) {
        g.addEventListener("click", function () {
          selected = g.getAttribute("data-b");
          render();
        });
      });
    }
    render();
  };

  // =========================================================================
  // Ch 08A: Old Faithful Histogram — Density vs Probability (Area = Density * Binwidth)
  // =========================================================================
  labs["ch08-density-hist"] = function (el) {
    // Classic 80 waiting times (bimodal around ~54 and ~80 mins, range 43..96)
    var waits = [
      79,54,74,62,85,55,88,85,51,85,54,84,78,47,83,52,62,84,52,79,
      51,47,78,69,74,83,55,76,78,79,73,77,66,80,74,52,48,80,59,90,
      80,58,84,58,73,83,64,53,82,59,75,90,54,80,54,83,71,64,77,81,
      59,84,48,82,60,92,78,78,65,73,82,56,79,71,62,76,60,78,76,83
    ];

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 08 互動實驗室 1</span><h3>老忠實噴泉：欄寬 (binwidth) vs. 機率密度實驗</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">拖動欄寬並切換高亮區間，親眼驗證 Ch 08 最重要公式：<strong>區間機率 = 機率密度 (柱高) × 欄寬 (柱寬)</strong>。</p>' +
      '  <div class="lab-controls">' +
      '    <div class="grid-2">' +
      '      <div class="slider-group"><div class="slider-label"><span>直方圖欄寬 (分鐘)</span><span class="val" id="hd-bw-v">5</span></div><input type="range" id="hd-bw" min="2" max="12" step="1" value="5"></div>' +
      '      <div class="slider-group"><div class="slider-label"><span>高亮第幾個柱體觀察面積</span><span class="val" id="hd-bin-v">7</span></div><input type="range" id="hd-bin" min="1" max="12" step="1" value="7"></div>' +
      "    </div>" +
      "  </div>" +
      '  <div id="hd-output"></div>' +
      "</div>";

    function update() {
      var bw = parseInt(el.querySelector("#hd-bw").value, 10);
      var targetBin = parseInt(el.querySelector("#hd-bin").value, 10);
      el.querySelector("#hd-bw-v").textContent = bw + " 分鐘";

      var minX = 42, maxX = 96;
      var bins = [];
      for (var start = minX; start < maxX; start += bw) {
        var end = start + bw;
        var cnt = waits.filter(function (v) { return v >= start && v < end; }).length;
        var prob = cnt / waits.length;
        var density = prob / bw;
        bins.push({ start: start, end: end, cnt: cnt, prob: prob, density: density });
      }
      var binSlider = el.querySelector("#hd-bin");
      binSlider.max = bins.length;
      if (targetBin > bins.length) targetBin = bins.length;
      el.querySelector("#hd-bin-v").textContent = "第 " + targetBin + " 柱 (" + bins[targetBin - 1].start + "~" + bins[targetBin - 1].end + "分)";

      var maxDens = Math.max.apply(null, bins.map(function (b) { return b.density; })) * 1.15;
      var w = 560, h = 230, padL = 55, padB = 34, padT = 18, padR = 20;
      var pw = w - padL - padR, ph = h - padT - padB;
      function sx(x) { return padL + ((x - minX) / (maxX - minX + 4)) * pw; }
      function sy(d) { return padT + ph - (d / maxDens) * ph; }

      var svgEls = [
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<text x="' + (padL + pw / 2) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="12" fill="#475569">等待下次噴發時間 (分鐘)</text>',
        '<text x="16" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">機率密度 (Density)</text>'
      ];

      bins.forEach(function (b, idx) {
        var x1 = sx(b.start), x2 = sx(b.end), y1 = sy(b.density), y0 = padT + ph;
        var isHi = idx + 1 === targetBin;
        svgEls.push(
          '<rect x="' + x1.toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + Math.max(2, x2 - x1 - 1).toFixed(1) + '" height="' + Math.max(0, y0 - y1).toFixed(1) + '" ' +
          'fill="' + (isHi ? "#B45309" : "#93C5FD") + '" stroke="#1E3A5F" stroke-width="' + (isHi ? "2" : "1") + '"/>'
        );
      });

      var hb = bins[targetBin - 1];
      el.querySelector("#hd-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">選中柱體高度 (密度)</div><div class="kpi-value">' + hb.density.toFixed(4) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">欄寬 (分鐘)</div><div class="kpi-value">' + bw + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">密度 × 欄寬 = 機率</div><div class="kpi-value" style="color:#B45309;">' + (hb.prob * 100).toFixed(1) + "%</div></div>" +
        "</div>" +
        '<div class="svg-wrap"><svg viewBox="0 0 ' + w + " " + h + '">' + svgEls.join("") + "</svg></div>";
    }

    el.querySelectorAll("input").forEach(function (inp) { inp.addEventListener("input", update); });
    update();
  };

  // =========================================================================
  // Ch 08B: Normal Distribution dnorm / pnorm / qnorm Visualizer
  // =========================================================================
  labs["ch08-normal-dpq"] = function (el) {
    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 08 互動實驗室 2</span><h3>常態分佈 dnorm / pnorm 互動圖解</h3></div></div>' +
      '  <div class="lab-controls">' +
      '    <div class="grid-3">' +
      '      <div class="slider-group"><div class="slider-label"><span>平均數 μ</span><span class="val" id="nm-mu-v">70</span></div><input type="range" id="nm-mu" min="40" max="90" step="1" value="70"></div>' +
      '      <div class="slider-group"><div class="slider-label"><span>標準差 σ</span><span class="val" id="nm-sd-v">10</span></div><input type="range" id="nm-sd" min="4" max="20" step="1" value="10"></div>' +
      '      <div class="slider-group"><div class="slider-label"><span>查詢臨界值 x</span><span class="val" id="nm-x-v">80</span></div><input type="range" id="nm-x" min="20" max="120" step="1" value="80"></div>' +
      "    </div>" +
      "  </div>" +
      '  <div id="nm-output"></div>' +
      "</div>";

    function update() {
      var mu = parseFloat(el.querySelector("#nm-mu").value);
      var sd = parseFloat(el.querySelector("#nm-sd").value);
      var xv = parseFloat(el.querySelector("#nm-x").value);
      el.querySelector("#nm-mu-v").textContent = mu;
      el.querySelector("#nm-sd-v").textContent = sd;
      el.querySelector("#nm-x-v").textContent = xv;

      var dens = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((xv - mu) / sd, 2));
      var cdf = normCDF((xv - mu) / sd);
      var rightTail = 1 - cdf;

      var minX = 10, maxX = 130;
      var w = 560, h = 210, padL = 44, padB = 30, padT = 18, padR = 20;
      var pw = w - padL - padR, ph = h - padT - padB;
      var peak = 1 / (sd * Math.sqrt(2 * Math.PI));
      var maxY = Math.max(0.05, peak * 1.15);

      function sx(x) { return padL + ((x - minX) / (maxX - minX)) * pw; }
      function sy(y) { return padT + ph - (y / maxY) * ph; }

      var curvePts = [];
      var areaPts = [sx(minX).toFixed(1) + "," + (padT + ph)];
      for (var x = minX; x <= maxX; x += 1) {
        var y = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sd, 2));
        curvePts.push(sx(x).toFixed(1) + "," + sy(y).toFixed(1));
        if (x <= xv) areaPts.push(sx(x).toFixed(1) + "," + sy(y).toFixed(1));
      }
      areaPts.push(sx(xv).toFixed(1) + "," + sy(dens).toFixed(1));
      areaPts.push(sx(xv).toFixed(1) + "," + (padT + ph));

      var svgHtml =
        '<svg viewBox="0 0 ' + w + " " + h + '">' +
        '<polygon points="' + areaPts.join(" ") + '" fill="rgba(37, 99, 235, 0.22)"/>' +
        '<polyline points="' + curvePts.join(" ") + '" fill="none" stroke="#1E3A5F" stroke-width="2.4"/>' +
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>' +
        '<line x1="' + sx(xv) + '" y1="' + sy(dens) + '" x2="' + sx(xv) + '" y2="' + (padT + ph) + '" stroke="#BE123C" stroke-width="2" stroke-dasharray="4,3"/>' +
        '<circle cx="' + sx(xv) + '" cy="' + sy(dens) + '" r="4.5" fill="#BE123C"/>' +
        '<text x="' + sx(xv) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#BE123C">x = ' + xv + "</text>" +
        "</svg>";

      el.querySelector("#nm-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">點密度 dnorm()</div><div class="kpi-value">' + dens.toFixed(4) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label"><= x 面積 pnorm()</div><div class="kpi-value" style="color:#2563EB;">' + (cdf * 100).toFixed(1) + "%</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">&gt; x 右尾面積</div><div class="kpi-value" style="color:#0F766E;">' + (rightTail * 100).toFixed(1) + "%</div></div>" +
        "</div>" +
        '<div class="svg-wrap" style="margin-bottom:10px;">' + svgHtml + "</div>" +
        '<pre class="code-block">dnorm(' + xv + ", mean=" + mu + ", sd=" + sd + ")  # => " + dens.toFixed(5) + "\npnorm(" + xv + ", mean=" + mu + ", sd=" + sd + ")  # => " + cdf.toFixed(4) + " (藍色陰影面積)</pre>";
    }

    el.querySelectorAll("input").forEach(function (inp) { inp.addEventListener("input", update); });
    update();
  };

  // =========================================================================
  // Ch 09: OLS Linear Regression & Outlier Lab
  // =========================================================================
  labs["ch09-ols"] = function (el) {
    var basePts = [
      { x: 2, y: 18 }, { x: 3, y: 23 }, { x: 4, y: 27 }, { x: 5, y: 31 },
      { x: 6, y: 38 }, { x: 7, y: 41 }, { x: 8, y: 49 }, { x: 9, y: 51 }, { x: 10, y: 58 }
    ];
    var outlierPt = { x: 11, y: 12 };

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 09 互動實驗室</span><h3>最小平方法 (OLS) & 離群值干擾體驗器</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">拖動斜率與截距，觀察紅色的「預測誤差線段（殘差）」如何影響誤差平方和 (SSE) 與 R²。再按「一鍵計算 OLS 最佳解」或加入離群值看看！</p>' +
      '  <div class="lab-controls">' +
      '    <div class="grid-2">' +
      '      <div class="slider-group"><div class="slider-label"><span>截距 b₀ (基礎業績)</span><span class="val" id="ols-b0-v">8</span></div><input type="range" id="ols-b0" min="-10" max="30" step="0.5" value="8"></div>' +
      '      <div class="slider-group"><div class="slider-label"><span>斜率 b₁ (廣告邊際效果)</span><span class="val" id="ols-b1-v">4.5</span></div><input type="range" id="ols-b1" min="0" max="8" step="0.1" value="4.5"></div>' +
      "    </div>" +
      '    <div class="btn-row" style="margin-top:10px;">' +
      '      <button id="ols-solve-btn" class="btn btn-sm btn-primary">✨ 一鍵計算 OLS 最佳直線</button>' +
      '      <label class="btn btn-sm btn-secondary"><input type="checkbox" id="ols-outlier" /> 加入 1 筆極端離群值 (x=11, y=12)</label>' +
      "    </div>" +
      "  </div>" +
      '  <div id="ols-output"></div>' +
      "</div>";

    function getPts() {
      return el.querySelector("#ols-outlier").checked ? basePts.concat([outlierPt]) : basePts;
    }

    function solveOLS(pts) {
      var n = pts.length;
      var mx = pts.reduce(function (s, p) { return s + p.x; }, 0) / n;
      var my = pts.reduce(function (s, p) { return s + p.y; }, 0) / n;
      var num = 0, den = 0;
      pts.forEach(function (p) {
        num += (p.x - mx) * (p.y - my);
        den += Math.pow(p.x - mx, 2);
      });
      var b1 = num / den;
      var b0 = my - b1 * mx;
      return { b0: b0, b1: b1 };
    }

    function update() {
      var pts = getPts();
      var b0 = parseFloat(el.querySelector("#ols-b0").value);
      var b1 = parseFloat(el.querySelector("#ols-b1").value);
      el.querySelector("#ols-b0-v").textContent = b0.toFixed(1);
      el.querySelector("#ols-b1-v").textContent = b1.toFixed(1);

      var my = pts.reduce(function (s, p) { return s + p.y; }, 0) / pts.length;
      var sse = 0, sst = 0;
      pts.forEach(function (p) {
        var yhat = b0 + b1 * p.x;
        sse += Math.pow(p.y - yhat, 2);
        sst += Math.pow(p.y - my, 2);
      });
      var rmse = Math.sqrt(sse / pts.length);
      var r2 = 1 - sse / sst;

      var w = 560, h = 230, padL = 52, padB = 34, padT = 18, padR = 24;
      var pw = w - padL - padR, ph = h - padT - padB;
      function sx(x) { return padL + ((x - 1) / 11) * pw; }
      function sy(y) { return padT + ph - (y / 70) * ph; }

      var svgEls = [
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<text x="' + (padL + pw / 2) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="12" fill="#475569">廣告支出 X (萬元)</text>',
        '<text x="16" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">營收 Y (萬元)</text>',
        '<line x1="' + sx(1.5) + '" y1="' + sy(b0 + b1 * 1.5) + '" x2="' + sx(11.5) + '" y2="' + sy(b0 + b1 * 11.5) + '" stroke="#1E3A5F" stroke-width="2.5"/>'
      ];

      pts.forEach(function (p, i) {
        var yhat = b0 + b1 * p.x;
        var isOut = el.querySelector("#ols-outlier").checked && i === pts.length - 1;
        svgEls.push('<line x1="' + sx(p.x) + '" y1="' + sy(p.y) + '" x2="' + sx(p.x) + '" y2="' + sy(yhat) + '" stroke="#BE123C" stroke-width="1.6" stroke-dasharray="3,2"/>');
        svgEls.push('<circle cx="' + sx(p.x) + '" cy="' + sy(p.y) + '" r="' + (isOut ? 7 : 5) + '" fill="' + (isOut ? "#B45309" : "#0F766E") + '"/>');
      });

      el.querySelector("#ols-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">誤差平方和 SSE</div><div class="kpi-value" style="color:#BE123C;">' + sse.toFixed(1) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">平均誤差 RMSE</div><div class="kpi-value">' + rmse.toFixed(2) + " 萬</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">解釋力 R²</div><div class="kpi-value" style="color:' + (r2 > 0.7 ? "#0F766E" : "#B45309") + ';">' + r2.toFixed(3) + "</div></div>" +
        "</div>" +
        '<div class="svg-wrap"><svg viewBox="0 0 ' + w + " " + h + '">' + svgEls.join("") + "</svg></div>";
    }

    el.querySelector("#ols-solve-btn").addEventListener("click", function () {
      var sol = solveOLS(getPts());
      el.querySelector("#ols-b0").value = Math.max(-10, Math.min(30, sol.b0)).toFixed(1);
      el.querySelector("#ols-b1").value = Math.max(0, Math.min(8, sol.b1)).toFixed(1);
      update();
    });
    el.querySelector("#ols-outlier").addEventListener("change", function () {
      var sol = solveOLS(getPts());
      el.querySelector("#ols-b0").value = Math.max(-10, Math.min(30, sol.b0)).toFixed(1);
      el.querySelector("#ols-b1").value = Math.max(0, Math.min(8, sol.b1)).toFixed(1);
      update();
    });
    el.querySelectorAll("input[type='range']").forEach(function (inp) { inp.addEventListener("input", update); });
    update();
  };

  // =========================================================================
  // Ch 10A: Unit 10A/10B Logit -> Odds -> Probability (Sigmoid) Healthcare Calculator
  // =========================================================================
  labs["ch10-logit-sigmoid"] = function (el) {
    // Authentic Unit 10B coefficients: Logit = -2.6461 + 0.0821 * OfficeVisits + 0.0763 * Narcotics
    var b0 = -2.6461, b1 = 0.0821, b2 = 0.0763;

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 10 互動實驗室 1（Unit 10A + 10B）</span><h3>糖尿病醫療風險試算：Logit → Odds → Probability (S 型曲線)</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">套用 Unit 10B 真實模型公式：<code>Logit = -2.6461 + 0.0821 × OfficeVisits + 0.0763 × Narcotics</code>。調整病患就醫與用藥次數，或一鍵帶入資料集的 Q1 / 中位數 / Q3！</p>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row" style="margin-bottom:10px;">' +
      '      <button class="btn btn-sm btn-secondary" data-preset="q1">帶入 Q1 低風險 (門診 7, 止痛藥 0)</button>' +
      '      <button class="btn btn-sm btn-primary" data-preset="med">帶入中位數 (門診 12, 止痛藥 1)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-preset="q3">帶入 Q3 高風險 (門診 19, 止痛藥 3)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-preset="zero">Logit = 0 臨界點 (32, 0)</button>' +
      "    </div>" +
      '    <div class="grid-2">' +
      '      <div class="slider-group"><div class="slider-label"><span>門診次數 (OfficeVisits)</span><span class="val" id="ls-ov-v">12</span></div><input type="range" id="ls-ov" min="0" max="46" step="1" value="12"></div>' +
      '      <div class="slider-group"><div class="slider-label"><span>止痛處方 (Narcotics)</span><span class="val" id="ls-na-v">1</span></div><input type="range" id="ls-na" min="0" max="45" step="1" value="1"></div>' +
      "    </div>" +
      "  </div>" +
      '  <div id="ls-output"></div>' +
      "</div>";

    function update() {
      var ov = parseInt(el.querySelector("#ls-ov").value, 10);
      var na = parseInt(el.querySelector("#ls-na").value, 10);
      el.querySelector("#ls-ov-v").textContent = ov + " 次";
      el.querySelector("#ls-na-v").textContent = na + " 次";

      var logit = b0 + b1 * ov + b2 * na;
      var odds = Math.exp(logit);
      var prob = odds / (1 + odds);

      var w = 560, h = 210, padL = 52, padB = 34, padT = 16, padR = 24;
      var pw = w - padL - padR, ph = h - padT - padB;
      function sx(z) { return padL + ((z + 5) / 10) * pw; }
      function sy(p) { return padT + ph - p * ph; }

      var pts = [];
      for (var z = -5; z <= 5; z += 0.2) {
        pts.push(sx(z).toFixed(1) + "," + sy(1 / (1 + Math.exp(-z))).toFixed(1));
      }
      var clampedLogit = Math.max(-5, Math.min(5, logit));

      var svgHtml =
        '<svg viewBox="0 0 ' + w + " " + h + '">' +
        '<line x1="' + padL + '" y1="' + sy(0.5) + '" x2="' + (padL + pw) + '" y2="' + sy(0.5) + '" stroke="#FECDD3" stroke-dasharray="4,3"/>' +
        '<line x1="' + sx(0) + '" y1="' + padT + '" x2="' + sx(0) + '" y2="' + (padT + ph) + '" stroke="#FECDD3" stroke-dasharray="4,3"/>' +
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>' +
        '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#2563EB" stroke-width="2.5"/>' +
        '<circle cx="' + sx(clampedLogit) + '" cy="' + sy(prob) + '" r="6.5" fill="#BE123C" stroke="#fff" stroke-width="1.5"/>' +
        '<text x="' + (padL + pw / 2) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="12" fill="#475569">線性分數 Logit f(x)（-5 到 +5）</text>' +
        '<text x="16" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">Pr(PoorCare=1)</text>' +
        '<text x="' + (padL + 8) + '" y="' + (sy(0.5) - 5) + '" font-size="11" fill="#BE123C">p = 0.5 (Logit = 0)</text>' +
        "</svg>";

      el.querySelector("#ls-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">1. Logit = f(x)</div><div class="kpi-value">' + logit.toFixed(3) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">2. 勝率 Odds = exp(Logit)</div><div class="kpi-value">' + odds.toFixed(3) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">3. 預測機率 Pr(PoorCare=1)</div><div class="kpi-value" style="color:' + (prob >= 0.5 ? "#BE123C" : "#0F766E") + ';">' + (prob * 100).toFixed(1) + "%</div></div>" +
        "</div>" +
        '<div class="svg-wrap" style="margin-bottom:10px;">' + svgHtml + "</div>" +
        '<pre class="code-block">predict(glm1, data.frame(OfficeVisits=' + ov + ", Narcotics=" + na + '), type="response")  # => ' + prob.toFixed(4) + "\n# 若忘記加 type=\"response\"，只會印出 Logit: " + logit.toFixed(4) + "</pre>";
    }

    el.querySelectorAll("button[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = btn.getAttribute("data-preset");
        if (p === "q1") { el.querySelector("#ls-ov").value = 7; el.querySelector("#ls-na").value = 0; }
        if (p === "med") { el.querySelector("#ls-ov").value = 12; el.querySelector("#ls-na").value = 1; }
        if (p === "q3") { el.querySelector("#ls-ov").value = 19; el.querySelector("#ls-na").value = 3; }
        if (p === "zero") { el.querySelector("#ls-ov").value = 32; el.querySelector("#ls-na").value = 0; }
        update();
      });
    });
    el.querySelectorAll("input").forEach(function (inp) { inp.addEventListener("input", update); });
    update();
  };

  // =========================================================================
  // Ch 10B: Odds Ratio Fixed vs Marginal Probability Non-Linear Lab
  // =========================================================================
  labs["ch10-marginal-or"] = function (el) {
    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 10 互動實驗室 2（Unit 10B 核心）</span><h3>勝率比 (OR) 固定，但「機率增加幅度」會隨原機率改變！</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">對應 Unit 10B <code>pop(p, k)</code> 表格：固定勝率比 k（預設 k=2），觀察當顧客或病患原本機率 p₀ 從 0.1 變到 0.9 時，機率的實際增加百分點 (p₁ - p₀) 呈現「中間大、兩頭小」的非線性！</p>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row" style="margin-bottom:10px;">' +
      '      <button class="btn btn-sm btn-primary" id="or-k2">教材範例：勝率翻倍 (OR = 2.0)</button>' +
      '      <button class="btn btn-sm btn-secondary" id="or-ov">Unit 10B 門診次數 (OR = 1.086)</button>' +
      "    </div>" +
      '    <div class="slider-group"><div class="slider-label"><span>勝率比 k = exp(b₁)</span><span class="val" id="or-k-v">2.00</span></div><input type="range" id="or-k" min="1.05" max="4.0" step="0.05" value="2.0"></div>' +
      "  </div>" +
      '  <div id="or-output"></div>' +
      "</div>";

    function update() {
      var k = parseFloat(el.querySelector("#or-k").value);
      el.querySelector("#or-k-v").textContent = k.toFixed(2) + " 倍";

      var p0s = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
      var rows = p0s.map(function (p0) {
        var o0 = p0 / (1 - p0);
        var o1 = k * o0;
        var p1 = o1 / (1 + o1);
        var diff = p1 - p0;
        return { p0: p0, p1: p1, diff: diff };
      });

      var maxDiff = Math.max.apply(null, rows.map(function (r) { return r.diff; })) * 1.15;
      var w = 560, h = 200, padL = 52, padB = 34, padT = 18, padR = 20;
      var pw = w - padL - padR, ph = h - padT - padB;
      var barW = pw / rows.length - 12;

      var svgEls = [
        '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>',
        '<text x="' + (padL + pw / 2) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="12" fill="#475569">原本基準機率 p₀</text>',
        '<text x="16" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">機率增幅 Δp</text>'
      ];

      rows.forEach(function (r, idx) {
        var bx = padL + idx * (pw / rows.length) + 6;
        var bh = (r.diff / Math.max(0.01, maxDiff)) * ph;
        var by = padT + ph - bh;
        var isPeak = Math.abs(r.p0 - 0.5) < 0.15;
        svgEls.push('<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + (isPeak ? "#BE123C" : "#1E3A5F") + '"/>');
        svgEls.push('<text x="' + (bx + barW / 2).toFixed(1) + '" y="' + (by - 4).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">+' + (r.diff * 100).toFixed(1) + "%</text>");
        svgEls.push('<text x="' + (bx + barW / 2).toFixed(1) + '" y="' + (padT + ph + 14) + '" text-anchor="middle" font-size="11" fill="#475569">' + r.p0.toFixed(1) + "</text>");
      });

      var p01 = rows[0], p05 = rows[4], p09 = rows[8];
      el.querySelector("#or-output").innerHTML =
        '<div class="svg-wrap" style="margin-bottom:10px;"><svg viewBox="0 0 ' + w + " " + h + '">' + svgEls.join("") + "</svg></div>" +
        '<div class="callout callout-amber" style="margin-bottom:0;">相同勝率比 k = ' + k.toFixed(2) + " 時：在原本 p₀ = 0.1 機率只上升 <strong>+" + (p01.diff * 100).toFixed(1) + "%</strong>；在中間 p₀ = 0.5 卻能上升 <strong>+" + (p05.diff * 100).toFixed(1) + "%</strong>；到了高機率 p₀ = 0.9 又只剩 <strong>+" + (p09.diff * 100).toFixed(1) + "%</strong>（遇到天花板效應）。</div>";
    }

    el.querySelector("#or-k2").addEventListener("click", function () { el.querySelector("#or-k").value = 2.0; update(); });
    el.querySelector("#or-ov").addEventListener("click", function () { el.querySelector("#or-k").value = 1.09; update(); });
    el.querySelector("#or-k").addEventListener("input", update);
    update();
  };

  // =========================================================================
  // Ch 10C: DPPSIM.R Web Simulator (CDPP + Confusion Matrix + ROC/AUC)
  // =========================================================================
  labs["ch10-dppsim"] = function (el) {
    // Pre-generate deterministic standard normal vectors (N0=1500, N1=500)
    var N0 = 1500, N1 = 500;
    var rng = mulberry32(100);
    function genZ(n) {
      var arr = [];
      for (var i = 0; i < n; i++) {
        var u1 = Math.max(1e-7, rng()), u2 = rng();
        arr.push(Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2));
      }
      return arr;
    }
    var z0 = genZ(N0), z1 = genZ(N1);

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 10 互動實驗室 3（DPPSIM.R 網頁版）</span><h3>CDPP 分類預測機率分佈 × 混淆矩陣 × ROC / AUC 連動模擬器</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">直接重現教材 <code>DPPSIM.R</code> 與簡報 Slide 23 挑戰！試著點選快速情境，或移動「紫線臨界機率」觀察：<strong>為什麼移動門檻會改變 ACC / SENS / SPEC，但模型的 AUC 完全不會變？</strong></p>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row" style="margin-bottom:12px;">' +
      '      <button class="btn btn-sm btn-primary" data-pre="normal">實務一般模型</button>' +
      '      <button class="btn btn-sm btn-secondary" data-pre="perfect">完美模型 (AUC=1)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-pre="random">亂猜模型 (AUC≈0.5)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-pre="low">醫療高風險：寧可抓錯 (t=0.25)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-pre="high">高成本行銷：寧可放過 (t=0.75)</button>' +
      "    </div>" +
      '    <div class="grid-3">' +
      '      <div style="background:#F5F3FF;padding:10px 12px;border-radius:6px;border:1px solid #DDD6FE;">' +
      '        <div class="slider-label"><span style="color:#6D28D9;">臨界機率 Threshold</span><span class="val" id="dp-cx-v">0.50</span></div>' +
      '        <input type="range" id="dp-cx" min="0.01" max="0.99" step="0.01" value="0.50">' +
      '        <div style="font-size:11.5px;color:#5B21B6;margin-top:4px;">往左拉：寧可抓錯不要放過<br/>往右拉：寧可放過不要抓錯</div>' +
      "      </div>" +
      '      <div style="background:#F0FDFA;padding:10px 12px;border-radius:6px;border:1px solid #99F6E4;">' +
      '        <div class="slider-label"><span style="color:#0F766E;">綠群 Y=0 平均 (μ₀)</span><span class="val" id="dp-mu0-v">0.35</span></div>' +
      '        <input type="range" id="dp-mu0" min="0.05" max="0.95" step="0.01" value="0.35">' +
      '        <div class="slider-label" style="margin-top:6px;"><span style="color:#0F766E;">綠群分散度 (σ₀)</span><span class="val" id="dp-sd0-v">0.16</span></div>' +
      '        <input type="range" id="dp-sd0" min="0.03" max="0.25" step="0.01" value="0.16">' +
      "      </div>" +
      '      <div style="background:#FFF1F2;padding:10px 12px;border-radius:6px;border:1px solid #FECDD3;">' +
      '        <div class="slider-label"><span style="color:#BE123C;">紅群 Y=1 平均 (μ₁)</span><span class="val" id="dp-mu1-v">0.65</span></div>' +
      '        <input type="range" id="dp-mu1" min="0.05" max="0.95" step="0.01" value="0.65">' +
      '        <div class="slider-label" style="margin-top:6px;"><span style="color:#BE123C;">紅群分散度 (σ₁)</span><span class="val" id="dp-sd1-v">0.16</span></div>' +
      '        <input type="range" id="dp-sd1" min="0.03" max="0.25" step="0.01" value="0.16">' +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      '  <div id="dpp-output"></div>' +
      "</div>";

    function update() {
      var cx = parseFloat(el.querySelector("#dp-cx").value);
      var mu0 = parseFloat(el.querySelector("#dp-mu0").value);
      var sd0 = parseFloat(el.querySelector("#dp-sd0").value);
      var mu1 = parseFloat(el.querySelector("#dp-mu1").value);
      var sd1 = parseFloat(el.querySelector("#dp-sd1").value);

      el.querySelector("#dp-cx-v").textContent = cx.toFixed(2);
      el.querySelector("#dp-mu0-v").textContent = mu0.toFixed(2);
      el.querySelector("#dp-sd0-v").textContent = sd0.toFixed(2);
      el.querySelector("#dp-mu1-v").textContent = mu1.toFixed(2);
      el.querySelector("#dp-sd1-v").textContent = sd1.toFixed(2);

      var p0 = z0.map(function (z) { return Math.max(0, Math.min(1, mu0 + z * sd0)); });
      var p1 = z1.map(function (z) { return Math.max(0, Math.min(1, mu1 + z * sd1)); });

      // Confusion matrix at current threshold cx
      var tn = 0, fp = 0, fn = 0, tp = 0;
      p0.forEach(function (p) { if (p <= cx) tn++; else fp++; });
      p1.forEach(function (p) { if (p <= cx) fn++; else tp++; });

      var acc = (tn + tp) / (N0 + N1);
      var sens = tp / N1;
      var spec = tn / N0;
      var fpr = 1 - spec;

      // ROC curve & trapezoidal AUC across 51 cutoffs from 1.00 down to 0.00
      var rocPts = [];
      for (var step = 50; step >= 0; step--) {
        var t = step / 50;
        var cTP = 0, cFP = 0;
        p1.forEach(function (p) { if (p > t) cTP++; });
        p0.forEach(function (p) { if (p > t) cFP++; });
        rocPts.push({ fpr: cFP / N0, tpr: cTP / N1 });
      }
      var auc = 0;
      for (var i = 1; i < rocPts.length; i++) {
        auc += (rocPts[i].fpr - rocPts[i - 1].fpr) * (rocPts[i].tpr + rocPts[i - 1].tpr) / 2;
      }

      // Histogram bins (25 bins across 0..1)
      var numBins = 25;
      var h0 = new Array(numBins).fill(0), h1 = new Array(numBins).fill(0);
      p0.forEach(function (p) { h0[Math.min(numBins - 1, Math.floor(p * numBins))]++; });
      p1.forEach(function (p) { h1[Math.min(numBins - 1, Math.floor(p * numBins))]++; });
      var maxBin = Math.max(10, Math.max.apply(null, h0), Math.max.apply(null, h1)) * 1.12;

      // SVG 1: CDPP Histogram
      var hw = 430, hh = 225, hpL = 42, hpB = 34, hpT = 20, hpR = 14;
      var hpw = hw - hpL - hpR, hph = hh - hpT - hpB;
      var bw = hpw / numBins;
      var histEls = [
        '<line x1="' + hpL + '" y1="' + (hpT + hph) + '" x2="' + (hpL + hpw) + '" y2="' + (hpT + hph) + '" stroke="#94A3B8"/>',
        '<line x1="' + hpL + '" y1="' + hpT + '" x2="' + hpL + '" y2="' + (hpT + hph) + '" stroke="#94A3B8"/>',
        '<text x="' + (hpL + hpw / 2) + '" y="' + (hh - 6) + '" text-anchor="middle" font-size="11.5" fill="#475569">模型預測機率 Pr(Y = 1)</text>'
      ];
      for (var b = 0; b < numBins; b++) {
        var bx = hpL + b * bw;
        var y0h = (h0[b] / maxBin) * hph;
        var y1h = (h1[b] / maxBin) * hph;
        if (y0h > 0) histEls.push('<rect x="' + bx.toFixed(1) + '" y="' + (hpT + hph - y0h).toFixed(1) + '" width="' + Math.max(1, bw - 1).toFixed(1) + '" height="' + y0h.toFixed(1) + '" fill="rgba(16, 185, 129, 0.42)"/>');
        if (y1h > 0) histEls.push('<rect x="' + bx.toFixed(1) + '" y="' + (hpT + hph - y1h).toFixed(1) + '" width="' + Math.max(1, bw - 1).toFixed(1) + '" height="' + y1h.toFixed(1) + '" fill="rgba(225, 29, 72, 0.45)"/>');
      }
      var cxPx = hpL + cx * hpw;
      histEls.push('<line x1="' + cxPx.toFixed(1) + '" y1="' + hpT + '" x2="' + cxPx.toFixed(1) + '" y2="' + (hpT + hph) + '" stroke="#6D28D9" stroke-width="2.4" stroke-dasharray="5,3"/>');
      histEls.push('<text x="' + Math.min(hpL + hpw - 26, Math.max(hpL + 26, cxPx)).toFixed(1) + '" y="' + (hpT - 5) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6D28D9">門檻 ' + cx.toFixed(2) + "</text>");

      // SVG 2: ROC Curve
      var rw = 260, rh = 225, rpL = 42, rpB = 34, rpT = 20, rpR = 16;
      var rpw = rw - rpL - rpR, rph = rh - rpT - rpB;
      function rx(v) { return rpL + v * rpw; }
      function ry(v) { return rpT + rph - v * rph; }
      var rocPoly = rocPts.map(function (pt) { return rx(pt.fpr).toFixed(1) + "," + ry(pt.tpr).toFixed(1); });
      var rocFill = [rx(0) + "," + ry(0)].concat(rocPoly).concat([rx(1) + "," + ry(0)]);
      var rocEls = [
        '<polygon points="' + rocFill.join(" ") + '" fill="rgba(37, 99, 235, 0.12)"/>',
        '<line x1="' + rx(0) + '" y1="' + ry(0) + '" x2="' + rx(1) + '" y2="' + ry(1) + '" stroke="#CBD5E1" stroke-dasharray="4,3"/>',
        '<line x1="' + rpL + '" y1="' + (rpT + rph) + '" x2="' + (rpL + rpw) + '" y2="' + (rpT + rph) + '" stroke="#94A3B8"/>',
        '<line x1="' + rpL + '" y1="' + rpT + '" x2="' + rpL + '" y2="' + (rpT + rph) + '" stroke="#94A3B8"/>',
        '<polyline points="' + rocPoly.join(" ") + '" fill="none" stroke="#0F766E" stroke-width="2.4"/>',
        '<circle cx="' + rx(fpr).toFixed(1) + '" cy="' + ry(sens).toFixed(1) + '" r="6" fill="#6D28D9" stroke="#fff" stroke-width="1.5"/>',
        '<text x="' + (rpL + rpw / 2) + '" y="' + (rh - 6) + '" text-anchor="middle" font-size="11" fill="#475569">FPR (誤抓率 = 1 - SPEC)</text>',
        '<text x="14" y="' + (rpT + rph / 2) + '" text-anchor="middle" transform="rotate(-90 14 ' + (rpT + rph / 2) + ')" font-size="11" fill="#475569">TPR (SENS)</text>'
      ];

      var takeaway =
        auc > 0.96 ? "🌟 模型辨識力極佳 (AUC ≈ 1)：紅綠兩座山峰完全分開，只要門檻切在中間就能全對。"
        : auc < 0.56 ? "🎲 模型幾乎等於亂猜 (AUC ≈ 0.5)：紅綠兩群分數重疊在一起，怎麼調門檻都沒辦法同時兼顧抓對與不誤抓。"
        : cx <= 0.32 ? "🚨 目前策略偏向「寧可抓錯、不要放過」：敏感性 SENS 拉高到 " + (sens * 100).toFixed(1) + "%，適合癌篩或高風險違約預警。"
        : cx >= 0.70 ? "💰 目前策略偏向「寧可放過、不要抓錯」：明確性 SPEC 拉高到 " + (spec * 100).toFixed(1) + "%，適合預算有限、誤送成本高的精品促銷。"
        : "⚖️ 均衡門檻區間：試著左右拉動紫色門檻，注意右圖紫色點沿著 ROC 曲線移動，但藍色面積 AUC 完全不動！";

      el.querySelector("#dpp-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">辨識率 AUC (本質實力)</div><div class="kpi-value" style="color:#0F766E;">' + auc.toFixed(3) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">準確率 ACC</div><div class="kpi-value">' + (acc * 100).toFixed(1) + "%</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">敏感性 SENS (抓壞人)</div><div class="kpi-value" style="color:#BE123C;">' + (sens * 100).toFixed(1) + "%</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">明確性 SPEC (放行好人)</div><div class="kpi-value" style="color:#1E3A5F;">' + (spec * 100).toFixed(1) + "%</div></div>" +
        "</div>" +
        '<div class="grid-2" style="grid-template-columns: 1.55fr 1fr; margin-bottom:12px;">' +
        '  <div class="svg-wrap"><div style="font-size:12px;font-weight:700;color:#1E3A5F;margin-bottom:2px;">CDPP：綠(Y=0, 1500人) vs 紅(Y=1, 500人) 預測機率分佈</div><svg viewBox="0 0 ' + hw + " " + hh + '">' + histEls.join("") + "</svg></div>" +
        '  <div class="svg-wrap"><div style="font-size:12px;font-weight:700;color:#1E3A5F;margin-bottom:2px;">ROC 曲線（紫點 = 目前門檻位置）</div><svg viewBox="0 0 ' + rw + " " + rh + '">' + rocEls.join("") + "</svg></div>" +
        "</div>" +
        '<table class="cm-table" style="margin-bottom:10px;">' +
        '  <thead><tr><th>實際 \\ 預測</th><th>預測 = 0 (放行)</th><th>預測 = 1 (抓出來 / 介入)</th></tr></thead>' +
        "  <tbody>" +
        '    <tr><th>實際 = 0 (正常好人 1,500)</th><td class="cm-tn">TN (猜對放行)：' + tn + '</td><td class="cm-fp">FP (誤抓好人)：' + fp + "</td></tr>" +
        '    <tr><th>實際 = 1 (高風險 500)</th><td class="cm-fn">FN (漏抓壞人)：' + fn + '</td><td class="cm-tp">TP (成功抓出)：' + tp + "</td></tr>" +
        "  </tbody>" +
        "</table>" +
        '<div class="callout callout-violet" style="margin-bottom:0;">' + takeaway + "</div>";
    }

    var presets = {
      normal: { cx: 0.50, mu0: 0.35, sd0: 0.16, mu1: 0.65, sd1: 0.16 },
      perfect: { cx: 0.50, mu0: 0.20, sd0: 0.05, mu1: 0.80, sd1: 0.05 },
      random: { cx: 0.50, mu0: 0.50, sd0: 0.15, mu1: 0.50, sd1: 0.15 },
      low: { cx: 0.25, mu0: 0.35, sd0: 0.16, mu1: 0.65, sd1: 0.16 },
      high: { cx: 0.75, mu0: 0.35, sd0: 0.16, mu1: 0.65, sd1: 0.16 }
    };

    el.querySelectorAll("button[data-pre]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-pre");
        var p = presets[key];
        el.querySelector("#dp-cx").value = p.cx;
        el.querySelector("#dp-mu0").value = p.mu0;
        el.querySelector("#dp-sd0").value = p.sd0;
        el.querySelector("#dp-mu1").value = p.mu1;
        el.querySelector("#dp-sd1").value = p.sd1;
        el.querySelectorAll("button[data-pre]").forEach(function (b) {
          b.className = b.getAttribute("data-pre") === key ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        update();
      });
    });

    el.querySelectorAll("input[type='range']").forEach(function (inp) { inp.addEventListener("input", update); });
    update();
  };
})();
