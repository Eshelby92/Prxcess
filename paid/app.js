'use strict';
const PASSWORD = 'eitherway'; // Keeps passers-by out. It is not security, so never put anything private on this site.
const $ = id => document.getElementById(id);
const mem = {};
const store = {
  get: k => { try { return localStorage.getItem('pew-' + k); } catch { return mem[k] || null; } },
  set: (k, v) => { try { localStorage.setItem('pew-' + k, v); } catch { mem[k] = v; } }
};
const gbp = (n, p = 0) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: p, maximumFractionDigits: p }).format(n);
const val = id => { const n = parseFloat($(id).value); return Number.isFinite(n) ? n : 0; };
const pos = id => Math.max(0, val(id));
const lim = (n, a, b) => Math.min(b, Math.max(a, n));
const say = (id, ...lines) => $(id).replaceChildren(...lines.map(t => { const p = document.createElement('p'); p.textContent = t; return p; }));

function grow(start, monthly, rate, years, bust) {
  const rows = []; let a = start, b = start;
  for (let y = 1; y <= years; y++) {
    const from = a, made = a * rate, add = monthly * 12;
    a = from + made + add; b = y === bust ? 0 : b * (1 + rate) + add;
    rows.push({ y, from, made, add, end: a, wrong: b });
  }
  return rows;
}
function queue(sold, front, same, costs, mine) {
  const left = Math.max(0, sold - costs - front), rate = same > 0 ? Math.min(1, left / same) : 0;
  return { left, rate, back: mine * rate };
}
// Months your savings last once work stops. Infinity means hands-off money covers everything.
const lasts = (off, spend, saved) => off >= spend ? Infinity : saved / (spend - off);
const pot = (monthly, rate, years) => {
  const m = Math.pow(1 + rate, 1 / 12) - 1;
  let p = 0;
  for (let i = 0; i < years * 12; i++) p = p * (1 + m) + monthly;
  return p;
};
const stops = m => {
  if (m === Infinity) return 'it wouldn’t';
  const whole = Math.floor(m);
  if (whole < 1) return 'within a month';
  if (whole > 1200) return 'not for over 100 years';
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + whole);
  return `around ${d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}, about ${whole} ${whole === 1 ? 'month' : 'months'} away`;
};

function calcEither() {
  const on = pos('ea'), off = pos('eb'), spend = pos('ec'), saved = pos('ed');
  if (!spend) { say('eOut', 'Put in what it costs you to live first.'); say('eOut2', ''); return; }
  const both = on + off, pct = x => (x / spend * 100).toFixed(1) + '%';
  say('eOut',
    `If you stopped tomorrow, when would the money stop? ${stops(lasts(off, spend, saved)).replace(/^./, c => c.toUpperCase())}.`,
    `You’ve got ${gbp(both)} a month coming in, and ${both ? (off / both * 100).toFixed(1) : '0.0'}% of it turns up without you.`,
    `Hands off covers ${pct(off)} of what you spend.`,
    both >= spend ? `You’ve got ${gbp(both - spend)} a month left over.` : `You’re ${gbp(spend - both)} a month short, so sort that before you invest anything.`
  );
  const on2 = on + pos('ee'), off2 = off + pos('ef'), spend2 = Math.max(0, spend - pos('eg')), inv = pos('eh'), rate = lim(pos('ei'), 0, 50) / 100, yrs = Math.round(lim(val('ej') || 10, 1, 50)), spare = on2 + off2 - spend2;
  if (!spend2) { say('eOut2', 'You can’t cut everything you spend, so make that box smaller.'); return; }
  const newRunway = stops(lasts(off2, spend2, saved));
  const p = pot(inv, rate, yrs), makes = p * rate / 12, offN = off2 + makes;
  const lines = [
    `Straight away: you’d have ${gbp(on2 + off2)} a month coming in (${gbp(Math.max(0, spare))} spare after ${gbp(spend2)} spending), and hands off would cover ${(off2 / spend2 * 100).toFixed(1)}% of what you spend.`,
    `New runway if you stopped today: ${newRunway.replace(/^./, c => c.toUpperCase())}.`
  ];
  if (inv > spare) {
    lines.push(`You’d only have ${gbp(Math.max(0, spare))} a month spare, so you can’t invest ${gbp(inv)} yet.`);
  } else {
    lines.push(`In ${yrs} ${yrs === 1 ? 'year' : 'years'}: what you’ve invested could be about ${gbp(p)}, making around ${gbp(makes)} a month before tax — so hands off would cover ${(offN / spend2 * 100).toFixed(1)}% of your spending.`);
    if (offN >= spend2) {
      lines.push('That’s it — you’d be paid either way.');
    } else if (inv > 0 && rate > 0) {
      const mRate = Math.pow(1 + rate, 1 / 12) - 1;
      let testPot = 0, months = 0;
      while (months < 720 && off2 + (testPot * rate / 12) < spend2) {
        testPot = testPot * (1 + mRate) + inv;
        months++;
      }
      if (off2 + (testPot * rate / 12) >= spend2) {
        const yToGo = (months / 12).toFixed(1);
        lines.push(`At this pace, hands off could cover 100% of your spending in roughly ${yToGo} years.`);
      }
    }
  }
  say('eOut2', ...lines);
}

function calcBoost() {
  const now = pos('ba'), there = pos('bb'), gap = there - now;
  say('bOut', ...(gap > 0
    ? [`The gap is ${gbp(gap)} a year before tax, or ${gbp(gap * 5)} over five years if nothing changes.`, 'Decide where it’s going before it lands, and send at least half of whatever you take home somewhere that’ll pay you back.']
    : ['You’re already paid as well as the job pays elsewhere. That means the next step is a different job, not a better argument.']));
  const did = [$('tx1').value.trim(), $('tx2').value.trim()].filter(Boolean).join(', and ');
  say('bSay', `“I’d like to talk about my pay. This year I’ve done a few things I’m proud of${did ? `: ${did}` : ''}. ${gap > 0 ? `The same job elsewhere is paying around ${gbp(there)}. I’d like to get to that. ` : 'I’d like to talk about what the next step up looks like. '}What would need to happen?”`);
  const idle = pos('ca'), extra = idle * (lim(pos('cc'), 0, 50) - lim(pos('cb'), 0, 50)) / 100;
  say('cOut', extra > 0 ? `Moving it would make you about ${gbp(extra)} more a year before tax. Check what’s protected and whether you can get at it.` : 'It’s better off where it is.');
  const keep = pos('cd') * (12 - lim(pos('cf'), 0, 12)) - pos('ce') * 12, net = keep > 0 ? keep * (1 - lim(pos('cg'), 0, 100) / 100) : keep;
  say('cOut2', net > 0 ? `You’d keep about ${gbp(net)} a year, which is ${gbp(net / 12)} a month.` : `You’d lose about ${gbp(-net)} a year, so leave this one.`);
  const mo = pos('cj') * pos('ck'), hrs = pos('ch'), cash = pos('ci');
  say('cOut3', ...(mo > 0
    ? [`That’s ${gbp(mo)} a month. You’d have your money back after ${Math.ceil(cash / mo)} ${Math.ceil(cash / mo) === 1 ? 'month' : 'months'}.`, ...(hrs ? [`After a year you’d have been paid ${gbp((mo * 12 - cash) / hrs, 2)} for each hour you put in, and after three years ${gbp((mo * 36 - cash) / hrs, 2)}, if it keeps selling.`] : [])]
    : ['Nothing’s selling yet, so it’s a hobby for now.']));
}

// ---- charts. Wherever they appear, hands on is green and hands off is gold.
const INK = { on: 'c-green', off: 'c-gold', bad: 'c-red', plain: 'c-grey' };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const svg = (tag, at, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in at) e.setAttribute(k, at[k]); if (text !== undefined) e.textContent = text; return e; };
// One bar per row, all on the same scale. Each row is { label, parts: [{ name, value, ink }] }.
function barRows(id, title, rows) {
  const box = $(id), max = Math.max(...rows.map(r => r.parts.reduce((t, p) => t + p.value, 0)));
  if (!(max > 0)) { box.replaceChildren(); return; }
  box.replaceChildren(el('h3', 'chart-title', title), ...rows.map(r => {
    const row = el('div', 'chart-row'), parts = r.parts.filter(p => p.value > 0), total = parts.reduce((t, p) => t + p.value, 0), head = el('div', 'chart-head'), track = el('div', 'track'), bar = el('div', 'stack');
    head.append(el('span', '', r.label), el('strong', '', gbp(total)));
    bar.style.width = `${total / max * 100}%`; track.append(bar); track.setAttribute('aria-hidden', 'true');
    parts.forEach(p => { const s = el('span', p.ink); s.style.flexGrow = p.value / total; bar.append(s); });
    row.append(head, track);
    if (r.parts.length > 1) { const key = el('ul', 'chart-key'); parts.forEach(p => { const li = el('li'); li.append(el('i', p.ink), `${p.name} `, el('strong', '', gbp(p.value))); key.append(li); }); row.append(key); }
    return row;
  }));
}
const short = n => { const s = n < 0 ? '-' : '', v = Math.abs(n), f = (d, u) => `${s}£${+(v / d).toFixed(1)}${u}`; return v >= 1e9 ? f(1e9, 'bn') : v >= 1e6 ? f(1e6, 'm') : v >= 1e4 ? f(1e3, 'k') : `${s}£${Math.round(v).toLocaleString('en-GB')}`; };
const plots = {};
// Lines over time. Each series is { name, ink, v: [value at 0, 1, 2...] }. Point at it, or use the arrow keys, to read any year.
function lineChart(id, title, unit, series, goal) {
  plots[id] = { title, unit, series, goal };
  drawLines(id);
}
function drawLines(id) {
  const box = $(id), { title, unit, series, goal } = plots[id], W = box.clientWidth;
  if (!W) return;
  const n = series[0].v.length - 1, all = [0, ...series.flatMap(s => s.v), ...(goal ? [goal.value] : [])], lo = Math.min(...all), hi = Math.max(...all);
  if (hi === lo) { box.replaceChildren(); return; }
  const raw = (hi - lo) / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 2.5, 5, 10].find(m => m * mag >= raw) * mag;
  const min = Math.floor(lo / step) * step, max = Math.ceil(hi / step) * step, H = 210, L = 54, r = 10, top = 10, X = i => L + i / n * (W - L - r), Y = v => top + (max - v) / (max - min) * H;
  const s = svg('svg', { viewBox: `0 0 ${W} ${top + H + 42}`, role: 'img', tabindex: 0, 'aria-label': `${title}. After ${n} ${unit}s: ${series.map(q => `${q.name} ${gbp(q.v[n])}`).join(', ')}.` });
  for (let k = 0; min + k * step <= max + step / 100; k++) { const v = min + k * step; s.append(svg('line', { x1: L, x2: W - r, y1: Y(v), y2: Y(v), class: Math.abs(v) < step / 100 ? 'axis' : 'gridline' }), svg('text', { x: L - 8, y: Y(v) + 4, 'text-anchor': 'end' }, short(v))); }
  const gap = [1, 2, 3, 5, 6, 10, 12, 20].find(g => n / g <= Math.max(3, (W - L) / 70)) || 20;
  for (let i = 0; i <= n; i += gap) s.append(svg('text', { x: X(i), y: top + H + 19, 'text-anchor': 'middle' }, i));
  s.append(svg('text', { x: (L + W - r) / 2, y: top + H + 38, 'text-anchor': 'middle' }, `${unit[0].toUpperCase()}${unit.slice(1)}s`));
  series.forEach(q => s.append(svg('polyline', { points: q.v.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' '), class: 'line ' + q.ink })));
  if (goal) s.append(svg('line', { x1: L, x2: W - r, y1: Y(goal.value), y2: Y(goal.value), class: 'goal' }), svg('text', { x: L + 6, y: Y(goal.value) - 7, class: 'goal-text' }, `${goal.name} ${gbp(goal.value)}`));
  const hair = svg('line', { y1: top, y2: top + H, class: 'hair' }), dots = series.map(q => svg('circle', { r: 5, class: 'dot ' + q.ink })), when = el('p', 'chart-when'), key = el('ul', 'chart-key'), vals = series.map(q => { const li = el('li'), b = el('strong'); li.append(el('i', q.ink), `${q.name} `, b); key.append(li); return b; });
  s.append(hair, ...dots);
  let at = n;
  const show = i => { at = i; hair.setAttribute('x1', X(i)); hair.setAttribute('x2', X(i)); when.textContent = i ? `After ${i} ${unit}${i === 1 ? '' : 's'}` : 'At the start'; series.forEach((q, k) => { dots[k].setAttribute('cx', X(i)); dots[k].setAttribute('cy', Y(q.v[i])); vals[k].textContent = gbp(q.v[i]); }); };
  const point = e => { const b = s.getBoundingClientRect(); show(lim(Math.round(((e.clientX - b.left) * W / b.width - L) / (W - L - r) * n), 0, n)); };
  s.addEventListener('pointermove', point); s.addEventListener('pointerdown', point); s.addEventListener('pointerleave', () => show(n));
  s.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(lim(at + d, 0, n)); } });
  show(n);
  box.replaceChildren(el('h3', 'chart-title', title), when, key, s);
}
const years = (v0, n, next) => { const v = [v0]; for (let y = 1; y <= n; y++) v.push(next(v[y - 1], y)); return v; };
function charts() {
  const on = pos('ea'), off = pos('eb'), spend = pos('ec');
  barRows('chIn', 'What comes in against what goes out', [
    { label: 'Comes in each month', parts: [{ name: 'Hands on', value: on, ink: INK.on }, { name: 'Hands off', value: off, ink: INK.off }] },
    { label: 'Goes out each month', parts: [{ name: 'Spending', value: spend, ink: INK.plain }] }]);
  const off2 = off + pos('ef'), spend2 = Math.max(0, spend - pos('eg')), rate = lim(pos('ei'), 0, 50) / 100, yrs = Math.round(lim(val('ej') || 10, 1, 50)), inv = pos('eh'), can = inv <= on + pos('ee') + off2 - spend2;
  barRows('chCover', 'What hands off would bring in each month', !spend2 ? [] : [
    { label: 'Now', parts: [{ value: off, ink: INK.off }] },
    { label: 'With your changes', parts: [{ value: off2, ink: INK.off }] },
    ...(can ? [{ label: `In ${yrs} ${yrs === 1 ? 'year' : 'years'}`, parts: [{ value: off2 + pot(inv, rate, yrs) * rate / 12, ink: INK.off }] }] : []),
    { label: 'What you’d spend', parts: [{ value: spend2, ink: INK.plain }] }]);
  barRows('chPay', 'Your pay against the same job elsewhere', [
    { label: 'What you’re paid now', parts: [{ value: pos('ba'), ink: INK.plain }] }, { label: 'What it pays elsewhere', parts: [{ value: pos('bb'), ink: INK.on }] }]);
  const idle = pos('ca') / 100;
  barRows('chIdle', 'What it makes in a year', [
    { label: 'Where it is now', parts: [{ value: idle * lim(pos('cb'), 0, 50), ink: INK.plain }] }, { label: 'Somewhere else', parts: [{ value: idle * lim(pos('cc'), 0, 50), ink: INK.off }] }]);
  const full = pos('cd') * 12, empty = pos('cd') * lim(pos('cf'), 0, 12), costs = pos('ce') * 12, left = full - empty - costs, tax = Math.max(0, left) * lim(pos('cg'), 0, 100) / 100;
  barRows('chLet', 'Where a year’s money goes', left < 0 ? [
    { label: 'Money that comes in', parts: [{ value: full - empty, ink: INK.off }] }, { label: 'What it costs you', parts: [{ value: costs, ink: INK.bad }] }] : [
    { label: 'If it was never empty', parts: [{ name: 'You keep', value: left - tax, ink: INK.off }, { name: 'Empty months', value: empty, ink: INK.plain }, { name: 'Costs and tax', value: costs + tax, ink: INK.bad }] }]);
  lineChart('chOnce', 'What you’ve made, after what you spent', 'month', [{ name: 'You’re up', ink: INK.off, v: Array.from({ length: 37 }, (_, i) => i * pos('cj') * pos('ck') - pos('ci')) }]);

  const ny = Math.round(lim(val('sy'), 1, 50)), bust = Math.round(pos('sb')), rows = grow(pos('s0'), pos('sm'), lim(val('sr'), -50, 50) / 100, ny, bust);
  lineChart('chGrow', 'How it could grow', 'year', [
    { name: 'If it goes well', ink: INK.on, v: [pos('s0'), ...rows.map(r => r.end)] },
    ...(bust && bust <= ny ? [{ name: 'If it goes wrong', ink: INK.bad, v: [pos('s0'), ...rows.map(r => r.wrong)] }] : []),
    { name: 'What you put in', ink: INK.plain, v: [pos('s0'), ...rows.map(r => pos('s0') + pos('sm') * 12 * r.y)] }]);

  barRows('chHundred', 'Hands on against hands off', [
    { label: 'Hands on, in a year', parts: [{ value: pos('pa'), ink: INK.on }] }, { label: 'Hands off, in a year', parts: [{ value: pos('pb'), ink: INK.off }] }]);
  const cost = pos('pc'), cover = pos('pd');
  barRows('chSpend', 'How close you are', !cost ? [] : [
    { label: 'What you spend each month', parts: [{ name: 'Covered by hands off', value: Math.min(cost, cover), ink: INK.off }, { name: 'Still to go', value: Math.max(0, cost - cover), ink: INK.plain }] }]);

  const rt = pos('wr'), q = pos('wq');
  barRows('chPrice', 'What’s in the price', [
    { label: 'What to charge', parts: [{ name: 'Doing the job', value: rt * pos('wh'), ink: INK.on }, { name: 'Driving, messaging and so on', value: rt * pos('we'), ink: INK.off }, { name: 'Materials', value: pos('wm'), ink: INK.plain }] },
    ...(q ? [{ label: 'What you were going to say', parts: [{ value: q, ink: INK.bad }] }] : [])]);

  const c = pos('ma'), mr = lim(val('mr'), -50, 50) / 100, back = mr > 0 ? Math.ceil(Math.log(2) / Math.log(1 + mr)) : 0, span = lim(back + 2, 10, 40), grown = years(c, span, v => v * (1 + mr));
  lineChart('chMatch', 'When it pays for itself', 'year', [{ name: 'What the matching money’s made you', ink: mr < 0 ? INK.bad : INK.off, v: grown.map(v => v - c) }], c ? { name: 'What it cost', value: c } : null);
  const made = pos('mi');
  barRows('chLimit', 'This year’s wants', [
    { label: 'If you buy it', parts: [{ name: 'Already spent', value: pos('ms'), ink: INK.plain }, { name: 'This', value: c, ink: pos('ms') + c > made ? INK.bad : INK.on }] },
    { label: 'Your target', parts: [{ value: made / 2, ink: INK.off }] }, { label: 'Your limit', parts: [{ value: made, ink: INK.off }] }]);

  const sold = pos('qa'), fees = Math.min(sold, pos('qd')), front = Math.min(sold - fees, pos('qb')), rest = sold - fees - front, owed = pos('qc'), paid = Math.min(owed, rest);
  barRows('chQueue', 'Who gets what', !owed ? [] : [
    { label: 'What it’s sold for', parts: [{ name: 'Sorting it out', value: fees, ink: INK.bad }, { name: 'Lenders in front', value: front, ink: INK.plain }, { name: 'Left for you lot', value: rest, ink: INK.on }] },
    { label: 'What you lot are owed', parts: [{ name: 'Paid back', value: paid, ink: INK.on }, { name: 'Lost', value: owed - paid, ink: INK.bad }] }]);
}
const resized = new ResizeObserver(es => es.forEach(e => { if (plots[e.target.id] && e.contentRect.width && Math.round(e.contentRect.width) !== e.target.drawn) { e.target.drawn = Math.round(e.contentRect.width); requestAnimationFrame(() => drawLines(e.target.id)); } }));
['chOnce', 'chGrow', 'chMatch'].forEach(id => resized.observe($(id)));

function calcLess() {
  const rows = [...document.querySelectorAll('[data-spend]')].map(i => ({ name: i.dataset.spend, cost: pos(i.id) })).filter(r => r.cost > 0).sort((a, b) => b.cost - a.cost);
  const total = rows.reduce((t, r) => t + r.cost, 0), left = pos('l0') - total, share = r => Math.round(r.cost / total * 100);
  if (!total) say('lOut', 'Put in what goes out first.');
  else say('lOut',
    `${gbp(total)} a month goes out, which is ${gbp(total * 12)} a year.`,
    `The biggest one is “${rows[0].name}”. It’s ${gbp(rows[0].cost)}, or ${share(rows[0])}% of what you spend.`,
    left >= 0 ? `That should leave you ${gbp(left)} a month. If it isn’t there at the end of the month, something’s missing from this list.` : `That’s ${gbp(-left)} a month more than you’ve got coming in, so start with the biggest one. If you’re struggling to keep up, StepChange and Citizens Advice are free.`);
  $('lBars').replaceChildren(...rows.map(r => {
    const li = document.createElement('li'), name = document.createElement('span'), cost = document.createElement('span'), track = document.createElement('span'), fill = document.createElement('span');
    name.textContent = r.name; cost.textContent = `${gbp(r.cost)} (${share(r)}%)`; cost.className = 'bar-cost';
    track.className = 'bar-track'; fill.className = 'bar-fill'; fill.style.width = `${r.cost / rows[0].cost * 100}%`;
    track.append(fill); li.append(name, cost, track); return li;
  }));
  $('useSpend').disabled = !total;
  const cut = pos('la') * 12, keep = 1 - Number($('lb').value) / 100;
  if (!cut) say('lOut2', 'Put in what you could cut first.');
  else say('lOut2', `You’d keep ${gbp(cut)} a year.`, `To take home another ${gbp(cut)} from work, you’d need a pay rise of about ${gbp(Math.round(cut / keep / 10) * 10)}.`, `To make it from savings at 4%, you’d need ${gbp(cut / 0.04)} sat there, before any tax.`);
}

function calc() {
  charts();
  calcEither();
  calcLess();
  calcBoost();
  const years = Math.round(lim(val('sy'), 1, 50)), bust = Math.round(pos('sb')), rate = lim(val('sr'), -50, 50) / 100;
  const rows = grow(pos('s0'), pos('sm'), rate, years, bust), last = rows[rows.length - 1], paid = pos('s0') + pos('sm') * 12 * years;
  say('sOut', `After ${years} ${years === 1 ? 'year' : 'years'} you’d have ${gbp(last.end)}, having put in ${gbp(paid)}.`,
    bust && bust <= years ? `If you lost the lot at the end of year ${bust} and started again, you’d have ${gbp(last.wrong)}.` : 'Now try putting a year in the last box.');
  $('sRows').replaceChildren(...rows.map(r => { const tr = document.createElement('tr'); [r.y, ...[r.from, r.made, r.add, r.end, r.wrong].map(n => gbp(n))].forEach(t => { const td = document.createElement('td'); td.textContent = t; tr.append(td); }); return tr; }));

  const on = pos('pa'), off = pos('pb');
  if (on) { const p = off / on * 100; say('pOut', `Your percentage is ${p.toFixed(1)}%.`, `For every £100 you earn by turning up, ${gbp(p, 2)} turns up by itself.`); } else say('pOut', 'Put in what you earn hands on first.');
  const cost = pos('pc'), cover = pos('pd');
  say('pOut2', !cost ? 'Put in what it costs you to live first.' : cover >= cost ? 'Your hands-off money covers it. Nobody can hold a job over your head.' : `You’re covering ${(cover / cost * 100).toFixed(1)}% of what you spend. There’s ${gbp(cost - cover)} a month to go.`);

  say('wOut', `That’s roughly ${gbp(pos('wa') / 2000, 2)} an hour.`);
  const hrs = pos('wh') + pos('we'), price = hrs * pos('wr') + pos('wm'), q = pos('wq'), real = hrs ? (q - pos('wm')) / hrs : 0;
  say('wOut2', `Charge ${gbp(price)}. That’s ${hrs} hours and ${gbp(pos('wm'))} of materials, before tax.`, ...(q && hrs ? [real < 0 ? `At ${gbp(q)} you’d be paying to do it.` : `At ${gbp(q)} you’d be getting ${gbp(real, 2)} an hour.`] : []));

  const c = pos('ma'), g = c * (Math.pow(1 + lim(val('mr'), -50, 50) / 100, 10) - 1);
  const mrate = lim(val('mr'), -50, 50) / 100, yrs = mrate > 0 ? Math.round(Math.log(2) / Math.log(1 + mrate)) : 0;
  say('mOut', c ? `It really costs you ${gbp(c * 2)}: ${gbp(c)} to buy it and ${gbp(c)} to invest.` : 'Put in what it costs first.', ...(c ? [...(yrs ? [`At that rate it pays for itself in about ${yrs} ${yrs === 1 ? 'year' : 'years'}.`] : []), g < 0 ? `After ten years you’d have lost ${gbp(-g)} of it.` : `After ten years it would have made you ${gbp(g)}, on top of the ${gbp(c)} you put in.`, ...(c && g >= 0 ? [g >= c ? 'It’s paid for itself.' : `That’s paid for ${Math.round(g / c * 100)}% of it.`] : [])] : []));

  const made = pos('mi'), tot = pos('ms') + c;
  say('mOut2', `Your limit for the year is ${gbp(made)}, and the target is ${gbp(made / 2)}.`, !c ? 'Put in what it costs to see where it leaves you.' : tot > made ? `Buying this would take you to ${gbp(tot)}, which is ${gbp(tot - made)} over the limit.` : tot > made / 2 ? `Buying this would take you to ${gbp(tot)}. That’s inside the limit but over the target.` : `Buying this would take you to ${gbp(tot)}, which is inside the target.`);

  const r = queue(pos('qa'), pos('qb'), pos('qc'), pos('qd'), pos('qe'));
  say('qOut', !pos('qc') ? 'Put in what’s owed to everyone in the same place as you.' : pos('qe') > pos('qc') ? 'What you lent can’t be more than everyone in your place is owed, so check those two boxes.' : `There’s ${gbp(r.left)} left when it gets to you. You’d get about ${Math.round(r.rate * 100)}p in the pound, so ${gbp(r.back)} back.`);
}

const LEND = [
  'Is it secured? On what? Who’s in front of me in the queue?',
  'Who valued the assets, and are they independent?',
  'What do you owe altogether?',
  'When do I get my money back, and can I get it sooner?',
  'What happens to me if you go bust?',
  'Can I see the accounts?',
  'Have I looked them up on Companies House and the FCA register?',
  'Have I told the person I share a bank account with?'
];
const TICKS = {
  lessOnce: ['Expensive debt: list what you owe and the interest rate, and pay extra off the dearest one', 'The house and the car: write down what they cost you altogether, and what a cheaper one would save', 'Insurance, broadband and phones: put every renewal date in your calendar, and get other prices before each one', 'Subscriptions: go through last month’s statement and cancel anything you don’t use', 'Check the last 12 months as well, for the ones that only come out once a year'],
  lessDay: ['Pick the one that adds up to the most, and only that one', 'Decide what you’ll spend on it each month', 'Put the money you’ve saved somewhere else the day after payday, before it disappears', 'Look at it again in a month'],
  actWork: ['Find five adverts for your job that show the salary', 'Ask a recruiter what you could get', 'Write down what you’ve done this year, with numbers', 'Book a proper meeting, not a chat in the corridor', 'Get any yes in writing', 'Find out exactly how your bonus is worked out', 'Check whether your employer puts more in your pension if you do', 'Ask about training they’d pay for'],
  actJob: ['Work out if you’ve hit the ceiling, and whether it’s theirs or yours', 'Put this year’s numbers at the top of your CV', 'Tell people you trust that you’re looking', 'Compare the whole lot: pay, pension, bonus, hours and travel', 'Check your notice period, and any bonus you’d lose by leaving', 'Don’t hand your notice in until the new offer’s in writing'],
  actBiz: ['Write down three things people always come to you for', 'Check your contract lets you do other work', 'Pick one problem for one kind of person', 'Message twenty people you already know', 'Do the first one for a fair price, not for nothing', 'Ask what nearly stopped them, and who else they know', 'Open a separate account and put everything through it', 'Put money aside for tax every time you’re paid', 'Check whether you need insurance, or need to tell HMRC'],
  pasSafe: ['Clear the expensive debt', 'Take the pension money your employer’s offering', 'Put a month of bills somewhere you can get at it', 'Tell the person you share a bank account with'],
  pasStart: ['Set up a payment for the day after payday, however small', 'List everywhere you’ve got money, and what it makes', 'Walk round the house and list what sits there doing nothing', 'Pick one thing, and only one', 'Write down how long you’ll give it, the most you’ll spend, and what working looks like', 'Find something like it that already sells, and read its ten worst reviews'],
  pasTest: ['Somebody else knows how it works', 'Somebody else can say yes to the small stuff', 'It keeps going if you stop feeding it', 'The payments and replies happen on their own', 'There’s an hour in the diary each month to check on it']
};
const DAYS = [
  ['Month one: see where you are',
    ['Go through last month’s bank statement and mark what you worked for', 'Move any money that’s earning nothing to somewhere that pays you'],
    ['Work out your percentage and your hourly rate', 'Check what your employer puts into your pension, and whether they’d put in more'],
    ['Add up what it costs you to live each month', 'Build the spreadsheet, including the version where it goes wrong'],
    ['Cancel or cut one thing you’re paying for and don’t use', 'Set up a payment for the day after payday, however small']],
  ['Month two: earn a bit more',
    ['Find five adverts for your job that show the salary', 'Decide where your next pay rise or bonus is going'],
    ['Write down what you’ve done this year, with numbers', 'List what you own that’s sitting there doing nothing'],
    ['Ask for the meeting about your pay, or message twenty people about something you could do for them', 'Read about one thing from Part 3 that you don’t understand yet'],
    ['Have the meeting, or do the first paid job', 'Send at least half of anything extra to work']],
  ['Month three: start one thing',
    ['Protect your two evenings and tell everyone', 'Pick one hands-off thing'],
    ['Find out what it costs first, in time and money', 'Write down your date, your limit, and what working looks like'],
    ['Do the smallest version of it', 'Show it to three people who’ll be honest, or get your questions answered before you put money in'],
    ['Finish it, or make the first payment into it', 'Put your monthly hour in the diary for the rest of the year']]
];

function tick(key, text) {
  const li = document.createElement('li'), l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
  i.type = 'checkbox'; i.dataset.key = key; i.checked = store.get(key) === '1'; s.textContent = text;
  i.addEventListener('change', () => { store.set(key, i.checked ? '1' : '0'); count(); });
  l.append(i, s); li.append(l); return li;
}
function count() {
  const all = [...$('dList').querySelectorAll('input')];
  const done = all.filter(i => i.checked).length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;
  $('dCount').textContent = `${done} of ${all.length} done (${pct}%). If you miss a week, don’t start again, just do the next one.`;
  const bar = $('dBar');
  if (bar) bar.style.width = `${pct}%`;
}
function lists() {
  $('lendList').replaceChildren(...LEND.map((t, i) => tick('lend' + i, t)));
  for (const [id, items] of Object.entries(TICKS)) $(id).replaceChildren(...items.map((t, i) => tick(id + i, t)));
  let w = 0;
  $('dList').replaceChildren(...DAYS.map(([title, ...weeks]) => {
    const card = document.createElement('div');
    card.className = 'month-card';
    const h = document.createElement('h2');
    h.textContent = title;
    const ul = document.createElement('ul');
    ul.className = 'list tick';
    weeks.forEach(([a, b]) => {
      w++;
      ul.append(tick(`d${w}a`, `Week ${w}, hands on: ${a}`), tick(`d${w}b`, `Week ${w}, hands off: ${b}`));
    });
    card.append(h, ul);
    return card;
  }));
  count();
}
const secs = [...document.querySelectorAll('#app>section')];
const ORDER = [...document.querySelectorAll('#home .tool-card')].map(c => ({ id: c.hash.slice(2), title: c.querySelector('h3').textContent, group: c.closest('.tool-group').querySelector('h2').textContent }));
let homeAt = 0, shown = null;
function route() {
  if ($('app').hidden) return;
  const cur = secs.find(s => s.id === location.hash.slice(2)) || $('home');
  secs.forEach(s => { s.hidden = s !== cur; });
  $('menu').open = false;
  document.querySelectorAll('#menuList a').forEach(a => { if (a.hash === '#/' + cur.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const h1 = cur.querySelector('h1');
  document.title = h1.textContent + ' — Paid Either Way';
  scrollTo(0, cur.id === 'home' ? homeAt : 0);
  if (shown && shown !== cur) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  shown = cur;
}
function openApp() { $('gate').hidden = true; $('app').hidden = false; $('menu').hidden = false; $('wipe').hidden = false; route(); }

const link = (href, text, cls) => { const a = document.createElement('a'); a.href = href; a.textContent = text; if (cls) a.className = cls; return a; };
const HOME = { id: '', title: 'All the tools' };
function buildNav() {
  let last = '';
  ORDER.forEach(t => {
    if (t.group !== last) { const p = document.createElement('p'); p.textContent = last = t.group; $('menuList').append(p); }
    $('menuList').append(link('#/' + t.id, t.title));
  });
  ORDER.forEach((t, n) => {
    const s = $(t.id), top = document.createElement('div'), print = document.createElement('button'), meta = document.createElement('p'), foot = document.createElement('nav');
    top.className = 'back-bar no-print';
    print.type = 'button'; print.className = 'btn btn-secondary'; print.dataset.print = '1';
    print.textContent = s.querySelector('.tick') && !s.querySelector('input[type=number]') ? 'Print checklist' : 'Print this page';
    top.append(link('#/', '\u2190 All the tools', 'back-link'), print);
    meta.className = 'print-only print-brand'; meta.textContent = 'Paid Either Way \u00b7 paid.prxcess.com';
    foot.className = 'pager no-print'; foot.setAttribute('aria-label', 'More tools');
    [[ORDER[n - 1] || HOME, 'Previous', 'prev'], [ORDER[n + 1] || HOME, 'Next', 'next']].forEach(([o, word, cls]) => {
      const a = link('#/' + o.id, '', cls), small = document.createElement('small'), b = document.createElement('span');
      small.textContent = o === HOME ? 'Back to' : word; b.textContent = o.title; a.append(small, b); foot.append(a);
    });
    s.prepend(top, meta); s.append(foot);
  });
}
buildNav();

document.querySelectorAll('#app input[type=number],#app input[type=text],#app select').forEach(i => {
  const v = store.get(i.id);
  if (v !== null) i.value = v;
  i.addEventListener('input', () => { store.set(i.id, i.value); calc(); });
});
document.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll(`input[data-key^="${b.dataset.clear}"]`).forEach(i => { i.checked = false; store.set(i.dataset.key, '0'); });
  count();
}));
document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
$('useSpend').addEventListener('click', () => {
  const total = [...document.querySelectorAll('[data-spend]')].reduce((t, i) => t + pos(i.id), 0);
  $('ec').value = total; store.set('ec', total); calc();
  location.hash = '#/either';
});
$('wipe').addEventListener('click', () => {
  if (!confirm('Clear every number and tick you’ve saved on this device? You can’t get them back.')) return;
  try { Object.keys(localStorage).filter(k => k.startsWith('pew-') && k !== 'pew-open').forEach(k => localStorage.removeItem(k)); } catch { /* storage is off, so a reload clears it */ }
  location.reload();
});
$('home').addEventListener('click', e => { if (e.target.closest('a')) homeAt = scrollY; });
$('skip').addEventListener('click', e => { e.preventDefault(); const h1 = document.querySelector('#gate:not([hidden]) h1, #app:not([hidden])>section:not([hidden]) h1'); h1.tabIndex = -1; h1.focus(); });
document.addEventListener('click', e => { if (!e.target.closest('#menu')) $('menu').open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('menu').open) { $('menu').open = false; $('menu').querySelector('summary').focus(); } });
$('menuList').addEventListener('click', e => { if (e.target.closest('a')) $('menu').open = false; });
$('gateForm').addEventListener('submit', e => {
  e.preventDefault();
  if ($('pw').value.toLowerCase().replace(/\s/g, '') === PASSWORD) {
    store.set('open', '1');
    openApp();
  } else {
    $('pwErr').textContent = 'That’s not it. It’s in the back of the book, all one word.';
  }
});
addEventListener('hashchange', route);
lists();
calc();
if (store.get('open') === '1') openApp();
