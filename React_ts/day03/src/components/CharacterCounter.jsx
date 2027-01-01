
import React, { useState } from "react";

export default function CharacterCounter() {
  const [text, setText] = useState("");

  const limit = 100;
  const remaining = limit - text.length;

  return (
    <div>
      <h2>Character Counter</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        
      />

      <p style={{
        color : remaining < 0 ? 'red' : 'green'
      }}>
        {remaining >= 0
          ? `${remaining} characters remaining`
          : `${Math.abs(remaining)} characters exceeded`}
      </p>
    </div>
  );
}
