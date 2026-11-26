// views-bills.js — the Bills page: every recurring bill, due day, paid state.
import { CATEGORIES } from './data.js';
import { money, monthLabel, escapeHtml } from './format.js';

function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { name: id, color: '#8a8578' };
}

export function render(state) {
  const month = state.month;
  const bills = state.bills.slice().sort((a, b) => a.dueDay - b.dueDay);
  const paid = bills.filter((b) => b.paid);
  const unpaid = bills.filter((b) => !b.paid);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const total = paidTotal + unpaidTotal;
  const autoCount = bills.filter((b) => b.autopay).length;

  const rows = bills.map((b) => {
    const cat = categoryById(b.category);
    return '<tr><td data-label="Bill"><strong>' + escapeHtml(b.name) + '</strong>' +
      '<br><span class="muted small">' + escapeHtml(b.note || '') + '</span></td>' +
      '<td data-label="Category"><span class="pill grey">' + escapeHtml(cat.name) + '</span></td>' +
      '<td data-label="Due" class="num">' + b.dueDay + ' ' + monthLabel(month) + '</td>' +
      '<td data-label="Amount" class="num">' + money(b.amount) + '</td>' +
      '<td data-label="How">' + (b.autopay ? '<span class="pill blue">Autopay</span>' : '<span class="pill grey">By hand</span>') + '</td>' +
      '<td data-label="Status">' + (b.paid
        ? '<span class="pill green">Paid</span>'
        : '<span class="pill amber">Due</span>') + '</td>' +
      '<td data-label="" class="num"><button class="btn small ghost" data-action="toggle-bill" data-id="' + b.id + '">' +
      (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></td></tr>';
  }).join('');

  return '' +
    '<div class="page-head"><div><h1>Bills — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">' + bills.length + ' recurring bills this month, ' + autoCount +
    ' on autopay and ' + (bills.length - autoCount) +
    ' paid by hand. Tap “Mark paid” as each one clears — the dashboard counts it at once.</p></div></div>' +
    '<div class="grid grid-3" style="margin-bottom:1rem">' +
    '<div class="card tile"><div class="label">All bills</div><div class="big">' + money(total) + '</div><div class="sub">' + bills.length + ' bills</div></div>' +
    '<div class="card tile good"><div class="label">Paid</div><div class="big">' + money(paidTotal) + '</div><div class="sub">' + paid.length + ' of ' + bills.length + ' bills</div></div>' +
    '<div class="card tile ' + (unpaid.length ? 'warn' : 'good') + '"><div class="label">Still to pay</div><div class="big">' + money(unpaidTotal) + '</div><div class="sub">' + unpaid.length + ' bill' + (unpaid.length === 1 ? '' : 's') + ' left</div></div>' +
    '</div>' +
    (unpaid.length > 0
      ? '<div class="callout"><strong>Next up:</strong> ' + unpaid.map((b) => escapeHtml(b.name) + ' — ' + money(b.amount) + ' due ' + b.dueDay + ' ' + monthLabel(month)).join('; ') + '.</div>'
      : '<div class="callout green"><strong>All bills paid.</strong> Nothing is due for the rest of ' + monthLabel(month) + '.</div>') +
    '<div class="card"><h2>All bills</h2>' +
    '<table class="responsive"><thead><tr><th>Bill</th><th>Category</th><th class="num">Due</th><th class="num">Amount</th><th>How</th><th>Status</th><th></th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table>' +
    '<p class="chart-note">Bills paid by hand — piano and football — are settled in cash at the studio and the club. Everything else leaves by direct debit on its due day.</p></div>';
}
