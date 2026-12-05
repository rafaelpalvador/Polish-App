/* Lista todas as frases e palavras em polonês que o app fala, já normalizadas como o app faz (speakable).
   Saída: JSON [{k: texto, v: "gosia"|"darkman"}]. Usado pelo GitHub Actions para gerar os áudios embutidos. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
global.window = {};
eval(html.match(/window\.COURSE = \{[\s\S]*?\n\};/)[0]);
global.COURSE = window.COURSE;
for (const m of html.matchAll(/<script src="(data\/[^"]+\.js)"><\/script>/g)) eval(fs.readFileSync(path.join(root, m[1]), 'utf8'));

const speakable = s => String(s).replace(/\(.*?\)/g, '').replace(/…/g, '').replace(/\s+/g, ' ').trim();
const plainEx = s => String(s).replace(/\*/g, '');
const MALE = /^(lucas|tomek|marek|kuba|paweł|michał|paolo|tiago|pan|kelner|sprzedawca|pracownik|przechodzień)$/i;
const out = new Map();
const add = (t, v = 'gosia') => {
  const k = speakable(t); if (!k || k.length > 300 || !/[a-ząćęłńóśźż]/i.test(k)) return;
  if (!out.has(k)) out.set(k, v);
  const k2 = k.replace(/[?!.]$/, ''); if (k2 && !out.has(k2)) out.set(k2, v);
};
const PT_CHECK_RE = /[ãõçêôáéíúàâ]|(?:^|[^\p{L}])(como|qual|onde|quando|quem|você|para|uma|não|significa|soa|escreve|diz|dizer|polonês|português|letra|resposta|apartamento|apetite|suave)(?:[^\p{L}]|$)/iu;
const word = pl => { const s = speakable(pl); add(s); for (const f of s.split(' / ')) add(f); };

for (const lvl of Object.keys(COURSE.levels)) {
  for (const c of COURSE.levels[lvl]) {
    if (c.gl && c.gl[1]) add(c.gl[1]);
    for (const g of c.vocab || []) for (const w of g.w) { word(w[0]); if (w[3]) add(plainEx(w[3])); }
    const extra = COURSE.extras[lvl + '-' + c.n] || {};
    const ex = extra.ex || {};
    for (const k in ex) add(plainEx(ex[k][0]));
    for (const chk of extra.checks || []) {
      const q = String(chk[0] || ''), ans = String((chk[1] && chk[1][chk[2]]) || '');
      if (!/___/.test(q) || /[:=→]/.test(q)) continue;
      const sent = speakable(q.replace('___', ans));
      if (sent && !PT_CHECK_RE.test(sent)) add(sent);
    }
    for (const l of (c.dialogue && c.dialogue.l) || []) add(l[1], MALE.test(String(l[0])) ? 'darkman' : 'gosia');
    for (const f of c.fill || []) add(String(f[0]).replace('___', f[1]));
    for (const o of c.order || []) add(o[0]);
    for (const g of c.grammar || []) for (const m of String(g.h).matchAll(/<i>([\s\S]*?)<\/i>/g)) add(m[1].replace(/<[^>]+>/g, ''));
  }
  for (const st of COURSE.stopsBy[lvl] || []) for (const w of st.words || []) word(w[0]);
  for (const g of COURSE.banks[lvl] || []) for (const w of g.w) word(w[0]);
}
for (const lvl in COURSE.moreEx) for (const k in COURSE.moreEx[lvl]) for (const e of COURSE.moreEx[lvl][k]) add(plainEx(e[0]));
add('Dzień dobry! Jak się masz?');
// Cada palavra solta de todas as frases (para quando você toca numa palavra), em minúsculas
const sentences = [...out.keys()];
for (const t of sentences) for (const m of t.matchAll(/\p{L}+(?:-\p{L}+)*/gu)) {
  const w = m[0].toLowerCase();
  if (w.length === 1 && !/[aeiouyąęó]/.test(w)) continue; // "w", "z" sozinhos soam como nome de letra
  if (!out.has(w)) out.set(w, 'gosia');
}
for (const [f, v] of Object.entries(window.TW_FORMS || {})) { if (!out.has(f)) out.set(f, 'gosia'); const l = String(v[0]).toLowerCase(); if (!out.has(l)) out.set(l, 'gosia'); }
const list = [...out].map(([k, v]) => ({ k, v }));
process.stdout.write(JSON.stringify(list));
process.stderr.write(`frases: ${list.length} (darkman: ${list.filter(x => x.v === 'darkman').length}), caracteres: ${list.reduce((a, x) => a + x.k.length, 0)}\n`);
