import React, { useState } from "react";
import { useBlocker } from "react-router-dom";

export default function SaveForm() {
  const [title, setTitle] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const blockker = useBlocker(isDirty);

  function handleSave() {
    console.log("saved");
    setIsDirty(false);
  }

  function handleSetTitle(e: React.ChangeEvent<HTMLInputElement>) {
    e.preventDefault();
    setTitle(e.target.value);
    setIsDirty(true);
  }
  return (
    <div>
      <form onSubmit={handleSave}>
        <input
          className="border rounded-sm my-2 p-2 block"
          type="text"
          onChange={handleSetTitle}
          placeholder="Type title name"
        />

        <button
          type="submit"
          className="bg-black text-white p-2 rounded"
        >
          Save
        </button>
        {blockker.state === "blocked" && (
          <div>
            <h2>Unsaved Changes</h2>

            <p>You have unsaved changes. Are you sure you want to leave?</p>
            <button
              className="border rounded-sm bg-gray-200 text-white p-3 m-2"
              onClick={() => blockker.reset()}
            >
              Stay
            </button>
            <button
              className="bg-black text-white p-3 m-2"
              onClick={() => blockker.proceed()}
            >
              Close
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
