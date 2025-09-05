import React from "react";

export default function Balance({ balance }) {
  return (
    <div className="balance-box">
      <h2>Current Balance</h2>
      <p className="balance-amount">${balance}</p>
    </div>
  );
}