import React from "react";
import useToggle from "./useToggole";

export default function TestToggle() {
  const { value, on, off, toggle } = useToggle();
  return (
    <div className="p-4">
      <p className="font-semibold mb-2">Status: {value ? "on" : "off"}</p>

      <button
        onClick={toggle}
        className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
      >
        Toggle
      </button>

      <button
        onClick={on}
        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
      >
        ON
      </button>

      <button onClick={off} className="bg-red-500 text-white px-3 py-1 rounded">
        OFF
      </button>
    </div>
  );
}
