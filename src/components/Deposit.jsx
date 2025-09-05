import React, { useState } from "react";

export default function Deposit({ onDeposit }) {
  const [amount, setAmount] = useState("");

  const handleDeposit = () => {
    if (amount && amount > 0) {
      onDeposit(parseFloat(amount));
      setAmount("");
    }
  };

  return (
    <div className="action-box">
      <h3>Deposit</h3>
      <input
        type="number"
        value={amount}
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleDeposit}>Deposit</button>
    </div>
  );
}