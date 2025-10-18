import React from "react";
import { useState } from "react";

const Calculation = () => {
  const [enteredNumber, setEnteredNumbers] = useState({ first: 0, second: 0 });
  const [operation, setOperation] = useState("add");

  const firstInputElement = (event) => {
    setEnteredNumbers((previousNumber) => {
      return {
        first: +event.target.value,
        second: previousNumber.second,
      };
    });
  };

  const secondInputElement = (event) => {
    setEnteredNumbers((previousNumber) => {
      return {
        first: previousNumber.first,
        second: +event.target.value,
      };
    });
  };

  const handleOperation = (event) => {
    setOperation(event.target.value);
  };

  let result;

  if (operation === "add") {
    result = enteredNumber.first + enteredNumber.second;
  } else if (operation === "subtract") {
    result = enteredNumber.first - enteredNumber.second;
  } else if (operation === "multiply") {
    result = enteredNumber.first * enteredNumber.second;
  } else if (operation === "divide") {
    result =
      enteredNumber.second !== 0
        ? enteredNumber.first / enteredNumber.second
        : "Cannot divide by zero";
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <input
        type="number"
        onChange={firstInputElement}
        style={{
          padding: "10px",
          border: "2px solid #ccc",
          borderRadius: "5px",
          fontSize: "16px",
        }}
      />

      <select
        value={operation}
        onChange={handleOperation}
        style={{
          padding: "10px",
          border: "2px solid #ccc",
          borderRadius: "5px",
          fontSize: "16px",
        }}
      >
        <option value="multiply">*</option>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="divide">/</option>
      </select>

      <input
        type="number"
        onChange={secondInputElement}
        style={{
          padding: "10px",
          border: "2px solid #ccc",
          borderRadius: "5px",
          fontSize: "16px",
        }}
      />

      <div
        style={{
          padding: "10px 20px",
          border: "2px solid #4CAF50",
          borderRadius: "5px",
          backgroundColor: "#f0f0f0",
          fontSize: "16px",
          fontWeight: "bold",
          minWidth: "80px",
          textAlign: "center",
          color: "#333", // Add this line for dark text
        }}
      >
        {result}
      </div>
    </div>
  );
};

export default Calculation;
