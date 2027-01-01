import React from "react";
import { useNavigate } from "react-router-dom";

export default function Step3() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name") || "";
  const age = localStorage.getItem("age") || "";
  function handlePrevious() {
    navigate("/onboarding/step-2");
  }
  function handleNext() {
    navigate("/onboarding/step-4");
  }
  return (
    <div>
      <h1>Step-3</h1>
      <p>your name : {name}</p>
      <p>Your age : {age}</p>
      <button onClick={handlePrevious} className="bg-black text-white p-2 m-2">
        Previous
      </button>
      <button onClick={handleNext} className="bg-black text-white p-2 m-2">
        save
      </button>
    </div>
  );
}
