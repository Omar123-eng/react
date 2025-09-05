import React, { useState } from "react";
import Balance from "./Balance";
import Deposit from "./Deposit";
import Withdraw from "./Withdraw";

export default function ATM() {
  const [balance, setBalance] = useState(1000);

  const handleDeposit = (amount) => {
    setBalance(balance + amount);
  };

  const handleWithdraw = (amount) => {
    if (amount > balance) {
      alert("Insufficient funds!");
    } else {
      setBalance(balance - amount);
    }
  };

  return (
    <div className="atm-container">
      <h1 className="atm-title">💳 ATM Machine</h1>
      <Balance balance={balance} />
      <Deposit onDeposit={handleDeposit} />
      <Withdraw onWithdraw={handleWithdraw} />
    </div>
  );
}