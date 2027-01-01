import React, { useState } from "react";
import useDebounce from "../hook/useDeBounce";

export default function TestHook() {
  const [value, setValue] = useState("");
  const debounceValue = useDebounce(value, 500);

  return (
    <div className="p-4">
      <h2 className="font-semibold text-lg mb-2">Debounce Example</h2>

      <input
        className="border border-gray-400 rounded-md p-2 outline-none focus:border-blue-500"
        type="text"
        placeholder="Type something..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <p className="mt-3">Original value: {value}</p>
      <p className="mt-1 text-blue-600">
        Debounced value: {debounceValue}
      </p>
    </div>
  );
}