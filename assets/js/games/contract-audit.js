/* 小遊戲模組:委外契約找碴(contract-audit)——稽核委外契約,把有漏洞的條款標出來
 * 介面:TT.games[type] = { mount(root, cfg, TT) }
 * 期別檔 game 的欄位:
 *   rounds(每局幾份契約), seconds(每份契約秒數)
 *   contracts: [{ icon, name: 契約名稱, vendor: 廠商類型, clauses: [{ t: 條款文字, bad?: true(有漏洞), why: 解說, ref?: 依據 }] }]
 * 計分:抓到漏洞 +100、誤判正常條款 −40、放過漏洞 0;每份契約剩餘秒數 ×3 加分(至少抓到一個漏洞才給) */
(function () {
  const TT = (window.TT = window.TT || {});
  TT.games = TT.games || {};
  TT.games["contract-audit"] = {
    mount(root, cfg, TT) {
      const { esc, face } = TT.util;
      const KEY = "tt-best-" + TT.issue.id + "-contract-audit";
      const best = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
      const save = (n) => { try { if (n > best()) localStorage.setItem(KEY, n); } catch (e) {} };
      const mix = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
      const N = Math.min(cfg.rounds || 3, cfg.contracts.length), SEC = cfg.seconds || 45;
      let deck, i, score, hits, total, falses, okPass, nClauses, left, tick, locked, flags;

      function intro() {
        root.innerHTML = `<div class="g-intro">
          <img class="g-char" src="${face("allan", "point")}" alt="">
          <div><h3>🔍 ${esc(cfg.title)}</h3><p>${esc(cfg.tagline)}</p>
          <ul class="g-how"><li>共 <b>${N} 份</b>委外契約,每份 <b>${SEC} 秒</b>;點一下條款就插上 🚩,再點一次取消</li>
          <li>抓到漏洞 +100,把正常條款誤判成漏洞 −40,剩餘秒數還有加分</li>
          <li>提示:想想廠商<b>出事時要多快通知你</b>、<b>能不能再轉包</b>、<b>解約後資料去哪裡</b>、<b>你能不能去查</b></li></ul>
          <button class="btn big" id="gStart">開始稽核 ▶</button>
          ${best() ? `<span class="g-best">你的最高分:${best()}</span>` : ""}</div></div>`;
        root.querySelector("#gStart").onclick = start;
      }
      function start() {
        deck = mix(cfg.contracts).slice(0, N).map((c) => ({ ...c, clauses: mix(c.clauses) }));
        i = 0; score = 0; hits = 0; total = 0; falses = 0; okPass = 0; nClauses = 0; round();
      }
      function round() {
        const c = deck[i]; locked = false; left = SEC; flags = new Set();
        const bad = c.clauses.filter((x) => x.bad).length;
        root.innerHTML = `<div class="g-top"><span>第 ${i + 1} / ${deck.length} 份契約</span><span class="g-streak">本份有 ${bad} 個漏洞</span><span>分數 <b id="gScore">${score}</b></span></div>
          <div class="g-bar"><i id="gBar"></i></div>
          <div class="g-case"><img class="g-char" id="gFace" src="${face("arale", "think")}" alt="">
            <div class="ca-doc"><div class="ca-head"><b>${esc(c.icon || "📄")} ${esc(c.name)}</b><small>${esc(c.vendor || "")}</small></div>
              <div id="caList">${c.clauses.map((x, k) => `<button class="ca-cl" data-k="${k}"><span class="no">${k + 1}.</span><span>${esc(x.t)}</span><span class="fl">🚩</span></button>`).join("")}</div>
              <div id="caSum"></div></div></div>
          <div class="ca-go" id="gNext"><button class="btn big" id="caSubmit">送出稽核結果 ✔</button></div>`;
        root.querySelectorAll(".ca-cl").forEach((b) => (b.onclick = () => {
          if (locked) return; const k = +b.dataset.k;
          flags.has(k) ? flags.delete(k) : flags.add(k); b.classList.toggle("on", flags.has(k));
        }));
        root.querySelector("#caSubmit").onclick = submit;
        if (window.innerWidth <= 640) root.scrollIntoView({ block: "start" });
        const bar = root.querySelector("#gBar");
        clearInterval(tick);
        tick = setInterval(() => { left -= 0.1; bar.style.width = Math.max(0, (left / SEC) * 100) + "%"; bar.classList.toggle("hurry", left < 10); if (left <= 0) submit(); }, 100);
      }
      function submit() {
        if (locked) return; locked = true; clearInterval(tick);
        const c = deck[i];
        let h = 0, f = 0, m = 0;
        root.querySelectorAll(".ca-cl").forEach((b) => {
          const k = +b.dataset.k, x = c.clauses[k], on = flags.has(k); b.disabled = true; b.classList.remove("on");
          if (x.bad && on) { h++; b.classList.add("hit"); b.querySelector(".fl").textContent = "✔"; }
          else if (x.bad) { m++; b.classList.add("miss"); b.querySelector(".fl").textContent = "⚠"; }
          else if (on) { f++; b.classList.add("fp"); b.querySelector(".fl").textContent = "✘"; }
          else okPass++;
          if (x.bad || on) b.insertAdjacentHTML("beforeend", `<span class="ca-why"><em>${x.bad ? (on ? "抓到了!" : "漏掉了:") : "誤判了:"}</em>${esc(x.why)}${x.ref ? `<small>依據:${esc(x.ref)}</small>` : ""}</span>`);
        });
        const bonus = h ? Math.round(Math.max(0, left) * 3) : 0, got = h * 100 - f * 40 + bonus;
        score = Math.max(0, score + got); hits += h; falses += f; total += h + m; nClauses += c.clauses.length;
        root.querySelector("#gScore").textContent = score;
        const perfect = !m && !f;
        root.querySelector("#gFace").src = face("arale", perfect ? "cheer" : h > m ? "laugh" : left <= 0 && !flags.size ? "confused" : "cry");
        root.querySelector("#caSum").innerHTML = `<div class="ca-sum"><span>✔ 抓到 ${h}</span><span>⚠ 漏掉 ${m}</span><span>✘ 誤判 ${f}</span>${bonus ? `<span>⏱ 時間加分 +${bonus}</span>` : ""}<span>本份 ${got >= 0 ? "+" : ""}${got} 分</span></div>`;
        const last = i === deck.length - 1;
        root.querySelector("#gNext").innerHTML = `<button class="btn">${last ? "看成績 🏁" : "下一份契約 ▶"}</button>`;
        root.querySelector("#gNext button").onclick = () => (last ? finish() : (i++, round()));
        if (window.innerWidth <= 640) root.querySelector("#caSum").scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
      function finish() {
        const acc = nClauses ? (hits + okPass) / nClauses : 0, prev = best(); save(score);
        const R = acc >= 0.9 && hits === total ? ["首席委外稽核員", "laugh", "漏洞一個都沒放過!下次簽約前,請你幫採購同仁看一遍。"]
          : acc >= 0.7 ? ["契約守門員", "smile", "大部分都抓到了。漏掉的那幾條,往上看本期宣導的「委外五關」對照一下。"]
          : ["實習稽核員", "think", "契約條款很容易「看起來都對」。先記住四件事:多快通知、能否轉包、解約後資料、你能不能查。"];
        const share = `我在「Allan's ISMS智庫」${TT.issue.label}小遊戲〈${cfg.title}〉拿到 ${score} 分(抓到 ${hits}/${total} 個契約漏洞),稱號:${R[0]}!你也來挑戰 → ${TT.manifest.home || location.origin + location.pathname}`;
        root.innerHTML = `<div class="g-end"><img class="g-char" src="${face("allan", R[1])}" alt="">
          <div><div class="g-rank">${R[0]}</div><div class="g-final"><b>${score}</b> 分 · 抓到漏洞 ${hits} / ${total} · 誤判 ${falses}${score > prev && prev ? " · 🎉 刷新紀錄" : ""}</div>
          <p class="g-say"><b>Allan 顧問:</b>${R[2]}</p>
          <div class="g-btns"><button class="btn big" id="gAgain">再玩一次 ↻</button><button class="btn ghost" id="gShare">複製成績分享</button><a class="btn ghost" href="#feature">回去看委外五關</a></div></div></div>`;
        root.querySelector("#gAgain").onclick = start;
        root.querySelector("#gShare").onclick = (e) => {
          const done = () => (e.target.textContent = "已複製 ✓");
          if (navigator.clipboard) navigator.clipboard.writeText(share).then(done, () => prompt("複製以下文字分享:", share)); else prompt("複製以下文字分享:", share);
        };
        if (TT.buddy) TT.buddy(acc >= 0.7 ? "cheer" : "wink", acc >= 0.7 ? "契約漏洞都被你抓光光!分享給採購同仁~" : "再挑戰一次,這次換一批契約喔!");
        if (acc >= 0.9 && hits === total) confetti(root);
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
