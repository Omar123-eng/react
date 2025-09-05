import React, { useState } from "react";

export default function Withdraw({ onWithdraw }) {
  const [amount, setAmount] = useState("");

  const handleWithdraw = () => {
    if (amount && amount > 0) {
      onWithdraw(parseFloat(amount));
      setAmount("");
    }
  };

  return (
    <div className="action-box">
      <h3>Withdraw</h3>
      <input
        type="number"
        value={amount}
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleWithdraw}>Withdraw</button>
    </div>
  );
}