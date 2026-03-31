"use client";

import { ChevronDown } from "lucide-react";
import { usePostHog } from "posthog-js/react";

interface FaqProps {
  id: string;
  question: string;
  answer: string;
}

interface FaqSectionProps {
  faqs: FaqProps[];
}

export default function FaqSection({ faqs }: FaqSectionProps) {
  const posthog = usePostHog();

  if (!faqs || faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-10 md:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-color3"></div>
            <span className="text-color3 font-bold tracking-widest text-xs sm:text-sm uppercase">Answers</span>
            <div className="h-px w-8 bg-color3"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Frequently Asked <span className="text-color3">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.id}
              className="group border border-slate-200 rounded-2xl bg-white shadow-sm hover:border-color3/50 transition-colors [&_summary::-webkit-details-marker]:hidden"
              onToggle={(e) => {
                if ((e.target as HTMLDetailsElement).open) {
                  posthog.capture('faq_opened', { question: faq.question });
                }
              }}
            >
              <summary className="flex cursor-pointer select-none items-center justify-between gap-4 p-5 sm:p-6 lg:p-8 outline-none focus-visible:ring-2 focus-visible:ring-color3 focus-visible:ring-offset-2 rounded-2xl">
                <h3 className="text-base sm:text-lg font-bold text-slate-800 pr-4">
                  {faq.question}
                </h3>
                <span className="relative ml-1.5 flex h-8 w-8 shrink-0 items-center justify-center bg-color3/10 rounded-full text-color3 group-open:bg-color3 group-open:text-white transition-colors duration-300">
                  <ChevronDown className="h-5 w-5 transform group-open:rotate-180 transition-transform duration-300" />
                </span>
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8 text-slate-600 text-sm sm:text-base leading-relaxed animate-in slide-in-from-top-2 fade-in duration-200 ease-out whitespace-pre-wrap">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
