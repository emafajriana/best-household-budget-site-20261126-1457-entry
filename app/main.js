// main.js — HomeLedger shell: routing, month picker, and the actions
// every page offers. All views are statically imported so the dossier's
// Load block shows exactly what the browser runs on first load.
import { MONTHS } from './data.js';
import { monthLabel } from './format.js';
import {
  addToGoal, addTransaction, deleteTransaction, freshState, monthsAvailable,
  setBudget, toggleBillPaid,
} from './store.js';
import * as dashboardView from './views-dashboard.js';
import * as transactionsView from './views-transactions.js';
import * as budgetsView from './views-budgets.js';
import * as billsView from './views-bills.js';
import * as goalsView from './views-goals.js';
import * as reportsView from './views-reports.js';

const state = freshState();
const viewEl = document.getElementById('view');
const monthSelect = document.getElementById('month-select');

const ROUTES = {
  dashboard: dashboardView,
  transactions: transactionsView,
  budgets: budgetsView,
  bills: billsView,
  goals: goalsView,
  reports: reportsView,
};

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const route = ROUTES[pathPart] ? pathPart : 'dashboard';
  return { route, query: new URLSearchParams(queryPart || '') };
}

function show() {
  const { route, query } = parseHash();
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  monthSelect.value = state.month;
  viewEl.innerHTML = ROUTES[route].render(state, query);
}

function rerender() {
  show();
}

monthSelect.addEventListener('change', () => {
  state.month = monthSelect.value;
  rerender();
});

viewEl.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  if (action === 'delete-tx') {
    if (deleteTransaction(state, id)) rerender();
  } else if (action === 'toggle-bill') {
    if (toggleBillPaid(state, id)) rerender();
  }
});

viewEl.addEventListener('submit', (event) => {
  const form = event.target.closest('form[data-form]');
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  const kind = form.dataset.form;

  if (kind === 'add-transaction') {
    const dollars = parseFloat(data.get('amount'));
    if (!Number.isFinite(dollars) || dollars <= 0) return;
    const date = String(data.get('date') || state.month + '-26');
    addTransaction(state, {
      date,
      payee: String(data.get('payee') || 'Untitled'),
      category: String(data.get('category') || 'other'),
      kind: String(data.get('kind') || 'out'),
      amountCents: Math.round(dollars * 100),
      note: String(data.get('note') || ''),
    });
    state.month = date.slice(0, 7);
    location.hash = '#/transactions';
    rerender();
  } else if (kind === 'filter-transactions') {
    const params = new URLSearchParams();
    const cat = String(data.get('cat') || '');
    const type = String(data.get('kind') || '');
    const q = String(data.get('q') || '').trim();
    if (cat) params.set('cat', cat);
    if (type) params.set('kind', type);
    if (q) params.set('q', q);
    location.hash = '#/transactions' + (params.toString() ? '?' + params.toString() : '');
    rerender();
  } else if (kind === 'edit-budget') {
    const dollars = parseFloat(data.get('planned'));
    if (!Number.isFinite(dollars) || dollars < 0) return;
    if (setBudget(state, String(data.get('category')), Math.round(dollars * 100))) rerender();
  } else if (kind === 'add-goal') {
    const dollars = parseFloat(data.get('amount'));
    if (!Number.isFinite(dollars) || dollars <= 0) return;
    if (addToGoal(state, String(data.get('goal')), Math.round(dollars * 100))) rerender();
  }
});

function buildMonthPicker() {
  monthSelect.innerHTML = monthsAvailable().map((m) =>
    '<option value="' + m + '">' + monthLabel(m) + '</option>').join('');
  monthSelect.value = state.month;
}

buildMonthPicker();
window.addEventListener('hashchange', () => {
  window.scrollTo(0, 0);
  show();
});
show();
