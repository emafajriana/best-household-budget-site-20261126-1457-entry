// format.js — money and date formatting for HomeLedger. No dependencies.

export function money(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  return sign + '$' + dollars.toLocaleString('en-US') + '.' + String(rem).padStart(2, '0');
}

export function moneyShort(cents) {
  const abs = Math.abs(cents);
  if (abs >= 100000) return (cents < 0 ? '-$' : '$') + (abs / 100000).toFixed(1) + 'k';
  return money(cents);
}

export function pct(numerator, denominator) {
  if (!denominator) return 0;
  return Math.round((numerator / denominator) * 100);
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  return MONTH_NAMES[m - 1] + ' ' + y;
}

export function monthShort(ym) {
  const [y, m] = ym.split('-').map(Number);
  return MONTH_NAMES[m - 1].slice(0, 3) + ' ' + String(y).slice(2);
}

export function dayLabel(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  ];
  return weekday + ' ' + MONTH_NAMES[m - 1].slice(0, 3) + ' ' + d;
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
