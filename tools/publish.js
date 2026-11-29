/* 發佈一期(把草稿變成正式版)。
 * 用法:node tools/publish.js <期別>      例:node tools/publish.js 2026-12   或   node tools/publish.js sp-202612-ai-agent
 *
 * 月刊:拿掉 draft、把 current 指到這一期、更新 index.html 的標題與分享文字、重做分享縮圖、單檔版、訂閱信(mail/latest.json)
 * 專刊:拿掉 draft、產生單檔版與訂閱信(mail/special.json);不動 current、首頁與分享縮圖
 * 執行後請本機實測,再 commit、push。 */
const fs = require("fs"), path = require("path"), vm = require("vm"), { execFileSync } = require("child_process");
const root = path.resolve(__dirname, ".."), id = process.argv[2];
if (!id) { console.error("請指定期別,例如:node tools/publish.js 2026-12"); process.exit(1); }
const mp = path.join(root, "data/manifest.js");
const read = () => { const c = {}; c.window = c; vm.createContext(c); vm.runInContext(fs.readFileSync(mp, "utf8"), c); return c; };
let M = read().TT.manifest;
const meta = M.issues.find((m) => m.id === id);
if (!meta) { console.error(`manifest.js 的 issues 裡沒有 ${id},請先加入(可帶 draft: true)`); process.exit(1); }
if (!fs.existsSync(path.join(root, `data/issues/${id}.js`))) { console.error(`找不到 data/issues/${id}.js`); process.exit(1); }
const ic = {}; ic.window = ic; vm.createContext(ic); vm.runInContext(fs.readFileSync(path.join(root, `data/issues/${id}.js`), "utf8"), ic);
const I = ic.TT.issue, special = meta.kind === "special";
if (I.id !== id) { console.error(`期別檔裡的 id(${I.id})與檔名(${id})不一致`); process.exit(1); }
if (!/^\d{4}-\d{2}-\d{2}$/.test(I.published || "")) { console.error("期別檔的 published 要填發行日(YYYY-MM-DD)"); process.exit(1); }
if (!special && M.current > id) { console.error(`${id} 比目前的最新月刊 ${M.current} 還舊,不能設為最新一期`); process.exit(1); }

// 1. manifest:拿掉 draft;月刊另把 current 指過來(每筆期別是單行,用文字比對修改,保留註解與排版)
let src = fs.readFileSync(mp, "utf8");
const lineRe = new RegExp(`^(\\s*\\{[^\\n]*id:\\s*"${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^\\n]*)$`, "m");
if (!lineRe.test(src)) { console.error(`manifest.js 裡 ${id} 那一筆不是單行格式,請手動整理成一行`); process.exit(1); }
src = src.replace(lineRe, (l) => l.replace(/,\s*draft:\s*true/, ""));
if (!special) src = src.replace(/(\n\s*current:\s*")[^"]*(")/, `$1${id}$2`);
fs.writeFileSync(mp, src);
M = read().TT.manifest;
if (M.issues.find((m) => m.id === id).draft || (!special && M.current !== id)) { console.error("manifest.js 修改失敗,請手動檢查"); process.exit(1); }

// 2. 月刊:index.html 的標題與分享文字(社群爬蟲不執行 JS,只看得到這裡寫死的文字)
if (!special) {
  const hp = path.join(root, "index.html"); let h = fs.readFileSync(hp, "utf8");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const head = I.headline.replace(/\n/g, ""), sh = I.share || {};
  const set = (re, v) => { if (!re.test(h)) throw new Error("index.html 找不到:" + re); h = h.replace(re, v); };
  set(/<title>[^<]*<\/title>/, `<title>Allan's ISMS智庫｜${esc(I.label)}</title>`);
  set(/(<meta name="description" content=")[^"]*(")/, `$1${esc(sh.description || "本期宣導:" + head + "。內部 ISMS 知識庫 × 外部法規庫 × 資安情資雷達,和 Allan 顧問、AI 助理阿拉雷一起學資安。")}$2`);
  set(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc("Allan's ISMS智庫｜" + I.label + ":" + head)}$2`);
  set(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(sh.ogDescription || I.sub)}$2`);
  fs.writeFileSync(hp, h);
}

// 3. 產出
const run = (cmd, args) => { console.log("▶", cmd, args.join(" ")); execFileSync(cmd, args, { cwd: root, stdio: "inherit" }); };
if (!special) run("node", ["tools/make_og.js"]);
run("python3", ["tools/build_single.py", id]);
run("node", ["tools/make_mail.js", id]);
console.log(`\n✅ ${I.label} 已發佈${special ? "(專刊)" : ",並設為最新一期"}。\n接下來:本機實測 → commit、push → 合併上線後,到訂閱名單試算表「預覽」再「發送${special ? "專刊" : "本期"}」。`);
