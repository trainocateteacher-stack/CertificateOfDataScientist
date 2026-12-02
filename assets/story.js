/* 受講者サイト ストーリー演出・プロローグ・登場人物アイコン・渡された資料カード
   外部画像やCDNに依存しない軽量SVGで完結させ、1日研修のテンポを損なわず「案件体験」を補強する。 */
(function (global) {
  "use strict";

  // テーマパーク キービジュアル（フラット＆モダンなネイビー／スカイ／オレンジ配色）
  const HERO_SVG = `
  <svg viewBox="0 0 960 220" class="w-full h-36 sm:h-48 object-cover block" role="img" aria-label="テーマパークの風景イラスト" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f2942"/>
        <stop offset="55%" stop-color="#166088"/>
        <stop offset="100%" stop-color="#3898c8"/>
      </linearGradient>
      <linearGradient id="pk-sun" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde68a"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <rect width="960" height="220" fill="url(#pk-sky)"/>
    <!-- 太陽とやわらかい雲 -->
    <circle cx="820" cy="54" r="28" fill="url(#pk-sun)" opacity="0.92"/>
    <circle cx="820" cy="54" r="42" fill="#fde68a" opacity="0.16"/>
    <g fill="#ffffff" opacity="0.16">
      <ellipse cx="160" cy="52" rx="48" ry="14"/>
      <ellipse cx="192" cy="46" rx="30" ry="11"/>
      <ellipse cx="520" cy="38" rx="58" ry="13"/>
      <ellipse cx="558" cy="34" rx="28" ry="10"/>
      <ellipse cx="720" cy="72" rx="40" ry="11"/>
    </g>
    <!-- 遠景の丘 -->
    <path d="M0 190 Q180 148 360 176 T720 164 T960 180 L960 220 L0 220 Z" fill="#133b5c" opacity="0.75"/>
    <!-- ジェットコースター（左〜中央） -->
    <path d="M20 195 Q95 95 165 160 T315 110 T465 182" fill="none" stroke="#f8fafc" stroke-width="3.5" opacity="0.85"/>
    <path d="M20 202 Q95 102 165 167 T315 117 T465 189" fill="none" stroke="#93c5fd" stroke-width="1.5" opacity="0.65"/>
    <g stroke="#cbd5e1" stroke-width="1.5" opacity="0.45">
      <line x1="95" y1="130" x2="95" y2="195"/>
      <line x1="165" y1="162" x2="165" y2="195"/>
      <line x1="240" y1="134" x2="240" y2="195"/>
      <line x1="315" y1="112" x2="315" y2="195"/>
      <line x1="390" y1="148" x2="390" y2="195"/>
    </g>
    <!-- お城シルエット（中央） -->
    <g fill="#0f2942" opacity="0.92">
      <rect x="442" y="128" width="96" height="68" rx="2"/>
      <rect x="454" y="100" width="24" height="32"/>
      <rect x="502" y="100" width="24" height="32"/>
      <rect x="476" y="76" width="28" height="56"/>
      <polygon points="452,100 466,74 480,100" fill="#ed6b27"/>
      <polygon points="500,100 514,74 528,100" fill="#ed6b27"/>
      <polygon points="472,76 490,40 508,76" fill="#f97316"/>
      <!-- 門のアーチ -->
      <path d="M478 196 L478 166 A12 12 0 0 1 502 166 L502 196 Z" fill="#38bdf8" opacity="0.55"/>
    </g>
    <!-- 観覧車（右） -->
    <g transform="translate(680,118)">
      <line x1="0" y1="0" x2="-34" y2="78" stroke="#e2e8f0" stroke-width="3.5"/>
      <line x1="0" y1="0" x2="34" y2="78" stroke="#e2e8f0" stroke-width="3.5"/>
      <circle cx="0" cy="0" r="56" fill="none" stroke="#f8fafc" stroke-width="3"/>
      <circle cx="0" cy="0" r="38" fill="none" stroke="#bae6fd" stroke-width="1.4" opacity="0.7"/>
      <g stroke="#e0f2fe" stroke-width="1.2" opacity="0.7">
        <line x1="-56" y1="0" x2="56" y2="0"/>
        <line x1="0" y1="-56" x2="0" y2="56"/>
        <line x1="-40" y1="-40" x2="40" y2="40"/>
        <line x1="-40" y1="40" x2="40" y2="-40"/>
      </g>
      <!-- ゴンドラ -->
      <g fill="#f59e0b">
        <rect x="-5" y="-61" width="10" height="8" rx="2"/>
        <rect x="-5" y="53" width="10" height="8" rx="2"/>
        <rect x="51" y="-4" width="10" height="8" rx="2"/>
        <rect x="-61" y="-4" width="10" height="8" rx="2"/>
        <rect x="35" y="-44" width="10" height="8" rx="2" fill="#38bdf8"/>
        <rect x="-45" y="-44" width="10" height="8" rx="2" fill="#38bdf8"/>
        <rect x="35" y="36" width="10" height="8" rx="2" fill="#38bdf8"/>
        <rect x="-45" y="36" width="10" height="8" rx="2" fill="#38bdf8"/>
      </g>
      <circle cx="0" cy="0" r="6" fill="#ed6b27"/>
    </g>
    <!-- メリーゴーランド風テント（右端） -->
    <g transform="translate(812,146)">
      <polygon points="0,16 44,-8 88,16" fill="#ed6b27"/>
      <polygon points="14,16 44,-8 74,16" fill="#fde68a" opacity="0.85"/>
      <polygon points="28,16 44,-8 60,16" fill="#ed6b27"/>
      <rect x="8" y="16" width="72" height="34" fill="#f8fafc" opacity="0.9"/>
      <rect x="18" y="22" width="10" height="28" fill="#1677a8" opacity="0.35"/>
      <rect x="39" y="22" width="10" height="28" fill="#1677a8" opacity="0.35"/>
      <rect x="60" y="22" width="10" height="28" fill="#1677a8" opacity="0.35"/>
    </g>
    <!-- 手前の園路 -->
    <rect y="192" width="960" height="28" fill="#0f2942"/>
    <line x1="0" y1="192" x2="960" y2="192" stroke="#38bdf8" stroke-width="2" opacity="0.5"/>
  </svg>`;

  // 登場人物マスタ（丸アイコンSVG＋配色＋肩書き）
  const CHARACTERS = {
    "運営部長": {
      name: "運営部長",
      role: "依頼主・パーク運営責任者",
      desc: "パーク全体の運営を統括。現場感覚から課題感を投げかけ、夕方に最終報告を受ける。",
      bg: "bg-amber-50",
      border: "border-amber-300",
      badge: "bg-amber-200 text-amber-950",
      accent: "#b45309",
      avatar: `<svg viewBox="0 0 64 64" class="w-full h-full" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#1e3a5f"/>
        <path d="M12 62 C14 47 22 43 32 43 C42 43 50 47 52 62 Z" fill="#0f172a"/>
        <polygon points="27,43 32,55 37,43" fill="#ffffff"/>
        <polygon points="30,45 32,56 34,45" fill="#ed6b27"/>
        <circle cx="32" cy="27" r="12" fill="#fed7aa"/>
        <path d="M20 25 C20 15 44 15 44 25 C41 20 23 20 20 25 Z" fill="#334155"/>
        <circle cx="27.5" cy="27.5" r="1.5" fill="#1e293b"/>
        <circle cx="36.5" cy="27.5" r="1.5" fill="#1e293b"/>
        <path d="M28 33 Q32 35.5 36 33" fill="none" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
    },
    "先輩データサイエンティスト": {
      name: "先輩データサイエンティスト",
      role: "分析チームのメンター",
      desc: "データの偏り・欠損・誤差に気づくヒントをくれる頼れる先輩。",
      bg: "bg-sky-50",
      border: "border-sky-300",
      badge: "bg-sky-200 text-sky-950",
      accent: "#0369a1",
      avatar: `<svg viewBox="0 0 64 64" class="w-full h-full" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#0e7490"/>
        <path d="M12 62 C14 47 22 43 32 43 C42 43 50 47 52 62 Z" fill="#164e63"/>
        <path d="M26 43 L32 51 L38 43" fill="#e0f2fe"/>
        <circle cx="32" cy="27" r="12" fill="#fde68a"/>
        <path d="M19 27 C19 13 45 13 45 27 C42 19 22 19 19 27 Z" fill="#1e293b"/>
        <rect x="23" y="24.5" width="7.5" height="5" rx="2" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="33.5" y="24.5" width="7.5" height="5" rx="2" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="30.5" y1="27" x2="33.5" y2="27" stroke="#0f172a" stroke-width="1.4"/>
        <path d="M28.5 33.5 Q32 36 35.5 33.5" fill="none" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
    },
    "マーケティング課": {
      name: "マーケティング課",
      role: "アンケート設計・運用担当",
      desc: "退園時アンケートを作成・回収。次回調査の設計を相談してくる。",
      bg: "bg-orange-50",
      border: "border-orange-300",
      badge: "bg-orange-200 text-orange-950",
      accent: "#c2410c",
      avatar: `<svg viewBox="0 0 64 64" class="w-full h-full" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#ea580c"/>
        <path d="M12 62 C14 47 22 43 32 43 C42 43 50 47 52 62 Z" fill="#fff7ed"/>
        <path d="M19 31 C19 14 45 14 45 31 L45 37 C42 35 40 31 40 27 L24 27 C24 31 22 35 19 37 Z" fill="#431407"/>
        <circle cx="32" cy="28" r="11.5" fill="#fed7aa"/>
        <path d="M21 24 C24 17 40 17 43 24 C38 20 26 20 21 24 Z" fill="#431407"/>
        <circle cx="27.5" cy="28.5" r="1.5" fill="#1e293b"/>
        <circle cx="36.5" cy="28.5" r="1.5" fill="#1e293b"/>
        <path d="M28 34 Q32 37 36 34" fill="none" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>
      </svg>`
    },
    "情報システム課": {
      name: "情報システム課",
      role: "データ提供・システム運用担当",
      desc: "元データの提供や、不満予測モデルの相談を持ちかけてくる。",
      bg: "bg-indigo-50",
      border: "border-indigo-300",
      badge: "bg-indigo-200 text-indigo-950",
      accent: "#4338ca",
      avatar: `<svg viewBox="0 0 64 64" class="w-full h-full" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#4338ca"/>
        <path d="M12 62 C14 47 22 43 32 43 C42 43 50 47 52 62 Z" fill="#1e1b4b"/>
        <circle cx="32" cy="27" r="12" fill="#fed7aa"/>
        <path d="M20 25 C20 15 44 15 44 25 L42 22 L22 22 Z" fill="#0f172a"/>
        <!-- ヘッドセット風 -->
        <path d="M19 27 A13 13 0 0 1 45 27" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
        <rect x="17" y="25" width="4" height="8" rx="2" fill="#38bdf8"/>
        <rect x="43" y="25" width="4" height="8" rx="2" fill="#38bdf8"/>
        <circle cx="27.5" cy="27.5" r="1.5" fill="#1e293b"/>
        <circle cx="36.5" cy="27.5" r="1.5" fill="#1e293b"/>
        <path d="M29 33.5 L35 33.5" stroke="#9a3412" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
    }
  };

  // 各モジュールの場面ラベル・資料カード定義
  const SCENE_META = {
    m1: { scene: "キックオフ会議", handout: null },
    m2: { scene: "会議資料の共有", handout: "m2_director_chart" },
    m3: { scene: "元データの受領", handout: "m3_raw_file" },
    m4: { scene: "分析前の認識合わせ", handout: null },
    m5: { scene: "設問レビュー", handout: "m5_survey_sheet" },
    m6: { scene: "データ探索ミーティング", handout: null },
    m7: { scene: "前処理レビュー", handout: null },
    m8: { scene: "統計チェック", handout: "m8_sample_drop" },
    m9: { scene: "AI企画の相談", handout: "m9_feature_list" },
    m10: { scene: "運用ミーティング", handout: null },
    m11: { scene: "次回調査の設計", handout: null },
    m12: { scene: "最終報告会", handout: "m12_agenda" }
  };

  function getChar(fromName) {
    return CHARACTERS[fromName] || CHARACTERS["運営部長"];
  }

  // 渡された資料カードを描画（やりすぎず、実務の「手元の紙・ファイル」感を出す）
  function renderHandout(type, park) {
    if (!type) return "";

    if (type === "m2_director_chart") {
      let barsHtml = `<div class="text-[11px] text-slate-500 py-8 text-center">データを読み込み中…</div>`;
      let corrHtml = `<div class="text-[11px] text-slate-500 py-8 text-center">データを読み込み中…</div>`;
      if (park && park.survey_raw && global.ParkData) {
        const monthly = ["04", "05", "06"].map((mm) => ({
          label: `${Number(mm)}月`,
          val: global.ParkData.mean(
            park.survey_raw.filter((r) => r.date.startsWith(`2026-${mm}`)).map((r) => r.overall_sat)
          )
        }));
        const minV = 3.4, maxV = 4.2;
        const ticks = [4.2, 4.0, 3.8, 3.6, 3.4];
        barsHtml = `
          <div class="bg-slate-50 rounded-lg border border-slate-200 p-3">
            <div class="flex items-center justify-between gap-1 mb-2">
              <span class="text-[11px] font-extrabold text-slate-800">① 月別 総合満足度推移</span>
              <span class="text-[10px] font-bold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded">縦軸 3.4〜4.2</span>
            </div>
            <div class="flex gap-2 h-56">
              <!-- 縦軸目盛り（3.4〜4.2） -->
              <div class="flex flex-col justify-between text-[10px] font-mono font-bold text-slate-400 py-1 pr-1.5 border-r border-slate-300 text-right shrink-0">
                ${ticks.map((t) => `<span>${t.toFixed(1)}</span>`).join("")}
              </div>
              <!-- 棒グラフ本体 -->
              <div class="relative flex-1 flex items-end justify-around gap-3 px-2 pt-4 pb-1">
                <div class="pointer-events-none absolute inset-x-0 inset-y-1 flex flex-col justify-between">
                  ${ticks.map(() => `<div class="border-t border-dashed border-slate-200 w-full"></div>`).join("")}
                </div>
                ${monthly.map((d) => {
                  const pct = Math.max(8, Math.min(100, Math.round(((d.val - minV) / (maxV - minV)) * 100)));
                  return `<div class="relative z-10 flex flex-col items-center justify-end h-full w-14">
                    <span class="text-xs font-extrabold text-rose-700 mb-1 bg-white/85 px-1.5 rounded">${global.ParkData.fmt(d.val, 2)}</span>
                    <div class="w-11 bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-md shadow-xs" style="height:${pct}%"></div>
                  </div>`;
                }).join("")}
              </div>
            </div>
            <div class="flex justify-around pl-9 pr-2 pt-1.5 text-xs font-extrabold text-slate-700">
              ${monthly.map((d) => `<span class="w-14 text-center">${d.label}</span>`).join("")}
            </div>
          </div>`;
      }
      if (park && park.daily_ops && park.wait_times_clean && global.ParkData) {
        const P = global.ParkData;
        const daily26 = park.daily_ops.filter((d) => d.year === 2026);
        const okWait = park.wait_times_clean.filter((r) => r.downtime_flag === 0);
        const waitByDate = new Map([...P.groupBy(okWait, (r) => r.date)].map(([k, v]) => [k, P.mean(v.map((r) => r.wait_time_min))]));
        const pts = daily26.map((d) => ({ food: d.food_sales_yen_total, wait: waitByDate.get(d.date) })).filter((p) => Number.isFinite(p.food) && Number.isFinite(p.wait));
        const fx = pts.map((p) => p.food), wy = pts.map((p) => p.wait);
        const rAll = P.pearson(fx, wy);
        const xMin = Math.min(...fx), xMax = Math.max(...fx), yMin = Math.min(...wy), yMax = Math.max(...wy);
        const dots = pts.map((p) => {
          const cx = 26 + ((p.food - xMin) / (xMax - xMin || 1)) * 224;
          const cy = 136 - ((p.wait - yMin) / (yMax - yMin || 1)) * 120;
          return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="#e11d48" opacity="0.78"/>`;
        }).join("");
        corrHtml = `
          <div class="bg-slate-50 rounded-lg border border-slate-200 p-3 flex flex-col justify-between gap-2">
            <div>
              <div class="flex items-center justify-between gap-1 mb-2">
                <span class="text-[11px] font-extrabold text-slate-800">② 売店売上 × 平均待ち時間</span>
                <span class="text-[10px] font-extrabold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded">相関係数 r = ${P.fmt(rAll, 2)}</span>
              </div>
              <svg viewBox="0 0 264 156" class="w-full h-40 bg-white border border-slate-200 rounded">
                <line x1="24" y1="10" x2="24" y2="140" stroke="#94a3b8"/>
                <line x1="24" y1="140" x2="254" y2="140" stroke="#94a3b8"/>
                <text x="140" y="153" font-size="9" text-anchor="middle" fill="#64748b">日別の売店売上（円）</text>
                <text x="10" y="75" font-size="9" text-anchor="middle" fill="#64748b" transform="rotate(-90 10 75)">平均待ち時間（分）</text>
                ${dots}
              </svg>
            </div>
            <div class="bg-rose-50/90 border border-rose-200 rounded-lg p-2.5 text-[11px] text-slate-800 leading-relaxed">
              <strong class="text-rose-900 block mb-0.5">🤖 AIの結論コメント：</strong>
              「4〜6月で満足度が急落しており、売店売上と平均待ち時間にも極めて強い正の相関（<strong>r = ${P.fmt(rAll, 2)}</strong>）が見られます。混雑と待ち時間増が満足度低下の主因と考えられます。」
            </div>
          </div>`;
      }
      return `
        <div class="mt-3 bg-white border border-slate-300 rounded-xl p-3.5 shadow-xs space-y-3">
          <!-- 部長がAIに入力した誘導プロンプト -->
          <div class="bg-slate-900 text-slate-100 rounded-lg p-3 text-xs space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-extrabold text-amber-300">💬 部長が生成AIに入力したプロンプト</span>
              <span class="text-[10px] bg-white/10 text-slate-300 px-2 py-0.5 rounded font-mono">AI Chat Log</span>
            </div>
            <p class="font-mono text-[11px] sm:text-xs text-slate-200 leading-relaxed bg-white/5 border border-white/10 rounded p-2">
              「4〜6月の満足度が急落していることを会議で強く印象づけたい。差が一目で大きく見えるように棒グラフを作って。あと、混雑が悪いという根拠になりそうな強い相関（売店売上など）を1つ見つけて、結論コメントも書いて。」
            </p>
          </div>
          <!-- AIが出力した誇張グラフ＋相関＆結論コメント -->
          <div>
            <div class="flex flex-wrap items-center justify-between gap-1 mb-2">
              <span class="text-xs font-extrabold text-slate-800">📎 AIが出力した会議資料：『2026年 満足度急落レポート（部長がAIで作成）.pdf』</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${barsHtml}
              ${corrHtml}
            </div>
            <p class="text-[11px] text-slate-500 mt-2">※人間の思い込みをそのまま指示すると、AIもそれに合わせて誇張グラフや都合のよい相関を出してしまいます。STEP 4 で縦軸と相関を自分の手で確かめてみましょう。</p>
          </div>
        </div>`;
    }

    if (type === "m3_raw_file") {
      return `
        <div class="mt-2.5 bg-white border border-slate-300 rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2">
            <span class="bg-indigo-100 text-indigo-900 font-mono font-bold px-2 py-0.5 rounded">CSV</span>
            <strong class="text-slate-800">survey_raw.csv</strong>
            <span class="text-slate-500">（退園時アンケート生データ・email / 自由記述あり）</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] font-extrabold bg-rose-100 text-rose-800 px-2 py-0.5 rounded">🔒 社外秘・取扱注意</span>
            <button type="button" data-open-dataset="survey_raw" class="btn-open-dataset-tab bg-[#1677a8] hover:bg-[#125e85] text-white text-[11px] font-extrabold px-2.5 py-1 rounded-lg cursor-pointer">📄 中身を見る ▶</button>
          </div>
        </div>`;
    }

    if (type === "m5_survey_sheet") {
      return `
        <div class="mt-2.5 bg-white border border-slate-300 rounded-lg p-2.5 text-xs space-y-1">
          <div class="font-extrabold text-slate-800">📋 渡された資料：現行の退園時アンケート設問票（抜粋）</div>
          <div class="flex flex-wrap gap-1.5 text-[11px] text-slate-600">
            <span class="bg-slate-100 px-2 py-0.5 rounded">Q1. 年代 (age_group)</span>
            <span class="bg-slate-100 px-2 py-0.5 rounded">Q2. 同行者 (companion)：家族／子ども連れ／友人…</span>
            <span class="bg-slate-100 px-2 py-0.5 rounded">Q3. 来園の種類 (visit_type)：初回／リピーター／年パス</span>
          </div>
        </div>`;
    }

    if (type === "m9_feature_list") {
      return `
        <div class="mt-2.5 bg-white border border-slate-300 rounded-lg p-2.5 text-xs space-y-1">
          <div class="font-extrabold text-slate-800">📎 情シス案：不満予測モデルに投入する特徴量候補</div>
          <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
            <span class="bg-slate-100 text-slate-700 px-2 py-0.5 rounded">priority_pass</span>
            <span class="bg-slate-100 text-slate-700 px-2 py-0.5 rounded">wait_sat</span>
            <span class="bg-slate-100 text-slate-700 px-2 py-0.5 rounded">weather</span>
            <span class="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">complaint_flag（苦情窓口記録）</span>
          </div>
        </div>`;
    }

    if (type === "m12_agenda") {
      return `
        <div class="mt-2.5 bg-white border border-slate-300 rounded-lg p-2.5 text-xs flex flex-wrap items-center gap-2">
          <span class="font-extrabold text-slate-800">📑 最終報告会アジェンダ：</span>
          <span class="bg-sky-100 text-sky-900 font-bold px-2 py-0.5 rounded">① 公開前セキュリティ確認</span>
          <span class="bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded">② 「空・雨・傘」で最終提言</span>
        </div>`;
    }

    if (type === "m8_sample_drop") {
      if (!park || !park.survey_clean || !global.ParkData) {
        return `<div class="mt-2.5 bg-white border border-slate-300 rounded-lg p-3 text-[11px] text-slate-500">データを読み込み中…</div>`;
      }
      const rows26 = park.survey_clean.filter((r) => r.date && r.date.startsWith("2026-") && r.overall_sat !== null);
      const months = [
        { ym: "2026-04", label: "4月（紙＋アプリ）", barCls: "bg-sky-600", txtCls: "text-slate-700" },
        { ym: "2026-05", label: "5月（紙＋アプリ）", barCls: "bg-sky-600", txtCls: "text-slate-700" },
        { ym: "2026-06", label: "6月（アプリのみ）", barCls: "bg-rose-600", txtCls: "text-rose-700 font-extrabold" }
      ].map((m) => {
        const sub = rows26.filter((r) => r.date.startsWith(m.ym));
        const days = new Set(sub.map((r) => r.date)).size || 1;
        return {
          ...m,
          total: sub.length,
          perDay: sub.length / days,
          mean: global.ParkData.mean(sub.map((r) => r.overall_sat))
        };
      });
      const maxDay = Math.max(40, ...months.map((m) => m.perDay));
      const juneRows = rows26.filter((r) => r.date.startsWith("2026-06"));
      const byDayMap = global.ParkData.groupBy(juneRows, (r) => r.date);
      const juneDays = [...byDayMap.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([d, arr]) => ({ date: d, n: arr.length, avg: global.ParkData.mean(arr.map((r) => r.overall_sat)) }));

      const yMin = 3.0, yMax = 4.2;
      const toX = (idx) => 34 + (juneDays.length > 1 ? (idx / (juneDays.length - 1)) * 270 : 135);
      const toY = (v) => 106 - ((Math.min(yMax, Math.max(yMin, v)) - yMin) / (yMax - yMin)) * 88;
      const polyPts = juneDays.map((d, i) => `${toX(i).toFixed(1)},${toY(d.avg).toFixed(1)}`).join(" ");
      const aprMean = months[0].mean;
      const junMean = months[2].mean;
      const dotsSvg = juneDays.map((d, i) => `<circle cx="${toX(i).toFixed(1)}" cy="${toY(d.avg).toFixed(1)}" r="2.8" fill="#e11d48"><title>${d.date}：平均 ${global.ParkData.fmt(d.avg, 2)}（n=${d.n}件）</title></circle>`).join("");

      return `
        <div class="mt-3 bg-white border border-slate-300 rounded-xl p-3.5 shadow-xs space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
            <span class="text-xs font-extrabold text-slate-900">📎 先輩が共有したデータ確認図（2026年4〜6月 退園時アンケート）</span>
            <span class="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded">6月は回答数が急減 ➔ 日ごとのブレが大きい</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2.5">
              <div class="font-extrabold text-slate-800 text-[11px]">① 月別：1日あたりの平均回答数（サンプルサイズ）</div>
              <div class="space-y-2">
                ${months.map((m) => `
                  <div class="space-y-0.5">
                    <div class="flex justify-between text-[11px] ${m.txtCls}">
                      <span>${m.label}</span>
                      <span><strong>${m.perDay.toFixed(1)}件/日</strong>（月計 ${m.total.toLocaleString()}件・平均 ${global.ParkData.fmt(m.mean, 2)}）</span>
                    </div>
                    <div class="w-full bg-white border border-slate-200 h-3.5 rounded overflow-hidden">
                      <div class="${m.barCls} h-full" style="width:${((m.perDay / maxDay) * 100).toFixed(1)}%"></div>
                    </div>
                  </div>`).join("")}
              </div>
              <p class="text-[11px] text-slate-600 leading-relaxed">6月は紙アンケートがなくなり、1日あたり <strong>約38件 ➔ 約15件</strong> に激減しています。</p>
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1.5">
              <div class="font-extrabold text-slate-800 text-[11px]">② 6月の日別 総合満足度（1日あたり約15件だと上下にブレる）</div>
              <svg viewBox="0 0 320 124" class="w-full h-auto bg-white rounded border border-slate-200">
                ${[4.2, 3.8, 3.4, 3.0].map((v) => `
                  <line x1="32" y1="${toY(v).toFixed(1)}" x2="308" y2="${toY(v).toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>
                  <text x="28" y="${(toY(v) + 3).toFixed(1)}" font-size="8.5" text-anchor="end" fill="#64748b">${v.toFixed(1)}</text>`).join("")}
                <line x1="32" y1="${toY(aprMean).toFixed(1)}" x2="308" y2="${toY(aprMean).toFixed(1)}" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3"/>
                <text x="306" y="${(toY(aprMean) - 4).toFixed(1)}" font-size="8.5" text-anchor="end" font-weight="bold" fill="#0369a1">4月平均 ${global.ParkData.fmt(aprMean, 2)}</text>
                <line x1="32" y1="${toY(junMean).toFixed(1)}" x2="308" y2="${toY(junMean).toFixed(1)}" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3 3"/>
                <text x="306" y="${(toY(junMean) + 10).toFixed(1)}" font-size="8.5" text-anchor="end" font-weight="bold" fill="#be123c">6月平均 ${global.ParkData.fmt(junMean, 2)}</text>
                <polyline fill="none" stroke="#f43f5e" stroke-width="1.8" points="${polyPts}"/>
                ${dotsSvg}
                <text x="34" y="120" font-size="8.5" fill="#64748b">6/1</text>
                <text x="169" y="120" font-size="8.5" text-anchor="middle" fill="#64748b">6月中旬</text>
                <text x="304" y="120" font-size="8.5" text-anchor="end" fill="#64748b">6/30</text>
              </svg>
              <p class="text-[11px] text-slate-600 leading-relaxed">1日単位だと <strong>3.18〜3.87</strong> と大きく上下します。「たまたまの誤差」か「本当に下がったか」を標準誤差で確かめます。</p>
            </div>
          </div>
        </div>`;
    }

    return "";
  }

  // モジュールヘッダー内の「案件メモ」カード（登場人物アイコン＋吹き出し風＋添付資料）
  function renderCaseMemo(m, park) {
    if (!m || !m.caseMemo) return "";
    const ch = getChar(m.caseMemo.from);
    const meta = SCENE_META[m.id] || { scene: "案件メモ", handout: null };
    return `
      <div class="mt-3 ${ch.bg} border ${ch.border} rounded-xl p-3.5 shadow-xs">
        <div class="flex items-start gap-3">
          <div class="w-11 h-11 rounded-full overflow-hidden shrink-0 ring-2 ring-white shadow-xs">${ch.avatar}</div>
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="text-xs font-extrabold text-slate-900">${ch.name}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ch.badge}">${meta.scene}</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">「${m.caseMemo.text}」</p>
            ${renderHandout(meta.handout, park)}
          </div>
        </div>
      </div>`;
  }

  // STEP 4 冒頭の「いまのミッション」再掲バー
  function renderMissionBar(m) {
    if (!m || !m.caseMemo) return "";
    const ch = getChar(m.caseMemo.from);
    const tag = m.record && m.record.tag ? `<span class="bg-[#0f2942] text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded">案件ノート：${m.record.tag}</span>` : "";
    const ask = m.record && m.record.prompt ? m.record.prompt : m.caseMemo.text;
    return `
      <div class="bg-slate-900 text-white rounded-xl p-3.5 flex items-center gap-3 shadow-xs">
        <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 ring-2 ring-sky-400/60">${ch.avatar}</div>
        <div class="flex-1 min-w-0 text-xs">
          <div class="flex flex-wrap items-center gap-2 mb-0.5">
            <span class="font-extrabold text-amber-300">🎯 いまのミッション（${ch.name}からの依頼）</span>
            ${tag}
          </div>
          <p class="text-slate-100 leading-snug">${ask}</p>
        </div>
      </div>`;
  }

  // プロローグ画面（キックオフ会議・支給データ・登場人物紹介）
  function renderPrologue(studentName, park) {
    const dir = CHARACTERS["運営部長"];
    const waitN = park && park.wait_times_raw ? `${park.wait_times_raw.length.toLocaleString()}行` : "3,600行";
    const survN = park && park.survey_raw ? `${park.survey_raw.length.toLocaleString()}行` : "約6,500行";
    const opsN = park && park.daily_ops ? `${park.daily_ops.length.toLocaleString()}日分` : "180日分";
    const safeName = (studentName || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const greet = safeName ? `${safeName} さん、ようこそ！` : "ようこそ、データ活用推進チームへ！";
    const badgeName = safeName ? `${safeName} さん` : "あなた（受講者）";

    const teamCards = Object.values(CHARACTERS).map((c) => `
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-start gap-2.5">
        <div class="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-white shadow-xs">${c.avatar}</div>
        <div class="min-w-0">
          <div class="text-xs font-extrabold text-slate-900">${c.name}</div>
          <div class="text-[10px] font-bold text-sky-700">${c.role}</div>
          <p class="text-[11px] text-slate-600 mt-0.5 leading-snug">${c.desc}</p>
        </div>
      </div>`).join("");

    return `
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <!-- キービジュアルバナー -->
        <div class="relative">
          ${HERO_SVG}
          <div class="absolute inset-0 bg-gradient-to-t from-[#0f2942]/90 via-[#0f2942]/35 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
            <span class="inline-block w-fit bg-orange-500 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full mb-1.5">本日の実践案件（9:40〜17:00）</span>
            <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">🎢 テーマパーク「満足度低下」の原因調査と改善提言</h2>
            <p class="text-xs sm:text-sm text-sky-100 mt-1">${greet} 今日から、パーク運営本部のデータ活用推進チームに着任しました。</p>
          </div>
        </div>

        <div class="p-5 sm:p-6 space-y-5">
          <!-- 着任オリエンテーション：運営部長からの役割説明 -->
          <div class="${dir.bg} border-2 ${dir.border} rounded-xl p-4">
            <div class="flex items-start gap-3.5">
              <div class="w-14 h-14 rounded-full overflow-hidden shrink-0 ring-2 ring-white shadow">${dir.avatar}</div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <span class="text-sm font-extrabold text-slate-900">${dir.name}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${dir.badge}">09:40 着任オリエンテーション</span>
                </div>
                <p class="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  「データ活用推進チームへの着任、おめでとう。君にはこれから、<strong>パーク運営の現場課題をデータで読み解き、関係部署と連携して改善につなげる役割</strong>を担ってもらいたい。先輩データサイエンティストやマーケティング課・情報システム課とも協力しながら進めてくれ。さっそく気になる動きがあるので、詳しい依頼内容は<strong>このあと Module 1 のキックオフ</strong>で伝えるよ。」
                </p>
              </div>
            </div>
          </div>

          <!-- あなたの配属・立場（社員証風カード） -->
          <div class="bg-slate-900 text-white rounded-xl p-4 border border-slate-700 shadow-xs">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-700/80">
              <div class="flex items-center gap-2">
                <span class="bg-sky-500/20 text-sky-200 border border-sky-400/40 text-[10px] font-extrabold px-2 py-0.5 rounded-full">🪪 あなたの配属・立場</span>
                <strong class="text-sm text-white">${badgeName}</strong>
              </div>
              <span class="text-[11px] font-bold text-amber-300">DS検定 ★ アシスタントデータサイエンティスト（見習い）</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div class="bg-white/5 rounded-lg p-2.5">
                <span class="block text-[10px] text-sky-300 font-bold">所属部署</span>
                <strong class="text-slate-100">パーク運営本部<br>データ活用推進チーム</strong>
              </div>
              <div class="bg-white/5 rounded-lg p-2.5">
                <span class="block text-[10px] text-sky-300 font-bold">立ち位置・役割</span>
                <strong class="text-slate-100">着任初日の分析担当</strong>
                <span class="block text-[11px] text-slate-300 mt-0.5">先輩DSの助言を受けながら、他課と連携して調査を進める</span>
              </div>
              <div class="bg-white/5 rounded-lg p-2.5">
                <span class="block text-[10px] text-sky-300 font-bold">本日のミッション</span>
                <strong class="text-amber-300">17:00 最終報告会で提言</strong>
                <span class="block text-[11px] text-slate-300 mt-0.5">運営部長の仮説をデータで検証し、「空・雨・傘」で報告する</span>
              </div>
            </div>
          </div>

          <!-- 園内マップ（全8アトラクション・実データ連動） -->
          ${renderParkMapSection()}

          <!-- 支給された3つのデータ -->
          <div>
            <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 mb-2">📂 あなたに渡された3つのデータ（支給ファイル）</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div class="bg-sky-50/70 border border-sky-200 rounded-xl p-3">
                <div class="flex items-center justify-between mb-1">
                  <strong class="text-sky-950 font-mono">wait_times</strong>
                  <span class="text-[10px] font-bold bg-white border border-sky-200 px-1.5 py-0.5 rounded">${waitN}</span>
                </div>
                <p class="text-slate-600 leading-snug">アトラクション×時間帯の待ち時間（2026年4〜6月）。公式発表・一般列・出口評価など。</p>
              </div>
              <div class="bg-sky-50/70 border border-sky-200 rounded-xl p-3">
                <div class="flex items-center justify-between mb-1">
                  <strong class="text-sky-950 font-mono">survey</strong>
                  <span class="text-[10px] font-bold bg-white border border-sky-200 px-1.5 py-0.5 rounded">${survN}</span>
                </div>
                <p class="text-slate-600 leading-snug">退園時アンケート（2025年・2026年の4〜6月）。回答方法・年代・優先パス・満足度など。</p>
              </div>
              <div class="bg-sky-50/70 border border-sky-200 rounded-xl p-3">
                <div class="flex items-center justify-between mb-1">
                  <strong class="text-sky-950 font-mono">daily_ops</strong>
                  <span class="text-[10px] font-bold bg-white border border-sky-200 px-1.5 py-0.5 rounded">${opsN}</span>
                </div>
                <p class="text-slate-600 leading-snug">日別の運営記録（2025年・2026年）。天気・気温・来園者数・売店売上・優先パス販売数。</p>
              </div>
            </div>
          </div>

          <!-- 調査チームのメンバー -->
          <div>
            <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 mb-2">👥 本日やりとりするメンバー</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${teamCards}</div>
          </div>

          <!-- 1日の進め方とスタートボタン -->
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs text-slate-700 space-y-0.5">
              <div class="font-extrabold text-slate-900">💡 本日の進め方（全12モジュール）</div>
              <div>スライドで学んだ知識を武器に、各モジュールの <strong>STEP 4（データ演習）</strong> でミッションを解き、気づきを <strong>「📒 案件ノート（空・雨・傘）」</strong> に記録していきます。</div>
            </div>
            <button type="button" id="btn-start-from-prologue" class="bg-[#1677a8] hover:bg-[#125e85] text-white font-extrabold text-sm px-5 py-2.5 rounded-xl shadow cursor-pointer shrink-0">
              🚀 Module 1 から調査を始める ▶
            </button>
          </div>
        </div>
      </div>`;
  }

  // パークマップ用：全8アトラクションの配置・アイコン・特徴（名前・category・数値は wait_times_clean.csv と完全一致）
  const MAP_CAT = {
    thrill: { label: "絶叫系 (thrill)", color: "#dc2626", bg: "#fef2f2", ring: "#fca5a5" },
    family: { label: "ファミリー (family)", color: "#0284c7", bg: "#f0f9ff", ring: "#7dd3fc" },
    kids:   { label: "キッズ (kids)", color: "#d97706", bg: "#fffbeb", ring: "#fcd34d" },
    indoor: { label: "屋内 (indoor)", color: "#7c3aed", bg: "#f5f3ff", ring: "#c4b5fd" },
    show:   { label: "ショー (show)", color: "#0d9488", bg: "#f0fdfa", ring: "#5eead4" }
  };

  const MAP_SPOTS = [
    { num: 1, name: "Sky Coaster",     jaName: "スカイコースター",     cat: "thrill", x: 215,  y: 165, emoji: "🎢", indoorNote: "屋外", desc: "パーク一番人気の大型ジェットコースター。晴れの日ほど長蛇の列になりやすい。" },
    { num: 2, name: "Galaxy Flight",   jaName: "ギャラクシーフライト", cat: "thrill", x: 635,  y: 95,  emoji: "🚀", indoorNote: "屋外", desc: "宇宙をテーマにした高速コースター。1時間あたりの収容力（900人/h）が最も小さく待ちが伸びやすい。" },
    { num: 3, name: "Dinosaur Lab",    jaName: "ダイナソーラボ",       cat: "indoor", x: 1135, y: 118, emoji: "🦕", indoorNote: "屋内", desc: "全天候型の屋内ライド。雨の日でも客足が落ちず、待ち時間がほぼ変わらない。" },
    { num: 4, name: "Magic Castle",    jaName: "マジックキャッスル",   cat: "family", x: 715,  y: 280, emoji: "🏰", indoorNote: "屋外待機あり", desc: "パーク中央のシンボルとなるお城アトラクション。幅広い層に人気。" },
    { num: 5, name: "Jungle Cruise",   jaName: "ジャングルクルーズ",   cat: "family", x: 165,  y: 515, emoji: "🌴", indoorNote: "屋外", desc: "ジャングルを巡る探検ボート。収容力が高く回転が速い。" },
    { num: 6, name: "Pirate Voyage",   jaName: "パイレーツボヤージュ", cat: "family", x: 445,  y: 520, emoji: "🏴‍☠️", indoorNote: "屋外", desc: "海賊船に乗り込む冒険ライド。ファミリー層に安定して人気。" },
    { num: 7, name: "Wonder Carousel", jaName: "ワンダーカルーセル",   cat: "kids",   x: 1220, y: 315, emoji: "🎠", indoorNote: "屋根あり", desc: "小さな子ども向けのメリーゴーランド。待ち時間は比較的短め。" },
    { num: 8, name: "Ocean Theater",   jaName: "オーシャンシアター",   cat: "show",   x: 1150, y: 515, emoji: "🐬", indoorNote: "屋内シアター", desc: "収容力最大（1,800人/h）の大型ショー劇場。雨の日でも待ち時間が安定している。" }
  ];

  function computeParkStats(park) {
    const out = {};
    const rows = park && park.wait_times_clean ? park.wait_times_clean : [];
    const P = global.ParkData;
    MAP_SPOTS.forEach((s) => {
      const list = rows.filter((r) => r.attraction === s.name);
      const ok = list.filter((r) => r.downtime_flag === 0);
      const sunny = ok.filter((r) => r.weather === "sunny");
      const rainy = ok.filter((r) => r.weather === "rainy");
      const r0 = list[0];
      out[s.name] = {
        capacity: r0 ? r0.capacity_per_hour : null,
        category: r0 ? r0.category : s.cat,
        avgAll: P ? P.mean(ok.map((r) => r.wait_time_min)) : null,
        avgSunny: P ? P.mean(sunny.map((r) => r.wait_time_min)) : null,
        avgRainy: P ? P.mean(rainy.map((r) => r.wait_time_min)) : null,
        downtime: list.filter((r) => r.downtime_flag === 1).length,
        count: list.length
      };
    });
    return out;
  }

  function waitColor(v) {
    if (v === null || v === undefined) return "#334155";
    if (v >= 45) return "#dc2626";
    if (v >= 35) return "#ea580c";
    if (v >= 25) return "#0284c7";
    return "#15803d";
  }

  function renderParkMapSection() {
    const spotButtons = MAP_SPOTS.map((s) => {
      const c = MAP_CAT[s.cat];
      return `
        <g class="pk-map-spot cursor-pointer" data-attr="${s.name}" transform="translate(${s.x},${s.y})" role="button" tabindex="0" filter="url(#pk-pin-shadow)">
          <title>${s.num}. ${s.jaName}（${s.name}）</title>
          <!-- 選択中ハイライト輪 -->
          <circle r="32" fill="none" stroke="#ffffff" stroke-width="5" opacity="0" class="pk-spot-halo"/>
          <!-- 番号ピン本体 -->
          <circle r="22" fill="${c.color}" stroke="#ffffff" stroke-width="4" class="pk-spot-ring"/>
          <text y="7" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">${s.num}</text>
          <!-- 待ち時間バッジ（ピン上） -->
          <rect x="-46" y="-56" width="92" height="28" rx="14" fill="#334155" stroke="#ffffff" stroke-width="2.5" class="pk-wait-pill"/>
          <text y="-37" text-anchor="middle" font-size="16" font-weight="800" fill="#ffffff" class="pk-wait-txt">--分</text>
        </g>`;
    }).join("");

    const legendItems = Object.values(MAP_CAT).map((c) => `
      <span class="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700">
        <span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${c.color}"></span>${c.label}
      </span>`).join("");

    return `
      <div id="park-map-widget" class="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-xs sm:text-sm font-extrabold text-slate-900">🗺️ パーク園内ガイドマップ（全8アトラクション・実データ連動）</h3>
            <p class="text-[11px] text-slate-500">番号ピンをクリックすると、<code>wait_times_clean.csv</code> から計算した収容力・待ち時間が見られます。</p>
          </div>
          <div class="flex gap-1 text-[11px] font-bold">
            <button type="button" data-wx="all" class="pk-map-wx px-2.5 py-1 rounded-lg bg-[#0f2942] text-white">全体平均</button>
            <button type="button" data-wx="sunny" class="pk-map-wx px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700">☀️ 晴れ</button>
            <button type="button" data-wx="rainy" class="pk-map-wx px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700">🌧️ 雨</button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <div class="lg:col-span-8 space-y-2">
            <div class="relative w-full aspect-[16/9] bg-[#d9f2d0] border-2 border-amber-200/80 rounded-xl overflow-hidden shadow-sm">
              <!-- イラスト園内マップ画像（assets/park_map.jpg / .png / .webp を自動で読み込み） -->
              <img src="assets/park_map.jpg" alt="テーマパーク園内ガイドマップ" class="w-full h-full object-cover block" data-try="0" onerror="var c=['assets/park_map.png','assets/park_map.webp']; var i=Number(this.dataset.try||0); if(i<c.length){this.dataset.try=i+1; this.src=c[i];}else{this.style.display='none'; var fb=this.parentNode.querySelector('.pk-map-fallback'); if(fb) fb.style.display='block';}">
              <!-- 画像未配置時のフォールバック背景 -->
              <svg viewBox="0 0 1376 768" class="pk-map-fallback hidden absolute inset-0 w-full h-full" aria-hidden="true">
                <rect width="1376" height="768" fill="#d9f2d0"/>
                <path d="M920 768 Q1040 620 1200 595 T1376 530 L1376 768 Z" fill="#67e8f9"/>
                <g fill="none" stroke="#fef3c7" stroke-width="34" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M700 725 L700 280"/>
                  <path d="M215 165 Q420 240 635 95 Q690 200 715 280 Q930 230 1135 118"/>
                  <path d="M165 515 Q310 580 445 520 Q590 450 715 280 Q960 390 1220 315"/>
                  <path d="M715 280 Q920 460 1150 515"/>
                </g>
              </svg>
              <!-- 実データ連動オーバーレイピン（イラスト側のリボン名と重ならないよう番号＋待ち時間のみ表示） -->
              <svg viewBox="0 0 1376 768" class="absolute inset-0 w-full h-full select-none" role="img" aria-label="アトラクション選択オーバーレイ">
                <defs>
                  <filter id="pk-pin-shadow" x="-25%" y="-25%" width="150%" height="150%">
                    <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.38"/>
                  </filter>
                </defs>
                <!-- 全8アトラクションピン -->
                ${spotButtons}
              </svg>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 px-1">
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1">${legendItems}</div>
              <span class="text-[10px] text-slate-500 font-bold">待ち時間色：🟢〜24分 🔵25〜34分 🟠35〜44分 🔴45分〜</span>
            </div>
          </div>

          <!-- 選択中アトラクションの詳細カード -->
          <div id="pk-map-detail" class="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3.5 text-xs space-y-2.5 shadow-xs">
            <div class="text-slate-500">データを読み込んでいます…</div>
          </div>
        </div>
      </div>`;
  }

  function wireParkMap(rootEl, park) {
    if (!rootEl) return;
    const widget = rootEl.querySelector("#park-map-widget");
    if (!widget) return;

    const stats = computeParkStats(park);
    const P = global.ParkData;
    let wxMode = "all";
    let selected = "Sky Coaster";

    const updatePills = () => {
      widget.querySelectorAll(".pk-map-spot").forEach((g) => {
        const name = g.dataset.attr;
        const st = stats[name];
        const val = !st ? null : wxMode === "sunny" ? st.avgSunny : wxMode === "rainy" ? st.avgRainy : st.avgAll;
        const pill = g.querySelector(".pk-wait-pill");
        const txt = g.querySelector(".pk-wait-txt");
        const ring = g.querySelector(".pk-spot-ring");
        const halo = g.querySelector(".pk-spot-halo");
        if (txt) txt.textContent = val !== null && P ? `${P.fmt(val)}分` : "--分";
        if (pill) pill.setAttribute("fill", waitColor(val));
        if (ring) ring.setAttribute("stroke-width", name === selected ? "6" : "4");
        if (halo) halo.setAttribute("opacity", name === selected ? "0.95" : "0");
      });
    };

    const updateDetail = () => {
      const box = widget.querySelector("#pk-map-detail");
      if (!box) return;
      const spot = MAP_SPOTS.find((s) => s.name === selected) || MAP_SPOTS[0];
      const st = stats[spot.name] || {};
      const c = MAP_CAT[spot.cat];
      const fmt = (v) => (P && v !== null && v !== undefined ? `${P.fmt(v)} 分` : "-");
      const cap = st.capacity ? `${st.capacity.toLocaleString()} 人/時` : "-";
      box.innerHTML = `
        <div class="flex items-center gap-2.5 border-b border-slate-100 pb-2">
          <span class="text-2xl">${spot.emoji}</span>
          <div class="min-w-0">
            <div class="font-extrabold text-sm text-slate-900 truncate">${spot.num}. ${spot.jaName}</div>
            <div class="text-[10px] font-mono text-slate-500">データ名：${spot.name}</div>
            <div class="flex flex-wrap gap-1 mt-0.5">
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full" style="background:${c.bg};color:${c.color};border:1px solid ${c.ring}">${c.label}</span>
              <span class="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">${spot.indoorNote}</span>
            </div>
          </div>
        </div>
        <p class="text-slate-600 leading-relaxed">${spot.desc}</p>
        <div class="grid grid-cols-2 gap-2">
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-2">
            <span class="block text-[10px] text-slate-500">公式平均（全体）</span>
            <strong class="text-sm text-slate-900">${fmt(st.avgAll)}</strong>
          </div>
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-2">
            <span class="block text-[10px] text-slate-500">収容力 (capacity)</span>
            <strong class="text-sm text-slate-900">${cap}</strong>
          </div>
          <div class="bg-amber-50/70 border border-amber-200 rounded-lg p-2">
            <span class="block text-[10px] text-amber-800">☀️ 晴れの日 平均</span>
            <strong class="text-sm text-amber-950">${fmt(st.avgSunny)}</strong>
          </div>
          <div class="bg-sky-50/70 border border-sky-200 rounded-lg p-2">
            <span class="block text-[10px] text-sky-800">🌧️ 雨の日 平均</span>
            <strong class="text-sm text-sky-950">${fmt(st.avgRainy)}</strong>
          </div>
        </div>
        <div class="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span>2026年4〜6月の運休回数</span>
          <strong class="text-slate-800">${st.downtime ?? "-"} 回</strong>
        </div>`;
    };

    widget.querySelectorAll(".pk-map-spot").forEach((g) => {
      const pick = () => { selected = g.dataset.attr; updatePills(); updateDetail(); };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });

    widget.querySelectorAll(".pk-map-wx").forEach((btn) => {
      btn.addEventListener("click", () => {
        wxMode = btn.dataset.wx;
        widget.querySelectorAll(".pk-map-wx").forEach((b) => {
          b.className = b.dataset.wx === wxMode
            ? "pk-map-wx px-2.5 py-1 rounded-lg bg-[#0f2942] text-white"
            : "pk-map-wx px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700";
        });
        updatePills();
      });
    });

    updatePills();
    updateDetail();
  }

  // 折りたたみ実務コラム（1日研修の本筋を邪魔しないようデフォルト閉じ、興味のある受講者・質疑応答時に開ける）
  const BONUS_COLUMNS = {
    m6: {
      badge: "実務コラム・発展FAQ",
      title: "偏ったアンケートは「もう使えない」の？ わからない層はどうする？",
      body: `
        <div class="bg-amber-50/80 border border-amber-200 rounded-lg p-3 text-slate-800">
          <strong class="text-amber-950">結論：</strong>「来園者全体の結論」としてはそのまま使えませんが、<strong>「回答してくれた層での傾向」</strong>および<strong>「次に検証すべき有力な仮説」</strong>としては十分に活用できます。
        </div>
        <p class="text-slate-700 leading-relaxed">
          たとえば「スマホで回答した常連客だけ」に偏っていた場合、未回答の層（ライト層や非スマホ層）はそもそも不満の理由が違う可能性があります。実務では、欠けている部分を次のように扱います。
        </p>
        <ol class="space-y-2 text-slate-700">
          <li class="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
            <strong class="text-slate-900">① 結論の適用範囲（主語）を明確に限定する</strong><br>
            「来場者全体」と言い切らず、「スマホ回答層では〜という傾向がある」と範囲を絞って誠実に報告します。
          </li>
          <li class="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
            <strong class="text-slate-900">② 偏りのない客観データ（行動ログ）で裏付けをとる</strong><br>
            主観のアンケートだけで判断せず、全来園者が記録される待ち時間ログ・入園者数・売上・再来場率などの客観データと突き合わせます。
          </li>
          <li class="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
            <strong class="text-slate-900">③ 抜けた層をねらって追加調査・取り直しをする</strong><br>
            出口での紙アンケートや短い聞き取りなど別チャネルで未回答層を補い、次回は属性比率を揃えて集めます（→ <strong>Module 11「層別サンプリング」</strong>につながります）。
          </li>
        </ol>
        <p class="text-[11px] text-slate-500 border-t border-slate-200 pt-2 leading-relaxed">
          ※補足（DS検定リテラシーレベル範囲外）：実務の発展編では、属性比が分かっているときの「重み付け補正」や、未回答層の傾向を複数パターン仮定して影響を見積もる「感度分析」もありますが、<strong>回答がほぼゼロの層は計算だけでは元に戻せない</strong>ため、まずは上の①〜③が基本になります。
        </p>`
    },
    m11: {
      badge: "実務コラム・M6とのつながり",
      title: "偏ったデータは「あとから計算で補正」すれば済む？",
      body: `
        <p class="text-slate-700 leading-relaxed">
          集めたあとに属性ごとの比率で「重み付け補正」をする統計手法もありますが、特定の層（例：スマホを使わない層や特定年代）の回答が<strong>ほぼゼロ</strong>になると、計算だけでは偏りを戻せず、かえって推定が不安定になります。
        </p>
        <div class="bg-sky-50 border border-sky-200 rounded-lg p-2.5 text-slate-800">
          <strong class="text-sky-950">ポイント：</strong>だからこそ、集める段階で<strong>層別サンプリング（p.162-163）</strong>を設計し、アプリと紙・対面など複数チャネルを組み合わせて「抜ける層」を作らないことが、実務では最も確実な対策になります。
        </div>`
    }
  };

  function renderBonusColumn(m) {
    if (!m || !BONUS_COLUMNS[m.id]) return "";
    const col = BONUS_COLUMNS[m.id];
    return `
      <details class="group bg-white border border-sky-200 rounded-xl shadow-xs overflow-hidden">
        <summary class="cursor-pointer select-none list-none px-4 py-3 bg-sky-50/70 hover:bg-sky-50 flex items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2 min-w-0">
            <span class="text-[10px] font-extrabold bg-sky-700 text-white px-2 py-0.5 rounded-full shrink-0">💡 ${col.badge}</span>
            <span class="text-xs sm:text-sm font-extrabold text-slate-900">${col.title}</span>
          </div>
          <span class="text-xs font-bold text-sky-700 shrink-0 transition-transform group-open:rotate-90">▶</span>
        </summary>
        <div class="p-4 border-t border-sky-100 text-xs sm:text-sm space-y-2.5">
          ${col.body}
        </div>
      </details>`;
  }

  global.ParkStory = {
    HERO_SVG,
    CHARACTERS,
    SCENE_META,
    MAP_SPOTS,
    BONUS_COLUMNS,
    renderPrologue,
    renderParkMapSection,
    wireParkMap,
    renderCaseMemo,
    renderMissionBar,
    renderBonusColumn
  };
})(window);
