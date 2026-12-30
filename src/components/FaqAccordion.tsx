'use client';

import React, { useState } from 'react';
import type { FaqItem } from '@/lib/schema';

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-xl bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] card-elevated overflow-hidden"
          >
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left font-bold text-[#0B2A4A] dark:text-white text-base hover:bg-[#F6F9FC] dark:hover:bg-[#162033] transition-colors cursor-pointer min-h-[48px]"
              >
                <span>{faq.question}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`shrink-0 text-[#0E7C86] dark:text-[#2DD4BF] transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </h3>
            <div
              className={
                isOpen
                  ? 'px-4 pb-4 pt-1 text-sm text-[#334155] dark:text-slate-200 leading-relaxed border-t border-[#E2E8F0] dark:border-[#334155]'
                  : 'hidden'
              }
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
