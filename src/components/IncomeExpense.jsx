import React from "react";

export default function IncomeExpense({ transactions }) {
  const amounts = transactions.map(t => t.amount);
  const income = amounts.filter(a => a > 0).reduce((s, a) => s + a, 0);
  const expense = amounts.filter(a => a < 0).reduce((s, a) => s + a, 0);

  return (
    <div className="card summary-card">
      <h3>Summary</h3>
      <div className="summary">
        <div className="tile income-tile">
          <h4>Total Income</h4>
          <p>+${income.toFixed(2)}</p>
        </div>
        <div className="tile expense-tile">
          <h4>Total Expense</h4>
          <p>-${Math.abs(expense).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}





