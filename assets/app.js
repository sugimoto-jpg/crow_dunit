/* 特別料金表ビルダー ------------------------------------------------------- */
(function () {
  'use strict';

  var STORE = 'tokubetsu-ryokin-v1';
  var PLAN_KEYS = ['S', 'A', 'B', 'C', 'D'];

  /* ---------- 初期値 ---------- */
  function defaultPlan(key) {
    var d = {
      S: {
                units: [], normalMonthly: '', recommended: false
      },
      A: {
                units: ['productivity', 'management', 'fieldwork'], unitMonths: 13, normalMonthly: 120, recommended: true
      },
      B: {
                units: ['productivity', 'management'], unitMonths: 15, normalMonthly: 80, recommended: false
      },
      C: {
                units: ['productivity'], unitMonths: 15, normalMonthly: 40, recommended: false
      },
      D: {
                units: [], normalMonthly: '', recommended: false
      }
    }[key];
    return {
      enabled: key !== 'D' && key !== 'S',
      label: 'プラン' + key,
      nickname: '',
      structureTop: '',
      structureNote: '',
      unitsCaption: '',
      summary: '',
      recommended: d.recommended,
      normalMonthly: d.normalMonthly,
      normalMonths: 13,
      monthly: '', months: '', total: '', lumpSum: '',
      units: d.units.map(function (k) {
        var m = master(k);
        return { key: k, price: m.price, months: d.unitMonths || m.months, members: m.members };
      })
    };
  }

  function defaults() {
    var s = {
      meta: {
        badge: '期首限定・特別営業推進パートナーシップ',
        company: '', contact: '',
        planTitle: '営業組織構築 特別料金ご提案書',
        subtitle: '自社雇用リスクを極小化し、即戦力チームで成果を最大化する特別プラン',
        deadline: '', startPeriod: '',
        provider: '株式会社アイドマ・ホールディングス',
        taxNote: '※表記の金額はすべて税抜き価格です',
        lead: '通常は月額40万円〜の包括サポートを、御社の事業拡大に合わせスモールスタート可能な特別枠として設計しました。\n採用費や教育期間、退職リスクを負うことなく、初月から複数名規模の即戦力プロチームが稼働する盤石な体制を提供します。',
        scopeLabel: '専用枠',
        closing: '事業成長を強固な組織力で支え続けます'
      },
      basic: {
        title: '営業総合支援ユニット・料金プラン',
        lumpLabel: '一括払いの場合',
        lumpText: '1ヶ月分の料金をディスカウント（準備期間1ヶ月分が無料）',
        stepLabel: '支援STEP',
        steps: ['戦略設計', 'リスト収集', 'マニュアル構築', 'アプローチ', 'アポ取得', '現地訪問', '一次商談', '定期追客'],
        recommend: 0,
        rows: [
          {
            name: 'フルスケールプラン', sub: '戦略設計〜定期追客まで',
            price: 80, months: 13, shortPrice: 140, shortMonths: 7, coverage: 8,
            approach: '6,000pt', field: '240時間稼働', sales: '260時間稼働',
            bonus: 'フォーム9万件 or\nCHOKUDAN20枠（アポ確約）'
          },
          {
            name: 'スケールプラン', sub: '戦略設計〜現地訪問まで',
            price: 60, months: 13, shortPrice: 100, shortMonths: 7, coverage: 6,
            approach: '6,000pt', field: '240時間稼働', sales: '',
            bonus: 'フォーム9万件 or\nCHOKUDAN20枠（アポ確約）'
          },
          {
            name: 'ベーシックプランB', sub: '戦略設計〜アポ取得まで',
            price: 60, months: 13, shortPrice: 100, shortMonths: 7, coverage: 5,
            approach: '12,000pt', field: '', sales: '',
            bonus: 'フォーム9万件 or\nCHOKUDAN20枠（アポ確約）'
          },
          {
            name: 'ベーシックプランA', sub: '戦略設計〜アポ取得まで',
            price: 40, months: 13, shortPrice: 70, shortMonths: 7, coverage: 5,
            approach: '6,000pt', field: '', sales: '', bonus: ''
          }
        ],
        labels: {
          monthly: '月額（13ヶ月）', short: '半年契約（7ヶ月）', coverage: '支援範囲',
          approach: 'アプローチ件数', field: 'フィールドワーク', sales: 'セールスチーム',
          bonus: 'インクルード特典', common: '全プラン共通'
        },
        common: '法人リスト6万件ダウンロード ／ 『ママワークス』1年間掲載・求人原稿作成',
        pointTitle: 'チャネル別\n消費ポイント',
        points: ['電話|1pt=1件', 'フォーム|1pt=5件', 'FAX|1pt=5件', 'DM手紙|3pt=1通'],
        optionTag: 'オプション', optionTitle: 'クラプロ',
        optionItems: ['営業資料・紹介動画作成', 'SNS運用代行', '広告運用'],
        refShow: true,
        refTitle: '参考：営業正社員を1名雇用すると',
        refNote: '※全国平均（出典：リクルートワークス研究所）'
      },
      hire: {
        recruit: 150, salary: 314, side: 100,
        risks: '教育・育成の工数コスト|戦力化までに既存社員の業務時間が大幅に奪われる\n成果創出の不確実性|多額の投資を行っても期待通りの成果が出るかは未知数\n早期退職・離職リスク|投資回収前に退職された場合、採用・教育費が完全損失に\n労務管理・雇用維持トラブル|業績に左右されず給与支払い義務と管理負担が継続'
      },
      roadmap: [
        { title: 'お申込み・契約締結', period: '', desc: '特別条件での枠確保とお手続きを迅速に完了します。', foot: '電子契約対応' },
        { title: 'キックオフ・要件定義', period: '', desc: '専任チームと顔合わせを行い、ターゲットや方針を策定。', foot: '組織図・マニュアル着手' },
        { title: '実動チーム稼働開始', period: 'キックオフ後 順次開始', desc: 'スカウト配信・選考代行・フィールド実動を開始します。', foot: '最短スピード立ち上げ' },
        { title: '定例改善・成果創出', period: '週次／月次PDCA', desc: '数値検証を重ね、御社専任の最強体制を確立します。', foot: '継続的な成果最大化' }
      ],
      schema: 3,
      templates: [],
      /* 同じプランに両方入れたとき、優先するユニット側を残して重複表記を省く */
      overlapRules: [
        { enabled: true, priority: 'sales-support', drop: 'sales', keywords: ['電話', 'メール'] }
      ],
      pages: { cover: true, background: true, cost: true, org: true, basic: true, table: true, details: true, roadmap: true, closing: true },
      unitMaster: JSON.parse(JSON.stringify(window.UNIT_MASTER)),
      plans: {}
    };
    state = s; /* master() から参照するため先に代入 */
    PLAN_KEYS.forEach(function (k) { s.plans[k] = defaultPlan(k); });
    /* 初期テンプレート: いつでも標準構成に戻せるようにしておく */
    s.templates = [{
      id: 'tpl-standard', name: '標準パターン（初期設定）',
      savedAt: new Date().toISOString().slice(0, 10), data: templateData()
    }];
    return s;
  }

  /* ---------- 状態 ---------- */
  var state = { unitMaster: JSON.parse(JSON.stringify(window.UNIT_MASTER)) };

  function master(key) {
    var list = state.unitMaster || window.UNIT_MASTER;
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    for (var j = 0; j < window.UNIT_MASTER.length; j++) if (window.UNIT_MASTER[j].key === key) return window.UNIT_MASTER[j];
    return { key: key, name: key, short: key, price: 0, months: 13, members: 0, items: [] };
  }

  function load() {
    var raw = null;
    try { raw = localStorage.getItem(STORE); } catch (e) { }
    if (!raw) { defaults(); return; }
    try {
      var saved = JSON.parse(raw);
      var base = defaults();
      var prev = N(saved.schema);
      state = merge(base, saved);
      mergeMaster();
      migrateAutoText();
      if (prev < 2) { migrateRoadmap(); save(); }
      if (prev < 3) { migrateFeeTable(saved); save(); }
      state.schema = 3;
    } catch (e) { defaults(); }
  }

  function merge(base, over) {
    if (Array.isArray(base)) return Array.isArray(over) ? over : base;
    if (base && typeof base === 'object' && over && typeof over === 'object') {
      var out = {};
      Object.keys(base).forEach(function (k) { out[k] = merge(base[k], over[k]); });
      Object.keys(over).forEach(function (k) { if (!(k in out)) out[k] = over[k]; });
      return out;
    }
    return over === undefined ? base : over;
  }

  /* 旧版で固定文だった文言は、初期文のままなら空にして自動生成に戻す */
  var LEGACY_TEXT = [
    '全国現場実行完結', 'マネジメント連動', '単独機能特化', 'ピンポイント支援',
    '管理から全国現地稼働までフルカバー', '運用管理代行＋基盤構築の2層体制',
    'マニュアル作成・採用基盤の構築', '必要な機能のみを厳選',
    '企画・採用・管理代行に加え、全国現地での実動まで全てを外部化できる最上位包括プランです。',
    '社内の管理負担をゼロにし、プロのマネージャーが実動部隊の品質と進捗を徹底コントロールします。',
    'ミニマムコストで採用マニュアルの標準化と優秀な人材の確保基盤を一気に構築します。',
    '課題が明確な領域にリソースを集中投下する、ピンポイント型の特別プランです。',
    'フルスペック実行支援', '組織構築＋運用マネジメント代行', '生産性向上・採用基盤構築', 'スモールスタート'
  ];
  function migrateAutoText() {
    PLAN_KEYS.forEach(function (k) {
      var p = state.plans[k];
      ['nickname', 'structureTop', 'structureNote', 'summary'].forEach(function (f) {
        if (LEGACY_TEXT.indexOf(p[f]) >= 0) p[f] = '';
      });
    });
  }

  /* 旧版は契約開始時期をSTEP03に出していた。初期文のままならSTEP02へ移す */
  function migrateRoadmap() {
    var r = state.roadmap;
    if (!r || r.length < 3) return;
    if (r[1].period === '契約後 即時実施') r[1].period = '';
    if (or(r[2].period, '') === '') r[2].period = 'キックオフ後 順次開始';
  }

  /* 旧「基本プラン表」は新しい料金プラン表に置き換える */
  function migrateFeeTable(saved) {
    var b = saved && saved.basic;
    if (!b || !b.steps) {
      var cur = state, base = defaults();
      state = cur;
      state.basic = JSON.parse(JSON.stringify(base.basic));
    }
    (state.templates || []).forEach(function (t) {
      if (t && t.data && t.data.basic && !t.data.basic.steps) delete t.data.basic;
    });
  }

  function mergeMaster() {
    if (!Array.isArray(state.unitMaster)) state.unitMaster = [];
    window.UNIT_MASTER.forEach(function (m) {
      var cur = null;
      state.unitMaster.forEach(function (u) { if (u.key === m.key) cur = u; });
      if (!cur) { state.unitMaster.push(JSON.parse(JSON.stringify(m))); return; }
      Object.keys(m).forEach(function (f) { if (cur[f] === undefined) cur[f] = m[f]; });
    });
  }

  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { } }

  /* ---------- テンプレート ----------
   * お客様情報（meta）以外、つまりプラン構成・基本プラン表・自社雇用コスト・
   * 導入フロー・ページ構成・ユニットマスタを1セットとして保存する。 */
  var TPL_KEYS = ['plans', 'basic', 'pages', 'hire', 'roadmap', 'unitMaster', 'overlapRules'];

  function templateData() {
    var d = {};
    TPL_KEYS.forEach(function (k) { d[k] = JSON.parse(JSON.stringify(state[k])); });
    return d;
  }
  function newTemplate(name) {
    return {
      id: 't' + Date.now() + Math.floor(Math.random() * 1000),
      name: name, savedAt: new Date().toISOString().slice(0, 10), data: templateData()
    };
  }
  function applyTemplate(t) {
    var d = (t && t.data) || {}, cur = state;
    var base = defaults();   /* defaults() は state を書き換えるので退避してから戻す */
    state = cur;
    TPL_KEYS.forEach(function (k) {
      if (d[k] === undefined) return;
      if (k === 'basic' && !d.basic.steps) return;   /* 旧形式の料金表は引き継がない */
      state[k] = Array.isArray(base[k]) ? JSON.parse(JSON.stringify(d[k])) : merge(base[k], d[k]);
    });
    mergeMaster();   /* 足りないユニットは標準マスタから補う */
    migrateAutoText();
    save(); renderAll();
  }
  function templateSummary(t) {
    var d = (t && t.data) || {}, ps = d.plans || {};
    var live = PLAN_KEYS.filter(function (k) { return ps[k] && ps[k].enabled; });
    if (!live.length) return 'プランなし';
    return live.map(function (k) {
      var p = ps[k], n = (p.units || []).length;
      return (p.label || 'プラン' + k) + '(' + n + 'ユニット)';
    }).join(' / ');
  }

  /* ---------- ユーティリティ ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nl2br(v) { return esc(v).replace(/\n/g, '<br>'); }
  function N(v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; }
  function or(v, alt) { return (v == null || String(v).trim() === '') ? alt : v; }
  function num(v) { return N(v).toLocaleString('ja-JP', { maximumFractionDigits: 2 }); }
  function man(v) { return num(v) + '万円'; }

  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, state);
  }
  function set(path, val) {
    var parts = path.split('.'), o = state;
    for (var i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = val;
  }

  /* ---------- 計算 ---------- */
  function autoMonthly(p) {
    return p.units.reduce(function (s, u) { return s + N(u.price); }, 0);
  }
  function autoMonths(p) {
    var a = p.units.map(function (u) { return N(u.months); }).filter(function (x) { return x > 0; });
    return a.length ? Math.max.apply(null, a) : 13;
  }
  function monthly(p) { return p.monthly !== '' && p.monthly != null ? N(p.monthly) : autoMonthly(p); }
  function months(p) { return p.months !== '' && p.months != null ? N(p.months) : autoMonths(p); }
  function autoTotal(p) {
    if ((p.monthly !== '' && p.monthly != null) || (p.months !== '' && p.months != null) || !p.units.length) {
      return monthly(p) * months(p);
    }
    return p.units.reduce(function (s, u) { return s + N(u.price) * N(u.months); }, 0);
  }
  function total(p) { return p.total !== '' && p.total != null ? N(p.total) : autoTotal(p); }
  function autoLump(p) { return Math.max(0, total(p) - monthly(p)); }
  function lump(p) { return p.lumpSum !== '' && p.lumpSum != null ? N(p.lumpSum) : autoLump(p); }
  function normalTotal(p) { return N(p.normalMonthly) * N(p.normalMonths || 13); }
  function members(p) { return p.units.reduce(function (s, u) { return s + N(u.members); }, 0); }
  function mixedMonths(p) {
    var a = p.units.map(function (u) { return N(u.months); });
    return a.length > 1 && a.some(function (x) { return x !== a[0]; });
  }
  function hireTotal() { return N(state.hire.recruit) + N(state.hire.salary) + N(state.hire.side); }

  function livePlans() {
    return PLAN_KEYS.filter(function (k) { return state.plans[k].enabled; });
  }
  /* 安い順（料金表・組織図の並び） */
  function planOrderByPrice() {
    return livePlans().slice().sort(function (a, b) { return total(state.plans[a]) - total(state.plans[b]); });
  }
  /* 下位プラン（自プランのユニットを完全に含まれる側で最大のもの） */
  function basePlan(key) {
    var p = state.plans[key], keys = p.units.map(function (u) { return u.key; }), best = null;
    livePlans().forEach(function (k) {
      if (k === key) return;
      var q = state.plans[k], qk = q.units.map(function (u) { return u.key; });
      if (!qk.length || qk.length >= keys.length) return;
      var sub = qk.every(function (x) { return keys.indexOf(x) >= 0; });
      if (sub && (!best || state.plans[best].units.length < qk.length)) best = k;
    });
    return best;
  }
  /* プランごとに実施内容を差し替えている場合はそちらを使う */
  function itemsOf(u) {
    return (u && u.items && u.items.length) ? u.items : master(u.key).items;
  }
  /* ルールに当てはまり、このプランでは省かれる項目 */
  function hiddenItemsFor(p, u) {
    var keys = p.units.map(function (x) { return x.key; }), items = itemsOf(u), hide = [];
    (state.overlapRules || []).forEach(function (r) {
      if (!r.enabled || r.drop !== u.key) return;
      if (keys.indexOf(r.priority) < 0) return;
      (r.keywords || []).forEach(function (kw) {
        kw = String(kw).trim();
        if (!kw) return;
        items.forEach(function (it) {
          if (it.indexOf(kw) >= 0 && hide.indexOf(it) < 0) hide.push(it);
        });
      });
    });
    return hide;
  }
  /* 実際に提案書へ載る項目 */
  function visibleItems(p, u) {
    var hide = hiddenItemsFor(p, u);
    if (!hide.length) return itemsOf(u);
    return itemsOf(u).filter(function (it) { return hide.indexOf(it) < 0; });
  }
  function unitItems(p) {
    var out = [];
    p.units.forEach(function (u) {
      visibleItems(p, u).forEach(function (it) { if (out.indexOf(it) < 0) out.push(it); });
    });
    return out;
  }
  function unitRoles(p) {
    return p.units.map(function (u) {
      var m = master(u.key);
      return or(m.role, m.short);
    });
  }
  /* プラン副題（詳細ページの題名） */
  function autoNickname(key) {
    var p = state.plans[key], r = unitRoles(p), n = r.length;
    if (!n) return '';
    if (n === 1) return r[0];
    if (n === 2) return r[0] + '＋' + r[1];
    if (!p.units.some(function (u) { return u.key === 'fieldwork'; })) return n + 'ユニット統合支援';
    /* 下位プランもフルスペックなら、増えた機能で呼び分ける */
    var base = basePlan(key), bp = base ? state.plans[base] : null;
    if (bp && bp.units.some(function (u) { return u.key === 'fieldwork'; })) {
      var delta = p.units.filter(function (u) {
        return !bp.units.some(function (v) { return v.key === u.key; });
      });
      if (delta.length) {
        var m = master(delta[0].key);
        return 'フルスペック＋' + or(m.role, m.short);
      }
    }
    return 'フルスペック実行支援';
  }
  /* 体制キャッチ（組織図の小見出し） */
  function autoStructureTop(p) {
    var keys = p.units.map(function (u) { return u.key; });
    if (!keys.length) return '';
    if (keys.indexOf('fieldwork') >= 0) return '全国現場実行完結';
    if (keys.indexOf('management') >= 0) return 'マネジメント連動';
    if (keys.length === 1) return '単独機能特化';
    return keys.length + 'ユニット複合';
  }
  /* 組織図の補足（総稼働リソースの下）— 三角形の上から下の順に合わせる */
  function autoStructureNote(p) {
    var sorted = { units: p.units.slice().sort(function (a, b) { return N(a.members) - N(b.members); }) };
    var r = unitRoles(sorted), n = r.length;
    if (!n) return '';
    if (n === 1) return r[0] + 'に特化';
    if (n === 2) return r[0] + '＋' + r[1] + 'の2層体制';
    return r[0] + 'から' + r[n - 1] + 'までの' + n + '層体制';
  }
  /* プラン説明文（詳細ページ下部） */
  function autoSummary(key) {
    var p = state.plans[key];
    if (!p.units.length) return '';
    var base = basePlan(key), lead;
    if (base) {
      var bp = state.plans[base];
      var delta = p.units.filter(function (u) {
        return !bp.units.some(function (v) { return v.key === u.key; });
      });
      var dr = delta.map(function (u) { var m = master(u.key); return or(m.role, m.short); });
      var drTxt = dr.length <= 3 ? dr.join('・')
        : dr.slice(0, 2).join('・') + 'ほか' + (dr.length - 2) + '機能';
      lead = bp.label + 'の全支援機能に加え、' + drTxt + 'まで対応する上位プランです。';
    } else if (p.units.length === 1) {
      var m1 = master(p.units[0].key);
      lead = or(m1.desc, m1.name) + 'を一括でご提供します。';
    } else {
      var r = unitRoles(p);
      var rTxt = r.length <= 3 ? r.join('・')
        : r.slice(0, 3).join('・') + 'ほか' + (r.length - 3) + '機能';
      lead = rTxt + 'を一体で担う' + r.length + 'ユニット構成です。';
    }
    var keys = p.units.map(function (u) { return u.key; }), tail;
    if (keys.indexOf('fieldwork') >= 0) tail = '採用から現場実行までを一つの窓口で完結できます。';
    else if (keys.indexOf('management') >= 0) tail = '社内の管理負担をかけずに運用まで任せられます。';
    else tail = '専任チームが初月から稼働します。';
    return lead + tail;
  }
  function nicknameOf(k) {
    var p = state.plans[k];
    return or(p.nickname, '') !== '' ? p.nickname : autoNickname(k);
  }
  function structureTopOf(p) { return or(p.structureTop, '') !== '' ? p.structureTop : autoStructureTop(p); }
  function structureNoteOf(p) { return or(p.structureNote, '') !== '' ? p.structureNote : autoStructureNote(p); }
  function summaryOf(key) {
    var p = state.plans[key];
    return or(p.summary, '') !== '' ? p.summary : autoSummary(key);
  }

  function captionOf(p) {
    if (or(p.unitsCaption, '') !== '') return p.unitsCaption;
    if (!p.units.length) return '';
    if (p.units.length <= 2) {
      return p.units.map(function (u) {
        return master(u.key).short + num(u.members) + '名';
      }).join(' ＋ ');
    }
    return p.units.length + 'ユニット構成 / 総稼働 ' + num(members(p)) + '名';
  }

  /* ====================================================================== */
  /*  フォーム                                                              */
  /* ====================================================================== */
  function fText(path, label, ph, hint) {
    return '<div class="field"><label>' + esc(label) +
      (hint ? '<span class="hint">' + esc(hint) + '</span>' : '') + '</label>' +
      '<input type="text" data-path="' + path + '" data-type="text" value="' + esc(get(path)) +
      '" placeholder="' + esc(ph || '') + '"></div>';
  }
  function fArea(path, label, ph, hint) {
    return '<div class="field"><label>' + esc(label) +
      (hint ? '<span class="hint">' + esc(hint) + '</span>' : '') + '</label>' +
      '<textarea data-path="' + path + '" data-type="text" placeholder="' + esc(ph || '') + '">' +
      esc(get(path)) + '</textarea></div>';
  }
  function fNum(path, label, ph, hint) {
    return '<div class="field"><label>' + esc(label) +
      (hint ? '<span class="hint">' + esc(hint) + '</span>' : '') + '</label>' +
      '<input type="number" step="any" min="0" data-path="' + path + '" data-type="num" data-ph="' + path +
      '" value="' + esc(get(path)) + '" placeholder="' + esc(ph || '') + '"></div>';
  }
  function fChk(path, label, rerender) {
    return '<label class="chk"><input type="checkbox" data-path="' + path + '" data-type="bool"' +
      (get(path) ? ' checked' : '') + (rerender ? ' data-rerender="1"' : '') + '>' + esc(label) + '</label>';
  }

  function renderForm() {
    var h = [];

    /* 使い方 */
    h.push('<details class="sec"><summary>使い方 / PDFの作り方</summary><div class="sec-body">' +
      '<p class="note">1. 下の項目を入力すると、右のプレビューが自動で更新されます。<br>' +
      '2. 「PDF / 印刷」を押し、送信先を「PDFに保存」、用紙を横向き、<b>余白を「なし」</b>、' +
      '<b>「背景のグラフィック」にチェック</b>を入れて保存してください。<br>' +
      '3. 「HTMLで書き出し」を使うと、そのまま送れる1枚のHTMLファイルになります。<br>' +
      '4. 入力内容はこのブラウザに自動保存されます。別のPCで使う場合は「入力内容を保存」でJSONを持ち出してください。<br>' +
      '5. よく使うプラン構成は「テンプレート」に保存しておくと、次回から1クリックで呼び出せます。</p>' +
      '</div></details>');

    /* テンプレート */
    h.push(templateForm());

    /* 基本情報 */
    h.push('<details class="sec" open><summary>1. 基本情報</summary><div class="sec-body">' +
      fText('meta.company', '会社名', '例）シンジホーム株式会社') +
      fText('meta.contact', '先方名', '例）山田 太郎（空欄可）') +
      fText('meta.planTitle', '特別プラン名', '例）営業組織構築 特別料金ご提案書') +
      '<div class="row">' +
      '<div class="field"><label>申込期日</label><input type="text" data-path="meta.deadline" data-type="text" value="' + esc(state.meta.deadline) + '" placeholder="例）9月1日〜9月18日"></div>' +
      '<div class="field"><label>契約開始時期</label><input type="text" data-path="meta.startPeriod" data-type="text" value="' + esc(state.meta.startPeriod) + '" placeholder="例）9月14日〜10月15日"></div>' +
      '</div>' +
      fText('meta.badge', '表紙リード（小見出し）', '例）期首限定・特別営業推進パートナーシップ') +
      fText('meta.subtitle', '表紙サブタイトル', '') +
      fText('meta.provider', '提案元（自社名）', '') +
      fArea('meta.lead', '特別提案の背景・趣旨', '', '2ページ目に表示') +
      fText('meta.closing', '最終ページのメッセージ', '') +
      fText('meta.taxNote', '注記', '') +
      '</div></details>');

    /* 自社雇用コスト */
    h.push('<details class="sec"><summary>2. 自社雇用コストの比較<span class="tag">合計 ' + man(hireTotal()) + '</span></summary><div class="sec-body">' +
      '<div class="row">' +
      '<div class="field"><label>採用経費<span class="hint">万円</span></label><input type="number" step="any" data-path="hire.recruit" data-type="num" value="' + esc(state.hire.recruit) + '"></div>' +
      '<div class="field"><label>給料報酬<span class="hint">万円</span></label><input type="number" step="any" data-path="hire.salary" data-type="num" value="' + esc(state.hire.salary) + '"></div>' +
      '<div class="field"><label>側面経費<span class="hint">万円</span></label><input type="number" step="any" data-path="hire.side" data-type="num" value="' + esc(state.hire.side) + '"></div>' +
      '</div>' +
      fArea('hire.risks', '雇用リスク項目', 'タイトル|説明 を1行ずつ', '「|」で区切り') +
      '</div></details>');

    /* 基本プラン表 */
    h.push(basicForm());

    /* プラン */
    PLAN_KEYS.forEach(function (k, i) { h.push(planForm(k, i)); });

    /* ロードマップ */
    var rm = ['<details class="sec"><summary>9. 導入までのフロー</summary><div class="sec-body">'];
    state.roadmap.forEach(function (s, i) {
      rm.push('<div class="urow"><div class="un">STEP 0' + (i + 1) + '</div>' +
        fText('roadmap.' + i + '.title', '項目名', '') +
        fText('roadmap.' + i + '.period', '時期', i === 0 ? '空欄なら申込期日' : (i === 1 ? '空欄なら契約開始時期' : '')) +
        fArea('roadmap.' + i + '.desc', '説明', '') +
        fText('roadmap.' + i + '.foot', '補足タグ', '') +
        '</div>');
    });
    rm.push('</div></details>');
    h.push(rm.join(''));

    /* ページ構成 */
    h.push('<details class="sec"><summary>10. ページ構成</summary><div class="sec-body">' +
      [['cover', '表紙'], ['background', '特別提案の背景'], ['cost', '自社雇用コスト'], ['org', 'プラン別 組織図'],
      ['basic', '基本プラン表'], ['table', '特別料金表'], ['details', 'プラン詳細'],
      ['roadmap', '導入フロー'], ['closing', '最終ページ']]
        .map(function (p) { return '<div style="margin-bottom:6px">' + fChk('pages.' + p[0], p[1], true) + '</div>'; }).join('') +
      '</div></details>');

    /* ユニットマスタ */
    var um = ['<details class="sec"><summary>11. ユニットマスタ編集<span class="tag">' + state.unitMaster.length + 'ユニット</span></summary><div class="sec-body">' +
      '<p class="note">標準の料金・期間・人数・実施内容を変更できます。ここでの変更は次に選択したときの初期値になります。</p>'];
    state.unitMaster.forEach(function (u, i) {
      um.push('<details class="sec" style="margin-bottom:8px"><summary>' + esc(u.name) + '</summary><div class="sec-body">' +
        '<div class="row">' +
        fText('unitMaster.' + i + '.name', 'ユニット名', '') +
        fText('unitMaster.' + i + '.short', '短縮名', '') +
        '</div>' +
        fText('unitMaster.' + i + '.role', '役割', '例）採用基盤の構築', '組織図の補足文に使用') +
        fArea('unitMaster.' + i + '.desc', '説明', '', 'プラン説明文に使用') +
        '<div class="row">' +
        '<div class="field"><label>標準月額<span class="hint">万円</span></label><input type="number" step="any" data-path="unitMaster.' + i + '.price" data-type="num" value="' + esc(u.price) + '"></div>' +
        '<div class="field"><label>標準期間<span class="hint">ヶ月</span></label><input type="number" step="any" data-path="unitMaster.' + i + '.months" data-type="num" value="' + esc(u.months) + '"></div>' +
        '<div class="field"><label>標準人数<span class="hint">名</span></label><input type="number" step="any" data-path="unitMaster.' + i + '.members" data-type="num" value="' + esc(u.members) + '"></div>' +
        '</div>' +
        '<div class="field"><label>実施内容<span class="hint">1行1項目</span></label><textarea data-path="unitMaster.' + i + '.items" data-type="lines" style="min-height:120px">' + esc(u.items.join('\n')) + '</textarea></div>' +
        '</div></details>');
    });
    um.push('</div></details>');
    h.push(um.join(''));

    /* 重複項目の自動削除 */
    h.push(overlapForm());

    document.getElementById('form').innerHTML = h.join('');
  }

  function unitOptions(sel) {
    return state.unitMaster.map(function (u) {
      return '<option value="' + esc(u.key) + '"' + (u.key === sel ? ' selected' : '') + '>' + esc(u.name) + '</option>';
    }).join('');
  }

  function overlapForm() {
    var rules = state.overlapRules || [];
    var h = ['<details class="sec"><summary>12. 重複項目の自動削除<span class="tag">' + rules.length + '件</span></summary><div class="sec-body">' +
      '<p class="note">2つのユニットで内容が重なるとき、優先するユニット側だけを残して、もう一方の表記を自動で省きます。' +
      '両方を同じプランに入れたときだけ働き、片方しか入っていないプランではそのまま全項目が表示されます。</p>'];

    if (!rules.length) {
      h.push('<p class="empty">ルールはまだありません。</p>');
    } else {
      rules.forEach(function (r, i) {
        var base = 'overlapRules.' + i + '.';
        h.push('<div class="urow"><div class="un">' +
          '<label class="chk" style="font-size:11px;gap:5px"><input type="checkbox" data-path="' + base + 'enabled" data-type="bool"' +
          (r.enabled ? ' checked' : '') + '>有効</label>' +
          '<span class="k">ルール' + (i + 1) + '</span>' +
          '<button type="button" class="ghost mini-btn" data-act="rule-del" data-i="' + i + '">削除</button></div>' +
          '<div style="margin-bottom:6px"><span class="mini">優先するユニット（こちらを残す）</span>' +
          '<select data-path="' + base + 'priority" data-type="text">' + unitOptions(r.priority) + '</select></div>' +
          '<div style="margin-bottom:6px"><span class="mini">表記を省くユニット</span>' +
          '<select data-path="' + base + 'drop" data-type="text">' + unitOptions(r.drop) + '</select></div>' +
          '<div><span class="mini">省くキーワード（カンマ区切り・部分一致）</span>' +
          '<input type="text" data-path="' + base + 'keywords" data-type="csv" value="' + esc((r.keywords || []).join('、')) + '" placeholder="例）電話、メール"></div>' +
          '</div>');
      });
    }
    h.push('<button type="button" class="ghost" data-act="rule-add">＋ ルールを追加</button>');
    h.push('</div></details>');
    return h.join('');
  }

  function templateForm() {
    var list = state.templates || [];
    var h = ['<details class="sec"><summary>テンプレート<span class="tag">' + list.length + '件</span></summary><div class="sec-body">' +
      '<p class="note">よく使うプラン構成を丸ごと保存して、次回からワンクリックで呼び出せます。' +
      '保存されるのは<b>プラン構成・基本プラン表・自社雇用コスト・導入フロー・ページ構成・ユニットマスタ</b>です。' +
      'お客様情報（会社名・先方名・申込期日・契約開始時期など）は含まれないので、テンプレートを適用しても入力済みのお客様情報はそのまま残ります。</p>' +
      '<div class="field"><label>いまの内容をテンプレートとして保存</label>' +
      '<div class="row" style="align-items:center">' +
      '<input type="text" id="tpl-name" placeholder="例）営業組織構築パターン">' +
      '<button type="button" data-act="tpl-save" style="flex:none">保存</button>' +
      '</div></div>'];

    if (!list.length) {
      h.push('<p class="empty">保存したテンプレートはまだありません。</p>');
    } else {
      list.forEach(function (t, i) {
        h.push('<div class="urow"><div class="un">' + esc(t.name) +
          '<span class="k">' + esc(t.savedAt || '') + '</span></div>' +
          '<p class="note" style="margin:0 0 7px">' + esc(templateSummary(t)) + '</p>' +
          '<div class="tplb">' +
          '<button type="button" data-act="tpl-apply" data-i="' + i + '">このテンプレートを適用</button>' +
          '<button type="button" class="ghost mini-btn" data-act="tpl-update" data-i="' + i + '">いまの内容で上書き</button>' +
          '<button type="button" class="ghost mini-btn" data-act="tpl-rename" data-i="' + i + '">名前変更</button>' +
          '<button type="button" class="ghost mini-btn" data-act="tpl-del" data-i="' + i + '">削除</button>' +
          '</div></div>');
      });
    }

    h.push('<div class="row" style="margin-top:10px">' +
      '<button type="button" class="ghost" data-act="tpl-export">テンプレートを書き出し</button>' +
      '<label class="file-btn" style="text-align:center">テンプレートを読み込み' +
      '<input type="file" id="tpl-load" accept="application/json,.json"></label>' +
      '</div>');
    h.push('<p class="note">書き出したJSONを渡せば、他の方のアプリにも同じテンプレートを読み込めます。</p>');
    h.push('</div></details>');
    return h.join('');
  }

  function basicForm() {
    var b = state.basic, rows = b.rows || [];
    var h = ['<details class="sec"><summary>3. 料金プラン表<span class="tag">' + rows.length + 'プラン</span></summary><div class="sec-body">' +
      '<p class="note">5ページ目の「営業総合支援ユニット・料金プラン」です。</p>' +
      fText('basic.title', 'ページ見出し', '営業総合支援ユニット・料金プラン') +
      '<div class="row">' +
      '<div class="field"><label>一括払いのラベル</label><input type="text" data-path="basic.lumpLabel" data-type="text" value="' + esc(b.lumpLabel) + '"></div>' +
      '<div class="field"><label>一括払いの内容<span class="hint">空欄で非表示</span></label><input type="text" data-path="basic.lumpText" data-type="text" value="' + esc(b.lumpText) + '"></div>' +
      '</div>' +
      '<div class="field"><label>支援STEP<span class="hint">1行1ステップ・空行で非表示</span></label>' +
      '<textarea data-path="basic.steps" data-type="lines" style="min-height:120px">' + esc((b.steps || []).join('\n')) + '</textarea></div>'];

    h.push('<div class="field"><label>プラン<span class="hint">強調表示したいプランを選択</span></label>');
    rows.forEach(function (r, i) {
      var base = 'basic.rows.' + i + '.';
      h.push('<div class="urow"><div class="un">' +
        '<label class="chk" style="font-size:11px;gap:5px"><input type="radio" name="bp-rec" data-act="basic-rec" data-i="' + i + '"' +
        (i === N(b.recommend) ? ' checked' : '') + '>強調</label>' +
        '<span class="k">' + man(N(r.price) * N(r.months)) + '</span>' +
        '<button type="button" class="ghost mini-btn" data-act="basic-del" data-i="' + i + '">削除</button></div>' +
        '<div style="margin-bottom:6px"><span class="mini">プラン名</span>' +
        '<input type="text" data-path="' + base + 'name" data-type="text" value="' + esc(r.name) + '"></div>' +
        '<div style="margin-bottom:6px"><span class="mini">補足（支援範囲の説明）</span>' +
        '<input type="text" data-path="' + base + 'sub" data-type="text" value="' + esc(r.sub) + '" placeholder="例）戦略設計〜定期追客まで"></div>' +
        '<div class="row">' +
        '<div><span class="mini">月額（万円）</span><input type="number" step="any" min="0" data-path="' + base + 'price" data-type="num" value="' + esc(r.price) + '"></div>' +
        '<div><span class="mini">期間（ヶ月）</span><input type="number" step="any" min="0" data-path="' + base + 'months" data-type="num" value="' + esc(r.months) + '"></div>' +
        '</div>' +
        '<div class="row" style="margin-top:6px">' +
        '<div><span class="mini">短期の月額（万円）</span><input type="number" step="any" min="0" data-path="' + base + 'shortPrice" data-type="num" value="' + esc(r.shortPrice) + '"></div>' +
        '<div><span class="mini">短期の期間（ヶ月）</span><input type="number" step="any" min="0" data-path="' + base + 'shortMonths" data-type="num" value="' + esc(r.shortMonths) + '"></div>' +
        '<div><span class="mini">支援範囲（STEP数）</span><input type="number" step="1" min="0" data-path="' + base + 'coverage" data-type="num" value="' + esc(r.coverage) + '"></div>' +
        '</div>' +
        '<div style="margin-top:6px"><span class="mini">アプローチ件数</span>' +
        '<input type="text" data-path="' + base + 'approach" data-type="text" value="' + esc(r.approach) + '" placeholder="例）6,000pt"></div>' +
        '<div class="row" style="margin-top:6px">' +
        '<div><span class="mini">フィールドワーク</span><input type="text" data-path="' + base + 'field" data-type="text" value="' + esc(r.field) + '" placeholder="例）240時間稼働"></div>' +
        '<div><span class="mini">セールスチーム</span><input type="text" data-path="' + base + 'sales" data-type="text" value="' + esc(r.sales) + '" placeholder="例）260時間稼働"></div>' +
        '</div>' +
        '<div style="margin-top:6px"><span class="mini">インクルード特典<span class="hint">改行可</span></span>' +
        '<textarea data-path="' + base + 'bonus" data-type="text" style="min-height:48px">' + esc(r.bonus) + '</textarea></div>' +
        '</div>');
    });
    h.push('<button type="button" class="ghost" data-act="basic-add">＋ プランを追加</button></div>');

    h.push(fText('basic.common', '全プラン共通の一行', '', '空欄で非表示'));

    h.push('<div class="field"><label>チャネル別消費ポイント<span class="hint">1行1項目「名称|内容」</span></label>' +
      '<div class="row" style="margin-bottom:6px"><input type="text" data-path="basic.pointTitle" data-type="text" value="' + esc(b.pointTitle) + '"></div>' +
      '<textarea data-path="basic.points" data-type="lines" style="min-height:76px">' + esc((b.points || []).join('\n')) + '</textarea></div>');

    h.push('<div class="field"><label>オプション枠<span class="hint">項目が空なら非表示</span></label>' +
      '<div class="row" style="margin-bottom:6px">' +
      '<input type="text" data-path="basic.optionTag" data-type="text" value="' + esc(b.optionTag) + '" placeholder="オプション">' +
      '<input type="text" data-path="basic.optionTitle" data-type="text" value="' + esc(b.optionTitle) + '" placeholder="クラプロ"></div>' +
      '<textarea data-path="basic.optionItems" data-type="lines" style="min-height:64px">' + esc((b.optionItems || []).join('\n')) + '</textarea></div>');

    h.push('<div class="field">' + fChk('basic.refShow', '「正社員を雇用した場合」の参考枠を表示', true) +
      '<p class="note">金額は「2. 自社雇用コストの比較」の入力から自動計算されます。</p></div>' +
      fText('basic.refTitle', '参考枠の見出し', '') +
      fText('basic.refNote', '参考枠の注記', ''));

    var L = b.labels || {};
    h.push('<details class="sec" style="margin-bottom:0"><summary>行の見出しを変更</summary><div class="sec-body">' +
      fText('basic.stepLabel', 'STEP行', '支援STEP') +
      fText('basic.labels.monthly', '月額の行', '月額（13ヶ月）') +
      fText('basic.labels.short', '短期契約の行', '半年契約（7ヶ月）') +
      fText('basic.labels.coverage', '支援範囲の行', '支援範囲') +
      fText('basic.labels.approach', 'アプローチ件数の行', '') +
      fText('basic.labels.field', 'フィールドワークの行', '') +
      fText('basic.labels.sales', 'セールスチームの行', '') +
      fText('basic.labels.bonus', 'インクルード特典の行', '') +
      fText('basic.labels.common', '全プラン共通の行', '') +
      '</div></details>');

    h.push('</div></details>');
    return h.join('');
  }

  /* 料金表（比較表）の機能欄 */
  function tableItemsField(k, p) {
    var custom = !!(p.tableItems && p.tableItems.length);
    var auto = tableBulletText(k);
    if (!custom) {
      return '<div class="field"><label>料金表の機能欄<span class="hint">自動生成</span></label>' +
        '<textarea readonly style="min-height:70px;background:#f7fafd;color:#6b7a8d">' + esc(auto) + '</textarea>' +
        '<button type="button" class="ghost mini-btn" style="margin-top:6px" data-act="tbl-edit" data-plan="' + k + '">この内容を書き換える</button></div>';
    }
    return '<div class="field"><label>料金表の機能欄<span class="hint">1行1項目・◆で始めると青字</span></label>' +
      '<textarea data-path="plans.' + k + '.tableItems" data-type="lines" style="min-height:86px">' +
      esc((p.tableItems || []).join('\n')) + '</textarea>' +
      '<button type="button" class="ghost mini-btn" style="margin-top:6px" data-act="tbl-reset" data-plan="' + k + '">自動生成に戻す</button></div>';
  }

  function planForm(k, i) {
    var p = state.plans[k], n = i + 4;
    var h = ['<details class="sec"' + (p.enabled ? ' open' : '') + '><summary>' + n + '. ' + esc(p.label) +
      '<span class="tag">' + (p.enabled ? man(monthly(p)) + ' × ' + num(months(p)) + 'ヶ月' : '未使用') + '</span></summary>' +
      '<div class="sec-body' + (p.enabled ? '' : ' plan-off') + '">'];

    h.push('<div style="margin-bottom:10px">' + fChk('plans.' + k + '.enabled', 'このプランを料金表に表示する', true) +
      (k === 'D' || k === 'S'
        ? '<p class="note">' + esc(p.label) + 'を使わない場合はチェックを外してください（料金表・組織図・詳細ページに一切表示されません）。</p>' : '') +
      '</div>');

    h.push(fText('plans.' + k + '.label', 'プラン表示名', 'プラン' + k, '料金表・組織図に出る名前'));

    /* ユニット選択 */
    h.push('<div class="field"><label>このプランに入れるユニット</label><div class="unit-pick">');
    state.unitMaster.forEach(function (u) {
      var on = p.units.some(function (x) { return x.key === u.key; });
      h.push('<label><input type="checkbox" data-plan="' + k + '" data-unit="' + u.key + '"' + (on ? ' checked' : '') + '>' + esc(u.name.replace('ユニット', '')) + '</label>');
    });
    h.push('</div></div>');

    /* ユニットごとの料金・期間 */
    if (!p.units.length) {
      h.push('<p class="empty">ユニットを選択すると、料金と支援期間を入力できます。</p>');
    } else {
      p.units.forEach(function (u, ui) {
        var base = 'plans.' + k + '.units.' + ui + '.';
        var items = itemsOf(u), custom = !!(u.items && u.items.length);
        var hid = hiddenItemsFor(p, u);
        h.push('<div class="urow"><div class="un">' + esc(master(u.key).name) +
          '<span class="k">' + (items.length - hid.length) + '項目' + (custom ? '・変更あり' : '') + '</span></div>' +
          '<div class="row">' +
          '<div><span class="mini">料金（万円/月）</span><input type="number" step="any" min="0" data-path="' + base + 'price" data-type="num" value="' + esc(u.price) + '"></div>' +
          '<div><span class="mini">支援期間（ヶ月）</span><input type="number" step="any" min="0" data-path="' + base + 'months" data-type="num" value="' + esc(u.months) + '"></div>' +
          '<div><span class="mini">人数（名）</span><input type="number" step="any" min="0" data-path="' + base + 'members" data-type="num" value="' + esc(u.members) + '"></div>' +
          '</div>' +
          (hid.length ? '<p class="note" style="margin:7px 0 0;color:#0b6cb3">重複のため ' +
            esc(hid.join('・')) + ' を省いています</p>' : '') +
          '<div style="margin-top:8px">' +
          (custom
            ? '<span class="mini">実施内容（' + esc(p.label) + 'だけの内容・1行1項目）</span>' +
            '<textarea data-path="' + base + 'items" data-type="lines" style="min-height:104px">' + esc(items.join('\n')) + '</textarea>' +
            '<button type="button" class="ghost mini-btn" style="margin-top:6px" data-act="items-reset" data-plan="' + k + '" data-i="' + ui + '">共通の実施内容に戻す</button>'
            : '<button type="button" class="ghost mini-btn" data-act="items-edit" data-plan="' + k + '" data-i="' + ui + '">このプランだけ実施内容を変更</button>') +
          '</div></div>');
      });
    }

    /* 価格設定 */
    h.push('<div class="row">' +
      '<div class="field"><label>通常月額<span class="hint">万円・空欄で非表示</span></label><input type="number" step="any" data-path="plans.' + k + '.normalMonthly" data-type="num" value="' + esc(p.normalMonthly) + '"></div>' +
      '<div class="field"><label>通常期間<span class="hint">ヶ月</span></label><input type="number" step="any" data-path="plans.' + k + '.normalMonths" data-type="num" value="' + esc(p.normalMonths) + '"></div>' +
      '</div>');
    h.push('<div class="row">' +
      fNum('plans.' + k + '.monthly', '特別月額', '自動: ' + num(autoMonthly(p)), '万円') +
      fNum('plans.' + k + '.months', '支援期間', '自動: ' + num(autoMonths(p)), 'ヶ月') +
      '</div>');
    h.push('<div class="row">' +
      fNum('plans.' + k + '.total', '分割総額', '自動: ' + num(autoTotal(p)), '万円') +
      fNum('plans.' + k + '.lumpSum', '一括特別価格', '自動: ' + num(autoLump(p)), '万円') +
      '</div>');
    h.push('<div class="calc" data-calc="' + k + '">' + calcHtml(k) + '</div>');

    /* 文言 */
    h.push('<div style="margin-top:10px">' +
      '<p class="note">下の5項目は選んだユニットから自動で作成されます。文章を変えたいときだけ入力してください（入力すると自動生成より優先されます）。</p>' +
      fText('plans.' + k + '.nickname', 'プラン副題', '自動: ' + (autoNickname(k) || '—'), '自動生成・詳細ページの題名') +
      fText('plans.' + k + '.structureTop', '体制キャッチ', '自動: ' + (autoStructureTop(p) || '—'), '自動生成') +
      fText('plans.' + k + '.unitsCaption', '構成メモ', '自動: ' + (captionOf(p) || '—'), '自動生成') +
      fText('plans.' + k + '.structureNote', '組織図の補足', '自動: ' + (autoStructureNote(p) || '—'), '自動生成') +
      fArea('plans.' + k + '.summary', 'プラン説明文', autoSummary(k) || '', '自動生成') +
      tableItemsField(k, p) +
      '<div style="margin-top:4px">' + fChk('plans.' + k + '.recommended', 'おすすめプランとして強調表示', false) + '</div>' +
      '</div>');

    h.push('</div></details>');
    return h.join('');
  }

  function calcHtml(k) {
    var p = state.plans[k];
    if (!p.enabled) return 'このプランは表示されません。';
    var out = '特別月額 <b>' + man(monthly(p)) + '</b> × <b>' + num(months(p)) + 'ヶ月</b>' +
      '／分割総額 <b>' + man(total(p)) + '</b><br>' +
      '一括特別価格 <b>' + man(lump(p)) + '</b>（' + man(Math.max(0, total(p) - lump(p))) + ' お得）<br>' +
      '総稼働リソース <b>' + num(members(p)) + '名</b>／実施内容 <b>' + unitItems(p).length + '項目</b>';
    if (N(p.normalMonthly) > 0) {
      out += '<br>通常価格 ' + man(N(p.normalMonthly)) + ' × ' + num(p.normalMonths || 13) + 'ヶ月 = ' + man(normalTotal(p));
    }
    if (mixedMonths(p)) out += '<br>※ユニットごとに支援期間が異なります（総額は各期間で計算）';
    return out;
  }

  function refreshCalc() {
    PLAN_KEYS.forEach(function (k) {
      var box = document.querySelector('[data-calc="' + k + '"]');
      if (box) box.innerHTML = calcHtml(k);
      var p = state.plans[k], phs = {
        monthly: autoMonthly(p), months: autoMonths(p), total: autoTotal(p), lumpSum: autoLump(p)
      };
      Object.keys(phs).forEach(function (f) {
        var el = document.querySelector('[data-ph="plans.' + k + '.' + f + '"]');
        if (el) el.placeholder = '自動: ' + num(phs[f]);
      });
    });
  }

  /* ====================================================================== */
  /*  スライド                                                              */
  /* ====================================================================== */
  function head(eyebrow, title) {
    return '<header class="s-head"><p class="eyebrow">' + esc(eyebrow) + '</p><h2>' + esc(title) + '</h2>' +
      '<span class="tax">' + esc(state.meta.taxNote) + '</span></header>';
  }
  function clientName() {
    var c = or(state.meta.company, '御社名'), n = or(state.meta.contact, '');
    return n ? c + ' ' + n + ' 様' : c + ' 様';
  }

  function slideCover() {
    var m = state.meta, meta = [];
    if (or(m.deadline, '')) meta.push('申込期日: ' + m.deadline);
    if (or(m.startPeriod, '')) meta.push('開始時期: ' + m.startPeriod);
    if (or(m.provider, '')) meta.push(m.provider);
    return '<section class="slide s-cover"><div>' +
      (or(m.badge, '') ? '<p class="cover-badge">' + esc(m.badge) + '</p>' : '') +
      '<h1 class="cover-client">' + esc(clientName()) + '</h1>' +
      '<h2 class="cover-title">' + esc(or(m.planTitle, '特別料金ご提案書')) + '</h2>' +
      (or(m.subtitle, '') ? '<p class="cover-sub">' + esc(m.subtitle) + '</p>' : '') +
      '<div class="cover-rule"></div>' +
      '<div class="cover-meta">' + meta.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '</div></section>';
  }

  function infoCard(no, label, value, desc) {
    return '<div class="ic"><div class="no">' + no + '</div>' +
      '<div class="lb">' + esc(label) + '</div><div class="vl">' + esc(value) + '</div>' +
      '<div class="dsc">' + esc(desc) + '</div></div>';
  }

  function slideBackground() {
    var m = state.meta;
    return '<section class="slide">' + head('BACKGROUND & OBJECTIVE', '特別ご提案の背景と趣旨') +
      '<div class="s-body bg-body">' +
      '<p class="lead">' + nl2br(or(m.lead, '')) + '</p>' +
      '<div class="info3">' +
      infoCard('01', 'お申込み受付期間', or(m.deadline, '個別にご案内'), 'この期間内のご契約に限り、特別価格を適用いたします。') +
      infoCard('02', '稼働開始スケジュール', or(m.startPeriod, '個別にご案内'), 'ご契約後すぐにキックオフ、最短で実動チームが稼働します。') +
      infoCard('03', '適用対象', or(m.company, '御社') + ' ' + or(m.scopeLabel, '専用枠'), '本ご提案の条件は、' + or(m.company, '御社') + '専用にご用意したものです。') +
      '</div>' +
      '<div class="pills"><span class="pill">特別枠のご提供</span><span class="pill alt">雇用リスクの極小化</span></div>' +
      '</div></section>';
  }

  function slideCost() {
    var h = state.hire, t = hireTotal();
    var risks = String(h.risks || '').split('\n').filter(function (l) { return l.trim(); }).map(function (l) {
      var p = l.split('|');
      return '<div class="risk"><div class="rt">' + esc(p[0].trim()) + '</div>' +
        (p[1] ? '<div class="rd">' + esc(p[1].trim()) + '</div>' : '') + '</div>';
    }).join('');
    return '<section class="slide">' + head('COST & RISK ANALYSIS', '自社で社員を1名採用・雇用する場合の実態') +
      '<div class="s-body">' +
      '<div class="card warn" style="flex:1">' +
      '<div class="cost-total">社員1名あたりの年間総コスト</div>' +
      '<div class="cost-num">約' + num(t) + '万円</div>' +
      '<p class="cost-desc">固定給与に加え、初期採用費や社会保険・インフラ費が必須。<br>月額換算で約' + num(Math.round(t / 12 * 10) / 10) + '万円の固定負担となります。</p>' +
      '<div class="cost-break">' +
      '<div><span>採用経費（求人広告・エージェント）</span><b>' + man(h.recruit) + '</b></div>' +
      '<div><span>給料報酬（基本給・賞与）</span><b>' + man(h.salary) + '</b></div>' +
      '<div><span>側面経費（社会保険・PC・交通費）</span><b>' + man(h.side) + '</b></div>' +
      '</div></div>' +
      '<div class="card" style="flex:1"><h3 class="card-ttl">見落とされがちな雇用リスク</h3>' +
      '<div class="risks">' + risks + '</div></div>' +
      '</div></section>';
  }

  function triangle(p) {
    if (!p.units.length) return '<div class="tri"><span class="tri-empty">ユニット未設定</span></div>';
    var us = p.units.slice().sort(function (a, b) { return N(a.members) - N(b.members); });
    var n = us.length;
    var hgt = n <= 3 ? 42 : (n === 4 ? 36 : (n === 5 ? 31 : (n <= 7 ? 27 : 23)));
    var fs = n <= 5 ? 11.5 : (n <= 7 ? 10.5 : 9.5);
    return '<div class="tri" style="gap:' + (n > 6 ? 5 : 7) + 'px">' + us.map(function (u, i) {
      var w = n === 1 ? 70 : 48 + i * (92 - 48) / (n - 1);
      return '<div class="bar l' + (n === 1 ? 1 : Math.min(i, 5)) + '" style="width:' + w.toFixed(1) +
        '%;max-height:' + hgt + 'px;font-size:' + fs + 'px">' +
        esc(master(u.key).short) + ' ' + num(u.members) + '名</div>';
    }).join('') + '</div>';
  }

  function slideOrg() {
    var order = planOrderByPrice();
    if (!order.length) return '';
    return '<section class="slide">' + head('ORGANIZATION STRUCTURE', '導入プラン別 組織図（サポート体制の構造）') +
      '<div class="s-body"><div class="orgs" style="grid-template-columns:repeat(' + order.length + ',1fr);width:100%">' +
      order.map(function (k) {
        var p = state.plans[k];
        var top = structureTopOf(p), note = structureNoteOf(p);
        return '<div class="org' + (p.recommended ? ' hl' : '') + '">' +
          '<div class="oh">' + (top ? '<div class="os">' + esc(top) + '</div>' : '') +
          '<div class="on">' + esc(p.label) + ' 体制</div></div>' +
          triangle(p) +
          '<div class="of"><div class="r1">総稼働リソース: ' + num(members(p)) + '名</div>' +
          (note ? '<div class="r2">' + esc(note) + '</div>' : '') + '</div></div>';
      }).join('') + '</div></div></section>';
  }

  function slideBasic() {
    var b = state.basic, rows = b.rows || [], L = b.labels || {};
    if (!rows.length) return '';
    var n = rows.length, steps = b.steps || [];
    var tone = function (i) { return i === N(b.recommend) ? ' t-hl' : ' t' + Math.min(i, 3); };

    /* 支援STEPの見出し行 */
    var stepRow = steps.length ? '<div class="fr fr-step"><div class="fl">' + esc(or(b.stepLabel, '支援STEP')) + '</div>' +
      '<div class="fc" style="grid-template-columns:repeat(' + steps.length + ',1fr)">' +
      steps.map(function (t, i) {
        return '<div class="fs"><b>STEP' + (i < 9 ? '0' : '') + (i + 1) + '</b><span>' + esc(t) + '</span></div>';
      }).join('') + '</div></div>' : '';

    /* プラン見出し */
    var cells = function (inner) {
      return '<div class="fc" style="grid-template-columns:repeat(' + n + ',1fr)">' + inner + '</div>';
    };
    var head2 = '<div class="fr fr-ph"><div class="fl"></div>' + cells(rows.map(function (r, i) {
      return '<div class="fp' + tone(i) + '"><b>' + esc(r.name) + '</b>' +
        (or(r.sub, '') ? '<span>' + esc(r.sub) + '</span>' : '') + '</div>';
    }).join('')) + '</div>';

    function row(label, build, cls) {
      return '<div class="fr' + (cls ? ' ' + cls : '') + '"><div class="fl">' + esc(label) + '</div>' +
        cells(rows.map(function (r, i) {
          return '<div class="fv' + tone(i) + '">' + build(r, i) + '</div>';
        }).join('')) + '</div>';
    }
    var dash = '<span class="fdash">—</span>';

    var body = row(or(L.monthly, '月額'), function (r) {
      return N(r.price) ? '<b class="fbig">' + man(r.price) + '</b><span class="fsub">×' + num(r.months) + 'ヶ月</span>' : dash;
    }, 'fr-main');
    if (rows.some(function (r) { return N(r.shortPrice); })) {
      body += row(or(L.short, '短期契約'), function (r) {
        return N(r.shortPrice) ? '月額' + man(r.shortPrice) + ' ×' + num(r.shortMonths) + 'ヶ月' : dash;
      });
    }
    if (steps.length) {
      body += row(or(L.coverage, '支援範囲'), function (r, i) {
        return '<div class="fsteps">' + steps.map(function (x, si) {
          return '<i class="' + (si < N(r.coverage) ? 'on' + tone(i) : 'off') + '">' +
            (si < 9 ? '0' : '') + (si + 1) + '</i>';
        }).join('') + '</div>';
      });
    }
    [['approach', L.approach, 'fbold'], ['field', L.field, ''], ['sales', L.sales, ''], ['bonus', L.bonus, 'fsmall']]
      .forEach(function (f) {
        if (!rows.some(function (r) { return or(r[f[0]], '') !== ''; })) return;
        body += row(or(f[1], ''), function (r) {
          return or(r[f[0]], '') ? '<span class="' + f[2] + '">' + nl2br(r[f[0]]) + '</span>' : dash;
        });
      });
    if (or(b.common, '')) {
      body += '<div class="fr fr-common"><div class="fl">' + esc(or(L.common, '全プラン共通')) + '</div>' +
        '<div class="fcommon">' + esc(b.common) + '</div></div>';
    }

    /* 下段の3ボックス */
    var boxes = [];
    if ((b.points || []).length) {
      boxes.push('<div class="fb fb-pt"><div class="fbt">' + nl2br(or(b.pointTitle, 'チャネル別\n消費ポイント')) + '</div>' +
        '<div class="fpts">' + b.points.map(function (t) {
          var a = String(t).split('|');
          return '<div class="fpt"><b>' + esc(a[0]) + '</b><span>' + esc(a[1] || '') + '</span></div>';
        }).join('') + '</div></div>');
    }
    if ((b.optionItems || []).length) {
      boxes.push('<div class="fb fb-opt"><div class="fopth">' +
        (or(b.optionTag, '') ? '<span class="ftag">' + esc(b.optionTag) + '</span>' : '') +
        '<b>' + esc(or(b.optionTitle, '')) + '</b></div>' +
        '<ul>' + b.optionItems.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>');
    }
    if (b.refShow) {
      var t = hireTotal();
      boxes.push('<div class="fb fb-ref"><div class="fbt">' + esc(or(b.refTitle, '')) + '</div>' +
        '<div class="frv">年間 約' + num(t) + '万円<span>（月' + num(Math.round(t / 12)) + '万円）</span></div>' +
        '<div class="frb">給与報酬' + num(state.hire.salary) + '万＋採用経費' + num(state.hire.recruit) +
        '万＋側面経費' + num(state.hire.side) + '万</div>' +
        (or(b.refNote, '') ? '<div class="frn">' + esc(b.refNote) + '</div>' : '') + '</div>');
    }

    return '<section class="slide s-fee">' +
      '<header class="fee-head"><h2>' + esc(or(b.title, '料金プラン')) + '</h2>' +
      (or(b.lumpText, '') ? '<div class="fee-lump">' +
        (or(b.lumpLabel, '') ? '<span class="ll">' + esc(b.lumpLabel) + '</span>' : '') +
        '<span class="lt">' + esc(b.lumpText) + '</span></div>' : '') +
      '</header>' +
      '<div class="fee-table">' + stepRow + head2 + body + '</div>' +
      (boxes.length ? '<div class="fee-bottom" style="grid-template-columns:repeat(' + boxes.length + ',1fr)">' +
        boxes.join('') + '</div>' : '') +
      '</section>';
  }

  /* 料金表の機能欄: 自動生成（下位プランの継承＋差分） */
  function autoTableBullets(k) {
    var p = state.plans[k], base = basePlan(k), out = [];
    if (base) {
      var bp = state.plans[base];
      out.push({ t: bp.label + 'の全支援機能', st: true });
      var delta = p.units.filter(function (u) {
        return !bp.units.some(function (v) { return v.key === u.key; });
      });
      var picks = [];
      if (delta.length && delta.length <= 2) {
        delta.forEach(function (u) { visibleItems(p, u).slice(0, 2).forEach(function (i) { picks.push(i); }); });
      } else {
        picks = delta.map(function (u) { return master(u.key).name; });
      }
      picks.slice(0, 3).forEach(function (t) { out.push({ t: t }); });
      return out;
    }
    if (p.units.length === 1) {
      return visibleItems(p, p.units[0]).slice(0, 4).map(function (t) { return { t: t }; });
    }
    return p.units.slice(0, 4).map(function (u) { return { t: master(u.key).name }; });
  }
  /* 「◆」や「*」で始まる行は上位プラン表示（青字）になる */
  function parseBullet(line) {
    var t = String(line), st = false;
    if (/^[◆◇*＊・]?\s*[◆◇*＊]/.test(t) || /^[◆◇*＊]/.test(t)) { st = true; t = t.replace(/^[◆◇*＊\s]+/, ''); }
    return { t: t, st: st };
  }
  function tableBulletText(k) {
    return autoTableBullets(k).map(function (b) { return (b.st ? '◆' : '') + b.t; }).join('\n');
  }
  function tableBullets(k) {
    var p = state.plans[k];
    if (p.tableItems && p.tableItems.length) return p.tableItems.map(parseBullet);
    return autoTableBullets(k);
  }

  function slideTable() {
    var order = planOrderByPrice();
    if (!order.length) return '';
    var t = hireTotal(), cols = order.length + 1;
    var self = '<div class="pcol self">' +
      '<div class="ph"><div class="pn">自社で社員1名雇用</div><div class="pu">一般的な中途採用</div></div>' +
      '<div class="pp"><div class="tt" style="font-size:11px;color:#93a1b2;font-weight:400">年間目安総額</div>' +
      '<div class="sp">約' + num(t) + '万円</div>' +
      '<div class="tt" style="font-weight:400;color:#6b7a8d;font-size:11px">月額換算: 約' + num(Math.round(t / 12 * 10) / 10) + '万円</div></div>' +
      '<ul class="pf"><li>採用費: ' + man(state.hire.recruit) + '</li><li>給料: ' + man(state.hire.salary) +
      '</li><li>側面経費: ' + man(state.hire.side) + '</li><li class="rk">※退職・教育リスク有</li></ul>' +
      '<div class="pl"><div class="ll">一括支払い設定</div><div class="lv" style="font-size:17px;color:#54637a">該当なし</div></div>' +
      '</div>';

    var plans = order.map(function (k) {
      var p = state.plans[k], nm = N(p.normalMonthly) > 0
        ? '<div class="nm">通常: ' + num(p.normalMonthly) + '万×' + num(p.normalMonths || 13) + 'ヶ月 (' + num(normalTotal(p)) + '万)</div>' : '';
      return '<div class="pcol' + (p.recommended ? ' hl' : '') + '">' +
        '<div class="ph"><div class="pn">' + esc(p.label) + '</div>' +
        (captionOf(p) ? '<div class="pu">' + esc(captionOf(p)) + '</div>' : '') + '</div>' +
        '<div class="pp">' + nm +
        '<div class="sp">' + num(monthly(p)) + '万×' + num(months(p)) + 'ヶ月</div>' +
        '<div class="tt">総額 ' + man(total(p)) + '</div></div>' +
        '<ul class="pf">' + tableBullets(k).map(function (b) {
          return '<li' + (b.st ? ' class="st"' : '') + '>' + esc(b.t) + '</li>';
        }).join('') + '</ul>' +
        '<div class="pl"><div class="ll">ご一括特別価格</div><div class="lv">' + man(lump(p)) + '</div>' +
        '<div class="ld">（' + man(Math.max(0, total(p) - lump(p))) + ' お得）</div></div>' +
        '</div>';
    }).join('');

    return '<section class="slide">' + head('SPECIAL PRICING TABLE', '【特別料金表】プラン別機能・価格比較') +
      '<div class="s-body"><div class="ptable' + (cols >= 6 ? ' c5 c6' : (cols >= 5 ? ' c5' : '')) +
      '" style="grid-template-columns:repeat(' + cols + ',1fr);width:100%">' + self + plans + '</div></div></section>';
  }

  function slideDetail(k) {
    var p = state.plans[k], items = unitItems(p), base = basePlan(k);
    var baseItems = base ? unitItems(state.plans[base]) : [];
    var deltaN = base ? items.filter(function (it) { return baseItems.indexOf(it) < 0; }).length : 0;
    var starOn = base && deltaN > 0 && deltaN <= 6;
    var nI = items.length, cls, colN, cap;
    if (nI <= 12) { cls = 'feats'; colN = 2; cap = 12; }
    else if (nI <= 18) { cls = 'feats sm'; colN = 2; cap = 18; }
    else if (nI <= 30) { cls = 'feats sm'; colN = 3; cap = 30; }
    else if (nI <= 45) { cls = 'feats xs'; colN = 3; cap = 45; }
    else { cls = 'feats xs'; colN = 4; cap = 60; }
    var rest = Math.max(0, nI - cap);
    var shown = rest ? items.slice(0, cap - 1) : items;
    var nm = N(p.normalMonthly) > 0
      ? '<div class="nm">通常: ' + num(p.normalMonthly) + '万円×' + num(p.normalMonths || 13) + 'ヶ月 (' + num(normalTotal(p)) + '万円)</div>' : '';
    var bk = p.units.length > 1 ? '<div class="ubk">' + p.units.map(function (u) {
      return '<div><span>' + esc(master(u.key).short) + '</span><span>' + num(u.price) + '万円 × ' + num(u.months) + 'ヶ月</span></div>';
    }).join('') + '</div>' : '';
    var showTri = p.units.length > 0 && p.units.length <= 6;

    return '<section class="slide">' +
      head('PLAN DETAILS', p.label + '：詳細' + (nicknameOf(k) ? '（' + nicknameOf(k) + '）' : '')) +
      '<div class="s-body">' +
      '<div class="card tint dl"><h3 class="card-ttl">' + esc(p.label) + (showTri ? ' 組織図' : ' 構成・特別価格') + '</h3>' +
      (showTri ? '<div class="dtri">' + triangle(p) + '</div>' : '') +
      '<div class="price-box">' + nm +
      '<div class="sp">特別月額: ' + num(monthly(p)) + '万円×' + num(months(p)) + 'ヶ月</div>' +
      '<div class="tt">分割総額: ' + man(total(p)) + '</div>' +
      '<div class="hr"></div>' +
      '<div class="lp">ご一括特別価格:<b>' + man(lump(p)) + '</b></div>' +
      bk + '</div></div>' +
      '<div class="card dr"><h3 class="card-ttl">' + esc(p.label) + ' 実施内容・提供機能（' + items.length + '項目）</h3>' +
      '<ul class="' + cls + '" style="grid-template-columns:repeat(' + colN + ',1fr)">' +
      shown.map(function (it) {
        var isNew = starOn && baseItems.indexOf(it) < 0;
        return '<li' + (isNew ? ' class="st"' : '') + '>' + esc(it) + '</li>';
      }).join('') + (rest ? '<li class="more">ほか ' + (rest + 1) + '項目</li>' : '') + '</ul>' +
      (summaryOf(k) ? '<div class="summary">' + nl2br(summaryOf(k)) + '</div>' : '') +
      '</div></div></section>';
  }

  function slideRoadmap() {
    var m = state.meta;
    return '<section class="slide">' + head('ONBOARDING ROADMAP', 'ご契約から稼働・成果創出までのフロー') +
      '<div class="s-body"><div class="steps" style="width:100%">' +
      state.roadmap.map(function (s, i) {
        var per = or(s.period, i === 0 ? or(m.deadline, '') : (i === 1 ? or(m.startPeriod, '') : ''));
        return '<div class="step' + (i === state.roadmap.length - 1 ? ' last' : '') + '">' +
          '<span class="sn">STEP 0' + (i + 1) + '</span>' +
          '<div class="st">' + esc(s.title) + '</div>' +
          (per ? '<div class="sp">' + esc(per) + '</div>' : '') +
          '<div class="sd">' + nl2br(s.desc) + '</div>' +
          (or(s.foot, '') ? '<div class="sf">' + esc(s.foot) + '</div>' : '') +
          '</div>';
      }).join('') + '</div></div></section>';
  }

  function slideClosing() {
    var m = state.meta;
    return '<section class="slide s-closing"><div>' +
      '<p class="cl-kicker">PARTNERSHIP FOR SUCCESS</p>' +
      '<h1>' + esc(clientName()) + 'の<br>' + esc(or(m.closing, '事業成長を支え続けます')) + '</h1>' +
      (or(m.deadline, '') ? '<div class="cl-dead">特別枠のお申込み期日は【 ' + esc(m.deadline) + ' 】までです</div>' : '') +
      '<div class="cl-foot"><span>担当コンサルタント直通窓口</span><span>' + esc(or(m.provider, '')) + '</span></div>' +
      '</div></section>';
  }

  function buildSlides() {
    var pg = state.pages, out = [];
    if (pg.cover) out.push(slideCover());
    if (pg.background) out.push(slideBackground());
    if (pg.cost) out.push(slideCost());
    if (pg.org) out.push(slideOrg());
    if (pg.basic) out.push(slideBasic());
    if (pg.table) out.push(slideTable());
    if (pg.details) PLAN_KEYS.forEach(function (k) { if (state.plans[k].enabled) out.push(slideDetail(k)); });
    if (pg.roadmap) out.push(slideRoadmap());
    if (pg.closing) out.push(slideClosing());
    return out.filter(function (s) { return s; });
  }


  /* ---------- はみ出し自動調整 ---------- */
  function moreRow(box, tag, label, n) {
    var el = box.querySelector(tag + '.more');
    if (!el) {
      el = document.createElement(tag === 'li' ? 'li' : 'div');
      el.className = 'more';
      box.appendChild(el);
    }
    el.textContent = 'ほか ' + n + label;
    return el;
  }
  function trimLast(box, tag, label) {
    var rows = [], i;
    for (i = 0; i < box.children.length; i++) {
      if (!box.children[i].classList.contains('more')) rows.push(box.children[i]);
    }
    if (rows.length <= 1) return false;
    var cur = box.querySelector('.more'), n = cur ? N(cur.getAttribute('data-n')) : 0;
    rows[rows.length - 1].remove();
    n += 1;
    var el = moreRow(box, tag, label, n);
    el.setAttribute('data-n', n);
    return true;
  }
  function fitBox(box, tag, label) {
    var guard = 0;
    while (box.scrollHeight > box.clientHeight + 1 && guard++ < 120) {
      if (!trimLast(box, tag, label)) break;
    }
  }
  function fitTri(tri) {
    var card = tri.closest('.dl'), guard = 0;
    /* 横方向: ラベルがバー幅を超える場合は文字を縮小 */
    Array.prototype.forEach.call(tri.querySelectorAll('.bar'), function (b) {
      var g = 0, fs = parseFloat(getComputedStyle(b).fontSize);
      while (b.scrollWidth > b.clientWidth + 1 && fs > 6.5 && g++ < 24) {
        fs -= 0.5; b.style.fontSize = fs + 'px';
      }
    });
    while (tri.scrollHeight > tri.clientHeight + 1 && guard++ < 60) {
      var ubk = card ? card.querySelector('.ubk') : null;
      if (ubk && trimLast(ubk, 'div', 'ユニット')) continue;
      var bars = tri.querySelectorAll('.bar');
      if (!bars.length) break;
      var fs = parseFloat(getComputedStyle(bars[0]).fontSize);
      if (fs <= 7.5) break;
      Array.prototype.forEach.call(bars, function (b) {
        b.style.fontSize = (fs - 0.5) + 'px';
        var mh = parseFloat(b.style.maxHeight) || 24;
        b.style.maxHeight = Math.max(11, mh - 1.5) + 'px';
      });
      var g = parseFloat(getComputedStyle(tri).rowGap || getComputedStyle(tri).gap) || 7;
      tri.style.gap = Math.max(2, g - 1) + 'px';
    }
  }
  function shrinkText(el, sel, floor) {
    var list = el.querySelectorAll(sel), guard = 0;
    if (!list.length) return;
    while (el.scrollHeight > el.clientHeight + 1 && guard++ < 40) {
      var changed = false;
      Array.prototype.forEach.call(list, function (t) {
        var fs = parseFloat(getComputedStyle(t).fontSize);
        if (fs > floor) { t.style.fontSize = Math.max(floor, fs - 1.5) + 'px'; changed = true; }
      });
      if (!changed) break;
    }
  }
  function fitSlide(el) {
    Array.prototype.forEach.call(el.querySelectorAll('.feats'), function (u) { fitBox(u, 'li', '項目'); });
    Array.prototype.forEach.call(el.querySelectorAll('.pf'), function (u) { fitBox(u, 'li', '項目'); });
    Array.prototype.forEach.call(el.querySelectorAll('.risks'), function (u) { fitBox(u, 'div', '件'); });
    Array.prototype.forEach.call(el.querySelectorAll('.ubk'), function (u) { fitBox(u, 'div', 'ユニット'); });
    Array.prototype.forEach.call(el.querySelectorAll('.tri'), function (u) { fitTri(u); });
    /* 最終手段: スライド全体がはみ出す場合は見出し・本文を縮小 */
    Array.prototype.forEach.call(el.querySelectorAll('.bp-price'), function (t) {
      var g = 0, fs = parseFloat(getComputedStyle(t).fontSize);
      while (t.scrollWidth > t.clientWidth + 1 && fs > 14 && g++ < 30) {
        fs -= 1; t.style.fontSize = fs + 'px';
      }
    });
    shrinkText(el, '.cover-client, .cover-title, .s-closing h1', 15);
    shrinkText(el, '.lead', 11);
    shrinkText(el, '.s-head h2', 17);
  }
  /* 計測用コンテナで実寸レイアウトを確定させてから書き出す */
  function fittedSlides() {
    var box = document.getElementById('measure');
    if (!box) return buildSlides();
    var out = buildSlides().map(function (html) {
      box.innerHTML = html;
      if (box.firstElementChild) fitSlide(box.firstElementChild);
      return box.innerHTML;
    });
    box.innerHTML = '';
    return out;
  }

  /* ---------- プレビュー ---------- */
  var zoom = 100;
  function renderPreview() {
    var wrap = document.getElementById('preview');
    var slides = fittedSlides();
    var avail = wrap.clientWidth - 48;
    var scale = Math.min(1, avail / 960) * (zoom / 100);
    if (!isFinite(scale) || scale <= 0) scale = 1;
    wrap.innerHTML = slides.map(function (s, i) {
      return '<div class="stage" style="width:' + (960 * scale) + 'px;height:' + (540 * scale) + 'px">' +
        '<span class="pno">' + (i + 1) + ' / ' + slides.length + '</span>' +
        s.replace('<section class="slide', '<section style="transform:scale(' + scale + ');transform-origin:top left" class="slide') +
        '</div>';
    }).join('');
    refreshCalc();
    syncTitle();
  }
  function renderAll() { renderForm(); renderPreview(); }

  /* ---------- 入出力 ---------- */
  /* 保存・印刷時の件名: 【特別料金表】会社名 様 */
  function docName() {
    var c = or(state.meta.company, '').replace(/[\\/:*?"<>|]/g, '').trim();
    return '【特別料金表】' + (c || '御社名') + ' 様';
  }
  function fileName(ext) { return docName() + '.' + ext; }
  /* 印刷（PDFに保存）のときはブラウザがページタイトルを初期ファイル名に使う */
  function syncTitle() {
    var t = or(state.meta.company, '') ? docName() : '特別料金表ビルダー';
    if (document.title !== t) document.title = t;
  }
  /* ---------- アプリ内ダイアログ ----------
   * 公開版（claude.ai の表示枠）ではブラウザ標準の alert / confirm / prompt が
   * 無効化され、confirm は押さなくても「キャンセル」になってしまうため、
   * すべて自前のダイアログに置き換えている。 */
  function modal(o) {
    var ov = document.createElement('div');
    ov.className = 'ovl';
    ov.innerHTML = '<div class="ovl-box" style="width:min(420px,100%)">' +
      '<div class="ovl-h"></div><p class="ovl-p"></p>' +
      (o.input !== undefined ? '<input type="text" class="ovl-in">' : '') +
      '<div class="ovl-b">' +
      (o.cancelText ? '<button type="button" class="ghost ovl-cancel"></button>' : '') +
      '<button type="button" class="ovl-ok"></button></div></div>';
    ov.querySelector('.ovl-h').textContent = o.title || '';
    ov.querySelector('.ovl-p').textContent = o.body || '';
    ov.querySelector('.ovl-ok').textContent = o.okText || 'OK';
    var inp = ov.querySelector('.ovl-in');
    if (inp) inp.value = o.input;
    if (o.cancelText) ov.querySelector('.ovl-cancel').textContent = o.cancelText;
    function close() { ov.remove(); }
    function ok() { var v = inp ? inp.value.trim() : true; close(); if (o.onOk) o.onOk(v); }
    ov.querySelector('.ovl-ok').addEventListener('click', ok);
    if (o.cancelText) ov.querySelector('.ovl-cancel').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && inp) ok();
      if (e.key === 'Escape') close();
    });
    document.body.appendChild(ov);
    if (inp) { inp.focus(); inp.select(); } else ov.querySelector('.ovl-ok').focus();
  }
  function uiAlert(msg, title) { modal({ title: title || 'お知らせ', body: msg, okText: '閉じる' }); }
  function uiConfirm(msg, onOk, okText) {
    modal({ title: '確認', body: msg, okText: okText || '実行', cancelText: 'キャンセル', onOk: onOk });
  }
  function uiPrompt(msg, def, onOk) {
    modal({ title: msg, body: '', input: def == null ? '' : def, okText: '保存', cancelText: 'キャンセル',
      onOk: function (v) { if (v) onOk(v); } });
  }
  function toast(msg, actionLabel, onAction) {
    /* 重ならないように前のトーストは片付ける */
    Array.prototype.forEach.call(document.querySelectorAll('.toast'), function (x) { x.remove(); });
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<span></span>' + (actionLabel ? '<button type="button" class="t-act"></button>' : '');
    el.querySelector('span').textContent = msg;
    if (actionLabel) {
      var btn = el.querySelector('.t-act');
      btn.textContent = actionLabel;
      btn.addEventListener('click', function () { el.remove(); onAction(); });
    }
    document.body.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.remove(); }, 400);
    }, actionLabel ? 9000 : 4000);
  }

  /* 公開版（ダウンロードが使えない環境）は内容を表示してコピーしてもらう */
  function copyModal(name, text) {
    var ov = document.createElement('div');
    ov.className = 'ovl';
    ov.innerHTML = '<div class="ovl-box"><div class="ovl-h">' + esc(name) + '</div>' +
      '<p class="ovl-p">この公開版ではファイルの保存ができないため、内容を表示しています。' +
      '「コピー」を押してテキストエディタに貼り付け、「' + esc(name) + '」という名前で保存してください。</p>' +
      '<textarea class="ovl-t" readonly></textarea>' +
      '<div class="ovl-b"><button class="ovl-copy">コピー</button>' +
      '<button class="ghost ovl-close">閉じる</button></div></div>';
    document.body.appendChild(ov);
    var ta = ov.querySelector('.ovl-t');
    ta.value = text;
    ov.querySelector('.ovl-copy').addEventListener('click', function () {
      var btn = this, ok = false;
      ta.focus(); ta.select();
      try { ok = document.execCommand('copy'); } catch (e) { }
      if (!ok && navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () { btn.textContent = 'コピーしました'; },
          function () { btn.textContent = '手動で選択してコピーしてください'; });
        return;
      }
      btn.textContent = ok ? 'コピーしました' : '手動で選択してコピーしてください';
    });
    ov.querySelector('.ovl-close').addEventListener('click', function () { ov.remove(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
  }

  /* 公開版: ビューアのダウンロード機能に渡す（不可ならコピー用ダイアログ） */
  function saveViaHost(name, data) {
    function fallback() {
      if (typeof data === 'string') copyModal(name, data);
      else uiAlert('この環境ではファイルを保存できませんでした。お手数ですが別のブラウザでお試しください。');
    }
    if (!window.claude || !window.claude.use) { fallback(); return; }
    window.claude.use('downloads').then(function (d) {
      if (!d) { fallback(); return; }
      d.save({ filename: name, data: data }).catch(function (err) {
        var code = err && err.code;
        if (code === 'declined' || code === 'rate_limited') return;
        fallback();
      });
    }, fallback);
  }

  function download(text, name, mime) {
    if (window.ARTIFACT_BUILD) { saveViaHost(name, text); return; }
    var b = new Blob([text], { type: mime + ';charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function exportHtml() {
    var css = document.getElementById('slide-css').textContent;
    var body = fittedSlides().map(function (s) { return '<div class="stage">' + s + '</div>'; }).join('\n');
    download('<!doctype html>\n<html lang="ja"><head><meta charset="utf-8"><title>' +
      esc(docName()) + '</title><style>\n' +
      'body{margin:0;background:#eef1f5;display:flex;flex-direction:column;align-items:center;padding:24px 0;gap:24px}\n' +
      '.stage{box-shadow:0 4px 20px rgba(16,42,69,.16);width:960px;height:540px}\n' +
      '@media print{html,body{background:#fff;padding:0;gap:0;margin:0;display:block}\n' +
      '.stage{box-shadow:none;margin:0 auto;height:539px;overflow:hidden;break-after:auto;page-break-after:auto}\n' +
      '.stage+.stage{break-before:page;page-break-before:always}}\n' +
      css + '\n</style></head><body>\n' + body + '\n</body></html>', fileName('html'), 'text/html');
  }

  /* ---------- PDFの直接生成（ビューアで印刷が使えない場合） ---------- */
  function progressBox(total) {
    var ov = document.createElement('div');
    ov.className = 'ovl';
    ov.innerHTML = '<div class="ovl-box" style="width:min(360px,100%);align-items:center;text-align:center">' +
      '<div class="ovl-h">PDFを作成しています</div>' +
      '<p class="ovl-p" style="margin:0"><b class="pg-n">0</b> / ' + total + ' ページ</p>' +
      '<div class="pg-bar"><i></i></div></div>';
    document.body.appendChild(ov);
    return {
      update: function (n) {
        ov.querySelector('.pg-n').textContent = n;
        ov.querySelector('.pg-bar i').style.width = Math.round(n / total * 100) + '%';
      },
      close: function () { ov.remove(); }
    };
  }

  function pdfReady() {
    return !!(window.html2canvas && window.jspdf && window.jspdf.jsPDF);
  }

  function makePdf() {
    if (!pdfReady()) {
      uiAlert('この環境ではPDFを直接作成できません。\n「HTMLで書き出し」で保存したファイルを開き、ブラウザの印刷からPDFに保存してください。');
      return;
    }
    var slides = fittedSlides();
    var box = document.getElementById('render');
    if (!box || !slides.length) return;
    var pg = progressBox(slides.length), i = 0, pdf;
    try {
      /* 印刷時と同じ 254mm × 142.9mm（720×405pt）で作る */
      pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'pt', format: [720, 405], compress: true });
    } catch (e) { pg.close(); uiAlert('PDFの作成に失敗しました。'); return; }

    function fail() {
      pg.close(); box.innerHTML = '';
      uiAlert('PDFの作成に失敗しました。\n「HTMLで書き出し」で保存したファイルを開き、ブラウザの印刷からPDFに保存してください。');
    }
    function step() {
      if (i >= slides.length) {
        box.innerHTML = '';
        pg.close();
        try { saveViaHost(fileName('pdf'), pdf.output('blob')); } catch (e) { fail(); }
        return;
      }
      box.innerHTML = slides[i];
      var el = box.firstElementChild;
      if (!el) { i++; setTimeout(step, 0); return; }
      window.html2canvas(el, {
        scale: 2.5, backgroundColor: '#ffffff', logging: false, useCORS: false,
        onclone: function (doc) {
          var r = doc.getElementById('render');
          if (r) { r.style.visibility = 'visible'; r.style.opacity = '1'; }
        }
      }).then(function (canvas) {
        try {
          if (i > 0) pdf.addPage([720, 405], 'landscape');
          pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 720, 405);
        } catch (e) { fail(); return; }
        i++; pg.update(i);
        setTimeout(step, 0);
      }, fail);
    }
    setTimeout(step, 30);
  }

  /* ---------- イベント ---------- */
  function onFieldChange(el) {
    var path = el.getAttribute('data-path'), type = el.getAttribute('data-type');
    if (!path) return;
    var v;
    if (type === 'bool') v = el.checked;
    else if (type === 'num') v = el.value === '' ? '' : N(el.value);
    else if (type === 'lines') v = el.value.split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s; });
    else if (type === 'csv') v = el.value.split(/[,、]/).map(function (s) { return s.trim(); }).filter(function (s) { return s; });
    else v = el.value;
    set(path, v);
    save();
    if (el.getAttribute('data-rerender')) renderAll(); else renderPreview();
  }

  function onUnitToggle(el) {
    var k = el.getAttribute('data-plan'), key = el.getAttribute('data-unit'), p = state.plans[k];
    if (el.checked) {
      if (!p.units.some(function (u) { return u.key === key; })) {
        var m = master(key);
        p.units.push({ key: key, price: m.price, months: m.months, members: m.members });
        p.units.sort(function (a, b) {
          var oa = state.unitMaster.findIndex(function (u) { return u.key === a.key; });
          var ob = state.unitMaster.findIndex(function (u) { return u.key === b.key; });
          return oa - ob;
        });
      }
    } else {
      p.units = p.units.filter(function (u) { return u.key !== key; });
    }
    save(); renderAll();
  }

  function templateAction(act, i) {
    var list = state.templates || (state.templates = []);
    var t = list[i];
    if (act === 'tpl-save') {
      var el = document.getElementById('tpl-name');
      var name = el ? el.value.trim() : '';
      if (!name) { uiAlert('テンプレート名を入力してください。'); if (el) el.focus(); return; }
      if (list.some(function (x) { return x.name === name; })) {
        uiConfirm('「' + name + '」は既にあります。別のテンプレートとして追加しますか？', function () {
          list.push(newTemplate(name));
          save(); renderAll();
          toast('「' + name + '」を保存しました');
        }, '追加する');
        return;
      }
      list.push(newTemplate(name));
      save(); renderAll();
      toast('「' + name + '」を保存しました');
      return;
    } else if (act === 'tpl-export') {
      if (!list.length) { uiAlert('書き出すテンプレートがありません。'); return; }
      download(JSON.stringify({ type: 'tokubetsu-ryokin-templates', templates: list }, null, 2),
        '特別料金表_テンプレート.json', 'application/json');
      return;
    } else if (!t) {
      return;
    } else if (act === 'tpl-apply') {
      var prev = templateData();   /* 取り消せるように今の内容を控えておく */
      applyTemplate(t);
      toast('「' + t.name + '」を適用しました', '元に戻す', function () {
        applyTemplate({ data: prev });
        toast('元に戻しました');
      });
      return;
    } else if (act === 'tpl-update') {
      uiConfirm('「' + t.name + '」をいまの内容で上書きします。よろしいですか？', function () {
        t.data = templateData();
        t.savedAt = new Date().toISOString().slice(0, 10);
        save(); renderAll();
        toast('「' + t.name + '」を上書きしました');
      }, '上書きする');
      return;
    } else if (act === 'tpl-rename') {
      uiPrompt('テンプレート名', t.name, function (nm) {
        t.name = nm; save(); renderAll();
      });
      return;
    } else if (act === 'tpl-del') {
      uiConfirm('「' + t.name + '」を削除します。よろしいですか？', function () {
        list.splice(i, 1); save(); renderAll();
        toast('「' + t.name + '」を削除しました');
      }, '削除する');
      return;
    } else { return; }
    save(); renderAll();
  }

  function importTemplates(text) {
    var data = JSON.parse(text);
    var incoming = Array.isArray(data) ? data : (data && data.templates) || (data && data.data ? [data] : null);
    if (!incoming || !incoming.length) throw new Error('テンプレートが入っていません');
    if (!state.templates) state.templates = [];
    var n = 0;
    incoming.forEach(function (t) {
      if (!t || !t.data) return;
      state.templates.push({
        id: 't' + Date.now() + Math.floor(Math.random() * 1000),
        name: String(t.name || '読み込んだテンプレート'),
        savedAt: t.savedAt || new Date().toISOString().slice(0, 10),
        data: t.data
      });
      n++;
    });
    if (!n) throw new Error('テンプレートが入っていません');
    save(); renderAll();
    return n;
  }

  function onAction(el) {
    var act = el.getAttribute('data-act'), i = parseInt(el.getAttribute('data-i'), 10);
    if (act === 'basic-add') {
      state.basic.rows.push({
        name: '新しいプラン', sub: '', price: 0, months: 13, shortPrice: '', shortMonths: 7,
        coverage: (state.basic.steps || []).length, approach: '', field: '', sales: '', bonus: ''
      });
    } else if (act === 'basic-del') {
      if (state.basic.rows.length <= 1) { uiAlert('プランは1つ以上必要です。'); return; }
      state.basic.rows.splice(i, 1);
      var r = N(state.basic.recommend);
      state.basic.recommend = r === i ? -1 : (r > i ? r - 1 : r);
    } else if (act === 'basic-rec') {
      state.basic.recommend = i;
    } else if (act === 'rule-add') {
      if (!state.overlapRules) state.overlapRules = [];
      var mk = state.unitMaster[0] ? state.unitMaster[0].key : '';
      state.overlapRules.push({ enabled: true, priority: mk, drop: mk, keywords: [] });
    } else if (act === 'rule-del') {
      (state.overlapRules || []).splice(i, 1);
    } else if (act.indexOf('tpl-') === 0) {
      return templateAction(act, i);
    } else if (act === 'tbl-edit' || act === 'tbl-reset') {
      var tk = el.getAttribute('data-plan'), tp = state.plans[tk];
      if (!tp) return;
      if (act === 'tbl-edit') tp.tableItems = tableBulletText(tk).split('\n').filter(function (x) { return x; });
      else delete tp.tableItems;
    } else if (act === 'items-edit' || act === 'items-reset') {
      var pk = el.getAttribute('data-plan'), pu = state.plans[pk] && state.plans[pk].units[i];
      if (!pu) return;
      if (act === 'items-edit') pu.items = master(pu.key).items.slice();
      else delete pu.items;
    } else { return; }
    save(); renderAll();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (el && el.closest('#form') && el.tagName === 'BUTTON') onAction(el);
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.closest && el.closest('#form') && el.getAttribute('data-path')) onFieldChange(el);
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el.closest || !el.closest('#form')) return;
    if (el.getAttribute('data-unit')) onUnitToggle(el);
    else if (el.getAttribute('data-act')) onAction(el);
    else if (el.getAttribute('data-path')) onFieldChange(el);
  });

  window.addEventListener('DOMContentLoaded', function () {
    load();
    renderAll();

    var btnPrint = document.getElementById('btn-print');
    if (window.ARTIFACT_BUILD) {
      btnPrint.textContent = 'PDFを作成';
      btnPrint.addEventListener('click', makePdf);
    } else {
      btnPrint.addEventListener('click', function () { window.print(); });
    }
    document.getElementById('btn-html').addEventListener('click', exportHtml);
    document.getElementById('btn-save').addEventListener('click', function () {
      download(JSON.stringify(state, null, 2), fileName('json'), 'application/json');
    });
    document.addEventListener('change', function (e) {
      if (!e.target || e.target.id !== 'tpl-load') return;
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try { toast(importTemplates(r.result) + '件のテンプレートを読み込みました'); }
        catch (err) { uiAlert('読み込めませんでした: ' + err.message); }
      };
      r.readAsText(f, 'utf-8');
      e.target.value = '';
    });

    document.getElementById('file-load').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          state = merge(defaults(), JSON.parse(r.result));
          mergeMaster(); save(); renderAll();
        } catch (err) { uiAlert('読み込めませんでした: ' + err.message); }
        e.target.value = '';
      };
      r.readAsText(f, 'utf-8');
    });
    document.getElementById('btn-reset').addEventListener('click', function () {
      var before = templateData();
      uiConfirm('入力内容をすべて初期状態に戻します。よろしいですか？', function () {
        defaults(); save(); renderAll();
        toast('初期状態に戻しました', '元に戻す', function () {
          applyTemplate({ data: before });
          toast('元に戻しました');
        });
      }, '初期化する');
    });
    var z = document.getElementById('zoom');
    z.addEventListener('input', function () {
      zoom = N(z.value); document.getElementById('zoom-v').textContent = zoom + '%'; renderPreview();
    });
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(renderPreview, 120); });
  });
})();
