(function () {
  window.CM512.chapters.push({
    id: "ch-11",
    num: "11",
    stageId: "stage-4",
    title: "從預測到決策：報償矩陣、期望報酬與策略優化",
    subtitle: "UNIT 11A2 + 11B2｜模型準確性對決 (AUC vs ACC)、Sim11B 策略模擬與多方案優化",
    oneLiner: "模型預測準確只是「上半場」；把混淆矩陣乘上「報償矩陣」算出期望報酬，找出最佳臨界機率與最賺錢的介入方案，才是商業決策的「下半場」！",
    mbaAnalogy: {
      title: "保險公司的醫療預防預算：每張保單都是成本與風險的精算",
      story: "延續 Ch 10 的糖尿病患照護案例：模型幫 10,000 位保戶算出了「照護不良 (PoorCare=1)」的風險機率。現在你是保險公司營運長：如果對一位高風險保戶「什麼都不做 (FN)」，未來發生併發症平均賠付 $100；如果提早派個案管理師介入，行動成本是 $10，但能把高風險保戶的風險降到 $40（總花費 TP = -$50），可是若誤對健康保戶介入就會白花 $10 (FP)。你該選哪一條臨界機率線才最省錢？如果有 5 種不同價位與療效的照護方案，又該選哪一種？這就是「從預測到決策」的核心戰場！"
    },
    coreConcepts: [
      {
        title: "1. [Unit 11A2] 類別模型評估與對決：為什麼辨識率 (AUC) 比準確率 (ACC) 更關鍵？",
        summary: "在線性迴歸我們用 SSE / RMSE / R² 選模型；但在類別模型中，Accuracy 只是「把門檻硬切在 0.5」時的單點快照，真正衡量模型本質實力的是不受門檻影響的 AUC。",
        bullets: [
          "雙變數模型 (glm1：OfficeVisits + Narcotics) vs 全變數模型 (glm2：排除 MemberID 與 TotalVisits)：在 quality.csv（Train 99 人 / Test 32 人）實測中，glm2 的訓練集 ACC（79.8%）看似比 glm1（80.8%）略低，但整體辨識率 AUC 卻從 0.775 大幅躍升至 0.876！",
          "測試集見真章：glm2 的測試集 ACC 提升到 84.4%（glm1 為 81.3%）、敏感性 SENS 從 37.5% 提升到 50.0%、測試集 AUC 從 0.799 躍升至 0.865——新增有效特徵確實提升了泛化辨識力！",
          "資料前處理避雷：建 glm2 時必須排除第 1 欄 MemberID（無預測意義的編號）與第 8 欄 TotalVisits（因為 TotalVisits = InpatientDays + ERVisits + OfficeVisits，存在完全共線性！）。",
          "CDPP + ROC 雙視角：用 cDPPSIM.R 調整綠群 (Y=0) 與紅群 (Y=1) 的分佈，能直覺看見「兩座山峰分越開 → AUC 越高」；移動臨界機率線只會沿著 ROC 曲線滑動（權衡 SENS 與 SPEC），不會改變 AUC。"
        ],
        highlight: "卓老師核心原則：選「最佳模型」看測試集 AUC（本質辨識力）；決定「怎麼執行」才看臨界機率與商業報償！"
      },
      {
        title: "2. [Unit 11B2] 從預測到決策的五步公式：混淆矩陣 × 報償矩陣 ＝ 總期望報酬",
        summary: "預測機率本身不能直接幫公司賺錢或省錢，必須引入「報償矩陣 (Payoff Matrix)」把對錯四格全部換算成真實金錢！",
        bullets: [
          "四格商業涵義（以預防性醫療為例）：TN = $0（正常人不介入，沒事）、FN = -$100（漏抓高風險病患，承擔高額醫療風險成本）、FP = -$10（對正常人做了多餘介入，白花預防成本）、TP = -$50（成功攔截高風險病患：預防成本 $10 + 降低後的風險成本 $40）。",
          "總期望報酬公式：對每一個候選臨界機率 p（0.00 到 1.00，間隔 0.01），算出混淆矩陣 cm(p)，再與報償矩陣逐格相乘加總：sum(cm * payoff)。",
          "為什麼要將樣本擴大成 10,000 筆 (Sim11B.Rdata)？原始資料僅 131 筆，期望報酬曲線會呈鋸齒狀劇烈跳動；用 MASS::mvrnorm() 依原本均值與共變異數模擬出 7,480 位正常保戶與 2,520 位高風險保戶後，曲線才平滑、貼近真實商業大數據。",
          "預設情境實測（10,000 保戶）：最佳臨界機率 s* = 0.27，期望報酬為 -K$183.11（比「什麼都不做」cutoff=1 的 -K$252.00 省下 K$68.89；也比「全員都做」cutoff=0 的 -K$200.80 省下 K$17.69！）。"
        ],
        highlight: "關鍵洞見：最佳門檻 s* = 0.27 遠低於直覺的 0.50！因為漏抓一位病患要賠 $100、誤抓一位只需花 $10，兩者代價懸殊，寧可降低門檻提早攔截！"
      },
      {
        title: "3. [Unit 11B2] 策略模擬與多方案優化：不是最便宜就好，也不是最有效就贏！",
        summary: "實務上企業通常不只一種行動方案，必須同時比較「不同介入成本 × 不同降險效果」在各自最佳門檻下的整體期望報酬。",
        bullets: [
          "何時「全不做」比「全做」更好？當行動成本 (FP) 過高、介入降險幅度太小，或事件發生機率很低時（例如：對所有一般會員全面寄送高價實體禮盒或做昂貴侵入式檢查），全做會造成大量浪費，反而不如什麼都不做。",
          "五種介入方案對決 (unit11B2 練習 H & I)：比較成本 $5/$10/$15/$20/$35、分別將風險從 $100 降至 $70/$60/$50/$40/$30 的五種方法（drug_1 ~ drug_5）：",
          "結果揭曉：最便宜的 drug_1 (-K$217.56 @ 0.27) 降險太弱；降險最多的 drug_5 (-K$217.53 @ 0.48) 成本太貴；反而是中上成本、性價比最高的 drug_4（成本 $20、降險後剩 $40 → TP=-60）在臨界機率 0.43 拿下全場最高期望報酬 -K$207.10！",
          "延伸至大豐超市 (Ta Feng) 行銷分析流程：探索分群（找目標客群）→ 監督式預測（回購機率、預期獲利、終生價值）→ 商業假設（設計至少兩套行銷方案與成本效益參數）→ 市場模擬與策略優化（挑出最佳方案、最佳門檻與最佳名單）。"
        ]
      }
    ],
    interactiveIds: ["ch11-payoff-sim", "ch11-multi-strategy", "ch11-model-compare"],
    rCheatsheet: [
      {
        label: "1. 定義報償矩陣並掃描最佳臨界機率 (unit11B2)",
        code: "payoff = matrix(c(0, -100, -10, -50), 2, 2)\nrownames(payoff) = c(\"FALSE\", \"TRUE\")\ncolnames(payoff) = c(\"NoAct\", \"Act\")\n\ncutoff = seq(0, 1, 0.01)\nresult = sapply(cutoff, function(p) {\n  cm = table(factor(y == 1, c(F, T)), factor(pred > p, c(F, T)))\n  sum(cm * payoff)   # 混淆矩陣與報償矩陣逐格相乘加總\n})\ni = which.max(result)\nc(opt_cutoff = cutoff[i], opt_payoff = result[i])",
        note: "一定要用 factor(..., c(F, T)) 固定兩列兩行順序！否則當 cutoff = 0 或 1 導致某一格為 0 人時，table() 會少一行而無法與 2×2 矩陣相乘。"
      },
      {
        label: "2. 擴大為 10,000 筆模擬資料讓決策曲線平滑 (MASS::mvrnorm)",
        code: "library(MASS)\nd0 = subset(D, PoorCare == 0)\nd1 = subset(D, PoorCare == 1)\nA0 = mvrnorm(7480, colMeans(d0[, 4:5]), cov(d0[, 4:5]))\nA1 = mvrnorm(2520, colMeans(d1[, 4:5]), cov(d1[, 4:5]))\nA = rbind(A0, A1) %>% as.data.frame()\nA$PoorCare = c(rep(0L, 7480), rep(1L, 2520))\npred = predict(glm1, A, type = \"response\")",
        note: "保留原始資料中 OfficeVisits 與 Narcotics 的平均值與共變異數結構，放大至 10K 筆（正例比例維持 25.2%），即為 Sim11B.Rdata 的來源。"
      },
      {
        label: "3. 批次比較 5 種介入方案並畫互動圖 (ggplotly)",
        code: "PMX = list(\n  c(0,-100, -5,-75), c(0,-100,-10,-70), c(0,-100,-15,-65),\n  c(0,-100,-20,-60), c(0,-100,-35,-65)\n) %>% lapply(matrix, nrow = 2, ncol = 2)\n\ndf = do.call(rbind, lapply(seq_along(PMX), function(i) {\n  r = sapply(cutoff, function(p) {\n    cm = table(factor(y == 1, c(F, T)), factor(pred > p, c(F, T)))\n    sum(cm * PMX[[i]])\n  })\n  data.frame(drug = paste0(\"drug_\", i), cutoff = cutoff, exp.payoff = r)\n}))\ndf %>% group_by(drug) %>% slice_max(exp.payoff, n = 1)  # 各方案最佳點",
        note: "TP 格的數值 = -(行動成本 + 降低後的風險成本)，例如 drug_4 是 -(20 + 40) = -60。"
      },
      {
        label: "4. 比較雙變數與全變數邏輯式迴歸 (unit11A2)",
        code: "glm1 = glm(PoorCare ~ OfficeVisits + Narcotics, TR, family = binomial)\nglm2 = glm(PoorCare ~ ., TR[, -c(1, 8)], family = binomial) # 排除 MemberID 與 TotalVisits\n\np1_ts = predict(glm1, TS, type = \"response\")\np2_ts = predict(glm2, TS, type = \"response\")\nc(AUC_glm1 = colAUC(p1_ts, TS$PoorCare), AUC_glm2 = colAUC(p2_ts, TS$PoorCare))",
        note: "排除第 8 欄 TotalVisits 是為了避免完全共線性（它是其他三種就診次數的總和）。"
      }
    ],
    aiLink: {
      title: "報償矩陣與策略優化 ↔ 成本敏感學習 (Cost-Sensitive Learning) 與決策型 AI",
      statsConcept: "混淆矩陣 × 報償矩陣 + 臨界機率最佳化 + 多方案市場模擬",
      aiConcept: "Cost-Sensitive Decision Theory / Prescriptive Analytics / Policy Optimization",
      explanation: "現代企業落地 AI 專案時，資料科學家訓練出的模型（不論是邏輯式迴歸、XGBoost 或深度學習）只負責輸出「預測機率 p(y=1|x)」；真正讓 AI 產生 ROI 的是外層的「決策層 (Decision Layer)」——依據不同錯誤的真實財務代價設定動態門檻、比較多種行銷或營運干預方案，這在 AI 領域稱為 Prescriptive Analytics（規範式分析）與 Cost-Sensitive Decision Making。"
    },
    pitfalls: [
      {
        wrong: "在 R 裡寫 table(y == 1, pred > p) 忘記包 factor(..., c(F, T))，結果掃描到 cutoff = 0 或 1 時程式直接報錯（non-conformable arrays）。",
        right: "當 p = 0 或 p = 1 時，所有預測都偏向同一邊，table() 只會產出 2×1 表格！務必用 factor(..., c(F, T)) 鎖死 2×2 維度，才能安全乘上 2×2 報償矩陣。"
      },
      {
        wrong: "以為「模型預測機率 > 0.5 才行動」是放諸四海皆準的標準做法。",
        right: "0.5 只有在「FP 與 FN 代價完全相等」時才合理！在醫療防範、詐欺偵測或高毛利留客情境中，FN 與 FP 成本往往差 5～20 倍，最佳門檻可能低至 0.15 或高至 0.80。"
      },
      {
        wrong: "比較多種介入方案時，只看「哪一種最便宜」或「哪一種風險降最多」就拍板定案。",
        right: "最便宜的方案 (drug_1) 降險太少，降最多的方案 (drug_5) 成本過高；唯有把每個方案放進「期望報酬 × 最佳臨界機率」模擬中一起比較，才能找到真正淨報酬最大的方案 (drug_4)。"
      },
      {
        wrong: "建全變數模型時把流水號 ID 或總計欄位 (TotalVisits) 全部塞進去，沒檢查資料結構。",
        right: "ID 欄位會造成無意義的雜訊與過擬合，而由其他欄位加總而成的欄位會引發完全共線性（係數出現 NA），建模前必須先剔除。"
      }
    ],
    quizzes: [
      {
        id: "q11-1",
        question: "（Sim11B 預設情境真題）在 10,000 位保戶模擬資料中，報酬矩陣為 TN=0, FN=-100, FP=-10, TP=-50。請問「什麼都不做 (cutoff=1)」、「全員都做 (cutoff=0)」與「最佳臨界機率 (s*=0.27)」三者，哪一個總期望報酬最高（總成本最低）？",
        options: [
          "什麼都不做最划算（-K$252.00）",
          "全員都做最划算（-K$200.80）",
          "採用最佳臨界機率 s* = 0.27 最划算（-K$183.11），比全不做省下 K$68.89、比全做省下 K$17.69",
          "使用傳統門檻 cutoff = 0.50 最划算"
        ],
        answer: 2,
        explanation: "因為漏抓成本 ($100) 遠大於行動成本 ($10)，把門檻往下調到 0.27 可精準攔截高風險群又避免對極低風險群浪費資源，總成本最低 (-K$183.11)。"
      },
      {
        id: "q11-2",
        question: "（unit11B2 練習 F & G）在什麼樣的商業情境下，會出現「什麼都不做」的期望報酬反而比「對所有人都採取行動」還要好？",
        options: [
          "只要行動成本 FP 非常便宜、降險效果極大時就會發生",
          "當行動成本 (FP) 相對偏高、介入帶來的風險降幅有限，或高風險客群佔比極低時（例如對全部顧客寄送高價實體贈品或對所有人做昂貴篩檢）",
          "只要模型的 AUC 大於 0.8 就一定會發生",
          "實務上永遠不可能發生，全做一定比全不做更好"
        ],
        answer: 1,
        explanation: "例如 drug_5（行動成本 $35，風險降到 $30）：全員都做要花 -K$425.60，比什麼都不做的 -K$252.00 還慘！這在「低轉換率卻高單價行銷」或「低發生率高成本檢查」中非常常見。"
      },
      {
        id: "q11-3",
        question: "（unit11B2 練習 H & I）有五種介入方案，成本分別為 $5, $10, $15, $20, $35，能將風險成本從 $100 降到 $70, $60, $50, $40, $30。在 Sim11B 模擬中，為何成本 $35、能把風險降到最低 ($30) 的方案 5 反而輸給方案 4？",
        options: [
          "因為方案 5 的臨界機率設錯了",
          "因為方案 5 雖然風險降到 $30，但加上行動成本 $35 後，TP 總成本高達 -$65 且誤抓成本 FP 高達 -$35；反觀方案 4 的 TP 僅 -$60、FP 僅 -$20，整體期望報酬 -K$207.10 完勝方案 5 的 -K$217.53",
          "因為方案 5 不能用在邏輯式迴歸模型上",
          "因為方案 4 的行動成本是免費的"
        ],
        answer: 1,
        explanation: "邊際效益遞減！從方案 4 到方案 5，多花了 $15 成本卻只多降低 $10 風險，連抓對的人 (TP) 淨成本都反而從 -$60 惡化到 -$65，加上誤抓代價更高，因此方案 4 完勝。"
      },
      {
        id: "q11-4",
        question: "（unit11A2 練習 E & F）比較雙變數模型 glm1 與多變數模型 glm2（排除 MemberID 與 TotalVisits），在訓練集上 glm2 的 ACC (79.8%) 甚至略低於 glm1 (80.8%)，但為什麼我們仍說 glm2 是更好的模型？",
        options: [
          "因為變數越多的模型就一定越好，不用看指標",
          "因為 ACC 只看 cutoff=0.5 單一點，而 glm2 的整體辨識率 AUC 在訓練集（0.876 vs 0.775）與測試集（0.865 vs 0.799）都顯著更高，且測試集 ACC 與 SENS 也同步提升",
          "因為 glm1 沒有使用 family = binomial",
          "因為訓練集 ACC 越低代表越不會過擬合"
        ],
        answer: 1,
        explanation: "AUC 衡量所有臨界機率下的整體區辨力，且 glm2 在沒看過的測試集上 AUC（0.865 > 0.799）與 ACC（84.4% > 81.3%）都明顯勝出，代表新加入的特徵提供了真實有效的訊號。"
      }
    ]
  });
})();
