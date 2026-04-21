import { useState } from "react";
import AccordionItem from "./AccordionItem";

export default function Accordion({ data }) {
  const [curOpen, setCurOpen] = useState(null);

  return (
    <div className="accordion">
      {data.map((el, i) => (
        <AccordionItem 
          curOpen={curOpen} 
          onOpen={setCurOpen} 
          title={el.title}
          num={i} 
          key={i}>
            {el.text}
        </AccordionItem>))}
    </div>
  );
}
