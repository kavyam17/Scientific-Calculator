import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./App.css";

export default function HistoryPage() {
  const [history, setHistory] = useState(() => {
  const saved = localStorage.getItem("calc-history");
  return saved ? JSON.parse(saved) : [];
});


  const deleteEntry = (indexToRemove) => {
  const updated = history.filter((_, i) => i !== indexToRemove);
  setHistory(updated);
  localStorage.setItem("calc-history", JSON.stringify(updated));
};


  return (
    <div className="calculator-container">
      <h2>Calculation History</h2>
      {history.length > 0 ? (
        history.map((item, index) => (
          <div className="history-item" key={index}>
            <span>
              {item.question} = {item.result}
            </span>
            <button className="delete-btn" onClick={() => deleteEntry(index)}>
              Clear
            </button>
          </div>
        ))
      ) : (
        <p>No history available</p>
      )}

      <Link to="/">
        <button className="ac">Back to Calculator</button>
      </Link>
    </div>
  );
}
