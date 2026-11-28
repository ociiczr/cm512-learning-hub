(function () {
  window.CM512.chapters.push(
    {
      id: "ch-06",
      num: "06",
      stageId: "stage-2",
      title: "資料探索與策略規劃：從數字走向商業提案",
      subtitle: "UNIT 06｜數量 vs 比例、邊際機率 vs 條件機率、80/20 法則",
      oneLiner: "看到「A 族群買最多」先別急著讚嘆——要問「那是因為 A 族群本來人數就多（數量），還是他們真的特別愛買（條件比例）？」",
      mbaAnalogy: {
        title: "去開咖啡廳，別被「總銷量」給騙了",
        story: "假設店裡賣出 500 杯黑咖啡（男 300、女 200），看起來男生比較愛喝黑咖啡？但如果那天進店的客人有 900 位男生、只有 250 位女生呢？男生購買率只有 33%，女生高達 80%！看「數量」做資源配置、看「條件比例」做精準行銷，這就是企管高手與新手的差別。"
      },
      coreConcepts: [
        {
          title: "1. 邊際比例 vs. 條件比例（行比例／列比例）",
          summary: "在交叉分析表裡，用不同的分母會看到完全不同的商業真相。",
          bullets: [
            "總比例 (Cell Prop)：佔全部樣本的幾％，用來確認這塊市場「規模夠不夠大」。",
            "列條件比例 (Row Prop)：鎖定某年齡層，看他們的消費都花在哪些品類（了解該客群的「偏好結構」）。",
            "欄條件比例 (Col Prop)：鎖定某高毛利品類，看主要是哪個年齡層在買（找到「目標客群」）。"
          ],
          highlight: "策略口訣：做行銷企劃要同時問「這群人有多大（數量）」以及「他們有多愛（條件比例）」。"
        },
        {
          title: "2. 80/20 法則與數值轉換（對數 / 基準化 / 標準化）",
          summary: "真實商業數據往往極度偏態：少數 20% 的商品或 VIP 貢獻了 80% 營收。",
          bullets: [
            "如果直接畫熱圖，少數超大數字會把顏色撐爆，其他 80% 商品全部變成同一個淡色。",
            "解方：取對數 (log) 縮小差距，或做正規化／標準化 (Normalization / Standardization)，讓不同規模的族群能站在同一個基準上比較。"
          ]
        },
        {
          title: "3. 策略規劃三部曲：{Focus, Goals, Outcomes}",
          summary: "期中專案評分的核心框架：資料分析最終要落地成可執行的策略建議。",
          bullets: [
            "Focus（聚焦對象）：你要挑哪一群顧客或哪一類商品下手？",
            "Goals（策略目標）：你想提升他們的客單價、回購頻率還是毛利率？",
            "Outcomes（預期效益）：配合成本與互動視覺化 (plotly)，推估做完這波活動大概能賺回多少。"
          ]
        }
      ],
      interactiveIds: ["ch06-margin-cond"],
      rCheatsheet: [
        { label: "計算交叉表的三種比例", code: "mx = table(D$age, D$cat)\nprop.table(mx)      # 整體比例（全部加起來 = 1）\nprop.table(mx, 1)   # 列條件比例（每一橫列加起來 = 1）\nprop.table(mx, 2)   # 欄條件比例（每一直欄加起來 = 1）", note: "記法：1 代表橫列 (row)，2 代表直欄 (column)！" },
        { label: "基準化 / Z 分數標準化", code: "scale(x)  # 減去平均再除以標準差，看高於或低於平均幾個標準差", note: "熱圖搭配 scale() 往往能瞬間看出各族群的相對強弱項。" }
      ],
      aiLink: {
        title: "條件比例 ↔ 貝氏定理與推薦系統",
        statsConcept: "條件機率 P(購買品類 | 顧客年齡層)",
        aiConcept: "Conditional Probability & Collaborative Filtering",
        explanation: "Netflix 或 Momo 的 AI 推薦引擎，核心就在計算條件機率：在「這個人昨天買過貓砂」的條件下，他今天買「貓罐頭」的條件機率比一般人高出幾倍（這也是關聯規則 Lift 增益度的基礎）。"
      },
      pitfalls: [
        { wrong: "看到某冷門族群購買率高達 80% 就想把全部行銷預算砸過去。", right: "一定要同時看「數量」！如果那個族群總共只有 10 個人，投資報酬率還是撐不起業績目標。" },
        { wrong: "把 prop.table(mx, 1) 跟 prop.table(mx, 2) 搞混，分母除錯邊。", right: "口頭唸一遍你的問題：「在『年齡層』裡面，各『品類』佔多少？」→ 分母是年齡層，檢查加總等於 100% 的那一方向就對了。" }
      ],
      quizzes: [
        {
          id: "q06-1",
          question: "在「顧客年齡層 (列) × 商品品類 (欄)」的交叉表中，行銷主管想問：「如果我要推『生鮮蔬果』這項商品，主要買單的是哪個年齡層？」應該看哪種比例？",
          options: [
            "欄條件比例 prop.table(mx, 2)（鎖定生鮮蔬果這一欄，看各年齡層佔比）",
            "列條件比例 prop.table(mx, 1)（鎖定年齡層那一列）",
            "只能看絕對數量，不能看比例",
            "隨機抽樣比例"
          ],
          answer: 0,
          explanation: "題目已經鎖定了商品品類「生鮮蔬果（欄）」，因此要看該直欄內各年齡層的佔比結構（欄條件比例）。"
        },
        {
          id: "q06-2",
          question: "為什麼課程在畫商業熱圖時常提醒使用對數轉換或標準化？",
          options: [
            "因為 R 語言不能畫大於 100 的數字",
            "因為商業資料常符合 80/20 法則、極度偏態，不調整會讓少數極端值把其他格子的顏色差異壓扁",
            "為了讓顏色看起來更鮮豔",
            "因為這樣可以不用算總和"
          ],
          answer: 1,
          explanation: "極少數爆款商品會佔據色階最深處，導致其餘中小型商品之間看不出差別；轉換尺度能讓結構更清楚。"
        }
      ]
    },
    {
      id: "ch-07",
      num: "07",
      stageId: "stage-2",
      title: "進階探索性方法：集群分析 & 尺度縮減",
      subtitle: "UNIT 07｜非監督式學習兩大法寶：自動分群與二維策略地圖",
      oneLiner: "當顧客有十幾個行為指標時人腦會當機：用「尺度縮減 (PCA/MDS)」降維方便觀察，用「集群分析 (Clustering)」分群方便管理。",
      mbaAnalogy: {
        title: "整理衣櫃（降維）與 學生分班（分群）",
        story: "想像一個班級要買班服但沒辦法為 40 人各開一條生產線，於是我們依身高體重分成 S、M、L、XL 四群——這就是「集群分析」。而學校評估學生有國英數自社五科，老師把五科壓縮成「文科傾向 vs 理科傾向」兩條軸畫在一張平面圖上方便輔導——這就是「尺度縮減」。"
      },
      coreConcepts: [
        {
          title: "1. 集群分析 (Clustering)：分類、權變管理",
          summary: "沒有預設標準答案（非監督式學習），純粹用數學距離把「行為相似的對象」綁在一起。",
          bullets: [
            "分群兩大原則：「減少群內距離（同一群要越像越好）」＋「增加群間距離（不同群差異要越明顯越好）」。",
            "常見方法：階層式分群 (hclust，可畫樹狀圖看怎麼合併) 與 K-Means 分群 (kmeans，直接指定分 K 群)。",
            "卓老師名言：「分完群，管理工作才開始！」——分完群之後，一定要算出每群的平均特徵並為它們「命名」（如高價值商務客、價格敏感客），才能設計差異化行銷方案。"
          ],
          highlight: "要分幾群才好？沒有唯一數學答案！標準只有三個：好辨識、好溝通、好操作。"
        },
        {
          title: "2. 尺度縮減 (Dimension Reduction)：PCA & MDS",
          summary: "當資料欄位（維度）太多時，把整個大表格投影壓縮到二維的「策略空間」，在一張圖上同時看清所有對象與所有屬性。",
          bullets: [
            "主成分分析 (PCA)：抓出資料變異最大的兩個正交方向（例如第一主成分 63.2% + 第二主成分 30.1% = 用 2 條軸就保留了原始表格 93.3% 的資訊！）。",
            "多元尺度分析 (MDS) 與「品牌知覺圖」：把消費者對星巴克、85度C、丹堤等品牌的 8 項評分，畫在同一張品牌定位圖上，一眼看出誰跟誰是直接競爭對手、市場還有什麼藍海空位。"
          ]
        }
      ],
      interactiveIds: ["ch07-cluster", "ch07-perceptual"],
      rCheatsheet: [
        { label: "標準化 + 階層式分群 (hclust)", code: "Z = scale(df[, c(\"freq\", \"monetary\")])  # 先標準化避免單位不同\nd = dist(Z, method = \"euclidean\")       # 算距離矩陣\nhc = hclust(d, method = \"ward.D2\")      # 階層分群\nclusters = cutree(hc, k = 4)            # 切成 4 群", note: "切記：分群前一定要 scale() 標準化，否則「消費金額 10,000」會完全輾壓「消費次數 5」！ " },
        { label: "K-Means 快速分群", code: "set.seed(88)\nkm = kmeans(Z, centers = 4)\ndf$cluster = factor(km$cluster)", note: "建議搭配 set.seed() 讓每次跑出的群號可重現。" },
        { label: "主成分分析 (PCA)", code: "pca = prcomp(df_num, scale. = TRUE)\nbiplot(pca)", note: "biplot 能同時顯示各品牌點的位置以及各屬性的方向箭頭。" }
      ],
      aiLink: {
        title: "Clustering & PCA ↔ 非監督式學習與 Embedding 降維",
        statsConcept: "K-Means 客群分群 & PCA 主成分降維",
        aiConcept: "Unsupervised Learning & Vector Embeddings (t-SNE / UMAP)",
        explanation: "現代 AI 把一張圖片、一段文字轉成 1536 維的「向量 (Embedding)」，人類根本看不懂 1536 維！資料科學家用降維技術把它壓成 2D 圖來檢查 AI 有沒有把相似商品聚在一起，概念與 Ch 07 完全一致。"
      },
      pitfalls: [
        { wrong: "「消費金額（萬元）」和「來店次數（次）」沒做標準化就拿去算距離分群。", right: "數字單位大的欄位會霸佔所有距離計算！分群前幾乎一定要先做 scale() 標準化。" },
        { wrong: "跑完分群得到第 1~4 群就結案了，完全沒去算各群的平均特徵。", right: "「分完群，管理工作才開始！」沒解釋出每一群是誰、怎麼跟他們溝通，分群就只是數字遊戲。" }
      ],
      quizzes: [
        {
          id: "q07-1",
          question: "在進行顧客分群（例如使用「年齡 20~60」與「年消費金額 1,000~500,000」兩個變數）之前，為什麼必須先做標準化 (scale)？",
          options: [
            "讓 R 語言跑得比較快",
            "避免數值範圍極大的「年消費金額」主導了距離計算，讓「年齡」的影響力被淹沒",
            "因為標準化可以自動找出顧客姓氏",
            "可以把資料從 100 筆變成 1000 筆"
          ],
          answer: 1,
          explanation: "分群靠計算點與點之間的距離；若不標準化，金額動輒差好幾萬，年齡差 10 歲在距離上幾乎等於零。"
        },
        {
          id: "q07-2",
          question: "企業管理中常問「分群到底要分幾群才是最好的？」下列哪一個觀念最正確？",
          options: [
            "永遠分 3 群就對了",
            "越多群越好，最好每位顧客自成一群",
            "結合商業實務嘗試比較，找到「好辨識、好溝通、好操作（設計策略）」的分群數量",
            "只看電腦預設值決定"
          ],
          answer: 2,
          explanation: "分群是為了後續「權變管理（對不同群用不同策略）」，太多群行銷部門執行不來，太少群則失去區隔意義。"
        }
      ]
    },
    {
      id: "ch-08",
      num: "08",
      stageId: "stage-3",
      title: "機率概論：用數學模型看穿不確定性",
      subtitle: "UNIT 08｜老忠實噴泉案例：資料 → 模型 → 預測 → 決策",
      oneLiner: "模型就是「對現實簡化的想像」；看懂直方圖的「密度 × 欄寬 = 機率」，你就跨越了統計最常卡關的門檻。",
      mbaAnalogy: {
        title: "為什麼直方圖的 Y 軸可以超過 1，機率卻不行？",
        story: "想像一塊「麵包面積」代表 100% 的總機率。如果麵包切得寬（欄寬 10 分鐘），高度（密度）就會矮；如果刀子切得極細（欄寬 0.2 分鐘），為了維持該區間面積，高度（密度）自然會衝很高甚至超過 1！記住：在連續世界裡，**密度只是高度，面積（高度 × 寬度）才是機率**。"
      },
      coreConcepts: [
        {
          title: "1. 什麼是模型 (Model)？",
          summary: "在商業分析裡，模型是用簡單的規則或數學曲線去近似複雜的現實世界。",
          bullets: [
            "直方圖 (Histogram) 與平滑密度函數 (Smooth Density) 都是模型：用「方法參數（如欄寬）」去調校，算出代表曲線的「模型係數」，最後用來推估新案件的機率。",
            "核心流程：實證資料 → 建立並選擇模型 → 估計事件機率 → 制定商業決策（例如：老忠實噴泉剛噴完，觀光客還要等多久才能看到下一次？）。"
          ]
        },
        {
          title: "2. 離散 vs. 連續；直條圖 vs. 直方圖",
          summary: "變數種類決定了你該怎麼看機率：",
          bullets: [
            "離散變數（投骰子、進店人數）：用「直條圖」，X 軸是單獨點位，Y 軸直接就是「機率」。",
            "連續變數（等待時間、身高、金額）：用「直方圖」，X 軸是數值區間，Y 軸是「機率密度 (Density)」，真正的區間機率 = 機率密度 × 欄寬！"
          ],
          highlight: "PDF（機率密度函數）告訴你數值集中在哪些山峰；CDF（累計機率函數）直接告訴你「小於等於某數值的總機率」。"
        },
        {
          title: "3. R 語言機率分佈的四大家族指令：d / p / q / r",
          summary: "不管常態分佈 (norm)、二項分佈 (binom) 還是均勻分佈 (unif)，R 都只用四個字首搞定：",
          bullets: [
            "d（density）：給一個 x 值，問那一點的密度（或離散點機率），如 dnorm(x)。",
            "p（probability / CDF）：給一個臨界值 q，問「小於等於 q 的累計機率是多少」，如 pnorm(80)。",
            "q（quantile）：反過來，給累計機率 p（如前 95%），問對應的臨界數值是多少，如 qnorm(0.95)。",
            "r（random）：依照這個分佈隨機模擬產生 N 筆虛擬資料，如 rnorm(1000)。"
          ]
        }
      ],
      interactiveIds: ["ch08-density-hist", "ch08-normal-dpq"],
      rCheatsheet: [
        { label: "常態分佈 d / p / q / r 實戰（設平均 70, 標準差 10）", code: "dnorm(70, mean=70, sd=10)         # x=70 處的高度（機率密度）\npnorm(80, mean=70, sd=10)         # <= 80 的累計機率（約 84.1%）\n1 - pnorm(80, mean=70, sd=10)     # > 80 的機率（約 15.9%）\nqnorm(0.95, mean=70, sd=10)       # 贏過 95% 人的分數門檻（約 86.4）\nrnorm(1000, mean=70, sd=10)       # 模擬 1000 個隨機樣本", note: "記法：d=高度, p=左邊面積(機率), q=分位數反查, r=隨機模擬。" },
        { label: "二項分佈：投 10 次良率 0.8 剛好成功 8 次", code: "dbinom(8, size=10, prob=0.8)\npbinom(7, size=10, prob=0.8)  # 成功 <= 7 次的累計機率", note: "離散分佈的 dbinom 直接就是點機率，因為沒有欄寬問題！" }
      ],
      aiLink: {
        title: "PDF / CDF / rbinom ↔ 蒙地卡羅風險模擬與生成式 AI 採樣",
        statsConcept: "機率密度分佈 + 隨機抽樣模擬 (r-functions)",
        aiConcept: "Monte Carlo Simulation & LLM Token Sampling",
        explanation: "大語言模型（如 Gemini / ChatGPT）每吐出一個字，都是在詞彙表上算出一組機率分佈，再依機率去抽樣（類似 r-function）；而金融風控與供應鏈排程也大量用 rnorm / rbinom 做上萬次蒙地卡羅市場模擬。"
      },
      pitfalls: [
        { wrong: "看到連續分佈的 dnorm() 算出 0.39，就以為「剛好等於那個數字的機率是 39%」。", right: "對於連續變數，單一一個點沒有寬度，點機率是 0！dnorm() 算的是「密度（高度）」，要算區間機率請用 pnorm(b) - pnorm(a)。" },
        { wrong: "問「大於 80 分的機率」卻直接寫 pnorm(80)。", right: "pnorm(80) 預設算的是「小於等於 80」的左尾累計面積！要算大於 80 必須寫 1 - pnorm(80) 或加 lower.tail = FALSE。" }
      ],
      quizzes: [
        {
          id: "q08-1",
          question: "在老忠實噴泉等待時間的「密度直方圖」中，如果某個區間的欄寬 (binwidth) 是 5 分鐘，柱體高度 (density) 是 0.069，這個區間發生的真實機率是多少？",
          options: [
            "0.069 (6.9%)",
            "0.069 × 5 = 0.345 (34.5%)",
            "0.069 / 5 = 0.0138 (1.38%)",
            "5%"
          ],
          answer: 1,
          explanation: "這是 Ch 08 最核心公式：機率 = 機率密度 × 欄寬（面積才是機率）。"
        },
        {
          id: "q08-2",
          question: "倉庫經理想知道「要準備多少安全庫存，才能保證 95% 的日子都不會缺貨」，已知每日需求呈常態分佈，他應該呼叫 R 的哪一類函數？",
          options: [
            "dnorm()（查密度）",
            "pnorm()（給庫存問機率）",
            "qnorm(0.95, ...)（給累計機率 0.95 反查臨界庫存量）",
            "rnorm()（只會隨機抽樣）"
          ],
          answer: 2,
          explanation: "已知目標累計機率（95%）想反推對應的數量臨界點，要使用分位數函數 qnorm()。"
        }
      ]
    },
    {
      id: "ch-09",
      num: "09",
      stageId: "stage-4",
      title: "線性迴歸模型：用歷史數據預測「具體數值」",
      subtitle: "UNIT 09｜監督式學習起點：lm()、OLS 最小誤差、R² 與五大避坑",
      oneLiner: "線性迴歸就是找一條「誤差最小」的直線公式 y = b₀ + b₁x₁ + b₂x₂，既能預測未來金額，還能看清每個變數的「邊際效果」。",
      mbaAnalogy: {
        title: "迴歸係數就是「投入產出比」，但別忘了共線性陷阱",
        story: "假設你是行銷總監，想看「TV 廣告費」與「IG 廣告費」對「業績」的影響。線性迴歸幫你算出：TV 每多花 1 萬，業績多 3.5 萬（這就是邊際效果 b₁）。但如果你同時把「IG 預算」跟「IG 點擊數」這兩個幾乎綁在一起的欄位丟進去，模型就會像兩位共用功勞的業務員一樣吵架，算出離譜的負係數——這就是共線性！"
      },
      coreConcepts: [
        {
          title: "1. 監督式學習登場：從「預測數值」開始",
          summary: "與 Ch 07（分群無標準答案）不同，監督式學習有明確的目標變數 y（Target Variable）。",
          bullets: [
            "預測「連續數值」（金額、銷量、溫度）→ 使用「線性迴歸 lm()」。",
            "演算法 OLS（最小平方法）：自動找出一組係數 (b₀, b₁, ...)，讓「實際值 y」與「模型估計值 ŷ」之間的誤差平方和 (SSE) 最小。"
          ]
        },
        {
          title: "2. 看懂模型報表：係數、p 值、誤差與 R²",
          summary: "跑完 summary(lm1) 後，經理人只需要先抓四個重點：",
          bullets: [
            "估計係數 Estimate (b₁)：代表「其他條件不變下，x₁ 每多 1 單位，y 的邊際變化」。",
            "顯著性 p 值 (Pr(>|t|))：小於 0.05（通常右邊會標 * 星號）代表「x 對 y 的影響在統計上不是巧合」。",
            "SSE 與 RMSE：預測到底平均猜錯多少元（越低越好）。",
            "判定係數 R²：模型幫我們消除了多少比例的誤差（0~1，越高代表解釋力越強）。"
          ],
          highlight: "卓老師名言：線性模型是「最簡單、也是最難的模型；最不準、也是最有用的模型」——因為它的係數解釋力無敵清楚！"
        },
        {
          title: "3. 使用線性迴歸的五大商業地雷",
          summary: "模型跑得出數字，不等於商業邏輯就對了！",
          bullets: [
            "1) 相關性 ≠ 因果關係：冰品銷量跟溺水人數高度相關，是因為夏天（共同原因），不是吃冰害的。",
            "2) 離群值干擾：一筆打錯字的百萬大單就能把整條迴歸線拉歪。",
            "3) 共線性 (Collinearity)：放進高度重疊的自變數，會讓個別係數正負號失真。",
            "4) 內生性 (遺漏重要變數)：少放關鍵變數會讓留下來的變數搶錯功勞。",
            "5) 過度適配 (Overfitting)：放太多不相關變數硬湊高 R²，在訓練資料很準、遇到新資料（Testing）卻誤差暴增！"
          ]
        }
      ],
      interactiveIds: ["ch09-ols"],
      rCheatsheet: [
        { label: "建立線性迴歸模型與看報表", code: "lm1 = lm(Sales ~ TV + Radio, data = TR)\nsummary(lm1)   # 看係數、p 值星號、R-squared", note: "公式寫法永遠是「目標變數 ~ 自變數1 + 自變數2」。" },
        { label: "用模型預測新資料數值", code: "pred = predict(lm1, newdata = TS)\nRMSE = sqrt(mean((TS$Sales - pred)^2))", note: "一定要拿沒看過的測試資料 (TS) 來算 RMSE，才能檢驗是不是死背（Overfitting）！" }
      ],
      aiLink: {
        title: "OLS & RMSE ↔ 機器學習的損失函數 (Loss Function) 與泛化能力",
        statsConcept: "最小平方法 (SSE/RMSE) 與 Train/Test 誤差比較",
        aiConcept: "MSE Loss, Gradient Descent & Generalization",
        explanation: "Ch 09 的所有精神就是監督式 AI 的縮影：用訓練資料優化參數使 Loss (SSE/RMSE) 最小，再透過測試資料 (Testing Error) 檢驗模型有沒有 Overfitting。深度學習只是把單條直線疊成多層非線性函數而已。"
      },
      pitfalls: [
        { wrong: "看到變數的 R² 很高就認定「X 一定會導致 Y」，直接拿去建議漲價或裁員。", right: "迴歸抓到的是「統計關聯性」，要談因果關係還需要商業邏輯與實驗設計 (A/B Testing) 佐證。" },
        { wrong: "只看訓練資料 (Training) 的 R²=0.95 就開香檳慶祝。", right: "訓練集分數再高都可能只是「背考題」！真正決定模型能不能上線的，永遠是 Testing 資料的誤差。" }
      ],
      quizzes: [
        {
          id: "q09-1",
          question: "我們建立了一個房價預測迴歸模型：房價(萬) = 500 + 35 × 坪數 - 12 × 屋齡。若兩間房子坪數相同，A 屋比 B 屋老 5 年，模型預測 A 屋大約便宜多少？",
          options: [
            "12 萬元",
            "60 萬元（5 × 12）",
            "175 萬元",
            "無法計算"
          ],
          answer: 1,
          explanation: "線性迴歸係數即為邊際效果：屋齡係數為 -12，表示坪數固定時，屋齡每多 1 年房價少 12 萬，多 5 年少 60 萬。"
        },
        {
          id: "q09-2",
          question: "當你把 15 個變數全部塞進模型後，發現 Training 誤差大幅下降，但 Testing 誤差卻比只放 3 個變數時更高！這是什麼現象？",
          options: [
            "共線性消失了",
            "過度適配 (Overfitting)——模型連訓練集的雜訊都背下來了",
            "樣本數不夠大所以無法算 OLS",
            "這是線性模型最理想的狀態"
          ],
          answer: 1,
          explanation: "Training 誤差下降但 Testing 誤差反而上升，正是 Overfitting 的經典警訊。"
        }
      ]
    },
    {
      id: "ch-10",
      num: "10",
      stageId: "stage-4",
      title: "邏輯式迴歸：預測「會／不會」與商業最佳門檻",
      subtitle: "UNIT 10A + 10B + 10C｜從機率、勝率比 (OR) 到混淆矩陣、CDPP 與 ROC/AUC",
      oneLiner: "預測類別（買或不買、照護不良與否），本質就是在預測「機率 (0~1)」；而模型分數算出來後，選對「臨界機率門檻」才是商業決策的靈魂。",
      mbaAnalogy: {
        title: "像急診室檢傷分類：寧可抓錯，還是寧可放過？",
        story: "假設你是保險公司醫療主管（本單元核心案例：`quality.csv` 131 位糖尿病保戶，其中 33 位照護不良 PoorCare=1，基礎比率 25.2%）。邏輯式迴歸幫每位病患打出「照護不良機率（0% ~ 100%）」。如果你把警鈴門檻設很低 (0.2)，幾乎所有高風險病人都抓得到，但會多發很多關懷通知給正常人（誤抓）；門檻設很高 (0.8)，雖然抓到的個個精準，卻會漏掉一半需要救援的病人！沒有絕對完美的門檻，端看「誤抓成本 vs 漏抓成本」哪個比較痛。"
      },
      coreConcepts: [
        {
          title: "1. [Unit 10A] 為什麼要經過「機率 → 勝率 (Odds) → Logit」三次變身？",
          summary: "線性公式 f(x) = b₀ + b₁x₁ + b₂x₂ 的輸出範圍是 (-∞, +∞)，直接當機率會超出 0~1 而鬧笑話！所以用 Logit 當橋樑：",
          bullets: [
            "機率 p (0 ~ 1)：事件發生的可能性（例如 PoorCare = 1 的機率）。",
            "勝率 Odds = p / (1 - p) (0 ~ +∞)：發生與不發生的比值。例如 p = 0.5 時，Odds = 1；p = 0.8 時，Odds = 4。",
            "Logit = ln(Odds) = f(x) (-∞ ~ +∞)：對勝率取自然對數後，就能安心用線性迴歸公式估算了！",
            "反推回機率的 S 型曲線（Logistic Function）：p = 1 / (1 + exp(-f(x)))。當 f(x) = 0 時，Odds = 1，p 剛好等於 0.5。"
          ],
          highlight: "R 實作：一定要寫 glm(y ~ x1 + x2, data, family = binomial)，且預測時一定要加 type = \"response\" 才會吐出機率（沒加會吐出 Logit）！"
        },
        {
          title: "2. [Unit 10B] 係數判讀大魔王：勝率效果固定且相乘，但機率效果非線性！",
          summary: "在預防性醫療案例中，模型為 Logit = -2.6461 + 0.0821 × OfficeVisits + 0.0763 × Narcotics（訓練集結果隨分群種子 88 略有微調）。係數取指數 exp(b) 就是「勝率比 (Odds Ratio, OR)」。",
          bullets: [
            "exp(b₁) ≈ 1.086：其他條件不變下，門診次數 (OfficeVisits) 每多 1 次，照護不良的「勝率」變成原來的 1.086 倍（增加約 8.6%）。",
            "勝率效果是「相乘」而非相加：門診 +1 且止痛藥 +1 時，勝率倍數是 exp(b₁) × exp(b₂)。",
            "關鍵陷阱：雖然「勝率倍數 (OR)」固定，但「機率增加幾個百分點」並不固定！同樣勝率翻倍 (k=2)，在原本機率 0.1 時機率只升 8% (0.10→0.18)，在原本機率 0.5 時卻大升 17% (0.50→0.67)！所以一定要先算基準機率（例如 Q1、中位數、Q3），才能算邊際機率效果。"
          ]
        },
        {
          title: "3. [Unit 10C] 模型準確性：混淆矩陣、CDPP、ROC 與 AUC",
          summary: "類別模型的評估與線性迴歸完全不同！重點不在單一門檻的對錯率，而在整體「區辨好人與壞人」的能力。",
          bullets: [
            "資料切分：用 caTools::sample.split(D$PoorCare, SplitRatio = 0.75) 切出訓練集與測試集，它能貼心保證兩邊 Y=1 的比例一模一樣。",
            "混淆矩陣四大指標：TN（判正常對了）、TP（抓風險對了）、FP（誤抓好人）、FN（漏抓壞人）。由此算出 Accuracy（總對率）、Sensitivity（真陽率＝抓壞人能力 TP/(TP+FN)）、Specificity（真陰率＝放行好人能力 TN/(TN+FP)）。",
            "臨界機率 (Threshold) 的權衡：調低門檻 → SENS 升高、SPEC 降低（寧可抓錯不要放過）；調高門檻 → SENS 降低、SPEC 升高（寧可放過不要抓錯）。",
            "為什麼 AUC（ROC 曲線下面積）比 ACC 更重要？ACC 只代表「切在 0.5」時的表現，遇到稀有事件會騙人；AUC 衡量模型在「所有可能門檻」下的本質辨識力——代表隨機抽一個紅點 (Y=1) 與綠點 (Y=0)，模型正確給紅點較高機率的勝率！而且對相同模型與測試集，移動門檻時 AUC 完全不會變。"
          ],
          highlight: "Unit 10C 實戰對比：只用 2 個變數的模型測試 AUC 約 0.76；硬塞入全部變數後雖然訓練準確率變高，測試集卻反而出現過度適配 (Overfitting) 風險，證明變數不是越多越好！"
        }
      ],
      interactiveIds: ["ch10-logit-sigmoid", "ch10-marginal-or", "ch10-dppsim"],
      rCheatsheet: [
        { label: "1. 按比例切分訓練/測試集 (sample.split)", code: "library(caTools)\nset.seed(88)\nsplit = sample.split(D$PoorCare, SplitRatio = 0.75)\nTR = subset(D, split == TRUE)\nTS = subset(D, split == FALSE)", note: "比純隨機抽樣更安全，能確保訓練集與測試集中 PoorCare = 1 都是約 25%。" },
        { label: "2. 建模與看勝率比 (Odds Ratio)", code: "glm1 = glm(PoorCare ~ OfficeVisits + Narcotics, TR, family = binomial)\nsummary(glm1)\nexp(coef(glm1))  # 取得各變數的勝率比 (OR)", note: "沒有 family = binomial 會變成普通線性迴歸！" },
        { label: "3. 預測機率與畫出混淆矩陣", code: "pred = predict(glm1, newdata = TS, type = \"response\")\ncmx = table(Actual = TS$PoorCare, Predict = pred > 0.5)", note: "切記加 type = \"response\"！改變 0.5 即可模擬不同商業門檻的混淆矩陣。" },
        { label: "4. 計算 ROC 與 AUC 辨識率", code: "library(caTools); library(ROCR)\ncolAUC(pred, y = TS$PoorCare, plotROC = TRUE)", note: "colAUC 一步同時算出 AUC 數值並畫出 ROC 曲線。" }
      ],
      aiLink: {
        title: "邏輯式迴歸 ↔ AI 分類模型的「心臟與評分尺」",
        statsConcept: "Logistic Function + Cross-Entropy / Log-Likelihood + ROC / AUC",
        aiConcept: "Sigmoid Activation + Binary Cross-Entropy + Classifier Evaluation",
        explanation: "幾乎所有現代 AI 二元分類器（從金融反詐欺 XGBoost 到影像辨識 CNN 最後一層），都在做兩件源自 Ch 10 的事：(1) 用 Sigmoid 函數 1/(1+e^-z) 把模型分數轉成 0~1 的機率；(2) 用 ROC 曲線與 AUC 當作業界標準的測試集評分尺，再依商業成本決定最終 Threshold。"
      },
      pitfalls: [
        { wrong: "跑 predict(glm1, TS) 忘記寫 type = \"response\"，結果看到預測出 -1.8 或 +2.4，嚇一跳以為機率大於 1。", right: "predict.glm() 預設輸出的是 Logit 值（可正可負）！一定要加上 type = \"response\" 才會轉換成 0~1 的機率。" },
        { wrong: "看到 exp(b) = 1.086 就跟老闆報告：「門診多一次，照護不良『機率』會增加 8.6%！」", right: "錯！增加 8.6% 的是「勝率 (Odds)」，不是機率！機率變多少取決於那位病人原本的機率位置（請在上方互動實驗室二親手驗證）。" },
        { wrong: "移動臨界機率門檻時，以為模型的 AUC 也會跟著變高。", right: "移動門檻只會改變你在 ROC 曲線上的「位置（ACC/SENS/SPEC 的權衡）」，模型本身的整條曲線與 AUC 面積完全不變！" }
      ],
      quizzes: [
        {
          id: "q10-1",
          question: "（Unit 10A 隨堂檢核）如果某位病患算出的 Logit f(x) = 0，請問模型預測他照護不良的「勝率 (Odds)」與「機率 (p)」各是多少？",
          options: [
            "Odds = 0, p = 0",
            "Odds = 1, p = 0.5 (50%)",
            "Odds = 0.5, p = 0.33",
            "Odds = 2, p = 0.67"
          ],
          answer: 1,
          explanation: "Odds = exp(0) = 1，代表發生與不發生剛好 1:1，因此機率 p = 1/(1+1) = 0.5。"
        },
        {
          id: "q10-2",
          question: "（Unit 10B 係數判讀）若某產品購買模型的「會員年資」係數對應的勝率比 OR = 2.0，比較兩位顧客：A 原先購買機率 0.1、B 原先購買機率 0.5。當兩人都多一年年資後，誰的「機率增加百分點 (Δp)」比較大？",
          options: [
            "兩個人完全一樣，都增加相同的百分點",
            "A 增加比較多",
            "B 增加比較多（從 0.50 升到 0.67，增加 17%；A 只從 0.10 升到 0.18，增加 8%）",
            "兩個人機率都會變成 2 倍"
          ],
          answer: 2,
          explanation: "機率與勝率是非線性 S 型關係，在機率接近 0.5 的中間地帶斜率最陡、機率變動幅度最大！"
        },
        {
          id: "q10-3",
          question: "（簡報 Quiz #4 真題）比較兩個混淆矩陣——矩陣 #1：(Actual 0: Pred0=15, Pred1=10；Actual 1: Pred0=5, Pred1=20) → 矩陣 #2：(Actual 0: Pred0=20, Pred1=5；Actual 1: Pred0=10, Pred1=15)。從 #1 變成 #2 時，我們是調高還是調低了臨界機率 (Threshold)？且 #1 的 Sensitivity 是多少？",
          options: [
            "SENS = 20/25 = 0.80；從 #1 到 #2 調高了 Threshold（變得較保守，Predict=1 總人數從 30 降到 20）",
            "SENS = 15/25 = 0.60；從 #1 到 #2 調低了 Threshold",
            "SENS = 20/30 = 0.67；從 #1 到 #2 調高了 Threshold",
            "SENS = 15/20 = 0.75；Threshold 沒有改變"
          ],
          answer: 0,
          explanation: "矩陣 #1 中實際為 1 共 5+20=25 人，抓出 20 人，故 SENS = 20/25 = 0.80（SPEC = 15/25 = 0.60）。變成矩陣 #2 後判為 Positive 的人數減少、SENS 下降且 SPEC 上升，代表我們「調高」了 Threshold。"
        },
        {
          id: "q10-4",
          question: "（簡報 Quiz #5 真題）在醫療品質 ROC 曲線上，如果醫院預算有限，只想「用極高把握度挑出一小群狀況最糟的病患」來優先介入（盡量別誤抓好人），你應該選擇哪一種門檻策略？",
          options: [
            "極低的 Threshold（例如 0.1），把所有疑似者都抓起來",
            "極高的 Threshold（例如 0.7~0.8，位於 ROC 曲線左下角），確保 FPR（誤抓率）極低、把握度最高",
            "固定選 0.5 就好",
            "隨便選一個讓 AUC = 0.5 的點"
          ],
          answer: 1,
          explanation: "預算只夠照顧最嚴重的一小群人且不想誤報，就要選高 Threshold（ROC 曲線左下角：FPR 極低、SPEC 極高，抓出來的雖然人數少但最確定是高風險）。"
        }
      ]
    }
  );
})();
