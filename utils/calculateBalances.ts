export const calculateBalances = (expenses) => {
  const people = ['Juan', 'María', 'Pedro'];
  const totals = { Juan: 0, María: 0, Pedro: 0 };

  expenses.forEach(e => totals[e.payer] += e.amount);
  const avg = (totals.Juan + totals.María + totals.Pedro) / 3;

  const balances = people.map(p => ({ name: p, diff: totals[p] - avg }));
  const result = [];

  balances.forEach(a => {
    balances.forEach(b => {
      if (a.diff < 0 && b.diff > 0) {
        const amount = Math.min(b.diff, -a.diff);
        if (amount > 0) {
          result.push(`${a.name} debe a ${b.name} $${amount.toFixed(2)}`);
          a.diff += amount;
          b.diff -= amount;
        }
      }
    });
  });
  return result;
};
