// 受講者サイトの小さなサーバー（Cloudflare Workers + Durable Object）
//
// - /api/* だけをこのスクリプトで処理し、それ以外は静的ファイル（ASSETS）を返す。
// - 受講者の回答は日付（日本時間）ごとに Durable Object の保存領域へ置く。
// - 回答一覧の取得・アンケートURLの設定は講師キー（Secret: INSTRUCTOR_KEY）が必要。
//   INSTRUCTOR_KEY が未設定、または8文字未満のときは講師用 API をすべて拒否する。
// - 講師（AI）からのコメントは講師キーで保存し、受講者は自分の studentId の分だけ受け取れる。

const MAX_BODY = 64 * 1024;
const ID_RE = /^stu_[a-z0-9]{4,16}$/;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const todayJst = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

function sameText(a, b) {
  // 長さで早く終わらないように、全文字を比べる
  const x = new TextEncoder().encode(String(a));
  const y = new TextEncoder().encode(String(b));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

function isInstructor(request, env) {
  const key = env.INSTRUCTOR_KEY;
  if (!key || String(key).length < 8) return false;
  const given = request.headers.get("X-Instructor-Key") || "";
  return sameText(given, key);
}

async function readJson(request) {
  const text = await request.text();
  if (text.length > MAX_BODY) throw new Error("too large");
  return JSON.parse(text);
}

// 受講者の記録から、保存してよい項目だけを取り出す
function cleanRecord(r) {
  if (!r || typeof r !== "object") return null;
  if (!ID_RE.test(String(r.studentId || ""))) return null;
  const name = String(r.name || "").trim().slice(0, 40);
  if (!name) return null;
  const pickAnswers = (obj) => {
    const out = {};
    if (obj && typeof obj === "object") {
      for (const [k, v] of Object.entries(obj).slice(0, 20)) {
        if (!/^m\d{1,2}$/.test(k) || !v || typeof v !== "object") continue;
        const a = { choice: Number(v.choice), correct: !!v.correct };
        if (Array.isArray(v.choices)) a.choices = v.choices.slice(0, 8).map(Number);
        out[k] = a;
      }
    }
    return out;
  };
  const labs = {};
  if (r.labResponses && typeof r.labResponses === "object") {
    for (const [k, v] of Object.entries(r.labResponses).slice(0, 20)) {
      if (/^m\d{1,2}$/.test(k)) labs[k] = String(v).slice(0, 4000);
    }
  }
  return {
    studentId: r.studentId,
    name,
    dept: String(r.dept || "").trim().slice(0, 40),
    currentModule: /^m\d{1,2}$/.test(String(r.currentModule || "")) ? r.currentModule : "",
    preAnswers: pickAnswers(r.preAnswers),
    postAnswers: pickAnswers(r.postAnswers),
    labResponses: labs,
    receivedAt: new Date().toISOString(),
  };
}

// コメント：{ m1: "...", ..., overall: "..." } のうち、決まった項目だけを残す（空文字は削除の意味）
const CMT_KEY_RE = /^(m\d{1,2}|overall)$/;
function cleanComments(obj) {
  const out = {};
  if (!obj || typeof obj !== "object") return out;
  for (const [k, v] of Object.entries(obj).slice(0, 20)) {
    if (CMT_KEY_RE.test(k)) out[k] = String(v == null ? "" : v).trim().slice(0, 1000);
  }
  return out;
}

// ---- Durable Object：教室1つ分の保存領域 ----
export class Classroom {
  constructor(state, env) {
    this.storage = state.storage;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    try {
      if (path === "/api/records" && method === "POST") {
        const rec = cleanRecord(await readJson(request));
        if (!rec) return json({ error: "invalid record" }, 400);
        await this.storage.put(`rec:${todayJst()}:${rec.studentId}`, rec);
        return json({ ok: true });
      }
      if (path === "/api/records" && method === "GET") {
        if (!isInstructor(request, this.env)) return json({ error: "unauthorized" }, 401);
        const day = url.searchParams.get("day") || todayJst();
        if (!DAY_RE.test(day)) return json({ error: "invalid day" }, 400);
        const list = await this.storage.list({ prefix: `rec:${day}:` });
        const out = {};
        for (const rec of list.values()) out[rec.studentId] = rec;
        return json({ day, records: out });
      }
      if (path === "/api/days" && method === "GET") {
        if (!isInstructor(request, this.env)) return json({ error: "unauthorized" }, 401);
        const list = await this.storage.list({ prefix: "rec:" });
        const days = {};
        for (const k of list.keys()) {
          const d = k.split(":")[1];
          days[d] = (days[d] || 0) + 1;
        }
        return json({ today: todayJst(), days });
      }
      if (path === "/api/settings" && method === "GET") {
        const s = (await this.storage.get("settings")) || {};
        return json({ surveyUrl: s.surveyUrl || "", surveyOpen: !!s.surveyOpen, updatedAt: s.updatedAt || "" });
      }
      if (path === "/api/settings" && method === "PUT") {
        if (!isInstructor(request, this.env)) return json({ error: "unauthorized" }, 401);
        const body = await readJson(request);
        const surveyUrl = String(body.surveyUrl || "").trim();
        if (surveyUrl) {
          let u;
          try { u = new URL(surveyUrl); } catch (e) { return json({ error: "invalid url" }, 400); }
          if (u.protocol !== "https:" || surveyUrl.length > 500) return json({ error: "https の URL を入力してください" }, 400);
        }
        const s = { surveyUrl, surveyOpen: !!body.surveyOpen && !!surveyUrl, updatedAt: new Date().toISOString() };
        await this.storage.put("settings", s);
        return json(s);
      }
      if (path === "/api/comments" && method === "GET") {
        if (!isInstructor(request, this.env)) return json({ error: "unauthorized" }, 401);
        const day = url.searchParams.get("day") || todayJst();
        if (!DAY_RE.test(day)) return json({ error: "invalid day" }, 400);
        const list = await this.storage.list({ prefix: `cmt:${day}:` });
        const out = {};
        for (const [k, v] of list.entries()) out[k.split(":")[2]] = v;
        return json({ day, comments: out });
      }
      if (path === "/api/comments" && method === "PUT") {
        // { day, comments: { stu_xxx: { m4: "...", overall: "..." } } } を受講者ごとに上書きで合わせる
        if (!isInstructor(request, this.env)) return json({ error: "unauthorized" }, 401);
        const body = await readJson(request);
        const day = String(body.day || todayJst());
        if (!DAY_RE.test(day)) return json({ error: "invalid day" }, 400);
        if (!body.comments || typeof body.comments !== "object") return json({ error: "comments がありません" }, 400);
        let saved = 0;
        const skipped = [];
        for (const [sid, obj] of Object.entries(body.comments).slice(0, 200)) {
          if (!ID_RE.test(sid)) { skipped.push(sid); continue; }
          const key = `cmt:${day}:${sid}`;
          const cur = (await this.storage.get(key)) || {};
          const items = { ...(cur.items || {}) };
          for (const [k, v] of Object.entries(cleanComments(obj))) {
            if (v) items[k] = v; else delete items[k];
          }
          if (Object.keys(items).length) await this.storage.put(key, { items, updatedAt: new Date().toISOString() });
          else await this.storage.delete(key);
          saved++;
        }
        return json({ ok: true, saved, skipped });
      }
      if (path === "/api/my-comments" && method === "GET") {
        // 受講者本人用：自分の studentId の、いちばん新しい日のコメントだけを返す
        const sid = url.searchParams.get("studentId") || "";
        if (!ID_RE.test(sid)) return json({ error: "invalid studentId" }, 400);
        const list = await this.storage.list({ prefix: "cmt:" });
        let best = null;
        for (const [k, v] of list.entries()) {
          const [, day, id] = k.split(":");
          if (id === sid && (!best || day > best.day)) best = { day, items: v.items || {}, updatedAt: v.updatedAt || "" };
        }
        return json(best || { day: "", items: {}, updatedAt: "" });
      }
      if (path === "/api/auth" && method === "GET") {
        return isInstructor(request, this.env) ? json({ ok: true }) : json({ error: "unauthorized" }, 401);
      }
      return json({ error: "not found" }, 404);
    } catch (e) {
      return json({ error: "bad request" }, 400);
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      const stub = env.CLASSROOM.get(env.CLASSROOM.idFromName("main"));
      return stub.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
