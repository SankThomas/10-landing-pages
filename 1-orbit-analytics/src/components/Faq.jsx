import { Plus } from "lucide-react";
import { Minus } from "lucide-react";
import { useState } from "react";

export default function Faq({ title, copy }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button onClick={() => setOpen(!open)}>
        <span className="text-lg">{title}</span>
        {open ? <Minus size={15} /> : <Plus size={15} />}
      </button>
      {open && <p>{copy}</p>}
    </div>
  );
}
