// Builds the production content package from modules/*.js.
// Only Published modules that have a training video are included (Amy, 2026-12-04:
// "only pull in the modules that have videos"). A module joins the release as soon as its
// `video` is set, so re-run this after each new video is published.
//
//   node tools/export-release.js            -> writes release/ (manifest, modules.json, Markdown)
//
// release/modules.json  - the included modules, exactly as in modules/*.js (IT imports this)
// release/manifest.json - id, title, track, order, version and video files for each module
// release/md/*.md       - a readable copy of each module for review and sign-off
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { FSU_MODULES: [] };
vm.createContext(ctx);
const files = fs.readdirSync(path.join(root, 'modules')).filter(f => f.endsWith('.js')).sort();
const trackOf = {};
for (const f of files) {
  const before = ctx.FSU_MODULES.length;
  vm.runInContext(fs.readFileSync(path.join(root, 'modules', f), 'utf8'), ctx, { filename: f });
  ctx.FSU_MODULES.slice(before).forEach(m => { trackOf[m.id] = f.replace(/\.js$/, ''); });
}

const TRACK_ORDER = ['all-employees', 'tech', 'service-advisor', 'parts', 'service-manager'];
const videosOf = m => m.video === undefined ? [] : (Array.isArray(m.video) ? m.video : [{ src: m.video }]);
const included = ctx.FSU_MODULES
  .filter(m => m.status === 'Published' && !m.sample && videosOf(m).length)
  .sort((a, b) => TRACK_ORDER.indexOf(trackOf[a.id]) - TRACK_ORDER.indexOf(trackOf[b.id]) || a.order - b.order);
const left = ctx.FSU_MODULES.filter(m => !included.includes(m));

const out = path.join(root, 'release');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'md'), { recursive: true });

const plain = s => String(s || '').replace(/!!(.+?)!!/g, '**$1**');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const manifest = included.map(m => ({
  id: m.id, title: m.title, track: trackOf[m.id], order: m.order, version: m.version,
  roles: m.roles, level: m.level, days: m.days,
  videos: videosOf(m).map(v => ({ title: v.title || m.title, src: v.src, bytes: fs.statSync(path.join(root, v.src)).size }))
}));

included.forEach((m, n) => {
  const L = [`# ${m.title}`, '', `Track: ${trackOf[m.id]} · Roles: ${m.roles.join(', ')} · Level: ${m.level} · Version ${m.version} · ${m.days} days to complete`, ''];
  videosOf(m).forEach(v => L.push(`Video${v.title ? ` (${v.title})` : ''}: \`${v.src}\``));
  L.push('');
  if (m.why) L.push('## Why it matters', '', plain(m.why), '');
  if (m.before && m.before.length) L.push('## Before you start', '', ...m.before.map(b => `- ${plain(b)}`), '');
  const items = m.items || [];
  const steps = items.filter(i => i.type === 'step'), quiz = items.filter(i => i.type === 'quiz'), so = items.filter(i => i.type === 'signoff');
  if (steps.length) L.push('## Steps', '', ...steps.map((s, k) => `${k + 1}. ${plain(s.text)}${s.device ? ` _(${s.device} only)_` : ''}`), '');
  if (m.doneRight) L.push('## Done right looks like', '', plain(m.doneRight), '');
  if (m.wrong && m.wrong.length) L.push('## If something goes wrong', '', ...m.wrong.map(w => `- ${plain(w)}`), '');
  if (quiz.length) {
    L.push('## Quiz (answer marked ✔, internal only)', '');
    quiz.forEach((q, k) => { L.push(`${k + 1}. ${q.q}`); q.options.forEach((o, j) => L.push(`   - ${j === q.answer ? '✔ ' : ''}${o}`)); });
    L.push('');
  }
  if (m.soCount) L.push(`SO numbers to enter: ${m.soCount}`, '');
  if (so.length) L.push('## Sign-off', '', ...so.map(s => plain(s.text)), '');
  if (m.sources && m.sources.length) L.push('## Sources', '', ...m.sources.map(s => `- [${s.title}](${s.url})`), '');
  fs.writeFileSync(path.join(out, 'md', `${String(n + 1).padStart(2, '0')}-${slug(m.title)}.md`), L.join('\n'));
});

fs.writeFileSync(path.join(out, 'modules.json'), JSON.stringify(included, null, 2) + '\n');
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({ rule: 'Published modules with a training video', modules: manifest, notIncluded: left.map(m => ({ id: m.id, title: m.title, track: trackOf[m.id], reason: videosOf(m).length ? m.status : 'no video yet' })) }, null, 2) + '\n');
const mb = manifest.reduce((t, m) => t + m.videos.reduce((u, v) => u + v.bytes, 0), 0) / 1e6;
console.log(`release/: ${included.length} modules, ${manifest.reduce((t, m) => t + m.videos.length, 0)} videos (${mb.toFixed(1)} MB); ${left.length} modules left out until they have a video.`);
