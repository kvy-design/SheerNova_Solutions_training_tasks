
import React, { useState } from "react";

export default function SortableList() {
  const [items, setItems] = useState([
    "Kavya",
    "Vivek",
    "Anvi",
    "Shrey",
  ]);

  function moveUp(index) {
    if (index === 0) return;

    const newItems = [...items];

    [newItems[index - 1], newItems[index]] = [
      newItems[index],
      newItems[index - 1],
    ];

    setItems(newItems);
  }

  function moveDown(index) {
    if (index === items.length - 1) return;

    const newItems = [...items];

    [newItems[index], newItems[index + 1]] = [
      newItems[index + 1],
      newItems[index],
    ];

    setItems(newItems);
  }

  function deleteItem(index) {
    setItems(items.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h2>11. Build a SortableList — array of items with move up/down/delete buttons</h2>

      {items.map((item, index) => (
        <div key={item}>
          {item}

          <button onClick={() => moveUp(index)}>
            up
          </button>

          <button onClick={() => moveDown(index)}>
            down
          </button>

          <button onClick={() => deleteItem(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
