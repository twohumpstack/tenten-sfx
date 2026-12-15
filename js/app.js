/*
 * Tenten SFX — app logic
 * A tiny hash-routed single-page app, no libraries needed.
 *
 * Routes
 *   #/                 home: welcome, search, katakana index
 *   #/browse           every SFX, grouped by katakana
 *   #/browse/ka        SFX that start with カ (and ガ)
 *   #/sfx/doki-doki    one entry
 *   #/search/heart     search results
 *   #/tag/emotion      SFX with a tag
 *   #/about            about the dictionary
 */
(() => {
  "use strict";

  /* ---------- Katakana index (gojūon order) ---------- */
  // null = an empty slot in the table (ya/wa rows)
  const KANA_ROWS = [
    [["ア", "a"], ["イ", "i"], ["ウ", "u"], ["エ", "e"], ["オ", "o"]],
    [["カ", "ka"], ["キ", "ki"], ["ク", "ku"], ["ケ", "ke"], ["コ", "ko"]],
    [["サ", "sa"], ["シ", "shi"], ["ス", "su"], ["セ", "se"], ["ソ", "so"]],
    [["タ", "ta"], ["チ", "chi"], ["ツ", "tsu"], ["テ", "te"], ["ト", "to"]],
    [["ナ", "na"], ["ニ", "ni"], ["ヌ", "nu"], ["ネ", "ne"], ["ノ", "no"]],
    [["ハ", "ha"], ["ヒ", "hi"], ["フ", "fu"], ["ヘ", "he"], ["ホ", "ho"]],
    [["マ", "ma"], ["ミ", "mi"], ["ム", "mu"], ["メ", "me"], ["モ", "mo"]],
    [["ヤ", "ya"], null, ["ユ", "yu"], null, ["ヨ", "yo"]],
    [["ラ", "ra"], ["リ", "ri"], ["ル", "ru"], ["レ", "re"], ["ロ", "ro"]],
    [["ワ", "wa"], null, null, null, ["ヲ", "wo"]],
    [["ン", "n"], null, null, null, null],
  ];
  const KANA_LIST = KANA_ROWS.flat().filter(Boolean);
  const KANA_BY_ROMAJI = Object.fromEntries(KANA_LIST.map(([k, r]) => [r, k]));
  const ROMAJI_BY_KANA = Object.fromEntries(KANA_LIST.map(([k, r]) => [k, r]));

  const TAGS = {
    emotion: "Feelings",
    strained: "Strained Voices",
    laugh: "Laughter",
    cry: "Tears",
    body: "Body",
    action: "Movement",
    impact: "Impacts",
    sound: "Sounds",
    voice: "Voices",
    nature: "Nature & Weather",
    light: "Light & Sparkle",
    state: "States & Textures",
  };

  /* ---------- Text helpers ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Tidy up kana: half-width → full-width, and any dakuten typed as a
  // separate ゛ becomes the combining mark, so カ゛ → ガ and ォ゛ stays ォ + ゛
  const normKana = (s) => String(s).replace(/\u309B/g, "\u3099").normalize("NFKC");

  // ひらがな → カタカナ
  const toKatakana = (s) =>
    normKana(s).replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

  // カタカナ → ひらがな (ー stays as is)
  const toHiragana = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

  // ガ → カ, パ → ハ, ヴ → ウ, ォ゛ → オ, and hiragana too (う → ウ): the index letter for an SFX
  const SMALL_TO_LARGE = { ァ: "ア", ィ: "イ", ゥ: "ウ", ェ: "エ", ォ: "オ", ッ: "ツ", ャ: "ヤ", ュ: "ユ", ョ: "ヨ", ヮ: "ワ" };
  const indexKana = (kana) => {
    const first = toKatakana(kana).normalize("NFD").charAt(0);
    return SMALL_TO_LARGE[first] || first;
  };

  // Kana with a dakuten that has no ready-made character (ォ゛, ア゛…):
  // fonts either drop it or swap in a full-size letter, so we draw the
  // mark ourselves with CSS (see .dk in style.css)
  const SMALL_KANA = "ァィゥェォッャュョヮぁぃぅぇぉっゃゅょゎ";
  const kanaHtml = (s) =>
    esc(s).replace(/([^\u3099])\u3099/g, (_, k) =>
      `<span class="dk${SMALL_KANA.includes(k) ? " dk--small" : ""}">${k}</span>`);

  // Capitalise the first letter and make sure it ends with a full stop
  const sentence = (s) => {
    const t = String(s).trim();
    const c = t.charAt(0).toUpperCase() + t.slice(1);
    return /[.!?…]$/.test(c) ? c : `${c}.`;
  };

  const romajiKey = (s) => s.toLowerCase().replace(/[\s'’\-]/g, "");
  const hasKana = (s) => /[぀-ヿ]/.test(s);
  const slugify = (romaji) => romaji.toLowerCase().replace(/'/g, "").trim().replace(/\s+/g, "-");

  /* ---------- Build the dictionary ---------- */
  const usedIds = new Set();
  const ENTRIES = (window.SFX_DATA || []).map(([rawKana, romaji, meaning, note, tags]) => {
    const kana = normKana(rawKana);
    let id = slugify(romaji);
    for (let n = 2; usedIds.has(id); n++) id = `${slugify(romaji)}-${n}`;
    usedIds.add(id);
    return {
      id,
      kana,
      romaji,
      hira: toHiragana(kana),
      meanings: meaning.split(/\s*;\s*/).filter(Boolean),
      note: note || "",
      tags: tags || [],
      index: indexKana(kana),
    };
  });
  const BY_ID = new Map(ENTRIES.map((e) => [e.id, e]));
  const BY_INDEX = ENTRIES.reduce((acc, e) => ((acc[e.index] ||= []).push(e), acc), {});

  /* ---------- Small view pieces ---------- */
  // toggle: on the home page, letters are buttons that roll out a list below the grid
  const kanaGrid = (activeKana = "", { toggle = false } = {}) => {
    const cells = KANA_ROWS.flat()
      .map((cell) => {
        if (!cell) return `<li class="kana-grid__cell kana-grid__cell--empty" aria-hidden="true"></li>`;
        const [kana, romaji] = cell;
        const count = (BY_INDEX[kana] || []).length;
        const hira = toHiragana(kana);
        if (!count) {
          return `<li class="kana-grid__cell"><span class="kana-grid__item kana-grid__item--dud" aria-label="${kana} (${romaji}): no SFX yet">
              <span class="kana-grid__kana" lang="ja">${kana}</span><span class="kana-grid__romaji">${romaji}</span></span></li>`;
        }
        if (toggle) {
          return `<li class="kana-grid__cell"><button type="button" class="kana-grid__item" data-letter="${kana}"
              aria-expanded="false" aria-controls="rollout"
              aria-label="${kana} (${hira}, ${romaji}): ${count} SFX" data-tip="${hira} · ${romaji}">
              <span class="kana-grid__kana" lang="ja">${kana}</span><span class="kana-grid__romaji">${romaji}</span>
              <span class="kana-grid__count" aria-hidden="true">${count}</span></button></li>`;
        }
        const current = kana === activeKana ? ` aria-current="page"` : "";
        return `<li class="kana-grid__cell"><a class="kana-grid__item" href="#/browse/${romaji}"${current}
            aria-label="${kana} (${hira}, ${romaji}): ${count} SFX" data-tip="${hira} · ${romaji}">
            <span class="kana-grid__kana" lang="ja">${kana}</span><span class="kana-grid__romaji">${romaji}</span>
            <span class="kana-grid__count" aria-hidden="true">${count}</span></a></li>`;
      })
      .join("");
    return `<nav class="kana-grid" aria-label="Browse by first katakana"><ol class="kana-grid__list">${cells}</ol></nav>`;
  };

  // The list that rolls out under the home page index: every SFX filed under one letter
  const rolloutHtml = (kana) => {
    const list = BY_INDEX[kana] || [];
    const romaji = ROMAJI_BY_KANA[kana];
    const items = list
      .map((e) => `
        <li><a href="#/sfx/${e.id}">
          <span class="rollout__sfx" lang="ja">${kanaHtml(e.kana)}</span>
          <span class="rollout__romaji">${esc(e.romaji)}</span>
          <span class="rollout__meaning">${esc(sentence(e.meanings[0]))}</span>
        </a></li>`)
      .join("");
    return `
      <div class="rollout__head">
        <span class="rollout__kana" lang="ja">${kana}</span>
        <span class="rollout__info"><span lang="ja">${toHiragana(kana)}</span> · ${romaji} · ${list.length} SFX</span>
        <a class="rollout__more" href="#/browse/${romaji}">Open the <span lang="ja">${kana}</span> page <span class="arrow arrow--next" aria-hidden="true">→</span></a>
      </div>
      <ul class="rollout__list">${items}</ul>`;
  };

  const searchForm = (value = "", { big = false } = {}) => `
    <form class="search${big ? " search--big" : ""}" role="search" data-search>
      <label class="visually-hidden" for="q">Search SFX</label>
      <input id="q" name="q" type="search" value="${esc(value)}" autocomplete="off"
        placeholder="Try ドキドキ, doki or heart.">
      <button type="submit" class="btn btn--opal">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
        <span>Search</span>
      </button>
    </form>`;

  const entryCard = (e) => `
    <li><a class="sfx-card" href="#/sfx/${e.id}">
      <span class="sfx-card__kana" lang="ja">${kanaHtml(e.kana)}</span>
      <span class="sfx-card__romaji">${esc(e.romaji)}</span>
      <span class="sfx-card__meaning">${esc(sentence(e.meanings[0]))}</span>
    </a></li>`;

  const entryList = (list) =>
    list.length ? `<ul class="sfx-list">${list.map(entryCard).join("")}</ul>` : "";

  const tagChips = (tags, { counts = false } = {}) =>
    `<ul class="chips">${tags
      .map((t) => {
        const n = counts ? `<span class="chip__count">${ENTRIES.filter((e) => e.tags.includes(t)).length}</span>` : "";
        return `<li><a class="chip" href="#/tag/${t}">${esc(TAGS[t] || t)}${n}</a></li>`;
      })
      .join("")}</ul>`;

  const dividerHtml = `<div class="divider" aria-hidden="true"><span class="tt tt--lg"></span></div>`;

  /* ---------- Search ---------- */
  function search(query) {
    const q = normKana(query).trim();
    if (!q) return [];
    const scored = [];
    if (hasKana(q)) {
      const k = toKatakana(q);
      for (const e of ENTRIES) {
        const ek = toKatakana(e.kana);   // so SFX written in hiragana are found too
        if (ek === k) scored.push([0, e]);
        else if (ek.startsWith(k)) scored.push([1, e]);
        else if (ek.includes(k)) scored.push([2, e]);
      }
    } else {
      const rk = romajiKey(q);
      const words = q.toLowerCase();
      for (const e of ENTRIES) {
        const er = romajiKey(e.romaji);
        const text = (e.meanings.join(" ") + " " + e.note).toLowerCase();
        if (er === rk) scored.push([0, e]);
        else if (er.startsWith(rk)) scored.push([1, e]);
        else if (new RegExp(`\\b${words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(text)) scored.push([2, e]);
        else if (er.includes(rk) && rk.length > 2) scored.push([3, e]);
      }
    }
    return scored.sort((a, b) => a[0] - b[0]).map(([, e]) => e);
  }

  /* ---------- Views ---------- */
  const views = {
    home() {
      const day = Math.floor(Date.now() / 864e5);
      const pick = ENTRIES[day % ENTRIES.length];
      return {
        title: "Tenten SFX · Sound Effects From Anime, Manga, Fiction and Everyday Japanese",
        nav: "home",
        html: `
        <section class="hero">
          <p class="hero__hello" lang="ja">ようこそ！</p>
          <h1 class="hero__title">Japanese Sound Effects, <span class="nowrap">in Plain English</span></h1>
          <p class="hero__kicker">Anime · Manga · Fiction · Everyday</p>
          <p class="hero__lead">Spotted a <span lang="ja">ドキドキ</span> or a <span lang="ja">ゴゴゴゴ</span> in a manga, an anime or a story and wondered what it means?
            Look it up by its first katakana, or just search.</p>
          ${searchForm("", { big: true })}
          <p class="hero__stat"><b>${ENTRIES.length}</b> SFX So Far · <b>${Object.keys(BY_INDEX).length}</b> Katakana Covered</p>
        </section>

        <div class="home-grid">
          <section class="card card--index" aria-labelledby="index-h">
            <h2 id="index-h" class="card__title"><span lang="ja">五十音</span> Katakana Index</h2>
            <p class="card__hint">Click a letter to see its SFX. Faded letters don't have any yet.</p>
            ${kanaGrid("", { toggle: true })}
          </section>

          <!-- Rolls out below the index (its own row, so the right side keeps the index's height) -->
          <div class="rollout" id="rollout">
            <div class="rollout__inner"><section class="rollout__panel" aria-live="polite" data-rollout></section></div>
          </div>

          <div class="home-side">
            <section class="card card--pick" aria-labelledby="pick-h">
              <h2 id="pick-h" class="card__title"><span lang="ja">今日の擬音</span> SFX of the Day</h2>
              <a class="pick" href="#/sfx/${pick.id}">
                <span class="pick__kana" lang="ja">${kanaHtml(pick.kana)}</span>
                <span class="pick__romaji">${esc(pick.romaji)}</span>
                <span class="pick__meaning">${esc(sentence(pick.meanings.join("; ")))}</span>
              </a>
              <button class="btn btn--ghost" type="button" data-random><span class="tt" aria-hidden="true"></span> Show Me a Random One</button>
            </section>

            <section class="card" aria-labelledby="tips-h">
              <h2 id="tips-h" class="card__title"><span lang="ja">読み方</span> Reading SFX</h2>
              <ul class="tips">
                <li><span class="tips__kana" lang="ja" aria-hidden="true">ッ</span>
                  <p><b>Small ッ at the end</b> cuts the sound off short, like <span lang="ja">ドキッ</span> (a sudden jolt). In romaji it's an apostrophe: <i>doki'</i>.</p></li>
                <li><span class="tips__kana" lang="ja" aria-hidden="true">ー</span>
                  <p><b>A long dash</b> stretches the sound out, as in <span lang="ja">シーン</span> (<i>shiin</i>), the sound of silence.</p></li>
                <li><span class="tips__kana" lang="ja" aria-hidden="true">×2</span>
                  <p><b>Doubled words</b> like <span lang="ja">キラキラ</span> mean the sound or feeling keeps going.</p></li>
              </ul>
            </section>

            <section class="card" aria-labelledby="mood-h">
              <h2 id="mood-h" class="card__title"><span lang="ja">気分で探す</span> Browse by Mood</h2>
              ${tagChips(Object.keys(TAGS), { counts: true })}
            </section>
          </div>
        </div>`,
      };
    },

    browse(romaji) {
      if (romaji) {
        const kana = KANA_BY_ROMAJI[romaji];
        if (!kana) return views.notFound();
        const list = BY_INDEX[kana] || [];
        return {
          title: `${kana} (${romaji}) · Tenten SFX`,
          nav: "browse",
          html: `
          <div class="browse-layout">
            <aside class="browse-layout__index card">${kanaGrid(kana)}</aside>
            <section class="browse-layout__main">
              <header class="page-head">
                <p class="page-head__big" lang="ja">${kana}</p>
                <div>
                  <h1 class="page-head__title">SFX Starting With <span lang="ja">${kana}</span></h1>
                  <p class="page-head__sub"><span lang="ja">${toHiragana(kana)}</span> · ${romaji} · ${list.length} ${list.length === 1 ? "Entry" : "Entries"}
                    · Includes <span lang="ja">゛</span> and <span lang="ja">゜</span> Forms</p>
                </div>
              </header>
              ${list.length ? entryList(list) : `<p class="empty">No SFX start with <span lang="ja">${kana}</span> yet.</p>`}
            </section>
          </div>`,
        };
      }
      const groups = KANA_LIST.filter(([k]) => BY_INDEX[k])
        .map(([k, r]) => `
          <section class="group" aria-labelledby="g-${r}">
            <h2 class="group__title" id="g-${r}"><a href="#/browse/${r}"><span lang="ja">${k}</span> <small>${r}</small></a></h2>
            ${entryList(BY_INDEX[k])}
          </section>`)
        .join("");
      return {
        title: "Browse · Tenten SFX",
        nav: "browse",
        html: `
        <div class="browse-layout">
          <aside class="browse-layout__index card">${kanaGrid()}</aside>
          <section class="browse-layout__main">
            <header class="page-head">
              <p class="page-head__big" lang="ja">五十音</p>
              <div>
                <h1 class="page-head__title">Browse the Dictionary</h1>
                <p class="page-head__sub">All ${ENTRIES.length} SFX, in <span lang="ja">あいうえお</span> order.</p>
              </div>
            </header>
            ${groups}
          </section>
        </div>`,
      };
    },

    sfx(id) {
      const e = BY_ID.get(id);
      if (!e) return views.notFound();
      const siblings = BY_INDEX[e.index];
      const i = siblings.indexOf(e);
      const prev = siblings[i - 1];
      const next = siblings[i + 1];
      const indexRomaji = ROMAJI_BY_KANA[e.index];
      const related = ENTRIES.filter((x) => x !== e && x.tags.some((t) => e.tags.includes(t)))
        .sort((a, b) => b.tags.filter((t) => e.tags.includes(t)).length - a.tags.filter((t) => e.tags.includes(t)).length)
        .slice(0, 6);
      const longKana = e.kana.replace(/\u3099/g, "").length >= 5;
      return {
        title: `${e.kana} (${e.romaji}) · Tenten SFX`,
        nav: "browse",
        html: `
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="#/browse">Browse</a> <span aria-hidden="true">›</span>
          <a href="#/browse/${indexRomaji}"><span lang="ja">${e.index}</span> ${indexRomaji}</a> <span aria-hidden="true">›</span>
          <span aria-current="page" lang="ja">${kanaHtml(e.kana)}</span>
        </nav>

        <article class="entry">
          <header class="entry__head">
            <h1 class="entry__kana${longKana ? " entry__kana--long" : ""}" lang="ja">${kanaHtml(e.kana)}</h1>
            <dl class="entry__readings">
              <div><dt>Hiragana</dt><dd lang="ja">${kanaHtml(e.hira)}</dd></div>
              <div><dt>Romaji</dt><dd>${esc(e.romaji)}</dd></div>
            </dl>
          </header>

          <section class="entry__body" aria-labelledby="meaning-h">
            <h2 id="meaning-h" class="entry__label">Meaning${e.meanings.length > 1 ? "s" : ""}</h2>
            <ol class="entry__meanings">${e.meanings.map((m) => `<li>${esc(sentence(m))}</li>`).join("")}</ol>
            ${e.note ? `<p class="entry__note"><span class="tt" aria-hidden="true"></span> ${esc(sentence(e.note))}</p>` : ""}
            ${e.tags.length ? `<h2 class="entry__label">Mood</h2>${tagChips(e.tags)}` : ""}
          </section>

          <nav class="entry__pager" aria-label="More in ${e.index}">
            ${prev ? `<a class="btn btn--ghost" href="#/sfx/${prev.id}" rel="prev"><span class="arrow arrow--prev" aria-hidden="true">←</span> <span lang="ja">${kanaHtml(prev.kana)}</span></a>` : "<span></span>"}
            <button class="btn btn--ghost" type="button" data-random><span class="tt" aria-hidden="true"></span> Random</button>
            ${next ? `<a class="btn btn--ghost" href="#/sfx/${next.id}" rel="next"><span lang="ja">${kanaHtml(next.kana)}</span> <span class="arrow arrow--next" aria-hidden="true">→</span></a>` : "<span></span>"}
          </nav>
        </article>

        ${related.length ? `${dividerHtml}<section aria-labelledby="rel-h"><h2 id="rel-h" class="section-title">Similar SFX</h2>${entryList(related)}</section>` : ""}`,
      };
    },

    search(raw = "") {
      const q = raw;
      const results = search(q);
      return {
        title: q ? `“${q}” · Search · Tenten SFX` : "Search · Tenten SFX",
        nav: "",
        keepFocus: true,
        html: `
        <header class="page-head page-head--search">
          <h1 class="page-head__title">Search</h1>
          ${searchForm(q, { big: true })}
        </header>
        <div data-results>${resultsHtml(q, results)}</div>`,
      };
    },

    tag(t) {
      if (!TAGS[t]) return views.notFound();
      const list = ENTRIES.filter((e) => e.tags.includes(t));
      return {
        title: `${TAGS[t]} · Tenten SFX`,
        nav: "",
        html: `
        <header class="page-head">
          <p class="page-head__big" aria-hidden="true"><span class="tt tt--xl"></span></p>
          <div>
            <h1 class="page-head__title">${esc(TAGS[t])}</h1>
            <p class="page-head__sub">${list.length} SFX · <a href="#/">See Other Moods</a></p>
          </div>
        </header>
        ${entryList(list)}`,
      };
    },

    about() {
      return {
        title: "About · Tenten SFX",
        nav: "about",
        html: `
        <article class="prose card">
          <h1>About Tenten SFX <span lang="ja">について</span></h1>
          <p>Manga, anime, Japanese fiction and everyday conversation are full of <span lang="ja">オノマトペ</span> (<i>onomatope</i>):
            <span lang="ja">擬音語</span> (<i>giongo</i>, sounds) and
            <span lang="ja">擬態語</span> (<i>gitaigo</i>, words that describe a feeling or state rather than a noise).
            They rarely appear in a normal dictionary.
            Tenten SFX collects them in one place with short, plain-English meanings.</p>

          <h2>Drawn, Heard, Typed and Spoken</h2>
          <ul>
            <li><b>Drawn</b> in manga, as hand-lettered sound effects right in the panels.</li>
            <li><b>Heard</b> in anime, spoken aloud in dialogue, like a sudden <span lang="ja">ハッ</span> or a sleepy <span lang="ja">うとうと</span>.</li>
            <li><b>Typed</b> in light novels, web novels and fan fiction, where writers stretch and bend them with keyboard tricks
              like <span lang="ja">あぁぁ</span>, <span lang="ja">っっ</span> and dakuten on vowels.</li>
            <li><b>Spoken</b> in everyday conversation, in words so common people forget they're onomatope,
              like <span lang="ja">ペコペコ</span> (starving) or <span lang="ja">ギリギリ</span> (just barely).</li>
          </ul>

          <h2>How to Use It</h2>
          <ul>
            <li><b>Browse</b> by the first katakana of the SFX. Voiced forms live with their plain letter, so
              <span lang="ja">ガーン</span> is under <span lang="ja">カ</span> and <span lang="ja">パチパチ</span> is under <span lang="ja">ハ</span>.</li>
            <li><b>Search</b> in katakana, hiragana, romaji or English: <span lang="ja">どきどき</span>, <i>doki</i> and <i>heart</i> all find <span lang="ja">ドキドキ</span>.</li>
            <li><b>Browse by mood</b> from the home page to see every laugh, impact or tear-jerker together.</li>
          </ul>

          <h2>Reading the Romaji</h2>
          <p>An apostrophe at the end, as in <i>doki'</i>, stands for a small <span lang="ja">ッ</span>: the sound stops suddenly,
            like a sharp intake of breath. A doubled vowel, as in <i>gaan</i>, is a long <span lang="ja">ー</span>.</p>

          <h2>Dakuten Where They Don't Belong</h2>
          <p>Normally the dakuten (<span lang="ja">゛</span>) only goes on letters like <span lang="ja">カ</span> → <span lang="ja">ガ</span>.
            Manga break that rule on purpose: a dakuten on a vowel, as in <span lang="ja">${kanaHtml(normKana("ォ゛ェ"))}</span> or
            <span lang="ja">${kanaHtml(normKana("ア゛ア゛ア゛"))}</span>, makes the sound rough, strained or guttural.
            You'll find these under <a href="#/tag/strained">Strained</a>.</p>

          <h2>Why “Tenten”?</h2>
          <p><span lang="ja">てんてん</span> (<i>tenten</i>, “dot dot”) is the everyday name for the dakuten, the two little marks in
            <span lang="ja">゛</span>. They turn <span lang="ja">カ</span> into <span lang="ja">ガ</span> and a plain vowel into a strangled
            <span lang="ja">${kanaHtml(normKana("ア゛"))}</span>, so they're the marks that make sound effects loud, rough and fun.</p>

          <h2>A Note on Meanings</h2>
          <p>The same SFX can mean different things depending on the panel. <span lang="ja">ゴロゴロ</span> might be thunder,
            a cat purring, or someone lazing on the sofa. The meanings here are a starting point: let the picture decide.</p>
        </article>`,
      };
    },

    notFound() {
      return {
        title: "Not Found · Tenten SFX",
        nav: "",
        html: `
        <section class="card empty-state">
          <p class="empty-state__kana" lang="ja">シーン</p>
          <h1>Nothing Here…</h1>
          <p>That page doesn't exist. (<span lang="ja">シーン</span> is the sound of silence.)</p>
          <a class="btn btn--opal" href="#/">Back Home</a>
        </section>`,
      };
    },
  };

  function resultsHtml(q, results) {
    if (!q.trim()) return `<p class="empty">Type a word in Japanese or English to start.</p>`;
    if (!results.length)
      return `<p class="empty">No SFX match “${esc(q)}”. Try fewer letters, or <a href="#/browse">browse the index</a>.</p>`;
    return `<p class="results-count" role="status">${results.length} ${results.length === 1 ? "Match" : "Matches"} for “${esc(q)}”</p>${entryList(results)}`;
  }

  /* ---------- Router ---------- */
  const main = document.getElementById("main");

  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const [page, ...rest] = parts;
    let arg = rest.join("/");
    try { arg = decodeURIComponent(arg); } catch {}
    switch (page) {
      case "":
        return views.home();
      case "browse":
        return views.browse(arg);
      case "sfx":
        return views.sfx(arg);
      case "search":
        return views.search(arg);
      case "tag":
        return views.tag(arg);
      case "about":
        return views.about();
      default:
        return views.notFound();
    }
  }

  function render() {
    const view = parseHash();
    main.innerHTML = view.html;
    document.title = view.title;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === view.nav) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    closeMenu(false);
    window.scrollTo({ top: 0 });
    if (view.keepFocus) {
      const input = main.querySelector("#q");
      input?.focus();
      input?.setSelectionRange(input.value.length, input.value.length);
    } else if (renderedOnce) {
      main.focus({ preventScroll: true });
    }
    renderedOnce = true;
    // Tell any effects scripts (js/effects.js) that a new page is on screen
    document.dispatchEvent(new CustomEvent("sfx:render", { detail: { page: location.hash || "#/" } }));
  }
  let renderedOnce = false;

  window.addEventListener("hashchange", render);

  /* ---------- Skip link ---------- */
  // "#main" would be read as a page address by the router, so the skip
  // link moves focus itself instead of changing the hash
  document.querySelector(".skip-link")?.addEventListener("click", (ev) => {
    ev.preventDefault();
    main.focus();
    main.scrollIntoView();
  });

  /* ---------- Search form + live results ---------- */
  main.addEventListener("submit", (ev) => {
    const form = ev.target.closest("[data-search]");
    if (!form) return;
    ev.preventDefault();
    const q = form.q.value.trim();
    location.hash = `#/search/${encodeURIComponent(q)}`;
  });

  main.addEventListener("input", (ev) => {
    if (ev.target.id !== "q") return;
    const box = main.querySelector("[data-results]");
    if (!box) return; // only live-update on the search page
    const q = ev.target.value;
    box.innerHTML = resultsHtml(q, search(q));
    history.replaceState(null, "", `#/search/${encodeURIComponent(q)}`);
    document.title = q ? `“${q}” · Search · Tenten SFX` : "Search · Tenten SFX";
  });

  main.addEventListener("click", (ev) => {
    const letterBtn = ev.target.closest("[data-letter]");
    if (letterBtn) return toggleRollout(letterBtn);
    if (!ev.target.closest("[data-random]")) return;
    const current = location.hash.split("/")[2];
    let e;
    do e = ENTRIES[Math.floor(Math.random() * ENTRIES.length)];
    while (ENTRIES.length > 1 && e.id === current);
    location.hash = `#/sfx/${e.id}`;
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Aim the rollout pointer triangle at the clicked letter (measured from the panel's padding edge)
  function positionRolloutPointer(btn, panel) {
    const box = panel.querySelector(".rollout__panel");
    if (!btn || !box) return;
    const b = btn.getBoundingClientRect();
    const r = box.getBoundingClientRect();
    const x = b.left + b.width / 2 - (r.left + box.clientLeft);
    const min = 36;
    const max = Math.max(min, box.clientWidth - 36);
    panel.style.setProperty("--pointer-x", `${Math.min(max, Math.max(min, x))}px`);
  }

  // Open a letter's list, switch to another letter, or close it if it's already open
  function toggleRollout(btn) {
    const panel = main.querySelector("#rollout");
    const wasThisOpen = btn.getAttribute("aria-expanded") === "true";
    const wasPanelOpen = panel.classList.contains("open");
    main.querySelectorAll("[data-letter]").forEach((b) => b.setAttribute("aria-expanded", "false"));
    if (wasThisOpen) {
      panel.classList.remove("open");
      return;
    }
    panel.querySelector("[data-rollout]").innerHTML = rolloutHtml(btn.dataset.letter);
    btn.setAttribute("aria-expanded", "true");
    positionRolloutPointer(btn, panel);
    panel.classList.add("open");
    // once it has finished rolling out, scroll just enough to show all of it
    const reduce = reduceMotion.matches;
    const show = () => panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    if (reduce || wasPanelOpen) {
      show();
    } else {
      const onEnd = (ev) => {
        if (ev.target !== panel || ev.propertyName !== "grid-template-rows") return;
        panel.removeEventListener("transitionend", onEnd);
        if (panel.classList.contains("open")) show();
      };
      panel.addEventListener("transitionend", onEnd);
    }
  }

  window.addEventListener("resize", () => {
    const panel = main.querySelector("#rollout.open");
    const activeBtn = main.querySelector('[data-letter][aria-expanded="true"]');
    if (panel && activeBtn) positionRolloutPointer(activeBtn, panel);
  });

  /* ---------- Menu: top bar on desktop, side drawer on small screens ---------- */
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  const scrim = document.querySelector(".nav-scrim");

  function openMenu() {
    document.body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    scrim.hidden = false;
    nav.querySelector("a")?.focus();
  }
  function closeMenu(returnFocus = true) {
    if (!document.body.classList.contains("menu-open")) return;
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    scrim.hidden = true;
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener("click", () =>
    document.body.classList.contains("menu-open") ? closeMenu() : openMenu()
  );
  scrim.addEventListener("click", () => closeMenu());
  // Close the drawer when a menu link is tapped, even one for the page you're already on
  nav.addEventListener("click", (ev) => ev.target.closest("a") && closeMenu(false));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeMenu();
  });
  window.matchMedia("(max-width: 48em)").addEventListener("change", (m) => !m.matches && closeMenu(false));

  /* ---------- Drifting broken shards ---------- */
  const SHARD_SHAPES = [
    "polygon(0 10%, 100% 0, 35% 100%)",
    "polygon(15% 0, 100% 30%, 70% 100%, 0 75%)",
    "polygon(0 0, 100% 45%, 20% 100%)",
    "polygon(30% 0, 100% 15%, 85% 90%, 0 100%, 10% 40%)",
  ];
  const shards = document.querySelector(".shards");
  function initShards() {
    if (!shards || shards.children.length) return;
    const rand = (min, max) => min + Math.random() * (max - min);
    for (let i = 0; i < 12; i++) {
      const p = document.createElement("span");
      p.className = "shard";
      p.style.setProperty("--clip", SHARD_SHAPES[Math.floor(Math.random() * SHARD_SHAPES.length)]);
      p.style.setProperty("--x", `${rand(0, 100)}vw`);
      p.style.setProperty("--size", `${rand(5, 10)}px`);
      p.style.setProperty("--fall", `${rand(16, 30)}s`);
      p.style.setProperty("--sway", `${rand(3, 6)}s`);
      p.style.setProperty("--drift", `${rand(-12, 12)}vw`);
      p.style.setProperty("--delay", `${rand(-22, 0)}s`);
      p.style.setProperty("--spin", `${rand(180, 540)}deg`);
      shards.appendChild(p);
    }
  }
  if (!reduceMotion.matches) initShards();
  reduceMotion.addEventListener("change", (m) => !m.matches && initShards());

  // First render waits until every script on the page (including an
  // effects.js loaded after this file) is ready to listen for "sfx:render"
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
