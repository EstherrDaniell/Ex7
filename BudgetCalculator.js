import React, { useState } from "react";
import "./BudgetCalculator.css";

function BudgetCalculator() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [others, setOthers] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  const handleCalculate = () => {
    // Step 1: Validation
    if (
      income === "" ||
      rent === "" ||
      food === "" ||
      transport === "" ||
      others === ""
    ) {
      alert("Please fill all the fields!");
      return;
    }

    if (
      income <= 0 ||
      rent < 0 ||
      food < 0 ||
      transport < 0 ||
      others < 0
    ) {
      alert("All values must be positive!");
      return;
    }

    // Step 2: Calculate balance
    const remainingBalance =
      income - (rent + food + transport + others);

    setBalance(remainingBalance);

    // Step 3: Show result
    if (remainingBalance < 0) {
      setMessage("You are overspending!");
      setColor("red");
    } else {
      setMessage("Good job managing your expenses!");
      setColor("green");
    }
  };

  return (
    <div className="app-container">
      <h2>💰 Budget Calculator</h2>

      <div className="input-group">
        <label>Monthly Income:</label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(parseFloat(e.target.value))}
        />
      </div>

      <div className="input-group">
        <label>Rent / EMI:</label>
        <input
          type="number"
          value={rent}
          onChange={(e) => setRent(parseFloat(e.target.value))}
        />
      </div>

      <div className="input-group">
        <label>Food Expenses:</label>
        <input
          type="number"
          value={food}
          onChange={(e) => setFood(parseFloat(e.target.value))}
        />
      </div>

      <div className="input-group">
        <label>Transport Expenses:</label>
        <input
          type="number"
          value={transport}
          onChange={(e) => setTransport(parseFloat(e.target.value))}
        />
      </div>

      <div className="input-group">
        <label>Other Expenses:</label>
        <input
          type="number"
          value={others}
          onChange={(e) => setOthers(parseFloat(e.target.value))}
        />
      </div>

      <button onClick={handleCalculate}>Calculate Balance</button>

      {balance !== null && (
        <div className="result" style={{ color: color }}>
          <p>Remaining Balance: ₹{balance.toFixed(2)}</p>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default BudgetCalculator;