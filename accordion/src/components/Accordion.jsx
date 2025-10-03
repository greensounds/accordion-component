import React, { useState } from 'react'
import { AccordionContext } from '../context/AccordionContext'

const Accordion = ({ children, defaultActivePanel, collapsible }) => {
  const [activePanel, setActivePanel] = useState(defaultActivePanel)
  const value = {
    activePanel,
    handlePanelClick: (id) => {
      let nextActivePanelId = id;
      if(collapsible && nextActivePanelId === activePanel) nextActivePanelId = null
      setActivePanel(nextActivePanelId);
    }
  }
  
  return (
    <AccordionContext.Provider value={value}>
      <div>
        {
          children
        }
      </div>
    </AccordionContext.Provider>
  )
}

export default Accordion
