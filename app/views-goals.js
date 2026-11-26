// views-goals.js — the Goals page: savings goals, progress, add money.
import { money, pct, escapeHtml } from './format.js';

export function render(state) {
  const goals = state.goals;
  const savedTotal = goals.reduce((s, g) => s + g.saved, 0);
  const targetTotal = goals.reduce((s, g) => s + g.target, 0);
  const done = goals.filter((g) => g.saved >= g.target).length;

  const cards = goals.map((g) => {
    const used = pct(g.saved, g.target);
    const left = g.target - g.saved;
    const monthsLeft = Math.max(1, Math.ceil(
      (new Date(g.deadline + 'T00:00:00Z') - new Date('2026-11-26T00:00:00Z')) / (1000 * 60 * 60 * 24 * 30)));
    const perMonth = Math.ceil(left / monthsLeft / 100);
    return '<div class="card"><h2>' + escapeHtml(g.name) + '</h2>' +
      '<p class="hint">' + escapeHtml(g.note || '') + '</p>' +
      '<div class="big serif" style="font-size:1.6rem">' + money(g.saved) + ' <span class="muted small">of ' + money(g.target) + '</span></div>' +
      '<div class="progress"><span style="width:' + Math.min(100, used) + '%"></span></div>' +
      '<div class="kv"><span class="k">Progress</span><span class="v">' + used + '%</span></div>' +
      '<div class="kv"><span class="k">Still to save</span><span class="v">' + money(left) + '</span></div>' +
      '<div class="kv"><span class="k">Deadline</span><span class="v">' + escapeHtml(g.deadline) + '</span></div>' +
      '<div class="kv"><span class="k">Needed a month</span><span class="v">about $' + perMonth + '</span></div>' +
      '<form data-form="add-goal" style="margin-top:.8rem"><input type="hidden" name="goal" value="' + g.id + '">' +
      '<label class="f" for="add-' + g.id + '">Add to this goal ($)</label>' +
      '<div style="display:flex;gap:.5rem"><input type="number" id="add-' + g.id + '" name="amount" min="1" step="1" placeholder="50" required>' +
      '<button class="btn small" type="submit">Add</button></div></form></div>';
  }).join('');

  return '' +
    '<div class="page-head"><div><h1>Savings goals</h1>' +
    '<p class="lede">Four things the household is saving for, in order of deadline. ' +
    'Money added here moves the goal forward — and the “needed a month” line shows what it takes from here.</p></div></div>' +
    '<div class="grid grid-3" style="margin-bottom:1rem">' +
    '<div class="card tile"><div class="label">Saved across goals</div><div class="big">' + money(savedTotal) + '</div><div class="sub">of ' + money(targetTotal) + ' targeted</div></div>' +
    '<div class="card tile good"><div class="label">Overall progress</div><div class="big">' + pct(savedTotal, targetTotal) + '%</div><div class="sub">All four goals together</div></div>' +
    '<div class="card tile"><div class="label">Goals reached</div><div class="big">' + done + ' of ' + goals.length + '</div><div class="sub">' + (done ? 'One down — keep going.' : 'None yet — the holiday fund is closest.') + '</div></div>' +
    '</div>' +
    '<div class="grid grid-2">' + cards + '</div>' +
    '<div class="card" style="margin-top:1rem"><h2>How the household saves</h2>' +
    '<p>The holiday fund gets $600 on every payday, before any spending — that is the only automatic transfer. ' +
    'The emergency cushion gets whatever is left at the end of the month, and the kids’ bikes get the delivery tips Daniel brings home in cash. ' +
    'A goal is “reached” when its saved amount meets its target; the money itself stays in the household savings account until it is spent.</p></div>';
}
