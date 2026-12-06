# 期別檔寫法(月刊與專刊共用)

一期 = 一個檔案 `data/issues/<id>.js`,加上 `data/manifest.js` 的 `issues` 裡一行。
月刊 id 用 `YYYY-MM`;專刊 id 用 `sp-YYYYMM-主題代號`(例:`sp-202612-ai-agent`),`YYYYMM` 為預定發刊月。
同一個月可以有多份專刊:用主題代號區分,`label` 也加上主題字樣(例:`專刊 2026-11 弱點期限`)。

## manifest.js 的一行

```js
{ id: "2026-12", label: "2026 年 12 月號", topic: "本期主題", game: "遊戲名稱", gameIcon: "🎣", draft: true },
{ id: "sp-202612-ai-agent", label: "專刊 2026-12", topic: "AI Agent 安全", kind: "special", icon: "🤖", date: "2026-12-15", blurb: "首頁橫幅與專刊區顯示的一句話", draft: true },
```

- 專刊的 `date`(發行日,45 天內顯示 NEW)與 `blurb`(一句話介紹)會用在首頁頂端的「NEW 專刊」橫幅、導覽列「📚 專刊」與專刊區;最新一期專刊會自動上橫幅。
- `draft: true`:草稿。不出現在任何清單,只能用 `?issue=<id>` 開;發佈時由 `tools/publish.js` 拿掉。
- 每筆維持單行。

## 期別檔骨架

只有前五個欄位必填;其餘沒有就整個省略,網站會自動隱藏對應區塊。

```js
window.TT = window.TT || {};
TT.issue = {
  id: "2026-12",                       // 必填,要和檔名一致
  label: "2026 年 12 月號",            // 必填
  published: "2026-12-20",             // 必填,發行日
  headline: "首頁大標\n可換一行",       // 必填
  sub: "大標下的一句說明。",            // 必填

  focusLinks: [{ t: "看完整解說", href: "#feature", main: true }, { t: "官方原文 ↗", href: "https://…" }],
  mailPoints: ["訂閱信裡條列的重點一", "重點二"],                       // 選填
  dialogue: [{ who: "arale", face: "surprised", text: "…" }, { who: "allan", face: "point", text: "…" }],
  lawUpdates: [{ date: "2026-12-05", st: "已發布", who: "公務機關", title: "…", reg: "G01", url: "https://…", v: "partial" }],
  lawWatch: [{ when: "2027 年初", title: "…", reg: "G09" }],
  intelSay: "情資雷達標題旁阿拉雷的一句話(選填)",
  intel: [{ date: "2026-12-10", cat: "國內事件", hot: true, title: "…", summary: "…", action: "…", src: [{ n: "來源", u: "https://…" }], v: "ok" }],
  trends: [{ h: "趨勢標題", t: "一句說明" }],
  intelDownload: { title: "11 月份資安情資紀錄下載", t: "一句說明", xlsx: "https://…/intel-2026-11.xlsx", xlsxLabel: "下載 11 月 Excel", board: "https://allanloplus.github.io/intelligence/" },  // 選填,見下
  game: { type: "遊戲模組代號", title: "…", tagline: "…", say: "標題旁的一句話(選填)", buddy: "阿拉雷的提示(選填)" /* 其餘由該遊戲模組定義 */ },
  feature: { /* 見下 */ },
  changelog: ["本期更新了什麼"]
};
```

`who` 只有 `allan`、`arale`;`face` 是 `assets/img/chars/` 裡的表情名(smile、laugh、think、confused、surprised、point、wink、talk、explain、cry、cheer)。

## intelDownload:每月情資紀錄下載

月刊放上個月的「資安內外部情資蒐集紀錄」下載(來源:`https://allanloplus.github.io/intelligence/`)。
有填就會出現在三個地方:情資雷達最上方的下載卡(錨點 `#intelDl`,可放進 `focusLinks`)、首頁「最新動態」右欄底部、訂閱信。

- `xlsx`:當月 Excel 的直接下載網址,檔名規則 `downloads/intel-YYYY-MM.xlsx`(看板的 `data/index.json` 有清單)。
- `board`:線上戰情看板。
- 看板每天重新評估近 60 日的情資,所以不要在文字裡寫死「共幾則」。

## feature:本期宣導(區塊式)

```js
feature: {
  tag: "本期宣導 · 公務機關必讀",        // 小標
  title: "主題名稱",
  issuer: "發布機關", issued: "115 年 12 月 1 日",       // 選填
  say: { who: "allan", face: "point", t: "標題旁角色說的一句話" },   // 選填
  tags: ["搜尋用關鍵字"],                // 選填
  sourceNote: "內容依○○原文整理…",       // 選填,顯示在最下方
  blocks: [ /* 依序排列的內容區塊 */ ]
}
```

區塊種類(`type`):

| type | 用途 | 欄位 |
|---|---|---|
| `text` | 一段文字 | `h?`, `t`(空一行分段) |
| `cards` | 並排小卡 | `h?`, `cols?`, `items: [{ icon?, h, t }]` |
| `numbers` | 大數字 | `items: [{ n, unit?, label?, color? }]`,color 用 `d3` 紅、`d14` 橘、`d60` 黃、`d0` 綠 |
| `steps` | 編號步驟 | `h?`, `items: [{ h, t? }]` |
| `table` | 表格 | `h?`, `head: [...]`, `rows: [[...], ...]` |
| `list` | 打勾條列 | `h?`, `items: ["…"]` |
| `compare` | 左右對照(該做/不該做) | `left: { h, items }`, `right: { h, items }` |
| `callout` | 提示框 | `h?`, `t`, `tone?: "warn"` |
| `faq` | 可展開的問答 | `h?`, `items: [{ q, a }]` |
| `actions` | 可勾選的行動清單 | `h?`, `items: [{ who?, text, doc? }]`, `note?`;`doc` 填內部文件編號會變成連結 |
| `say` | 角色旁白 | `who?`, `face?`, `t` |
| `links` | 一排連結按鈕 | `items: [{ t, href }]` |

敘事與互動區塊(2026-12 AI 開發個案專刊起;不必寫程式,填資料即可):

| type | 用途 | 欄位 |
|---|---|---|
| `chat` | 聊天紀錄式對話(Allan 在右、阿拉雷在左) | `h?`, `items: [{ who, face?, name?, t, note? }]`;`note` 是泡泡下方的小註解 |
| `timeline` | 可展開的時間軸/集數 | `h?`, `t?`, `items: [{ tag, tone?, date?, h, t, quote?, href? }]`;`tone`:`p` 青、`d` 藍、`c` 橘、`a` 紅、`x` 黃(對應 PDCA) |
| `flow` | 可點選的流程圖(點一格看說明) | `h?`, `t?`, `items: [{ icon, h, s?, t }]`, `loop?: { icon, h, s?, t, label? }`(下方虛線框,表示監控/回饋;`label` 是框旁的小字,預設「盯著整條管線」) |
| `toggle` | 頁籤切換對照(前後、兩種寫法) | `h?`, `t?`, `tabs: [{ t, body, note?, tone? }]`;`body` 以深色框原樣顯示(保留換行) |
| `quiz` | 選擇題測驗,答完顯示分數、角色表情與「複製成績分享」 | `h?`, `t?`, `name?`(測驗名稱,用在分享文字), `end?: { full, good, low, ok, ng }`(滿分/不錯/再加油的結語,與答對/答錯時阿拉雷說的話;沒填用「AI 驗收官」的文案), `items: [{ q, opts: [{ t, ok?, why }] }]` |
| `worksheet` | 填空產生器(讀者填寫 → 組成一段文字 → 複製) | `h?`, `t?`, `title?`(輸出的第一段), `fields: [{ label, out?, ph?, ex?, hint? }]`;`ex` 是「填入範例」的內容;資料不會送出 |

專用版型(沒有 `blocks` 的弱點指引)可以用 `feature.extra: [ …區塊… ]` 在行動清單後面接一般區塊。

任何區塊都可加 `id`(例 `id: "quiz"`),就能用 `focusLinks` 的 `href: "#quiz"` 直接跳過去。
`table` 在手機上會自動改成一列一張卡。

所有文字都是純文字(會自動跳脫 HTML)。需要互動元件(試算器之類)時才另外寫程式;
2026-11 的弱點指引就是這種專用版型(期別檔沒有 `blocks`)。

## 專刊和月刊的差別

- 專刊通常只有 `feature`,可以沒有 `lawUpdates`、`intel`、`game`。
- 專刊不會變成首頁:首頁永遠是最新月刊,專刊列在首頁的「專刊」區與期別選單。
- 專刊的訂閱信寫到 `mail/special.json`,在試算表用「專刊」選單寄,已寄紀錄和月刊分開。
