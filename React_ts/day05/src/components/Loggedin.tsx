import React from "react";
import { Navigate } from "react-router-dom";

export default function Loggedin() {
  const loggedin = false;

  if (!loggedin) return <Navigate to="/login" />;
  return (
    <div>
      <h1>Welcome to dashboard</h1>
    </div>
  );
}
