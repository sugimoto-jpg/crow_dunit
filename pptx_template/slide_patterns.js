// =========================================================
// AIDMA proposal-deck pattern library (self-contained, no external image assets)
// Typography rules in force:
//   - ONE font family for everything (heading + body): Noto Sans CJK JP
//   - body baseline 17pt, subheadings ~1.35x, main titles ~2.0x
//   - no text below 14pt anywhere (footnotes/captions included) — DADS floor
//   - generous line spacing + padding; max 2-3 dense columns per row
// =========================================================
const VIOLET = "6D28D9";
const PINK = "D6409F";
const ORANGE = "F97316";
const CHARCOAL = "201133";
const GRAY = "615A70";
const WHITE = "FFFFFF";
const CARD_BG = "FBF7FF";
const LINE = "E9DCFB";
const BG_WASH = "F8F5FC";

const FONT = "Noto Sans CJK JP";
// Keep old names as aliases so any call site that still references FONT_HEAD/FONT_BODY keeps working.
const FONT_HEAD = FONT;
const FONT_BODY = FONT;

const BODY = 17; // baseline body text, slide context (16-18pt rule)
const BODY_SM = 15; // secondary/dense body text, still well above the 12pt floor
const SUBHEAD = 23; // 1.35x body
const HEAD = 34; // 2.0x body (section titles)
const HERO_HEAD = 36; // top-level hero/title headline
const CAPTION = 14; // footnotes/sources/page numbers — DADS floor: notes must not go below 14pt
const KICKER = 15; // small eyebrow label

function hexToRgb(hex) {
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}
function lerp(a, b, t) {
  return Math.round(a + (b - a) * t);
}
function mix(c1, c2, t) {
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  return [lerp(r1, r2, t), lerp(g1, g2, t), lerp(b1, b2, t)].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
}

module.exports = function makeLib() {
  function newShadow() {
    return { type: "outer", color: "4C1D95", opacity: 0.18, blur: 10, offset: 4, angle: 90 };
  }

  // Icon-name -> simple, font-safe glyph. Purely decorative; not meant to be literal pictograms.
  const GLYPH = {
    star: "\u2605", medal: "\u2605", bolt: "\u25C6", bullseye: "\u25CE", moneyCheck: "\u00A5",
    briefcase: "\u25A3", userClock: "\u25B2", chartLine: "\u2197", handshake: "\u2713",
    search: "\u25CF", database: "\u25A0", mapMarked: "\u25B2", shieldCheck: "\u2713",
    laptop: "\u25A3", route: "\u2192", users: "\u25CF", bookOpen: "\u25C6",
  };

  function addBg(slide) {
    slide.background = { color: BG_WASH };
  }
  function addHeroBg(slide) {
    const bands = 48;
    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1);
      const color = t < 0.5 ? mix(VIOLET, PINK, t / 0.5) : mix(PINK, ORANGE, (t - 0.5) / 0.5);
      const w = 13.3 / bands + 0.03;
      slide.addShape("rect", { x: (13.3 / bands) * i, y: 0, w, h: 7.5, fill: { color }, line: { type: "none" } });
    }
  }
  function addGradBar(slide, x, y, w, h) {
    slide.addShape("rect", { x, y, w: w / 2, h, fill: { color: VIOLET }, line: { type: "none" } });
    slide.addShape("rect", { x: x + w / 2, y, w: w / 2, h, fill: { color: PINK }, line: { type: "none" } });
  }
  function addIconChip(slide, { x, y, d, icon, bg = VIOLET, glyphColor = WHITE }) {
    slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color: bg }, line: { type: "none" } });
    const glyph = GLYPH[icon] || "\u25CF";
    slide.addText(glyph, { x, y: y - 0.02, w: d, h: d, fontFace: FONT, fontSize: Math.round(d * 26), bold: true, color: glyphColor, align: "center", valign: "middle", margin: 0 });
  }
  function addPageNum(slide, n) {
    slide.addText(String(n).padStart(2, "0"), { x: 12.45, y: 7.08, w: 0.7, h: 0.34, fontFace: FONT, fontSize: CAPTION, bold: true, color: VIOLET, align: "right", margin: 0 });
    slide.addText("AIDMA Holdings", { x: 0.5, y: 7.08, w: 3.2, h: 0.34, fontFace: FONT, fontSize: CAPTION, color: GRAY, align: "left", margin: 0 });
  }
  function addPageNumOnDark(slide, n) {
    slide.addText(String(n).padStart(2, "0"), { x: 12.45, y: 7.08, w: 0.7, h: 0.34, fontFace: FONT, fontSize: CAPTION, bold: true, color: WHITE, align: "right", margin: 0 });
    slide.addText("AIDMA Holdings", { x: 0.5, y: 7.08, w: 3.2, h: 0.34, fontFace: FONT, fontSize: CAPTION, color: "F3E8FF", align: "left", margin: 0 });
  }
  // Fixed vertical rhythm for every content slide's header block, so every
  // pattern below starts its body content at the same two anchors.
  // Order top-to-bottom: kicker (0.34–0.72) -> gradient bar (0.76–0.81) ->
  // title (0.88, up to 2 lines) -> [subtitle] -> body content.
  const TITLE_Y = 0.88, TITLE_H = 1.05;
  const SUBTITLE_Y = 2.02, SUBTITLE_H = 0.46;
  const CONTENT_Y_NO_SUB = 2.08;
  const CONTENT_Y_WITH_SUB = 2.62;
  function addSlideTitle(slide, kicker, title, opts = {}) {
    const titleColor = opts.onDark ? WHITE : CHARCOAL;
    const kickerColor = opts.onDark ? "FBCFE8" : PINK;
    slide.addText(kicker, { x: 0.6, y: 0.34, w: 11, h: 0.38, fontFace: FONT, fontSize: KICKER, bold: true, color: kickerColor, charSpacing: 2, margin: 0 });
    addGradBar(slide, 0.62, 0.76, 0.6, 0.05);
    slide.addText(title, { x: 0.6, y: TITLE_Y, w: 12.3, h: TITLE_H, fontFace: FONT, fontSize: HEAD, bold: true, color: titleColor, lineSpacingMultiple: 1.12, margin: 0, valign: "top" });
  }
  function addSubtitle(slide, text) {
    slide.addText(text, { x: 0.6, y: SUBTITLE_Y, w: 12.1, h: SUBTITLE_H, fontFace: FONT, fontSize: BODY_SM, color: GRAY, lineSpacingMultiple: 1.25, margin: 0 });
  }
  function addFootnote(slide, text, { y = 6.92, color = GRAY } = {}) {
    slide.addText(text, { x: 0.6, y, w: 12.1, h: 0.32, fontFace: FONT, fontSize: CAPTION, italic: true, color, margin: 0 });
  }

  // Pattern 1: Title slide
  function addTitleSlide(pres, { eyebrow = "PROPOSAL", titleMain, subline, company = "", contact, sender = "株式会社アイドマ・ホールディングス　杉本賢亮", date = "", footnote = "" }) {
    const s = pres.addSlide();
    addHeroBg(s);
    s.addText(eyebrow, { x: 0.9, y: 0.75, w: 6, h: 0.45, fontFace: FONT, fontSize: KICKER + 2, bold: true, color: "FBCFE8", charSpacing: 4, margin: 0 });
    s.addText(titleMain, { x: 0.9, y: 1.35, w: 11.3, h: 2.1, fontFace: FONT, fontSize: HERO_HEAD, bold: true, color: WHITE, lineSpacingMultiple: 1.22, margin: 0 });
    if (subline) s.addText(subline, { x: 0.9, y: 3.55, w: 10.9, h: 0.7, fontFace: FONT, fontSize: SUBHEAD - 6, italic: true, color: "F3E8FF", lineSpacingMultiple: 1.3, margin: 0 });
    s.addShape("line", { x: 0.9, y: 5.0, w: 0, h: 1.0, line: { color: "FBCFE8", width: 3 } });
    s.addText([
      { text: "For ", options: { color: "F3E8FF" } },
      { text: (company ? company + "　" : "") + contact, options: { color: WHITE, bold: true } },
    ], { x: 1.15, y: 5.0, w: 10.5, h: 0.45, fontFace: FONT, fontSize: SUBHEAD - 5, margin: 0 });
    s.addText(sender, { x: 1.15, y: 5.48, w: 8, h: 0.4, fontFace: FONT, fontSize: BODY, color: "F3E8FF", margin: 0 });
    if (date) s.addText(date, { x: 1.15, y: 5.86, w: 4, h: 0.4, fontFace: FONT, fontSize: BODY, color: "F3E8FF", margin: 0 });
    if (footnote) s.addText(footnote, { x: 0.9, y: 6.7, w: 10.9, h: 0.3, fontFace: FONT, fontSize: CAPTION, italic: true, color: "E9D5FF", margin: 0 });
    return s;
  }

  // Pattern 2: Agenda (max 5 rows, full-width)
  function addAgendaSlide(pres, { kicker = "AGENDA", title = "本日のご説明内容", items }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    const n = items.length;
    const cw = 12.1, x0 = 0.6, y0 = CONTENT_Y_NO_SUB, gap = 0.16;
    const ch = (7.0 - y0 - gap * (n - 1)) / n;
    items.forEach(([icon, itemTitle, desc], i) => {
      const y = y0 + i * (ch + gap);
      s.addShape("roundRect", { x: x0, y, w: cw, h: ch, rectRadius: 0.12, fill: { color: CARD_BG }, line: { type: "none" }, shadow: newShadow() });
      const d = Math.min(0.64, ch - 0.26);
      addIconChip(s, { x: x0 + 0.26, y: y + (ch - d) / 2, d, icon });
      s.addText(itemTitle, { x: x0 + 1.15, y, w: 4.1, h: ch, fontFace: FONT, fontSize: SUBHEAD - 3, bold: true, color: CHARCOAL, valign: "middle", margin: 0 });
      s.addText(desc, { x: x0 + 5.5, y, w: cw - 5.8, h: ch, fontFace: FONT, fontSize: BODY_SM, color: GRAY, valign: "middle", lineSpacingMultiple: 1.25, margin: 0 });
    });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 3: Bullet cards (3 across)
  function addBulletCardsSlide(pres, { kicker, title, subtitle, cards }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const topY = subtitle ? CONTENT_Y_WITH_SUB : CONTENT_Y_NO_SUB;
    const cw = 3.85, gap = 0.28, x0 = 0.6, y0 = topY, ch = 7.0 - topY - 0.32;
    cards.forEach((c, i) => {
      const x = x0 + i * (cw + gap);
      s.addShape("roundRect", { x, y: y0, w: cw, h: ch, rectRadius: 0.14, fill: { color: CARD_BG }, line: { type: "none" }, shadow: newShadow() });
      addIconChip(s, { x: x + (cw - 0.95) / 2, y: y0 + 0.32, d: 0.95 });
      s.addText(c.title, { x: x + 0.22, y: y0 + 1.5, w: cw - 0.44, h: 0.55, fontFace: FONT, fontSize: SUBHEAD - 3, bold: true, color: CHARCOAL, align: "center", margin: 0, lineSpacingMultiple: 1.15 });
      const bulletText = c.lines.map((t, idx) => ({ text: t, options: { bullet: { code: "25CF", indent: 16 }, breakLine: idx < c.lines.length - 1, color: GRAY } }));
      s.addText(bulletText, { x: x + 0.32, y: y0 + 2.2, w: cw - 0.64, h: ch - 2.45, fontFace: FONT, fontSize: BODY_SM, lineSpacingMultiple: 1.35, paraSpaceAfter: 9, valign: "top", margin: 0 });
    });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 4: Icon cards (3 across)
  function addIconCardsSlide(pres, { kicker, title, subtitle, cards, variant = "light", banner }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const dark = variant === "dark";
    const cw = 3.85, gap = 0.28, x0 = 0.6, y0 = subtitle ? CONTENT_Y_WITH_SUB : CONTENT_Y_NO_SUB;
    const ch = banner ? 3.15 : (subtitle ? 4.05 : 4.35);
    cards.forEach((c, i) => {
      const x = x0 + i * (cw + gap);
      s.addShape("roundRect", { x, y: y0, w: cw, h: ch, rectRadius: 0.14, fill: { color: dark ? VIOLET : CARD_BG }, line: { type: "none" }, shadow: newShadow() });
      addIconChip(s, { x: x + (cw - 0.9) / 2, y: y0 + 0.3, d: 0.9, icon: c.icon, bg: dark ? WHITE : VIOLET, glyphColor: dark ? VIOLET : WHITE });
      s.addText(c.title, { x: x + 0.22, y: y0 + 1.32, w: cw - 0.44, h: 0.72, fontFace: FONT, fontSize: SUBHEAD - 4, bold: true, color: dark ? WHITE : CHARCOAL, align: "center", margin: 0, lineSpacingMultiple: 1.2 });
      s.addText(c.desc, { x: x + 0.3, y: y0 + 2.1, w: cw - 0.6, h: ch - 2.3, fontFace: FONT, fontSize: BODY_SM, color: dark ? "F3E8FF" : GRAY, align: "center", lineSpacingMultiple: 1.32, margin: 0 });
    });
    if (banner) {
      const by = y0 + ch + 0.24;
      s.addShape("roundRect", { x: x0, y: by, w: cw * 3 + gap * 2, h: 0.8, rectRadius: 0.1, fill: { color: VIOLET }, line: { type: "none" } });
      s.addText(banner, { x: x0 + 0.3, y: by, w: cw * 3 + gap * 2 - 0.6, h: 0.8, fontFace: FONT, fontSize: SUBHEAD - 4, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    }
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 5: Stat cards (up to 3)
  function addStatCardsSlide(pres, { kicker, title, subtitle, stats, source }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const n = stats.length;
    const gap = 0.28, x0 = 0.6, y0 = CONTENT_Y_WITH_SUB, ch = 4.0;
    const cw = (12.1 - gap * (n - 1)) / n;
    stats.forEach((st, i) => {
      const x = x0 + i * (cw + gap);
      const multiline = st.big.includes("\n");
      s.addShape("roundRect", { x, y: y0, w: cw, h: ch, rectRadius: 0.12, fill: { color: CARD_BG }, line: { type: "none" }, shadow: newShadow() });
      s.addShape("rect", { x: x + 0.3, y: y0 + 0.3, w: 0.5, h: 0.07, fill: { color: st.color }, line: { type: "none" } });
      s.addText(st.big, { x: x + 0.3, y: y0 + 0.46, w: cw - 0.6, h: 0.62, fontFace: FONT, fontSize: st.big.length > 7 || multiline ? SUBHEAD : SUBHEAD + 8, bold: true, color: st.color, lineSpacingMultiple: 1.05, margin: 0 });
      s.addText(st.label, { x: x + 0.3, y: y0 + (multiline ? 1.18 : 1.12), w: cw - 0.6, h: 0.78, fontFace: FONT, fontSize: SUBHEAD - 6, bold: true, color: CHARCOAL, lineSpacingMultiple: 1.2, margin: 0 });
      s.addShape("line", { x: x + 0.3, y: y0 + 2.02, w: cw - 0.6, h: 0, line: { color: LINE, width: 1 } });
      s.addText(st.caption, { x: x + 0.3, y: y0 + 2.18, w: cw - 0.6, h: ch - 2.4, fontFace: FONT, fontSize: BODY_SM, color: GRAY, lineSpacingMultiple: 1.3, margin: 0 });
    });
    if (source) s.addText("出典：" + source, { x: 0.6, y: y0 + ch + 0.14, w: 12.1, h: 0.36, fontFace: FONT, fontSize: CAPTION, italic: true, color: GRAY, margin: 0 });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 6: Hero proposal
  function addHeroProposalSlide(pres, { eyebrow = "OUR PROPOSAL", headline, body, tags, tagNote, steps }, pageNum) {
    const s = pres.addSlide();
    addHeroBg(s);
    s.addText(eyebrow, { x: 0.9, y: 0.45, w: 8, h: 0.4, fontFace: FONT, fontSize: KICKER + 1, bold: true, color: "FBCFE8", charSpacing: 3, margin: 0 });
    s.addText(headline, { x: 0.9, y: 0.88, w: 11.4, h: 1.1, fontFace: FONT, fontSize: SUBHEAD + 2, bold: true, color: WHITE, lineSpacingMultiple: 1.22, margin: 0 });
    s.addText(body, { x: 0.9, y: 2.05, w: 11.0, h: 1.55, fontFace: FONT, fontSize: BODY_SM, color: "F3E8FF", lineSpacingMultiple: 1.4, margin: 0 });
    let tx = 0.9;
    const ty = 3.78;
    tags.forEach((t) => {
      const tw = 0.5 + t.length * 0.25;
      s.addShape("roundRect", { x: tx, y: ty, w: tw, h: 0.55, rectRadius: 0.27, fill: { color: WHITE }, line: { type: "none" } });
      s.addText(t, { x: tx, y: ty, w: tw, h: 0.55, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: VIOLET, align: "center", valign: "middle", margin: 0 });
      tx += tw + 0.15;
    });
    const fits = (tx + 0.1 + 3.3) <= 13.0;
    if (tagNote) {
      if (fits) {
        s.addText(tagNote, { x: tx + 0.1, y: ty + 0.1, w: 3.3, h: 0.4, fontFace: FONT, fontSize: CAPTION, italic: true, color: "FBCFE8", margin: 0 });
      } else {
        s.addText(tagNote, { x: 0.9, y: ty + 0.62, w: 11.5, h: 0.3, fontFace: FONT, fontSize: CAPTION, italic: true, color: "FBCFE8", margin: 0 });
      }
    }
    const n = steps.length;
    const lineGap = 0.22, lineX0 = 0.9, lineY = 4.78;
    const lineCw = (11.5 - lineGap * (n - 1)) / n;
    steps.forEach((l, i) => {
      const x = lineX0 + i * (lineCw + lineGap);
      s.addShape("roundRect", { x, y: lineY, w: lineCw, h: 1.15, rectRadius: 0.1, fill: { color: WHITE, transparency: l.active === false ? 94 : 85 }, line: { color: "FBCFE8", width: l.active === false ? 0.75 : 1 } });
      s.addText(l.label, { x: x + 0.2, y: lineY + 0.12, w: lineCw - 0.4, h: 0.34, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: "FBCFE8", margin: 0 });
      s.addText(l.title, { x: x + 0.2, y: lineY + 0.46, w: lineCw - 0.4, h: 0.62, fontFace: FONT, fontSize: BODY_SM, bold: true, color: l.active === false ? "E9D5FF" : WHITE, lineSpacingMultiple: 1.2, margin: 0 });
    });
    if (pageNum) addPageNumOnDark(s, pageNum);
    return s;
  }

  // Pattern 7: Two-column
  function addTwoColumnSlide(pres, { kicker, title, subtitle, left, right }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const cw = 5.75, ch = 4.0, gx = 0.6, x0 = 0.6, y0 = subtitle ? CONTENT_Y_WITH_SUB : CONTENT_Y_NO_SUB;
    function styleFor(style) {
      if (style === "dark") return { fill: VIOLET, line: { type: "none" }, headerColor: "FBCFE8", textColor: WHITE };
      if (style === "gray") return { fill: "F3F0F7", line: { type: "none" }, headerColor: GRAY, textColor: GRAY };
      return { fill: CARD_BG, line: { color: VIOLET, width: 1.25 }, headerColor: CHARCOAL, textColor: CHARCOAL };
    }
    [{ col: left, x: x0 }, { col: right, x: x0 + cw + gx }].forEach(({ col, x }) => {
      const st = styleFor(col.style);
      s.addShape("roundRect", { x, y: y0, w: cw, h: ch, rectRadius: 0.14, fill: { color: st.fill }, line: st.line, shadow: newShadow() });
      s.addText(col.title, { x: x + 0.32, y: y0 + 0.24, w: cw - 0.64, h: 0.5, fontFace: FONT, fontSize: SUBHEAD - 3, bold: true, color: st.headerColor, lineSpacingMultiple: 1.2, margin: 0 });
      const bulletText = col.items.map((t, idx) => ({ text: t, options: { bullet: { code: "25CF", indent: 16 }, breakLine: idx < col.items.length - 1, color: st.textColor } }));
      s.addText(bulletText, { x: x + 0.38, y: y0 + 0.86, w: cw - 0.76, h: ch - 1.1, fontFace: FONT, fontSize: BODY_SM, lineSpacingMultiple: 1.42, paraSpaceAfter: 11, margin: 0 });
    });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 8: Phase roadmap — 1 row (n<=3) or 2x2 grid (n===4)
  function addPhaseRoadmapSlide(pres, { kicker, title, subtitle, phases, badgeColors = [ORANGE, PINK, VIOLET, GRAY] }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const n = phases.length;
    const y0 = subtitle ? CONTENT_Y_WITH_SUB : CONTENT_Y_NO_SUB;
    const grid2 = n >= 4;
    const cols = grid2 ? 2 : n;
    const rows = Math.ceil(n / cols);
    const gap = 0.28, x0 = 0.6;
    const cw = (12.1 - gap * (cols - 1)) / cols;
    const ch = rows === 1 ? 3.7 : (7.05 - y0 - gap * (rows - 1)) / rows;
    phases.forEach((p, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = x0 + col * (cw + gap);
      const y = y0 + row * (ch + gap);
      s.addShape("roundRect", { x, y, w: cw, h: ch, rectRadius: 0.14, fill: { color: CARD_BG }, line: p.highlight ? { color: VIOLET, width: 1.5 } : { type: "none" }, shadow: newShadow() });
      s.addShape("roundRect", { x: x + 0.26, y: y + 0.26, w: 1.65, h: 0.44, rectRadius: 0.22, fill: { color: badgeColors[i % badgeColors.length] }, line: { type: "none" } });
      s.addText(p.tag, { x: x + 0.26, y: y + 0.26, w: 1.65, h: 0.44, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
      s.addText(p.period, { x: x + 2.05, y: y + 0.26, w: cw - 2.3, h: 0.44, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: GRAY, valign: "middle", margin: 0 });
      s.addText(p.title, { x: x + 0.26, y: y + 0.88, w: cw - 0.52, h: 0.7, fontFace: FONT, fontSize: SUBHEAD - 6, bold: true, color: CHARCOAL, lineSpacingMultiple: 1.18, margin: 0 });
      s.addShape("line", { x: x + 0.26, y: y + 1.68, w: cw - 0.52, h: 0, line: { color: LINE, width: 1 } });
      s.addText(p.desc, { x: x + 0.26, y: y + 1.82, w: cw - 0.52, h: ch - (p.note ? 2.2 : 1.98), fontFace: FONT, fontSize: BODY_SM - 1, color: GRAY, lineSpacingMultiple: 1.32, margin: 0 });
      if (p.note) s.addText(p.note, { x: x + 0.26, y: y + ch - 0.42, w: cw - 0.52, h: 0.32, fontFace: FONT, fontSize: CAPTION, bold: true, italic: true, color: p.highlight ? VIOLET : GRAY, margin: 0 });
      const isRowEnd = col === cols - 1 || i === n - 1;
      if (!isRowEnd) s.addText("\u2192", { x: x + cw + 0.02, y: y + ch / 2 - 0.26, w: gap - 0.04, h: 0.52, fontFace: FONT, fontSize: 20, bold: true, color: VIOLET, align: "center", valign: "middle", margin: 0 });
    });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 9: Flow steps — vertical stack (each unit gets full width + room to breathe)
  function addFlowStepsSlide(pres, { kicker, title, subtitle, steps }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const n = steps.length;
    const y0 = subtitle ? CONTENT_Y_WITH_SUB : CONTENT_Y_NO_SUB;
    const x0 = 0.6, cw = 12.1, gap = 0.16;
    const ch = (7.05 - y0 - gap * (n - 1)) / n;
    const d = Math.min(0.78, ch - 0.3);
    const leftColW = 3.3;
    steps.forEach((st, i) => {
      const y = y0 + i * (ch + gap);
      s.addShape("roundRect", { x: x0, y, w: cw, h: ch, rectRadius: 0.12, fill: { color: CARD_BG }, line: { type: "none" }, shadow: newShadow() });
      addIconChip(s, { x: x0 + 0.3, y: y + (ch - d) / 2, d, icon: st.icon });
      const textX = x0 + 0.3 + d + 0.3;
      s.addText(st.unit, { x: textX, y: y + 0.14, w: leftColW, h: 0.34, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: PINK, valign: "middle", lineSpacingMultiple: 1.15, margin: 0 });
      s.addText(st.title, { x: textX, y: y + 0.48, w: leftColW, h: ch - 0.62, fontFace: FONT, fontSize: SUBHEAD - 7, bold: true, color: CHARCOAL, valign: "top", lineSpacingMultiple: 1.2, margin: 0 });
      if (st.desc) {
        const descX = textX + leftColW + 0.3;
        s.addText(st.desc, { x: descX, y: y + 0.16, w: cw - (descX - x0) - 0.3, h: ch - 0.32, fontFace: FONT, fontSize: BODY_SM - 1, color: GRAY, valign: "middle", lineSpacingMultiple: 1.32, margin: 0 });
      }
    });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 10: Table
  function addTableSlide(pres, { kicker, title, subtitle, header, colWidths, rows, footnote, extraNote }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    const x0 = 0.6, y0 = subtitle ? CONTENT_Y_WITH_SUB - 0.15 : CONTENT_Y_NO_SUB, w = 12.1;
    if (subtitle) addSubtitle(s, subtitle);
    let cx = x0;
    const rh0 = 0.5;
    s.addShape("roundRect", { x: x0, y: y0, w, h: rh0, rectRadius: 0.06, fill: { color: VIOLET }, line: { type: "none" } });
    header.forEach((h, i) => { s.addText(h, { x: cx + 0.14, y: y0, w: colWidths[i] - 0.2, h: rh0, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: WHITE, valign: "middle", margin: 0 }); cx += colWidths[i]; });
    const rh = rows[0] && rows[0].some((v) => String(v).length > 18) ? 0.92 : 0.6;
    rows.forEach((row, ri) => {
      const ry = y0 + rh0 + ri * rh;
      if (ri % 2 === 0) s.addShape("rect", { x: x0, y: ry, w, h: rh, fill: { color: CARD_BG }, line: { type: "none" } });
      cx = x0;
      row.forEach((val, ci) => {
        s.addText(String(val), { x: cx + 0.14, y: ry + 0.05, w: colWidths[ci] - 0.2, h: rh - 0.1, fontFace: FONT, fontSize: BODY_SM - 1, color: ci === 0 ? VIOLET : CHARCOAL, bold: ci === 0, valign: "middle", lineSpacingMultiple: 1.25, margin: 0 });
        cx += colWidths[ci];
      });
    });
    if (extraNote) s.addText(extraNote, { x: 0.6, y: y0 + rh0 + rows.length * rh + 0.2, w: 12.1, h: 0.34, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: VIOLET, margin: 0 });
    if (footnote) s.addText(footnote, { x: 0.6, y: y0 + rh0 + rows.length * rh + (extraNote ? 0.58 : 0.16), w: 12.1, h: 0.34, fontFace: FONT, fontSize: CAPTION, italic: true, color: VIOLET, margin: 0 });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 11: Stacked cards (pricing) — up to 3, full width rows.
  // Sized to always clear the footer even with a footnote: budgets the
  // vertical space backward from the footer line instead of a fixed cardH.
  function addStackedCardsSlide(pres, { kicker, title, subtitle, cards, footnote }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const cardX = 0.6, cardW = 12.1, gap = 0.16;
    const y0 = subtitle ? CONTENT_Y_WITH_SUB - 0.1 : CONTENT_Y_NO_SUB;
    const footnoteReserve = footnote ? 0.42 : 0.08;
    const n = cards.length;
    const cardH = (6.95 - footnoteReserve - y0 - gap * (n - 1)) / n;
    let cardY = y0;
    cards.forEach((c) => {
      const isLight = !c.color || c.color === "light";
      const fill = isLight ? CARD_BG : c.color;
      const titleColor = isLight ? CHARCOAL : WHITE;
      const descColor = isLight ? GRAY : (c.color === PINK ? "FCE4F1" : "F3E8FF");
      const d = Math.min(0.75, cardH - 0.3);
      s.addShape("roundRect", { x: cardX, y: cardY, w: cardW, h: cardH, rectRadius: 0.14, fill: { color: fill }, line: isLight ? { color: LINE, width: 1.25 } : { type: "none" }, shadow: newShadow() });
      addIconChip(s, { x: cardX + 0.32, y: cardY + (cardH - d) / 2, d, icon: c.icon, bg: isLight ? VIOLET : WHITE, glyphColor: isLight ? WHITE : VIOLET });
      s.addText(c.title, { x: cardX + 1.35, y: cardY + 0.14, w: cardW - 1.65, h: cardH * 0.42, fontFace: FONT, fontSize: SUBHEAD - 6, bold: true, color: titleColor, valign: "middle", margin: 0 });
      s.addText(c.desc, { x: cardX + 1.35, y: cardY + cardH * 0.46, w: cardW - 1.65, h: cardH * 0.48, fontFace: FONT, fontSize: BODY_SM - 1, color: descColor, lineSpacingMultiple: 1.25, valign: "top", margin: 0 });
      cardY += cardH + gap;
    });
    if (footnote) addFootnote(s, footnote, { y: cardY + 0.06 });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 12: Our value card. Height is derived from the item count (not
  // fixed), and the footnote is budgeted to always land above the footer.
  function addValueCardSlide(pres, { kicker, title, subtitle, headline, left, right, banner, footnote }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    if (subtitle) addSubtitle(s, subtitle);
    const cardX = 0.6, cardY = subtitle ? CONTENT_Y_WITH_SUB - 0.15 : CONTENT_Y_NO_SUB, cardW = 12.1;
    const itemH = 0.46, itemGap = 0.06;
    const maxItems = Math.max(left.items.length, right.items.length);
    const subH = 0.5 + maxItems * (itemH + itemGap);
    const headlineBlockH = 0.7;
    const bannerH = 0.5;
    const cardH = headlineBlockH + subH + 0.14 + bannerH + 0.12;
    s.addShape("roundRect", { x: cardX, y: cardY, w: cardW, h: cardH, rectRadius: 0.16, fill: { color: CARD_BG }, line: { type: "none" }, shadow: newShadow() });
    s.addText(headline, { x: cardX + 0.3, y: cardY + 0.2, w: cardW - 0.6, h: 0.48, fontFace: FONT, fontSize: SUBHEAD - 4, bold: true, color: CHARCOAL, align: "center", valign: "middle", margin: 0 });
    const subY = cardY + headlineBlockH, lx = cardX + 0.3, rx = cardX + cardW / 2 + 0.05, subW = cardW / 2 - 0.35;
    [{ col: left, x: lx, bg: "F0E3FD", color: VIOLET }, { col: right, x: rx, bg: "FCE4F1", color: PINK }].forEach(({ col, x, bg, color }) => {
      s.addShape("roundRect", { x, y: subY, w: subW, h: subH, rectRadius: 0.12, fill: { color: bg }, line: { type: "none" } });
      s.addText(col.label, { x: x + 0.24, y: subY + 0.14, w: subW - 0.48, h: 0.34, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color, margin: 0 });
      col.items.forEach((t, i) => {
        const ry = subY + 0.5 + i * (itemH + itemGap);
        s.addShape("roundRect", { x: x + 0.24, y: ry, w: subW - 0.48, h: itemH, rectRadius: 0.07, fill: { color: WHITE }, line: { type: "none" } });
        s.addText(t, { x: x + 0.32, y: ry, w: subW - 0.64, h: itemH, fontFace: FONT, fontSize: BODY_SM - 1, color: CHARCOAL, align: "center", valign: "middle", lineSpacingMultiple: 1.12, margin: 0 });
      });
    });
    const fullY = subY + subH + 0.14;
    s.addShape("roundRect", { x: lx, y: fullY, w: cardW - 0.6, h: bannerH, rectRadius: 0.08, fill: { color: VIOLET }, line: { type: "none" } });
    s.addText(banner, { x: lx + 0.2, y: fullY, w: cardW - 1.0, h: bannerH, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    if (footnote) addFootnote(s, footnote, { y: cardY + cardH + 0.1 });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 13: Step cards (next steps) — up to 3 across
  function addStepCardsSlide(pres, { kicker = "NEXT STEPS", title, steps, footnote }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    const n = steps.length;
    const gap = 0.26, x0 = 0.6, y0 = CONTENT_Y_NO_SUB, ch = 4.1;
    const cw = (12.1 - gap * (n - 1)) / n;
    steps.forEach((st, i) => {
      const x = x0 + i * (cw + gap);
      s.addShape("roundRect", { x, y: y0, w: cw, h: ch, rectRadius: 0.14, fill: { color: CARD_BG }, line: st.highlight ? { color: VIOLET, width: 1.5 } : { type: "none" }, shadow: newShadow() });
      s.addShape("roundRect", { x: x + 0.24, y: y0 + 0.24, w: 1.5, h: 0.4, rectRadius: 0.2, fill: { color: VIOLET }, line: { type: "none" } });
      s.addText(st.num, { x: x + 0.24, y: y0 + 0.24, w: 1.5, h: 0.4, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
      s.addText(st.title, { x: x + 0.24, y: y0 + 0.78, w: cw - 0.48, h: 0.9, fontFace: FONT, fontSize: SUBHEAD - 6, bold: true, color: CHARCOAL, lineSpacingMultiple: 1.22, margin: 0 });
      if (st.period) s.addText(st.period, { x: x + 0.24, y: y0 + 1.68, w: cw - 0.48, h: 0.4, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: PINK, lineSpacingMultiple: 1.1, margin: 0 });
      s.addShape("line", { x: x + 0.24, y: y0 + 2.1, w: cw - 0.48, h: 0, line: { color: LINE, width: 1 } });
      s.addText(st.desc, { x: x + 0.24, y: y0 + 2.26, w: cw - 0.48, h: 1.7, fontFace: FONT, fontSize: BODY_SM - 1, color: GRAY, lineSpacingMultiple: 1.35, margin: 0 });
    });
    if (footnote) s.addText(footnote, { x: 0.6, y: y0 + ch + 0.22, w: 12.1, h: 0.34, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: VIOLET, margin: 0 });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 14: FAQ — 2-column grid (1 row if n<=2, otherwise 2 cols x ceil(n/2) rows)
  function addFAQSlide(pres, { kicker = "YOUR CONCERNS", title = "よくあるご懸念", subtitle = "導入にあたって、よくいただくご質問にお答えします。", faqs, footnote }, pageNum) {
    const s = pres.addSlide();
    addBg(s);
    addSlideTitle(s, kicker, title);
    s.addText(subtitle, { x: 0.6, y: SUBTITLE_Y, w: 12.1, h: SUBTITLE_H, fontFace: FONT, fontSize: BODY_SM, color: GRAY, lineSpacingMultiple: 1.25, margin: 0 });
    const n = faqs.length;
    const cols = n <= 2 ? n : 2;
    const rows = Math.ceil(n / cols);
    const fgap = 0.22, fy0 = CONTENT_Y_WITH_SUB, x0 = 0.6;
    const fcw = (12.1 - fgap * (cols - 1)) / cols;
    const footnoteReserve = footnote ? 0.42 : 0.06;
    const fch = (6.95 - fy0 - footnoteReserve - fgap * (rows - 1)) / rows;
    faqs.forEach((f, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const x = x0 + col * (fcw + fgap);
      const y = fy0 + row * (fch + fgap);
      s.addShape("roundRect", { x, y, w: fcw, h: fch, rectRadius: 0.12, fill: { color: CARD_BG }, line: { type: "none" }, shadow: newShadow() });
      s.addText("Q. " + f.q, { x: x + 0.26, y: y + 0.2, w: fcw - 0.52, h: fch * 0.42, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: PINK, lineSpacingMultiple: 1.28, margin: 0 });
      s.addShape("line", { x: x + 0.26, y: y + fch * 0.48, w: fcw - 0.52, h: 0, line: { color: LINE, width: 1 } });
      s.addText("A. " + f.a, { x: x + 0.26, y: y + fch * 0.54, w: fcw - 0.52, h: fch * 0.44, fontFace: FONT, fontSize: BODY_SM - 1, color: CHARCOAL, lineSpacingMultiple: 1.3, margin: 0 });
    });
    if (footnote) s.addText(footnote, { x: 0.6, y: fy0 + rows * fch + (rows - 1) * fgap + 0.12, w: 12.1, h: 0.3, fontFace: FONT, fontSize: CAPTION, italic: true, color: GRAY, margin: 0 });
    if (pageNum) addPageNum(s, pageNum);
    return s;
  }

  // Pattern 15: Thank you
  function addThankYouSlide(pres, { eyebrow = "TOWARD YOUR FUTURE", titleMain, futures, closing, ctaText, sender = "株式会社アイドマ・ホールディングス　杉本賢亮" }) {
    const s = pres.addSlide();
    addHeroBg(s);
    s.addText(eyebrow, { x: 0.9, y: 0.4, w: 10, h: 0.4, fontFace: FONT, fontSize: KICKER + 1, bold: true, color: "FBCFE8", charSpacing: 3, margin: 0 });
    s.addText(titleMain, { x: 0.9, y: 0.82, w: 11.4, h: 1.4, fontFace: FONT, fontSize: SUBHEAD + 3, bold: true, color: WHITE, lineSpacingMultiple: 1.22, margin: 0 });
    let y = 2.35;
    const rowH = 0.62;
    futures.forEach((f) => {
      s.addShape("ellipse", { x: 0.9, y, w: 0.46, h: 0.46, fill: { color: "7C3AED" }, line: { type: "none" } });
      s.addText(GLYPH[f.icon] || "\u25CF", { x: 0.9, y: y - 0.01, w: 0.46, h: 0.46, fontFace: FONT, fontSize: 14, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
      s.addText([
        { text: f.before, options: { color: "E9D5FF", strike: true, fontSize: BODY_SM - 1 } },
        { text: "  \u2192  ", options: { color: WHITE, bold: true, fontSize: BODY_SM - 1 } },
        { text: f.after, options: { color: WHITE, bold: true, fontSize: BODY_SM - 1 } },
      ], { x: 1.6, y, w: 10.8, h: rowH, fontFace: FONT, lineSpacingMultiple: 1.25, valign: "middle", margin: 0 });
      y += rowH;
    });
    s.addShape("line", { x: 0.9, y: y + 0.05, w: 11.5, h: 0, line: { color: "C4B5FD", width: 1 } });
    s.addText(closing, { x: 0.9, y: y + 0.2, w: 11.5, h: 0.65, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: WHITE, lineSpacingMultiple: 1.35, margin: 0 });
    const ctaW = 1.1 + ctaText.length * 0.21;
    s.addShape("roundRect", { x: 0.9, y: y + 0.92, w: ctaW, h: 0.62, rectRadius: 0.31, fill: { color: WHITE }, line: { type: "none" } });
    s.addText(ctaText, { x: 0.9, y: y + 0.92, w: ctaW, h: 0.62, fontFace: FONT, fontSize: BODY_SM - 1, bold: true, color: VIOLET, align: "center", valign: "middle", margin: 0 });
    s.addText(sender, { x: 0.9, y: y + 1.7, w: 11.5, h: 0.32, fontFace: FONT, fontSize: BODY, color: "F3E8FF", margin: 0 });
    return s;
  }

  return {
    VIOLET, PINK, ORANGE, CHARCOAL, GRAY, WHITE, CARD_BG, LINE, FONT_HEAD, FONT_BODY, FONT,
    newShadow, addBg, addHeroBg, addIconChip, addPageNum, addPageNumOnDark, addSlideTitle, addSubtitle, addFootnote,
    addTitleSlide, addAgendaSlide, addBulletCardsSlide, addIconCardsSlide, addStatCardsSlide,
    addHeroProposalSlide, addTwoColumnSlide, addPhaseRoadmapSlide, addFlowStepsSlide, addTableSlide,
    addStackedCardsSlide, addValueCardSlide, addStepCardsSlide, addFAQSlide, addThankYouSlide,
  };
};
