'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import {
  ALL_CALCULATOR_ITEMS,
  MORE_TOOLS_ITEMS,
  SEARCH_INDEX,
} from '@/data/searchIndex';

const CALC_GROUPS = [
  'Hours & Timesheets',
  'Overtime & Pay',
  'Breaks & Time Clock',
  'Payroll & Time Off',
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'calculators' | 'more' | null>(null);
  const [mobileCalcOpen, setMobileCalcOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isDark, setIsDark] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync initial theme state on client mount
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  // Close dropdowns / search on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenDropdown(null);
        setSearchOpen(true);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 10);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('tsc_theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.slice(0, 8);
    }
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur border-b border-[#E2E8F0] dark:border-[#1E293B] shadow-xs no-print"
      >
        <div className="max-w-7xl mx-auto px-1 min-[640px]:px-6 h-16 flex items-center justify-between gap-0.5 min-[768px]:gap-4">
          {/* 1. Left: Logo + Site Name */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center shrink-0 min-h-[44px]"
            aria-label="TimeSheet Calculator Home"
          >
            <BrandLogo compactOnMobile />
          </Link>

          {/* 2. Center Menu (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden min-[1280px]:flex items-center gap-1.5"
          >
            {/* Calculators Dropdown (opens on hover on desktop + click/keyboard) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('calculators')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'calculators'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((v) => (v === 'calculators' ? null : 'calculators'))
                }
                className={`inline-flex items-center gap-1.5 px-3.5 h-11 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer ${
                  openDropdown === 'calculators'
                    ? 'bg-[#E6F4F5] dark:bg-[#13333A] text-[#0E7C86] dark:text-[#2DD4BF]'
                    : 'text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]'
                }`}
              >
                <span>Calculators</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-150 ${
                    openDropdown === 'calculators' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {openDropdown === 'calculators' && (
                <div className="absolute left-0 top-full pt-2">
                  <div
                    role="menu"
                    aria-label="All calculators menu"
                    className="w-[660px] rounded-2xl bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] shadow-xl p-5 grid grid-cols-2 gap-5"
                  >
                  {CALC_GROUPS.map((group) => (
                    <div key={group}>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0E7C86] dark:text-[#2DD4BF] mb-2 px-2">
                        {group}
                      </p>
                      <ul className="space-y-0.5">
                        {ALL_CALCULATOR_ITEMS.filter((i) => i.group === group).map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              role="menuitem"
                              onClick={closeAll}
                              className="block px-2 py-1.5 rounded-lg text-[14px] font-medium text-[#0B2A4A] dark:text-slate-100 hover:bg-[#E6F4F5] dark:hover:bg-[#0F172A] hover:text-[#0E7C86] dark:hover:text-[#2DD4BF] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-2 pt-3 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between">
                    <span className="text-xs text-[#475569] dark:text-slate-300">
                      All 19 calculators run free in your browser.
                    </span>
                    <Link
                      href="/calculators/"
                      onClick={closeAll}
                      className="text-sm font-semibold text-[#0E7C86] dark:text-[#2DD4BF] hover:underline"
                    >
                      View all calculators &rarr;
                    </Link>
                  </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/time-card-calculator/"
              onClick={closeAll}
              className="inline-flex items-center whitespace-nowrap px-3.5 h-11 rounded-lg text-[15px] font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B] transition-colors"
            >
              Time Card
            </Link>

            <Link
              href="/overtime-calculator/"
              onClick={closeAll}
              className="inline-flex items-center whitespace-nowrap px-3.5 h-11 rounded-lg text-[15px] font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B] transition-colors"
            >
              Overtime
            </Link>

            {/* More Tools Dropdown (opens on hover on desktop + click/keyboard) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('more')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'more'}
                aria-haspopup="menu"
                onClick={() => setOpenDropdown((v) => (v === 'more' ? null : 'more'))}
                className={`inline-flex items-center whitespace-nowrap gap-1.5 px-3.5 h-11 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer ${
                  openDropdown === 'more'
                    ? 'bg-[#E6F4F5] dark:bg-[#13333A] text-[#0E7C86] dark:text-[#2DD4BF]'
                    : 'text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]'
                }`}
              >
                <span>More Tools</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-150 ${
                    openDropdown === 'more' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {openDropdown === 'more' && (
                <div className="absolute right-0 top-full pt-2">
                  <div
                    role="menu"
                    aria-label="More tools menu"
                    className="w-72 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] shadow-xl p-3"
                  >
                  <ul className="space-y-0.5">
                    {MORE_TOOLS_ITEMS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          role="menuitem"
                          onClick={closeAll}
                          className="block px-3 py-2 rounded-lg text-[14px] font-medium text-[#0B2A4A] dark:text-slate-100 hover:bg-[#E6F4F5] dark:hover:bg-[#0F172A] hover:text-[#0E7C86] dark:hover:text-[#2DD4BF] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 pt-2 border-t border-[#E2E8F0] dark:border-[#334155]">
                    <Link
                      href="/calculators/"
                      onClick={closeAll}
                      className="block px-3 py-1.5 text-sm font-semibold text-[#0E7C86] dark:text-[#2DD4BF] hover:underline"
                    >
                      All Calculators Hub &rarr;
                    </Link>
                  </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/blog/"
              onClick={closeAll}
              className="inline-flex items-center whitespace-nowrap px-3.5 h-11 rounded-lg text-[15px] font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B] transition-colors"
            >
              Blog
            </Link>
          </nav>

          {/* 3. Right: Search + Dark/Light Toggle + Mobile Hamburger */}
          <div className="flex items-center gap-0 min-[768px]:gap-2 shrink-0">
            {/* Search button (compact bar on desktop, icon on small mobile) */}
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setSearchOpen(true);
              }}
              aria-label="Search calculators and guides"
              className="group inline-flex items-center justify-center w-11 min-[768px]:w-52 h-11 rounded-lg text-[#475569] dark:text-slate-300"
            >
              <span className="inline-flex items-center justify-center gap-2 w-10 h-10 min-[768px]:w-52 min-[768px]:h-11 px-0 min-[768px]:px-3.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F6F9FC] dark:bg-[#1E293B] group-hover:border-[#0E7C86] dark:group-hover:border-[#2DD4BF] transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-4 h-4 min-[768px]:w-[18px] min-[768px]:h-[18px] shrink-0"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <span className="hidden min-[768px]:inline text-sm truncate">Search tools...</span>
              </span>
            </button>

            {/* Theme Toggle (Sun / Moon) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="group inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B2A4A] dark:text-[#F2A007]"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 min-[768px]:w-11 min-[768px]:h-11 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F6F9FC] dark:bg-[#1E293B] group-hover:bg-[#EEF3F8] dark:group-hover:bg-[#334155] transition-colors">
                {isDark ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-[18px] h-[18px] min-[768px]:w-5 min-[768px]:h-5"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
                ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-[18px] h-[18px] min-[768px]:w-5 min-[768px]:h-5"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                )}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="group min-[1280px]:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B2A4A] dark:text-slate-100"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="inline-flex items-center justify-center w-10 h-10 min-[768px]:w-11 min-[768px]:h-11 rounded-lg border border-[#CBD5E1] dark:border-[#334155] group-hover:bg-[#EEF3F8] dark:group-hover:bg-[#1E293B]">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
                className="w-5 h-5 min-[768px]:w-[22px] min-[768px]:h-[22px]"
              >
                {mobileOpen ? (
                  <path d="M6 6L18 18M6 18L18 6" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
              </span>
            </button>
          </div>
        </div>

        {/* 5. Mobile Drawer Menu */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="min-[1280px]:hidden border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0B1220] px-4 py-3 max-h-[80vh] overflow-y-auto space-y-1.5"
          >
            {/* Mobile quick search trigger */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="w-full h-11 px-3.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F6F9FC] dark:bg-[#1E293B] text-left text-sm text-[#475569] dark:text-slate-300 flex items-center gap-2 mb-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              Search calculators &amp; guides...
            </button>

            {/* Calculators Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileCalcOpen}
                onClick={() => setMobileCalcOpen((v) => !v)}
                className="w-full flex items-center justify-between px-3 min-h-[44px] rounded-lg text-base font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]"
              >
                <span>Calculators (All 19)</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className={`transition-transform ${mobileCalcOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {mobileCalcOpen && (
                <ul className="pl-3 mt-1 space-y-0.5 border-l-2 border-[#0E7C86]/30 ml-3">
                  {ALL_CALCULATOR_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#334155] dark:text-slate-200 hover:bg-[#E6F4F5] dark:hover:bg-[#1E293B]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href="/time-card-calculator/"
              onClick={closeAll}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]"
            >
              Time Card
            </Link>

            <Link
              href="/overtime-calculator/"
              onClick={closeAll}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]"
            >
              Overtime
            </Link>

            {/* More Tools Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileMoreOpen}
                onClick={() => setMobileMoreOpen((v) => !v)}
                className="w-full flex items-center justify-between px-3 min-h-[44px] rounded-lg text-base font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]"
              >
                <span>More Tools</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className={`transition-transform ${mobileMoreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {mobileMoreOpen && (
                <ul className="pl-3 mt-1 space-y-0.5 border-l-2 border-[#0E7C86]/30 ml-3">
                  {MORE_TOOLS_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#334155] dark:text-slate-200 hover:bg-[#E6F4F5] dark:hover:bg-[#1E293B]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href="/blog/"
              onClick={closeAll}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-semibold text-[#0B2A4A] dark:text-slate-100 hover:bg-[#EEF3F8] dark:hover:bg-[#1E293B]"
            >
              Blog
            </Link>

            <div className="pt-2 mt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <button
                type="button"
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-3 min-h-[44px] rounded-lg text-sm font-semibold text-[#0B2A4A] dark:text-slate-100 bg-[#F6F9FC] dark:bg-[#1E293B]"
              >
                <span>Appearance</span>
                <span className="text-[#0E7C86] dark:text-[#F2A007]">
                  {isDark ? 'Dark mode' : 'Light mode'}
                </span>
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Lightweight Client-Side Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search calculators and guides"
          className="fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4 no-print"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 border-b border-[#E2E8F0] dark:border-[#334155]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-[#475569] dark:text-slate-300 shrink-0" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search calculators or blog guides (e.g. overtime, lunch, Excel)..."
                aria-label="Search query"
                className="w-full h-14 bg-transparent text-[#0F172A] dark:text-white placeholder:text-[#64748B] focus:outline-none text-base"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="px-2.5 py-1 rounded-md text-xs font-semibold text-[#475569] dark:text-slate-300 bg-[#EEF3F8] dark:bg-[#0F172A] min-h-[36px]"
              >
                Esc
              </button>
            </div>

            <ul className="max-h-[60vh] overflow-y-auto p-2 space-y-0.5">
              {results.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-[#475569] dark:text-slate-300">
                  No calculators or guides matched &ldquo;{query}&rdquo;.
                </li>
              ) : (
                results.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#E6F4F5] dark:hover:bg-[#0F172A] transition-colors min-h-[44px]"
                    >
                      <span className="text-sm font-semibold text-[#0B2A4A] dark:text-slate-100">
                        {item.title}
                      </span>
                      <span
                        className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          item.type === 'Calculator'
                            ? 'bg-[#E6F4F5] dark:bg-[#13333A] text-[#0E7C86] dark:text-[#2DD4BF]'
                            : 'bg-[#FEF5E3] dark:bg-[#422006] text-[#92400E] dark:text-[#FBBF24]'
                        }`}
                      >
                        {item.type}
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
