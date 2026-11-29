# 期別檔寫法(月刊與專刊共用)

一期 = 一個檔案 `data/issues/<id>.js`,加上 `data/manifest.js` 的 `issues` 裡一行。
月刊 id 用 `YYYY-MM`;專刊 id 用 `sp-YYYYMM-主題代號`(例:`sp-202612-ai-agent`)。

## manifest.js 的一行

```js
{ id: "2026-12", label: "2026 年 12 月號", topic: "本期主題", game: "遊戲名稱", gameIcon: "🎣", draft: true },
{ id: "sp-202612-ai-agent", label: "專刊 2026-12", topic: "AI Agent 安全", kind: "special", icon: "🤖", draft: true },
```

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
  og: { kicker: "公務機關必讀", title: "縮圖標題<br><em>強調字</em>", nums: [["72", "小時", "#e11d48"]], foot: "縮圖底部一行字" },  // 月刊才需要
  share: { description: "搜尋引擎描述", ogDescription: "分享時的說明" },    // 選填,省略時用 headline / sub
  dialogue: [{ who: "arale", face: "surprised", text: "…" }, { who: "allan", face: "point", text: "…" }],
  lawUpdates: [{ date: "2026-12-05", st: "已發布", who: "公務機關", title: "…", reg: "G01", url: "https://…", v: "partial" }],
  lawWatch: [{ when: "2027 年初", title: "…", reg: "G09" }],
  intel: [{ date: "2026-12-10", cat: "國內事件", hot: true, title: "…", summary: "…", action: "…", src: [{ n: "來源", u: "https://…" }], v: "ok" }],
  trends: [{ h: "趨勢標題", t: "一句說明" }],
  game: { type: "遊戲模組代號", title: "…", tagline: "…" /* 其餘由該遊戲模組定義 */ },
  feature: { /* 見下 */ },
  changelog: ["本期更新了什麼"]
};
```

`who` 只有 `allan`、`arale`;`face` 是 `assets/img/chars/` 裡的表情名(smile、laugh、think、confused、surprised、point、wink、talk、explain、cry、cheer)。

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

所有文字都是純文字(會自動跳脫 HTML)。需要互動元件(試算器之類)時才另外寫程式;
2026-11 的弱點指引就是這種專用版型(期別檔沒有 `blocks`)。

## 專刊和月刊的差別

- 專刊通常只有 `feature`,可以沒有 `lawUpdates`、`intel`、`game`。
- 專刊不會變成首頁:首頁永遠是最新月刊,專刊列在首頁的「專刊」區與期別選單。
- 專刊的訂閱信寫到 `mail/special.json`,在試算表用「專刊」選單寄,已寄紀錄和月刊分開。
