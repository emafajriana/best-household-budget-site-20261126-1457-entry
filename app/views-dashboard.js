// views-dashboard.js — the Dashboard page: the month at a glance.
import { CATEGORIES, HOUSEHOLD, TIPS } from './data.js';
import { money, monthLabel, pct, escapeHtml, dayLabel } from './format.js';
import { donutChart } from './charts.js';
import { budgetStatus, monthTotals, monthTransactions, upcomingBills } from './store.js';

function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { name: id, color: '#8a8578', icon: '•' };
}

export function render(state) {
  const month = state.month;
  const totals = monthTotals(state, month);
  const budgets = budgetStatus(state, month);
  const plannedTotal = budgets.reduce((s, b) => s + b.planned, 0);
  const upcoming = upcomingBills(state);
  const recent = monthTransactions(state, month).slice(0, 8);
  const over = budgets.filter((b) => b.spent > b.planned);

  const slices = budgets
    .filter((b) => b.category !== 'savings' && b.spent > 0)
    .map((b) => {
      const cat = categoryById(b.category);
      return { label: cat.name, value: b.spent, color: cat.color };
    })
    .sort((a, b) => b.value - a.value);

  const budgetRows = budgets
    .filter((b) => b.category !== 'savings')
    .sort((a, b) => b.spent / b.planned - a.spent / a.planned)
    .slice(0, 6)
    .map((b) => {
      const cat = categoryById(b.category);
      const used = pct(b.spent, b.planned);
      const cls = b.spent > b.planned ? 'over' : used >= 85 ? 'near' : '';
      return '<div class="bar-row"><span>' + escapeHtml(cat.name) + '</span>' +
        '<span class="progress ' + cls + '"><span style="width:' + Math.min(100, used) + '%"></span></span>' +
        '<span class="amt">' + money(b.spent) + ' / ' + money(b.planned) + '</span></div>';
    }).join('');

  const recentRows = recent.map((t) => {
    const cat = categoryById(t.category);
    return '<tr><td data-label="Date">' + dayLabel(t.date) + '</td>' +
      '<td data-label="What">' + escapeHtml(t.payee) + '</td>' +
      '<td data-label="Category"><span class="pill grey">' + escapeHtml(cat.name) + '</span></td>' +
      '<td data-label="Amount" class="num ' + (t.amount > 0 ? 'money-in' : 'money-out') + '">' +
      (t.amount > 0 ? '+' : '−') + money(Math.abs(t.amount)) + '</td></tr>';
  }).join('');

  const billsHtml = upcoming.length === 0
    ? '<p class="hint">Every bill for this month is paid. The next round starts on the 1st.</p>'
    : '<ul class="list-plain">' + upcoming.map((b) => {
      const cat = categoryById(b.category);
      return '<li class="bill-row"><span><strong>' + escapeHtml(b.name) + '</strong><br>' +
        '<span class="muted small">Due ' + b.dueDay + ' ' + monthLabel(month) + ' · ' + escapeHtml(cat.name) +
        (b.autopay ? ' · autopay' : ' · pay by hand') + '</span></span>' +
        '<span><strong>' + money(b.amount) + '</strong><br>' +
        '<button class="btn small ghost" data-action="toggle-bill" data-id="' + b.id + '">Mark paid</button></span></li>';
    }).join('') + '</ul>';

  const overNote = over.length > 0
    ? '<div class="callout"><strong>' + over.length + ' categor' + (over.length === 1 ? 'y' : 'ies') +
      ' over plan:</strong> ' + over.map((b) => escapeHtml(categoryById(b.category).name) +
      ' ' + money(b.spent - b.planned) + ' over').join(', ') +
      '. See <a href="#/budgets">Budgets</a> to move money between categories.</div>'
    : '<div class="callout green"><strong>On plan.</strong> Every category is inside its November budget so far.</div>';

  return '' +
    '<div class="page-head"><div><h1>' + monthLabel(month) + ' at a glance</h1>' +
    '<p class="lede">' + escapeHtml(HOUSEHOLD.name) + ' — Maya &amp; Daniel, Sofia (9) and Leo (6). ' +
    escapeHtml(HOUSEHOLD.payday) + '</p></div>' +
    '<a class="btn" href="#/transactions">+ Add a transaction</a></div>' +
    overNote +
    '<div class="grid grid-4">' +
    '<div class="card tile good"><div class="label">Money in</div><div class="big">' + money(totals.income) + '</div><div class="sub">Paydays + Daniel&rsquo;s deliveries</div></div>' +
    '<div class="card tile"><div class="label">Spent</div><div class="big">' + money(totals.spent) + '</div><div class="sub">of ' + money(plannedTotal - 60000) + ' planned spending</div></div>' +
    '<div class="card tile good"><div class="label">To savings</div><div class="big">' + money(totals.saved) + '</div><div class="sub">Holiday fund auto-transfer</div></div>' +
    '<div class="card tile ' + (totals.left < 0 ? 'bad' : 'good') + '"><div class="label">Left to spend</div><div class="big">' + money(totals.left) + '</div><div class="sub">Income minus spending and savings</div></div>' +
    '</div>' +
    '<div class="grid grid-main" style="margin-top:1rem">' +
    '<div class="card"><h2>Where the money went</h2>' +
    '<div style="display:flex;gap:1.2rem;flex-wrap:wrap;align-items:center">' +
    donutChart(slices, 210) +
    '<ul class="legend" style="flex:1;min-width:12rem">' + slices.map((s) =>
      '<li><span class="dot" style="background:' + s.color + '"></span>' + escapeHtml(s.label) +
      ' — <strong>' + money(s.value) + '</strong></li>').join('') + '</ul></div>' +
    '<h3 style="margin-top:1rem">Budget pace — closest to the limit first</h3>' + budgetRows +
    '<p class="chart-note"><a href="#/budgets">See all budgets &rarr;</a></p></div>' +
    '<div class="grid" style="gap:1rem">' +
    '<div class="card"><h2>Bills still to pay</h2>' + billsHtml + '</div>' +
    '<div class="card"><h2>Household tip</h2><h3>' + escapeHtml(TIPS[0].title) + '</h3><p>' +
    escapeHtml(TIPS[0].body) + '</p><p class="small"><a href="#/reports">More tips in Reports &rarr;</a></p></div>' +
    '</div></div>' +
    '<div class="card" style="margin-top:1rem"><h2>Latest transactions</h2>' +
    '<table class="responsive"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>' +
    '<tbody>' + recentRows + '</tbody></table>' +
    '<p class="small" style="margin-top:.6rem"><a href="#/transactions">See all ' + monthTransactions(state, month).length +
    ' November transactions &rarr;</a></p></div>';
}
