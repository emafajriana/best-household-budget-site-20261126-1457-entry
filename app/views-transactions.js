// views-transactions.js — the Transactions page: filter, list, add, delete.
import { CATEGORIES } from './data.js';
import { money, monthLabel, dayLabel, escapeHtml } from './format.js';
import { monthTotals, monthTransactions } from './store.js';

function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { name: id, color: '#8a8578' };
}

export function render(state, query) {
  const month = state.month;
  const totals = monthTotals(state, month);
  let txs = monthTransactions(state, month);

  const catFilter = (query.get('cat') || '').trim();
  const kindFilter = (query.get('kind') || '').trim();
  const search = (query.get('q') || '').trim().toLowerCase();
  if (catFilter) txs = txs.filter((t) => t.category === catFilter);
  if (kindFilter === 'in') txs = txs.filter((t) => t.amount > 0);
  if (kindFilter === 'out') txs = txs.filter((t) => t.amount < 0);
  if (search) txs = txs.filter((t) => (t.payee + ' ' + (t.note || '')).toLowerCase().includes(search));

  const rows = txs.length === 0
    ? '<tr><td colspan="5" class="muted">Nothing matches these filters. <a href="#/transactions">Clear filters</a></td></tr>'
    : txs.map((t) => {
      const cat = categoryById(t.category);
      return '<tr><td data-label="Date">' + dayLabel(t.date) + '</td>' +
        '<td data-label="What"><strong>' + escapeHtml(t.payee) + '</strong>' +
        (t.note ? '<br><span class="muted small">' + escapeHtml(t.note) + '</span>' : '') + '</td>' +
        '<td data-label="Category"><span class="pill grey">' + escapeHtml(cat.name) + '</span></td>' +
        '<td data-label="Amount" class="num ' + (t.amount > 0 ? 'money-in' : 'money-out') + '">' +
        (t.amount > 0 ? '+' : '−') + money(Math.abs(t.amount)) + '</td>' +
        '<td data-label="" class="num"><button class="btn small ghost" data-action="delete-tx" data-id="' + t.id +
        '" aria-label="Delete ' + escapeHtml(t.payee) + '">Delete</button></td></tr>';
    }).join('');

  const catOptions = '<option value="">All categories</option>' + CATEGORIES.map((c) =>
    '<option value="' + c.id + '"' + (catFilter === c.id ? ' selected' : '') + '>' +
    escapeHtml(c.name) + '</option>').join('');

  return '' +
    '<div class="page-head"><div><h1>Transactions — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">' + monthTransactions(state, month).length + ' transactions this month. ' +
    'Money in ' + money(totals.income) + ' · spent ' + money(totals.spent) +
    ' · to savings ' + money(totals.saved) + '.</p></div></div>' +
    '<div class="card" style="margin-bottom:1rem"><h2>Add a transaction</h2>' +
    '<form data-form="add-transaction"><div class="form-grid">' +
    '<div><label class="f" for="tx-date">Date</label><input type="date" id="tx-date" name="date" value="' + month + '-26" required></div>' +
    '<div><label class="f" for="tx-kind">Type</label><select id="tx-kind" name="kind"><option value="out">Spending</option><option value="in">Income</option></select></div>' +
    '<div><label class="f" for="tx-payee">Paid to / received from</label><input type="text" id="tx-payee" name="payee" placeholder="e.g. FreshMart" maxlength="80" required></div>' +
    '<div><label class="f" for="tx-amount">Amount ($)</label><input type="number" id="tx-amount" name="amount" min="0.01" step="0.01" placeholder="0.00" required></div>' +
    '<div><label class="f" for="tx-cat">Category</label><select id="tx-cat" name="category">' +
    CATEGORIES.filter((c) => c.id !== 'income').map((c) =>
      '<option value="' + c.id + '">' + escapeHtml(c.name) + '</option>').join('') + '</select></div>' +
    '<div><label class="f" for="tx-note">Note (optional)</label><input type="text" id="tx-note" name="note" placeholder="e.g. Weekly shop" maxlength="120"></div>' +
    '</div><div class="btn-row" style="margin-top:.8rem"><button class="btn" type="submit">Add transaction</button>' +
    '<span class="hint small">Saved on this device only.</span></div></form></div>' +
    '<div class="card"><h2>All transactions</h2>' +
    '<form data-form="filter-transactions" class="toolbar">' +
    '<div class="field"><label class="f" for="f-cat">Category</label><select id="f-cat" name="cat">' + catOptions + '</select></div>' +
    '<div class="field"><label class="f" for="f-kind">Type</label><select id="f-kind" name="kind">' +
    '<option value="">All</option><option value="in"' + (kindFilter === 'in' ? ' selected' : '') + '>Income</option>' +
    '<option value="out"' + (kindFilter === 'out' ? ' selected' : '') + '>Spending</option></select></div>' +
    '<div class="field"><label class="f" for="f-q">Search</label><input type="text" id="f-q" name="q" value="' + escapeHtml(query.get('q') || '') + '" placeholder="Shop, payee, note…"></div>' +
    '<button class="btn" type="submit">Filter</button>' +
    (catFilter || kindFilter || search ? '<a class="btn ghost" href="#/transactions">Clear</a>' : '') +
    '</form>' +
    '<table class="responsive"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></div>';
}
