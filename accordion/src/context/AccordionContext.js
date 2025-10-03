import React, { createContext, useContext } from "react";

export const AccordionContext = React.createContext(null)
export const AccordionItemContext = React.createContext(null)

export function useAccordion() {
  const context = useContext(AccordionContext);
  if(context === undefined) {
    throw new Error("useAccordion must be used within <Accordion></Accordion>")
  }

  return context;
}

export function useAccordionItem() {
  const context = useContext(AccordionItemContext);
  if(context === undefined) {
    throw new Error("useAccordion must be used within <AccordionItem></AccordionItem>")
  }

  return context;
}