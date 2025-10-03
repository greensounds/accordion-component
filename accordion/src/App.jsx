import Accordion from "./components/Accordion.jsx"
import AccordionItem from "./components/AccordionItem.jsx"
import AccordionPanel from "./components/AccordionPanel.jsx"
import AccordionToggle from "./components/AccordionToggle.jsx"

function App() {
  return (
    <>
      <Accordion defaultActivePanel="1" collapsible>
        <AccordionItem id="1">
          <AccordionToggle>Section 1</AccordionToggle>
          <AccordionPanel>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium sit, sapiente tenetur maxime quisquam, perferendis modi enim exercitationem nemo officiis aut saepe. Expedita sunt eligendi nihil aut, deserunt odio quos!</AccordionPanel>
        </AccordionItem>
        <AccordionItem id="2">
          <AccordionToggle>Section 2</AccordionToggle>
          <AccordionPanel>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium sit, sapiente tenetur maxime quisquam, perferendis modi enim exercitationem nemo officiis aut saepe. Expedita sunt eligendi nihil aut, deserunt odio quos!</AccordionPanel>
        </AccordionItem>
        <AccordionItem id="3">
          <AccordionToggle>Section 3</AccordionToggle>
          <AccordionPanel>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium sit, sapiente tenetur maxime quisquam, perferendis modi enim exercitationem nemo officiis aut saepe. Expedita sunt eligendi nihil aut, deserunt odio quos!</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </>
  )
}

export default App
