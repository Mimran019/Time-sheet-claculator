'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '/', label: 'Calculator' },
  { href: '/time-card-calculator/', label: 'Time Card' },
  { href: '/overtime-calculator/', label: 'Overtime' },
  { href: '/calculators/', label: 'More tools' },
  { href: '/blog/', label: 'Blog' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-[#E2E8F0] no-print">
      <div className="max-w-6xl mx-auto px-4 h-12 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0" aria-label="TimeSheet Calculator Home">
          <BrandLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-[#0B2A4A] hover:bg-[#E6F4F5] hover:text-[#0E7C86] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0B2A4A] hover:bg-[#EEF3F8]"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6L18 18M6 18L18 6" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-2 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-[#0B2A4A] hover:bg-[#E6F4F5] hover:text-[#0E7C86]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
