/* subscription/Code.gs 的測試:用假的 Google 服務在 Node 裡跑完整流程。
 * 用法:node tools/test_subscription.js      (改過 Code.gs 一定要跑,全部通過才能交付)
 *
 * Apps Script 無法在這個環境真的執行,所以這份模擬要盡量貼近 Google 的實際行為。已知要模擬的陷阱:
 *  - 試算表會把 "2026-11" 這種文字自動轉成日期(曾造成「已寄過」判斷失效);除非該格先設成純文字格式。
 *  - 可安裝的 onEdit 觸發器才有寄信權限;批次貼上不會帶 e.value。
 * 發現新的「模擬與真實不一致」時,先改這裡讓測試重現問題,再修 Code.gs。
 * 專刊的測試只在 mail/specials.json 存在時執行(至少 2 份時另測「選擇哪一份」與累加紀錄)。 */
const fs = require("fs"), vm = require("vm");
const ROOT = process.argv[2] || require("path").resolve(__dirname, "..");
const CUR = JSON.parse(fs.readFileSync(ROOT + "/mail/latest.json", "utf8")).issue;   // 目前最新月刊的期別
const sheets = {}, mails = [], cache = {}; let editTrigger = null, alerts = [];
const auto = (v) => (typeof v === "string" && /^\d{4}-\d{2}$/.test(v) ? new Date(v + "-01T00:00:00+08:00") : v);
function mkSheet(name) {
  const d = [], textCells = {};
  const range = (r, c, nr = 1, nc = 1) => ({
    getRow: () => r, getColumn: () => c, getNumRows: () => nr, getSheet: () => sh,
    getValue: () => (d[r - 1] || [])[c - 1] ?? "",
    getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (d[r - 1 + i] || [])[c - 1 + j] ?? "")),
    setNumberFormat(f) { if (f === "@") textCells[r + "," + c] = 1; return this; },
    setValue(v) { while (d.length < r) d.push([]); d[r - 1][c - 1] = textCells[r + "," + c] ? v : auto(v); return this; },
    setValues(vs) { vs.forEach((row, i) => row.forEach((v, j) => { while (d.length < r + i) d.push([]); d[r - 1 + i][c - 1 + j] = v; })); return this; },
    clearContent() { if (d[r - 1]) d[r - 1][c - 1] = ""; return this; },
    setFontWeight() { return this; }, setWrap() { return this; }, setVerticalAlignment() { return this; }, setBackground() { return this; }, setFontColor() { return this; }, setDataValidation() { return this; }
  });
  const sh = { d, getName: () => name, getLastRow: () => d.length, getMaxRows: () => 1000, getRange: range, appendRow: (r) => d.push(r.map(auto)), setFrozenRows() {}, setColumnWidth() {}, hideColumns() {}, setRowHeight() {}, activate() {} };
  return sh;
}
let pick = "1", prompts = [];
const ui = { ButtonSet: { OK_CANCEL: 1 }, Button: { OK: "OK" }, alert: (...a) => { alerts.push(a.join(" | ")); return "OK"; },
  prompt: (title, msg) => { prompts.push(msg); return { getSelectedButton: () => (pick === null ? "CANCEL" : "OK"), getResponseText: () => pick || "" }; }, createMenu: () => ({ addItem() { return this; }, addSeparator() { return this; }, addToUi() {} }) };
let activeName = "訂閱名單", selRows = [];
const ss = { getSpreadsheetTimeZone: () => "Asia/Taipei", getActiveSheet: () => Object.assign(Object.create(sheets[activeName]), { getActiveRangeList: () => ({ getRanges: () => selRows.map(([r, n]) => ({ getRow: () => r, getNumRows: () => n })) }) }), getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet(n)), getUrl: () => "https://docs.example/sheet" };
const ctx = {
  console, JSON, Date, String, Number, Array, Error, RegExp,
  SpreadsheetApp: { getActive: () => ss, getUi: () => ui, newDataValidation: () => ({ requireValueInList() { return this; }, setAllowInvalid() { return this; }, build() { return {}; } }) },
  ScriptApp: { getProjectTriggers: () => [], deleteTrigger() {}, newTrigger: (fn) => ({ forSpreadsheet() { return this; }, onEdit() { return this; }, create() { editTrigger = fn; } }) },
  GmailApp: { sendEmail: (to, subject, body, opt) => mails.push({ to, subject, body, opt }) },
  MailApp: { getRemainingDailyQuota: () => 1500, sendEmail: (to, subject, body, opt) => mails.push({ to, subject, body, opt }) },
  Session: { getActiveUser: () => ({ getEmail: () => "isms@123hi.org" }), getScriptTimeZone: () => "Asia/Taipei" },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => (cache[k] = v) }) },
  ContentService: { MimeType: { JSON: "json" }, createTextOutput: (t) => ({ t, setMimeType() { return this; } }) },
  Utilities: { getUuid: () => require("crypto").randomUUID(), formatDate: (dt, tz, f) => (f === "yyyy-MM" ? new Date(dt.getTime() + 8 * 3600e3).toISOString().slice(0, 7) : "2026112600"), DigestAlgorithm: { SHA_256: 1 }, Charset: { UTF_8: 1 }, computeDigest: (a, t) => [...require("crypto").createHash("sha256").update(t).digest()], base64Encode: (b) => Buffer.from(b).toString("base64") },
  UrlFetchApp: { fetch: (u) => { const f = ROOT + "/mail/" + u.match(/mail\/([\w.-]+?\.json)/)[1], ex = fs.existsSync(f) && !(global.__noSpecial && /mail\/sp|special/.test(u)); return { getResponseCode: () => (ex ? 200 : 404), getContentText: () => fs.readFileSync(f, "utf8") }; } },
  require
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ROOT + "/subscription/Code.gs", "utf8"), ctx);
const run = (code) => vm.runInContext(code, ctx);
const post = (p) => JSON.parse(run(`doPost(${JSON.stringify({ parameter: p })})`).t);
const L = () => sheets["訂閱名單"];
const setStatus = (row, v) => { const old = L().getRange(row, 4).getValue(); L().getRange(row, 4).setValue(v); ctx.__e = { range: L().getRange(row, 4), value: v, oldValue: old }; run(`${editTrigger}(__e)`); };
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL:", m)); };

run("setup()"); ok(L().d[0][0] === "Email" && editTrigger === "onStatusEdit", "setup");
ok(post({ action: "apply", name: "王小明", org: "烏托邦機關", email: "A@Gov.tw", consent: "1" }).ok && L().d.length === 2 && L().d[1][0] === "a@gov.tw" && L().d[1][3] === "待審", "apply creates pending");
ok(mails.length === 1 && mails[0].to === "isms@123hi.org" && /新申請/.test(mails[0].subject), "owner notified");
ok(post({ action: "apply", name: "x", org: "y", email: "bad", consent: "1" }).ok === false, "bad email rejected");
ok(post({ action: "apply", name: "x", org: "y", email: "b@x.tw" }).ok === false, "consent required");
ok(post({ action: "apply", name: "bot", org: "y", email: "bot@x.tw", consent: "1", website: "http://spam" }).ok && L().d.length === 2, "honeypot ignored");
ok(post({ action: "apply", name: "=HYPERLINK(1)", org: "+cmd", email: "c@x.tw", consent: "1" }).ok && L().d[2][1].startsWith("'") && L().d[2][2].startsWith("'"), "formula injection escaped");
ok(post({ action: "apply", name: "王小明", org: "烏托邦機關", email: "a@gov.tw", consent: "1" }).ok && L().d.length === 3, "duplicate apply no new row");
mails.length = 0; setStatus(2, "核准");
ok(mails.length === 1 && mails[0].to === "a@gov.tw" && /已開通/.test(mails[0].subject) && /subscribe\.html\?u=[a-f0-9]{40}/.test(mails[0].body) && L().d[1][6] instanceof Date, "approve sends welcome");
// 手動新增一列
mails.length = 0; L().appendRow(["manual@corp.com", "李大華", "某公司", "", "", "", "", "", "", "", ""]); setStatus(4, "核准");
ok(L().d[3][4] === "手動建立" && /^[a-f0-9]{40}$/.test(L().d[3][8]), "manual row gets token/source");
ok(mails.length === 0 && L().d[3][6] instanceof Date, "manual row: approved silently, no welcome mail");
L().appendRow(["self@corp.com", "自填", "某公司", "", "自行維護", "", "", "", "", "", ""]); setStatus(5, "核准"); ok(mails.length === 0 && L().d[4][4] === "自行維護", "self-labelled source: no welcome mail"); L().d.length = 4;
mails.length = 0; alerts = []; run("sendIssue()");
ok(mails.length === 2 && mails.every((m) => !m.body.includes("{{UNSUBSCRIBE}}") && !m.opt.htmlBody.includes("{{UNSUBSCRIBE}}") && m.opt.htmlBody.includes("subscribe.html?u=")) && run("issueOf_")(L().d[1][9]) === CUR, "issue sent to approved only (pending c@x.tw skipped)");
ok(mails[0].opt.name === "ISMS智庫顧問 Allan Lo" && mails[0].opt.replyTo === "isms@123hi.org", "sender name/reply-to");
mails.length = 0; run("sendIssue()"); ok(mails.length === 0, "no duplicate send for same issue");
const token = L().d[1][8];
ok(post({ action: "unsubscribe", token: "zzz" }).ok === false && post({ action: "unsubscribe", token: "a".repeat(40) }).ok === false, "bad token rejected");
ok(post({ action: "unsubscribe", token }).ok && L().d[1][3] === "取消" && L().d[1][7] instanceof Date, "unsubscribe by token");
L().d[1][9] = ""; mails.length = 0; run("sendIssue()"); ok(mails.length === 0 || mails.every((m) => m.to !== "a@gov.tw"), "cancelled not mailed");
mails.length = 0; ok(post({ action: "unsubscribeRequest", email: "manual@corp.com" }).ok && mails.length === 1 && /取消訂閱確認/.test(mails[0].subject), "unsub request mails link");
mails.length = 0; ok(post({ action: "unsubscribeRequest", email: "nobody@x.tw" }).ok && mails.length === 0, "unsub request for unknown is silent");
for (const k in cache) delete cache[k];
mails.length = 0; ok(post({ action: "apply", name: "王小明", org: "烏托邦機關", email: "a@gov.tw", consent: "1" }).ok && L().d[1][3] === "待審" && /重新申請/.test(mails[0].subject), "re-apply after cancel → pending");
mails.length = 0; run("sendPreview()"); ok(mails.length === 1 && mails[0].to === "isms@123hi.org" && mails[0].subject.startsWith("[預覽]"), "preview to self");

// ── 主動發送 ──
for (const k in cache) delete cache[k];
L().d.length = 1; L().appendRow(["a@gov.tw", "王小明", "烏托邦機關", "核准", "", "", "", "", "t".repeat(40).replace(/t/g, "a"), "", ""]);
L().appendRow(["b@corp.com", "李大華", "某某公司", "核准", "", "", "", "", "", "", ""]); L().appendRow(["c@corp.com", "陳待審", "某某公司", "待審", "", "", "", "", "", "", ""]); L().appendRow(["d@gov.tw", "林取消", "烏托邦機關", "取消", "", "", "", "", "", "", ""]);
run("openCompose()"); const CPS = sheets["主動發送"]; ok(CPS && CPS.d[1][0] === "主旨" && CPS.d[5][1] === "全部核准的訂閱者", "compose sheet created");
let threw = ""; try { run("sendCustom()"); } catch (e) { threw = e.message; } ok(/主旨與內文/.test(threw), "empty compose rejected");
CPS.getRange(2, 2).setValue("緊急:請立即修補對外 VPN 弱點"); CPS.getRange(3, 2).setValue("本週有對外 VPN 設備的弱點被列入 KEV。\n依新指引屬於類型 1,須於 3 天內處置。\n\n細節請看 https://example.gov.tw/advisory?id=1 。<script>alert(1)</script>");
CPS.getRange(4, 2).setValue("看處置建議"); CPS.getRange(5, 2).setValue("http://insecure.example"); threw = ""; try { run("previewCustom()"); } catch (e) { threw = e.message; } ok(/https/.test(threw), "non-https button rejected");
CPS.getRange(5, 2).setValue("https://allanloplus.github.io/ISMS_think-tank/#feature");
mails.length = 0; alerts = []; run("previewCustom()"); ok(mails.length === 1 && mails[0].to === "isms@123hi.org" && mails[0].subject === "[預覽] 【Allan's ISMS智庫】緊急:請立即修補對外 VPN 弱點" && /2 位/.test(alerts[0]), "custom preview to self, 2 recipients reported");
mails.length = 0; alerts = []; run("sendCustom()");
ok(mails.length === 2 && mails.map((m) => m.to).sort().join() === "a@gov.tw,b@corp.com", "custom sent to approved only");
ok(mails[0].body.startsWith("王小明 您好,") && mails[0].body.includes("subscribe.html?u=") && mails[0].opt.htmlBody.includes('<a href="https://example.gov.tw/advisory?id=1"') && !mails[0].opt.htmlBody.includes("<script>") && mails[0].opt.htmlBody.includes("&lt;script&gt;"), "custom body: greeting, unsub, linkified, escaped");
ok(/^[a-f0-9]{40}$/.test(L().d[2][8]) && /寄給 2 位 #/.test(CPS.d[7][1]) && sheets["寄送紀錄"].d.at(-1)[1] === "主動發送", "token filled, last-sent + log recorded");
ui.alert = (...a) => { alerts.push(a.join(" | ")); return a.length > 1 && /已經寄過/.test(a[0]) ? "CANCEL" : "OK"; };
mails.length = 0; alerts = []; run("sendCustom()"); ok(mails.length === 0 && /已經寄過/.test(alerts[0]), "duplicate send needs confirmation (cancelled)");
ui.alert = (...a) => { alerts.push(a.join(" | ")); return "OK"; };
CPS.getRange(6, 2).setValue("單位名稱包含關鍵字"); CPS.getRange(7, 2).setValue("烏托邦"); mails.length = 0; run("sendCustom()"); ok(mails.length === 1 && mails[0].to === "a@gov.tw", "filter by org keyword (cancelled d@gov.tw excluded)");
CPS.getRange(6, 2).setValue("指定 Email(需在核准名單內)"); CPS.getRange(7, 2).setValue("B@corp.com, c@corp.com, stranger@x.tw"); mails.length = 0; alerts = []; run("sendCustom()");
ok(mails.length === 1 && mails[0].to === "b@corp.com" && alerts.some((a) => /c@corp.com/.test(a) && /stranger@x.tw/.test(a)), "specific emails: only approved, others reported");
CPS.getRange(7, 2).setValue(""); threw = ""; try { run("sendCustom()"); } catch (e) { threw = e.message; } ok(/對象條件/.test(threw), "condition required");
const astral = /[\uD800-\uDBFF]/;
CPS.getRange(6, 2).setValue("全部核准的訂閱者"); CPS.getRange(3, 2).setValue("測試 emoji 🚨 與中文"); mails.length = 0; run("previewCustom()");
ok(!astral.test(mails[0].opt.htmlBody) && mails[0].opt.htmlBody.includes("&#128680;") && mails[0].opt.htmlBody.includes("&#128737;"), "custom html: emoji as numeric entities");
L().d[1][9] = ""; mails.length = 0; run("sendIssue()"); ok(mails.length >= 1 && mails.every((m) => !astral.test(m.opt.htmlBody) && /&#\d{5,6};/.test(m.opt.htmlBody)), "issue html: no raw emoji");
// ── 發送本期給選取的列 ──
L().d.length = 1; ["a@gov.tw|核准|" + CUR, "b@corp.com|核准|", "c@corp.com|待審|", "d@gov.tw|核准|"].forEach((x) => { const [e, st, last] = x.split("|"); L().appendRow([e, "n", "o", st, "自行維護", "", "", "", "", last, ""]); });
activeName = "主動發送"; mails.length = 0; alerts = []; run("sendIssueToSelection()"); ok(mails.length === 0 && /訂閱名單/.test(alerts[0]), "selection: wrong sheet rejected");
activeName = "訂閱名單"; selRows = [[1, 1]]; alerts = []; run("sendIssueToSelection()"); ok(mails.length === 0 && /沒有選到/.test(alerts[0]), "selection: header only rejected");
selRows = [[3, 2]]; mails.length = 0; alerts = []; run("sendIssueToSelection()");
ok(mails.length === 1 && mails[0].to === "b@corp.com" && run("issueOf_")(L().d[2][9]) === CUR && alerts.some((a) => /c@corp.com\(待審\)/.test(a)) && L().d[4][9] === "", "selection: only selected approved row sent, pending reported, others untouched");
selRows = [[2, 1]]; mails.length = 0; alerts = []; run("sendIssueToSelection()"); ok(mails.length === 1 && mails[0].to === "a@gov.tw" && alerts.some((a) => /已收過本期/.test(a)), "selection: resend to already-received with notice");
selRows = [[4, 1]]; mails.length = 0; alerts = []; run("sendIssueToSelection()"); ok(mails.length === 0 && /沒有可寄送/.test(alerts[0]), "selection: non-approved only → nothing sent");
mails.length = 0; alerts = []; run("sendIssue()"); ok(mails.length === 1 && mails[0].to === "d@gov.tw" && alerts.some((a) => /d@gov.tw/.test(a) && /確認發送/.test(a)), "send all: only not-yet-received, recipients listed");
ok(sheets["寄送紀錄"].d.some((r) => r[1] === "發送本期(選取的列)"), "selection logged");
// ── 期別被試算表自動轉成日期(Allan 回報的錯誤)──
L().d.length = 1; L().appendRow(["a@gov.tw", "n", "o", "核准", "自行維護", "", "", "", "", CUR, ""]); L().appendRow(["b@corp.com", "n", "o", "核准", "自行維護", "", "", "", "", "", ""]);
ok(L().d[1][9] instanceof Date, "(mock) typed 2026-11 is stored as a date, like Google Sheets");
mails.length = 0; alerts = []; run("sendIssue()"); ok(mails.length === 1 && mails[0].to === "b@corp.com", "date-typed 2026-11 counts as already sent");
ok(L().d[2][9] === CUR, "issue id written back as plain text");
mails.length = 0; alerts = []; run("sendIssue()"); ok(mails.length === 0 && /沒有需要寄送/.test(alerts[0]), "second run sends nothing");
ok(/^a[a-f0-9]{39}$/.test(run("newToken_()")), "token always starts with a letter");
// ── 專刊(同月可有多份,先選要寄哪一份)──
global.__noSpecial = true; let th = ""; try { run("sendSpecial()"); } catch (e) { th = e.message; } ok(/沒有已發佈的專刊/.test(th), "special: none published → clear message");
global.__noSpecial = false;
const SPL = fs.existsSync(ROOT + "/mail/specials.json") ? JSON.parse(fs.readFileSync(ROOT + "/mail/specials.json", "utf8")) : [];
if (SPL.length) {
  const A = SPL[0].issue;
  L().d.length = 1; L().d[0].length = 11; L().appendRow(["a@gov.tw", "n", "o", "核准", "自行維護", "", "", "", "", CUR, ""]); L().appendRow(["b@corp.com", "n", "o", "核准", "自行維護", "", "", "", "", "", ""]); L().appendRow(["c@corp.com", "n", "o", "待審", "", "", "", "", "", "", ""]);
  pick = null; mails.length = 0; prompts = []; run("sendSpecial()"); ok(mails.length === 0 && prompts.length === 1, "special: cancel at picker sends nothing");
  pick = "99"; mails.length = 0; alerts = []; run("sendSpecial()"); ok(mails.length === 0 && /編號不正確/.test(alerts[0]), "special: bad number rejected");
  pick = "1"; mails.length = 0; alerts = []; prompts = []; run("sendPreviewSpecial()");
  ok(mails.length === 1 && /^\[預覽\] .*專刊/.test(mails[0].subject) && prompts[0].includes(SPL[0].label) && /尚有 2 位/.test(prompts[0]), "special preview: picker lists label and unsent count");
  mails.length = 0; alerts = []; run("sendSpecial()");
  ok(mails.length === 2 && mails[0].subject === SPL[0].subject && L().d[0][11] === "已寄送專刊" && L().d[1][11] === A && L().d[2][11] === A, "special #1 sent to approved, header + own column written");
  ok(run("issueOf_")(L().d[1][9]) === CUR && L().d[2][9] === "", "special send leaves monthly column untouched");
  mails.length = 0; alerts = []; run("sendSpecial()"); ok(mails.length === 0 && /這期專刊/.test(alerts[0]), "special #1 not re-sent");
  mails.length = 0; alerts = []; run("sendIssue()"); ok(mails.length === 1 && mails[0].to === "b@corp.com" && !/專刊/.test(mails[0].subject), "monthly still tracked separately");
  if (SPL.length >= 2) {
    const B = SPL[1].issue;
    pick = "2"; mails.length = 0; alerts = []; prompts = []; run("sendSpecial()");
    ok(/尚有 0 位/.test(prompts[0].split("\n\n")[0]) && /尚有 2 位/.test(prompts[0].split("\n\n")[1]), "picker shows per-special unsent counts");
    ok(mails.length === 2 && mails[0].subject === SPL[1].subject && L().d[1][11] === A + ", " + B, "special #2 sent; record keeps both");
    pick = "1"; mails.length = 0; alerts = []; run("sendSpecial()"); ok(mails.length === 0, "after sending #2, #1 still recognised as sent (no duplicate)");
    pick = "2"; mails.length = 0; alerts = []; run("sendSpecial()"); ok(mails.length === 0, "#2 not re-sent");
    L().appendRow(["e@x.tw", "n", "o", "核准", "自行維護", "", "", "", "", "", "", B]);
    pick = "1"; mails.length = 0; alerts = []; run("sendSpecial()"); ok(mails.length === 1 && mails[0].to === "e@x.tw" && L().d[4][11] === B + ", " + A, "old single-id record still works and is extended");
  }
  activeName = "訂閱名單"; selRows = [[2, 1]]; pick = "1"; mails.length = 0; alerts = []; run("sendSpecialToSelection()");
  ok(mails.length === 1 && mails[0].to === "a@gov.tw" && alerts.some((x) => /已收過這期專刊/.test(x)) && sheets["寄送紀錄"].d.at(-1)[1] === "發送專刊(選取的列)" && L().d[1][11].split(", ").filter((x) => x === A).length === 1, "special to selection: resend, logged, no duplicate id in record");
}
console.log(`Code.gs mock tests: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
