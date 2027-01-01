import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function ComponentB() {
  const { value } = useLocalStorage("username", "Guest");
  return (
    <div className="border-2 p-7 p-2">
      <h2 className="text-4xl font-bold m-4">Component B</h2>
      <p>Username: {value}</p>
    </div>
  );
}
