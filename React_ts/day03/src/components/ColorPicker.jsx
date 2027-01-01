import { useState } from "react";
import React from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("#ff0000");
  const colors = {
    "#ff0000": "Red",
    "#00ff00": "Green",
    "#0000ff": "Blue",
    "#ffff00": "Yellow",
    "#000000": "Black",
    "#ffffff": "White",
    "#ffa500": "Orange",
    "#800080": "Purple",
    "#ffc0cb": "Pink",
  };

  const colorName = colors[color.trim().toLowerCase()] || 'unknown Color'
  return (
    <div>
      <h1>
        Ex 5 : Build a ColorPicker — text input for hex, preview box, color name
        display
      </h1>
      <input type="text" name="color" value={color} onChange={(e)=>setColor(e.target.value)}/>
    <div style={{
        color : 'black',
        backgroundColor : color,
        width : 100,
        height : 100,
    }}>
    </div>
        <p>Color name : {colorName}</p>
    </div>
  );
}
