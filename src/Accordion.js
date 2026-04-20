import { useState } from "react";

export default function Accordion({ faq }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={isOpen ? "item open" : "item"}
      onClick={() => setIsOpen(!isOpen)}
    >
      <span className="number">01</span>
      <span className="title text">{faq.title}</span>
      <span className="icon">{isOpen ? "-" : "+"}</span>
      {isOpen && <p className="content-box">{faq.text}</p>}
    </div>
  );
}
