// 資源專區（resources.html）和首頁「填空題」用的資料。新增資源時，複製一筆改掉內容就好。
//
//   id       英文或數字，不能重複（resources.html#r=id 可以直接連到這一筆）
//   title    資源名稱
//   desc     一兩句說明：裡面有什麼、怎麼用
//   type     類型，對應下面 RESOURCE_TYPES 的 id
//   grades   適合誰："國小"、"國一"、"國二"、"國三"（可以很多個）
//   level    畫面上顯示的年級文字，例如 "三～六年級"
//   subject  "數學"、"國語"、"英文"
//   date     發布日期（用來排「最新」）
//   links    按鈕：{ label, url, kind }，kind 可寫 "PDF"、"Word"、"雲端資料夾"、"YouTube"、"網站"
//   post     對應 data/articles.js 的文章 id，會多一個「看介紹文」
//   pick: true  首頁會優先推薦
window.RESOURCE_TYPES = [
  { id: "tool",  name: "線上練習",     desc: "打開就能玩，手機也可以。" },
  { id: "sheet", name: "考卷與學習單", desc: "可以下載、列印，直接發給孩子寫。" },
  { id: "note",  name: "重點整理",     desc: "考前複習用的筆記、簡報和重點填空。" },
  { id: "video", name: "講解影片",     desc: "看我一步一步算給你看。" },
  { id: "song",  name: "數學歌曲",     desc: "我和 AI 一起做的歌，唱完就記住了。" },
  { id: "game",  name: "動腦活動",     desc: "在教室玩過的活動，老師和家長可以直接拿去用。" }
];

// 「換我當老師」紙本考卷：年級 × 版本
window.TEACHER_TURN = {
  answers: "https://drive.google.com/file/d/1Ysm2A0CxMRXWaq-OsCLU2izPt_zXiBbw/view",
  folder: "https://drive.google.com/drive/folders/1p4I0a2lfbx2YXK2jIk2YOqqX7Juq1Aeh",
  publishers: ["翰林", "康軒", "南一"],
  rows: [
    { grade: "三年級", files: [["1–4 單元", "1FC95vbTPZ-8GOYV6pKerSYDsMGtksQeX"], ["1–4 單元", "1A71r5dCA0ABShTaCMmdVFnkqmexjRE6c"], ["1–4 單元", "1mBlUI3QXhkMrXXAeRxuLN0BPDHCNakur"]] },
    { grade: "四年級", files: [["1–5 單元", "1Cmr7hZC4IEsN23zvlgQ_9i9PIiV3Wti4"], ["1–5 單元", "1jVkDG4qFKxdV1ZQaWM5qcCmPqy9dfUBY"], ["1–5 單元", "1uKFhzSTyBYn6MPcLbaWHVGaWShFLKeks"]] },
    { grade: "五年級", files: [["1–5 單元", "1Ev-lO2_36fgMQcXQBRGPhayzh1CMxwOS"], ["1–4 單元", "10hVyf8cMpAUR0lsRC6UF3oICq4nUCt1H"], ["1–5 單元", "1FAtQNCBr7N5ukUCvovXBWupu4316q8bl"]] },
    { grade: "六年級", files: [["1–4 單元", "1-iQNfGkGrojXEjlGgXExzKzYdgVBJGdT"], ["1–4 單元", "1f0yUzO1xOiVXQmQg2091_fnCA1go-b6_"], ["1–4 單元", "1EUImXdxXXYJT_3nDZqXe7Q51TuYquMne"]] }
  ]
};

window.RESOURCES = [
  /* ---------- 線上練習 ---------- */
  { id: "lian-gong-fang", type: "tool", pick: true, title: "鳳梨數學練功房", level: "小一～國三", grades: ["國小", "國一", "國二", "國三"], subject: "數學", date: "2026-12-25",
    desc: "3D 教室、圖解概念館、單元小考、線上挑戰，還可以走進鳳梨國小釣魚、種菜。國語和英文也開始有了。",
    links: [{ label: "進入練功房", url: "https://it-s-my-turn-to-be-teacher.web.app/", kind: "網站" }], post: "6f47c56929" },
  { id: "teacher-turn-web", type: "tool", pick: true, title: "換我當老師（線上版）", level: "三～六年級", grades: ["國小"], subject: "數學", date: "2026-10-29",
    desc: "拿到一份別人寫好的考卷，換孩子拿紅筆把錯的找出來，改完馬上對答案。翰林、康軒、南一共 12 份。",
    links: [{ label: "開始批改", url: "https://it-s-my-turn-to-be-teacher.web.app/", kind: "網站" }], post: "3429cba600" },
  { id: "practice", type: "tool", title: "數學練習場", level: "國小", grades: ["國小"], subject: "數學", date: "2026-10-26",
    desc: "限時 200 秒的加減乘除心算，適合課前暖身。",
    links: [{ label: "去練習", url: "practice.html" }] },
  { id: "daily-three", type: "tool", pick: true, title: "國中數學每日三題", level: "國一～國三", grades: ["國一", "國二", "國三"], subject: "數學", date: "2026-12-30",
    desc: "國一、國二、國三每天各一題，跟著學校進度走。可以用觀念名稱往回查。",
    links: [{ label: "查每天的觀念", url: "junior.html#daily" }], post: "90c8ebf90e" },

  /* ---------- 考卷與學習單 ---------- */
  { id: "teacher-turn-pdf", type: "sheet", pick: true, title: "「換我當老師」紙本考卷", level: "三～六年級", grades: ["國小"], subject: "數學", date: "2026-10-31",
    desc: "已經寫好答案的考卷，讓孩子當小老師來改。12 份學生卷，加一份合訂的教師解答。",
    links: [{ label: "挑年級和版本", url: "resources.html#teacher-turn" }, { label: "教師解答", url: "https://drive.google.com/file/d/1Ysm2A0CxMRXWaq-OsCLU2izPt_zXiBbw/view", kind: "PDF" }], post: "422efb1081" },
  { id: "unit-sheets", type: "sheet", pick: true, title: "國小單位換算學習單（8 篇）", level: "三～六年級", grades: ["國小"], subject: "數學", date: "2026-12-15",
    desc: "長度、重量、面積、容量與體積、時間、速度、公尺與公分，最後一篇把距離、速度、時間合起來。有圖解、複名數和應用題。",
    links: [{ label: "題目", url: "https://drive.google.com/file/d/1GsXEAnjPbIDYnCbknVWn-IJfGlIJjAxk/view", kind: "PDF" }, { label: "解答", url: "https://drive.google.com/file/d/1jpwhQ64L-rPu3Rrc2_qBRpWUpxITPePF/view", kind: "PDF" }], post: "af899aaa93" },
  { id: "g7-test", type: "sheet", title: "國一數學考卷：判斷算式對不對", level: "國一", grades: ["國一"], subject: "數學", date: "2026-10-13",
    desc: "自己出的考卷，練習「檢查」，看一條算式是對還是錯。",
    links: [{ label: "題目", url: "https://drive.google.com/file/d/1Yd7Rk8J1vTQmhCBfTAUDIkriI74ejBjs/view", kind: "PDF" }, { label: "答案", url: "https://drive.google.com/file/d/1A6wPdaoWXwahm62uRrlR3y_f7tVEr7cg/view", kind: "PDF" }], post: "8c6aeb29ce" },
  { id: "news-summer", type: "sheet", title: "新聞閱讀測驗：暑假篇", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-07-28",
    desc: "每天幾篇新聞，一份五題。讓孩子練閱讀，也認識遊戲以外的世界。",
    links: [{ label: "打開資料夾", url: "https://drive.google.com/drive/folders/1Ru4cu3ZlEreReM-Fmxm-O7K_5jWQRC_T", kind: "Word" }], post: "fa83f9cfa6" },
  { id: "news-winter", type: "sheet", title: "新聞閱讀測驗：寒假篇", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-02-10",
    desc: "寒假每天出的新聞題，還有「一週為什麼有七天」、國定假日和養兔子的主題篇。",
    links: [{ label: "打開資料夾", url: "https://drive.google.com/drive/folders/1_OPs8yQicX3Y2P7k0uE77EKY_AktXiY3", kind: "Word" }], post: "d604674f06" },
  { id: "zhuyin", type: "sheet", title: "注音聯想學習單", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-07-10",
    desc: "給兩個注音，想出符合的語詞；進階版要想成語。打開如果沒有注音，要先裝注音字體。",
    links: [{ label: "語詞版", url: "https://drive.google.com/file/d/1l9E279I3W245_IpVym169NXOmO7zwWSf/view", kind: "Word" }, { label: "成語版", url: "https://drive.google.com/file/d/1kXChWQ8WiyW-xhwrXQ4dP7n_R-_10kpH/view", kind: "Word" }, { label: "注音使用高手", url: "https://drive.google.com/file/d/1lhkwnOopbDtw-jritcJsfNlgtotNh35H/view", kind: "Word" }], post: "fa83f9cfa6" },
  { id: "one-word", type: "sheet", title: "一字千金", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-07-02",
    desc: "四個字圍著一個空格，填進哪個字，四邊都能變成語詞？",
    links: [{ label: "下載", url: "https://drive.google.com/file/d/18byTzeKmfBkRCVARssWS7O5mKiZy6hET/view", kind: "Word" }], post: "73a232ab66" },
  { id: "typo", type: "sheet", title: "找錯字、改錯字", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-07-10",
    desc: "用孩子平常最常寫錯的字出題，練習分辨長得很像的字。",
    links: [{ label: "找錯字", url: "https://drive.google.com/file/d/1XfEcyXEe4cXScVMyOnK1NFrP9DBtLBfj/view", kind: "Word" }, { label: "改錯字", url: "https://drive.google.com/file/d/1ZSEw36ttpn7yfiZ885U4ZX-Mu1SYWNMJ/view", kind: "Word" }], post: "fa83f9cfa6" },
  { id: "maze", type: "sheet", title: "迷宮", level: "低中年級", grades: ["國小"], subject: "數學", date: "2026-07-10",
    desc: "單純練推理和耐心，在混亂的路裡找到唯一的出口。",
    links: [{ label: "打開資料夾", url: "https://drive.google.com/drive/folders/1znoQKVG4nz_ShdC-S7RvgjEk0ssRirPn", kind: "雲端資料夾" }], post: "fa83f9cfa6" },
  { id: "writer-flip", type: "sheet", title: "創意寫手：翻轉版", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-02-10",
    desc: "給定詞語、不限主題，自己寫成一篇文章。用在英文作文也可以。",
    links: [{ label: "下載", url: "https://drive.google.com/file/d/1FYiGw1Az2kt865ssHqJnPBvd5skYfbGc/view", kind: "Word" }], post: "470e99948d" },

  /* ---------- 重點整理 ---------- */
  { id: "g9-fill", type: "note", pick: true, title: "第 1–4 冊重點填空與範例題", level: "國三", grades: ["國三", "國二"], subject: "數學", date: "2026-12-22",
    desc: "二模前趕出來的 20 頁重點填空。先把定義填得出來，再去拿它來計算。",
    links: [{ label: "下載", url: "https://drive.google.com/file/d/1t1NN2gO2N8VL9z7O-5-xPkZuKCMtf4a6/view", kind: "PDF" }], post: "ad8414fc1e" },
  { id: "notes-print", type: "note", title: "可以列印的重點筆記", level: "國小、國中", grades: ["國小", "國一", "國二"], subject: "數學", date: "2026-12-03",
    desc: "觀念、公式、例題和常見錯誤都在同一頁。可以選「練習版」，不印解答。",
    links: [{ label: "挑筆記來印", url: "notes.html" }] },
  { id: "g9-centers", type: "note", title: "三角形的三心：手寫重點與測驗卷", level: "國三", grades: ["國三"], subject: "數學", date: "2026-12-20",
    desc: "外心、內心、重心的手寫筆記，每一個都搭配例題。看完再寫兩份練習：基本題型，和從基礎到進階的測驗卷。", post: "35124dd988",
    links: [{ label: "基本題型", url: "https://drive.google.com/file/d/1H-g3OhTAphmRD63wJKzk473Vp_Oz7kb5/view", kind: "PDF" }, { label: "測驗卷", url: "https://drive.google.com/file/d/1fp_fnacLq-GmLjxt5oQ2rWCfZmjA3jXh/view", kind: "PDF" }, { label: "幾何主題曲", url: "https://youtu.be/g1usFF_S3f0", kind: "YouTube" }] },
  { id: "g7-notes", type: "note", title: "國一重點筆記：倍數、質數與分數", level: "國一", grades: ["國一"], subject: "數學", date: "2026-11-12",
    desc: "倍數判別法、標準分解式、公因數與公倍數、分數四則運算和常考題。",
    links: [{ label: "搭配影片", url: "https://youtube.com/playlist?list=PLCpXF7Z3OoX4", kind: "YouTube" }], post: "87fa1a0d81" },
  { id: "g8-notes", type: "note", title: "國二重點筆記：根式與畢氏定理", level: "國二", grades: ["國二"], subject: "數學", date: "2026-11-13",
    desc: "最簡根式、近似值、根式比大小、畢氏定理和它的常考題型。",
    links: [{ label: "搭配影片", url: "https://youtube.com/playlist?list=PLMQIdq7IHI4Q", kind: "YouTube" }], post: "5629e99aaf" },
  { id: "g9-notes", type: "note", title: "國三重點筆記：簡易測量、三角比與圓", level: "國三", grades: ["國三"], subject: "數學", date: "2026-11-14",
    desc: "影子問題、特殊三角比、點線圓的位置關係、圓心角與圓周角。",
    links: [{ label: "搭配影片", url: "https://youtube.com/playlist?list=PLfyKRrRgdZAY", kind: "YouTube" }], post: "7706dfc224" },
  { id: "elem-notes", type: "note", title: "國小 3–6 年級重點筆記", level: "三～六年級", grades: ["國小"], subject: "數學", date: "2026-11-01",
    desc: "翰林、康軒、南一三大版本，挑自己學校的版本和單元來看。", post: "b41a8b39ab", links: [] },
  { id: "eq-sop", type: "note", title: "一元一次方程式：應用題五步驟", level: "國一", grades: ["國一"], subject: "數學", date: "2026-01-11",
    desc: "審題、假設、列式、解題、驗算，再加上六種最常出現的題型。", post: "ffa15e06ca", links: [{ label: "六種常見題型", url: "articles.html#post=7ae541a017" }] },
  { id: "linear-graph", type: "note", title: "二元一次方程式的圖形", level: "國一", grades: ["國一"], subject: "數學", date: "2026-04-03",
    desc: "國一下 2-2 的簡報，給上課聽不下去、目前卡關的人。", post: "895dd35538", links: [] },
  { id: "quadratic", type: "note", title: "二次函數：拋物線特訓班", level: "國三", grades: ["國三"], subject: "數學", date: "2026-01-27",
    desc: "上、下兩篇：拋物線的圖形、極值、判別式和 x 軸交點，還有常見的迷思。", post: "a97e0790d0", links: [{ label: "下篇", url: "articles.html#post=9b2c317801" }] },
  { id: "g56-key", type: "note", title: "小五、小六數學重點", level: "五、六年級", grades: ["國小"], subject: "數學", date: "2026-01-13",
    desc: "段考前一晚整理的簡報，有速率圖和牛吃草的圖解。", post: "5ad549f0f4", links: [] },
  { id: "eng-g4", type: "note", title: "康軒 Wonder World 四下 Unit 1、2", level: "四年級", grades: ["國小"], subject: "英文", date: "2026-04-15",
    desc: "月考前複習用的英文簡報，以 Unit 1 為主。", post: "0aac483ac7", links: [] },
  { id: "eng-g3", type: "note", title: "翰林 Here We Go 2 三下 Unit 1、2", level: "三年級", grades: ["國小"], subject: "英文", date: "2026-04-19",
    desc: "有家長來問三年級翰林版，就做了這一份。", post: "829f5231bc", links: [] },

  /* ---------- 講解影片 ---------- */
  { id: "concept-videos", type: "video", pick: true, title: "國中數學概念影片（更新中）", level: "國一～國三", grades: ["國一", "國二", "國三"], subject: "數學", date: "2026-12-31",
    desc: "一集 1–2 分鐘講一個概念。每個年級大約 20 集，目前更新到第 6 集。",
    links: [{ label: "國一", url: "https://youtube.com/playlist?list=PLCpXF7Z3OoX4", kind: "YouTube" }, { label: "國二", url: "https://youtube.com/playlist?list=PLMQIdq7IHI4Q", kind: "YouTube" }, { label: "國三", url: "https://youtube.com/playlist?list=PLfyKRrRgdZAY", kind: "YouTube" }], post: "960b1e49e1" },
  { id: "elem-convert", type: "video", title: "帶分數、假分數與小數單位換算", level: "國小", grades: ["國小"], subject: "數學", date: "2026-12-13",
    desc: "幫一個孩子錄的講解。單位換算遇到小數點該怎麼辦，看這兩支。",
    links: [{ label: "影片 1", url: "https://youtu.be/iCqQLQQHKco", kind: "YouTube" }, { label: "影片 2", url: "https://youtu.be/8jD4FEyOlkE", kind: "YouTube" }], post: "869f22d9a8" },
  { id: "frac-dec", type: "video", title: "常見的分數與小數互換", level: "五、六年級，國一", grades: ["國小", "國一"], subject: "數學", date: "2026-10-24",
    desc: "從乘法的黃金拍檔開始，把分母是 2、4、8 的分數一次整理好。",
    links: [{ label: "上集", url: "https://youtube.com/shorts/9Je1OY3aqbQ", kind: "YouTube" }, { label: "下集", url: "https://youtube.com/shorts/RVyh75X2sGg", kind: "YouTube" }], post: "f863600208" },
  { id: "similar", type: "video", title: "相似形四題", level: "國三", grades: ["國三"], subject: "數學", date: "2026-10-13",
    desc: "四題相似形，先自己想，再看我怎麼解。",
    links: [{ label: "第 1 支", url: "https://youtu.be/1eRQaVQ5D8w", kind: "YouTube" }, { label: "第 2 支", url: "https://youtu.be/T-QgCDfVBzk", kind: "YouTube" }, { label: "第 3 支", url: "https://youtu.be/_7anoklZ9Pk", kind: "YouTube" }, { label: "第 4 支", url: "https://youtu.be/6cdoTcuQqhc", kind: "YouTube" }], post: "20bc9a6192" },
  { id: "exam-review", type: "video", title: "第一次段考檢討：完整錄影", level: "國一～國三", grades: ["國一", "國二", "國三"], subject: "數學", date: "2026-10-11",
    desc: "線上檢討的錄影，用學校的考古題，一題一題講。",
    links: [{ label: "國一", url: "https://youtu.be/AcdI10qYRx8", kind: "YouTube" }, { label: "國二", url: "https://youtu.be/_Nhrn_a8Uzo", kind: "YouTube" }, { label: "國三", url: "https://youtu.be/PicVrUTzNao", kind: "YouTube" }], post: "71920299f9" },
  { id: "g7-help", type: "video", title: "國一學生常問的題目", level: "國一", grades: ["國一"], subject: "數學", date: "2026-10-04",
    desc: "群組裡學生丟來的題目，都是大家比較容易卡住的題型。",
    links: [{ label: "播放清單", url: "https://youtube.com/playlist?list=PLWa-aJzHnp4g", kind: "YouTube" }], post: "1cbc5e7071" },
  { id: "g7-abs", type: "video", title: "絕對值與數線上的距離", level: "國一", grades: ["國一"], subject: "數學", date: "2026-09-22",
    desc: "兩天內收到的題目一起解，國二、國三想複習也可以看。",
    links: [{ label: "第 1 支", url: "https://youtu.be/O3iz6eMU9yQ", kind: "YouTube" }, { label: "第 2 支", url: "https://youtu.be/C828iwdkpYg", kind: "YouTube" }, { label: "第 3 支", url: "https://youtube.com/shorts/gXQjTEfPQ8g", kind: "YouTube" }, { label: "第 4 支", url: "https://youtu.be/EzTUurT42o8", kind: "YouTube" }, { label: "第 5 支", url: "https://youtu.be/8-ld_avi9B8", kind: "YouTube" }], post: "9d67cb2490" },
  { id: "mock-1", type: "video", title: "國三第一次模擬考解題", level: "國三", grades: ["國三"], subject: "數學", date: "2026-09-10",
    desc: "第 10、11、12、22、23、25 題。",
    links: [{ label: "播放清單", url: "https://youtube.com/playlist?list=PLHO46-mv2XWM", kind: "YouTube" }], post: "652f04f61b" },

  /* ---------- 數學歌曲 ---------- */
  { id: "song-geo", type: "song", pick: true, title: "國中幾何主題曲", level: "國二、國三", grades: ["國二", "國三"], subject: "數學", date: "2026-12-17",
    desc: "畢氏定理、平行線、全等相似、圓、三心，每句歌詞都配圖畫給你看。",
    links: [{ label: "聽歌", url: "https://youtu.be/g1usFF_S3f0", kind: "YouTube" }], post: "ab25bb0e00" },
  { id: "song-unit", type: "song", pick: true, title: "欸！你哪個單位的啊？！", level: "三～六年級", grades: ["國小"], subject: "數學", date: "2026-12-11",
    desc: "國小單位換算主題曲，長度、重量、面積、容量、時間、速度一首唱完。",
    links: [{ label: "聽歌", url: "https://youtu.be/5feMhorlf6E", kind: "YouTube" }], post: "0c0013711a" },
  { id: "song-abs", type: "song", title: "絕對值之刃", level: "國一", grades: ["國一"], subject: "數學", date: "2026-12-09",
    desc: "正負數與絕對值主題曲。前奏有點長，但值得等。",
    links: [{ label: "聽歌", url: "https://youtu.be/Kq14i_wJ9so", kind: "YouTube" }], post: "95564fcfee" },

  /* ---------- 動腦活動 ---------- */
  { id: "puzzle-box", type: "game", pick: true, title: "幾A幾B、24 點、8 個 8、重組句子", level: "中年級以上", grades: ["國小", "國一", "國二", "國三"], subject: "數學", date: "2026-12-31",
    desc: "這四個在首頁就能直接玩。",
    links: [{ label: "去抽一題", url: "index.html#puzzle" }] },
  { id: "chain", type: "game", title: "語詞接龍折返跑", level: "中高年級", grades: ["國小"], subject: "國語", date: "2026-03-01",
    desc: "從「森林」出發，接龍接到最後一個字又回到「森」。用的詞越少越厲害。", post: "806b8d271d", links: [] },
  { id: "idiom-math", type: "game", title: "成語四則運算", level: "高年級以上", grades: ["國小", "國一", "國二", "國三"], subject: "國語", date: "2026-03-06",
    desc: "用三個成語裡的數字湊出 38：六畜興旺、六神無主、九牛二虎。", post: "1a765cadfa", links: [] },
  { id: "one-stroke", type: "game", title: "一筆畫", level: "大班～小六", grades: ["國小"], subject: "數學", date: "2026-06-06",
    desc: "哪些圖可以一筆畫完？從大班到小六都玩過，每個年紀的想法都不一樣。", post: "af6396cac4", links: [] },
  { id: "kenken", type: "game", title: "KenKen 數獨", level: "中年級以上", grades: ["國小", "國一", "國二", "國三"], subject: "數學", date: "2026-09-27",
    desc: "家長傳來的題目，要同時滿足數獨和四則運算。",
    links: [{ label: "解題影片", url: "https://youtu.be/n51zTHve2a4", kind: "YouTube" }], post: "938b8532a0" },
  { id: "half-draw", type: "game", title: "繪畫高手：消失的另一半", level: "國小", grades: ["國小"], subject: "國語", date: "2026-01-31",
    desc: "圖只有一半，另一半自己畫。還有給開頭和結尾的四格漫畫。", post: "78a34c86a1", links: [] },
  { id: "summer-fest", type: "game", title: "鳳梨村夏日盛典", level: "國小", grades: ["國小"], subject: "數學", date: "2026-02-09",
    desc: "貫穿整個暑假的任務活動，釣魚、淘金，順便體會理財的風險。", post: "b5cd4c91dd", links: [] },
  { id: "error-book", type: "game", title: "鳳梨數學班錯題本", level: "五年級～國一", grades: ["國小", "國一"], subject: "數學", date: "2026-03-25",
    desc: "帶孩子寫訂正的方法。每一頁都有一則笑話，寫錯題也能笑一下。", post: "2b495409c6", links: [{ label: "錯題本長這樣", url: "articles.html#post=c793f43107" }] }
];
