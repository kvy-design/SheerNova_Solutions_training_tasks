import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Step2() {
  const navigate = useNavigate();
  const [age, setAge] = useState(localStorage.getItem("age") || "");
  function handleNext() {
    localStorage.setItem("age", age);
    navigate("/onboarding/step-3");
  }
  function handlePrevious() {
    navigate("/onboarding/step-1");
  }
  return (
    <div>
      <h1>Step-2</h1>
      <input
        value={age}
        type="number"
        onChange={(e) => setAge(e.target.value)}
        className="border p-2 m-2"
      />
      <br />
      <button onClick={handlePrevious} className="bg-black text-white p-2 m-2">
        Previous
      </button>
      <button onClick={handleNext} className="bg-black text-white p-2 m-2">
        next
      </button>
    </div>
  );
}
