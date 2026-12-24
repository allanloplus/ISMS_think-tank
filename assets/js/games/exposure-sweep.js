/* 小遊戲模組:曝險大掃除(exposure-sweep)——一整面對外資產,逐一決定:下架、補強、保留
 * 介面:TT.games[type] = { mount(root, cfg, TT) }
 * 期別檔 game 的欄位:
 *   tiles(每局幾項資產,預設 9), seconds(整局秒數,預設 100)
 *   assets: [{ icon, name: 資產名稱, clue: 現況線索, act: "off"(下架/停用)|"fix"(補強/修補)|"keep"(保留), why: 解說, ref?: 依據 }]
 * 計分:判對 +100;判錯 −30;把該下架或該補強的判成「保留」另扣 20(放著不管最危險);
 *       判對 6 項以上,剩餘秒數 ×2 加分 */
(function () {
  const TT = (window.TT = window.TT || {});
  TT.games = TT.games || {};
  const ACT = { off: ["🧹", "下架"], fix: ["🔧", "補強"], keep: ["✅", "保留"] };
  TT.games["exposure-sweep"] = {
    mount(root, cfg, TT) {
      const { esc, face } = TT.util;
      const KEY = "tt-best-" + TT.issue.id + "-exposure-sweep";
      const best = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
      const save = (n) => { try { if (n > best()) localStorage.setItem(KEY, n); } catch (e) {} };
      const mix = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
      const N = Math.min(cfg.tiles || 9, cfg.assets.length), SEC = cfg.seconds || 100;
      let deck, pick, left, tick, locked;

      function intro() {
        root.innerHTML = `<div class="g-intro">
          <img class="g-char" src="${face("arale", "cheer")}" alt="">
          <div><h3>🧹 ${esc(cfg.title)}</h3><p>${esc(cfg.tagline)}</p>
          <ul class="g-how"><li>畫面上有 <b>${N} 項</b>對外資產,全部共 <b>${SEC} 秒</b>;每一項選一個處置</li>
          <li><b>🧹 下架</b>:沒人用、沒人管的,先停用 · <b>🔧 補強</b>:還要用,但有漏洞要補 · <b>✅ 保留</b>:管得好好的</li>
          <li>判對 +100,判錯 −30;把有問題的判成「保留」扣更多</li></ul>
          <button class="btn big" id="gStart">開始大掃除 ▶</button>
          ${best() ? `<span class="g-best">你的最高分:${best()}</span>` : ""}</div></div>`;
        root.querySelector("#gStart").onclick = start;
      }
      /* 每局三種處置都要出現,才不會整面都是同一個答案 */
      function deal() {
        const by = { off: [], fix: [], keep: [] };
        mix(cfg.assets).forEach((a) => by[a.act] && by[a.act].push(a));
        const out = [], min = Math.min(2, Math.floor(N / 3));
        Object.keys(by).forEach((k) => out.push(...by[k].splice(0, min)));
        out.push(...mix([...by.off, ...by.fix, ...by.keep]).slice(0, N - out.length));
        return mix(out);
      }
      function start() {
        deck = deal(); pick = {}; locked = false; left = SEC;
        root.innerHTML = `<div class="g-top"><span>已處置 <b id="xsDone">0</b> / ${deck.length}</span><span class="g-streak" id="xsSay"></span><span>剩 <b id="xsSec">${SEC}</b> 秒</span></div>
          <div class="g-bar"><i id="gBar"></i></div>
          <div class="xs-grid">${deck.map((a, k) => `<div class="xs-tile" data-k="${k}">
            <div class="xs-name"><span class="xs-ic">${esc(a.icon || "🌐")}</span><b>${esc(a.name)}</b></div>
            <p class="xs-clue">${esc(a.clue)}</p>
            <div class="xs-acts">${Object.keys(ACT).map((c) => `<button class="xs-act" data-c="${c}">${ACT[c][0]} ${ACT[c][1]}</button>`).join("")}</div>
            <div class="xs-why"></div></div>`).join("")}</div>
          <div class="ca-go" id="gNext"><button class="btn big" id="xsSubmit">掃完了,看結果 ✔</button></div>`;
        root.querySelectorAll(".xs-act").forEach((b) => (b.onclick = () => {
          if (locked) return;
          const tile = b.closest(".xs-tile"), k = +tile.dataset.k;
          pick[k] = b.dataset.c;
          tile.querySelectorAll(".xs-act").forEach((x) => x.classList.toggle("on", x === b));
          tile.classList.add("done");
          root.querySelector("#xsDone").textContent = Object.keys(pick).length;
        }));
        root.querySelector("#xsSubmit").onclick = submit;
        if (window.innerWidth <= 640) root.scrollIntoView({ block: "start" });
        const bar = root.querySelector("#gBar"), sec = root.querySelector("#xsSec");
        clearInterval(tick);
        tick = setInterval(() => {
          left -= 0.1; bar.style.width = Math.max(0, (left / SEC) * 100) + "%"; bar.classList.toggle("hurry", left < 15);
          sec.textContent = Math.max(0, Math.ceil(left)); if (left <= 0) submit();
        }, 100);
      }
      function submit() {
        if (locked) return; locked = true; clearInterval(tick);
        let right = 0, wrong = 0, risky = 0, skip = 0;
        root.querySelectorAll(".xs-tile").forEach((tile) => {
          const k = +tile.dataset.k, a = deck[k], p = pick[k], ok = p === a.act;
          tile.querySelectorAll(".xs-act").forEach((b) => { b.disabled = true; if (b.dataset.c === a.act) b.classList.add("right"); else if (b.dataset.c === p) b.classList.add("wrong"); });
          const danger = !ok && a.act !== "keep" && (p === "keep" || !p);
          if (ok) right++; else if (!p) skip++; else wrong++;
          if (danger) risky++;
          tile.classList.add(ok ? "ok" : danger ? "risk" : "ng");
          tile.querySelector(".xs-why").innerHTML = `<em>${ok ? "✔ 判對了" : !p ? "⏰ 沒處理到" : danger ? "⚠ 放著不管最危險" : "✘ 判錯了"}:${ACT[a.act][0]} ${ACT[a.act][1]}</em>${esc(a.why)}${a.ref ? `<small>依據:${esc(a.ref)}</small>` : ""}`;
        });
        const bonus = right >= 6 ? Math.round(Math.max(0, left) * 2) : 0;
        const score = Math.max(0, right * 100 - wrong * 30 - risky * 20 + bonus), prev = best(); save(score);
        const pct = right / deck.length;
        const R = pct >= 0.88 && !risky ? ["首席曝險清潔長", "laugh", "一扇忘記關的門都沒留下!年底的資產盤點,請你帶隊。"]
          : pct >= 0.66 ? ["對外服務管理員", "smile", "大方向正確。記得:還要用的系統是「補強」,沒人認領的才是「先下架」。"]
          : ["實習清潔員", "think", "先問兩件事:這個系統有沒有主人?現在還有沒有人在用?兩個都答不出來,就先停用再說。"];
        const share = `我在「Allan's ISMS智庫」${TT.issue.label}小遊戲〈${cfg.title}〉拿到 ${score} 分(判對 ${right}/${deck.length} 項對外資產),稱號:${R[0]}!你也來挑戰 → ${TT.manifest.home || location.origin + location.pathname}`;
        root.querySelector(".g-top").outerHTML = `<div class="g-end xs-end"><img class="g-char" src="${face("allan", R[1])}" alt="">
          <div><div class="g-rank">${R[0]}</div><div class="g-final"><b>${score}</b> 分 · 判對 ${right} / ${deck.length}${risky ? ` · 放著沒管 ${risky}` : ""}${bonus ? ` · 時間加分 +${bonus}` : ""}${score > prev && prev ? " · 🎉 刷新紀錄" : ""}</div>
          <p class="g-say"><b>Allan 顧問:</b>${R[2]} 往下看每一項的解說。</p>
          <div class="g-btns"><button class="btn big" id="gAgain">再玩一次 ↻</button><button class="btn ghost" id="gShare">複製成績分享</button><a class="btn ghost" href="#feature">回去看大掃除五步驟</a></div></div></div>`;
        root.querySelector(".g-bar").remove();
        root.querySelector("#gNext").innerHTML = `<button class="btn" id="gAgain2">再玩一次(換一批資產)↻</button>`;
        root.querySelector("#gAgain").onclick = start; root.querySelector("#gAgain2").onclick = start;
        root.querySelector("#gShare").onclick = (e) => {
          const done = () => (e.target.textContent = "已複製 ✓");
          if (navigator.clipboard) navigator.clipboard.writeText(share).then(done, () => prompt("複製以下文字分享:", share)); else prompt("複製以下文字分享:", share);
        };
        root.scrollIntoView({ block: "start", behavior: "smooth" });
        if (TT.buddy) TT.buddy(pct >= 0.66 ? "cheer" : "wink", pct >= 0.66 ? "掃得好乾淨!分享給資訊室的同仁~" : "再掃一次,這次會換一批資產喔!");
        if (pct >= 0.88 && !risky) confetti(root);
      }
      function confetti(host) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = document.createElement("div"); box.className = "confetti";
        for (let k = 0; k < 40; k++) { const s = document.createElement("i"); s.style.cssText = `left:${Math.random() * 100}%;background:${["#5eead4", "#fbbf24", "#60a5fa", "#f472b6"][k % 4]};animation-delay:${Math.random() * 0.6}s;transform:rotate(${Math.random() * 360}deg)`; box.appendChild(s); }
        host.appendChild(box); setTimeout(() => box.remove(), 3200);
      }
      intro();
    }
  };
})();
