(function () {
  var labs = window.CM512.labs;

  // Authentic Sim11B.Rdata (10,000 simulated policyholders: 7,480 GoodCare + 2,520 PoorCare)
  // Index k = 0..100 corresponds to cutoff p = k / 100. Each tuple is [TN, FN, FP, TP].
  var SIM11B_CM = [
    [0,0,7480,2520],[0,10,7480,2510],[12,33,7468,2487],[41,58,7439,2462],[111,85,7369,2435],
    [250,123,7230,2397],[443,145,7037,2375],[672,181,6808,2339],[943,220,6537,2300],[1206,253,6274,2267],
    [1530,289,5950,2231],[1833,327,5647,2193],[2146,367,5334,2153],[2445,392,5035,2128],[2765,425,4715,2095],
    [3073,456,4407,2064],[3356,479,4124,2041],[3649,515,3831,2005],[3902,540,3578,1980],[4146,563,3334,1957],
    [4396,592,3084,1928],[4594,619,2886,1901],[4801,647,2679,1873],[5023,678,2457,1842],[5216,703,2264,1817],
    [5382,729,2098,1791],[5543,759,1937,1761],[5694,785,1786,1735],[5830,815,1650,1705],[5958,842,1522,1678],
    [6089,865,1391,1655],[6203,897,1277,1623],[6307,924,1173,1596],[6411,948,1069,1572],[6502,969,978,1551],
    [6590,996,890,1524],[6675,1019,805,1501],[6738,1047,742,1473],[6809,1080,671,1440],[6880,1109,600,1411],
    [6941,1135,539,1385],[6994,1156,486,1364],[7044,1180,436,1340],[7101,1208,379,1312],[7143,1233,337,1287],
    [7170,1251,310,1269],[7203,1272,277,1248],[7240,1300,240,1220],[7268,1323,212,1197],[7287,1350,193,1170],
    [7321,1378,159,1142],[7346,1406,134,1114],[7368,1432,112,1088],[7388,1458,92,1062],[7396,1482,84,1038],
    [7408,1514,72,1006],[7416,1545,64,975],[7423,1576,57,944],[7428,1596,52,924],[7434,1626,46,894],
    [7441,1649,39,871],[7445,1667,35,853],[7449,1695,31,825],[7450,1721,30,799],[7454,1735,26,785],
    [7458,1766,22,754],[7462,1791,18,729],[7465,1816,15,704],[7466,1845,14,675],[7468,1863,12,657],
    [7472,1885,8,635],[7475,1899,5,621],[7475,1922,5,598],[7476,1939,4,581],[7477,1963,3,557],
    [7479,1991,1,529],[7479,2005,1,515],[7479,2024,1,496],[7479,2042,1,478],[7479,2071,1,449],
    [7479,2103,1,417],[7480,2130,0,390],[7480,2155,0,365],[7480,2175,0,345],[7480,2200,0,320],
    [7480,2228,0,292],[7480,2256,0,264],[7480,2282,0,238],[7480,2300,0,220],[7480,2325,0,195],
    [7480,2349,0,171],[7480,2371,0,149],[7480,2394,0,126],[7480,2420,0,100],[7480,2444,0,76],
    [7480,2466,0,54],[7480,2475,0,45],[7480,2494,0,26],[7480,2504,0,16],[7480,2516,0,4],
    [7480,2520,0,0]
  ];

  // Authentic 25-bin histograms of pred in Sim11B.Rdata (bins 0..1 width 0.04)
  var SIM11B_H0 = [111,832,1203,1210,1040,820,614,477,368,266,202,125,100,48,25,13,12,9,4,0,1,0,0,0,0];
  var SIM11B_H1 = [85,135,147,112,113,111,112,109,95,116,98,90,109,113,104,86,110,77,83,98,97,100,94,81,45];

  function evalCurveK(tnVal, fnVal, fpVal, tpVal) {
    var vals = [];
    var bestIdx = 0;
    var bestVal = -Infinity;
    for (var i = 0; i < SIM11B_CM.length; i++) {
      var c = SIM11B_CM[i];
      var totalK = (c[0] * tnVal + c[1] * fnVal + c[2] * fpVal + c[3] * tpVal) / 1000;
      vals.push(totalK);
      if (totalK > bestVal) {
        bestVal = totalK;
        bestIdx = i;
      }
    }
    return { vals: vals, bestIdx: bestIdx, bestCutoff: bestIdx / 100, bestVal: bestVal };
  }

  function fmtK(v) {
    var sign = v < 0 ? "-" : (v > 0 ? "+" : "");
    return sign + "K$" + Math.abs(v).toFixed(2);
  }

  function fmtMoney(v) {
    var sign = v < 0 ? "-" : (v > 0 ? "+" : "");
    return sign + "$" + Math.abs(Math.round(v)).toLocaleString();
  }

  // =========================================================================
  // Ch 11 Lab 1: Sim11B.R Web Simulator (Payoff Matrix x Expected Payoff Curve)
  // =========================================================================
  labs["ch11-payoff-sim"] = function (el) {
    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 11 互動實驗室 1（Sim11B.R 真實資料網頁版）</span><h3>報償矩陣 × 期望報酬最佳化模擬器（10,000 位模擬保戶）</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">直接載入 <code>Sim11B.Rdata</code> 的真實 10,000 筆模擬結果，免開 RStudio 就能體驗 <code>manipulate</code> 動態策略模擬！拖動四格報償觀察最佳紅點 <code>s*</code> 如何移動，並親手做完 <code>unit11B2</code> 練習 A～G。</p>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row" style="margin-bottom:12px;">' +
      '      <button class="btn btn-sm btn-primary" data-scen="default">預設情境 (0, -100, -10, -50)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-scen="noneBetter">練習 F：全不做比全做更好</button>' +
      '      <button class="btn btn-sm btn-secondary" data-scen="marketing">正獲利行銷：發券留客 (+65 / -15)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-scen="urgent">極高風險：漏抓超痛 (FN=-150)</button>' +
      "    </div>" +
      '    <div class="grid-2" style="margin-bottom:10px;">' +
      '      <div style="background:#F0FDFA;padding:10px 12px;border-radius:6px;border:1px solid #99F6E4;">' +
      '        <div class="slider-label"><span style="color:#0F766E;">TN（正常且無行動）</span><span class="val" id="p11-tn-v">$0</span></div>' +
      '        <input type="range" id="p11-tn" min="-50" max="50" step="5" value="0">' +
      '        <div class="slider-label" style="margin-top:6px;"><span style="color:#B45309;">FN（高風險漏抓：平均風險成本）</span><span class="val" id="p11-fn-v">-$100</span></div>' +
      '        <input type="range" id="p11-fn" min="-150" max="0" step="5" value="-100">' +
      "      </div>" +
      '      <div style="background:#FFF1F2;padding:10px 12px;border-radius:6px;border:1px solid #FECDD3;">' +
      '        <div class="slider-label"><span style="color:#BE123C;">FP（正常卻介入：行動成本）</span><span class="val" id="p11-fp-v">-$10</span></div>' +
      '        <input type="range" id="p11-fp" min="-100" max="0" step="5" value="-10">' +
      '        <div class="slider-label" style="margin-top:6px;"><span style="color:#1E3A5F;">TP（成功攔截：行動+剩餘風險 / 淨利）</span><span class="val" id="p11-tp-v">-$50</span></div>' +
      '        <input type="range" id="p11-tp" min="-100" max="100" step="5" value="-50">' +
      "      </div>" +
      "    </div>" +
      '    <div style="background:#F5F3FF;padding:10px 12px;border-radius:6px;border:1px solid #DDD6FE;">' +
      '      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:4px;">' +
      '        <span style="font-size:13.5px;font-weight:700;color:#6D28D9;">檢視臨界機率 Cutoff：<span id="p11-cut-v" style="font-family:var(--font-mono);">0.27</span></span>' +
      '        <div class="btn-row">' +
      '          <button class="btn btn-sm btn-primary" id="p11-jump-opt">🎯 鎖定最佳解 s*</button>' +
      '          <button class="btn btn-sm btn-secondary" id="p11-jump-0">全員都做 (0.00)</button>' +
      '          <button class="btn btn-sm btn-secondary" id="p11-jump-50">傳統門檻 (0.50)</button>' +
      '          <button class="btn btn-sm btn-secondary" id="p11-jump-1">什麼都不做 (1.00)</button>' +
      "        </div>" +
      "      </div>" +
      '      <input type="range" id="p11-cut" min="0" max="100" step="1" value="27">' +
      "    </div>" +
      "  </div>" +
      '  <div id="p11-output"></div>' +
      "</div>";

    var lastOptIdx = 27;

    function update() {
      var tn = parseInt(el.querySelector("#p11-tn").value, 10);
      var fn = parseInt(el.querySelector("#p11-fn").value, 10);
      var fp = parseInt(el.querySelector("#p11-fp").value, 10);
      var tp = parseInt(el.querySelector("#p11-tp").value, 10);
      var cutIdx = parseInt(el.querySelector("#p11-cut").value, 10);
      var cutP = cutIdx / 100;

      el.querySelector("#p11-tn-v").textContent = fmtMoney(tn);
      el.querySelector("#p11-fn-v").textContent = fmtMoney(fn);
      el.querySelector("#p11-fp-v").textContent = fmtMoney(fp);
      el.querySelector("#p11-tp-v").textContent = fmtMoney(tp);
      el.querySelector("#p11-cut-v").textContent = cutP.toFixed(2);

      var res = evalCurveK(tn, fn, fp, tp);
      lastOptIdx = res.bestIdx;

      var allDoK = res.vals[0];
      var noneDoK = res.vals[100];
      var curK = res.vals[cutIdx];
      var gainOverBestStatic = res.bestVal - Math.max(allDoK, noneDoK);

      // Left SVG: Authentic Sim11B cDPP Histogram
      var hw = 360, hh = 225, hpL = 40, hpB = 34, hpT = 24, hpR = 14;
      var hpw = hw - hpL - hpR, hph = hh - hpT - hpB;
      var numBins = SIM11B_H0.length;
      var bw = hpw / numBins;
      var maxBin = 1350;

      var histEls = [
        '<line x1="' + hpL + '" y1="' + (hpT + hph) + '" x2="' + (hpL + hpw) + '" y2="' + (hpT + hph) + '" stroke="#94A3B8"/>',
        '<line x1="' + hpL + '" y1="' + hpT + '" x2="' + hpL + '" y2="' + (hpT + hph) + '" stroke="#94A3B8"/>',
        '<text x="' + (hpL + hpw / 2) + '" y="' + (hh - 6) + '" text-anchor="middle" font-size="11" fill="#475569">預測機率 Pr(PoorCare = 1)</text>'
      ];
      for (var t = 0; t <= 10; t += 2) {
        var tx = hpL + (t / 10) * hpw;
        histEls.push('<text x="' + tx.toFixed(1) + '" y="' + (hpT + hph + 14) + '" text-anchor="middle" font-size="10" fill="#64748B">' + (t / 10).toFixed(1) + "</text>");
      }
      for (var b = 0; b < numBins; b++) {
        var bx = hpL + b * bw;
        var y0h = (SIM11B_H0[b] / maxBin) * hph;
        var y1h = (SIM11B_H1[b] / maxBin) * hph;
        if (y0h > 0) histEls.push('<rect x="' + bx.toFixed(1) + '" y="' + (hpT + hph - y0h).toFixed(1) + '" width="' + Math.max(1, bw - 1).toFixed(1) + '" height="' + y0h.toFixed(1) + '" fill="rgba(16, 185, 129, 0.42)"/>');
        if (y1h > 0) histEls.push('<rect x="' + bx.toFixed(1) + '" y="' + (hpT + hph - y1h).toFixed(1) + '" width="' + Math.max(1, bw - 1).toFixed(1) + '" height="' + y1h.toFixed(1) + '" fill="rgba(225, 29, 72, 0.50)"/>');
      }
      var optX = hpL + res.bestCutoff * hpw;
      var curX = hpL + cutP * hpw;
      histEls.push('<line x1="' + optX.toFixed(1) + '" y1="' + hpT + '" x2="' + optX.toFixed(1) + '" y2="' + (hpT + hph) + '" stroke="#BE123C" stroke-width="2.2"/>');
      histEls.push('<text x="' + Math.min(hpL + hpw - 24, Math.max(hpL + 24, optX)).toFixed(1) + '" y="' + (hpT - 7) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#BE123C">s*=' + res.bestCutoff.toFixed(2) + "</text>");
      if (cutIdx !== res.bestIdx) {
        histEls.push('<line x1="' + curX.toFixed(1) + '" y1="' + hpT + '" x2="' + curX.toFixed(1) + '" y2="' + (hpT + hph) + '" stroke="#6D28D9" stroke-width="2" stroke-dasharray="4,3"/>');
      }
      histEls.push('<rect x="' + (hpL + hpw - 116) + '" y="' + (hpT + 4) + '" width="10" height="10" fill="rgba(16,185,129,0.55)"/><text x="' + (hpL + hpw - 102) + '" y="' + (hpT + 13) + '" font-size="10.5" fill="#334155">Y=0 (7,480)</text>');
      histEls.push('<rect x="' + (hpL + hpw - 116) + '" y="' + (hpT + 19) + '" width="10" height="10" fill="rgba(225,29,72,0.58)"/><text x="' + (hpL + hpw - 102) + '" y="' + (hpT + 28) + '" font-size="10.5" fill="#334155">Y=1 (2,520)</text>');

      // Right SVG: Expected Payoff Curve (Cutoff 0..1 vs K$)
      var cw = 430, ch = 225, cpL = 58, cpB = 34, cpT = 24, cpR = 18;
      var cpw = cw - cpL - cpR, cph = ch - cpT - cpB;
      var minV = Math.min.apply(null, res.vals);
      var maxV = Math.max.apply(null, res.vals);
      var span = Math.max(20, maxV - minV);
      var yMin = minV - span * 0.14;
      var yMax = maxV + span * 0.16;

      function sx(p) { return cpL + p * cpw; }
      function sy(v) { return cpT + cph - ((v - yMin) / (yMax - yMin)) * cph; }

      var curveEls = [];
      // Horizontal grid lines (4 intervals)
      for (var g = 0; g <= 4; g++) {
        var gv = yMin + (g / 4) * (yMax - yMin);
        var gy = sy(gv);
        curveEls.push('<line x1="' + cpL + '" y1="' + gy.toFixed(1) + '" x2="' + (cpL + cpw) + '" y2="' + gy.toFixed(1) + '" stroke="#E2E8F0" stroke-dasharray="3,3"/>');
        curveEls.push('<text x="' + (cpL - 6) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#64748B">' + gv.toFixed(0) + "K</text>");
      }
      if (yMin < 0 && yMax > 0) {
        curveEls.push('<line x1="' + cpL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (cpL + cpw) + '" y2="' + sy(0).toFixed(1) + '" stroke="#94A3B8" stroke-dasharray="5,3"/>');
      }
      for (var xt = 0; xt <= 10; xt += 2) {
        var xtx = sx(xt / 10);
        curveEls.push('<text x="' + xtx.toFixed(1) + '" y="' + (cpT + cph + 14) + '" text-anchor="middle" font-size="10" fill="#64748B">' + (xt / 10).toFixed(1) + "</text>");
      }
      curveEls.push('<line x1="' + cpL + '" y1="' + (cpT + cph) + '" x2="' + (cpL + cpw) + '" y2="' + (cpT + cph) + '" stroke="#94A3B8"/>');
      curveEls.push('<line x1="' + cpL + '" y1="' + cpT + '" x2="' + cpL + '" y2="' + (cpT + cph) + '" stroke="#94A3B8"/>');

      var pts = res.vals.map(function (v, idx) {
        return sx(idx / 100).toFixed(1) + "," + sy(v).toFixed(1);
      });
      curveEls.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="#0F766E" stroke-width="2.6"/>');

      // Vertical reference line for current cutoff
      curveEls.push('<line x1="' + sx(cutP).toFixed(1) + '" y1="' + cpT + '" x2="' + sx(cutP).toFixed(1) + '" y2="' + (cpT + cph) + '" stroke="#6D28D9" stroke-width="1.5" stroke-dasharray="4,3"/>');

      // Endpoints (All Do @ 0, None Do @ 1)
      curveEls.push('<circle cx="' + sx(0).toFixed(1) + '" cy="' + sy(allDoK).toFixed(1) + '" r="4" fill="#1E3A5F"/>');
      curveEls.push('<circle cx="' + sx(1).toFixed(1) + '" cy="' + sy(noneDoK).toFixed(1) + '" r="4" fill="#B45309"/>');

      // Optimal point (red)
      var optPx = sx(res.bestCutoff), optPy = sy(res.bestVal);
      curveEls.push('<circle cx="' + optPx.toFixed(1) + '" cy="' + optPy.toFixed(1) + '" r="6.5" fill="#BE123C" stroke="#fff" stroke-width="1.8"/>');
      var optLabelX = Math.min(cpL + cpw - 58, Math.max(cpL + 58, optPx));
      curveEls.push('<text x="' + optLabelX.toFixed(1) + '" y="' + Math.max(cpT - 6, optPy - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#BE123C">最佳 ' + fmtK(res.bestVal) + " @ " + res.bestCutoff.toFixed(2) + "</text>");

      // Current inspected cutoff marker
      if (cutIdx !== res.bestIdx) {
        curveEls.push('<circle cx="' + sx(cutP).toFixed(1) + '" cy="' + sy(curK).toFixed(1) + '" r="5" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.4"/>');
      }

      curveEls.push('<text x="' + (cpL + cpw / 2) + '" y="' + (ch - 6) + '" text-anchor="middle" font-size="11" fill="#475569">臨界機率 Cutoff（左：全員都做 → 右：全不做）</text>');
      curveEls.push('<text x="15" y="' + (cpT + cph / 2) + '" text-anchor="middle" transform="rotate(-90 15 ' + (cpT + cph / 2) + ')" font-size="11" fill="#475569">總期望報酬 (K$)</text>');

      // Confusion matrix breakdown at current cutoff
      var cm = SIM11B_CM[cutIdx];
      var tnC = cm[0], fnC = cm[1], fpC = cm[2], tpC = cm[3];
      var tnSum = tnC * tn, fnSum = fnC * fn, fpSum = fpC * fp, tpSum = tpC * tp;

      var staticCmp = noneDoK > allDoK
        ? "⚠️ 在這組報償下，「<strong>什麼都不做 (" + fmtK(noneDoK) + ")</strong>」比「全員都做 (" + fmtK(allDoK) + ")」還要好！盲目全員介入反而虧更多。"
        : (allDoK > noneDoK
          ? "📌 在這組報償下，「全員都做 (" + fmtK(allDoK) + ")」比「什麼都不做 (" + fmtK(noneDoK) + ")」好；但用模型挑出最佳臨界機率 <strong>s* = " + res.bestCutoff.toFixed(2) + "</strong>，能再額外多省／多賺 <strong>" + fmtK(gainOverBestStatic) + "</strong>！"
          : "⚖️ 全做與全不做剛好打平，靠模型設定門檻 s* = " + res.bestCutoff.toFixed(2) + " 能創造額外價值 " + fmtK(gainOverBestStatic) + "。");

      el.querySelector("#p11-output").innerHTML =
        '<div class="kpi-strip">' +
        '  <div class="kpi-box"><div class="kpi-label">最佳臨界機率 s*</div><div class="kpi-value" style="color:#BE123C;">' + res.bestCutoff.toFixed(2) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">最佳期望報酬</div><div class="kpi-value" style="color:#0F766E;">' + fmtK(res.bestVal) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">全員都做 (c=0.00)</div><div class="kpi-value" style="color:#1E3A5F;">' + fmtK(allDoK) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">全不做 (c=1.00)</div><div class="kpi-value" style="color:#B45309;">' + fmtK(noneDoK) + "</div></div>" +
        '  <div class="kpi-box"><div class="kpi-label">目前檢視 (c=' + cutP.toFixed(2) + ')</div><div class="kpi-value" style="color:#6D28D9;">' + fmtK(curK) + "</div></div>" +
        "</div>" +
        '<div class="grid-2" style="grid-template-columns: 1fr 1.25fr; margin-bottom:12px;">' +
        '  <div class="svg-wrap"><div style="font-size:12px;font-weight:700;color:#1E3A5F;margin-bottom:2px;">Sim11B 預測機率分佈 (cDPP) 與門檻線</div><svg viewBox="0 0 ' + hw + " " + hh + '">' + histEls.join("") + "</svg></div>" +
        '  <div class="svg-wrap"><div style="font-size:12px;font-weight:700;color:#1E3A5F;margin-bottom:2px;">期望報酬曲線：sum(cm * payoff) / 1000</div><svg viewBox="0 0 ' + cw + " " + ch + '">' + curveEls.join("") + "</svg></div>" +
        "</div>" +
        '<table class="cm-table" style="margin-bottom:10px;">' +
        '  <thead><tr><th>目前門檻 Cutoff = ' + cutP.toFixed(2) + '（實際 \\ 行動）</th><th>NoAct（預測 ≤ ' + cutP.toFixed(2) + '，不行動）</th><th>Act（預測 > ' + cutP.toFixed(2) + '，採取行動）</th></tr></thead>' +
        "  <tbody>" +
        '    <tr><th>實際 = 0（正常保戶 7,480）</th><td class="cm-tn">TN：' + tnC.toLocaleString() + " 人 × " + fmtMoney(tn) + "<br/><small>小計 " + fmtMoney(tnSum) + '</small></td><td class="cm-fp">FP：' + fpC.toLocaleString() + " 人 × " + fmtMoney(fp) + "<br/><small>小計 " + fmtMoney(fpSum) + "</small></td></tr>" +
        '    <tr><th>實際 = 1（高風險 2,520）</th><td class="cm-fn">FN：' + fnC.toLocaleString() + " 人 × " + fmtMoney(fn) + "<br/><small>小計 " + fmtMoney(fnSum) + '</small></td><td class="cm-tp">TP：' + tpC.toLocaleString() + " 人 × " + fmtMoney(tp) + "<br/><small>小計 " + fmtMoney(tpSum) + "</small></td></tr>" +
        "  </tbody>" +
        "</table>" +
        '<div class="callout callout-teal" style="margin-bottom:0;">' + staticCmp + "</div>";
    }

    var scenarios = {
      default: { tn: 0, fn: -100, fp: -10, tp: -50, cut: 27 },
      noneBetter: { tn: 0, fn: -100, fp: -35, tp: -65, cut: 48 },
      marketing: { tn: 0, fn: 0, fp: -15, tp: 65, cut: 27 },
      urgent: { tn: 0, fn: -150, fp: -10, tp: -45, cut: 14 }
    };

    el.querySelectorAll("button[data-scen]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-scen");
        var sc = scenarios[key];
        el.querySelector("#p11-tn").value = sc.tn;
        el.querySelector("#p11-fn").value = sc.fn;
        el.querySelector("#p11-fp").value = sc.fp;
        el.querySelector("#p11-tp").value = sc.tp;
        var res = evalCurveK(sc.tn, sc.fn, sc.fp, sc.tp);
        el.querySelector("#p11-cut").value = res.bestIdx;
        el.querySelectorAll("button[data-scen]").forEach(function (b) {
          b.className = b.getAttribute("data-scen") === key ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        update();
      });
    });

    el.querySelector("#p11-jump-opt").addEventListener("click", function () {
      el.querySelector("#p11-cut").value = lastOptIdx;
      update();
    });
    el.querySelector("#p11-jump-0").addEventListener("click", function () {
      el.querySelector("#p11-cut").value = 0;
      update();
    });
    el.querySelector("#p11-jump-50").addEventListener("click", function () {
      el.querySelector("#p11-cut").value = 50;
      update();
    });
    el.querySelector("#p11-jump-1").addEventListener("click", function () {
      el.querySelector("#p11-cut").value = 100;
      update();
    });

    el.querySelectorAll("input[type='range']").forEach(function (inp) {
      inp.addEventListener("input", update);
    });
    update();
  };

  // =========================================================================
  // Ch 11 Lab 2: 5 Intervention Strategies Optimizer (unit11B2 Q.H & Q.I)
  // =========================================================================
  labs["ch11-multi-strategy"] = function (el) {
    var baseDrugs = [
      { id: "drug_1", name: "方案 1 (drug_1)", cost: 5, remainRisk: 70, color: "#64748B" },
      { id: "drug_2", name: "方案 2 (drug_2)", cost: 10, remainRisk: 60, color: "#2563EB" },
      { id: "drug_3", name: "方案 3 (drug_3)", cost: 15, remainRisk: 50, color: "#D97706" },
      { id: "drug_4", name: "方案 4 (drug_4)", cost: 20, remainRisk: 40, color: "#0F766E" },
      { id: "drug_5", name: "方案 5 (drug_5)", cost: 35, remainRisk: 30, color: "#BE123C" }
    ];

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 11 互動實驗室 2（unit11B2 練習 H &amp; I 策略優化）</span><h3>五種介入方案對決：如何同時挑出「最佳方案 × 最佳門檻」？</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">重現 <code>unit11B2.Rmd</code> 最後的 <code>ggplotly</code> 五條方案曲線！未介入風險成本皆為 <code>-$100</code>；拖動垂直掃描線比較不同門檻下的勝負，還能設計你的「第 6 種自訂方案」挑戰冠軍 <code>drug_4</code>！</p>' +
      '  <div class="lab-controls">' +
      '    <div class="slider-group">' +
      '      <div class="slider-label"><span style="color:#6D28D9;">垂直掃描線：檢視臨界機率 Cutoff</span><span class="val" id="ms-cut-v">0.43</span></div>' +
      '      <input type="range" id="ms-cut" min="0" max="100" step="1" value="43">' +
      "    </div>" +
      '    <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #CBD5E1;">' +
      '      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
      '        <label style="font-size:13.5px;font-weight:700;color:#6D28D9;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">' +
      '          <input type="checkbox" id="ms-custom-on"> 疊加「我的自訂第 6 方案」來挑戰全場冠軍' +
      "        </label>" +
      '        <span class="muted-text" style="font-size:12.5px;">TP 成本 = -(行動成本 + 剩餘風險)</span>' +
      "      </div>" +
      '      <div class="grid-2">' +
      '        <div class="slider-group"><div class="slider-label"><span>自訂行動成本 (FP)</span><span class="val" id="ms-cc-v">$12</span></div><input type="range" id="ms-cc" min="2" max="45" step="1" value="12"></div>' +
      '        <div class="slider-group"><div class="slider-label"><span>自訂介入後剩餘風險</span><span class="val" id="ms-cr-v">$45</span></div><input type="range" id="ms-cr" min="10" max="85" step="5" value="45"></div>' +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      '  <div id="ms-output"></div>' +
      "</div>";

    function update() {
      var cutIdx = parseInt(el.querySelector("#ms-cut").value, 10);
      var cutP = cutIdx / 100;
      var customOn = el.querySelector("#ms-custom-on").checked;
      var cCost = parseInt(el.querySelector("#ms-cc").value, 10);
      var cRemain = parseInt(el.querySelector("#ms-cr").value, 10);

      el.querySelector("#ms-cut-v").textContent = cutP.toFixed(2);
      el.querySelector("#ms-cc-v").textContent = "$" + cCost;
      el.querySelector("#ms-cr-v").textContent = "$" + cRemain;

      var strategies = baseDrugs.slice();
      if (customOn) {
        strategies.push({
          id: "custom",
          name: "你的自訂方案",
          cost: cCost,
          remainRisk: cRemain,
          color: "#7C3AED",
          dashed: true
        });
      }

      var computed = strategies.map(function (st) {
        var fp = -st.cost;
        var tp = -(st.cost + st.remainRisk);
        var res = evalCurveK(0, -100, fp, tp);
        return {
          st: st,
          fp: fp,
          tp: tp,
          res: res,
          curVal: res.vals[cutIdx],
          savedVsNone: res.bestVal - res.vals[100]
        };
      });

      var winner = computed[0];
      computed.forEach(function (item) {
        if (item.res.bestVal > winner.res.bestVal) winner = item;
      });

      // Multi-curve SVG
      var w = 720, h = 290, padL = 62, padB = 38, padT = 36, padR = 24;
      var pw = w - padL - padR, ph = h - padT - padB;
      var allVals = [];
      computed.forEach(function (item) { allVals = allVals.concat(item.res.vals); });
      var rawMin = Math.min.apply(null, allVals);
      var rawMax = Math.max.apply(null, allVals);
      var yMin = Math.min(-320, rawMin - 12);
      var yMax = rawMax + Math.max(24, (rawMax - yMin) * 0.16);

      function sx(p) { return padL + p * pw; }
      function sy(v) { return padT + ph - ((v - yMin) / (yMax - yMin)) * ph; }

      var els = [];
      // Grid lines
      for (var g = 0; g <= 5; g++) {
        var gv = yMin + (g / 5) * (yMax - yMin);
        var gy = sy(gv);
        els.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (padL + pw) + '" y2="' + gy.toFixed(1) + '" stroke="#E2E8F0" stroke-dasharray="3,3"/>');
        els.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#64748B">' + gv.toFixed(0) + "K</text>");
      }
      // Baseline: Do nothing (-252K) — place label cleanly in bottom-right open area below line
      var noneY = sy(-252);
      els.push('<line x1="' + padL + '" y1="' + noneY.toFixed(1) + '" x2="' + (padL + pw) + '" y2="' + noneY.toFixed(1) + '" stroke="#B45309" stroke-width="1.2" stroke-dasharray="6,4"/>');
      els.push('<text x="' + (padL + pw - 6) + '" y="' + (noneY + 15).toFixed(1) + '" text-anchor="end" font-size="10.5" font-weight="600" fill="#B45309">基準線：什麼都不做 (-K$252.00)</text>');

      for (var xt = 0; xt <= 10; xt++) {
        var xtx = sx(xt / 10);
        els.push('<text x="' + xtx.toFixed(1) + '" y="' + (padT + ph + 16) + '" text-anchor="middle" font-size="11" fill="#64748B">' + (xt / 10).toFixed(1) + "</text>");
      }
      els.push('<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>');
      els.push('<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>');

      // Scanline
      els.push('<line x1="' + sx(cutP).toFixed(1) + '" y1="' + padT + '" x2="' + sx(cutP).toFixed(1) + '" y2="' + (padT + ph) + '" stroke="#6D28D9" stroke-width="1.6" stroke-dasharray="4,3"/>');
      els.push('<text x="' + Math.min(padL + pw - 42, Math.max(padL + 42, sx(cutP))).toFixed(1) + '" y="' + (padT - 12) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6D28D9">目前檢視 c=' + cutP.toFixed(2) + "</text>");

      // Draw curves & peak dots
      computed.forEach(function (item) {
        var isWin = item.st.id === winner.st.id;
        var pts = item.res.vals.map(function (v, idx) {
          return sx(idx / 100).toFixed(1) + "," + sy(v).toFixed(1);
        });
        els.push(
          '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + item.st.color + '" stroke-width="' + (isWin ? "3.2" : "2.0") + '"' +
          (item.st.dashed ? ' stroke-dasharray="6,3"' : "") + ' opacity="' + (isWin ? "1" : "0.85") + '"/>'
        );
        var px = sx(item.res.bestCutoff), py = sy(item.res.bestVal);
        els.push('<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (isWin ? "6" : "4") + '" fill="' + item.st.color + '" stroke="#fff" stroke-width="1.5"/>');
      });

      // Highlight winner annotation safely above peak dot with white halo background
      var wx = sx(winner.res.bestCutoff), wy = sy(winner.res.bestVal);
      var winLabelX = Math.min(padL + pw - 115, Math.max(padL + 115, wx));
      var winLabelY = Math.max(padT + 12, wy - 13);
      els.push('<text x="' + winLabelX.toFixed(1) + '" y="' + winLabelY.toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + winner.st.color + '" stroke="#FFFFFF" stroke-width="3.5" paint-order="stroke">★ 冠軍 ' + winner.st.name + "：" + fmtK(winner.res.bestVal) + " @ " + winner.res.bestCutoff.toFixed(2) + "</text>");

      els.push('<text x="' + (padL + pw / 2) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="12" fill="#475569">臨界機率 Cutoff（0.00 = 全員都做；1.00 = 什麼都不做）</text>');
      els.push('<text x="16" y="' + (padT + ph / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + ph / 2) + ')" font-size="12" fill="#475569">總期望報酬 (K$)</text>');

      // Legend pills
      var legendHtml = computed
        .map(function (item) {
          var isWin = item.st.id === winner.st.id;
          return (
            '<span class="pill-badge" style="background:' + (isWin ? item.st.color : "#F8FAFC") + ";color:" + (isWin ? "#FFFFFF" : item.st.color) + ";border:1px solid " + item.st.color + ';">' +
            (isWin ? "🏆 " : "● ") + item.st.name + "</span>"
          );
        })
        .join(" ");

      // Table rows
      var rowsHtml = computed
        .map(function (item) {
          var isWin = item.st.id === winner.st.id;
          return (
            '<tr class="' + (isWin ? "row-highlight" : "") + '">' +
            '<td><strong style="color:' + item.st.color + ';">' + (isWin ? "🏆 " : "") + item.st.name + "</strong></td>" +
            "<td>-$" + item.st.cost + "</td>" +
            "<td>-$" + item.st.remainRisk + "</td>" +
            "<td>" + fmtMoney(item.tp) + "</td>" +
            '<td style="font-family:var(--font-mono);color:#6D28D9;">' + fmtK(item.curVal) + "</td>" +
            '<td style="font-family:var(--font-mono);font-weight:700;">' + item.res.bestCutoff.toFixed(2) + "</td>" +
            '<td style="font-family:var(--font-mono);font-weight:700;color:' + (isWin ? "#0F766E" : "#1E293B") + ';">' + fmtK(item.res.bestVal) + "</td>" +
            '<td style="font-family:var(--font-mono);color:#0F766E;">+' + "K$" + item.savedVsNone.toFixed(2) + "</td>" +
            "</tr>"
          );
        })
        .join("");

      el.querySelector("#ms-output").innerHTML =
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">' + legendHtml + "</div>" +
        '<div class="svg-wrap" style="margin-bottom:12px;"><svg viewBox="0 0 ' + w + " " + h + '">' + els.join("") + "</svg></div>" +
        '<div style="overflow-x:auto;margin-bottom:10px;">' +
        '  <table class="data-table">' +
        '    <thead><tr><th>介入方案</th><th>行動成本 (FP)</th><th>剩餘風險</th><th>TP 總成本</th><th>在 c=' + cutP.toFixed(2) + ' 報酬</th><th>最佳門檻 s*</th><th>最佳期望報酬</th><th>比全不做省下</th></tr></thead>' +
        "    <tbody>" + rowsHtml + "</tbody>" +
        "  </table>" +
        "</div>" +
        '<div class="callout callout-amber" style="margin-bottom:0;">💡 <strong>策略直覺：</strong>注意五個預設方案中，<strong>越貴的方案，最佳臨界機率 s* 越高</strong>（從 0.27 → 0.36 → 0.43 → 0.48）！因為出手越昂貴，就越要鎖定「最有把握是高風險」的保戶才值得花錢。而 <code>drug_5</code> 雖然降險最多，但成本暴衝到 $35 導致邊際效益不划算，反由 <strong>drug_4 (-K$207.10 @ 0.43)</strong> 奪冠！</div>';
    }

    el.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("input", update);
      inp.addEventListener("change", update);
    });
    update();
  };

  // =========================================================================
  // Ch 11 Lab 3: unit11A2 Model Showdown (2-Var glm1 vs Full-Var glm2)
  // =========================================================================
  labs["ch11-model-compare"] = function (el) {
    // Authentic R outputs from unit11A2.Rmd (quality.csv, set.seed(88), 75/25 split)
    var data = {
      test: {
        title: "測試集 Testing (N = 32｜24 正常, 8 高風險) — 檢驗真實泛化能力",
        m1: { name: "glm1 (2 變數)", acc: 0.8125, sens: 0.3750, spec: 0.9583, auc: 0.7995, tn: 23, fp: 1, fn: 5, tp: 3 },
        m2: { name: "glm2 (11 變數)", acc: 0.8438, sens: 0.5000, spec: 0.9583, auc: 0.8646, tn: 23, fp: 1, fn: 4, tp: 4 },
        note: "🏆 測試集全面勝出！在維持同樣高明確性 (SPEC=95.8%) 下，glm2 的敏感性從 37.5% 拉升到 50.0%，整體辨識率 AUC 也從 0.799 躍升到 0.865，證明多變數模型在此案中沒有過擬合，反而抓到更多真實訊號。"
      },
      train: {
        title: "訓練集 Training (N = 99｜74 正常, 25 高風險) — 看出 ACC 的盲點",
        m1: { name: "glm1 (2 變數)", acc: 0.8081, sens: 0.4000, spec: 0.9459, auc: 0.7746, tn: 70, fp: 4, fn: 15, tp: 10 },
        m2: { name: "glm2 (11 變數)", acc: 0.7980, sens: 0.4400, spec: 0.9189, auc: 0.8757, tn: 68, fp: 6, fn: 14, tp: 11 },
        note: "🔍 驚人發現！如果只看訓練集 cutoff=0.5 的準確率 (ACC)，glm2 (79.8%) 竟然比 glm1 (80.8%) 低 1%！但一看整體辨識率 AUC，glm2 (0.876) 卻大贏 glm1 (0.775) 超過 0.10——這正是老師說「類別模型看 AUC 比看 ACC 重要」的最佳證明！"
      }
    };

    var currentSplit = "test";

    el.innerHTML =
      '<div class="lab-card">' +
      '  <div class="lab-header"><div><span class="lab-tag">Ch 11 互動實驗室 3（unit11A2 練習 A～F 實測）</span><h3>雙變數模型 (glm1) vs 多變數模型 (glm2) 實戰對決</h3></div></div>' +
      '  <p class="muted-text" style="margin-top:0;">對比 <code>unit11A2.Rmd</code> 中 <code>glm1 (OfficeVisits + Narcotics)</code> 與 <code>glm2 (排除 MemberID 與共線欄位 TotalVisits)</code> 的真實 R 運算結果，切換「測試集 / 訓練集」感受為什麼看 <strong>AUC</strong> 比單看 <strong>ACC</strong> 更準確！</p>' +
      '  <div class="lab-controls">' +
      '    <div class="btn-row">' +
      '      <button class="btn btn-sm btn-primary" data-split="test">🎯 測試集 Testing (N=32，期末考)</button>' +
      '      <button class="btn btn-sm btn-secondary" data-split="train">📝 訓練集 Training (N=99，模擬考)</button>' +
      "    </div>" +
      "  </div>" +
      '  <div id="mc-output"></div>' +
      "</div>";

    function render() {
      var d = data[currentSplit];
      var metrics = [
        { key: "acc", label: "準確率 ACC (c=0.5)" },
        { key: "sens", label: "敏感性 SENS (抓高風險)" },
        { key: "spec", label: "明確性 SPEC (放行正常)" },
        { key: "auc", label: "辨識率 AUC ★ (總實力)" }
      ];

      var w = 620, h = 230, padL = 52, padB = 42, padT = 24, padR = 20;
      var pw = w - padL - padR, ph = h - padT - padB;
      var groupW = pw / metrics.length;
      var barW = 34;

      var els = [];
      for (var g = 0; g <= 5; g++) {
        var gv = g * 0.2;
        var gy = padT + ph - gv * ph;
        els.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (padL + pw) + '" y2="' + gy.toFixed(1) + '" stroke="#E2E8F0" stroke-dasharray="3,3"/>');
        els.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#64748B">' + (gv * 100).toFixed(0) + "%</text>");
      }
      els.push('<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (padL + pw) + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>');
      els.push('<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="#94A3B8"/>');

      metrics.forEach(function (m, idx) {
        var gx = padL + idx * groupW + groupW / 2;
        var v1 = d.m1[m.key], v2 = d.m2[m.key];
        var h1 = v1 * ph, h2 = v2 * ph;
        var isAuc = m.key === "auc";

        if (isAuc) {
          els.push('<rect x="' + (gx - barW - 12).toFixed(1) + '" y="' + padT + '" width="' + (barW * 2 + 24).toFixed(1) + '" height="' + ph + '" rx="6" fill="rgba(15, 118, 110, 0.07)"/>');
        }

        els.push('<rect x="' + (gx - barW - 3).toFixed(1) + '" y="' + (padT + ph - h1).toFixed(1) + '" width="' + barW + '" height="' + h1.toFixed(1) + '" rx="3" fill="#94A3B8"/>');
        els.push('<text x="' + (gx - barW / 2 - 3).toFixed(1) + '" y="' + (padT + ph - h1 - 5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">' + (isAuc ? v1.toFixed(3) : (v1 * 100).toFixed(1) + "%") + "</text>");

        els.push('<rect x="' + (gx + 3).toFixed(1) + '" y="' + (padT + ph - h2).toFixed(1) + '" width="' + barW + '" height="' + h2.toFixed(1) + '" rx="3" fill="' + (isAuc ? "#0F766E" : "#1E3A5F") + '"/>');
        els.push('<text x="' + (gx + barW / 2 + 3).toFixed(1) + '" y="' + (padT + ph - h2 - 5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (isAuc ? "#0F766E" : "#1E3A5F") + '">' + (isAuc ? v2.toFixed(3) : (v2 * 100).toFixed(1) + "%") + "</text>");

        els.push('<text x="' + gx.toFixed(1) + '" y="' + (padT + ph + 18) + '" text-anchor="middle" font-size="11.5" font-weight="' + (isAuc ? "700" : "600") + '" fill="' + (isAuc ? "#0F766E" : "#334155") + '">' + m.label + "</text>");
      });

      el.querySelector("#mc-output").innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
        '  <div style="font-size:13.5px;font-weight:700;color:#1E3A5F;">' + d.title + "</div>" +
        '  <div style="font-size:12px;display:flex;gap:12px;"><span><span style="display:inline-block;width:10px;height:10px;background:#94A3B8;border-radius:2px;"></span> glm1 (2 變數)</span><span><span style="display:inline-block;width:10px;height:10px;background:#1E3A5F;border-radius:2px;"></span> glm2 (11 變數，排除 ID 與 TotalVisits)</span></div>' +
        "</div>" +
        '<div class="svg-wrap" style="margin-bottom:12px;"><svg viewBox="0 0 ' + w + " " + h + '">' + els.join("") + "</svg></div>" +
        '<div class="grid-2" style="margin-bottom:10px;">' +
        '  <table class="cm-table"><thead><tr><th colspan="3">glm1 (2 變數) 混淆矩陣 @ 0.5</th></tr><tr><th>實際 \\ 預測</th><th>Pred=0</th><th>Pred=1</th></tr></thead><tbody><tr><th>Actual=0</th><td class="cm-tn">TN: ' + d.m1.tn + '</td><td class="cm-fp">FP: ' + d.m1.fp + '</td></tr><tr><th>Actual=1</th><td class="cm-fn">FN: ' + d.m1.fn + '</td><td class="cm-tp">TP: ' + d.m1.tp + "</td></tr></tbody></table>" +
        '  <table class="cm-table"><thead><tr><th colspan="3">glm2 (11 變數) 混淆矩陣 @ 0.5</th></tr><tr><th>實際 \\ 預測</th><th>Pred=0</th><th>Pred=1</th></tr></thead><tbody><tr><th>Actual=0</th><td class="cm-tn">TN: ' + d.m2.tn + '</td><td class="cm-fp">FP: ' + d.m2.fp + '</td></tr><tr><th>Actual=1</th><td class="cm-fn">FN: ' + d.m2.fn + '</td><td class="cm-tp">TP: ' + d.m2.tp + "</td></tr></tbody></table>" +
        "</div>" +
        '<div class="callout callout-violet" style="margin-bottom:0;">' + d.note + "</div>";
    }

    el.querySelectorAll("button[data-split]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentSplit = btn.getAttribute("data-split");
        el.querySelectorAll("button[data-split]").forEach(function (b) {
          b.className = b.getAttribute("data-split") === currentSplit ? "btn btn-sm btn-primary" : "btn btn-sm btn-secondary";
        });
        render();
      });
    });

    render();
  };
})();
