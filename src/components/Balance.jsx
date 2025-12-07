import React from "react";

export default function Balance({ transactions }) {
  const total = transactions.map(t => t.amount).reduce((s, a) => s + a, 0);
  const inc = transactions.map(t => t.amount).filter(a => a > 0).reduce((s, a) => s + a, 0);
  const exp = transactions.map(t => t.amount).filter(a => a < 0).reduce((s, a) => s + a, 0);

  return (
    <div className="card">
      <h3 style={{ marginBottom: 12, color: "#111827" }}>Current Balance</h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="balance-amount">${total.toFixed(2)}</div>
          <div className="balance-sub">Available now</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#6b7280" }}>Income</div>
          <div style={{ color: "#10b981", fontWeight: 700 }}>${inc.toFixed(2)}</div>
          <div style={{ height: 8 }} />
          <div style={{ fontSize: 12, color: "#6b7280" }}>Expense</div>
          <div style={{ color: "#ef4444", fontWeight: 700 }}>${Math.abs(exp).toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}



