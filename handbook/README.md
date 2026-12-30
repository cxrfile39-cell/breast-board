# 乳房重點筆記

個人整理，僅供參考；非任何學會或醫院的官方文件。網頁：https://cxrfile39-cell.github.io/breast-board/handbook/ ；GitHub 直接閱讀：[HANDBOOK.md](HANDBOOK.md)

## 修改方式

1. 內容寫在 `content_a.py`（重點更新、乳房放射）與 `content_b.py`（乳房外科、乳房腫瘤）。每一條格式為 `("文字", "來源代號 來源代號")`，表格用 `T(欄名, 列, "來源", "說明")`。
   多句條目逐句標示：來源以 `|` 分組，組數須等於句數；整條只有一筆來源時不必重複寫。
2. 來源代號：純數字為 PubMed PMID（書目在 `refs.json`）；`W_` 開頭為網頁（`web_refs.json`）。
3. 執行 `python3 handbook/build.py` 產生 `index.html` 與 `HANDBOOK.md`。沒有來源、來源不存在、有未使用的來源，都會停止。

- 只寫實際讀到的內容；數字、門檻、族群須與來源一致。`refs.json` 的 `lv` 是實際讀到的範圍（全文／摘要）。
- 內容用英文，句子要短；章名中英並列。各國建議不同時要寫明是哪個學會。
- `seen.json` 是已評估過的連結，避免每週更新重複處理。

更新紀錄：2026-12-30 建立，含乳房放射、乳房外科、乳房腫瘤。
