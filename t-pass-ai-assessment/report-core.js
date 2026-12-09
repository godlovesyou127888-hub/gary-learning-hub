// Shared, rule-based T-PASS report logic (no AI). Used by index.html and report.html.
window.TPASS = (() => {
  const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? "http://localhost:10001" : "https://tpass-results-api.onrender.com";

  const DIMS = [
    { key: "vocab", label: "Vocabulary 單字辨識", short: "單字", qs: [0, 1, 2] },
    { key: "grammar", label: "Grammar 文法句構", short: "文法", qs: [3, 4, 5] },
    { key: "reading", label: "Reading 閱讀速度", short: "閱讀", qs: [6, 7, 8] },
    { key: "listening", label: "Listening 聽力辨音", short: "聽力", qs: [9, 10, 11] },
    { key: "strategy", label: "Strategy 題型策略", short: "策略", qs: [12, 13, 14] }
  ];

  const QUESTIONS = [
    "看到 TOEIC 常見商務單字時，我常常知道看過，但反應太慢。",
    "我容易被同義替換、近義字或選項中的相似詞誤導。",
    "Part 7 閱讀時，我常因關鍵字不熟而回頭重讀。",
    "Part 5 遇到詞性、時態、連接詞、分詞構句時不穩。",
    "長句一變複雜，我就不確定主詞、動詞與修飾關係。",
    "我常覺得文法題看起來都像可以選，缺乏快速判斷規則。",
    "Part 7 常寫不完，尤其雙篇、三篇閱讀容易失速。",
    "我會逐字翻譯，導致速度慢、注意力也容易斷。",
    "我找得到答案句，但常常選錯或看漏細節。",
    "Part 3/4 聽到一半漏掉資訊後，後面題目會一起亂掉。",
    "我對連音、弱讀、不同口音或快速語速很不穩。",
    "我來不及先看題目，因此聽力時不知道該抓什麼資訊。",
    "我不知道各 Part 應該花多少時間，也沒有固定跳題規則。",
    "我刷題很多，但不太會整理錯題原因與下一步訓練方向。",
    "考試時容易緊張、節奏亂，分數比平常練習低。"
  ];

  const ACTIONS = {
    vocab: [
      { text: "每天 20 分鐘主題單字：先 5 字學習、再隨機測驗，錯字隔天複習。", link: "/toeic-vocabulary-1000/" },
      { text: "練同義替換：每做一題閱讀，把題目與原文的換句話說各記一組。", link: "/tpass-morpheme-v08/" }
    ],
    grammar: [
      { text: "Part 5 先抓四大題型：詞性、時態、連接詞、分詞，每天 10 題並分類錯因。", link: "/toeic-part5-grammar-lab/" },
      { text: "長句拆解：每天 3 句，先圈主詞與動詞，再標出修飾語。", link: "/toeic-part5-grammar-lab/" }
    ],
    reading: [
      { text: "Part 7 定位訓練：先讀題目再找答案句，每篇限時並記錄用時。", link: "/toeic-part7-reading-lab/" },
      { text: "停止逐字翻譯：用意群斷句閱讀，每天 1 篇短文朗讀後再做題。", link: "/toeic-part7-reading-lab/" }
    ],
    listening: [
      { text: "每天 20 分鐘跟讀：一句一句播放、跟讀、錄音回聽，抓連音與弱讀。", link: "/toeic-listening-shadowing-lab/" },
      { text: "Part 3/4 預讀練習：音檔播放前 10 秒先看題目關鍵字。", link: "/toeic-listening-training-lab/" }
    ],
    strategy: [
      { text: "訂出各 Part 的時間分配與跳題規則，每次模考照表執行。", link: "/toeic-mock-test-lab/" },
      { text: "錯題整理：把最近 20 題錯題分類，找出最常錯的三類再練。", link: "/toeic-mistake-doctor/" }
    ]
  };

  const round1 = n => Math.round(n * 10) / 10;

  function build(a) {
    const dims = DIMS.map(d => {
      const qMean = d.qs.reduce((s, i) => s + Number(a.items[i]), 0) / d.qs.length;
      let v = (Number(a.difficulty[d.key]) + qMean) / 2;
      if (d.key === "listening" && Number(a.confListening) <= 4) v += 0.5;
      if (d.key === "reading" && Number(a.confReading) <= 4) v += 0.5;
      return { key: d.key, label: d.label, short: d.short, value: round1(Math.min(v, 10)) };
    });
    const sorted = [...dims].sort((x, y) => y.value - x.value);
    const p = sorted[0], s = sorted[1];
    const cur = Number(a.current) || null, tgt = Number(a.target) || null;
    const gap = cur && tgt ? Math.max(tgt - cur, 0) : null;
    let weeks = null;
    if (a.examDate) {
      const ms = new Date(a.examDate + "T00:00:00") - new Date();
      weeks = Math.max(Math.round(ms / 6048e5), 0);
    }
    const minutes = Math.round(Number(a.hours || 1) * 60);
    const plan = [
      { area: p.short, minutes: Math.round(minutes * 0.5) },
      { area: s.short, minutes: Math.round(minutes * 0.3) },
      { area: "錯題複習", minutes: minutes - Math.round(minutes * 0.5) - Math.round(minutes * 0.3) }
    ];
    const actions = [ACTIONS[p.key][0], ACTIONS[p.key][1], ACTIONS[s.key][0]];
    let pace = "";
    if (gap != null && weeks != null && weeks > 0) {
      const perWeek = Math.round(gap / weeks);
      pace = gap === 0 ? "目前分數已達目標，重點放在穩定發揮。"
        : `差距 ${gap} 分、距離考試約 ${weeks} 週，平均每週需要進步約 ${perWeek} 分。` + (perWeek > 25 ? "這個節奏偏緊，建議和 Gary 討論考期或目標。" : "這個節奏可以按計畫推進。");
    } else if (gap != null) {
      pace = gap === 0 ? "目前分數已達目標，重點放在穩定發揮。" : `目前和目標差距 ${gap} 分。`;
    }
    return { dims, primary: p.label, primaryKey: p.key, secondary: s.label, secondaryKey: s.key, gap, weeks, minutes, plan, pace,
      actions: actions.map(x => x.text), actionLinks: actions.map(x => x.link), version: "rules-2026-12" };
  }

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function renderFull(r, a, name) {
    const dims = r.dims.map(d => `<div class="dim${d.label === r.primary ? " top" : ""}"><span>${esc(d.short)}</span><div class="track"><i style="width:${d.value * 10}%"></i></div><b>${d.value}</b></div>`).join("");
    const plan = r.plan.map(x => `<li>${esc(x.area)}：${x.minutes} 分鐘</li>`).join("");
    const acts = r.actions.map((t, i) => `<li>${esc(t)} <a href="${esc(r.actionLinks[i])}">開始練習</a></li>`).join("");
    return `
      <div class="card"><p class="note">${name ? esc(name) + " 的" : ""}T-PASS 多益學習瓶頸報告</p>
        <p class="note" style="margin:0">主要瓶頸</p><div class="big">${esc(r.primary)}</div>
        <p style="margin:4px 0 0">次要瓶頸：${esc(r.secondary)}</p>
        ${a ? `<p class="note" style="margin-top:10px">目前 ${esc(a.current || "—")} 分，目標 ${esc(a.target || "—")} 分${a.examDate ? "，預計 " + esc(a.examDate) + " 應考" : ""}。</p>` : ""}
        ${r.pace ? `<div class="status">${esc(r.pace)}</div>` : ""}</div>
      <div class="card"><h2>五個面向的卡關程度</h2><p class="note">分數越高代表越卡（1–10），綜合你的自評與 15 題問卷。</p><div class="dims">${dims}</div></div>
      <div class="card"><h2>三個優先行動</h2><ol class="actions-list">${acts}</ol></div>
      <div class="card"><h2>每天 ${r.minutes} 分鐘怎麼分配</h2><ul class="actions-list">${plan}</ul>
        <p class="note">先連續執行 14 天，再回來做一次診斷，比較前後變化。</p></div>
      <div class="card"><h2>想要 Gary 幫你看？</h2><p class="note">把這份報告寄給 Gary，討論 90 天 T-PASS 課程是否適合你。</p>
        <a class="btn primary" href="mailto:godlovesyou127888@gmail.com?subject=${encodeURIComponent("[T-PASS 入學診斷] 我想問")}">寫信問 Gary 教練</a></div>`;
  }

  return { API, DIMS, QUESTIONS, build, renderFull, esc };
})();
