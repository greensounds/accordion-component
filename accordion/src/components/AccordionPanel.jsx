import React from 'react'
import { useAccordion, useAccordionItem } from '../context/AccordionContext';

const AccordionPanel = ({ children }) => {
  const { id } = useAccordionItem();
  const { activePanel } = useAccordion();
  if(id !== activePanel) return null;

  return (
    <div
      style={{
        border: "1px solid #ebebeb",
        textAlign: "left",
        padding: "20px"
      }}
    >
      { children }
    </div>
  )
}

export default AccordionPanel
