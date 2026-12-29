export type AnalyticsEventName =
  | 'calculator_used'
  | 'print_timesheet'
  | 'download_csv'
  | 'copy_results';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires privacy-safe analytics events: only page_path, page_type, and calculator_id.
 * Never sends entered times, rates, names, or notes.
 */
export function trackCalculatorEvent(
  eventName: AnalyticsEventName,
  calculatorId: string,
  pageType: 'tool' | 'blog' | 'hub' = 'tool'
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', eventName, {
      page_path: window.location.pathname,
      page_type: pageType,
      calculator_id: calculatorId,
    });
  } catch {
    // Ignore analytics errors
  }
}
