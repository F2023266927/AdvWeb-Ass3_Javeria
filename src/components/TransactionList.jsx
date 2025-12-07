import React from "react";
import { FaTrash } from "react-icons/fa";

export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="card transactions-card">
      <h3>Transactions</h3>
      {transactions.length === 0 ? (
        <div className="no-transactions">No transactions yet</div>
      ) : (
        <ul className="list">
          {transactions.map((tx) => (
            <li key={tx.id} className={`tx ${tx.amount >= 0 ? "income" : "expense"}`}>
              <div className="tx-left">
                <div className="avatar">{tx.text?.slice(0, 2).toUpperCase()}</div>
                <div className="meta">
                  <div className="title">{tx.text}</div>
                  <div className="date">{new Date(tx.id).toLocaleString()}</div>
                </div>
              </div>
              <div className="tx-right">
                <div className="amount">
                  {tx.amount >= 0 ? `+$${tx.amount.toFixed(2)}` : `-$${Math.abs(tx.amount).toFixed(2)}`}
                </div>
                <button className="del-btn" onClick={() => onDelete(tx.id)} title="Delete">
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}





