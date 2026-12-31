# Allan's ISMS智庫 — 專案說明與每月更新 SOP

純靜態網站(無建置步驟、無後端)。Allan 顧問每月在 Claude 執行一次更新,產出新一期智庫。
對象:客戶機關/企業的同仁。語言:繁體中文(臺灣用語)。語氣:專業但活潑,由 Allan 顧問與 AI 助理阿拉雷帶路。

## 架構

| 路徑 | 內容 | 多久動一次 |
|---|---|---|
| `data/manifest.js` | 期別清單(含草稿與專刊)、`current`(最新已發佈月刊) | 每次出刊 |
| `data/issues/YYYY-MM.js` | 當期:標題、對話、本期宣導 `feature`、小遊戲 `game`、情資 `intel` | 每月新增一檔 |
| `data/regulations.js` | 外部法規庫(`TT.sectors` 身分/產業別、`TT.regs`) | 每月檢視異動 |
| `data/internal-docs.js` | 客戶內部 ISMS 四階文件摘要 | 文件改版時 |
| `data/org.js` | 客戶組織:政策、目標、關注方、內外部議題 | 管審後或有變動時 |
| `assets/js/app.js` | 主程式(渲染、搜尋、角色互動) | 通常不動 |
| `assets/js/games/*.js` | 小遊戲模組,每月新增一個 | 每月 |
| `tools/make_og.js` | 產生全站通用的 `og-image.png` 分享縮圖與 favicon(不含任何一期的內容) | 品牌改版時 |
| `tools/build_single.py` | 打包單一 HTML 到 `dist/`(可離線、可傳檔) | 每月執行 |
| `tools/publish.js` | 發佈一期:`node tools/publish.js <id>`(草稿轉正式,並跑下面三個工具) | 每次發佈 |
| `tools/make_mail.js` | 產生訂閱信 `mail/<id>.txt/.html`;已發佈的最新月刊另寫 `mail/latest.json`;已發佈的專刊寫 `mail/<id>.json` 並更新專刊清單 `mail/specials.json`(Apps Script 讀 `latest.json` 與 `specials.json`;`special.json` 只為舊版相容) | 由 publish 執行;草稿預覽時手動 |
| `data/issues/TEMPLATE.md` | 期別檔寫法與區塊種類 | 新增區塊種類時 |
| `subscribe.html` | 申請/取消訂閱頁;呼叫 `manifest.js` 的 `subscribeApi` | 通常不動 |
| `subscription/` | Google Apps Script 原始碼與設定說明(名單在 Allan 的 Google 試算表,不在 repo) | 通常不動 |
| `tools/test_subscription.js` | `Code.gs` 的模擬測試(假的 Google 服務) | 改 `Code.gs` 時必跑 |
| `sources/YYYY-MM/` | 當期引用的原始文件(指引 PDF 等) | 每月 |

## 出刊流程:草稿 → 調整 → 發佈

月刊與專刊都走同一套流程。期別檔的寫法與所有欄位見 `data/issues/TEMPLATE.md`。

### A. 建立草稿(Allan 說「開始做 12 月號」「做一期○○專刊」時)

1. **確認主題**:問 Allan 主題與附件;月刊沒有指定就從近一個月法規異動中提議 2~3 個。
2. **查證情資與法規**(一定要上網查,不可只憑記憶):
   - 公務機關:資安署(moda.gov.tw/ACS)、全國法規資料庫、個資會籌備處、國科會(AI)。
   - 產業別:金管會、證交所、衛福部、NCC、經濟部、數發部;跨國看 EU / CISA / ISO。
   - 弱點:直接比對 CISA KEV 官方清單,不可編造 CVE 編號。
   - 每則情資附來源連結;只有媒體摘要、沒讀到原文者標 `v: "partial"`(畫面顯示「待覆核」)。
   - 第二手資料與官方原文衝突時,以官方原文為準並在回報中說明。
3. **寫期別檔** `data/issues/<id>.js`,並在 `manifest.js` 的 `issues` 最前面加一行,**帶 `draft: true`**。
   - 月刊 id `YYYY-MM`;專刊 id `sp-YYYYMM-主題代號` 並加 `kind: "special"`。`YYYYMM` 是**預定發刊月**;同一個月可以有多份專刊,以主題代號區分,`label` 也要加主題字樣(例「專刊 2026-11 弱點期限」),期別選單才分得出來。開草稿時先問 Allan 預定發刊日。
   - `feature` 用區塊式(`blocks`),不必改 `app.js`。只有需要專屬互動元件時才寫程式。
   - 月刊要有:`lawUpdates`、`lawWatch`、`intel`、`trends`、`game`、`dialogue`、`mailPoints`,以及上個月的情資紀錄下載 `intelDownload`(Allan 的客戶每月都要用;先確認 `https://allanloplus.github.io/intelligence/downloads/intel-YYYY-MM.xlsx` 打得開)。專刊通常只要 `feature`。
   - **首頁「最新動態」**:左欄 `lawUpdates`(每筆要有日期、狀態、適用對象、官方連結,並以 `reg` 對應法規庫);右欄自動取 `intel` 中非「法規政策/標準動態」者。新異動加在最前面,超過約一年的舊項目移除。
4. **月刊的新小遊戲**(每期必須不同):在 `assets/js/games/` 新增模組 `TT.games["<type>"] = { mount(root, cfg, TT) }`,並在 `index.html` 加一行 `<script>`。
   - 題材扣本期宣導;一局 2 分鐘內;要有阿拉雷/Allan 的表情回饋、分數與「複製成績分享」。
   - 已用過:`wayfinder` 智庫問路站(2026-11 創刊號;題目與選項都在期別檔的 `game`,可換題重用但每期遊戲仍須不同);`vuln-triage` 弱點急診室(專刊 `sp-202611-vuln-deadline`;讀 `feature.table`);`contract-audit` 委外契約找碴(2026-12;契約與條款在期別檔的 `game.contracts`,可換題重用);`exposure-sweep` 曝險大掃除(2027-01;資產題庫在期別檔的 `game.assets`,可換題重用)。
   - `game.say`(標題旁角色的一句話)、`game.buddy`(右下角阿拉雷捲到遊戲區時說的話)可選填。
   - 點子庫:釣魚信找碴、資安事件通報時序排列、個資分級翻牌配對、通行碼強度拉霸、稽核員找缺失(點圖)、法規條文連連看、是非快問快答。
5. **草稿階段不要動**:`manifest.current`、`mail/latest.json`。這些都由發佈指令處理。
   - `index.html` 的 `<title>`、`og:*` 與 `og-image.png` 是**全站通用**的品牌文字與縮圖,任何一期都不要改成該期內容(FB/LINE 不執行程式,分享哪一期都只看得到這裡,放了特定期別就會過時)。
6. **測試後 commit、push、開 PR**。合併後草稿就能在線上預覽:
   - 網站:`https://allanloplus.github.io/ISMS_think-tank/?issue=<id>`(頂端有紅色「草稿預覽」橫幅,不出現在任何清單,並標記不被搜尋引擎收錄)
   - 訂閱信預覽:`node tools/make_mail.js <id>` → `mail/<id>.html`(不會更新寄送用的檔案)
   - 回報時給 Allan 草稿網址與「待覆核」清單。
   - 草稿在公開的 repo 與網站上,只是沒有入口;**不可放未公開的客戶資訊**。

### B. 調整草稿(Allan 說「第 3 則情資拿掉」「標題改成…」時)

直接改 `data/issues/<id>.js`,測試、commit、push、開 PR。可以反覆多次;發佈前讀者看不到。

### C. 發佈(Allan 說「發佈 12 月號」時)

1. 確認期別檔的 `published` 是實際發行日。
2. 執行:
   ```bash
   node tools/publish.js <id>
   ```
   - 月刊:拿掉 `draft`、把 `current` 指到這一期、單檔版、`mail/latest.json`。
   - 專刊:拿掉 `draft`、產生單檔版、`mail/<id>.json` 與專刊清單 `mail/specials.json`;不動首頁、`current` 與分享縮圖。
     試算表的專刊選單會讓 Allan 從清單選要寄哪一份,所以同月多份專刊不必「發一份、寄一份」。
3. **連動資料**(月刊):
   - `internal-docs.js`:宣導主題影響到的程序書更新並標 `updated: "YYYY-MM"`;`org.js` 的議題、關注方、目標同步檢視。
   - `regulations.js`:新增/異動項目標 `isNew: true`(上一期的移除),更新 `TT.regsChecked`。這兩個檔全站共用,**改了立刻對所有期別生效**,所以放在發佈這一步做。
4. **測試**:本機 `python3 -m http.server` 用瀏覽器實測——互動元件、遊戲整局、搜尋、手機寬度 390px 無橫向捲動、console 無錯誤;上一期變成「過往期別」仍正常。看過截圖再交付。
5. commit、push、開 PR。回報內容摘要,並提醒 Allan:合併上線後到訂閱名單試算表,月刊用「預覽本期 → 發送本期」,專刊用「專刊:預覽 → 專刊:發送」。

訂閱信內容全部取自期別檔,連結一律帶 `?issue=<id>`;聯絡資訊在 `manifest.js` 的 `contact`。訂閱名單與寄送不在本 repo(名單屬個資,不可提交進來)。

## 與 Allan 的協作慣例

- **每次修改都開 PR 到 `main`**,由 Allan 合併;合併後 GitHub Pages 自動上線。他常在下一則訊息才告知已合併,動手前先 `git fetch` 確認 `main` 的狀態,並從最新的 `main` 重開工作分支。
- **回報要講白話**:Allan 是資安顧問,不是前端工程師。說明做了什麼、他要做什麼、哪些沒測到;不要丟程式術語。
- **老實說測試範圍**:這裡碰不到他的 Google 帳號與真實信箱,凡是只在模擬環境測過的,都要明講,並告訴他第一次怎麼安全地驗證(先預覽、先寄給自己)。
- **`subscription/Code.gs` 有改動時**:
  1. 先跑 `node tools/test_subscription.js`,全過才交付。
  2. 回報時一定附 GitHub 連結 `https://github.com/allanloplus/ISMS_think-tank/blob/main/subscription/Code.gs`(傳檔案他那邊有時看不到),請他合併後從那裡複製、整份貼進 Apps Script 取代舊的。
  3. 講清楚要不要重新部署:只改選單功能(寄送、主動發送)不用;改到 `doPost` / `doGet`(線上申請、取消)才要「部署 → 管理部署作業 → 新版本」。
  4. 寄信相關的修改,提醒他先用「預覽」或自己的信箱試。
- **寄出的信收不回來**:任何可能造成重複寄送或寄錯對象的疑慮,先請他按取消,再查原因。
- **名單是個資**:訂閱者的 Email、姓名、單位不寫進 repo、commit、PR 或測試資料;他貼截圖來時,回覆中用「第幾列」指稱,不要複述信箱。
- 草稿、專刊、月刊的說法:他說「開始做」= 建草稿、「改一下」= 調整草稿、「發佈」= 跑 `tools/publish.js`。沒說發佈就不要發佈。

## 期別呈現規則(已內建,不需每月處理)

- **草稿**(`draft: true`):只能用 `?issue=<id>` 開,紅色橫幅,不列入任何清單。**專刊**(`kind: "special"`):青色橫幅,列在首頁「專刊」區、期別選單的專刊群組與歷期清單;首頁永遠是最新月刊。首頁頂端的專刊橫幅:每份一行精簡呈現(標籤、圖示、標題、去看),一句話介紹放在滑鼠提示;列最新一份與其他發行 45 天內的專刊,最多共 3 份。
- 期別檔缺少的區塊(小遊戲、情資、最新動態)會自動隱藏,導覽列連結一併拿掉。
- 首頁英雄區顯眼標示「本智庫每月更新,本期為 X」;導覽列有期別切換選單(手機改點該標示跳到歷期清單)。
- 舊期別以 `?issue=YYYY-MM` 載入,頂端自動出現黃色「過往期別」橫幅與「回到最新一期」。
- 舊期別會還原:標題、對話、本期宣導、小遊戲、情資。法規庫、內部文件、政策目標全站共用,只顯示最新版。
- 「歷期小遊戲」與「歷期智庫」清單由 `manifest.js` 自動產生;每筆連到 `dist/` 的單檔封存版(當月完整原貌)。
  因此 **每期的遊戲模組與 `dist/` 單檔都不可刪除**,`index.html` 的遊戲 `<script>` 只增不減。

## 匯入真實客戶文件(取代模擬的烏托邦機關)

Allan 的優化版程序文件在他本機 `D:\AI_Project\ISMS2027_Allan版\ISMS程序文件_優化版`。
請他把檔案上傳到對話,或放進 repo 的 `sources/internal/`,再逐份讀取後改寫 `data/internal-docs.js` 與 `data/org.js`
(保留欄位結構:`id, tier, title, ver, date, owner, iso, summary, points, forms, tags`),並把 `org.simulated` 改為 `false`。
多客戶時:每個客戶一組 `org.js` + `internal-docs.js`,其餘共用。

## 網址

- 對外公布的入口是 `manifest.js` 的 `home`(Allan 的 Google Sites 頁面,用 iframe 內嵌本站)。信件的「進入智庫」、遊戲成績分享文字用這個。
- 內嵌頁無法帶 `?issue=` 或 `#錨點`,所以信件裡「看完整解說」「某則情資」這類深層連結、訂閱/取消頁、`mail/latest.json` 一律用 `manifest.js` 的 `url`(GitHub Pages)。兩者不可混用。
- 分享縮圖只在分享 GitHub Pages 網址時出現;分享 123hi.org 網址時顯示的是 Google Sites 自己的預覽,本 repo 管不到。

## 視覺風格

- 預設為淺色「晨光白」(`<html data-theme="light">`,變數在 `style.css` 末段);原深色版保留在 `:root`,網址加 `?theme=dark` 可看。
- 新增樣式時顏色一律用 CSS 變數(`--tx`、`--card`、`--teal`、`rgba(var(--ovc),…)` 等),不要寫死色碼,兩種主題才都正常。
- 分享縮圖配色在 `tools/make_og.js`,跟著淺色主題。

## 內容原則

- 法規數字(期限、時數、罰鍰、條號)必須有來源;尚未施行的條文要明講「尚未施行」,不可寫成現行義務。
- 內部文件屬客戶機敏資訊:真實客戶版不要放在公開網址,改用單檔版或有存取控制的託管。
- 角色圖在 `assets/img/chars/`(`allan-*`、`arale-*`:smile/laugh/think/confused/surprised/point/wink/talk/explain/cry/cheer/full)。
  角色設定圖由 Allan 提供,不要自行生成或改畫角色。
- 分享縮圖 1200×630,左側品牌文字、右側兩位角色;全站通用,不放期別標題、數字或日期。改版後執行 `node tools/make_og.js`,把 `index.html` 裡 `og-image.png?v=` 的數字加 1,再請 Allan 用 FB 分享偵錯工具「重新抓取」。
