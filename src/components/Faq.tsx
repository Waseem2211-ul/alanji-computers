import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/initialData';

interface FaqProps {
  onScrollToSection?: (sectionId: string) => void;
}

export default function Faq({ onScrollToSection }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Help Desk</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Accordions Stack */}
        <div className="space-y-3" id="faq-accordions-stack">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-none border border-gray-800 bg-brand-panel overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-box transition-colors focus:outline-none cursor-pointer"
                  id={`faq-btn-trigger-${idx}`}
                >
                  <span className="flex items-center gap-2.5 font-sans">
                    <HelpCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-cyan-400' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-400 leading-relaxed border-t border-gray-800 bg-brand-box">
                    <p className="max-w-3xl">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Help line */}
        <div className="mt-12 text-center rounded-none bg-brand-panel border border-gray-800 p-4">
          <p className="text-xs text-gray-400 font-sans">
            Have an unlisted query regarding bulk business discounts or site specifications?
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection?.('contact');
              }}
              className="text-cyan-400 font-bold ml-1 hover:underline cursor-pointer"
            >
              Drop us a line directly
            </a> or chat with our live assistant!
          </p>
        </div>

      </div>
    </section>
  );
}
