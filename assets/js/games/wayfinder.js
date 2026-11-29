/* 小遊戲模組:智庫問路站(wayfinder)——同仁來問問題,指出該去智庫的哪一區
 * 介面:TT.games[type] = { mount(root, cfg, TT) }
 * 期別檔 game 的欄位:rounds, seconds, places: { 代號: { icon, name } }, cases: [{ q: 同仁的問題, a: 正解代號, o: [另外三個選項代號], why: 解說 }] */
(function () {
  const TT = (window.TT = window.TT || {});
  TT.games = TT.games || {};
  TT.games["wayfinder"] = {
    mount(root, cfg, TT) {
      const { esc, face } = TT.util, P = cfg.places;
      const KEY = "tt-best-" + TT.issue.id + "-wayfinder";
      const best = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
      const save = (n) => { try { if (n > best()) localStorage.setItem(KEY, n); } catch (e) {} };
      const mix = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
      let deck, i, score, right, streak, left, tick, locked;

      function intro() {
        root.innerHTML = `<div class="g-intro">
          <img class="g-char" src="${face("arale", "cheer")}" alt="">
          <div><h3>🧭 ${esc(cfg.title)}</h3><p>${esc(cfg.tagline)}</p>
          <ul class="g-how"><li>每題 <b>${cfg.seconds} 秒</b>,看完同仁的問題,選出該去智庫的哪一區</li><li>答對 +100,剩餘秒數有加分,連續答對再加成</li><li>提示:先想「這是<b>最近的變動</b>、<b>我們自己的規定</b>,還是<b>外面的法規</b>?」</li></ul>
          <button class="btn big" id="gStart">開始值班 ▶</button>
          ${best() ? `<span class="g-best">你的最高分:${best()}</span>` : ""}</div></div>`;
        root.querySelector("#gStart").onclick = start;
      }
      function start() { deck = mix(cfg.cases).slice(0, cfg.rounds); i = 0; score = 0; right = 0; streak = 0; round(); }
      function round() {
        const c = deck[i]; locked = false; left = cfg.seconds;
        root.innerHTML = `<div class="g-top"><span>第 ${i + 1} / ${deck.length} 位同仁</span><span class="g-streak">${streak > 1 ? "🔥 連對 " + streak : ""}</span><span>分數 <b id="gScore">${score}</b></span></div>
          <div class="g-bar"><i id="gBar"></i></div>
          <div class="g-case"><img class="g-char" id="gFace" src="${face("arale", "think")}" alt="">
            <div class="g-card"><div class="g-tag">同仁來問路</div><h3>「${esc(c.q)}」</h3><div class="g-reveal" id="gReveal"></div></div></div>
          <div class="g-opts">${mix([c.a].concat(c.o)).map((k) => `<button class="g-opt wf" data-k="${esc(k)}"><b>${esc(P[k].icon)}</b><span>${esc(P[k].name)}</span></button>`).join("")}</div>
          <div class="g-next" id="gNext"></div>`;
        root.querySelectorAll(".g-opt").forEach((b) => (b.onclick = () => answer(b.dataset.k)));
        if (window.innerWidth <= 640) root.scrollIntoView({ block: "start" }); // 手機:每題把遊戲框對齊畫面頂端
        const bar = root.querySelector("#gBar");
        clearInterval(tick);
        tick = setInterval(() => { left -= 0.1; bar.style.width = Math.max(0, (left / cfg.seconds) * 100) + "%"; bar.classList.toggle("hurry", left < 5); if (left <= 0) answer(""); }, 100);
      }
      function answer(k) {
        if (locked) return; locked = true; clearInterval(tick);
        const c = deck[i], ok = k === c.a;
        if (ok) { streak++; right++; score += 100 + Math.round(Math.max(0, left) * 5) + (streak > 1 ? (streak - 1) * 20 : 0); } else streak = 0;
        root.querySelector("#gScore").textContent = score;
        root.querySelectorAll(".g-opt").forEach((b) => { b.disabled = true; if (b.dataset.k === c.a) b.classList.add("right"); else if (b.dataset.k === k) b.classList.add("wrong"); });
        root.querySelector("#gFace").src = face("arale", ok ? (streak > 2 ? "cheer" : "laugh") : k === "" ? "confused" : "cry");
        root.querySelector("#gReveal").innerHTML = `<div class="g-verdict ${ok ? "ok" : "ng"}">${ok ? "✔ 指對路了!" : k === "" ? "⏰ 時間到!" : "✘ 指錯路了"} 請走 → <b>${esc(P[c.a].icon)} ${esc(P[c.a].name)}</b></div><p class="g-extra">${esc(c.why)}</p>`;
        const last = i === deck.length - 1;
        root.querySelector("#gNext").innerHTML = `<button class="btn">${last ? "看成績 🏁" : "下一位同仁 ▶"}</button>`;
        root.querySelector("#gNext button").onclick = () => (last ? finish() : (i++, round()));
        if (window.innerWidth <= 640) root.querySelector("#gNext").scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
      function finish() {
        const pct = right / deck.length, prev = best(); save(score);
        const R = pct >= 0.85 ? ["智庫領航員", "laugh", "整個智庫你比我還熟!以後同仁問路就交給你了。"]
          : pct >= 0.6 ? ["智庫常客", "smile", "大方向都對!分不清楚的時候,用搜尋最快。"]
          : ["智庫新朋友", "think", "沒關係,剛創刊大家都是新朋友。回上面看一次「智庫導覽」,再來挑戰!"];
        const share = `我在「Allan's ISMS智庫」${TT.issue.label}小遊戲〈${cfg.title}〉拿到 ${score} 分(${right}/${deck.length}),稱號:${R[0]}!你也來挑戰 → ${TT.manifest.home || location.origin + location.pathname}`;
        root.innerHTML = `<div class="g-end"><img class="g-char" src="${face("allan", R[1])}" alt="">
          <div><div class="g-rank">${R[0]}</div><div class="g-final"><b>${score}</b> 分 · 答對 ${right} / ${deck.length}${score > prev && prev ? " · 🎉 刷新紀錄" : ""}</div>
          <p class="g-say"><b>Allan 顧問:</b>${R[2]}</p>
          <div class="g-btns"><button class="btn big" id="gAgain">再玩一次 ↻</button><button class="btn ghost" id="gShare">複製成績分享</button><a class="btn ghost" href="#tour">回去看智庫導覽</a></div></div></div>`;
        root.querySelector("#gAgain").onclick = start;
        root.querySelector("#gShare").onclick = (e) => {
          const done = () => (e.target.textContent = "已複製 ✓");
          if (navigator.clipboard) navigator.clipboard.writeText(share).then(done, () => prompt("複製以下文字分享:", share)); else prompt("複製以下文字分享:", share);
        };
        if (TT.buddy) TT.buddy(pct >= 0.6 ? "cheer" : "wink", pct >= 0.6 ? "太強了!分享給同事比比看~" : "再挑戰一次,我幫你加油!");
        if (pct >= 0.85) confetti(root);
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
