import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-5">
      <p className="text-sm font-bold uppercase tracking-wider text-[#0E7C86]">404 — Page Not Found</p>
      <h1 className="text-3xl font-extrabold text-[#0B2A4A]">We couldn&apos;t find that page</h1>
      <p className="text-[#334155]">
        The page may have moved or the URL was typed incorrectly. Jump straight into one of our free calculators below:
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href="/" className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0B2A4A] text-white hover:bg-[#0E7C86]">
          Time Sheet Calculator
        </Link>
        <Link href="/overtime-calculator/" className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#CBD5E1] dark:border-[#475569] bg-white dark:bg-[#1E293B] text-[#0B2A4A] dark:text-white hover:bg-[#EEF3F8] dark:hover:bg-[#334155]">
          Overtime Calculator
        </Link>
        <Link href="/clock-out-calculator/" className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#CBD5E1] dark:border-[#475569] bg-white dark:bg-[#1E293B] text-[#0B2A4A] dark:text-white hover:bg-[#EEF3F8] dark:hover:bg-[#334155]">
          Clock Out Calculator
        </Link>
        <Link href="/calculators/" className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#CBD5E1] dark:border-[#475569] bg-white dark:bg-[#1E293B] text-[#0B2A4A] dark:text-white hover:bg-[#EEF3F8] dark:hover:bg-[#334155]">
          All 19 Calculators
        </Link>
      </div>
    </div>
  );
}
