export interface NavToolItem {
  href: string;
  label: string;
  group: 'Hours & Timesheets' | 'Overtime & Pay' | 'Breaks & Time Clock' | 'Payroll & Time Off';
}

export interface SearchEntry {
  href: string;
  title: string;
  type: 'Calculator' | 'Guide';
  category: string;
}

export const ALL_CALCULATOR_ITEMS: NavToolItem[] = [
  // Hours & Timesheets
  { href: '/', label: 'Time Sheet Calculator', group: 'Hours & Timesheets' },
  { href: '/hours-worked-calculator/', label: 'Hours Worked Calculator', group: 'Hours & Timesheets' },
  { href: '/work-hours-calculator/', label: 'Work Hours Calculator', group: 'Hours & Timesheets' },
  { href: '/weekly-hours-calculator/', label: 'Weekly Hours Calculator', group: 'Hours & Timesheets' },
  { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet', group: 'Hours & Timesheets' },
  { href: '/hours-between-times/', label: 'Hours Between Times', group: 'Hours & Timesheets' },
  { href: '/how-many-hours-in-two-weeks/', label: 'Hours in Two Weeks', group: 'Hours & Timesheets' },
  { href: '/monthly-hours-calculator/', label: 'Monthly Hours Calculator', group: 'Hours & Timesheets' },
  { href: '/military-time-calculator/', label: 'Military Time Calculator', group: 'Hours & Timesheets' },
  // Overtime & Pay
  { href: '/overtime-calculator/', label: 'Overtime Calculator', group: 'Overtime & Pay' },
  { href: '/time-and-a-half-calculator/', label: 'Time and a Half Calculator', group: 'Overtime & Pay' },
  { href: '/clock-out-calculator/', label: 'Clock Out Calculator', group: 'Overtime & Pay' },
  // Breaks & Time Clock
  { href: '/timesheet-calculator-with-lunch/', label: 'Timesheet with Lunch', group: 'Breaks & Time Clock' },
  { href: '/30-minute-lunch-break-calculator/', label: '30-Minute Lunch Break', group: 'Breaks & Time Clock' },
  { href: '/time-clock-calculator/', label: 'Time Clock Calculator', group: 'Breaks & Time Clock' },
  { href: '/time-card-calculator/', label: 'Time Card Calculator', group: 'Breaks & Time Clock' },
  // Payroll & Time Off
  { href: '/decimal-hours-calculator/', label: 'Decimal Hours Calculator', group: 'Payroll & Time Off' },
  { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator', group: 'Payroll & Time Off' },
  { href: '/time-off-calculator/', label: 'Time Off (PTO) Calculator', group: 'Payroll & Time Off' },
];

export const MORE_TOOLS_ITEMS: NavToolItem[] = [
  { href: '/timesheet-calculator-with-lunch/', label: 'Timesheet with Lunch', group: 'Breaks & Time Clock' },
  { href: '/30-minute-lunch-break-calculator/', label: '30-Minute Lunch Break', group: 'Breaks & Time Clock' },
  { href: '/time-clock-calculator/', label: 'Time Clock Calculator', group: 'Breaks & Time Clock' },
  { href: '/time-and-a-half-calculator/', label: 'Time and a Half Calculator', group: 'Overtime & Pay' },
  { href: '/clock-out-calculator/', label: 'Clock Out Calculator', group: 'Overtime & Pay' },
  { href: '/decimal-hours-calculator/', label: 'Decimal Hours Calculator', group: 'Payroll & Time Off' },
  { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator', group: 'Payroll & Time Off' },
  { href: '/time-off-calculator/', label: 'Time Off (PTO) Calculator', group: 'Payroll & Time Off' },
  { href: '/monthly-hours-calculator/', label: 'Monthly Hours Calculator', group: 'Hours & Timesheets' },
  { href: '/hours-between-times/', label: 'Hours Between Times', group: 'Hours & Timesheets' },
  { href: '/military-time-calculator/', label: 'Military Time Calculator', group: 'Hours & Timesheets' },
];

export const SEARCH_INDEX: SearchEntry[] = [
  ...ALL_CALCULATOR_ITEMS.map((item) => ({
    href: item.href,
    title: item.label,
    type: 'Calculator' as const,
    category: item.group,
  })),
  { href: '/blog/how-to-calculate-timesheet-hours/', title: 'How to Calculate Timesheet Hours (Step by Step)', type: 'Guide', category: 'Guides' },
  { href: '/blog/timesheet-calculator-excel-google-sheets/', title: 'Time Sheet Calculator in Excel & Google Sheets (+ Free Template)', type: 'Guide', category: 'Excel' },
  { href: '/blog/how-many-hours-have-i-worked/', title: 'How Many Hours Have I Worked? A Simple Method', type: 'Guide', category: 'Guides' },
  { href: '/blog/calculate-time-sheets-by-hand/', title: 'How to Calculate Time Sheets by Hand', type: 'Guide', category: 'Guides' },
  { href: '/blog/7-minute-rule-time-clock/', title: 'The 7-Minute Rule for Time Clock Rounding', type: 'Guide', category: 'Payroll' },
  { href: '/blog/decimal-hours-payroll-guide/', title: 'Minutes to Decimal Hours: Payroll Conversion Guide', type: 'Guide', category: 'Payroll' },
  { href: '/blog/how-many-work-hours-in-2027/', title: 'How Many Work Hours Are in 2027?', type: 'Guide', category: 'Guides' },
  { href: '/blog/biweekly-pay-overtime/', title: 'Biweekly Pay and Overtime: Why 80 Hours Is Not the Test', type: 'Guide', category: 'Overtime' },
  { href: '/blog/california-overtime-guide/', title: 'California Overtime Rules Explained', type: 'Guide', category: 'Overtime' },
  { href: '/blog/paid-vs-unpaid-breaks/', title: 'Paid vs Unpaid Breaks: What Counts as Work Time', type: 'Guide', category: 'Payroll' },
  { href: '/blog/timesheet-mistakes/', title: '10 Timesheet Mistakes That Cost You Money', type: 'Guide', category: 'Guides' },
  { href: '/blog/time-card-vs-timesheet/', title: 'Time Card vs Timesheet: What Is the Difference?', type: 'Guide', category: 'Payroll' },
  { href: '/blog/night-shift-hours/', title: 'How to Calculate Night Shift and Overnight Hours', type: 'Guide', category: 'Guides' },
  { href: '/blog/40-hour-work-week-schedules/', title: '40-Hour Work Week Schedules Compared (5x8, 4x10, 9/80)', type: 'Guide', category: 'Overtime' },
  { href: '/blog/time-and-a-half-explained/', title: 'Time and a Half Explained with Examples', type: 'Guide', category: 'Overtime' },
  { href: '/blog/convert-military-time/', title: 'How to Read and Convert Military Time', type: 'Guide', category: 'Guides' },
  { href: '/blog/track-freelance-billable-hours/', title: 'How Freelancers Can Track Billable Hours', type: 'Guide', category: 'Payroll' },
  { href: '/blog/small-business-payroll-timesheet/', title: 'Small Business Payroll Timesheet Checklist', type: 'Guide', category: 'Payroll' },
  { href: '/blog/what-time-should-i-clock-out/', title: 'What Time Should I Clock Out? Quick Charts', type: 'Guide', category: 'Guides' },
  { href: '/blog/pto-accrual-explained/', title: 'PTO Accrual Explained: How Paid Time Off Builds Up', type: 'Guide', category: 'Payroll' },
];
