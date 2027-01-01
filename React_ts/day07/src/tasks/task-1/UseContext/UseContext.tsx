import React, { useContext } from "react";
import { ThemeSwitcher } from "../Context/ThemeContext";

export default function UseContext() {
  const themeProvider = useContext(ThemeSwitcher);
  if (!themeProvider)
    return <div>context must be inside the parent container</div>;
  const { theme, themeToggole } = themeProvider;
  return (
    <div
      className={`border-3 m-5 w-100 border-green-400 p-8 ${theme === "dark" ? "bg-black text-white" : ""}`}
    >
      <div className={`font-semibold text-green-400 text-4xl`}>
        Theme switcher
      </div>
      <button
        className={`px-3 py-2 mt-3 rounded-sm bg-green-600 text-white`}
        onClick={themeToggole}
      >
        {" "}
        Change Theme
      </button>
    </div>
  );
}
