import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <Link to={'/onboarding/step-1'}>
        <button className="bg-black text-white p-2 m-2">Register</button>
      </Link>
    </div>
  );
}
