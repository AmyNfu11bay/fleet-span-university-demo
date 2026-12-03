// Checks every module in modules/*.js before it is pushed.
// Run from the repository root:  node tools/check-modules.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = path.join(__dirname, '..', 'modules');
const ctx = { FSU_MODULES: [] };
vm.createContext(ctx);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
for (const f of files) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const errors = [];
const ids = new Set();
for (const f of files) if (!html.includes(`src="modules/${f}"`)) errors.push(`index.html does not load modules/${f}`);

for (const m of ctx.FSU_MODULES) {
  const where = `${m.id || '(no id)'} "${m.title || ''}"`;
  const err = msg => errors.push(`${where}: ${msg}`);
  if (!m.id || !/^[a-z0-9-]+$/.test(m.id)) err('id must be lowercase letters, numbers and dashes');
  if (ids.has(m.id)) err('duplicate id');
  ids.add(m.id);
  for (const k of ['title', 'status']) if (!m[k]) err(`missing ${k}`);
  if (!Number.isInteger(m.order) || m.order < 1) err('order must be a whole number (sort order only; never shown)');
  if (m.tier !== undefined) err('tier is retired: modules are not numbered; use order');
  if (/\bModules? \d/.test(JSON.stringify(m))) err('mentions a module number; refer to modules by name');
  if (m.video !== undefined) {
    const list = Array.isArray(m.video) ? m.video : [{ src: m.video }];
    list.forEach((v, k) => { if (!v || !v.src) err(`video ${k + 1} needs a src`); else if (!fs.existsSync(path.join(__dirname, '..', v.src))) err(`video file not found: ${v.src}`); });
  }
  if (!Array.isArray(m.roles) || !m.roles.length) err('roles must list at least one job role');
  if (!['Published', 'Draft'].includes(m.status)) err('status must be Published or Draft');
  if (!Number.isInteger(m.days) || m.days < 1) err('days must be a whole number of days to complete');
  if (!Number.isInteger(m.version) || m.version < 1) err('version must be a whole number');
  if (m.soCount !== undefined && !(Number.isInteger(m.soCount) && m.soCount >= 0 && m.soCount <= 20)) err('soCount must be a whole number from 0 to 20');
  if (m.entry !== undefined) {
    const en = m.entry;
    if (!en.title || !en.help) err('entry needs a title and help text');
    if (!(Number.isInteger(en.rows) && en.rows >= 1 && en.rows <= 20)) err('entry.rows must be a whole number from 1 to 20');
    if (!Array.isArray(en.fields) || !en.fields.length) err('entry.fields must list at least one field');
    else en.fields.forEach((f, k) => {
      if (!f.label) err(`entry field ${k + 1} needs a label`);
      if (!['text', 'date', 'select'].includes(f.type)) err(`entry field ${k + 1} type must be text, date or select`);
      if (f.type === 'select' && !(Array.isArray(f.options) && f.options.length >= 2)) err(`entry field ${k + 1} needs at least 2 options`);
    });
    if (m.soCount) err('use entry or soCount, not both');
  }
  if (m.level !== undefined && !['Basic', 'Advanced', 'Master'].includes(m.level)) err('level must be Basic, Advanced or Master');
  const items = m.items || [];
  const steps = items.filter(i => i.type === 'step');
  const quiz = items.filter(i => i.type === 'quiz');
  const signoff = items.filter(i => i.type === 'signoff');
  if (!steps.length) err('needs at least one step');
  if (m.status === 'Published' && !m.sample) {
    if (quiz.length !== 5) err(`published modules need exactly 5 quiz questions (has ${quiz.length})`);
    if (signoff.length > 1) err(`a module can have at most 1 sign-off check (has ${signoff.length})`);
  }
  items.forEach((it, n) => {
    if (!['step', 'quiz', 'signoff'].includes(it.type)) err(`item ${n + 1} has unknown type "${it.type}"`);
    if (it.type !== 'quiz' && !it.text) err(`item ${n + 1} has no text`);
    if (it.type === 'quiz') {
      if (!it.q) err(`quiz item ${n + 1} has no question`);
      if (!Array.isArray(it.options) || it.options.length < 3 || it.options.length > 4) err(`quiz item ${n + 1} needs 3 or 4 options`);
      else if (!(Number.isInteger(it.answer) && it.answer >= 0 && it.answer < it.options.length)) err(`quiz item ${n + 1} answer index is out of range`);
      else if (new Set(it.options).size !== it.options.length) err(`quiz item ${n + 1} repeats an option`);
    }
    if (/\[\s*verify\s*\]/i.test(JSON.stringify(it)) || it.verify) err(`item ${n + 1} contains a [Verify] flag; use the guide's wording only`);
  });
  if (m.status === 'Published' && quiz.length === 5) {
    const counts = [0, 0, 0, 0];
    quiz.forEach(q => counts[q.answer]++);
    if (Math.max(...counts) === 5) err('every quiz answer is in the same position; vary where the right answer sits');
  }
}

if (errors.length) {
  console.error(`${errors.length} problem(s) found:\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`OK: ${ctx.FSU_MODULES.length} modules in ${files.length} track files.`);
