import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    id: "item-1",
    question: "What are your shipping options?",
    answer:
      "We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.",
  },

  {
    id: "item-2",
    question: "What is your return policy?",
    answer:
      "Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.",
  },

  {
    id: "item-3",
    question: "How can I contact customer support?",
    answer:
      "Reach us via email, live chat, or phone. We respond within 24 hours during business days.",
  },
];

export default function Page() {
  return (
    <Accordion type="multiple" className="w-full">
      {items.map((item) => (
        <AccordionItem value={item.id} key={item.id}>
          <AccordionTrigger className="hover:cursor-pointer">
            {item.question}
          </AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
