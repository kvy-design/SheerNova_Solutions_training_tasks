import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function ComponentA() {
  const { value, updateValue } = useLocalStorage("username", "Guest");
  return (
    <div className="border-2 p-7">
      <h1 className="text-4xl font-bold m-4">Component A</h1>
      <p>Name : {value}</p>
      <button
        className="border my-4 border-white rounded-sm bg-yellow-200 p-2 px-2 hover:border-black"
        onClick={() => updateValue("kavya")}
      >
        Change Name
      </button>
    </div>
  );
}
