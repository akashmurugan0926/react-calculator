import React, { useState } from "react";
import "./Calculator.css";

const Calculator = () => {
  const [input, setInput] = useState("0");
  const [history, setHistory] = useState("");
  const [shouldResetInput, setShouldResetInput] = useState(false);

  // --- UPDATED: formatNumber Function ---
  // This version handles decimals correctly so they don't become NaN
  const formatNumber = (num) => {
    if (num === "Error" || num === "NaN") return num;
    if (!num) return "0";

    // Convert to string and split by the decimal point
    const parts = num.toString().split(".");
    const integerPart = parts[0];
    const decimalPart = parts[1];

    // Format the integer part (if empty, treat as 0)
    // We use 'Number' to handle commas, e.g. 1000 -> 1,000
    const formattedInteger = integerPart
      ? Number(integerPart).toLocaleString()
      : "0";

    // If decimal part exists (even if it's just an empty string like "12."), add it back
    if (decimalPart !== undefined) {
      return `${formattedInteger}.${decimalPart}`;
    }
    return formattedInteger;
  };

  const handleClick = (value) => {
    if (value === "C") {
      setInput("0");
      setHistory("");
    } else if (value === "CE") {
      setInput("0");
    } else if (["+", "-", "*", "/", "%"].includes(value)) {
      setHistory(input + " " + value);
      setShouldResetInput(true);
    } else if (value === "=") {
      try {
        const equation = history + " " + input;

        // Handle percentage and operators
        const evalString = equation.replace(/×/g, "*").replace(/÷/g, "/");

        // eslint-disable-next-line no-eval
        const result = eval(evalString);

        setInput(String(result));
        setHistory(equation);
        setShouldResetInput(true);
      } catch (error) {
        setInput("Error");
      }
    } else {
      // --- UPDATED: Number & Decimal Logic ---
      if (input === "0" || shouldResetInput) {
        // If user clicks "." immediately, make it "0."
        if (value === ".") {
          setInput("0.");
        } else {
          setInput(value);
        }
        setShouldResetInput(false);
      } else {
        // Prevent multiple decimal points (e.g. 1.5.5)
        if (value === "." && input.includes(".")) {
          return;
        }
        setInput(input + value);
      }
    }
  };

  const buttons = [
   "C",
    "",
    "CE",
    "*",
    "9",
    "8",
    "7",
    "-",
    "6",
    "5",
    "4",
    "+",
    "3",
    "2",
    "1",
    "/",
    "0",
    ".",
    "%",
    "=",
  ];

  return (
    <div className="calculator-card">
      {/* Display Screen */}
      <div className="display">
        <div className="history">{history}</div>
        <div className="result">{formatNumber(input)}</div>
      </div>

      {/* Keypad */}
      <div className="keypad">
        {buttons.map((btn, index) => (
          <button
            key={index}
            className={`btn ${btn === "=" ? "btn-equal" : ""} ${
              ["*", "-", "+", "/"].includes(btn) ? "btn-op" : ""
            }`}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
