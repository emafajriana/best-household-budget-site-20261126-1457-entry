// data.js — the Rivera household's seed figures for HomeLedger.
// Amounts are integer cents. Expenses are negative, income positive.
// These are the household's own starting figures; the app stores any
// change the household makes in localStorage on top of them.

export const HOUSEHOLD = {
  name: 'Rivera Household',
  members: [
    { name: 'Maya Rivera', role: 'Household lead · teacher' },
    { name: 'Daniel Rivera', role: 'Delivery driver · part-time evenings' },
    { name: 'Sofia Rivera', role: 'Age 9' },
    { name: 'Leo Rivera', role: 'Age 6' },
  ],
  payday: 'Maya is paid on the 1st and 15th; Daniel is paid every Friday.',
  currency: 'USD',
};

export const MONTHS = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
export const CURRENT_MONTH = '2026-11';

// Money actually in and out in earlier months, for the Reports page.
export const MONTHLY_HISTORY = {
  '2026-07': { income: 672000, spent: 589400, saved: 82600 },
  '2026-08': { income: 685000, spent: 612300, saved: 72700 },
  '2026-09': { income: 685000, spent: 571800, saved: 113200 },
  '2026-10': { income: 698000, spent: 605100, saved: 92900 },
  '2026-11': { income: 685000, spent: 0, saved: 0 }, // filled in live from transactions
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#2f5f8f', icon: '⌂' },
  { id: 'groceries', name: 'Groceries', color: '#176b4c', icon: '◉' },
  { id: 'utilities', name: 'Utilities', color: '#5b7a8c', icon: '≋' },
  { id: 'transport', name: 'Transport', color: '#7a5a2e', icon: '➜' },
  { id: 'dining', name: 'Dining out', color: '#d98e1f', icon: '✦' },
  { id: 'kids', name: 'Kids', color: '#8a4d8f', icon: '♥' },
  { id: 'health', name: 'Health', color: '#b3372a', icon: '+' },
  { id: 'entertainment', name: 'Entertainment', color: '#3e6b8e', icon: '♪' },
  { id: 'clothing', name: 'Clothing', color: '#6b5a8c', icon: '✂' },
  { id: 'savings', name: 'Savings', color: '#176b4c', icon: '⬆' },
  { id: 'income', name: 'Income', color: '#2f5f8f', icon: '↓' },
  { id: 'other', name: 'Other', color: '#8a8578', icon: '•' },
];

// The monthly plan the household agreed for November 2026.
export const BUDGETS = [
  { category: 'housing', planned: 185000, note: 'Rent $1,650 + renter insurance $25 + storage $25.' },
  { category: 'groceries', planned: 78000, note: 'Weekly shop $165 + top-ups. Maya shops Sundays.' },
  { category: 'utilities', planned: 31000, note: 'Electric, water, internet, two phones.' },
  { category: 'transport', planned: 34000, note: 'Fuel $210, bus passes $60, car service fund $70.' },
  { category: 'dining', planned: 18000, note: 'Two takeaways a month + one family dinner out.' },
  { category: 'kids', planned: 22000, note: 'Sofia piano $90, Leo football $55, school extras $75.' },
  { category: 'health', planned: 15000, note: 'Pharmacy, dentist check, Leo inhaler refill.' },
  { category: 'entertainment', planned: 12000, note: 'Streaming $32, cinema $40, board-game night $48.' },
  { category: 'clothing', planned: 9000, note: 'Winter coats for the kids, one pair of shoes.' },
  { category: 'savings', planned: 60000, note: 'Auto-transfer to the holiday fund on payday.' },
  { category: 'other', planned: 8000, note: 'Haircuts, gifts, the odd household repair.' },
];

export const BILLS = [
  { id: 'bill-rent', name: 'Rent — Maple Court 4B', category: 'housing', amount: 165000, dueDay: 1, autopay: true, paid: true, note: 'Paid 1 Nov by direct debit.' },
  { id: 'bill-electric', name: 'City Power & Light', category: 'utilities', amount: 14200, dueDay: 12, autopay: true, paid: true, note: 'Paid 12 Nov. Usage up 8% — heater season.' },
  { id: 'bill-water', name: 'Water — Municipal', category: 'utilities', amount: 6800, dueDay: 15, autopay: true, paid: true, note: 'Paid 15 Nov.' },
  { id: 'bill-internet', name: 'Internet — NorthLink 200', category: 'utilities', amount: 5900, dueDay: 18, autopay: true, paid: true, note: 'Paid 18 Nov.' },
  { id: 'bill-phones', name: 'Phones — two lines', category: 'utilities', amount: 7400, dueDay: 21, autopay: true, paid: true, note: 'Paid 21 Nov.' },
  { id: 'bill-insurance', name: 'Renter insurance', category: 'housing', amount: 2500, dueDay: 5, autopay: true, paid: true, note: 'Paid 5 Nov.' },
  { id: 'bill-piano', name: 'Sofia — piano lessons', category: 'kids', amount: 9000, dueDay: 7, autopay: false, paid: true, note: 'Paid 7 Nov in cash at the studio.' },
  { id: 'bill-football', name: 'Leo — football club', category: 'kids', amount: 5500, dueDay: 10, autopay: false, paid: true, note: 'Paid 10 Nov.' },
  { id: 'bill-streaming', name: 'Streaming — Family bundle', category: 'entertainment', amount: 3200, dueDay: 24, autopay: true, paid: true, note: 'Paid 24 Nov. Review in December.' },
  { id: 'bill-gym', name: 'Community gym — Maya', category: 'health', amount: 2900, dueDay: 28, autopay: true, paid: false, note: 'Due 28 Nov. First payment after joining.' },
  { id: 'bill-car', name: 'Car insurance — monthly', category: 'transport', amount: 11800, dueDay: 3, autopay: true, paid: true, note: 'Paid 3 Nov.' },
];

export const GOALS = [
  { id: 'goal-holiday', name: 'Summer holiday — coast trip', target: 240000, saved: 173500, deadline: '2027-06-01', note: 'Four nights by the sea. $600 a month gets us there by June.' },
  { id: 'goal-emergency', name: 'Emergency cushion', target: 500000, saved: 312000, deadline: '2027-12-31', note: 'Three months of essentials. $400 a month on top of the holiday fund.' },
  { id: 'goal-bikes', name: 'Bikes for Sofia & Leo', target: 52000, saved: 38500, deadline: '2027-03-15', note: 'Two bikes + helmets for spring. Sofia picks the colour.' },
  { id: 'goal-car', name: 'Next car — deposit', target: 350000, saved: 96400, deadline: '2028-01-31', note: 'Slow and steady. The current car has another year in it.' },
];

// November 2026 so far: every real transaction, newest last in the list.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', payee: 'Maple Court Properties', category: 'housing', amount: -165000, note: 'November rent' },
  { id: 't02', date: '2026-11-01', payee: 'Riverside School District', category: 'income', amount: 215000, note: 'Maya — November salary, first half' },
  { id: 't03', date: '2026-11-01', payee: 'FreshMart', category: 'groceries', amount: -16840, note: 'Weekly shop — chicken, rice, veg, milk' },
  { id: 't04', date: '2026-11-02', payee: 'Shell — Route 9', category: 'transport', amount: -4820, note: 'Fuel, full tank' },
  { id: 't05', date: '2026-11-03', payee: 'City Mutual Insurance', category: 'transport', amount: -11800, note: 'Car insurance, monthly' },
  { id: 't06', date: '2026-11-03', payee: 'Corner Bakery', category: 'dining', amount: -2340, note: 'Breakfast rolls for the school run' },
  { id: 't07', date: '2026-11-04', payee: 'QuickRide Deliveries', category: 'income', amount: 72000, note: 'Daniel — evening deliveries, week 1' },
  { id: 't08', date: '2026-11-05', payee: 'SafeHome Insurance', category: 'housing', amount: -2500, note: 'Renter insurance' },
  { id: 't09', date: '2026-11-06', payee: 'Pharmacy Plus', category: 'health', amount: -3860, note: 'Leo inhaler refill + vitamins' },
  { id: 't10', date: '2026-11-07', payee: 'Piano Studio — Mrs. Alvarez', category: 'kids', amount: -9000, note: 'Sofia piano, November' },
  { id: 't11', date: '2026-11-08', payee: 'FreshMart', category: 'groceries', amount: -15420, note: 'Weekly shop — includes Thanksgiving trial pie' },
  { id: 't12', date: '2026-11-08', payee: 'Cineplex', category: 'entertainment', amount: -3150, note: 'Family film, four tickets' },
  { id: 't13', date: '2026-11-12', payee: 'City Power & Light', category: 'utilities', amount: -14200, note: 'October electricity — heater season' },
  { id: 't14', date: '2026-11-10', payee: 'Riverside FC', category: 'kids', amount: -5500, note: 'Leo football, November' },
  { id: 't15', date: '2026-11-11', payee: 'QuickRide Deliveries', category: 'income', amount: 68500, note: 'Daniel — evening deliveries, week 2' },
  { id: 't16', date: '2026-11-12', payee: 'FreshMart', category: 'groceries', amount: -17110, note: 'Weekly shop' },
  { id: 't17', date: '2026-11-13', payee: 'Noodle House', category: 'dining', amount: -4875, note: 'Takeaway Friday — both kids chose noodles' },
  { id: 't18', date: '2026-11-14', payee: 'Kids Corner Outfitters', category: 'clothing', amount: -12480, note: 'Winter coats for Sofia and Leo' },
  { id: 't19', date: '2026-11-15', payee: 'Riverside School District', category: 'income', amount: 215000, note: 'Maya — November salary, second half' },
  { id: 't20', date: '2026-11-15', payee: 'Municipal Water', category: 'utilities', amount: -6800, note: 'Water, October usage' },
  { id: 't21', date: '2026-11-16', payee: 'Shell — Route 9', category: 'transport', amount: -5190, note: 'Fuel' },
  { id: 't22', date: '2026-11-18', payee: 'NorthLink Internet', category: 'utilities', amount: -5900, note: 'Internet 200, November' },
  { id: 't23', date: '2026-11-18', payee: 'FreshMart', category: 'groceries', amount: -14960, note: 'Weekly shop — light week, pantry stocked' },
  { id: 't24', date: '2026-11-19', payee: 'Bookshop on the Corner', category: 'entertainment', amount: -2890, note: 'Two bedtime books for Leo' },
  { id: 't25', date: '2026-11-20', payee: 'QuickRide Deliveries', category: 'income', amount: 70100, note: 'Daniel — evening deliveries, week 3' },
  { id: 't26', date: '2026-11-21', payee: 'MobilePlus', category: 'utilities', amount: -7400, note: 'Two phone lines, November' },
  { id: 't27', date: '2026-11-22', payee: 'FreshMart', category: 'groceries', amount: -16230, note: 'Weekly shop' },
  { id: 't28', date: '2026-11-23', payee: 'Trattoria Bella', category: 'dining', amount: -6840, note: 'Family dinner out — Maya’s birthday eve' },
  { id: 't29', date: '2026-11-24', payee: 'StreamLine Family', category: 'entertainment', amount: -3200, note: 'Streaming bundle, November' },
  { id: 't30', date: '2026-11-25', payee: 'HomeLedger Savings', category: 'savings', amount: -60000, note: 'Auto-transfer to holiday fund' },
  { id: 't31', date: '2026-11-25', payee: 'Corner Deli', category: 'groceries', amount: -3210, note: 'Top-up: bread, eggs, fruit' },
  { id: 't32', date: '2026-11-26', payee: 'QuickRide Deliveries', category: 'income', amount: 44400, note: 'Daniel — evening deliveries, week 4 (so far)' },
];

// Average monthly spending per category across July–October 2026, from the
// household's own records. Only November lists every transaction, so the
// Reports page compares November against these averages.
export const CATEGORY_MONTHLY_AVG = {
  housing: 184200,
  groceries: 74200,
  utilities: 29600,
  transport: 31800,
  dining: 16400,
  kids: 19800,
  health: 12400,
  entertainment: 10800,
  clothing: 6400,
  other: 5600,
};

// Plain-English guidance the household wrote for itself.
export const TIPS = [
  { title: 'Groceries are the lever', body: 'Groceries run $60–$70 over plan most months. A list made before Sunday shopping, and one “use-up” dinner a week from what is already in the pantry, has cut the overrun twice this year.' },
  { title: 'Pay savings first', body: 'The $600 holiday transfer leaves on payday, before any spending. Months it went first, the household saved $180 more on average than months it waited for “what is left”.' },
  { title: 'One takeaway rule', body: 'Takeaway is capped at two a month. The third one always costs the same as a week of school lunches, and the kids have never once noticed it missing.' },
  { title: 'Check the bills before the 1st', body: 'Every bill due in the first week is on autopay except piano and football, which are paid in cash. A five-minute check on the 28th catches the one that changed.' },
];
