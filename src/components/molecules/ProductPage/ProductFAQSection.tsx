import { Plus } from "lucide-react";
import type { ProductFAQ } from "./types";

interface ProductFAQSectionProps {
  faqs: ProductFAQ[];
}

// Native <details> keeps closed answers in the HTML for search engines
export default function ProductFAQSection({ faqs }: ProductFAQSectionProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="py-20 md:py-28" id="preguntas-frecuentes" aria-labelledby="faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container grid max-w-6xl gap-10 px-5 text-b-red-dark md:grid-cols-[1fr_1.6fr] md:gap-16">
        <h2 id="faq-title" className="font-display text-4xl md:text-5xl">
          Preguntas frecuentes
        </h2>
        <div className="divide-y divide-b-red-dark/15 border-y border-b-red-dark/15">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-b-red-dark [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus aria-hidden className="mt-1 size-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" />
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-b-red-dark/80">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
