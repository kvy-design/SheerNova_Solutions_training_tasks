
import React, { useState } from "react";

export default function TagInput() {
  const [input, setInput] = useState("");
  const [tags, setTags] = useState([]);

  function addTag(e) {
    if (e.key === "Enter") {
      e.preventDefault();

      const tag = input.trim();

      if (tag && !tags.includes(tag)) {
        setTags([...tags, tag]);
      }

      setInput("");
    }
  }

  function removeTag(tagToRemove) {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  }

  return (
    <div>
      <h2>Tags</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={addTag}
        placeholder="Type and press Enter"
      />

      <div>
        {tags.map((tag) => (
          <span key={tag}>
            {tag}{" "}
            <button onClick={() => removeTag(tag)}>
              X
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
