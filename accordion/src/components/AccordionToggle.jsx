import { useAccordion, useAccordionItem } from "../context/AccordionContext"

const AccordionToggle = ({ children }) => {
  const { handlePanelClick } = useAccordion();
  const { id } = useAccordionItem();
  return (
    <button
      style={{
        width: "100%",
        height: "30px",
        border: "1px solid #ebebeb",
        textAlign: "left",
        padding: "0px 20px"
      }}
      onClick={() => handlePanelClick(id)}
    >
      { children }
    </button>
  )
}

export default AccordionToggle
