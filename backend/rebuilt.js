// Routes for sites rebuilt from gary2049.chatgpt.site:
//   T-PASS AI 入學診斷   /api/tpass-assessment/*
//   T-PASS 會員儀表板     /api/member/*  and  /api/admin/members/*
//   Gary Threads 客戶雷達 /api/radar/*   (admin only)
import crypto from "crypto";

const HUB = "https://gary-learning-hub.onrender.com";
const FORMSUBMIT = "https://formsubmit.co/43c5627bc898e872509ffd1b6aa8d728";

const clip = (v, n) => (v == null ? null : String(v).trim().slice(0, n));
const token = (bytes = 18) => crypto.randomBytes(bytes).toString("base64url");
const isEmail = v => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 200;

function isAdmin(req) {
  return !!process.env.ADMIN_TOKEN && req.headers.authorization === `Bearer ${process.env.ADMIN_TOKEN}`;
}

// Same delivery pattern as /api/grammar-score-submit: FormSubmit mails Gary,
// and _autoresponse sends the learner a copy when an email field is present.
async function sendMail({ subject, fields, page, replyTo, autoresponse }) {
  if (process.env.MAIL_DISABLED === "1") return { ok: false, error: "mail_disabled" };
  const form = new URLSearchParams();
  form.set("_subject", subject);
  form.set("_template", "table");
  form.set("_captcha", "false");
  if (replyTo) { form.set("email", replyTo); }
  if (autoresponse) { form.set("_autoresponse", autoresponse); }
  form.set("source_page", page);
  for (const [k, v] of Object.entries(fields)) form.set(k, String(v ?? ""));
  let error = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const r = await fetch(FORMSUBMIT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "text/html", "Origin": HUB, "Referer": page },
        body: form.toString(), redirect: "manual", signal: controller.signal
      });
      if (r.status >= 200 && r.status < 400) return { ok: true };
      error = "mail_provider_http_" + r.status;
    } catch (e) {
      error = e?.name === "AbortError" ? "mail_provider_timeout" : String(e?.message || e);
    } finally { clearTimeout(timer); }
    if (attempt < 3) await new Promise(r => setTimeout(r, 700 * attempt));
  }
  return { ok: false, error };
}

export async function initRebuilt(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tpass_assessment_reports (
      report_id UUID PRIMARY KEY,
      view_token TEXT NOT NULL,
      student_name TEXT NOT NULL,
      student_email TEXT NOT NULL,
      marketing_ok BOOLEAN NOT NULL DEFAULT false,
      answers JSONB NOT NULL,
      report JSONB NOT NULL,
      email_status TEXT NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_tpass_reports_email ON tpass_assessment_reports(lower(student_email), created_at DESC);

    CREATE TABLE IF NOT EXISTS tpass_members (
      member_id UUID PRIMARY KEY,
      access_code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      email TEXT,
      plan_name TEXT NOT NULL DEFAULT 'T-PASS 90',
      start_date DATE,
      exam_date DATE,
      current_score INTEGER,
      target_score INTEGER,
      next_session TIMESTAMPTZ,
      coach_note TEXT,
      active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS tpass_member_tasks (
      task_id UUID PRIMARY KEY,
      member_id UUID NOT NULL REFERENCES tpass_members(member_id) ON DELETE CASCADE,
      week INTEGER,
      title TEXT NOT NULL,
      detail TEXT,
      link TEXT,
      done BOOLEAN NOT NULL DEFAULT false,
      done_at TIMESTAMPTZ,
      sort INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_member_tasks ON tpass_member_tasks(member_id, week, sort);
    CREATE TABLE IF NOT EXISTS tpass_member_scores (
      score_id UUID PRIMARY KEY,
      member_id UUID NOT NULL REFERENCES tpass_members(member_id) ON DELETE CASCADE,
      taken_on DATE NOT NULL,
      kind TEXT NOT NULL DEFAULT '模考',
      listening INTEGER,
      reading INTEGER,
      total INTEGER,
      note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS radar_workspace (
      id INTEGER PRIMARY KEY DEFAULT 1,
      keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
      templates JSONB NOT NULL DEFAULT '[]'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS radar_leads (
      lead_id UUID PRIMARY KEY,
      post_url TEXT,
      author TEXT,
      post_text TEXT NOT NULL,
      keyword TEXT,
      score INTEGER NOT NULL DEFAULT 0,
      score_reasons JSONB NOT NULL DEFAULT '[]'::jsonb,
      stage TEXT NOT NULL DEFAULT '新發現',
      draft TEXT,
      note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS radar_history (
      event_id UUID PRIMARY KEY,
      lead_id UUID,
      action TEXT NOT NULL,
      detail TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

const RADAR_STAGES = ["新發現", "已草擬", "已核准", "已回覆", "略過"];

// Rule-based lead score (no AI): each signal adds points, capped at 100.
const SIGNALS = [
  { re: /多益|toeic|t-?pass/i, pts: 25, why: "提到多益" },
  { re: /雅思|ielts/i, pts: 20, why: "提到雅思" },
  { re: /英文|英語|english/i, pts: 10, why: "提到英文" },
  { re: /卡關|停滯|進步不了|一直.{0,4}(考|卡)|考不過|分數.{0,4}(低|上不去)/, pts: 20, why: "描述卡關" },
  { re: /推薦|請問|有人|求|怎麼(準備|讀|唸)|該怎麼/, pts: 15, why: "正在找方法或推薦" },
  { re: /補習|家教|課程|老師|教練/, pts: 10, why: "考慮上課" },
  { re: /\d{3}\s*分|目標|升遷|畢業門檻|求職|換工作/, pts: 10, why: "有明確目標" },
  { re: /[?？]/, pts: 5, why: "在發問" }
];
export function scoreLead(text) {
  let score = 0; const reasons = [];
  for (const s of SIGNALS) if (s.re.test(text || "")) { score += s.pts; reasons.push(s.why); }
  return { score: Math.min(score, 100), reasons };
}

export function registerRebuilt(app, pool, ready) {
  const needDb = (req, res, next) => ready() ? next() : res.status(503).json({ ok: false, error: "database_not_configured" });
  const needAdmin = (req, res, next) => isAdmin(req) ? next() : res.status(401).json({ ok: false, error: "unauthorized" });

  // ---------- T-PASS AI 入學診斷 ----------
  app.post("/api/tpass-assessment/reports", needDb, async (req, res) => {
    try {
      const b = req.body || {};
      const name = clip(b.student_name, 60), email = clip(b.student_email, 200);
      if (!name || !isEmail(email)) return res.status(400).json({ ok: false, error: "name_and_valid_email_required" });
      if (b.consent !== true) return res.status(400).json({ ok: false, error: "consent_required" });
      if (!b.answers || typeof b.answers !== "object" || !b.report || typeof b.report !== "object")
        return res.status(400).json({ ok: false, error: "answers_and_report_required" });
      const id = crypto.randomUUID(), viewToken = token();
      await pool.query(
        `INSERT INTO tpass_assessment_reports(report_id,view_token,student_name,student_email,marketing_ok,answers,report)
         VALUES($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb)`,
        [id, viewToken, name, email, b.marketing_ok === true, JSON.stringify(b.answers), JSON.stringify(b.report)]
      );
      const link = `${HUB}/t-pass-ai-assessment/report.html?id=${id}&k=${viewToken}`;
      const r = b.report;
      const mail = await sendMail({
        subject: `[T-PASS 入學診斷] ${name}｜主要瓶頸：${r.primary || ""}`,
        page: `${HUB}/t-pass-ai-assessment/`,
        replyTo: email,
        autoresponse: `${name} 你好，這是你的 T-PASS 多益學習瓶頸診斷報告連結，請保留：\n${link}\n\n主要瓶頸：${r.primary || ""}\n三個優先行動：\n${(r.actions || []).map((a, i) => `${i + 1}. ${a}`).join("\n")}\n\n有問題隨時可以回信問 Gary 教練。\n本服務為自評分析與學習建議，不是 TOEIC 正式測驗，亦不保證提分。`,
        fields: {
          form_type: "T-PASS AI Assessment", student_name: name, current_score: b.answers.current ?? "",
          target_score: b.answers.target ?? "", exam_date: b.answers.examDate ?? "", primary: r.primary || "",
          secondary: r.secondary || "", actions: (r.actions || []).join(" / "), marketing_ok: b.marketing_ok ? "是" : "否",
          report_link: link, report_id: id
        }
      });
      await pool.query("UPDATE tpass_assessment_reports SET email_status=$1 WHERE report_id=$2", [mail.ok ? "sent" : "failed", id]);
      res.status(201).json({ ok: true, report_id: id, view_token: viewToken, report_url: link, email_status: mail.ok ? "sent" : "failed" });
    } catch (err) { console.error(err); res.status(500).json({ ok: false, error: "save_failed" }); }
  });

  app.get("/api/tpass-assessment/reports/:id", needDb, async (req, res) => {
    try {
      const r = await pool.query(
        `SELECT report_id,student_name,answers,report,email_status,created_at FROM tpass_assessment_reports WHERE report_id=$1 AND view_token=$2`,
        [req.params.id, String(req.query.k || "")]
      );
      if (!r.rowCount) return res.status(404).json({ ok: false, error: "not_found" });
      res.json({ ok: true, item: r.rows[0] });
    } catch { res.status(404).json({ ok: false, error: "not_found" }); }
  });

  app.get("/api/admin/tpass-assessment/reports", needDb, needAdmin, async (req, res) => {
    const r = await pool.query(`SELECT report_id,view_token,student_name,student_email,marketing_ok,report,email_status,created_at
      FROM tpass_assessment_reports ORDER BY created_at DESC LIMIT 200`);
    res.json({ ok: true, items: r.rows });
  });

  // ---------- T-PASS 會員儀表板 ----------
  const memberByCode = async code => {
    if (!code || String(code).length < 16) return null;
    const r = await pool.query("SELECT * FROM tpass_members WHERE access_code=$1 AND active=true", [String(code)]);
    return r.rows[0] || null;
  };

  app.get("/api/member/:code", needDb, async (req, res) => {
    const m = await memberByCode(req.params.code);
    if (!m) return res.status(404).json({ ok: false, error: "not_found" });
    const [tasks, scores, reports] = await Promise.all([
      pool.query("SELECT task_id,week,title,detail,link,done,done_at FROM tpass_member_tasks WHERE member_id=$1 ORDER BY week NULLS LAST, sort, created_at", [m.member_id]),
      pool.query("SELECT score_id,taken_on,kind,listening,reading,total,note FROM tpass_member_scores WHERE member_id=$1 ORDER BY taken_on", [m.member_id]),
      m.email ? pool.query(`SELECT report_id,view_token,report,created_at FROM tpass_assessment_reports WHERE lower(student_email)=lower($1) ORDER BY created_at DESC LIMIT 10`, [m.email]) : { rows: [] }
    ]);
    const { access_code, member_id, email, active, ...profile } = m;
    res.json({ ok: true, profile, tasks: tasks.rows, scores: scores.rows,
      reports: reports.rows.map(x => ({ id: x.report_id, created_at: x.created_at, primary: x.report?.primary, url: `/t-pass-ai-assessment/report.html?id=${x.report_id}&k=${x.view_token}` })) });
  });

  app.patch("/api/member/:code/tasks/:taskId", needDb, async (req, res) => {
    const m = await memberByCode(req.params.code);
    if (!m) return res.status(404).json({ ok: false, error: "not_found" });
    const done = req.body?.done === true;
    const r = await pool.query(`UPDATE tpass_member_tasks SET done=$1, done_at=CASE WHEN $1 THEN NOW() ELSE NULL END
      WHERE task_id=$2 AND member_id=$3 RETURNING task_id,done,done_at`, [done, req.params.taskId, m.member_id]).catch(() => ({ rowCount: 0 }));
    if (!r.rowCount) return res.status(404).json({ ok: false, error: "task_not_found" });
    res.json({ ok: true, item: r.rows[0] });
  });

  app.get("/api/admin/members", needDb, needAdmin, async (req, res) => {
    const r = await pool.query(`SELECT m.*, (SELECT count(*) FROM tpass_member_tasks t WHERE t.member_id=m.member_id) AS task_count,
      (SELECT count(*) FROM tpass_member_tasks t WHERE t.member_id=m.member_id AND t.done) AS done_count
      FROM tpass_members m ORDER BY m.created_at DESC`);
    res.json({ ok: true, items: r.rows });
  });

  const memberFields = b => [clip(b.name, 60), b.email && isEmail(b.email) ? b.email : null, clip(b.plan_name, 60) || "T-PASS 90",
    b.start_date || null, b.exam_date || null, Number.isFinite(+b.current_score) && b.current_score !== "" ? +b.current_score : null,
    Number.isFinite(+b.target_score) && b.target_score !== "" ? +b.target_score : null, b.next_session || null, clip(b.coach_note, 2000)];

  app.post("/api/admin/members", needDb, needAdmin, async (req, res) => {
    try {
      const f = memberFields(req.body || {});
      if (!f[0]) return res.status(400).json({ ok: false, error: "name_required" });
      const id = crypto.randomUUID(), code = token(15);
      await pool.query(`INSERT INTO tpass_members(member_id,access_code,name,email,plan_name,start_date,exam_date,current_score,target_score,next_session,coach_note)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`, [id, code, ...f]);
      if (req.body?.with_default_plan) {
        const weeks = [
          [1, "完成 T-PASS 入學診斷", "確認主要瓶頸與三個優先行動", "/t-pass-ai-assessment/"],
          [1, "TOEIC 弱點雷達", "建立五個面向的起點", "/toeic-weakness-radar/"],
          [2, "Part 5 文法診斷", "記錄錯題類型", "/toeic-part5-grammar-lab/"],
          [3, "聽力訓練：每天 20 分鐘", "跟讀與聽寫錯詞", "/toeic-listening-training-lab/"],
          [4, "Part 7 閱讀定位練習", "限時完成並整理錯因", "/toeic-part7-reading-lab/"],
          [6, "第一次模考", "記錄 Listening 與 Reading 分數", "/toeic-mock-test-lab/"],
          [9, "錯題醫生：整理最近錯題", "找出最常錯的三類", "/toeic-mistake-doctor/"],
          [12, "第二次模考與教練校準", "與 Gary 討論最後衝刺", "/toeic-mock-test-lab/"]
        ];
        for (const [i, [w, t, d, l]] of weeks.entries())
          await pool.query("INSERT INTO tpass_member_tasks(task_id,member_id,week,title,detail,link,sort) VALUES($1,$2,$3,$4,$5,$6,$7)", [crypto.randomUUID(), id, w, t, d, l, i]);
      }
      res.status(201).json({ ok: true, member_id: id, access_code: code, dashboard_url: `${HUB}/t-pass-member-dashboard/?code=${code}` });
    } catch (err) { console.error(err); res.status(500).json({ ok: false, error: "create_failed" }); }
  });

  app.patch("/api/admin/members/:id", needDb, needAdmin, async (req, res) => {
    const f = memberFields(req.body || {});
    if (!f[0]) return res.status(400).json({ ok: false, error: "name_required" });
    const active = req.body?.active !== false;
    const r = await pool.query(`UPDATE tpass_members SET name=$1,email=$2,plan_name=$3,start_date=$4,exam_date=$5,current_score=$6,target_score=$7,
      next_session=$8,coach_note=$9,active=$10,updated_at=NOW() WHERE member_id=$11 RETURNING member_id`, [...f, active, req.params.id]).catch(() => ({ rowCount: 0 }));
    if (!r.rowCount) return res.status(404).json({ ok: false, error: "not_found" });
    res.json({ ok: true });
  });

  app.post("/api/admin/members/:id/rotate-code", needDb, needAdmin, async (req, res) => {
    const code = token(15);
    const r = await pool.query("UPDATE tpass_members SET access_code=$1,updated_at=NOW() WHERE member_id=$2", [code, req.params.id]).catch(() => ({ rowCount: 0 }));
    if (!r.rowCount) return res.status(404).json({ ok: false, error: "not_found" });
    res.json({ ok: true, access_code: code, dashboard_url: `${HUB}/t-pass-member-dashboard/?code=${code}` });
  });

  app.get("/api/admin/members/:id", needDb, needAdmin, async (req, res) => {
    const m = await pool.query("SELECT * FROM tpass_members WHERE member_id=$1", [req.params.id]).catch(() => ({ rows: [] }));
    if (!m.rows[0]) return res.status(404).json({ ok: false, error: "not_found" });
    const t = await pool.query("SELECT * FROM tpass_member_tasks WHERE member_id=$1 ORDER BY week NULLS LAST, sort, created_at", [req.params.id]);
    const s = await pool.query("SELECT * FROM tpass_member_scores WHERE member_id=$1 ORDER BY taken_on", [req.params.id]);
    res.json({ ok: true, member: m.rows[0], tasks: t.rows, scores: s.rows });
  });

  app.post("/api/admin/members/:id/tasks", needDb, needAdmin, async (req, res) => {
    const b = req.body || {}; const title = clip(b.title, 200);
    if (!title) return res.status(400).json({ ok: false, error: "title_required" });
    const id = crypto.randomUUID();
    const r = await pool.query("INSERT INTO tpass_member_tasks(task_id,member_id,week,title,detail,link,sort) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *",
      [id, req.params.id, Number.isFinite(+b.week) && b.week !== "" ? +b.week : null, title, clip(b.detail, 1000), clip(b.link, 500), +b.sort || 0]).catch(() => null);
    if (!r) return res.status(404).json({ ok: false, error: "member_not_found" });
    res.status(201).json({ ok: true, item: r.rows[0] });
  });

  app.delete("/api/admin/members/:id/tasks/:taskId", needDb, needAdmin, async (req, res) => {
    await pool.query("DELETE FROM tpass_member_tasks WHERE task_id=$1 AND member_id=$2", [req.params.taskId, req.params.id]).catch(() => null);
    res.json({ ok: true });
  });

  app.post("/api/admin/members/:id/scores", needDb, needAdmin, async (req, res) => {
    const b = req.body || {}; const n = v => (v === "" || v == null || !Number.isFinite(+v) ? null : +v);
    if (!b.taken_on) return res.status(400).json({ ok: false, error: "date_required" });
    const r = await pool.query("INSERT INTO tpass_member_scores(score_id,member_id,taken_on,kind,listening,reading,total,note) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",
      [crypto.randomUUID(), req.params.id, b.taken_on, clip(b.kind, 20) || "模考", n(b.listening), n(b.reading), n(b.total) ?? ((n(b.listening) ?? 0) + (n(b.reading) ?? 0) || null), clip(b.note, 500)]).catch(() => null);
    if (!r) return res.status(404).json({ ok: false, error: "member_not_found" });
    res.status(201).json({ ok: true, item: r.rows[0] });
  });

  // ---------- Gary Threads 客戶雷達 (admin only) ----------
  const history = (leadId, action, detail) =>
    pool.query("INSERT INTO radar_history(event_id,lead_id,action,detail) VALUES($1,$2,$3,$4)", [crypto.randomUUID(), leadId, action, clip(detail, 500)]);

  app.get("/api/radar/status", needDb, needAdmin, async (req, res) => {
    const r = await pool.query("SELECT stage, count(*)::int AS n FROM radar_leads GROUP BY stage");
    const counts = Object.fromEntries(RADAR_STAGES.map(s => [s, 0]));
    r.rows.forEach(x => counts[x.stage] = x.n);
    res.json({ ok: true, stages: RADAR_STAGES, counts, ai: "rule-based" });
  });

  app.get("/api/radar/workspace", needDb, needAdmin, async (req, res) => {
    const r = await pool.query("SELECT keywords,templates,updated_at FROM radar_workspace WHERE id=1");
    res.json({ ok: true, workspace: r.rows[0] || { keywords: [], templates: [] } });
  });

  app.put("/api/radar/workspace", needDb, needAdmin, async (req, res) => {
    const kw = (Array.isArray(req.body?.keywords) ? req.body.keywords : []).map(k => clip(k, 40)).filter(Boolean).slice(0, 50);
    const tp = (Array.isArray(req.body?.templates) ? req.body.templates : []).map(t => ({ name: clip(t?.name, 40) || "範本", text: clip(t?.text, 1500) || "" })).filter(t => t.text).slice(0, 20);
    await pool.query(`INSERT INTO radar_workspace(id,keywords,templates,updated_at) VALUES(1,$1::jsonb,$2::jsonb,NOW())
      ON CONFLICT (id) DO UPDATE SET keywords=EXCLUDED.keywords, templates=EXCLUDED.templates, updated_at=NOW()`, [JSON.stringify(kw), JSON.stringify(tp)]);
    res.json({ ok: true });
  });

  app.get("/api/radar/leads", needDb, needAdmin, async (req, res) => {
    const r = await pool.query("SELECT * FROM radar_leads ORDER BY (stage IN ('已回覆','略過')), score DESC, created_at DESC LIMIT 300");
    res.json({ ok: true, items: r.rows });
  });

  app.post("/api/radar/leads", needDb, needAdmin, async (req, res) => {
    const b = req.body || {}; const text = clip(b.post_text, 3000);
    if (!text) return res.status(400).json({ ok: false, error: "post_text_required" });
    const url = clip(b.post_url, 500);
    if (url && !/^https:\/\/(www\.)?threads\.(net|com)\//.test(url)) return res.status(400).json({ ok: false, error: "post_url_must_be_threads" });
    const { score, reasons } = scoreLead(text);
    const id = crypto.randomUUID();
    const r = await pool.query(`INSERT INTO radar_leads(lead_id,post_url,author,post_text,keyword,score,score_reasons) VALUES($1,$2,$3,$4,$5,$6,$7::jsonb) RETURNING *`,
      [id, url, clip(b.author, 80), text, clip(b.keyword, 40), score, JSON.stringify(reasons)]);
    await history(id, "新增", `分數 ${score}`);
    res.status(201).json({ ok: true, item: r.rows[0] });
  });

  app.patch("/api/radar/leads/:id", needDb, needAdmin, async (req, res) => {
    const b = req.body || {};
    const cur = await pool.query("SELECT * FROM radar_leads WHERE lead_id=$1", [req.params.id]).catch(() => ({ rows: [] }));
    const lead = cur.rows[0]; if (!lead) return res.status(404).json({ ok: false, error: "not_found" });
    const stage = b.stage && RADAR_STAGES.includes(b.stage) ? b.stage : lead.stage;
    if (stage === "已回覆" && lead.stage !== "已核准" && stage !== lead.stage)
      return res.status(409).json({ ok: false, error: "approve_before_reply" });
    const draft = b.draft !== undefined ? clip(b.draft, 1500) : lead.draft;
    const note = b.note !== undefined ? clip(b.note, 1000) : lead.note;
    const r = await pool.query("UPDATE radar_leads SET stage=$1,draft=$2,note=$3,updated_at=NOW() WHERE lead_id=$4 RETURNING *", [stage, draft, note, lead.lead_id]);
    if (stage !== lead.stage) await history(lead.lead_id, stage, "");
    else if (b.draft !== undefined) await history(lead.lead_id, "更新草稿", "");
    res.json({ ok: true, item: r.rows[0] });
  });

  app.get("/api/radar/history", needDb, needAdmin, async (req, res) => {
    const r = await pool.query(`SELECT h.*, l.author FROM radar_history h LEFT JOIN radar_leads l ON l.lead_id=h.lead_id ORDER BY h.created_at DESC LIMIT 200`);
    res.json({ ok: true, items: r.rows });
  });
}
