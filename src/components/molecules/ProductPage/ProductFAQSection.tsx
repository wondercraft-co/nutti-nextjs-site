"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import type { ProductFAQ } from "./types";

interface ProductFAQSectionProps {
  faqs: ProductFAQ[];
}

export default function ProductFAQSection({ faqs }: ProductFAQSectionProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-20 md:py-28" id="preguntas-frecuentes">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container max-w-4xl px-5">
        <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-b-red-dark text-center mb-16">
          Preguntas frecuentes
        </h2>

        <Accordion.Root type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <Accordion.Item
              key={index}
              value={`faq-${index}`}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="w-full flex items-center justify-between px-6 py-5 text-left text-b-red-dark font-semibold text-lg hover:bg-b-back/50 transition-colors group">
                  <span>{faq.question}</span>
                  <ChevronDownIcon className="w-5 h-5 text-b-red-dark/40 flex-shrink-0 ml-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                <div className="px-6 pb-5 text-b-red-dark/70 leading-relaxed">
                  {faq.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
