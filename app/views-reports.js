// views-reports.js — the Reports page: five months side by side, plus tips.
import { CATEGORIES, CATEGORY_MONTHLY_AVG, TIPS } from './data.js';
import { money, monthLabel, monthShort, pct, escapeHtml } from './format.js';
import { verticalBars } from './charts.js';
import { historyWithLive, monthTotals } from './store.js';

function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { name: id, color: '#8a8578' };
}

export function render(state) {
  const history = historyWithLive(state);
  const months = Object.keys(history).sort();
  const current = monthTotals(state, state.month);

  const barValues = months.map((m) => ({
    label: monthShort(m),
    value: history[m].spent,
    color: m === state.month ? '#d98e1f' : '#176b4c',
  }));

  const tableRows = months.map((m) => {
    const h = history[m];
    const rate = pct(h.saved, h.income);
    return '<tr><td data-label="Month">' + monthLabel(m) + (m === state.month ? ' <span class="pill amber">so far</span>' : '') + '</td>' +
      '<td data-label="Income" class="num">' + money(h.income) + '</td>' +
      '<td data-label="Spent" class="num">' + money(h.spent) + '</td>' +
      '<td data-label="Saved" class="num">' + money(h.saved) + '</td>' +
      '<td data-label="Savings rate" class="num">' + rate + '%</td></tr>';
  }).join('');

  const best = months.slice().sort((a, b) => history[b].saved - history[a].saved)[0];
  const avgSpent = Math.round(months.reduce((s, m) => s + history[m].spent, 0) / months.length);
  const avgSaved = Math.round(months.reduce((s, m) => s + history[m].saved, 0) / months.length);

  const cats = CATEGORIES.filter((c) => c.id !== 'income' && c.id !== 'savings');
  const catRows = cats.map((c) => {
    const nov = current.byCategory[c.id] || 0;
    const avg = CATEGORY_MONTHLY_AVG[c.id] || 0;
    const diff = nov - avg;
    const verdict = diff > 0
      ? '<span class="pill amber">' + money(diff) + ' above average</span>'
      : '<span class="pill green">' + money(-diff) + ' below average</span>';
    return '<tr><td data-label="Category">' + escapeHtml(c.name) + '</td>' +
      '<td data-label="This month" class="num">' + money(nov) + '</td>' +
      '<td data-label="Jul–Oct average" class="num">' + money(avg) + '</td>' +
      '<td data-label="Compared">' + verdict + '</td></tr>';
  }).join('');

  const tipsHtml = TIPS.map((t) =>
    '<div class="card"><h3>' + escapeHtml(t.title) + '</h3><p>' + escapeHtml(t.body) + '</p></div>').join('');

  return '' +
    '<div class="page-head"><div><h1>Reports — July to November 2026</h1>' +
    '<p class="lede">Five months of the household’s money, side by side. November is counted live from its transactions; ' +
    'the earlier months are the household’s own records.</p></div></div>' +
    '<div class="grid grid-3" style="margin-bottom:1rem">' +
    '<div class="card tile"><div class="label">Best saving month</div><div class="big">' + monthLabel(best) + '</div><div class="sub">' + money(history[best].saved) + ' saved</div></div>' +
    '<div class="card tile"><div class="label">Average spent a month</div><div class="big">' + money(avgSpent) + '</div><div class="sub">Across the five months</div></div>' +
    '<div class="card tile"><div class="label">Average saved a month</div><div class="big">' + money(avgSaved) + '</div><div class="sub">Across the five months</div></div>' +
    '</div>' +
    '<div class="card" style="margin-bottom:1rem"><h2>Spending by month</h2>' +
    verticalBars(barValues, { width: 560, height: 190 }) +
    '<p class="chart-note">November (amber) is still open — four days of spending left. August was the dearest month: the car service and Sofia’s school trip landed together.</p></div>' +
    '<div class="card" style="margin-bottom:1rem"><h2>Month by month</h2>' +
    '<table class="responsive"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th><th class="num">Savings rate</th></tr></thead>' +
    '<tbody>' + tableRows + '</tbody></table></div>' +
    '<div class="card" style="margin-bottom:1rem"><h2>November vs the usual month</h2>' +
    '<table class="responsive"><thead><tr><th>Category</th><th class="num">This month</th><th class="num">Jul–Oct average</th><th>Compared</th></tr></thead>' +
    '<tbody>' + catRows + '</tbody></table>' +
    '<p class="chart-note">“This month” counts spending only — the $600 holiday transfer is savings, not spending. ' +
    'Prior-month category splits come from the household’s records; only November lists every transaction.</p></div>' +
    '<h2 style="margin-bottom:.7rem">What the household learned</h2>' +
    '<div class="grid grid-2">' + tipsHtml + '</div>';
}
