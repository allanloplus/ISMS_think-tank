/* 月刊資料檔:2026 年 11 月號(創刊號)
 * 本期宣導為創刊介紹(區塊式)。原本的「弱點處置期限評估指引」解說與試算器已移到專刊 sp-202611-vuln-deadline。 */
window.TT = window.TT || {};
TT.issue = {
  id: "2026-11",
  label: "2026 年 11 月號",
  published: "2026-11-24",
  headline: "創刊了!\n把 ISMS 變成每月看得懂的事",
  sub: "Allan's ISMS智庫正式創刊——每月一次,把法規異動、資安情資和機關自己的 ISMS 文件整理在同一個地方,由 Allan 顧問與 AI 助理阿拉雷帶路。",

  /* 本期焦點下方的直達按鈕(第一顆同時是標題的連結目標);href 可為頁內錨點或外部網址 */
  focusLinks: [
    { t: "認識智庫", href: "#feature", main: true },
    { t: "🧭 智庫導覽", href: "#tour" },
    { t: "🎮 玩小遊戲", href: "#game" },
    { t: "📬 訂閱每月通知", href: "https://allanloplus.github.io/ISMS_think-tank/subscribe.html" }
  ],

  /* 訂閱信「本期重點」條列 */
  mailPoints: [
    "創刊宗旨:讓 ISMS 不再只是稽核前才翻的文件,而是同仁每個月都看得懂、用得上的事",
    "一站三庫:內部 ISMS 文件、外部法規庫(依身分與產業別)、情資雷達,全部可以搜尋",
    "每則法規與情資都附來源連結;尚未讀到官方原文的會標示「待覆核」",
    "每月一款 2 分鐘小遊戲,本期是「智庫問路站」:同仁來問路,你來指路"
  ],

  /* 首頁 Allan × 阿拉雷 開場對話(who: allan|arale, face: 表情檔名) */
  dialogue: [
    { who: "arale", face: "cheer", text: "Allan 顧問!我們的 ISMS智庫創刊了耶!" },
    { who: "allan", face: "smile", text: "是啊。法規一直改、情資天天有,同仁很難自己追。以後每個月,我們幫大家整理好。" },
    { who: "arale", face: "think", text: "可是 ISMS 文件那麼厚,大家真的會看嗎……" },
    { who: "allan", face: "point", text: "所以不叫大家讀文件。先看「最新動態」知道這個月變了什麼,有問題再用搜尋找答案。" },
    { who: "arale", face: "laugh", text: "還有小遊戲!兩分鐘玩一局,比背條文好記多了~" },
    { who: "allan", face: "wink", text: "往下看創刊介紹,先認識這個智庫怎麼用。" }
  ],

  /* ───────── 本期宣導:創刊介紹 ───────── */
  feature: {
    tag: "本期宣導 · 創刊號",
    title: "Allan's ISMS智庫創刊:宗旨與特色",
    issuer: "ISMS智庫顧問 Allan Lo",
    issued: "115 年 11 月創刊",
    say: { who: "allan", face: "smile", t: "資安不是資訊單位自己的事。這個智庫,是做給每一位同仁看的。" },
    tags: ["創刊", "創刊號", "宗旨", "特色", "智庫介紹", "使用說明", "導覽", "訂閱", "阿拉雷"],
    sourceNote: "本頁為智庫介紹。智庫內的法規重點與情資皆為整理摘要,實際作業請以主管機關公告的官方原文,以及貴單位核定發行的 ISMS 文件為準。",
    blocks: [
      { type: "text", h: "為什麼要辦這個智庫?", t: "資訊安全管理制度(ISMS)要有效,靠的不是一櫃子的程序書,而是每一位同仁知道「現在的規定是什麼、跟我有什麼關係、我該做什麼」。\n\n可是現實是:法規與主管機關的指引一直在改,資安事件與弱點每天都有新的,內部文件又分成四階、散在各處。多數同仁只有在稽核前或出事後,才有機會把這些東西翻出來看。\n\nAllan's ISMS智庫想做的,就是把這三件事整理在同一個地方,每個月更新一次,用看得懂的話說清楚。" },

      { type: "cards", h: "智庫的宗旨", cols: 3, items: [
        { icon: "🗣️", h: "看得懂", t: "把條文、指引和技術名詞翻成同仁聽得懂的話,先講「跟你有什麼關係」,再講細節。" },
        { icon: "🔎", h: "找得到", t: "內部文件、外部法規、資安情資放在同一個地方,一個搜尋框就能查,不用再問「那份文件在哪裡」。" },
        { icon: "✅", h: "用得上", t: "每則情資都附「建議行動」,每期宣導都對應到該修訂的程序書與該留的紀錄,看完知道下一步。" }
      ] },

      { type: "say", who: "arale", face: "explain", t: "我是 AI 助理阿拉雷!畫面右下角那個就是我。每個月我負責發問,Allan 顧問負責解答——你想問的,通常我都先問過了。" },

      { type: "numbers", items: [
        { n: "54", unit: "項", label: "外部法規與標準重點(創刊號收錄)", color: "d0" },
        { n: "10", unit: "類", label: "身分/產業別,只看跟你有關的", color: "d60" },
        { n: "30", unit: "份", label: "內部 ISMS 四階文件摘要(示範)", color: "d14" },
        { n: "2", unit: "分鐘", label: "每月一款小遊戲,玩一局的時間", color: "d3" }
      ] },

      { type: "flow", id: "tour", h: "🧭 智庫導覽:一期有哪些內容", t: "由上往下就是建議的閱讀順序。點每一格看說明。", items: [
        { icon: "📰", h: "最新動態", s: "這個月變了什麼", t: "首頁第一區。左邊是近期法令法規異動(政府機關最關心),每筆都有日期、狀態、適用對象與官方連結;右邊是近期重要資安情資(民間企業最關心)。\n\n只有五分鐘的話,看這一區就夠了。" },
        { icon: "📣", h: "本期宣導", s: "一個主題講清楚", t: "每期挑一個最值得全體同仁知道的主題,從「為什麼」講到「誰該做什麼」,並對應到內部該修訂的程序書。\n\n創刊號的宣導主題,就是你現在看的這篇智庫介紹。" },
        { icon: "🎮", h: "小遊戲", s: "兩分鐘玩一局", t: "每期一款不同的小遊戲,題材扣著當期的資安重點。有分數、有稱號,可以複製成績分享給同事比一比。\n\n過往期別的遊戲都會保留,隨時可以回去玩。" },
        { icon: "🎯", h: "政策與目標", s: "我們機關怎麼說", t: "資安政策、資安目標達成情形、關注方的需求與期望、內外部議題——對應 ISO/IEC 27001 第 4~6 章,管理審查後更新。" },
        { icon: "📁", h: "內部 ISMS", s: "四階文件摘要", t: "一階政策、二階程序書、三階作業說明、四階表單,每份都有重點摘要、對應的 ISO 條文與相關表單。當期有修訂的會特別標示。" },
        { icon: "⚖️", h: "外部法規", s: "依身分與產業別", t: "公務機關、全產業共通、金融、上市櫃、醫療、關鍵基礎設施、製造、電商與數位服務、教育、跨國出口,共 10 類分開整理。每項法規列出重點、對應的 ISO 控制措施與內部文件。" },
        { icon: "📡", h: "情資雷達", s: "事件、弱點、趨勢", t: "國內事件、重大弱點(比對美國 CISA 已知被利用弱點清單)、AI 資安、供應鏈、標準動態。每則都有摘要、建議行動與來源連結。" }
      ], loop: { label: "全部都能查", icon: "🔍", h: "全文搜尋", s: "按 / 或點右上角", t: "以上所有內容都能搜尋:輸入「通報」「個資」「委外」「弱點」這類關鍵字,內部文件、法規、情資一次找出來。" } },

      { type: "cards", h: "智庫的特色", cols: 3, items: [
        { icon: "📅", h: "每月更新,歷期保留", t: "每月出刊一次。過往期別都能回頭看,另有發行當時的「單檔封存版」,可離線開啟、可直接傳檔。" },
        { icon: "🔗", h: "每則都有來源", t: "法規與情資一律附官方或原始來源連結。只看到媒體報導、還沒讀到官方原文的,會標示「待覆核」,不會寫成定論。" },
        { icon: "🧩", h: "內外對照", t: "外部法規的要求,直接對應到 ISO/IEC 27001 的控制措施與內部程序書——法規一改,就知道該動哪一份文件。" },
        { icon: "🏷️", h: "依身分分眾", t: "公務機關與民間企業關心的事不一樣。法規庫依身分與產業別分類,首頁最新動態也分左右兩欄。" },
        { icon: "📚", h: "不定期專刊", t: "值得深入的單一主題另出專刊,不受月刊篇幅限制,通常附可以動手操作的互動工具。" },
        { icon: "📬", h: "訂閱通知", t: "申請訂閱後,每期發行時寄一封摘要信到你的信箱,隨時可以取消。" }
      ] },

      { type: "steps", h: "建議這樣用", items: [
        { h: "每月收到通知,先看「最新動態」", t: "三分鐘掌握這個月的法規異動與重要情資。" },
        { h: "讀「本期宣導」,勾行動清單", t: "看懂一個主題,確認自己的角色有沒有該做的事。" },
        { h: "玩一局小遊戲,分享成績", t: "把剛看過的重點用兩分鐘練一次,順便拉同事一起玩。" },
        { h: "平常遇到問題,用搜尋", t: "寫公文、辦採購、處理事件時,先搜尋內部文件與相關法規。" }
      ] },

      { type: "faq", h: "常見問題", items: [
        { q: "這個智庫是做給誰看的?", a: "機關與企業的全體同仁,不只是資訊或資安單位。資安承辦、稽核人員可以把它當成法規與文件的索引;一般同仁看最新動態與本期宣導就很有收穫。" },
        { q: "多久更新一次?", a: "月刊每月一期;有值得深入的主題時另出專刊。外部法規庫每期出刊時一併檢視異動,並標示最近一次檢視日期。" },
        { q: "內部 ISMS 文件是真的嗎?", a: "目前公開版以模擬的「烏托邦機關」作為示範,文件與數據皆為模擬內容,用來說明四階文件如何與法規、情資對照。各單位實際作業請以核定發行的版本為準。" },
        { q: "可以直接把這裡的內容當成法規依據嗎?", a: "不行。智庫提供的是重點整理與導讀,幫你快速掌握方向;期限、時數、罰則等數字都會附來源,但正式引用請回到官方原文。標示「待覆核」的項目更要先查證。" },
        { q: "阿拉雷是誰?內容是 AI 寫的嗎?", a: "阿拉雷是智庫的 AI 助理角色。智庫的資料蒐集與整理有 AI 協助,但主題選擇、查證與最後定稿由 Allan 顧問負責。" },
        { q: "怎麼訂閱?可以取消嗎?", a: "點導覽列的「訂閱」填寫資料即可申請;每封通知信最下方都有取消訂閱的連結,隨時可以取消。" }
      ] },

      { type: "callout", h: "同步發行專刊", t: "數發部資安署 115/11/6 訂定的《各機關基於風險導向之弱點處置期限評估指引》(3/14/60 天)內容較多,另以專刊完整解說,附期限試算器、Allan 顧問的資安情資戰情看板介紹與小遊戲「弱點急診室」。" },

      { type: "links", items: [
        { t: "🚑 看弱點處置期限專刊", href: "https://allanloplus.github.io/ISMS_think-tank/?issue=sp-202611-vuln-deadline" },
        { t: "📰 看最新動態", href: "#latest" },
        { t: "🎮 玩小遊戲", href: "#game" },
        { t: "⚖️ 逛外部法規庫", href: "#external" },
        { t: "📬 訂閱每月通知", href: "https://allanloplus.github.io/ISMS_think-tank/subscribe.html" }
      ] }
    ]
  },

  /* ───────── 本期小遊戲 ───────── */
  game: {
    type: "wayfinder",
    title: "智庫問路站",
    tagline: "創刊第一天,同仁紛紛來問路——你是今天的服務台,請指出該去智庫的哪一區!",
    say: "玩一局只要 2 分鐘,挑戰智庫領航員!",
    buddy: "智庫問路站開張!看你認得幾區~",
    rounds: 8,
    seconds: 15,
    places: {
      latest: { icon: "📰", name: "最新動態" },
      feature: { icon: "📣", name: "本期宣導" },
      policy: { icon: "🎯", name: "政策與目標" },
      internal: { icon: "📁", name: "內部 ISMS" },
      external: { icon: "⚖️", name: "外部法規" },
      intel: { icon: "📡", name: "情資雷達" },
      search: { icon: "🔍", name: "全文搜尋" },
      archive: { icon: "🗂️", name: "歷期智庫" },
      special: { icon: "📚", name: "專刊" },
      sub: { icon: "📬", name: "訂閱" }
    },
    /* q: 同仁的問題;a: 正解;o: 另外三個選項(挑不會有爭議的);why: 解說 */
    cases: [
      { q: "主管要我五分鐘內報告:這個月有哪些法規改了?", a: "latest", o: ["policy", "archive", "sub"], why: "首頁「最新動態」左欄就是近期法令法規異動,每筆都有日期、狀態、適用對象與官方連結。" },
      { q: "我們機關的資安政策是怎麼寫的?今年的資安目標達成了嗎?", a: "policy", o: ["latest", "intel", "special"], why: "「政策與目標」放的是機關自己的資安政策、目標達成情形、關注方與內外部議題。" },
      { q: "帳號權限要怎麼申請、多久要清查一次?是哪一份程序書在管?", a: "internal", o: ["external", "intel", "latest"], why: "這是機關自己的規定,到「內部 ISMS」找二階程序書(存取控制管理程序)。" },
      { q: "我在金融業,想知道主管機關對資安長有什麼要求。", a: "external", o: ["internal", "policy", "archive"], why: "主管機關的要求屬於「外部法規」,而且依身分與產業別分類,直接點「金融業」。" },
      { q: "聽說某牌 VPN 的弱點正在被攻擊,想看摘要和建議怎麼處理。", a: "intel", o: ["policy", "archive", "sub"], why: "「情資雷達」收錄重大弱點與事件,每則都有摘要、建議行動與來源連結。" },
      { q: "我只記得關鍵字「委外」,完全不知道它在哪一區……", a: "search", o: ["archive", "sub", "special"], why: "不確定在哪一區就用「全文搜尋」:內部文件、外部法規、情資一次找出來。" },
      { q: "幾個月後,我想回頭看創刊號當時的完整內容。", a: "archive", o: ["latest", "intel", "sub"], why: "頁面最下方的「歷期智庫」保留每一期,另有發行當時的單檔封存版。" },
      { q: "我不想每個月自己上來看有沒有更新,可以出刊時通知我嗎?", a: "sub", o: ["search", "archive", "policy"], why: "點導覽列的「訂閱」申請,每期發行時會寄一封摘要信,隨時可以取消。" },
      { q: "這一期最主要的主題是什麼?我想看完整的說明。", a: "feature", o: ["policy", "archive", "sub"], why: "「本期宣導」每期把一個主題講清楚——創刊號的主題就是這個智庫的宗旨與特色。" },
      { q: "資安事件發生時要填的「通報單」,是哪一張表單?", a: "internal", o: ["external", "latest", "special"], why: "表單屬於四階文件,在「內部 ISMS」可以查到表單一覽與對應的程序書。" },
      { q: "公司的產品要賣到歐盟,有哪些資安法規要注意?", a: "external", o: ["internal", "policy", "sub"], why: "到「外部法規」點「跨國/出口」,會列出相關法規的重點。" },
      { q: "最近國內有哪些機關或企業發生資安事件?", a: "intel", o: ["internal", "policy", "sub"], why: "「情資雷達」有「國內事件」分類;首頁「最新動態」的右欄也會列出近期重要情資。" },
      { q: "某一項法規,對應到 ISO 27001 的哪些控制措施、我們的哪些文件?", a: "external", o: ["latest", "intel", "archive"], why: "「外部法規」的每一項都列出對應的 ISO 控制措施與內部文件,點開就能看到。" },
      { q: "主管機關、民眾、廠商這些「關注方」,各自對我們有什麼期待?", a: "policy", o: ["external", "intel", "special"], why: "關注方的需求與期望整理在「政策與目標」,管理審查後更新。" },
      { q: "我想深入看單一主題,例如用 AI 開發工具的實際個案。", a: "special", o: ["policy", "internal", "sub"], why: "不定期出刊的「專刊」會把單一主題講深,通常還附可以動手操作的互動工具。" }
    ]
  },

  /* ───────── 首頁「最新動態」左欄:近期法令法規異動(政府機關最關心) ─────────
     date: 發布/生效日;st: 已發布|已施行|已生效|預告中|待施行|即將生效;who: 適用對象
     reg: 對應 regulations.js 的 id(點標題開啟重點);url: 官方或原始來源;v: "partial" = 待覆核
     右欄的資安情資直接取用下方 intel(排除「法規政策」類),不必另外維護。 */
  lawUpdates: [
    { date: "2026-11-11", st: "已發布", who: "電商/數位服務", title: "數發部「五大防護行動」:重大警訊 72 小時內修補、通報並通知當事人", reg: "D02", url: "https://moda.gov.tw/ACS/press/news/press/21422" },
    { date: "2026-11-06", st: "已發布", who: "公務機關/特定非公務機關", hot: true, title: "各機關基於風險導向之弱點處置期限評估指引(3/14/60 天)", reg: "G03", url: "https://moda.gov.tw/ACS/operations/aisec/21256" },
    { date: "2026-11-06", st: "已發布", who: "能源/水資源/科學園區", title: "經濟部所管特定非公務機關資通安全管理作業辦法修正發布", reg: "C02", url: "https://icsda.org.tw/", v: "partial" },
    { date: "2026-10-13", st: "預告中", who: "金融業", title: "金管會「金融業運用代理 AI 安全諮詢文件」徵詢意見", reg: "F06", url: "https://cna.com.tw/news/afe/202610130306.aspx", v: "partial" },
    { date: "2026-09-11", st: "已生效", who: "輸歐數位產品", title: "EU Cyber Resilience Act 弱點與事件通報義務開始適用", reg: "X05", url: "https://digital-strategy.ec.europa.eu/en/policies/cra-reporting" },
    { date: "2026-09-02", st: "預告中", who: "關鍵基礎設施醫院", title: "衛福部所管特定非公務機關資通安全管理作業辦法修正草案預告", reg: "M03", url: "https://www.mohw.gov.tw/", v: "partial" },
    { date: "2026-07-07", st: "已發布", who: "各機關/全產業", title: "數發部「人工智慧風險分類框架 v1.0」", reg: "G10", url: "https://www-api.moda.gov.tw/File/Get/moda/zh-tw/UieEfux5Yv0iJuR" },
    { date: "2026-05-26", st: "已發布", who: "保險業", title: "保險業內控辦法修正:資安長與專責單位適用範圍擴大", reg: "F02", url: "https://www.fsc.gov.tw/ch/home.jsp?id=2&parentpath=0&mcustomize=news_view.jsp&dataserno=202605260002&dtable=News" },
    { date: "2026-01-14", st: "已施行", who: "各機關/全產業", title: "人工智慧基本法公布施行;政府使用 AI 須風險評估並訂內控規範", reg: "G09", url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093" },
    { date: "2026-01-07", st: "已施行", who: "公務機關/特定非公務機關", title: "資安法六部子法修正:責任等級分級辦法、通報應變及演練辦法等(兩部更名)", reg: "G02", url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030304" },
    { date: "2025-12-01", st: "已施行", who: "公務機關/特定非公務機關", title: "資通安全管理法全文修正施行:條號全面變動、資安長法制化", reg: "G01", url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030297" }
  ],
  /* 追蹤中:尚未生效但要先準備的項目 */
  lawWatch: [
    { when: "2026/12/2", title: "EU AI Act 新增禁止項目生效、生成式內容標記寬限期屆至", reg: "X04" },
    { when: "最快 2026 年底", title: "資安署 AI Agent 安全指引(約 60~70 項控制措施)", url: "https://money.udn.com/money/story/7307/9888953" },
    { when: "2027 年初前", title: "各機關依 AI 基本法完成 AI 內控規範", reg: "G09" },
    { when: "施行日未定", title: "個資法 114 年修正條文(個資保護長、事故通報主管機關)——個資會仍在籌備", reg: "G08" }
  ],

  /* ───────── 情資雷達(由查證結果填入) ───────── */
  intel: [
    { date: "2026-11-06", cat: "法規政策", hot: true, title: "資安署發布《各機關基於風險導向之弱點處置期限評估指引》",
      summary: "以「曝露於公眾網路、已知被利用(KEV)、可自動化利用、技術影響」四指標,把弱點分為 16 種類型,對應 3 天/14 天/60 天/待下次系統更新。官方 FAQ 補充:「曝露」看的是外部能否經網際網路存取服務,而非有無公網 IP——反向代理、Port Forwarding、NAT 後方的資產原則上仍視為曝露。",
      action: "修訂弱點管理程序,由「依 CVSS 嚴重度」改為四指標決策表;資產清冊新增對外曝露欄位;建立 KEV 每日比對。",
      src: [{ n: "資安署公告頁", u: "https://moda.gov.tw/ACS/operations/aisec/21256" }, { n: "資安署 AI 資安專區", u: "https://moda.gov.tw/ACS/operations/aisec/1839" }], v: "ok" },
    { date: "2026-11-11", cat: "AI資安", hot: true, title: "AI 代理網攻波及國內十餘家企業與平台,數發部提出「72 小時」應變要求",
      summary: "資安署指出境外駭客自 2026 年 7 月起以 AI 代理工具發動自動化攻擊,多利用 PHP、Node.js、GitLab 等已知高風險漏洞,再經高權限 API 大量取得個資。數發部要求:重大警訊後 72 小時內完成修補或防護、72 小時內通報並通知當事人、一個月內提出改善計畫。(受影響個資量:11/11 新聞稿稱逾百萬份;11/18 媒體引數發部統計約 800 萬筆,時點不同)",
      action: "把「重大警訊 72 小時處置」與個資外洩通報通知寫入事件應變程序並演練;清查高權限 API 的驗證、頻率限制與回傳資料量。",
      src: [{ n: "資安署新聞稿", u: "https://moda.gov.tw/ACS/press/news/press/21422" }, { n: "聯合報", u: "https://udn.com/news/story/6656/9886069" }], v: "ok" },
    { date: "2026-11-09", cat: "國內事件", hot: true, title: "外交部領事事務局部分網站遭入侵,護照照片檔與授權書掃描檔外洩",
      summary: "領務局 11/4 發現部分網站遭入侵,外洩 72,702 個護照大頭照檔、駐紐約辦事處 26,072 份授權書掃描檔及 774 件 ABTC 線上申請資料;公告稱未發現姓名、身分證字號等文字個資外洩,並將檢視委外廠商是否違反契約資安義務。",
      action: "檢視委外系統變更後的組態複核與上線前檢測;盤點對外服務長期留存的影像與掃描檔,落實保存期限與資料最小化。",
      src: [{ n: "領事事務局公告", u: "https://www.boca.gov.tw/cp-56-8323-50e8c-1.html" }], v: "ok" },
    { date: "2026-11-19", cat: "法規政策", title: "資安署預告:AI Agent 安全指引最快年底發布",
      summary: "資安署表示將發布涵蓋 LLM 與 AI Agent 全生命週期的安全指引(約 60~70 項控制措施,專家諮詢中),最快 2026 年底、最晚 2027 年初;並提出「曝露、授權、個資、修補時間」四個最小化。",
      action: "先盤點內部 AI Agent 與影子 AI 的使用情形與授權範圍,訂定 AI 工具核准清單與最小權限原則。",
      src: [{ n: "經濟日報", u: "https://money.udn.com/money/story/7307/9888953" }], v: "ok" },
    { date: "2026-11-17", cat: "AI資安", title: "Google GTIG:首度觀察到 AI 代理全自動發現弱點並完成利用",
      summary: "GTIG 指出威脅者已能以 AI 代理在無人介入下發現弱點並開發攻擊程式,有案例從初始立足點到取得網域管理員權限僅數分鐘;2026 年零時差利用月均數較 2025 年上升,成長主要來自 n-day 快速武器化(含 AI 自動逆向修補檔)。",
      action: "風險評鑑將「修補公告後數日內即遭武器化」列為預設假設;監控 AI 服務 API 金鑰用量異常,防範 LLMJacking。",
      src: [{ n: "CSO Online", u: "https://www.csoonline.com/article/4230247/ai-accelerates-n-day-attacks-as-flaw-disclosures-and-exploits-double.html" }, { n: "IT Brief", u: "https://itbrief.com.au/story/google-warns-of-autonomous-ai-attacks-finding-flaws" }], v: "ok" },
    { date: "2026-11-10", cat: "重大弱點-KEV", title: "Microsoft 11 月 Patch Tuesday:單月逾千個弱點,Outlook 零時差列入 KEV",
      summary: "微軟修補約 1,094 個弱點(各家統計略有差異)。已遭利用者為 CVE-2026-124194(Outlook,可洩漏 NTLM 雜湊),當日列入 KEV。注意:修補需更新 Office,只裝 Windows 累積更新無效。報導指出弱點數量暴增與 AI 大量發掘舊弱點有關。",
      action: "確認 Office / M365 Apps 更新已派送;評估封鎖對外 NTLM(SMB 445 出站);檢討修補量能是否撐得住每月上千個 CVE。",
      src: [{ n: "CSO Online", u: "https://www.csoonline.com/article/4247015/november-2026-patch-tuesday-63-critical-microsoft-fixes-plus-an-outlook-zero-day.html" }, { n: "CISA KEV", u: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog" }], v: "ok" },
    { date: "2026-11-20", cat: "重大弱點-KEV", title: "11 月 KEV:SonicWall SSLVPN、Barracuda、Check Point、VMware vCenter、Cisco Expressway",
      summary: "CVE-2026-19868(SonicWall SonicOS SSLVPN,SAML/MFA 繞過,無緩解措施只能修補)、CVE-2026-116606(Barracuda ESG 驗證繞過)、CVE-2026-123039(Check Point)、CVE-2026-123890(VMware vCenter 驗證繞過)、CVE-2026-76466(Cisco Expressway 寫死憑證)陸續列入 KEV,期限多為 3 天。",
      action: "清查上述產品版本並更新;SonicWall 用戶檢視 SSLVPN 登入紀錄中異常的登入方式與來源。",
      src: [{ n: "CISA KEV", u: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog" }, { n: "The Hacker News", u: "https://thehackernews.com/2026/11/cisa-flags-sonicwall-sonicos-mfa-bypass.html" }], v: "ok" },
    { date: "2026-10-30", cat: "重大弱點-KEV", title: "10 月邊界設備零時差密集期:Fortinet、Ivanti、Palo Alto、Cisco 全數上榜",
      summary: "一個月內 FortiMail(CVE-2026-104286)、Ivanti Connect Secure(CVE-2026-104935、CVE-2026-111357)、PAN-OS 管理介面(CVE-2026-0322)、Cisco Secure Email Gateway(CVE-2026-76519)、Cisco ASA/FTD(CVE-2026-76418)、BeyondTrust Remote Support(CVE-2026-102764)皆列入 KEV。",
      action: "管理介面一律限制來源 IP、不對外開放;為 VPN、郵件閘道、防火牆建立緊急修補通道並保全日誌——這些正是新指引的「類型 1」。",
      src: [{ n: "CISA KEV", u: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog" }, { n: "Help Net Security", u: "https://www.helpnetsecurity.com/2026/10/15/cve-2026-0322-cve-2026-76519-cve-2026-105133-cve-2026-105134-exploted/" }], v: "ok" },
    { date: "2026-11-18", cat: "重大弱點-KEV", title: "AI 基礎設施元件開始進入 KEV:GPUStack、LiteLLM、MONAI Label",
      summary: "CVE-2026-102895(GPUStack 驗證繞過)、CVE-2026-40217(BerriAI LiteLLM)、CVE-2026-133968(MONAI Label 醫療影像 AI)於 11 月列入 KEV,顯示自建 AI 平台與 LLM 閘道已成實際攻擊目標。同批另有 OpenSSH(CVE-2026-123158,特定環境)與 IBM Aspera Faspex。",
      action: "把 AI 閘道、GPU 叢集管理、模型服務納入資產清冊與弱點掃描範圍;禁止直接對外,API 金鑰改用短效憑證。",
      src: [{ n: "CISA KEV", u: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog" }, { n: "eSecurity Planet", u: "https://www.esecurityplanet.com/vulnerabilities/news-cisa-kev-gpustack-freeswitch-openssh-ibm-november-2026/" }], v: "ok" },
    { date: "2026-10-29", cat: "供應鏈", title: "91APP 訂單資料庫遭自動化攻擊,最大影響 1,329 個品牌、約 480 萬名消費者",
      summary: "91APP-KY 公布一座訂單資料庫遭自動化攻擊入侵,主因為第三方工具 AppSmith 的安全漏洞;外洩姓名、電話、地址、電郵與訂單紀錄,已出現假冒「定期購設定錯誤」的詐騙。",
      action: "將 SaaS 與電商平台供應商納入供應者風險評鑑,契約載明通報時限與責任;盤點內部低程式碼與管理工具的曝露面與版本。",
      src: [{ n: "遠見", u: "https://www.gvm.com.tw/article/134160" }, { n: "工商時報", u: "https://www.ctee.com.tw/news/20261025700009-430303" }], v: "partial" },
    { date: "2026-10-29", cat: "供應鏈", title: "Synology NAS 遭 C3RB3R 勒索軟體攻擊,CVE-2024-10441 列入 KEV",
      summary: "Synology 警告未更新的 DSM 正遭 C3RB3R 勒索軟體攻擊;CISA 於 11/18 將 CVE-2024-10441(DSM 未驗證 RCE)列入 KEV 並標註已知用於勒索軟體。",
      action: "盤點機關、分支單位與委外廠商使用的 NAS,關閉對外直連(含 QuickConnect 或埠轉發),更新 DSM 並驗證離線備份可還原。",
      src: [{ n: "BleepingComputer", u: "https://bleepingcomputer.com/news/security/synology-warns-customers-of-ongoing-c3rb3r-ransomware-attacks" }, { n: "CISA KEV", u: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog" }], v: "ok" },
    { date: "2026-10-20", cat: "國內事件", title: "國安局:政府網際服務網(GSN)7 月遭侵擾破億次",
      summary: "國安局報告指出 GSN 2026 年 7 月遭侵擾次數破億,截至 9 月日均約 258 萬餘次,研判不排除為年底選舉預作情蒐與網攻準備;爭議訊息數量亦高於去年同期,手法包含 AI 生成內容。",
      action: "選舉前後提高監控等級與對外服務的 DDoS 及弱點防護;提醒同仁留意社交工程與假訊息。",
      src: [{ n: "聯合報", u: "https://udn.com/news/story/6656/9826544" }], v: "ok" },
    { date: "2026-11-18", cat: "國內事件", title: "上市櫃資安重訊頻傳:10~11 月多家電商、ERP 與製造業者發布事件",
      summary: "元太(8069)11/18 發布重大訊息稱資訊系統疑似遭駭客攻擊,初步評估對營運無重大影響;媒體彙整另有多家電商與 ERP 服務業者於 10 月下旬至 11 月初發布事件或疑慮。",
      action: "上市櫃公司檢視重大訊息發布程序與資安事件分級的對應;製造業確認 IT/OT 區隔與備援復原演練紀錄。",
      src: [{ n: "iThome", u: "https://www.ithome.com.tw/news/180658" }], v: "partial" },
    { date: "2026-06-10", cat: "標準動態", title: "美國 CISA BOD 26-04:聯邦機關改採風險導向修補,最短 3 天",
      summary: "BOD 26-04 取代 BOD 22-01 與 19-02,依資產曝露、KEV 狀態、可否自動化利用、技術影響四變數決定修補期限,並要求修補前先確認系統是否已遭入侵。我國指引的四指標與此(及 SSVC 方法)邏輯相通。",
      action: "跨國企業可用同一套四指標決策表同時對應臺灣與美國要求;修補流程加入「修補前入侵跡象檢查」步驟。",
      src: [{ n: "CISA 公告", u: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41b445a" }, { n: "Tenable FAQ", u: "https://www.tenable.com/blog/cisa-bod-26-04-FAQ-vulnerability-remediation-impact" }], v: "ok" },
    { date: "2026-06-15", cat: "標準動態", title: "弱點情資來源洗牌:NVD 不再全面補充資料、EPSS 進入 v5",
      summary: "NIST 自 2026 年 4 月起僅對 KEV、關鍵軟體等高風險 CVE 做完整 enrichment,只依賴 NVD CVSS/CPE 的掃描工具會出現資料缺口;FIRST 於 6 月上線 EPSS v5。另 ISO/IEC 27000:2026(概觀與詞彙)已發布,ISO/IEC 27001:2022(含 2024 氣候變遷修正案)仍為現行版。",
      action: "弱點情資改為 KEV、CISA Vulnrichment(SSVC)、EPSS 與廠商公告並用,不要單靠 NVD。",
      src: [{ n: "NIST", u: "https://www.nist.gov/news-events/news/2026/04/nist-updates-nvd-operations-address-record-cve-growth" }, { n: "DQS", u: "https://www.dqsglobal.com/en/explore/blog/iso-iec-27000-2026-released" }], v: "partial" },
    { date: "2026-06-18", cat: "標準動態", title: "後量子密碼(PQC)進入有期限階段:金管會指引與美國行政命令",
      summary: "金管會 6 月發布「金融業後量子密碼遷移參考指引」,規劃至 2035 年完成高風險系統遷移;美國行政命令要求聯邦高價值系統 2030~2031 年前完成 PQC 轉換,並將延伸至承包商,影響輸美資通產品供應鏈。",
      action: "啟動密碼資產盤點(CBOM),把加密敏捷性列入新採購規格,納入明年度資安計畫。",
      src: [{ n: "中央社", u: "https://www.cna.com.tw/news/afe/202606180393.aspx" }, { n: "Federal Register", u: "https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks" }], v: "partial" }
  ],
  trends: [
    { h: "AI 把「已知漏洞」變成即時威脅", t: "攻擊本質仍是已知弱點加上權限過大的 API,改變的是速度與成本。" },
    { h: "修補期限從「依嚴重度」轉為「依風險、以天計」", t: "臺灣資安署指引與美國 BOD 26-04 都採四指標,最短 3 天。" },
    { h: "修補量能成為瓶頸", t: "微軟連兩個月單月修補逾千個弱點,需投資自動化部署與情資整合。" },
    { h: "邊界設備與 SaaS 供應鏈是主要破口", t: "VPN、防火牆、郵件閘道接連列入 KEV;單一平台商可波及上千品牌。" },
    { h: "個資最小化與通報義務升溫", t: "保存期限、委外責任、通知當事人成為稽核重點;PQC 開始有期程。" }
  ],

  changelog: [
    "創刊號:建立智庫架構(內部 ISMS 知識庫、外部法規庫、情資雷達、全文搜尋)",
    "本期宣導:Allan's ISMS智庫創刊——宗旨與特色",
    "最新動態:資安署弱點處置期限評估指引(115/11/6)等 11 則法規異動;完整解說將另出專刊",
    "內部文件連動修訂:ISMS-2-13 弱點與修補管理程序 V3.0 等 7 份",
    "本期小遊戲:智庫問路站"
  ]
};
