/* SQL をクリックでつくる（A5:SQL Mk-2 の「SQL作成」のような画面）。
   表と列を選び、絞り込み・集計・並べ替えを足すと、SQL が自動で組み立てられる。実行もできる。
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

  const isNum = (t) => /INT|REAL|NUM|FLOA|DOUB/i.test(t || "");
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
    const inner = `${a.fn}(${a.fn === "COUNT" ? a.col : a.col})`;
    return a.fn === "AVG" ? `ROUND(${inner}, 2) AS ${aggAlias(a)}` : `${inner} AS ${aggAlias(a)}`;
  };

  /** state から SQL を作る。戻り値は [{kw, text}] の行の配列（キーワード別に色分けするため）。 */
  function buildLines(st, meta) {
    const types = {};
    (meta[st.table] || []).forEach((c) => { types[c.name] = c.type; });
    const lines = [];
    let selectList;
    if (st.mode === "agg") {
      const parts = [...st.groupCols, ...st.aggs.map(aggExpr)];
      selectList = parts.length ? parts.join(", ") : "COUNT(*) AS count";
    } else {
      selectList = st.cols.length ? st.cols.join(", ") : "*";
    }
    lines.push({ kw: "select", text: `SELECT ${selectList}` });
    lines.push({ kw: "from", text: `FROM ${st.table}` });
    const conds = st.where
      .filter((w) => w.col)
      .map((w) => (/NULL/.test(w.op) ? `${w.col} ${w.op}` : `${w.col} ${w.op} ${literal(w.val, types[w.col], w.op)}`));
    if (conds.length) lines.push({ kw: "where", text: `WHERE ${conds.join(` ${st.joiner} `)}` });
    if (st.mode === "agg" && st.groupCols.length) lines.push({ kw: "group", text: `GROUP BY ${st.groupCols.join(", ")}` });
    if (st.orderCol) lines.push({ kw: "order", text: `ORDER BY ${st.orderCol} ${st.orderDir}` });
    if (String(st.limit).trim() !== "" && Number(st.limit) > 0) lines.push({ kw: "limit", text: `LIMIT ${Math.floor(Number(st.limit))}` });
    lines[lines.length - 1].text += ";";
    return lines;
  }
  const toSql = (lines) => lines.map((l) => l.text).join("\n");

  function defaultState(table) {
    return { table, mode: "detail", cols: [], groupCols: [], aggs: [{ fn: "COUNT", col: "*" }], where: [], joiner: "AND", orderCol: "", orderDir: "ASC", limit: "20" };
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

  /** el: 描く場所。ctx: { db }（ParkSQL.open の結果）、api: ParkSQL */
  function mount(el, ctx, api, opts) {
    opts = opts || {};
    const TABLES = ["wait_times", "survey", "daily_ops", "students", "club"];
    const meta = {};
    TABLES.forEach((t) => {
      const r = ctx.db.exec(`PRAGMA table_info("${t}")`)[0];
      meta[t] = r ? r.values.map((v) => ({ name: v[1], type: v[2] })) : [];
    });
    const st = defaultState("survey");
    let resultHtml = "";
    let status = "";

    const colsOf = () => meta[st.table].map((c) => c.name);
    const orderChoices = () => (st.mode === "agg" ? [...st.groupCols, ...st.aggs.map(aggAlias)] : colsOf());
    const colOptions = (cur, withStar) => `${withStar ? `<option value="*" ${cur === "*" ? "selected" : ""}>*（すべての行）</option>` : ""}${colsOf().map((c) => `<option value="${c}" ${c === cur ? "selected" : ""}>${c}</option>`).join("")}`;
    const sel = "border border-slate-300 rounded px-2 py-1 bg-white text-xs";
    const panel = (kw, title, body) => {
      const [bg, bd, tx] = COLORS[kw];
      return `<div class="${bg} border ${bd} rounded-xl p-3 space-y-2"><div class="font-extrabold ${tx} text-xs">${title}</div>${body}</div>`;
    };

    function render() {
      const lines = buildLines(st, meta);
      const colChecks = (arr, name) => colsOf().map((c) => `<label class="inline-flex items-center gap-1 mr-3 mb-1 text-xs"><input type="checkbox" data-${name}="${c}" ${arr.includes(c) ? "checked" : ""}> ${c}</label>`).join("");
      let selectBody;
      if (st.mode === "agg") {
        selectBody = `
          <div class="text-[11px] text-slate-600">グループ分けする列（これごとに集計します。何も選ばなければ全体で1行）</div>
          <div>${colChecks(st.groupCols, "grp")}</div>
          <div class="text-[11px] text-slate-600">集計の中身</div>
          ${st.aggs.map((a, i) => `<div class="flex flex-wrap items-center gap-1.5">
              <select data-aggfn="${i}" class="${sel}">${FUNCS.map(([f, l]) => `<option value="${f}" ${f === a.fn ? "selected" : ""}>${l}</option>`).join("")}</select>
              <span class="text-xs">の対象</span>
              <select data-aggcol="${i}" class="${sel}">${colOptions(a.col, a.fn === "COUNT")}</select>
              <button type="button" data-aggdel="${i}" class="text-xs text-rose-700 font-bold px-1">✕</button>
            </div>`).join("")}
          <button type="button" id="sb-add-agg" class="text-xs bg-white border border-sky-300 text-sky-900 font-bold px-2 py-1 rounded">＋ 集計を追加</button>`;
      } else {
        selectBody = `<div class="text-[11px] text-slate-600">見たい列にチェック（何も選ばなければ、すべての列）</div><div>${colChecks(st.cols, "col")}</div>`;
      }
      const whereBody = `
        ${st.where.map((w, i) => `<div class="flex flex-wrap items-center gap-1.5">
            <select data-wcol="${i}" class="${sel}">${colOptions(w.col)}</select>
            <select data-wop="${i}" class="${sel}">${OPS.map(([o, l]) => `<option value="${o}" ${o === w.op ? "selected" : ""}>${l}</option>`).join("")}</select>
            ${/NULL/.test(w.op) ? "" : `<input data-wval="${i}" value="${esc(w.val)}" placeholder="${w.op === "LIKE" ? "例：%app%" : "値"}" class="${sel} w-32">`}
            <button type="button" data-wdel="${i}" class="text-xs text-rose-700 font-bold px-1">✕</button>
          </div>`).join("")}
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="sb-add-where" class="text-xs bg-white border border-amber-300 text-amber-900 font-bold px-2 py-1 rounded">＋ 条件を追加</button>
          ${st.where.length > 1 ? `<label class="text-xs">条件のつなぎ方：<select id="sb-joiner" class="${sel}"><option value="AND" ${st.joiner === "AND" ? "selected" : ""}>すべて満たす（AND）</option><option value="OR" ${st.joiner === "OR" ? "selected" : ""}>どれかを満たす（OR）</option></select></label>` : ""}
        </div>
        ${st.where.some((w) => w.op === "LIKE") ? `<div class="text-[11px] text-slate-600">LIKE の % は「何文字でも」。例：<code>%app%</code>＝app を含む、<code>2026-05%</code>＝2026-05 で始まる</div>` : ""}`;
      const sqlHtml = lines.map((l) => `<div style="border-left:4px solid ${COLORS[l.kw][3]};padding-left:8px">${esc(l.text)}</div>`).join("");

      el.innerHTML = `
        <div class="space-y-3 text-xs">
          <p class="text-slate-600 leading-relaxed">表や列を選んで、絞り込み・集計・並べ替えを足すと、<strong>SQL が自動でできあがります</strong>。できた SQL は、そのまま実行したり、${opts.onUse ? "下の「SQL欄に入れる」で、自分で書き足せる状態にしたりできます" : "コピーして SQL Lab や A5:SQL Mk-2 に貼り付けたりできます"}。</p>
          <div class="flex flex-wrap items-center gap-3">
            <label class="font-bold">① どの表を見る？
              <select id="sb-table" class="${sel} ml-1">${TABLES.map((t) => `<option value="${t}" ${t === st.table ? "selected" : ""}>${t}</option>`).join("")}</select>
            </label>
            <span class="font-bold">② 見かた：</span>
            <label><input type="radio" name="sb-mode" value="detail" ${st.mode === "detail" ? "checked" : ""}> 1行ずつ見る</label>
            <label><input type="radio" name="sb-mode" value="agg" ${st.mode === "agg" ? "checked" : ""}> 集計する（平均・件数など）</label>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
            ${panel("select", "SELECT：何を見る？", selectBody)}
            ${panel("where", "WHERE：どの行だけに絞る？", whereBody)}
            ${panel("order", "ORDER BY / LIMIT：並べ方と行数", `
              <div class="flex flex-wrap items-center gap-1.5">
                <select id="sb-order" class="${sel}"><option value="">（並べ替えない）</option>${orderChoices().map((c) => `<option value="${c}" ${c === st.orderCol ? "selected" : ""}>${c}</option>`).join("")}</select>
                <select id="sb-dir" class="${sel}"><option value="ASC" ${st.orderDir === "ASC" ? "selected" : ""}>小さい順（ASC）</option><option value="DESC" ${st.orderDir === "DESC" ? "selected" : ""}>大きい順（DESC）</option></select>
                <label class="ml-2">表示する行数 <input id="sb-limit" value="${esc(st.limit)}" class="${sel} w-16"></label>
              </div>`)}
            <div class="bg-slate-900 text-sky-100 rounded-xl p-3 font-mono text-[12px] leading-relaxed space-y-0.5 overflow-x-auto" id="sb-sql">${sqlHtml}</div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="sb-run" class="bg-[#1677a8] hover:bg-[#125e85] text-white font-extrabold px-4 py-2 rounded-lg">▶ この SQL を実行</button>
            ${opts.onUse ? `<button type="button" id="sb-use" class="bg-violet-600 hover:bg-violet-500 text-white font-extrabold px-3 py-2 rounded-lg">✏️ SQL欄に入れる</button>` : ""}
            <button type="button" id="sb-copy" class="bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold px-3 py-2 rounded-lg">📋 SQL をコピー</button>
            <button type="button" id="sb-reset" class="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-3 py-2 rounded-lg">リセット</button>
            <span id="sb-status" class="font-bold text-slate-700">${status}</span>
          </div>
          <div class="overflow-x-auto max-h-72 border border-slate-200 rounded-lg bg-white"><table id="sb-table-out" class="w-full text-xs text-left border-collapse [&_th]:bg-slate-800 [&_th]:text-white [&_th]:p-2 [&_th]:sticky [&_th]:top-0 [&_td]:p-2 [&_td]:border-b [&_td]:border-slate-200">${resultHtml}</table></div>
        </div>`;
      wire();
    }

    function refreshSql() {
      el.querySelector("#sb-sql").innerHTML = buildLines(st, meta).map((l) => `<div style="border-left:4px solid ${COLORS[l.kw][3]};padding-left:8px">${esc(l.text)}</div>`).join("");
    }
    const toggle = (arr, v, on) => { const i = arr.indexOf(v); if (on && i < 0) arr.push(v); if (!on && i >= 0) arr.splice(i, 1); };

    function wire() {
      const q = (s) => el.querySelectorAll(s);
      el.querySelector("#sb-table").addEventListener("change", (e) => {
        const keep = { mode: st.mode, joiner: st.joiner };
        Object.assign(st, defaultState(e.target.value), keep);
        resultHtml = ""; status = ""; render();
      });
      q('input[name="sb-mode"]').forEach((r) => r.addEventListener("change", () => { st.mode = r.value; st.orderCol = ""; render(); }));
      q("[data-col]").forEach((c) => c.addEventListener("change", () => { toggle(st.cols, c.dataset.col, c.checked); st.cols = colsOf().filter((x) => st.cols.includes(x)); refreshSql(); }));
      q("[data-grp]").forEach((c) => c.addEventListener("change", () => { toggle(st.groupCols, c.dataset.grp, c.checked); st.groupCols = colsOf().filter((x) => st.groupCols.includes(x)); st.orderCol = ""; render(); }));
      q("[data-aggfn]").forEach((s) => s.addEventListener("change", () => {
        const a = st.aggs[Number(s.dataset.aggfn)]; a.fn = s.value;
        if (a.fn !== "COUNT" && a.col === "*") a.col = colsOf().find((c) => isNum((meta[st.table].find((m) => m.name === c) || {}).type)) || colsOf()[0];
        st.orderCol = ""; render();
      }));
      q("[data-aggcol]").forEach((s) => s.addEventListener("change", () => { st.aggs[Number(s.dataset.aggcol)].col = s.value; st.orderCol = ""; render(); }));
      q("[data-aggdel]").forEach((b) => b.addEventListener("click", () => { st.aggs.splice(Number(b.dataset.aggdel), 1); st.orderCol = ""; render(); }));
      const addAgg = el.querySelector("#sb-add-agg");
      if (addAgg) addAgg.addEventListener("click", () => {
        const numCol = colsOf().find((c) => isNum((meta[st.table].find((m) => m.name === c) || {}).type)) || colsOf()[0];
        st.aggs.push({ fn: "AVG", col: numCol }); render();
      });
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
      el.querySelector("#sb-reset").addEventListener("click", () => { Object.assign(st, defaultState(st.table)); resultHtml = ""; status = ""; render(); });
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
