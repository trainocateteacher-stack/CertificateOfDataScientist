/* SQL をクリックでつくる（A5:SQL Mk-2 の「SQL作成」のような画面）。
   SELECT / FROM / WHERE / GROUP BY / ORDER BY のボックスを縦に並べ、右側のヒントガイドが
   「まず FROM でテーブルを選ぶ → 次に SELECT …」の順に案内する。できた SQL はそのまま実行できる。
   ブラウザでは window.SqlBuilder、Node（試験）では module.exports。 */
(function (root) {
  "use strict";

  const OPS = [
    ["=", "と等しい（=）"], ["<>", "と等しくない（<>）"], [">", "より大きい（>）"], [">=", "以上（>=）"],
    ["<", "より小さい（<）"], ["<=", "以下（<=）"], ["LIKE", "を含む／始まる（LIKE）"],
    ["IS NULL", "が空（IS NULL）"], ["IS NOT NULL", "が空でない（IS NOT NULL）"],
  ];
  const FUNCS = [
    ["COUNT", "件数（COUNT）"], ["AVG", "平均（AVG）"], ["SUM", "合計（SUM）"], ["MIN", "最小（MIN）"], ["MAX", "最大（MAX）"],
  ];
  const TBL_JA = {
    survey: "アンケート（1行＝回答1件）", wait_times: "待ち時間（1行＝日付×アトラクション×時間帯）", daily_ops: "日別運営記録（1行＝1日）",
    students: "学生（スライド p.153）", club: "部活（スライド p.153）",
  };
  const COL_JA = {
    date: "日付", year: "年", day_of_week: "曜日", weather: "天気（sunny/cloudy/rainy）", temperature_c: "気温（℃）", is_weekend: "週末（1/0）", is_holiday: "祝日（1/0）", event_flag: "イベント日（1/0）", park_visitors: "来園者数",
    record_id: "記録ID", attraction: "アトラクション名", category: "分類（thrill/family/kids など）", hour: "時間帯（時）", capacity_per_hour: "1時間の輸送力", wait_time_min: "公式の待ち時間（分）", wait_standby_min: "一般列の待ち時間（分）", priority_riders_pct: "優先パス利用者の割合", downtime_flag: "運休（1/0）", satisfaction_1to5: "満足度（1〜5）", food_sales_yen: "飲食売上（円）",
    response_id: "回答ID", channel: "回答方法（paper/app）", age_group: "年代", companion: "同行者", visit_type: "来園区分（初回/リピート）", priority_pass: "優先パスを買った（1/0）", overall_sat: "総合満足度（1〜5）", wait_sat: "待ち時間への満足度（1〜5）", food_sat: "食事への満足度（1〜5）", would_return: "また来たい（1/0）", complaint_flag: "苦情あり（1/0）", free_text: "自由記述",
    food_sales_yen_total: "飲食売上の合計（円）", downtime_count: "運休の回数", priority_pass_sold: "優先パスの販売数", survey_channel: "その日の回答方法",
    student_id: "学生ID", l_name: "姓", f_name: "名", birth_date: "誕生日", pref: "都道府県", height: "身長（cm）", club_id: "部活ID", club_name: "部活名",
  };

  const isNum = (t) => /INT|REAL|NUM|FLOA|DOUB/i.test(t || "");
  const isId = (n) => /(^|_)id$/i.test(n);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /** 値を SQL のリテラルにする。数値の列で数として読める値はそのまま、それ以外は ' ' で囲む。 */
  function literal(val, type, op) {
    const v = String(val == null ? "" : val).trim();
    if (op === "LIKE") return `'${v.replace(/'/g, "''")}'`;
    if (isNum(type) && v !== "" && Number.isFinite(Number(v))) return String(Number(v));
    return `'${v.replace(/'/g, "''")}'`;
  }

  const aggAlias = (a) => (a.col === "*" ? "count" : `${a.fn.toLowerCase()}_${a.col}`);
  const aggExpr = (a) => {
    const inner = `${a.fn}(${a.col})`;
    return a.fn === "AVG" ? `ROUND(${inner}, 2) AS ${aggAlias(a)}` : `${inner} AS ${aggAlias(a)}`;
  };

  /** state から SQL を作る。戻り値は [{kw, text}] の行の配列（キーワード別に色分けするため）。 */
  function buildLines(st, meta) {
    const types = {};
    ((meta || {})[st.table] || []).forEach((c) => { types[c.name] = c.type; });
    const lines = [];
    const parts = st.star ? ["*"] : [...st.cols, ...st.aggs.map(aggExpr)];
    lines.push({ kw: "select", text: `SELECT ${parts.length ? parts.join(", ") : "___"}` });
    lines.push({ kw: "from", text: `FROM ${st.table || "___"}` });
    const conds = st.where
      .filter((w) => w.col)
      .map((w) => (/NULL/.test(w.op) ? `${w.col} ${w.op}` : `${w.col} ${w.op} ${literal(w.val, types[w.col], w.op)}`));
    if (conds.length) lines.push({ kw: "where", text: `WHERE ${conds.join(` ${st.joiner} `)}` });
    if (st.groupCols.length) lines.push({ kw: "group", text: `GROUP BY ${st.groupCols.join(", ")}` });
    if (st.orderCol) lines.push({ kw: "order", text: `ORDER BY ${st.orderCol} ${st.orderDir}` });
    if (String(st.limit).trim() !== "" && Number(st.limit) > 0) lines.push({ kw: "limit", text: `LIMIT ${Math.floor(Number(st.limit))}` });
    lines[lines.length - 1].text += ";";
    return lines;
  }
  const toSql = (lines) => lines.map((l) => l.text).join("\n");

  function defaultState(table) {
    return { table: table || "", star: false, cols: [], aggs: [], where: [], joiner: "AND", groupCols: [], orderCol: "", orderDir: "ASC", limit: "" };
  }

  // ---- 画面（ブラウザ用） ----
  const COLORS = {
    select: ["bg-sky-50", "border-sky-300", "text-sky-900", "#0284c7"],
    from: ["bg-emerald-50", "border-emerald-300", "text-emerald-900", "#059669"],
    where: ["bg-amber-50", "border-amber-300", "text-amber-900", "#d97706"],
    group: ["bg-violet-50", "border-violet-300", "text-violet-900", "#7c3aed"],
    order: ["bg-rose-50", "border-rose-300", "text-rose-900", "#e11d48"],
    limit: ["bg-slate-50", "border-slate-300", "text-slate-800", "#64748b"],
  };

  /** el: 描く場所。ctx: { db }（ParkSQL.open の結果）、api: ParkSQL。opts.onUse(sql): 「SQL欄に入れる」ボタン */
  function mount(el, ctx, api, opts) {
    opts = opts || {};
    const TABLES = ["survey", "wait_times", "daily_ops", "students", "club"];
    const meta = {};
    TABLES.forEach((t) => {
      const r = ctx.db.exec(`PRAGMA table_info("${t}")`)[0];
      meta[t] = r ? r.values.map((v) => ({ name: v[1], type: v[2] })) : [];
    });
    const st = defaultState("");
    let resultHtml = "";
    let status = "";

    const colsOf = () => (meta[st.table] || []).map((c) => c.name);
    const typeOf = (n) => ((meta[st.table] || []).find((c) => c.name === n) || {}).type;
    const aggCols = (fn) => {
      if (fn === "COUNT") return ["*", ...colsOf()];
      const nums = colsOf().filter((c) => isNum(typeOf(c)) && !isId(c));
      const pref = ["overall_sat", "wait_time_min", "wait_sat", "satisfaction_1to5", "park_visitors"].find((c) => nums.includes(c));
      return pref ? [pref, ...nums.filter((c) => c !== pref)] : nums;
    };
    const sel = "border border-slate-300 rounded px-2 py-1 bg-white text-xs";
    const hasAgg = () => st.aggs.length > 0;
    const selectDone = () => st.star || st.cols.length > 0 || hasAgg();
    const missingGroup = () => (hasAgg() ? st.cols.filter((c) => !st.groupCols.includes(c)) : []);
    // いまの案内（1: FROM / 2: SELECT / 4: GROUP BY（足りないとき）/ 0: できあがり）
    const current = () => (!st.table ? 1 : !selectDone() ? 2 : missingGroup().length ? 4 : 0);
    const orderChoices = () => {
      const base = st.star || !selectDone() ? colsOf() : [...st.cols, ...(hasAgg() ? [] : [])];
      const extra = hasAgg() ? st.aggs.map(aggAlias) : [];
      const all = hasAgg() ? [...st.cols, ...extra] : (st.cols.length ? [...st.cols, ...colsOf().filter((c) => !st.cols.includes(c))] : base);
      return [...new Set(all)];
    };

    const box = (kw, title, body, opt) => {
      const [bg, bd, tx] = COLORS[kw];
      const o = opt || {};
      const cls = `${bg} border ${bd} rounded-xl p-3 space-y-2 ${o.locked ? "opacity-45 pointer-events-none" : ""} ${o.now ? "ring-2 ring-offset-2 ring-sky-500" : ""}`;
      return `<div class="${cls}" id="sb-box-${kw}"><div class="font-extrabold ${tx} text-xs flex items-center justify-between gap-2"><span>${title}</span>${o.now ? '<span class="text-[11px] bg-sky-600 text-white rounded px-2 py-0.5">👈 いまここ</span>' : ""}</div>${body}</div>`;
    };

    function render() {
      const cur = current();
      const locked = !st.table;
      const cols = colsOf();
      const colChecks = (arr, name) => cols.map((c) => `<label class="inline-flex items-center gap-1 mr-3 mb-1 text-xs" title="${esc(COL_JA[c] || "")}"><input type="checkbox" data-${name}="${c}" ${arr.includes(c) ? "checked" : ""}> ${c}</label>`).join("");

      const selectBody = `
        <label class="inline-flex items-center gap-1 text-xs font-bold"><input type="checkbox" id="sb-star" ${st.star ? "checked" : ""}> すべての列（*）</label>
        ${st.star ? "" : `<div class="text-[11px] text-slate-600">見たい列にチェック</div><div>${colChecks(st.cols, "col")}</div>`}
        ${st.star ? "" : `
          <div class="text-[11px] text-slate-600">件数・平均などを出したいとき</div>
          ${st.aggs.map((a, i) => `<div class="flex flex-wrap items-center gap-1.5">
              <select data-aggfn="${i}" class="${sel}">${FUNCS.map(([f, l]) => `<option value="${f}" ${f === a.fn ? "selected" : ""}>${l}</option>`).join("")}</select>
              <span class="text-xs">の対象</span>
              <select data-aggcol="${i}" class="${sel}">${aggCols(a.fn).map((c) => `<option value="${c}" ${c === a.col ? "selected" : ""}>${c === "*" ? "*（すべての行）" : c}</option>`).join("")}</select>
              <button type="button" data-aggdel="${i}" class="text-xs text-rose-700 font-bold px-1">✕</button>
            </div>`).join("")}
          <button type="button" id="sb-add-agg" class="text-xs bg-white border border-sky-300 text-sky-900 font-bold px-2 py-1 rounded">＋ 集計を追加</button>`}`;

      const fromBody = `
        <select id="sb-table" class="${sel}">
          <option value="" ${st.table ? "" : "selected"}>（テーブルを選んでください）</option>
          ${TABLES.map((t) => `<option value="${t}" ${t === st.table ? "selected" : ""}>${t}　— ${TBL_JA[t] || ""}</option>`).join("")}
        </select>`;

      const whereBody = `
        ${st.where.map((w, i) => `<div class="flex flex-wrap items-center gap-1.5">
            <select data-wcol="${i}" class="${sel}">${cols.map((c) => `<option value="${c}" ${c === w.col ? "selected" : ""}>${c}</option>`).join("")}</select>
            <select data-wop="${i}" class="${sel}">${OPS.map(([o, l]) => `<option value="${o}" ${o === w.op ? "selected" : ""}>${l}</option>`).join("")}</select>
            ${/NULL/.test(w.op) ? "" : `<input data-wval="${i}" value="${esc(w.val)}" placeholder="${w.op === "LIKE" ? "例：%app%" : "値"}" class="${sel} w-32">`}
            <button type="button" data-wdel="${i}" class="text-xs text-rose-700 font-bold px-1">✕</button>
          </div>`).join("")}
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="sb-add-where" class="text-xs bg-white border border-amber-300 text-amber-900 font-bold px-2 py-1 rounded">＋ 条件を追加</button>
          ${st.where.length > 1 ? `<label class="text-xs">条件のつなぎ方：<select id="sb-joiner" class="${sel}"><option value="AND" ${st.joiner === "AND" ? "selected" : ""}>すべて満たす（AND）</option><option value="OR" ${st.joiner === "OR" ? "selected" : ""}>どれかを満たす（OR）</option></select></label>` : ""}
        </div>
        ${st.where.some((w) => w.op === "LIKE") ? `<div class="text-[11px] text-slate-600">LIKE の % は「何文字でも」。例：<code>%app%</code>＝app を含む、<code>2026-05%</code>＝2026-05 で始まる</div>` : ""}`;

      const missing = missingGroup();
      const groupBody = hasAgg()
        ? `<div class="text-[11px] text-slate-600">何ごとに集計する？（例：月ごと・回答方法ごと）</div><div>${colChecks(st.groupCols, "grp")}</div>
           ${missing.length ? `<div class="text-[11px] text-rose-700 font-bold">⚠️ SELECT で選んだ列（${missing.join("・")}）は、ここにも入れます。<button type="button" id="sb-fill-group" class="ml-1 bg-white border border-rose-300 text-rose-800 px-2 py-0.5 rounded">SELECTの列を入れる</button></div>` : ""}`
        : `<div class="text-[11px] text-slate-500">SELECT で「集計（件数・平均など）」を使うときに、ここで分け方を決めます。集計しないときは空のままでOK。</div>`;

      const orderBody = `
        <div class="flex flex-wrap items-center gap-1.5">
          <select id="sb-order" class="${sel}"><option value="">（並べ替えない）</option>${orderChoices().map((c) => `<option value="${c}" ${c === st.orderCol ? "selected" : ""}>${c}</option>`).join("")}</select>
          <select id="sb-dir" class="${sel}"><option value="ASC" ${st.orderDir === "ASC" ? "selected" : ""}>小さい順（ASC）</option><option value="DESC" ${st.orderDir === "DESC" ? "selected" : ""}>大きい順（DESC）</option></select>
          <label class="ml-2 text-xs">表示する行数（LIMIT） <input id="sb-limit" value="${esc(st.limit)}" placeholder="全部" class="${sel} w-16"></label>
        </div>`;

      const sqlHtml = buildLines(st, meta).map((l) => `<div style="border-left:4px solid ${COLORS[l.kw][3]};padding-left:8px">${esc(l.text)}</div>`).join("");
      const ready = st.table && selectDone();

      el.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start text-xs">
          <div class="lg:col-span-2 space-y-3 min-w-0">
            ${box("select", "SELECT：何を見る？", selectBody, { locked, now: cur === 2 })}
            ${box("from", "FROM：どのテーブルから？", fromBody, { now: cur === 1 })}
            ${box("where", "WHERE：どの行だけに絞る？（なくてもOK）", whereBody, { locked })}
            ${box("group", "GROUP BY：何ごとに集計する？（集計するときだけ）", groupBody, { locked, now: cur === 4 })}
            ${box("order", "ORDER BY / LIMIT：並べ方と行数（なくてもOK）", orderBody, { locked })}
            <div class="bg-slate-900 text-sky-100 rounded-xl p-3 font-mono text-[12px] leading-relaxed space-y-0.5 overflow-x-auto" id="sb-sql">${sqlHtml}</div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="sb-run" ${ready ? "" : "disabled"} class="bg-[#1677a8] hover:bg-[#125e85] disabled:opacity-40 text-white font-extrabold px-4 py-2 rounded-lg">▶ この SQL を実行</button>
              ${opts.onUse ? `<button type="button" id="sb-use" ${ready ? "" : "disabled"} class="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white font-extrabold px-3 py-2 rounded-lg">✏️ SQL欄に入れる</button>` : ""}
              <button type="button" id="sb-copy" ${ready ? "" : "disabled"} class="bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 text-slate-800 font-bold px-3 py-2 rounded-lg">📋 SQL をコピー</button>
              <button type="button" id="sb-reset" class="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-3 py-2 rounded-lg">リセット</button>
              <span id="sb-status" class="font-bold text-slate-700">${status}</span>
            </div>
            <div class="overflow-x-auto max-h-72 border border-slate-200 rounded-lg bg-white"><table id="sb-table-out" class="w-full text-xs text-left border-collapse [&_th]:bg-slate-800 [&_th]:text-white [&_th]:p-2 [&_th]:sticky [&_th]:top-0 [&_td]:p-2 [&_td]:border-b [&_td]:border-slate-200">${resultHtml}</table></div>
          </div>
          <aside class="lg:sticky lg:top-4 space-y-2" id="sb-guide">${guideHtml(cur, ready)}</aside>
        </div>`;
      wire();
    }

    function guideHtml(cur, ready) {
      const cols = colsOf();
      const step = (n, kw, title, state, body) => {
        const icon = state === "done" ? "✅" : state === "now" ? "👉" : "・";
        const cls = state === "now" ? "border-sky-500 bg-sky-50" : state === "done" ? "border-emerald-200 bg-emerald-50/60" : "border-slate-200 bg-white";
        return `<div class="border ${cls} rounded-xl p-2.5 space-y-1"><div class="font-extrabold text-slate-900">${icon} <span style="color:${COLORS[kw][3]}">${title}</span></div>${body ? `<div class="text-[11px] text-slate-700 leading-relaxed space-y-1">${body}</div>` : ""}</div>`;
      };
      const tableList = `<ul class="space-y-0.5">${TABLES.map((t) => `<li><code class="font-bold">${t}</code>：${TBL_JA[t]}</li>`).join("")}</ul>`;
      const colList = `<ul class="space-y-0.5 max-h-40 overflow-y-auto">${cols.map((c) => `<li><code class="font-bold">${c}</code> <span class="text-slate-500">${COL_JA[c] || ""}</span></li>`).join("")}</ul>`;
      const s1 = st.table ? "done" : "now";
      const s2 = !st.table ? "todo" : selectDone() ? "done" : "now";
      const done2 = st.table && selectDone();
      const s4 = !hasAgg() ? "todo" : missingGroup().length ? "now" : "done";
      const optional = done2 && cur === 0;
      return `
        <div class="font-extrabold text-slate-900 text-sm">🧭 ヒントガイド</div>
        <div class="text-[11px] text-slate-500">この順番に作っていきます（SQL に書く順番とは少し違います）。</div>
        ${step(1, "from", "STEP 1　FROM：まず、どのテーブルを見るか選ぼう", s1, st.table ? `<code class="font-bold">${st.table}</code> を選びました。` : `左の <b>FROM</b> のコンボボックスで、データのあるテーブルを選びます。<div class="pt-1">${tableList}</div>`)}
        ${step(2, "select", "STEP 2　SELECT：次に、見たい列を選ぼう", s2, s2 === "now" ? `<b>SELECT</b> で列にチェックします。全部見るなら「すべての列（*）」。件数や平均を出したいときは「＋集計を追加」。<div class="pt-1 text-slate-500">${esc(st.table)} の列：</div>${colList}` : s2 === "done" ? "選びました。" : "（STEP 1 のあとで）")}
        ${step(3, "where", "STEP 3　WHERE：絞り込む？（任意）", optional ? "todo" : "todo", optional || s2 === "done" ? "特定の月・回答方法だけを見たいときは「＋条件を追加」。全部見るならとばしてOK。例：<code>date</code> を含む <code>2026-06%</code>（LIKE）。" : "")}
        ${step(4, "group", "STEP 4　GROUP BY：何ごとに集計する？", s4, s4 === "now" ? "SELECT で列と集計を一緒に選んだので、<b>列は GROUP BY にも入れます</b>。「SELECTの列を入れる」で自動で入ります。" : hasAgg() ? "分け方が決まりました。" : "集計（件数・平均）を使うときだけ。例：月ごとの平均 → <code>substr(date,1,7)</code> は SQL 欄で書き足します。")}
        ${step(5, "order", "STEP 5　ORDER BY / LIMIT：並べ方（任意）", "todo", optional ? "大きい順・小さい順、上位○件に絞りたいときに。" : "")}
        <div class="border ${ready ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-white"} rounded-xl p-2.5 text-[11px] font-bold ${ready ? "text-emerald-900" : "text-slate-500"}">${ready ? "✨ SQL ができました。「▶ この SQL を実行」で結果を見よう。「SQL欄に入れる」で、書き足せます。" : "FROM と SELECT がそろうと、実行できます。"}</div>`;
    }

    function refreshSql() {
      const ready = st.table && selectDone();
      el.querySelector("#sb-sql").innerHTML = buildLines(st, meta).map((l) => `<div style="border-left:4px solid ${COLORS[l.kw][3]};padding-left:8px">${esc(l.text)}</div>`).join("");
      ["#sb-run", "#sb-use", "#sb-copy"].forEach((s) => { const b = el.querySelector(s); if (b) b.disabled = !ready; });
    }
    const toggle = (arr, v, on) => { const i = arr.indexOf(v); if (on && i < 0) arr.push(v); if (!on && i >= 0) arr.splice(i, 1); };
    const keepOrder = () => { if (st.orderCol && !orderChoices().includes(st.orderCol)) st.orderCol = ""; };

    function wire() {
      const q = (s) => el.querySelectorAll(s);
      el.querySelector("#sb-table").addEventListener("change", (e) => {
        const keep = { joiner: st.joiner };
        Object.assign(st, defaultState(e.target.value), keep);
        resultHtml = ""; status = ""; render();
      });
      const star = el.querySelector("#sb-star");
      if (star) star.addEventListener("change", () => { st.star = star.checked; if (st.star) { st.cols = []; st.aggs = []; st.groupCols = []; } keepOrder(); render(); });
      q("[data-col]").forEach((c) => c.addEventListener("change", () => { toggle(st.cols, c.dataset.col, c.checked); st.cols = colsOf().filter((x) => st.cols.includes(x)); keepOrder(); render(); }));
      q("[data-grp]").forEach((c) => c.addEventListener("change", () => { toggle(st.groupCols, c.dataset.grp, c.checked); st.groupCols = colsOf().filter((x) => st.groupCols.includes(x)); keepOrder(); render(); }));
      const fill = el.querySelector("#sb-fill-group");
      if (fill) fill.addEventListener("click", () => { st.cols.forEach((c) => { if (!st.groupCols.includes(c)) st.groupCols.push(c); }); render(); });
      q("[data-aggfn]").forEach((s) => s.addEventListener("change", () => {
        const a = st.aggs[Number(s.dataset.aggfn)]; a.fn = s.value;
        if (!aggCols(a.fn).includes(a.col)) a.col = aggCols(a.fn)[0];
        keepOrder(); render();
      }));
      q("[data-aggcol]").forEach((s) => s.addEventListener("change", () => { st.aggs[Number(s.dataset.aggcol)].col = s.value; keepOrder(); render(); }));
      q("[data-aggdel]").forEach((b) => b.addEventListener("click", () => { st.aggs.splice(Number(b.dataset.aggdel), 1); if (!st.aggs.length) st.groupCols = []; keepOrder(); render(); }));
      const addAgg = el.querySelector("#sb-add-agg");
      if (addAgg) addAgg.addEventListener("click", () => { st.aggs.push(st.aggs.length ? { fn: "AVG", col: aggCols("AVG")[0] } : { fn: "COUNT", col: "*" }); render(); });
      el.querySelector("#sb-add-where").addEventListener("click", () => { st.where.push({ col: colsOf()[0], op: "=", val: "" }); render(); });
      q("[data-wcol]").forEach((s) => s.addEventListener("change", () => { st.where[Number(s.dataset.wcol)].col = s.value; refreshSql(); }));
      q("[data-wop]").forEach((s) => s.addEventListener("change", () => { st.where[Number(s.dataset.wop)].op = s.value; render(); }));
      q("[data-wval]").forEach((s) => s.addEventListener("input", () => { st.where[Number(s.dataset.wval)].val = s.value; refreshSql(); }));
      q("[data-wdel]").forEach((b) => b.addEventListener("click", () => { st.where.splice(Number(b.dataset.wdel), 1); render(); }));
      const j = el.querySelector("#sb-joiner");
      if (j) j.addEventListener("change", () => { st.joiner = j.value; refreshSql(); });
      el.querySelector("#sb-order").addEventListener("change", (e) => { st.orderCol = e.target.value; refreshSql(); });
      el.querySelector("#sb-dir").addEventListener("change", (e) => { st.orderDir = e.target.value; refreshSql(); });
      el.querySelector("#sb-limit").addEventListener("input", (e) => { st.limit = e.target.value; refreshSql(); });
      el.querySelector("#sb-reset").addEventListener("click", () => { Object.assign(st, defaultState("")); resultHtml = ""; status = ""; render(); });
      el.querySelector("#sb-copy").addEventListener("click", async () => {
        const text = toSql(buildLines(st, meta));
        try { await navigator.clipboard.writeText(text); } catch (e) {
          const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        el.querySelector("#sb-status").textContent = "✓ SQL をコピーしました";
      });
      const useBtn = el.querySelector("#sb-use");
      if (useBtn) useBtn.addEventListener("click", () => opts.onUse(toSql(buildLines(st, meta))));
      el.querySelector("#sb-run").addEventListener("click", () => {
        const res = api.run(ctx.db, toSql(buildLines(st, meta)));
        if (!res.ok) { status = `⚠️ ${res.hint}`; resultHtml = ""; }
        else {
          const last = res.results[res.results.length - 1];
          status = last ? `✅ ${last.values.length.toLocaleString()} 行` : "✅ 実行しました";
          resultHtml = last ? api.toTableHTML(last, 200) : "";
        }
        el.querySelector("#sb-status").textContent = status;
        el.querySelector("#sb-table-out").innerHTML = resultHtml;
      });
    }
    render();
  }

  const apiOut = { buildLines, toSql, literal, defaultState, mount };
  if (typeof module !== "undefined" && module.exports) module.exports = apiOut;
  else root.SqlBuilder = apiOut;
})(this);
