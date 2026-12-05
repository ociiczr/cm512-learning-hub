window.CM512 = {
  meta: {
    courseCode: "CM512",
    courseTitle: "R：智慧商業分析實務",
    instructor: "卓雍然 老師（國立中山大學 管理學院）",
    targetAudience: "企業管理研究所學生（零統計基礎也能無痛上手）"
  },
  stages: [
    {
      id: "stage-1",
      title: "階段一｜暖身與數據基本功",
      chapters: ["ch-01", "ch-02", "ch-03"],
      color: "#1E3A5F",
      bg: "#EFF6FF",
      goal: "建立「資料物件」直覺，不背語法就能看懂 R 的數據處理與真實案例。"
    },
    {
      id: "stage-2",
      title: "階段二｜整理、視覺化與商業探索",
      chapters: ["ch-04", "ch-05", "ch-06", "ch-07"],
      color: "#0F766E",
      bg: "#F0FDFA",
      goal: "把雜亂的交易明細彙整成「顧客／產品」，用圖表、分群與降維找出商機。"
    },
    {
      id: "stage-3",
      title: "階段三｜不確定性的語言",
      chapters: ["ch-08"],
      color: "#B45309",
      bg: "#FFFBEB",
      goal: "看懂機率分佈、機率密度與常態曲線，理解 AI 與風險評估的底層語言。"
    },
    {
      id: "stage-4",
      title: "階段四｜監督式學習與預測決策",
      chapters: ["ch-09", "ch-10", "ch-11"],
      color: "#6D28D9",
      bg: "#F5F3FF",
      goal: "從歷史資料訓練模型，預測「賣多少（數值）」與「會不會發生（機率）」，再透過報償矩陣與策略模擬制定最佳商業決策。"
    }
  ],
  workflowSteps: [
    {
      step: "Step 1",
      title: "原始資料",
      desc: "POS 結帳明細、醫療紀錄、會員名單（Ch 01–03）"
    },
    {
      step: "Step 2",
      title: "依分析對象彙整",
      desc: "把交易明細壓縮成「每位顧客一行」，畫圖探索現況（Ch 04–06）"
    },
    {
      step: "Step 3",
      title: "分群與降維",
      desc: "無標準答案的分群（Clustering）與品牌地圖（Ch 07）"
    },
    {
      step: "Step 4",
      title: "機率與模型思維",
      desc: "用簡化模型描繪不確定性，估計事件機率（Ch 08）"
    },
    {
      step: "Step 5",
      title: "預測數值與類別",
      desc: "線性迴歸猜金額（Ch 09）、邏輯式迴歸猜機率（Ch 10）"
    },
    {
      step: "Step 6",
      title: "市場模擬與決策",
      desc: "結合報償矩陣、最佳臨界機率與多方案模擬，選出最賺錢的商業策略（Ch 11）"
    }
  ],
  aiSpectrum: [
    {
      tier: "第 1 層｜資料管線與特徵工程",
      cm512: "Ch 01–06：R 資料框、dplyr 彙整、ggplot2 探索",
      ai: "Feature Engineering & Data Pipeline",
      plain: "AI 吃進去的不是原始發票，而是你用 dplyr 整理好的「每位顧客過去 90 天消費次數與金額」。資料清理佔 AI 專案 70% 成敗。"
    },
    {
      tier: "第 2 層｜非監督式學習 (Unsupervised Learning)",
      cm512: "Ch 07：集群分析 (Clustering) 與尺度縮減 (PCA / MDS)",
      ai: "K-Means 客群分群、Embedding 向量降維",
      plain: "沒有老師給標準答案，讓演算法自動把相似的顧客分成 VIP 群、沉睡群，或把數十個問卷指標壓縮成 2D 策略知覺圖。"
    },
    {
      tier: "第 3 層｜機率分佈與不確定性",
      cm512: "Ch 08：隨機變數、PDF / CDF 與常態分佈模擬",
      ai: "Risk Modeling & LLM Next-Token Probability",
      plain: "ChatGPT 其實也是在計算下一個字的「條件機率分佈」。懂了機率分佈，就懂 AI 為什麼會「抽樣」以及如何量化風險。"
    },
    {
      tier: "第 4 層｜監督式學習：預測數值 (Regression)",
      cm512: "Ch 09：線性迴歸 lm()、OLS 最小誤差、R² 與 Overfitting",
      ai: "Linear Layer + MSE Loss + Train/Test 切分",
      plain: "深度學習神經網路的每一層核心計算 y = w₁x₁ + w₂x₂ + b，本質就是多元線性迴歸的延伸；最小平方法就是 AI 的「損失函數 (Loss)」。"
    },
    {
      tier: "第 5 層｜監督式學習：預測機率 (Classification)",
      cm512: "Ch 10：邏輯式迴歸 glm()、Logistic 函數、ROC / AUC",
      ai: "Sigmoid 激活函數、二元分類器與通用評估標準",
      plain: "把線性分數塞進 S 型曲線 (Sigmoid) 變成 0~1 的機率，這正是所有 AI 分類模型（如流失預警、違約偵測）的最後一哩路；ROC 與 AUC 更是現代 AI 通用的評分尺。"
    },
    {
      tier: "第 6 層｜從預測到決策：策略模擬與最佳化 (Prescriptive AI)",
      cm512: "Ch 11：報償矩陣、期望報酬最佳化、多方案市場模擬",
      ai: "Cost-Sensitive Decision Theory / Prescriptive Analytics",
      plain: "AI 預測準確不代表公司就會賺錢！把模型預測機率乘上真實成本效益（報償矩陣），自動選出最佳行動門檻 s* 與最佳行銷／介入方案，才是企業 AI 真正落地變現的決策層。"
    }
  ],
  aiBridgeRows: [
    { tool: "dplyr 彙整衍生變數", plain: "把交易明細算成顧客特徵（如客單價）", ai: "Feature Engineering（特徵工程）", biz: "從發票撈出高潛力回購會員", ch: "ch-04" },
    { tool: "ggplot2 / 熱圖 / EDA", plain: "用視覺找出異常與群間差異", ai: "Data Profiling / Visual Analytics", biz: "向高層簡報 80/20 重點品類", ch: "ch-05" },
    { tool: "邊際 vs 條件機率", plain: "看整體平均 vs 鎖定特定族群後的機率", ai: "Conditional Probability / Bayes", biz: "看特定年齡層買特定商品的偏好", ch: "ch-06" },
    { tool: "集群分析 (Clustering)", plain: "物以類聚，把相似顧客自動歸類", ai: "Unsupervised Learning (K-Means)", biz: "RFM 會員分群與差異化行銷", ch: "ch-07" },
    { tool: "尺度縮減 (PCA / MDS)", plain: "把十幾個欄位濃縮成一張二維地圖", ai: "Dimensionality Reduction / Embeddings", biz: "競品品牌定位與知覺圖分析", ch: "ch-07" },
    { tool: "機率密度與模擬", plain: "用數學曲線估計極端事件發生的機會", ai: "Monte Carlo / Generative Sampling", biz: "備貨安全庫存與排隊等候估算", ch: "ch-08" },
    { tool: "Train / Test 資料切分", plain: "留一部分考卷當期末考，防止死背", ai: "Train-Test Split & Generalization", biz: "確保模型上線面對新顧客一樣準", ch: "ch-09" },
    { tool: "線性迴歸 (lm + OLS)", plain: "畫一條離所有點誤差平方和最小的線", ai: "Linear Regression / MSE Loss", biz: "預估廣告預算帶來的營業額增量", ch: "ch-09" },
    { tool: "邏輯式迴歸 (glm + Sigmoid)", plain: "預測「會／不會」發生的機率 (0~1)", ai: "Binary Classification / Logistic Loss", biz: "預測顧客流失、糖尿病照護風險", ch: "ch-10" },
    { tool: "混淆矩陣、Threshold、ROC/AUC", plain: "權衡誤抓成本與漏抓成本，挑最好門檻", ai: "Classifier Evaluation & Calibration", biz: "決定發折價券或醫療介入的門檻線", ch: "ch-10" },
    { tool: "報償矩陣與期望報酬 (Payoff Matrix)", plain: "把猜對猜錯四格都換成真實金錢，算總淨報酬", ai: "Cost-Sensitive Decision Theory", biz: "算出最省錢的預防性醫療介入臨界點 s*", ch: "ch-11" },
    { tool: "多方案市場模擬與策略優化", plain: "同時比較多種成本與療效方案，找最強組合", ai: "Prescriptive Analytics / Policy Optimization", biz: "從五種醫療介入或多種行銷提案中選出最高 ROI 方案", ch: "ch-11" }
  ],
  glossary: [
    { term: "資料框 (Data Frame)", en: "data.frame", ch: "ch-01", plain: "就像一張乾淨的 Excel 工作表：直行是「欄位（屬性）」，橫列是「一筆筆觀察對象」。", example: "每一列是一位顧客，欄位有年齡、消費次數、累積金額。" },
    { term: "管線運算子 (Pipe)", en: "%>%", ch: "ch-02", plain: "把左邊算出來的結果，直接丟進右邊函數的第一個位置，讀起來像「先…再…最後…」。", example: "訂單 %>% 篩選今年 %>% 依顧客分群 %>% 算總消費。" },
    { term: "探索性資料分析 (EDA)", en: "Exploratory Data Analysis", ch: "ch-05", plain: "還沒急著建複雜模型前，先用表格與圖形「逛一遍資料」，看清分佈、異常與趨勢。", example: "畫直方圖發現有顧客單筆買了負數（退貨），先清掉再建模。" },
    { term: "邊際機率 vs 條件機率", en: "Marginal vs Conditional Prob.", ch: "ch-06", plain: "邊際機率是「全部人的整體比例」；條件機率是「限定在某個條件（如女性或 VIP）下的比例」。", example: "整體買尿布比例 5%（邊際）；在週五晚上買啤酒的人中買尿布比例 40%（條件）。" },
    { term: "集群分析 (分群)", en: "Clustering", ch: "ch-07", plain: "沒有事先給標籤，純粹根據特徵相似度把對象分成幾群：群內越像越好、群間越不同越好。", example: "把航空公司乘客分成「高頻商務客」、「低價早鳥客」、「偶爾旅遊客」。", dontConfuseWith: "分類 (Classification) 是有標準答案的監督式學習；分群沒有標準答案。" },
    { term: "尺度縮減 (降維)", en: "PCA / MDS", ch: "ch-07", plain: "當評估品牌有 8 個維度畫不出圖時，數學方法能幫你保留最多資訊並壓縮成 2D 平面圖。", example: "把咖啡品牌 8 項評分濃縮成「價格親民度 vs 品牌形象」二維知覺圖。" },
    { term: "隨機變數", en: "Random Variable", ch: "ch-08", plain: "每次實驗或抽樣結果都不確定、會變動的數字或類別。", example: "明天門市來客數、老忠實噴泉下次噴發的等待分鐘數。" },
    { term: "機率 vs 機率密度", en: "Probability vs Density", ch: "ch-08", plain: "連續變數的直方圖 Y 軸是「密度」（單位寬度的高度），面積（密度 × 欄寬）才是真正的「機率」。", example: "密度 0.069 × 欄寬 5 分鐘 = 該區間出現機率 34.5%。", dontConfuseWith: "密度可以大於 1（只要欄寬很窄），但機率永遠在 0 到 1 之間。" },
    { term: "PDF 與 CDF", en: "Density vs Cumulative Dist.", ch: "ch-08", plain: "PDF 看「哪裡最常發生（山峰）」；CDF 看「小於等於某個值的累計總機率（爬坡到 100%）」。", example: "查「等待時間 ≤ 60 分鐘的機率」就是直接讀 CDF。" },
    { term: "最小平方法 (OLS)", en: "Ordinary Least Squares", ch: "ch-09", plain: "找一條直線，讓所有點到直線的垂直距離（誤差）平方總和最小。", example: "用過往廣告費與營收資料，畫出誤差最小的那條營收預測線。" },
    { term: "邊際效果", en: "Marginal Effect", ch: "ch-09", plain: "其他條件不變時，X 每多 1 單位，Y 平均會增加（或減少）多少。", example: "在線性迴歸中，斜率 b₁ 就是邊際效果：廣告每多 1 萬，營收多 3.2 萬。" },
    { term: "判定係數 R²", en: "R-squared", ch: "ch-09", plain: "模型幫我們消除了多少比例的猜測誤差（0 到 1 之間，越高代表解釋力越強）。", example: "R² = 0.72 代表這幾個變數解釋了 72% 的銷售波動。" },
    { term: "顯著性 p 值", en: "p-value", ch: "ch-09", plain: "檢驗「這個變數的影響是不是純屬巧合」。p 值越小（通常 < 0.05），代表越不可能是巧合。", example: "p = 0.002 < 0.05，代表看診次數對照護品質的影響在統計上顯著。" },
    { term: "共線性", en: "Multicollinearity", ch: "ch-09", plain: "兩個自變數幾乎在講同一件事（高度相關），導致模型搞不清楚功勞該算誰的，係數亂跳。", example: "同時放入「總看診次數」與「門診次數 + 急診次數」，係數正負號可能失真。" },
    { term: "內生性 / 遺漏變數", en: "Endogeneity", ch: "ch-09", plain: "漏放了真正重要的原因變數，導致留下來的變數背黑鍋或搶功勞，係數估錯。", example: "沒放「氣溫」只用「冰淇淋銷量」去預測「溺水人數」，看起來像吃冰會害人溺水。" },
    { term: "過度適配", en: "Overfitting", ch: "ch-09", plain: "模型把訓練資料連雜訊都「死背」下來，考模擬考（Train）拿 99 分，考大考（Test）卻慘敗。", example: "硬塞十幾個不相關欄位進迴歸，Training 很準但 Testing 誤差暴增。" },
    { term: "勝率 (Odds)", en: "Odds = p / (1-p)", ch: "ch-10", plain: "「發生機率」除以「不發生機率」。賭盤常說的「幾比幾」。", example: "機率 p = 0.8 時，不發生是 0.2，勝率 Odds = 0.8 / 0.2 = 4（4 比 1）。", dontConfuseWith: "機率介於 0~1；勝率介於 0 到無限大。" },
    { term: "Logit（對數勝率）", en: "ln(p / (1-p))", ch: "ch-10", plain: "把勝率取自然對數 ln()，讓數值範圍變成負無限到正無限，才能用線性公式 b₀+b₁x₁+... 來算。", example: "當 p = 0.5 時，Odds = 1，所以 Logit = ln(1) = 0。" },
    { term: "勝率比 (Odds Ratio)", en: "exp(b₁)", ch: "ch-10", plain: "邏輯式迴歸係數取 exp() 的結果：X 每多 1 單位，Y=1 的「勝率」會變成原來的幾倍。", example: "exp(0.0821) ≈ 1.0856，代表每多看一次門診，照護不良的勝率增加約 8.56%。", dontConfuseWith: "它是「勝率倍數」而不是「機率倍數」，且各變數的勝率效果是「相乘」而非相加。" },
    { term: "Logistic Function (Sigmoid)", en: "1 / (1 + exp(-f(x)))", ch: "ch-10", plain: "把任何實數（Logit）平滑壓縮到 0 到 1 之間的 S 型曲線，用來把模型分數轉成機率。", example: "AI 神經網路做二元分類時最後一層的 Sigmoid 就是這個函數。" },
    { term: "混淆矩陣", en: "Confusion Matrix", ch: "ch-10", plain: "一張 2×2 成績單，把預測結果分成「猜對好人(TN)、猜對壞人(TP)、誤抓好人(FP)、放過壞人(FN)」。", example: "抓出 10 位真的照護不良病患 (TP=10)，但漏掉 15 位 (FN=15)。" },
    { term: "準確率 (ACC)", en: "Accuracy", ch: "ch-10", plain: "全部猜對的比例：(TP + TN) / 總人數。注意：當類別極度不平衡時，準確率會騙人。", example: "100 人只有 1 個詐欺犯，全部猜「正常」準確率也有 99%，但一個壞人都沒抓到！" },
    { term: "敏感性 (SENS / TPR)", en: "Sensitivity / Recall", ch: "ch-10", plain: "「真正出事的人裡面，模型成功抓出幾％？」（抓壞人的能力）。", example: "25 位照護不良病患中抓出 16 位，SENS = 16/25 = 64%。" },
    { term: "明確性 (SPEC / TNR)", en: "Specificity", ch: "ch-10", plain: "「真正沒事的好人裡面，模型正確放行幾％？」（不誤抓好人的能力）。", example: "74 位正常病患中正確判正常 70 位，SPEC = 70/74 = 94.6%。" },
    { term: "臨界機率 (Threshold)", en: "Cutoff / Threshold", ch: "ch-10", plain: "模型算出機率後，超過多少才判定為 Y=1？調低＝寧可抓錯不要放過；調高＝寧可放過不要抓錯。", example: "高風險疾病篩檢常設 0.2；發高價 VIP 禮券怕浪費錢常設 0.7。" },
    { term: "CDPP 分類預測機率分佈", en: "Dist. of Predicted Prob.", ch: "ch-10", plain: "把實際 Y=0（綠）與 Y=1（紅）兩群人被模型打出的分數畫成重疊直方圖，一眼看出模型分不分得開。", example: "綠山峰與紅山峰離得越遠，模型辨識力越強。" },
    { term: "ROC 曲線與 AUC 辨識率", en: "ROC Curve & AUC", ch: "ch-10", plain: "AUC 是「隨機抽一個 Y=1 與一個 Y=0，模型給 Y=1 分數較高的機率」。不受臨界機率影響，專看模型本質實力。", example: "AUC = 0.5 跟擲硬幣沒兩樣；AUC = 0.85 表示模型的整體排序辨識能力很優秀。" },
    { term: "報償矩陣 (Payoff Matrix)", en: "Payoff / Cost Matrix", ch: "ch-11", plain: "一張對應混淆矩陣的 2×2 價目表，寫明 TN、FN、FP、TP 這四種結果各自會讓公司「賺多少錢」或「賠多少錢」。", example: "預防醫療中 TN=$0、FN=-$100（漏抓賠大錢）、FP=-$10（白花行動費）、TP=-$50（行動費+較小風險）。" },
    { term: "期望報酬 (Expected Payoff)", en: "sum(cm * payoff)", ch: "ch-11", plain: "把混淆矩陣四格的人數，分別乘上報償矩陣四格的金額再全部加總，就是這個門檻帶來的總預期金錢結果。", example: "在 Sim11B 10,000 位保戶中，cutoff=0.27 時總期望報酬為 -K$183.11，優於全不做的 -K$252.00。" },
    { term: "最佳臨界機率 (s*)", en: "Optimal Cutoff / Threshold", ch: "ch-11", plain: "掃描 0.00 到 1.00 的所有門檻後，讓「總期望報酬最高（總成本最低）」的那一條黃金切割線。", example: "因為漏抓成本 ($100) 遠高於行動成本 ($10)，最佳臨界點 s* = 0.27，遠低於直覺的 0.50。", dontConfuseWith: "最佳臨界機率 s* 不等於 0.50，也不一定等於 Accuracy 最高的點，它完全取決於報償矩陣！" },
    { term: "策略模擬與方案優化", en: "Strategy Simulation & Optimization", ch: "ch-11", plain: "把多種不同成本與效果的商業提案放進同一個預測模型模擬，找出「哪個方案搭配哪個門檻」能替企業創造最大價值。", example: "比較 5 種介入方案，結果由中上成本的 drug_4（@0.43，-K$207.10）擊敗最便宜的 drug_1 與降險最多的 drug_5。" },
    { term: "多變量常態模擬 (mvrnorm)", en: "MASS::mvrnorm()", ch: "ch-11", plain: "當真實樣本太少導致決策曲線呈鋸齒狀時，依據原資料的平均值與共變異數放大生成大量模擬樣本（如 10,000 筆），讓模擬曲線平滑穩定。", example: "將 131 位保戶依 74.8% vs 25.2% 比例模擬擴大成 10,000 筆 Sim11B.Rdata 進行策略模擬。" }
  ],
  chapters: [],
  labs: {}
};
