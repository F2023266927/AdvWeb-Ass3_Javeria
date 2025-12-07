import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("javeria_transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("javeria_transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  return (
    <div className="app-wrapper">
      {/* Header: We already have a Header component, but showing title here too for clarity */}
      <div className="header">
        <h1>Expense Tracker</h1>
      </div>

      {/* Put all cards inside one grouped inner box */}
      <div className="inner-box">
        {/* Top-left: Balance */}
        <Balance transactions={transactions} />

        {/* Summary: Income & Expense tiles */}
        <IncomeExpense transactions={transactions} />

        {/* Transactions list */}
        <TransactionList transactions={transactions} onDelete={deleteTransaction} />

        {/* Add Transaction form */}
        <AddTransaction onAdd={addTransaction} />
      </div>
    </div>
  );
}







