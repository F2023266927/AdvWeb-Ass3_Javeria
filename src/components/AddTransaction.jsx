import React, { useState } from "react";

export default function AddTransaction({ onAdd }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense"); // default to expense

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !amount) {
      alert("Please enter description and amount");
      return;
    }

    const value = Number(amount);
    const finalAmount = type === "expense" ? -Math.abs(value) : Math.abs(value);

    onAdd({
      id: Date.now(),
      text: text.trim(),
      amount: finalAmount,
    });

    // reset form
    setText("");
    setAmount("");
    setType("expense");
  };

  return (
    <div className="card">
      <h3>Add Transaction</h3>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          placeholder="Description (e.g., Grocery)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="form-row">
          <input
            className="input"
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select
            className="select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <button className="btn-primary" type="submit">
          Add
        </button>
      </form>
    </div>
  );
}



