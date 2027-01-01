# Breast Guideline & Journal Board

乳房外科、乳房腫瘤、乳房放射的最新指引與期刊文章：https://cxrfile39-cell.github.io/breast-board/

| 檔案 | 內容 | 更新方式 |
|---|---|---|
| `index.html` | 網頁本體 | 改版時才動 |
| `data.json` | 各主題重點指引（含一句繁中重點）與搜尋關鍵字、期刊 | 每週一由 Claude 排程更新 |
| `feed.json`、`abstracts.json` | PubMed 最新文章與摘要 | GitHub Actions 每天自動產生，不要手改 |
| `scripts/build_feed.mjs` | 查詢 PubMed 的程式 | |

- Secret `NCBI_API_KEY`（選用）：Settings → Secrets and variables → Actions；沒有也能跑，只是較慢。
- 乳房限定詞與四區查詢式同時寫在 `index.html` 與 `scripts/build_feed.mjs`，修改時兩邊要一致。
- 內容為篩選整理，請以原文為準，不構成臨床建議。

製作者：JHC，以 Claude 協助開發

`nhi.html`：乳癌用藥健保給付規定。開啟時讀取同網域 `/-nhi-drug-rules/data/`（repo cxrfile39-cell/-nhi-drug-rules）的 meta、changes 與各章 JSON，篩出提到乳癌的條文；本 repo 不另存條文。該站改網址或資料格式時要同步調整。

`meetings.html`、`meetings.json`：乳房國際會議日期、地點與截止日，由 Claude 排程每月 3 日查核。欄位說明在 meetings.json 的 note。

`teach/`：乳房攝影（mammo.html）、乳房超音波（us.html）與乳房 MRI（mri.html）教學，對象為放射科 resident、fellow、年輕 VS。內容在 mammo.js、us.js、mri.js；引用寫 `[[PMID]]`，整張表同一來源時在表格加 `c:"PMID"`，會自動標在每一列，編者整理寫 `[[x]]`，書目在 refs.js；示意影像由 sim.js 計算，不是病人影像；teach.js 為共用畫面程式；terms.js 為中英名詞與縮寫對照，會自動補「（英文）」，有新名詞要加在這裡。改檔後 mammo.html、us.html、mri.html、index.html 的 ?v= 版號與 sw.js 都要加一。

## 顯示與速度規則（2027-01-02，與腹部泌尿婦科站一致）
- 顯影劑寫「商品名（學名）」，例：Primovist（gadoxetate）。筆記內容檔只寫學名，`handbook/build.py` 的 `BRAND` 會自動加商品名；新藥在那裡補一筆。
- MRI sequence 與 phase 名稱全用英文（T1WI、fat-suppressed T2WI、arterial phase、bi-phase CT）。首頁指引重點的中文句子也一樣。
- 手機按鍵文字不可斷行；比較表一列一個選項，第一欄要有欄名。
- `sw.js`：頁面先開手機裡的備份，背景更新後顯示「這一頁有新版，點此更新」。改版時把 `CACHE` 版號加一；改 js／css 時把各頁與 `PRE` 裡的 `?v=` 一起加一。
- `abstracts.json` 很大，點「摘要」才下載，不要改回開頁就載入。
- `reload.js`：App 內每一頁的重新整理鍵與新版提示；`nowrap.js`：數字與單位等不拆行。新頁面都要載入這兩支。
