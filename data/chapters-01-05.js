(function () {
  window.CM512.chapters.push(
    {
      id: "ch-01",
      num: "01",
      stageId: "stage-1",
      title: "課程與 R 語言簡介：AI 時代的商業分析",
      subtitle: "UNIT 01｜為什麼 AI 會寫程式，企管人更要懂分析邏輯？",
      oneLiner: "資料分析的重點從來不是背程式語法，而是把「商業問題 → 資料物件 → 機率預測 → 模擬決策」這條邏輯走通。",
      mbaAnalogy: {
        title: "把 R 想成「超級算盤」與「商業飛行模擬器」",
        story: "很多企管同學一看到黑底白字的程式碼就想關掉。但卓老師在這門課一直強調：Coding 只是工具，經理人真正的核心競爭力是「知道要問什麼問題、看懂數據邏輯、並做出划算的決策」。在 ChatGPT / Gemini 幫你寫程式的時代，懂邏輯的人才能當指揮官。"
      },
      coreConcepts: [
        {
          title: "1. 數位轉型與商業分析的黃金三角",
          summary: "「數位轉型」就是用資料科學技術分析大數據，進而設定策略、做出比競爭對手更好的商業決策。",
          bullets: [
            "程式能力 (Programming) + 機率統計 (Statistics) + 商業知識 (Business) = 現代經理人必備能力。",
            "分析流程四大步：探索現況（發生什麼事）→ 建立模型（為什麼／將會怎樣）→ 市場模擬（如果改策略會怎樣）→ 決策優化（選最賺錢的方案）。"
          ],
          highlight: "口訣：分析過程與商業意涵 (Business Implications) 遠比寫程式本身更重要！"
        },
        {
          title: "2. 為什麼在生成式 AI 時代還要學 R？",
          summary: "課堂區分了兩種 AI：Generative AI（如 ChatGPT、Gemini 處理文字對話）與 Analytics AI（用結構化營運資料做預測與儀表板）。",
          bullets: [
            "AI 可以幫你寫出 R 程式碼，但它不知道你的商業假設對不對、有沒有搞錯分析對象。",
            "R 是專為「資料運算與統計視覺化」打造的互動語言，語法直覺、套件超過 24,000 個，能快速把想法變成圖表與模擬。"
          ]
        },
        {
          title: "3. R 語言的三大元素與資料結構",
          summary: "在 R 的世界裡，所有操作都只有三件事：物件 (Object)、運算符號 (Operator)、功能函數 (Function)。",
          bullets: [
            "常見資料種類 (Type)：numeric 數值、logical 邏輯 (TRUE/FALSE)、character 文字、Factor 類別、Date 日期。",
            "常見資料結構 (Structure)：Vector 向量（一排數字）、Matrix 矩陣（純數字表格）、Data Frame 資料框（像 Excel，每欄可以是不同型態）、List 列表（萬用大箱子）。"
          ],
          highlight: "記住一個例子就能懂向量：算三種投資情境期望值，Excel 要拉公式，R 只要一行 sum(p * v)！"
        }
      ],
      interactiveIds: ["ch01-ev"],
      rCheatsheet: [
        { label: "建立向量並計算商業期望值", code: "p = c(0.5, 0.3, 0.2)      # 三種情境機率\nv = c(50, -100, 80)       # 對應損益（萬元）\nsum(p * v)                # R 會自動兩兩相乘再加總", note: "結果為 11 萬元，這就是向量運算的威力，不用寫迴圈！" },
        { label: "常用基本統計函數", code: "mean(x)   # 平均數\nsum(x)    # 總和\nsummary(df) # 一鍵看整份資料框的摘要統計", note: "拿到新資料第一步永遠是先看 summary()。" },
        { label: "排序與找出最大值位置", code: "sort(x)        # 由小到大排好值\norder(x)       # 回傳排序後的編號順序\nwhich.max(x)   # 最大值在第幾筆", note: "找誰是消費最高的 VIP 顧客時超級好用。" }
      ],
      aiLink: {
        title: "Analytics AI vs. Generative AI",
        statsConcept: "商業分析邏輯 + 結構化資料物件（向量 / 資料框）",
        aiConcept: "Tensor 張量運算 & AI Agent 工具調度",
        explanation: "現代 AI 其實也是在做「向量相乘與加總」（例如神經網路的權重計算 w·x）。學會用結構化的資料思維看問題，你才能把 ChatGPT 當副駕，而不是被它的幻覺牽著走。"
      },
      pitfalls: [
        { wrong: "以為學這門課要把所有 R 語法背起來，才能考高分。", right: "只要理解資料結構與分析流程，語法忘記隨時可查（或請 AI 輔助），重點是「你知不知道下一步該做什麼」。" },
        { wrong: "Windows 電腦把 R 專案放在 OneDrive 或中文路徑（如「桌面」「文件」）底下。", right: "容易發生編碼與讀檔錯誤！建議直接放在英文路徑資料夾（例如 C:/cm512/）。" }
      ],
      quizzes: [
        {
          id: "q01-1",
          question: "假設某行銷活動有 60% 機率賺 100 萬，40% 機率虧 50 萬，在 R 裡面想用一行算出期望值，下列哪個寫法最道地？",
          options: [
            "sum(c(0.6, 0.4) * c(100, -50))",
            "mean(c(0.6, 0.4) + c(100, -50))",
            "c(0.6, 0.4) / c(100, -50)",
            "table(c(0.6, 0.4), c(100, -50))"
          ],
          answer: 0,
          explanation: "R 的向量運算會將兩組長度相同的向量元素逐一相乘（0.6*100 與 0.4*-50），再用 sum() 加總即為期望值 40 萬。"
        },
        {
          id: "q01-2",
          question: "卓老師在課程開頭提到「AI 時代為何還要學程式與商業分析」？",
          options: [
            "因為以後必須手寫所有底層機器學習演算法",
            "因為程式概念能幫助我們駕馭分析邏輯、檢查 AI 結果並轉化成商業決策",
            "因為 R 語言只適合用來寫網頁前端",
            "因為資料視覺化完全不需要商業知識"
          ],
          answer: 1,
          explanation: "工具會演化，但「定義分析單位、拆解商業問題、檢核結果是否合理」的基本邏輯不會變。"
        }
      ]
    },
    {
      id: "ch-02",
      num: "02",
      stageId: "stage-1",
      title: "基本運算、資料索引與分類統計",
      subtitle: "UNIT 02｜像在 Excel 篩選表格一樣，用 R 精準抓出你要的人",
      oneLiner: "搞懂「中括號索引 [列, 欄]」與「分類統計 table / tapply」，你就能處理八成的日常資料查詢。",
      mbaAnalogy: {
        title: "中括號 [列, 欄] 就像百貨公司的「樓層與櫃位地址」",
        story: "想像一個資料框是一棟大樓：逗號左邊是「哪幾樓（哪幾筆顧客資料）」，逗號右邊是「哪幾個專櫃（哪幾個欄位屬性）」。只要寫 df[年齡 > 30, '消費金額']，就等於跟櫃台說：「請幫我把 30 歲以上顧客的消費金額調出來！」"
      },
      coreConcepts: [
        {
          title: "1. 三種資料索引法：位置、名稱、條件（邏輯）",
          summary: "想從大表格中抓出一小塊資料，R 提供三把萬能鑰匙。",
          bullets: [
            "位置索引（整數）：df[1:5, c(2, 4)] → 抓第 1~5 筆的第 2 與第 4 欄。",
            "名稱索引（文字 / $）：df$height 或 df[, c('name', 'sex')] → 不怕欄位順序改變。",
            "條件索引（邏輯 TRUE/FALSE）：df[df$sex == 'male' & df$height < 175, ] → 找出所有符合商業條件的紀錄。"
          ],
          highlight: "提醒：逗號左邊留空代表「全部列都要」，右邊留空代表「全部欄都要」！"
        },
        {
          title: "2. 管線運算子 %>%：告別層層括號的閱讀惡夢",
          summary: "傳統寫法像洋蔥一樣一層包一層 mean(sqrt(log(x)))；用 %>% 則像工廠流水線從左讀到右。",
          bullets: [
            "x %>% log() %>% sqrt() %>% mean()：把 x 先取對數、再開根號、再算平均。",
            "這種「由左到右」的寫法，在後續 Ch 04 dplyr 資料整理會變成你的超能力。"
          ]
        },
        {
          title: "3. 分類計數 table() 與分組計算 tapply()",
          summary: "企管分析最常問：「不同性別各有多少人？」「不同門市平均客單價各是多少？」",
          bullets: [
            "table(x) / table(x, y)：算「次數／人數」（一維或二維交叉表）。",
            "tapply(數值, 分類依據, 統計函數)：依類別分組算平均、總和（如 tapply(revenue, age, sum)）。",
            "lapply(清單, 函數)：一次對資料夾裡好幾個月的 Excel 檔做重複動作。"
          ]
        }
      ],
      interactiveIds: ["ch02-index"],
      rCheatsheet: [
        { label: "讀寫 CSV 檔案", code: "D = read.csv(\"data/comics.csv\")\nwrite.csv(D, file = \"output.csv\")", note: "讀檔後通常會存入一個簡短物件名稱（如 D 或 df）。" },
        { label: "條件索引篩選", code: "D[D$align == \"Bad\" & D$appearances > 100, c(\"name\", \"sex\")]", note: "注意等於要用兩個等號 ==，且條件之間用 & (而且) 或 | (或者)。" },
        { label: "交叉計數與分類平均", code: "table(D$sex, D$align)\ntapply(D$appearances, D$align, mean, na.rm = TRUE)", note: "若有缺漏值 NA，記得加上 na.rm = TRUE，否則平均會變成 NA。" }
      ],
      aiLink: {
        title: "索引篩選 ↔ 資料庫查詢與特徵切片 (Data Slicing)",
        statsConcept: "邏輯向量索引 & tapply 分群統計",
        aiConcept: "SQL WHERE / GROUP BY 與 Pandas Masking",
        explanation: "不管是 Python 的 Pandas、資料庫 SQL，還是 AI 訓練前的族群切片檢查（Data Slicing，檢查模型在某群人身上是不是特別不準），背後用的全部都是「條件布林遮罩 + 分組彙整」這套概念。"
      },
      pitfalls: [
        { wrong: "寫條件時只打一個等號，例如 D[D$sex = 'Female', ]。", right: "一個等號 = 是「賦值（存進去）」，判斷相不相等一定要用兩個等號 ==！" },
        { wrong: "表格有缺失值 (NA) 時直接算 mean(x)，結果跑出 NA。", right: "實務資料一定有漏填！養成習慣加上 na.rm = TRUE（先把 NA 排除再算）。" }
      ],
      quizzes: [
        {
          id: "q02-1",
          question: "老闆想問「各分店（branch）的平均客單價（sales）是多少」，用 Ch 02 哪個內建函數最直接？",
          options: [
            "table(df$sales, df$branch)",
            "tapply(df$sales, df$branch, mean)",
            "sort(df$branch)",
            "read.csv(df$sales)"
          ],
          answer: 1,
          explanation: "table() 用來「數數量」；要依類別分組計算某個數值欄位的平均或總和，要用 tapply(目標數值, 分組類別, 計算函數)。"
        },
        {
          id: "q02-2",
          question: "在 R 中執行 df[df$age >= 30, ]（逗號右邊留空），代表什麼意思？",
          options: [
            "只保留 age 欄位",
            "篩選出 age >= 30 的列，並保留所有欄位",
            "會發生語法錯誤",
            "刪除 age >= 30 的資料"
          ],
          answer: 1,
          explanation: "中括號 [列, 欄] 中，逗號右邊留空代表「所有欄位全部選取」。"
        }
      ]
    },
    {
      id: "ch-03",
      num: "03",
      stageId: "stage-1",
      title: "三大真實資料應用案例：從數據變身商業偵探",
      subtitle: "UNIT 03｜時間空間、股市趨勢與缺值合併的實戰演練",
      oneLiner: "把前兩章的 R 基本功直接搬上戰場：抓出犯罪熱區時段、畫出科技股長期趨勢、看懂合併表格的陷阱。",
      mbaAnalogy: {
        title: "看表看不出結構，一畫成「熱圖」真相就浮現",
        story: "假設你是連鎖超商營運長，拿到 19 萬筆結帳時間紀錄。盯著 19 萬行表格看三天三夜也看不出規律；但只要依「星期幾 × 小時」算次數再填上顏色（熱圖），馬上就能發現「週五晚上與平日中午」就是排班尖峰！"
      },
      coreConcepts: [
        {
          title: "1. AS3-1 數位偵探：時間與空間資料（芝加哥竊盜案）",
          summary: "處理文字格式的日期時間 (Date / POSIXct)，萃取出星期與小時，用熱圖一眼看穿異常規律。",
          bullets: [
            "文字日期不能直接加減，必須轉成 R 的日期時間格式，才能抽出「星期幾」和「幾點鐘」。",
            "先用 table(星期, 小時) 做出二維次數矩陣，再塗上深淺顏色變成熱圖 (Heatmap)，立刻看出什麼時候最危險／最忙碌。"
          ],
          highlight: "商業應用：排班人力配置、電商促銷黃金時段、異常盜刷監控。"
        },
        {
          title: "2. AS3-2 公司股價：時間序列與重複批次處理",
          summary: "同時有 5 家大公司（IBM、GE、Coca-Cola 等）的股價 CSV 檔，如何一次讀進來並比較長期趨勢？",
          bullets: [
            "不要複製貼上 5 次程式碼！把 5 個檔名放進向量，用 lapply() 一次全部讀進一個 List。",
            "折線圖是觀察「時間序列（隨時間變化）」的最佳圖表。"
          ]
        },
        {
          title: "3. AS3-3 公民普查資料：處理缺值與表格合併",
          summary: "真實世界的資料往往分散在不同表格（例如人口統計表 vs 地區代碼表），且充滿空白缺項。",
          bullets: [
            "用 summary() 或 is.na() 檢查哪個欄位缺最多值（例如沒填薪資的人是拒答還是失業？）。",
            "兩張表靠共通欄位（例如城市代碼）合併時，要小心沒對到的紀錄會不會憑空消失。"
          ]
        }
      ],
      interactiveIds: ["ch03-heatmap"],
      rCheatsheet: [
        { label: "轉換日期時間並抽取星期與小時", code: "ts = as.POSIXct(D$Date, format=\"%m/%d/%y %H:%M\")\nwk = format(ts, \"%w\")   # 星期幾 (0~6)\nhr = format(ts, \"%H\")   # 小時 (00~23)", note: "格式符號 %m/%d/%y 要和原始字串長相完全一致。" },
        { label: "一次讀取資料夾所有 CSV", code: "files = dir(\"data\", pattern = \"\\\\.csv$\", full.names = TRUE)\nL = lapply(files, read.csv)", note: "商業分析常要合併 12 個月的分店報表，用 lapply 三行搞定。" },
        { label: "檢查各欄缺漏值數量", code: "colSums(is.na(D))", note: "快速盤點整張表哪幾欄有洞需要處理。" }
      ],
      aiLink: {
        title: "時空特徵萃取 ↔ 時序模型與異常偵測",
        statsConcept: "日期拆解（星期/小時）與缺失值盤點",
        aiConcept: "Temporal Feature Extraction & Data Imputation",
        explanation: "把「2026-11-28 19:00」拆成「週六 + 晚餐時段 + 是否假日」，就是時間序列 AI 預測訂餐量、電網負載前最重要的「特徵工程」；而熱圖就是人工審查異常最快的工具。"
      },
      pitfalls: [
        { wrong: "直接把 '2026/01/05' 當作文字拿來畫折線圖的 X 軸。", right: "文字會照字母順序排，時間順序會亂掉！一定要轉成 Date 型態。" },
        { wrong: "看到 NA 缺漏值就整列直接刪掉 (na.omit)。", right: "有時候「沒填」本身就是重要訊號（例如高收入族群常拒答薪資），隨便刪列會造成樣本偏差！" }
      ],
      quizzes: [
        {
          id: "q03-1",
          question: "當你想同時觀察「星期一到星期日」與「0 點到 23 點」兩個類別維度下的交易量高低，哪種圖最一目了然？",
          options: [
            "圓餅圖 (Pie Chart)",
            "二維熱圖 (Heatmap)",
            "單一箱型圖 (Boxplot)",
            "直方圖 (Histogram)"
          ],
          answer: 1,
          explanation: "熱圖用 X 軸與 Y 軸放兩個類別變數，並用顏色深淺代表數值大小，能一眼掃描出時空熱點。"
        },
        {
          id: "q03-2",
          question: "為什麼課程強調要用 lapply() 來讀取多間公司的股價資料，而不是手寫 5 段一模一樣的 read.csv()？",
          options: [
            "因為 read.csv() 只能讀一個檔案就當機",
            "避免重複貼上容易改漏出錯，且未來從 5 家變 500 家公司時不用改程式",
            "因為 lapply() 會自動買賣股票",
            "純粹為了炫技"
          ],
          answer: 1,
          explanation: "可重複利用（DRY）是資料分析的好習慣，Batch 處理幾十個月份報表時能大幅降低人為失誤。"
        }
      ]
    },
    {
      id: "ch-04",
      num: "04",
      stageId: "stage-2",
      title: "資料框整理套件 dplyr：把明細壓縮成商業洞察",
      subtitle: "UNIT 04｜大豐雜貨案例：資料分析的第一件事是「依分析對象彙整」",
      oneLiner: "POS 機吐出來的是 81 萬筆「商品明細」，但行銷要做的是針對「3.2 萬位顧客」或「品類」——dplyr 就是幫你切換分析單位的變形金剛。",
      mbaAnalogy: {
        title: "dplyr 就像「餐廳備料流水線」",
        story: "生鮮食材（原始 POS 資料）不能直接端上桌給高層看！你需要用流水線 %>% 依序經過：挑出合格食材 (filter) → 留下需要的欄位 (select) → 算出新指標如毛利 (mutate) → 按顧客分籃 (group_by) → 結算每人總消費與來店次數 (summarise)。"
      },
      coreConcepts: [
        {
          title: "1. 資料分析的第一件事：依分析對象彙整資料",
          summary: "以「大豐雜貨 (Ta Feng Grocery)」真實 POS 資料為例，原始資料共有三個層次：",
          bullets: [
            "交易明細層（817,182 筆）：某人在某天買了哪項商品幾個。",
            "交易發票層（119,328 筆）：每一張結帳發票花多少錢。",
            "顧客層（32,241 位）：每位顧客來過幾次、平均客單價、總獲利貢獻多少。"
          ],
          highlight: "口訣：你想對「顧客」做行銷，就必須先 group_by(cust) 把資料整理成每位顧客一列！"
        },
        {
          title: "2. dplyr 五大核心動詞（記住這 5 個就打遍天下）",
          summary: "dplyr 把所有繁瑣的表格整理拆成五個超直覺的英文動詞：",
          bullets: [
            "filter(條件)：篩選「列」（留住符合條件的紀錄）。",
            "select(欄位)：挑選「欄」（只看關心的欄位）。",
            "mutate(新欄位 = 公式)：新增衍生變數（如 profit = price - cost）。",
            "group_by(分組欄) + summarise(統計)：依分析對象壓縮彙整（算總和、次數 n()、平均）。",
            "arrange(desc(欄位))：由大到小排序，揪出前 10 名貢獻主力。"
          ]
        },
        {
          title: "3. 多表串接 left_join()",
          summary: "將整理好的「顧客消費表」與「顧客基本資料表（年齡、地區）」依顧客 ID 對起來，就像 Excel 的 VLOOKUP，但快上百倍。"
        }
      ],
      interactiveIds: ["ch04-dplyr"],
      rCheatsheet: [
        { label: "大豐經典彙整流水線：從明細變顧客", code: "library(dplyr)\nCust = POS %>% \n  mutate(profit = price - cost) %>% \n  group_by(cust) %>% \n  summarise(\n    visits = n_distinct(date),\n    total_spend = sum(price),\n    total_profit = sum(profit)\n  ) %>% \n  arrange(desc(total_profit))", note: "n_distinct(date) 可以算出每位顧客實際來店幾天，而不是買了幾樣商品！" },
        { label: "篩選與計算群組佔比", code: "POS %>% \n  filter(age != \"NA\") %>% \n  group_by(age) %>% \n  summarise(rev = sum(price)) %>% \n  mutate(share = rev / sum(rev))", note: "summarise 完後再接 mutate，就能算出各年齡層的營收佔比。" }
      ],
      aiLink: {
        title: "group_by + mutate ↔ RFM 與 AI 特徵工程",
        statsConcept: "依顧客 ID 彙整衍生變數（次數、金額、毛利）",
        aiConcept: "Feature Store & Customer Embeddings",
        explanation: "電商與金融 AI 模型在預測顧客會不會流失（Ch 10）之前，必須先透過像 dplyr 這樣的工具做出 RFM（最近購買日 Recency、購買頻率 Frequency、購買金額 Monetary）特徵欄位，模型才吃得懂。"
      },
      pitfalls: [
        { wrong: "直接對 81 萬筆交易明細算「平均消費」，以為那就是「顧客平均客單價」。", right: "大錯特錯！那只是「單項商品平均售價」，因為同一張發票可能買 5 樣商品。一定要先按發票或顧客 group_by 才準。" },
        { wrong: "忘記在 summarise 裡用 n_distinct(發票ID) 而直接用 n()。", right: "n() 算的是「明細列數（買了幾樣東西）」，不是「結帳次數」。" }
      ],
      quizzes: [
        {
          id: "q04-1",
          question: "想要從「交易明細表」中先只留下 2026 年的紀錄，再計算每筆明細的毛利 (price - cost)，應該依序使用哪兩個 dplyr 動詞？",
          options: [
            "select() %>% arrange()",
            "filter() %>% mutate()",
            "group_by() %>% left_join()",
            "summarise() %>% table()"
          ],
          answer: 1,
          explanation: "篩選列用 filter()，新增衍生計算欄位（毛利）用 mutate()。"
        },
        {
          id: "q04-2",
          question: "在商業分析裡，什麼時候一定要用到 group_by() 搭配 summarise()？",
          options: [
            "把資料檔案另存新檔時",
            "當原始資料是「交易明細」，但你想把分析對象切換成「顧客」或「分店」時",
            "想修改單一欄位名稱時",
            "安裝新套件時"
          ],
          answer: 1,
          explanation: "轉換分析單位（從細顆粒的交易明細彙整成粗顆粒的顧客或分店層級），正是 group_by() + summarise() 最核心的任務。"
        }
      ]
    },
    {
      id: "ch-05",
      num: "05",
      stageId: "stage-2",
      title: "繪圖套件 ggplot2 與視覺化溝通",
      subtitle: "UNIT 05｜用「圖層文法」畫出連老闆都秒懂的專業圖表",
      oneLiner: "統計數字有時會騙人（見 Anscombe 四重奏）；ggplot2 讓你像疊樂高積木一樣，把資料欄位對應到座標、顏色與大小。",
      mbaAnalogy: {
        title: "ggplot2 就像「穿衣服的圖層邏輯」",
        story: "你不需要會畫畫，只要告訴 R 三件事：(1) 要拿哪張表來畫 (Data)、(2) 哪個欄位當 X 軸／哪個欄位決定顏色 (aes 美學對應)、(3) 要畫成點、線還是長條圖 (geom 幾何圖層)。想要按性別分開看？加一層 facet 分面就搞定！"
      },
      coreConcepts: [
        {
          title: "1. 為什麼看統計摘要還不夠？— Anscombe 四重奏",
          summary: "有四組完全不同的資料，它們的 X 平均、Y 平均、標準差與相關係數幾乎一模一樣，但畫出來卻天差地遠！",
          bullets: [
            "第一組是正常線性趨勢；第二組其實是彎曲的拋物線；第三組被一筆離群值拉歪；第四組幾乎全靠一個極端點支撐。",
            "結論：永遠不要只看 mean() 和相關係數就做決策，一定要畫圖親眼看！"
          ],
          highlight: "在企管實務中，看到數據異常波峰時，視覺化能幫你避開錯誤決策。"
        },
        {
          title: "2. ggplot2 的三大核心結構",
          summary: "所有 ggplot2 程式碼都長得像這樣：ggplot(資料, aes(對應關係)) + geom_圖形() + facet_分面()。",
          bullets: [
            "資料 (Data) + 美學對應 (aes)：把「欄位」對應到圖形的「x、y、color、fill、size」。",
            "幾何圖層 (geom_)：散佈圖 geom_point()、折線圖 geom_line()、長條圖 geom_bar()、直方圖 geom_histogram()、箱型圖 geom_boxplot()、平滑密度圖 geom_density()。",
            "分面比較 (facet_wrap / facet_grid)：一秒把不同分店、不同年齡層拆成整齊排列的多個小圖，做「群間比較」。"
          ]
        },
        {
          title: "3. 依變數型態選對圖表（探索 vs 溝通）",
          summary: "看「類別變數」分布用長條圖；看「數值變數」分布用直方圖、箱型圖或密度圖；看「兩數值關係」用散佈圖。",
          bullets: [
            "探索期 (Explore)：自己快速畫幾十張草圖找線索。",
            "詮釋期 (Explain)：挑出最能佐證商業策略的 1~2 張圖，加上標題、單位與清楚配色去說服決策者。"
          ]
        }
      ],
      interactiveIds: ["ch05-ggplot", "ch05-anscombe"],
      rCheatsheet: [
        { label: "ggplot2 標準起手式", code: "ggplot(D, aes(x = visits, y = spend, color = age_group)) +\n  geom_point(alpha = 0.6) +\n  geom_smooth(method = \"lm\", se = FALSE) +\n  facet_wrap(~ area) +\n  labs(title = \"各區顧客來店次數與消費金額\")", note: "記住：ggplot2 圖層之間是用加號 + 連接，不是 %>%！" },
        { label: "看單一數值分佈（密度圖）", code: "ggplot(D, aes(x = spend, fill = gender)) +\n  geom_density(alpha = 0.4)", note: "alpha = 0.4 設定半透明，重疊時才不會互相擋住。" }
      ],
      aiLink: {
        title: "視覺化探索 ↔ AI 模型診斷與特徵檢查",
        statsConcept: "ggplot2 分群比較 & Anscombe 離群值檢視",
        aiConcept: "Model Diagnostics & Data Drift Monitoring",
        explanation: "訓練 AI 模型前如果不做視覺化檢查，一顆極端離群值（例如有人誤填年齡 999 歲）就會把整條預測線拉偏。好的視覺化是監督 AI 有沒有被髒資料帶偏的第一道防線。"
      },
      pitfalls: [
        { wrong: "在 ggplot() 的圖層之間用 %>% 連接，結果 R 報錯。", right: "dplyr 資料處理用 %>%，但進入 ggplot() 後圖層疊加一定要用加號 + ！" },
        { wrong: "把「性別」或「區域代碼」等類別塞進 geom_histogram()，或把顏色寫在 aes() 外面卻指望它依變數變色。", right: "要讓顏色「跟著資料欄位變」，color = 欄位名 一定要放在 aes(...) 裡面。" }
      ],
      quizzes: [
        {
          id: "q05-1",
          question: "Anscombe 四重奏這四組經典數據，最主要想告訴企管研究者什麼道理？",
          options: [
            "R 語言算平均值常常會算錯",
            "即使平均數、標準差與相關係數完全相同，資料真實分佈仍可能截然不同，一定要畫圖檢視",
            "一定要用圓餅圖才能看出趨勢",
            "離群值永遠對商業沒有意義"
          ],
          answer: 1,
          explanation: "只看摘要統計量容易產生盲點，視覺化能立刻揭露非線性趨勢與離群值影響。"
        },
        {
          id: "q05-2",
          question: "在 ggplot2 中，如果你想把「不同分店」拆成左右並排的小窗格來比較消費分佈，應該加上哪個圖層？",
          options: [
            "geom_point()",
            "facet_wrap(~ store)",
            "group_by(store)",
            "summarise()"
          ],
          answer: 1,
          explanation: "facet_wrap(~ 類別欄位) 專門用來依類別切出多格小圖，非常適合進行群間比較。"
        }
      ]
    }
  );
})();
