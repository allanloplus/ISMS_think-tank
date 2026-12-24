/* 期別清單(最新放最前面;每筆請維持單行,tools/publish.js 會用文字比對修改)
 * 欄位:id, label, topic(主題), game(小遊戲名稱,可無), gameIcon(emoji)
 *      kind: "special" = 專刊(不定期的單一主題;id 用 sp-YYYYMM-主題代號);省略 = 月刊
 *      date: "YYYY-MM-DD" = 專刊發行日(45 天內標 NEW);blurb = 專刊一句話介紹(首頁橫幅與專刊區顯示)
 *      draft: true    = 草稿:不出現在任何清單,只能用 ?issue=<id> 直接開;發佈時由 tools/publish.js 拿掉
 * current:最新「已發佈的月刊」。首頁、分享縮圖、月刊訂閱信都跟著它,草稿與專刊不會動到它。 */
window.TT = window.TT || {};
TT.manifest = {
  site: "Allan's ISMS智庫",
  /* home:對外公布的入口(Google Sites 頁面,內嵌本站);url:本站實際位址,深層連結(?issue=、#錨點)、訂閱頁與 mail/latest.json 只能走這裡 */
  home: "https://www.123hi.org/isms%E6%99%BA%E5%BA%AB",
  url: "https://allanloplus.github.io/ISMS_think-tank/",
  /* 訂閱 API:Google Apps Script 網頁應用程式網址(設定方式見 subscription/README.md);留空時訂閱頁會請讀者改用來信申請 */
  subscribeApi: "https://script.google.com/macros/s/AKfycbyfpOY80A2Epvc5c_CoS0IqkNc3VDoKo1cm8jMhI98DgN518YTal0PQzCJ75ipFC2M0IQ/exec",
  contact: { title: "ISMS智庫顧問", name: "Allan Lo", email: "isms@123hi.org", web: "https://www.123hi.org" },
  current: "2026-12",
  issues: [
    { id: "2027-01", label: "2027 年 1 月號", topic: "對外服務大掃除:把忘記關的門找出來", game: "曝險大掃除", gameIcon: "🧹", draft: true },
    { id: "sp-202612-twse-guideline", label: "專刊 2026-12 上市櫃資安指引", topic: "上市上櫃公司資通安全管控指引(115/11 修正)", kind: "special", icon: "📈", date: "2026-12-06", blurb: "41 條變 44 條:AI 風險管理專章、EDR、零信任、不可變更備份。修訂重點、全文 44 條、法規定位與企業建議一次看" },
    { id: "2026-12", label: "2026 年 12 月號", topic: "委外五關:供應鏈資安", game: "委外契約找碴", gameIcon: "🔍" },
    { id: "sp-202611-vuln-deadline", label: "專刊 2026-11 弱點期限", topic: "弱點處置期限評估指引(3/14/60 天)", kind: "special", icon: "🚑", date: "2026-11-29", blurb: "資安署新指引一次看懂:四指標、16 種類型、3/14/60 天,附期限試算器、情資戰情看板與小遊戲" },
    { id: "sp-202611-ai-intel", label: "專刊 2026-11 AI 開發個案", topic: "AI 開發個案-資安情資蒐集自動化", kind: "special", icon: "🤖", date: "2026-11-29", blurb: "三天、全免費平台:AI 寫程式,人負責驗收。附交代工作產生器與 AI 驗收官測驗" },
    { id: "2026-11", label: "2026 年 11 月號", topic: "創刊號:智庫宗旨與特色", game: "智庫問路站", gameIcon: "🧭" }
  ]
};
