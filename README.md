# 🍍 鳳梨老師的數學小教室

安親班數學教學分享網站：依主題整理的 Threads 文章、自我介紹、社群連結，以及給孩子用的數學練習場。

## 檔案結構

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 首頁：改考卷、填空題找教材、聯絡簿、抽一題、2026 作業簿、關於我 |
| `resources.html` | 資源專區：考卷、筆記、影片、歌曲、活動，可以依年級、類型、科目篩選 |
| `articles.html` | 教學筆記：Threads 文章，依主題和關鍵字找 |
| `junior.html` | 國中數學：會考倒數、每日三題、國一到國三重點 |
| `notes.html` | 列印重點筆記（完整版／練習版） |
| `competitions.html` | 比賽紀錄 |
| `practice.html` | 數學練習場 |
| `data/resources.js` | **資源專區的內容**，新增教材改這裡 |
| `data/site.js` | 自我介紹、聯絡簿、里程碑、比賽、社群連結、文章分類 |
| `data/yearbook.js` | 首頁「2026 作業簿」每個月的話和照片 |
| `data/articles.js`、`data/daily.js`、`data/notes.js` | 文章、每日三題、重點筆記 |
| `assets/featured/` | 部分文章的配圖 |
| `assets/site.css`、`assets/common.js` | 全站共用的樣式與互動 |
| `DESIGN.md` | 顏色、字體和版面的規則，改樣式前先看 |
| `tools/import_threads.py` | 把 Threads 匯出檔轉成 `data/articles.js` 並自動分類 |
| `sitemap.xml`、`robots.txt` | 給搜尋引擎看的網站地圖 |

舊網址 `index.html#post=…`、`#tag=…` 會自動轉到 `articles.html`。

## 新增資源

打開 `data/resources.js`，複製一筆，改掉 `id`、`title`、`desc`、`links` 等內容。檔案最上面有每個欄位的說明。
`resources.html#r=資源的id` 可以直接連到那一筆，適合貼在 Threads 留言。
想出現在首頁的聯絡簿，就在 `data/site.js` 的 `updates` 最上面加一行。

## 匯入 Threads 文章

### 方法一：用 Threads 官方匯出（推薦，一次匯入全部）

1. 打開 Threads App →「設定」→「帳號」→「下載你的資訊」（會進到 Meta 帳號管理中心）。
2. 選擇 Threads 帳號，格式選 **JSON**，時間範圍選「所有時間」，送出請求。
3. 收到通知後下載 `.zip` 檔。
4. 之後有新文章時，在這個資料夾執行（`.zip` 或裡面的 `threads_and_replies.json` 都可以）：

   ```bash
   python3 tools/import_threads.py ~/Downloads/threads_and_replies.json --merge
   ```

   `--merge` 會保留現有文章和手動調整過的分類，只加入比目前最新一篇更新的貼文，並用關鍵字自動分類。
   回覆別人的留言不會匯入；自己在主文底下 30 分鐘內接續的串文會併回主文。
   「🔥每日三題…會考倒數」和「本日觀念：」開頭的貼文不會進教學筆記，而是整理到 `data/daily.js`，自動出現在國中數學專區。

> ⚠️ 不要把匯出檔本身放進這個專案：它包含帳號資料與所有留言，專案是公開的。

### 方法二：手動貼文章

建立一個 `posts.txt`，每篇用 `---` 分隔，第一行可以寫日期，也可以用 `#分類名稱` 指定分類：

```
2026-03-05
應用題卡關？先請孩子圈出題目在問什麼…… #題型與解題
---
2026-03-10
今天跟家長聊到……
```

```bash
python3 tools/import_threads.py posts.txt
```

加上 `--merge` 可以保留已經匯入的文章，只加入新的。

### 調整分類

- 單篇：直接改 `data/articles.js` 裡該篇的 `tags`（也可以加上 `"title"` 和 Threads 原文網址 `"url"`）。
- 整體規則：改 `data/site.js` 裡 `categories` 的 `keywords`，再重新執行匯入。

## 更新自我介紹與社群連結

編輯 `data/site.js`：

- `about`：「關於我」的自我介紹段落
- `milestones`：里程碑
- `updates`：首頁聯絡簿
- `links`：把 YouTube、Facebook、Email 的 `url` 填上就會出現在網站上（留空不顯示）

## 放照片

1. 把照片放進 `assets/photos/`（建議先縮小到寬 1600px 以內，檔名用英文或數字）。
2. 首頁的「2026 作業簿」改 `data/yearbook.js`（照片放 `assets/photos/2026/`）；比賽相簿改 `data/site.js` 的 `contest.albums`，依年份分組。
3. 比賽相簿裡細長的截圖加上 `size: "strip"`，會縮小排在最後。

> 照片裡如果有學生的真實姓名（例如獎狀、聊天截圖），上架前請先霧化。

## 比賽紀錄

`data/site.js` 的 `contest` 裡：

- `records`：每一筆比賽成績，`medals` 寫 `{ silver: 1, bronze: 1 }`
- `methods`：培訓方式
- `diary`：培訓日記，填 `data/articles.js` 裡的文章 id

## 里程碑

`data/site.js` 的 `milestones`，每一筆有 `date`、`title`、`text`，首頁先顯示最後 6 筆。

## 國中數學專區

`junior.html`，資料在 `data/site.js` 的 `junior`：

- `intro`：頁首的介紹文字
- `exam`：會考日期，頁首和每日三題的「會考倒數」都依這個日期自動計算
- `notes`：國一、國二、國三的重點筆記卡片（`topics` 單元、`tip` 鳳梨老師的叮嚀、`post` 筆記貼文的文章 id、`videos` 影片連結）

每日三題不用手動維護：匯入 Threads 時會自動把「每日三題」和「本日觀念」的貼文配對，依序當作國一、國二、國三的觀念。題目和詳解的圖片在 Threads 上，匯出檔裡沒有圖片網址。

## 數學重點筆記（可列印）

`notes.html`，內容寫在 `data/notes.js`，一份筆記是一個 `{ }`：

- `id`（英文、不能重複）、`stage`（`"elementary"` 國小／`"junior"` 國中）、`grade`（例如 `"五年級"`、`"國一"`）、`unit`、`summary`
- `points` 重點條列（用 `**粗體**` 標出關鍵字）、`formulas` 公式框、`examples` 例題（`q` 題目、`a` 解答）、`mistakes` 常見錯誤、`tip` 鳳梨老師的叮嚀
- `images`：也可以直接放整理好的筆記圖片（放在 `assets/notes/`）
- `soon: true`：還在整理中，只列在「還在整理」

列印功能：

- 每份筆記都可以單獨列印，也可以勾選多份一起印，每份從新的一頁開始
- 「完整版」附例題解答；「練習版」不印解答，留空白讓孩子寫
- 列印的頁面上方有姓名、日期欄，下方有筆記網址

## 上線前：更新版本號

每個頁面引用樣式、程式和資料時都帶有 `?v=版本號`。改完這些檔案後，把所有 `.html` 裡的版本號一起換成新的（例如日期），訪客的瀏覽器才會抓到最新內容。

## 上線

到 GitHub repo 的 **Settings → Pages**，Source 選 `main` 分支根目錄，網站就會出現在
`https://<你的帳號>.github.io/pineapplemathweb/`。
每篇文章與分類都有自己的分享連結（例如 `articles.html#tag=parents`），方便傳給其他老師。
