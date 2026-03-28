import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import "./App.css";
import HistoryPage from "./HistoryPage";

function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState(() => {
  const saved = localStorage.getItem("calc-history");
  return saved ? JSON.parse(saved) : [];
});useEffect(() => {
  localStorage.setItem("calc-history", JSON.stringify(history));
}, [history]);


  const navigate = useNavigate();

  const handleClick = (value) => {
    if (
      ["sin", "cos", "tan", "asin", "acos", "atan", "log", "ln"].includes(value)
    ) {
      setInput(input + value + "(");
    } else if (value === "√") {
      setInput(input + "√(");
    } else if (value === "%") {
      try {
        const lastNumMatch = input.match(/(\d+(\.\d+)?)$/);
        if (lastNumMatch) {
          const num = parseFloat(lastNumMatch[0]);
          const newValue = num / 100;
          setInput(
            input.replace(/(\d+(\.\d+)?)$/, newValue.toString())
          );
        }
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const clearInput = () => {
    setInput("");
    setResult("");
  };

  const backspace = () => setInput(input.slice(0, -1));

  const calculate = () => {
    try {
      let expression = input
        .replace(/√/g, "Math.sqrt")
        .replace(/sin\(/g, "Math.sin(Math.PI/180*")
        .replace(/cos\(/g, "Math.cos(Math.PI/180*")
        .replace(/tan\(/g, "Math.tan(Math.PI/180*")
        .replace(/asin\(/g, "(180/Math.PI*Math.asin(")
        .replace(/acos\(/g, "(180/Math.PI*Math.acos(")
        .replace(/atan\(/g, "(180/Math.PI*Math.atan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/\^/g, "**");

      // eslint-disable-next-line no-eval
      let evalResult = eval(expression);
      if (typeof evalResult === "number" && !isNaN(evalResult)) {
        setResult(evalResult.toString());
        setHistory([
          ...history,
          { question: input, result: evalResult.toString() },
        ]);
      } else {
        setResult("Error");
      }
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="calculator-container">
      <div className="display question">{input || "0"}</div>
      <div className="display answer">{result || ""}</div>

      <div className="buttons">
        <div className="left-panel">
          <div className="scientific">
            <button onClick={() => handleClick("sin")}>sin</button>
            <button onClick={() => handleClick("cos")}>cos</button>
            <button onClick={() => handleClick("tan")}>tan</button>
            <button onClick={() => handleClick("√")}>√</button>

            <button onClick={() => handleClick("asin")}>sin⁻¹</button>
            <button onClick={() => handleClick("acos")}>cos⁻¹</button>
            <button onClick={() => handleClick("atan")}>tan⁻¹</button>
            <button onClick={() => handleClick("%")}>%</button>

            <button onClick={() => handleClick("log")}>log</button>
            <button onClick={() => handleClick("ln")}>ln</button>
            <button onClick={() => handleClick("(")}>(</button>
            <button onClick={() => handleClick(")")}> )</button>
          </div>

          <div className="numbers">
            {["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", ".", "AC"].map(
              (num) => (
                <button
                  key={num}
                  className={num === "AC" ? "ac" : ""}
                  onClick={() =>
                    num === "AC" ? clearInput() : handleClick(num)
                  }
                >
                  {num}
                </button>
              )
            )}
          </div>
        </div>

        <div className="operators">
          <button onClick={backspace}>⌫</button>
          {["+", "-", "*", "/"].map((op) => (
            <button key={op} onClick={() => handleClick(op)}>
              {op}
            </button>
          ))}
          <button className="equal" onClick={calculate}>
            =
          </button>
          <button
            className="history-btn"
            onClick={() => navigate("/history", { state: { history } })}
          >
            History
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Calculator />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </Router>
  );
}
