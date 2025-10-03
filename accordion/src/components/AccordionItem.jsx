import React from "react"
import { AccordionItemContext } from "../context/AccordionContext"
import AccordionToggle from "./AccordionToggle"

const AccordionItem = ({ children, id }) => {
  const value = {
    id
  }
  return (
    <AccordionItemContext.Provider value={value}>
      { children }
    </AccordionItemContext.Provider>
  )
}

export default AccordionItem
