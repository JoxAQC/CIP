import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { guideContents } from "@/lib/data";
import { Users, Trees, HeartPulse } from "lucide-react";

const sections = [
  {
    id: "culture",
    title: "Cultura y Tradiciones",
    icon: Users,
    content: guideContents.culture,
  },
  {
    id: "floraFauna",
    title: "Flora y Fauna Endémica",
    icon: Trees,
    content: guideContents.floraFauna,
  },
  {
    id: "services",
    title: "Servicios Esenciales",
    icon: HeartPulse,
    content: guideContents.services,
  },
];

export default function GuidePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline text-primary">
          Guía Local de Puno
        </h1>
        <p className="text-muted-foreground mt-2">
          Conoce más sobre el maravilloso entorno que estás explorando.
        </p>
      </header>

      <div className="max-w-4xl mx-auto">
        {sections.map((section) => (
          <div key={section.id} className="mb-6">
            <h2 className="flex items-center gap-3 text-2xl font-semibold font-headline mb-4">
              <section.icon className="h-7 w-7 text-accent" />
              {section.title}
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {section.content.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${section.id}-${index}`}
                >
                  <AccordionTrigger className="text-left font-semibold">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
