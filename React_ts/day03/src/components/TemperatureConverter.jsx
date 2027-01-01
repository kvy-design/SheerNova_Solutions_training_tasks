
import React, { useState } from "react";

export default function TemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  function changeCelsius(e) {
    const value = e.target.value;

    setCelsius(value);

    if (value === "") {
      setFahrenheit("");
    } else {
      setFahrenheit((value * 9) / 5 + 32);
    }
  }

  function changeFahrenheit(e) {
    const value = e.target.value;

    setFahrenheit(value);

    if (value === "") {
      setCelsius("");
    } else {
      setCelsius(((value - 32) * 5) / 9);
    }
  }

  return (
    <div>
      <h2>Ex 8 : Create a TemperatureConverter — Celsius ↔︎ Fahrenheit bidirectional (lifting state)</h2>

      <input
        type="number"
        placeholder="Celsius"
        value={celsius}
        onChange={changeCelsius}
      />

      <input
        type="number"
        placeholder="Fahrenheit"
        value={fahrenheit}
        onChange={changeFahrenheit}
      />
    </div>
  );
}
