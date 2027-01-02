'use client';

import { useState } from 'react';

export function EmbedWidgetSnippet({
  title,
  path,
}: {
  title: string;
  path: string;
}) {
  const [status, setStatus] = useState('');
  const url = `https://timesheetcalculator.site${path}`;
  const snippet = `<iframe src="${url}" title="${title}" width="100%" height="900" loading="lazy" style="border:0" referrerpolicy="strict-origin-when-cross-origin"></iframe>\n<p><a href="https://timesheetcalculator.site/" rel="noopener">TimeSheet Calculator</a></p>`;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setStatus('Embed code copied.');
    } catch {
      setStatus('Could not copy automatically. Select and copy the code above.');
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 pb-6">
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-4 dark:border-[#334155] dark:bg-[#1E293B]">
        <h2 className="text-base font-bold text-[#0B2A4A] dark:text-white">Embed this calculator</h2>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">
          Copy this iframe code to display the calculator on your website. Keep the attribution link with the widget.
        </p>
        <textarea
          aria-label={`${title} embed code`}
          readOnly
          value={snippet}
          className="mt-3 min-h-24 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs text-[#0F172A] dark:border-[#475569] dark:bg-[#0F172A] dark:text-slate-100"
        />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copySnippet}
            className="min-h-11 rounded-lg bg-[#0E7C86] px-4 text-sm font-semibold text-white hover:bg-[#0B656D]"
          >
            Copy iframe code
          </button>
          <a className="text-sm font-semibold text-[#0E7C86] underline dark:text-[#2DD4BF]" href={url}>
            Preview embedded calculator
          </a>
          {status && <p role="status" className="text-sm text-[#334155] dark:text-slate-200">{status}</p>}
        </div>
      </div>
    </section>
  );
}
