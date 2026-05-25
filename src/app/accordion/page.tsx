import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
function accordPage() {
    return (
        <div className="justify-center flex items-center h-full">
            <main className="w-125 p-4">
                <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-white text-2xl hover:cursor-pointer border-red-400">Is it accessible?</AccordionTrigger>
                        <AccordionContent className="text-white text-xl">Yes, it is accessible, hehhe</AccordionContent>
                    </AccordionItem>
                </Accordion>
            </main>
        </div>    )
}

export default accordPage;