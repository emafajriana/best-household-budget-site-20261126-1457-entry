// store.js — HomeLedger state: seed figures from data.js, household edits
// kept in localStorage on this device only. Nothing leaves the browser.
import {
  BILLS, BUDGETS, CURRENT_MONTH, GOALS, MONTHLY_HISTORY, MONTHS, TRANSACTIONS,
} from './data.js';

const KEY = 'homeledger-v1';

function loadSaved() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function saveAll(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      bills: state.bills,
      goals: state.goals,
    }));
  } catch (e) {
    // Storage full or unavailable: the site still works for this visit.
  }
}

export function freshState() {
  const saved = loadSaved();
  return {
    month: CURRENT_MONTH,
    transactions: saved && Array.isArray(saved.transactions) ? saved.transactions : TRANSACTIONS.map((t) => ({ ...t })),
    budgets: saved && Array.isArray(saved.budgets) ? saved.budgets : BUDGETS.map((b) => ({ ...b })),
    bills: saved && Array.isArray(saved.bills) ? saved.bills : BILLS.map((b) => ({ ...b })),
    goals: saved && Array.isArray(saved.goals) ? saved.goals : GOALS.map((g) => ({ ...g })),
  };
}

export function persist(state) {
  saveAll(state);
}

export function resetAll() {
  try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  return freshState();
}

export function monthsAvailable() {
  return MONTHS.slice();
}

// --- derived figures for one month (YYYY-MM) ---

export function monthTransactions(state, month) {
  return state.transactions
    .filter((t) => t.date.slice(0, 7) === month)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(state, month) {
  const txs = monthTransactions(state, month);
  let income = 0;
  let spent = 0; // spending, excluding the savings transfer itself
  let saved = 0;
  const byCategory = {};
  for (const t of txs) {
    if (t.amount > 0) {
      income += t.amount;
    } else if (t.category === 'savings') {
      saved += -t.amount;
    } else {
      spent += -t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + -t.amount;
    }
  }
  return { income, spent, saved, left: income - spent - saved, byCategory };
}

export function budgetStatus(state, month) {
  const totals = monthTotals(state, month);
  return state.budgets.map((b) => {
    const spent = b.category === 'savings'
      ? totals.saved
      : (totals.byCategory[b.category] || 0);
    return { ...b, spent, remaining: b.planned - spent };
  });
}

export function historyWithLive(state) {
  // Earlier months come from the household's records; the current month
  // is computed live from its transactions so the report never goes stale.
  const out = {};
  for (const m of MONTHS) {
    if (m === CURRENT_MONTH) {
      const t = monthTotals(state, m);
      out[m] = { income: t.income, spent: t.spent, saved: t.saved };
    } else {
      out[m] = { ...MONTHLY_HISTORY[m] };
    }
  }
  return out;
}

export function upcomingBills(state) {
  return state.bills
    .filter((b) => !b.paid)
    .sort((a, b) => a.dueDay - b.dueDay);
}

export function addTransaction(state, fields) {
  const id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  const tx = {
    id,
    date: fields.date,
    payee: fields.payee.trim(),
    category: fields.category,
    amount: fields.kind === 'income' ? Math.abs(fields.amountCents) : -Math.abs(fields.amountCents),
    note: (fields.note || '').trim(),
  };
  state.transactions.push(tx);
  persist(state);
  return tx;
}

export function deleteTransaction(state, id) {
  const before = state.transactions.length;
  state.transactions = state.transactions.filter((t) => t.id !== id);
  if (state.transactions.length !== before) persist(state);
  return state.transactions.length !== before;
}

export function setBudget(state, category, plannedCents) {
  const row = state.budgets.find((b) => b.category === category);
  if (!row) return false;
  row.planned = plannedCents;
  persist(state);
  return true;
}

export function toggleBillPaid(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (!bill) return false;
  bill.paid = !bill.paid;
  persist(state);
  return true;
}

export function addToGoal(state, id, cents) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal || cents <= 0) return false;
  goal.saved = Math.min(goal.target, goal.saved + cents);
  persist(state);
  return true;
}
