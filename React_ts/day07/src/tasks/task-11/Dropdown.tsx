import { useRef, useState } from "react";
import useClickOutside from "./useClickOutside";

export default function Dropdown() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref} className="p-4">
      <button className="bg-black p-2 px-2 text-white rounded-sm" onClick={() => setOpen(!open)}>
        Toggle Dropdown
      </button>

      {open && (
        <div className="border p-3 mt-2">
          Dropdown Content
        </div>
      )}
    </div>
  );
}