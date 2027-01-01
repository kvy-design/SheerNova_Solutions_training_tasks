
import React, { useState } from "react";

export default function DarkMode() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : "light"}  style={{
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black",
        minHeight: "100vh",
        padding: "30px",
      }}>
      <h2>Dark Mode</h2>

      <p>This is my website.</p>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}