import React from "react";
import { useNavigate } from "react-router-dom";

export default function Step4() {
  const navigate = useNavigate();

  function handleHome() {
    navigate("/onboarding/step-1");
  }
  return (
    <div>
      <h1>Congrats, your info is saved!!</h1>
      <button onClick={handleHome} className="bg-black text-white p-2 m-2">
        Again Register
      </button>
    </div>
  );
}
