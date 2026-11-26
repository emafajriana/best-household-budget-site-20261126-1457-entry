// views-budgets.js — the Budgets page: the monthly plan vs what happened.
import { CATEGORIES } from './data.js';
import { money, monthLabel, pct, escapeHtml } from './format.js';
import { budgetStatus } from './store.js';

function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { name: id, color: '#8a8578' };
}

export function render(state) {
  const month = state.month;
  const budgets = budgetStatus(state, month);
  const planned = budgets.reduce((s, b) => s + b.planned, 0);
  const spent = budgets.reduce((s, b) => s + b.spent, 0);
  const over = budgets.filter((b) => b.spent > b.planned);
  const under = budgets.filter((b) => b.spent <= b.planned);

  const rows = budgets.map((b) => {
    const cat = categoryById(b.category);
    const used = pct(b.spent, b.planned);
    const cls = b.spent > b.planned ? 'over' : used >= 85 ? 'near' : '';
    const status = b.spent > b.planned
      ? '<span class="pill red">' + money(b.spent - b.planned) + ' over</span>'
      : '<span class="pill green">' + money(b.remaining) + ' left</span>';
    return '<tr><td data-label="Category"><strong>' + escapeHtml(cat.name) + '</strong>' +
      '<br><span class="muted small">' + escapeHtml(b.note || '') + '</span></td>' +
      '<td data-label="Planned" class="num">' + money(b.planned) + '</td>' +
      '<td data-label="Spent" class="num">' + money(b.spent) + '</td>' +
      '<td data-label="Pace"><div class="progress ' + cls + '"><span style="width:' +
      Math.min(100, used) + '%"></span></div><span class="small">' + used + '% used</span></td>' +
      '<td data-label="Status">' + status + '</td>' +
      '<td data-label="Change plan" class="num"><form data-form="edit-budget" style="display:inline-flex;gap:.3rem">' +
      '<input type="hidden" name="category" value="' + b.category + '">' +
      '<input type="number" name="planned" min="0" step="1" value="' + Math.round(b.planned / 100) +
      '" aria-label="New monthly plan for ' + escapeHtml(cat.name) + ' in dollars" style="width:6rem">' +
      '<button class="btn small ghost" type="submit">Set</button></form></td></tr>';
  }).join('');

  const overHtml = over.length === 0
    ? '<p class="hint">Nothing is over plan this month.</p>'
    : '<ul class="list-plain">' + over.map((b) => {
      const cat = categoryById(b.category);
      const biggest = under.slice().sort((a, c) => c.remaining - a.remaining)[0];
      return '<li><strong>' + escapeHtml(cat.name) + '</strong> is ' + money(b.spent - b.planned) +
        ' over its ' + money(b.planned) + ' plan. ' + (biggest
        ? 'Move it from <strong>' + escapeHtml(categoryById(biggest.category).name) + '</strong>, which still has ' +
          money(biggest.remaining) + ' left — or raise the plan on this page.'
        : '') + '</li>';
    }).join('') + '</ul>';

  return '' +
    '<div class="page-head"><div><h1>Budgets — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">The plan the household agreed at the start of the month, against what has actually been spent. ' +
    'Change any plan below and the dashboard updates at once.</p></div></div>' +
    '<div class="grid grid-3" style="margin-bottom:1rem">' +
    '<div class="card tile"><div class="label">Planned</div><div class="big">' + money(planned) + '</div><div class="sub">All categories, savings included</div></div>' +
    '<div class="card tile"><div class="label">Spent + saved</div><div class="big">' + money(spent) + '</div><div class="sub">' + pct(spent, planned) + '% of the plan used</div></div>' +
    '<div class="card tile ' + (over.length ? 'warn' : 'good') + '"><div class="label">Over plan</div><div class="big">' + over.length + ' categor' + (over.length === 1 ? 'y' : 'ies') + '</div><div class="sub">' +
    (over.length ? over.map((b) => escapeHtml(categoryById(b.category).name)).join(', ') : 'Everything inside its plan') + '</div></div>' +
    '</div>' +
    '<div class="card" style="margin-bottom:1rem"><h2>If a category goes over</h2>' + overHtml + '</div>' +
    '<div class="card"><h2>Monthly plan</h2>' +
    '<table class="responsive"><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th>Pace</th><th>Status</th><th class="num">Change plan ($)</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table>' +
    '<p class="chart-note">Plans are set in whole dollars. Savings counts as money moved to a goal, not money spent.</p></div>';
}
