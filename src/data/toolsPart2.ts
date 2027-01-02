import type { ToolPageData } from '@/components/ToolPageTemplate';

// Full 1-60 minute conversion rows (3-column grouped layout for readability)
export const FULL_DECIMAL_ROWS: string[][] = Array.from({ length: 20 }, (_, i) => {
  const m1 = i + 1;
  const m2 = i + 21;
  const m3 = i + 41;
  return [
    `${m1} min`,
    (m1 / 60).toFixed(2),
    `${m2} min`,
    (m2 / 60).toFixed(2),
    `${m3} min`,
    (m3 / 60).toFixed(2),
  ];
});

export const TOOLS_PART_2: Record<string, ToolPageData> = {
  '/biweekly-timesheet-calculator/': {
    slug: '/biweekly-timesheet-calculator/',
    breadcrumbLabel: 'Biweekly',
    title: 'Biweekly Timesheet Calculator: 2-Week Hours & OT',
    metaDescription:
      'Add two weeks of work hours with breaks. Biweekly timesheet calculator that applies overtime to each week separately and shows gross pay.',
    h1: 'Biweekly Timesheet Calculator',
    subtitle: 'Two weeks, 14 days, overtime judged per week - not per pay period.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'Two weeks of full-time work at 40 hours a week is 80 hours, and two calendar weeks contain 336 hours. Under US federal law overtime is worked out for each week separately, not on the two-week total. Enter both weeks above to see totals, overtime and gross pay.',
    howToSteps: [
      'Enter Week 1 clock-in, clock-out, and unpaid break minutes on the Week 1 tab.',
      'Click "Copy Week 1 to Week 2" or switch to the Week 2 tab to enter the second week.',
      'Review per-week overtime and the combined 2-week gross pay summary below.',
    ],
    formulas: [
      'Week 1 OT = max(0, Week 1 Paid - 40)',
      'Week 2 OT = max(0, Week 2 Paid - 40)',
      '2-Week Gross = (Reg1 + Reg2) x Rate + (OT1 + OT2) x Rate x 1.5',
    ],
    workedExampleIntro:
      'Key biweekly overtime rule: working 45 hours in Week 1 and 35 hours in Week 2 equals 80 total hours, yet Week 1 still earns 5 overtime hours:',
    workedExampleTable: {
      headers: ['Workweek', 'Total Hours', 'Regular Hours', 'Overtime Hours', 'Pay at $20/hr'],
      rows: [
        ['Week 1', '45.00', '40.00', '5.00 (1.5x)', '$950.00'],
        ['Week 2', '35.00', '35.00', '0.00', '$700.00'],
        ['2-Week Total', '80.00', '75.00', '5.00', '$1,650.00'],
      ],
    },
    workedExampleSummary:
      'Because each 7-day workweek stands alone under the FLSA, an employer cannot average 45 hours and 35 hours into 80 regular hours.',
    topicSections: [
      {
        heading: 'How Many Hours Are in Two Weeks?',
        paragraphs: [
          'Two calendar weeks equal 336 hours (14 x 24). Full-time 40-hour weeks total 80 work hours, while 36-hour hospital schedules (three 12-hour shifts) total 72 hours over two weeks.',
        ],
        illustration: 'calendar',
      },
      {
        heading: 'Biweekly vs Semi-Monthly Pay Periods',
        paragraphs: [
          'Biweekly payroll pays every two weeks (26 paychecks per year, or 27 in occasional years) with a standard 80-hour base. Semi-monthly payroll pays twice a month (24 paychecks per year), averaging 86.67 work hours per pay period.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Biweekly Payroll Verification',
        description: 'Check both workweeks before submitting a 2-week time card.',
        href: '/payroll-hours-calculator/',
        linkLabel: 'Open Payroll Hours Calculator',
      },
      {
        title: 'Two-Week Contractor Invoice',
        description: 'Export a clean CSV summary for 14 days of client work.',
        href: '/decimal-hours-calculator/',
        linkLabel: 'Convert to Decimal Hours',
      },
      {
        title: 'Checking Two-Week Hour Totals',
        description: 'Compare 80, 72, and 50-hour schedules in two weeks.',
        href: '/how-many-hours-in-two-weeks/',
        linkLabel: 'See Hours in Two Weeks Guide',
      },
    ],
    commonMistakes: [
      'Waiting until 80 hours across two weeks to count overtime instead of checking each week at 40 hours.',
      'Confusing biweekly (26 pay periods/year) with semi-monthly (24 pay periods/year).',
    ],
    faqs: [
      { question: 'How many work hours are in two weeks?', answer: 'A 40-hour week gives 80 hours in two weeks.' },
      {
        question: 'Is overtime counted over 80 hours biweekly?',
        answer: 'Generally no. Federal overtime applies over 40 in each workweek; some hospital arrangements differ.',
      },
      {
        question: 'How many biweekly pay periods are in a year?',
        answer: 'Usually 26, occasionally 27 depending on pay dates.',
      },
      {
        question: 'Biweekly vs semi-monthly?',
        answer: 'Biweekly pays every two weeks (26x); semi-monthly twice a month (24x).',
      },
      { question: 'Can I enter different breaks each day?', answer: 'Yes, each day has its own break field.' },
    ],
    relatedTools: [
      { href: '/', label: 'Weekly Time Sheet Calculator' },
      { href: '/overtime-calculator/', label: 'Overtime Calculator' },
      { href: '/how-many-hours-in-two-weeks/', label: 'How Many Hours in Two Weeks' },
      { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/biweekly-pay-overtime/', label: 'Biweekly Pay and Overtime: Why 80 Hours Is Not the Test' },
      { href: '/blog/small-business-payroll-timesheet/', label: 'Small Business Payroll Timesheet Checklist' },
    ],
  },

  '/weekly-hours-calculator/': {
    slug: '/weekly-hours-calculator/',
    breadcrumbLabel: 'Weekly Hours',
    title: 'Weekly Hours Calculator - Total Hours This Week, Free',
    metaDescription:
      'Weekly hours calculator: add daily start, end and break times to total your hours for the week and check overtime. Free, instant, no signup.',
    h1: 'Weekly Hours Calculator',
    subtitle: 'Total your week day by day and see the 40-hour line approaching.',
    quickAnswer:
      "Add each day's paid hours - end minus start minus breaks - to get your weekly total. Five 8-hour days make the standard 40-hour week; anything over 40 is overtime under federal rules. Enter your week above to see your total and overtime split instantly.",
    howToSteps: [
      'Enter Clock In, Clock Out, and break minutes for Monday through Sunday.',
      'Use "Copy 1st Day to All" if you work the same shift each day.',
      'Watch the 40-hour progress bar below the totals to see how close you are to weekly overtime.',
    ],
    formulas: [
      'Weekly Total = Sum of daily (End - Start - Unpaid Break)',
      'Remaining to 40h = max(0, 40 - Weekly Total)',
    ],
    workedExampleIntro: 'Example of a 7-day weekly schedule with weekend hours:',
    workedExampleTable: {
      headers: ['Day', 'Shift', 'Break', 'Paid Hours', 'Running Total'],
      rows: [
        ['Monday–Thursday', '9:00 AM – 5:30 PM', '30 min/day', '8.00/day', '32.00 hrs'],
        ['Friday', '9:00 AM – 3:30 PM', '30 min', '6.00 hrs', '38.00 hrs'],
        ['Saturday', '10:00 AM – 2:00 PM', '0 min', '4.00 hrs', '42.00 hrs (2h OT)'],
      ],
    },
    workedExampleSummary:
      'Working 38 hours Monday–Friday and picking up a 4-hour Saturday shift brings the weekly total to 42.00 hours (40 regular + 2 overtime).',
    topicSections: [
      {
        heading: 'Part-Time, Variable, and Full-Time Weeks',
        paragraphs: [
          'Part-time workers often need to stay under a 20, 25, or 30-hour weekly cap. The 40-hour progress indicator and live HH:MM + decimal totals let you track every shift as the week unfolds.',
        ],
        illustration: 'calendar',
      },
      {
        heading: 'Weekly vs Biweekly Timesheets',
        paragraphs: [
          'Even if you are paid every two weeks, your employer still totals each 7-day workweek individually for overtime compliance. Use our biweekly view if you want both weeks side by side.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Part-Time Staff Tracking a Cap',
        description: 'Monitor weekly hours so you stay within 20 or 30 scheduled hours.',
        href: '/hours-worked-calculator/',
        linkLabel: 'Open Hours Worked Calculator',
      },
      {
        title: 'Checking Overtime Thresholds',
        description: 'Split regular and 1.5x overtime pay for your week.',
        href: '/overtime-calculator/',
        linkLabel: 'Open Overtime Calculator',
      },
    ],
    commonMistakes: [
      'Forgetting to include Saturday or Sunday shifts when a workweek runs Sunday–Saturday.',
      'Assuming a 30-hour week is 1,500 hours/year (30 x 52 = 1,560 hours before leave).',
    ],
    faqs: [
      { question: 'How many hours is a standard work week?', answer: '40 hours - five 8-hour days.' },
      { question: 'How do I calculate my weekly hours?', answer: 'Add daily paid hours after breaks; the calculator does it live.' },
      { question: 'When does weekly overtime start?', answer: 'Over 40 hours in a workweek under federal rules.' },
      { question: 'Can I include weekend days?', answer: 'Yes, all seven days are available.' },
      { question: 'What is 30 hours a week per year?', answer: '30 x 52 = 1,560 hours before leave.' },
    ],
    relatedTools: [
      { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet Calculator' },
      { href: '/overtime-calculator/', label: 'Overtime Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/40-hour-work-week-schedules/', label: '40-Hour Work Week Schedules Compared (5x8, 4x10, 9/80)' },
      { href: '/blog/how-to-calculate-timesheet-hours/', label: 'How to Calculate Timesheet Hours' },
    ],
  },

  '/time-card-calculator/': {
    slug: '/time-card-calculator/',
    breadcrumbLabel: 'Time Card',
    title: 'Time Card Calculator: Calculate Time Cards Free',
    metaDescription:
      'Calculate a time card online with no signup: in and out punches, lunch, daily totals, overtime and pay. Print or save your time card as PDF.',
    h1: 'Free Time Card Calculator',
    subtitle: 'Total the punches on a time card and print it for sign-off.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'A time card calculator totals the in and out punches on a time card. Enter each punch above to see daily hours, the weekly total and overtime, then print the card or save it as a PDF for supervisor sign-off. Breaks and rounding are handled for you.',
    howToSteps: [
      'Optional: enter your Employee Name and Week Of date for the printed header.',
      'Enter each day’s In and Out punches plus unpaid lunch break minutes (or select a rounding rule).',
      'Click "Print / PDF" to print a clean time card complete with employee and supervisor signature lines, or export CSV.',
    ],
    formulas: [
      'Daily time card = (Punch Out - Punch In) - Unpaid Lunch',
      'Weekly card total = Sum of daily punch blocks',
    ],
    workedExampleIntro: 'Sample weekly employee time card ready for supervisor sign-off:',
    workedExampleTable: {
      headers: ['Day', 'In', 'Out', 'Break', 'Daily Total'],
      rows: [
        ['Monday', '8:00 AM', '4:30 PM', '30 min', '8:00 (8.00)'],
        ['Tuesday', '8:00 AM', '4:30 PM', '30 min', '8:00 (8.00)'],
        ['Wednesday', '8:00 AM', '4:30 PM', '30 min', '8:00 (8.00)'],
        ['Thursday', '8:00 AM', '4:30 PM', '30 min', '8:00 (8.00)'],
        ['Friday', '8:00 AM', '4:30 PM', '30 min', '8:00 (8.00)'],
        ['Weekly Total', '—', '—', '150 min', '40:00 (40.00)'],
      ],
    },
    workedExampleSummary:
      'Use the Print / PDF button to generate a paper-ready time card with signature lines for both the employee and supervisor.',
    topicSections: [
      {
        heading: 'Who Uses a Time Card Calculator?',
        paragraphs: [
          'Hourly employees, supervisors, and small businesses can use a printable time card to review attendance and paid hours. It is also useful for healthcare, hospitality, retail, and other teams that work varied or overnight shifts.',
        ],
        illustration: 'payroll',
      },
      {
        heading: 'Time Card vs Timesheet: What Is the Difference?',
        paragraphs: [
          'A time card traditionally records raw clock-in and clock-out punches for hourly attendance, whereas a timesheet logs hours worked by day, project, or task. Both spellings ("timecard" and "time card") mean the same thing.',
        ],
        illustration: 'howto',
      },
      {
        heading: 'Time Card Rounding & Recordkeeping Rules',
        paragraphs: [
          'Under US federal rules (29 CFR 516), employers must preserve basic time cards and work schedules for at least two years and payroll records for at least three years. Quarter-hour rounding (the 7-minute rule) is permitted if applied fairly in both directions.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #21: Recordkeeping Requirements',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping',
        },
      },
    ],
    useCases: [
      {
        title: 'Totalling a Paper Punch Card',
        description: 'Enter punches from a physical card to verify weekly totals.',
        href: '/time-clock-calculator/',
        linkLabel: 'Open Time Clock Calculator',
      },
      {
        title: 'Two-Week Time Card',
        description: 'Total 14 days across two separate workweeks.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Timesheet',
      },
      {
        title: 'Healthcare and Overnight Shifts',
        description: 'Review long or overnight punch pairs without AM/PM confusion.',
        href: '/blog/night-shift-hours/',
        linkLabel: 'Read the Night Shift Guide',
      },
      {
        title: 'Small Business Timesheets',
        description: 'Print a weekly card and export entries for payroll review.',
        href: '/blog/timesheet-calculator-excel-google-sheets/',
        linkLabel: 'See the Timesheet Template Guide',
      },
    ],
    commonMistakes: [
      'Forgetting to subtract unpaid lunch punches on a 2-punch card.',
      'Discarding paper time cards before the 2-year federal retention window.',
    ],
    faqs: [
      { question: 'What is a time card?', answer: 'A record of when an employee started and stopped work, including breaks.' },
      {
        question: 'How do I calculate a time card?',
        answer: 'Subtract each in time from its matching out time, add the blocks for the day, then add the days.',
      },
      { question: "Is it 'timecard' or 'time card'?", answer: 'Both spellings are used and mean the same thing.' },
      { question: 'Can I print my time card?', answer: 'Yes. Use the Print button to print or save it as a PDF.' },
      {
        question: 'How long should employers keep time cards?',
        answer: 'US federal rules require time cards for at least two years and payroll records for three.',
      },
    ],
    relatedTools: [
      { href: '/time-clock-calculator/', label: 'Time Clock Calculator' },
      { href: '/biweekly-timesheet-calculator/', label: '2-Week Time Card Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/time-card-vs-timesheet/', label: 'Time Card vs Timesheet: What Is the Difference?' },
      { href: '/blog/timesheet-calculator-excel-google-sheets/', label: 'Excel & Google Sheets Timesheet Template' },
    ],
  },

  '/decimal-hours-calculator/': {
    slug: '/decimal-hours-calculator/',
    breadcrumbLabel: 'Decimal Hours',
    title: 'Decimal Hours Calculator & Time Card Conversion Chart',
    metaDescription:
      'Convert hours and minutes to decimal hours for payroll. Full 1 to 60 minute conversion chart plus timesheet totals in decimals.',
    h1: 'Time to Decimal Hours Calculator',
    subtitle: 'Minutes divided by 60 - the conversion payroll actually uses.',
    quickAnswer:
      'Divide minutes by 60 to get decimal hours: 7 hours 45 minutes is 7.75 hours, and 30 minutes is 0.50. Payroll uses decimals because they multiply directly by an hourly rate. Convert any time above, or use the full chart below.',
    howToSteps: [
      'Enter hours and minutes in the left converter to see the exact decimal value.',
      'Or enter decimal hours in the right converter (for example, 0.40) to convert back to hours and minutes (24 minutes).',
      'Use the full weekly timesheet below to total an entire week in decimal hours.',
    ],
    formulas: [
      'Decimal hours = Hours + (Minutes / 60)',
      'Minutes from decimal = Decimal remainder x 60   (0.40 x 60 = 24 min)',
    ],
    workedExampleIntro: 'Common payroll time card conversion examples:',
    workedExampleTable: {
      headers: ['Hours & Minutes', 'Calculation', 'Decimal Hours', 'At $20/hr'],
      rows: [
        ['0h 15m', '15 / 60', '0.25', '$5.00'],
        ['0h 30m', '30 / 60', '0.50', '$10.00'],
        ['0h 45m', '45 / 60', '0.75', '$15.00'],
        ['7h 45m', '7 + (45 / 60)', '7.75', '$155.00'],
        ['8h 18m', '8 + (18 / 60)', '8.30', '$166.00'],
      ],
    },
    workedExampleSummary:
      'Classic mistake to avoid: 8.30 decimal hours means 8 hours 18 minutes (0.30 x 60 = 18), NOT 8 hours 30 minutes (which is 8.50).',
    topicSections: [
      {
        heading: 'Full Payroll Time Conversion Chart (1–60 Minutes)',
        paragraphs: [
          'Use this complete 1-to-60 minute HTML conversion table to look up any minute value in decimal hours (rounded to two decimal places for display):',
        ],
        table: {
          headers: ['Min', 'Decimal', 'Min', 'Decimal', 'Min', 'Decimal'],
          rows: FULL_DECIMAL_ROWS,
        },
        illustration: 'formula',
      },
      {
        heading: 'Converting Decimal Hours Back to Hours and Minutes',
        paragraphs: [
          'To convert decimal hours back to minutes, multiply the decimal portion by 60. For example, 0.40 hours x 60 = 24 minutes, and 7.75 hours = 7 hours + (0.75 x 60) = 7 hours 45 minutes.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Entering Hours in Payroll Software',
        description: 'Convert HH:MM totals into decimal hours before running payroll.',
        href: '/payroll-hours-calculator/',
        linkLabel: 'Open Payroll Hours Calculator',
      },
      {
        title: 'Client Invoice Billing',
        description: 'Convert tracked minutes into clean 2-decimal billable hours.',
        href: '/',
        linkLabel: 'Open Time Sheet Calculator',
      },
    ],
    commonMistakes: [
      'Writing 8:30 as 8.30 instead of 8.50.',
      'Rounding each day to 2 decimals before summing instead of keeping full precision until the weekly total.',
    ],
    faqs: [
      { question: 'What is 8 hours 30 minutes in decimal?', answer: '8.5 hours.' },
      { question: 'What is 15 minutes in decimal?', answer: '0.25 hours.' },
      { question: 'What is 20 minutes in decimal?', answer: 'About 0.33 hours.' },
      {
        question: 'Why does payroll use decimal hours?',
        answer: 'Decimals can be multiplied directly by an hourly rate.',
      },
      { question: 'What is 7.75 hours in hours and minutes?', answer: '7 hours 45 minutes.' },
    ],
    relatedTools: [
      { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
      { href: '/time-clock-calculator/', label: 'Time Clock Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/decimal-hours-payroll-guide/', label: 'Minutes to Decimal Hours: Payroll Conversion Guide' },
      { href: '/blog/timesheet-calculator-excel-google-sheets/', label: 'Decimal Hours in Excel & Google Sheets' },
    ],
  },

  '/payroll-hours-calculator/': {
    slug: '/payroll-hours-calculator/',
    breadcrumbLabel: 'Payroll Hours',
    title: 'Payroll Hours Calculator: Timesheet to Gross Pay',
    metaDescription:
      'Turn timesheet hours into gross pay. Regular and overtime pay, decimal hours and CSV export for payroll. Free for small businesses.',
    h1: 'Payroll Hours Calculator',
    subtitle: 'From timesheet hours to gross pay - regular, overtime, total.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'Gross hourly pay is regular hours times the hourly rate, plus overtime hours times the overtime rate. For example, 42.5 hours at $18 with overtime is 40 x $18 plus 2.5 x $27, which equals $787.50. It does not include tax deductions.',
    howToSteps: [
      'Enter each employee’s name, hourly rate, and total decimal hours for the week.',
      'Click "+ Add Employee" to build a multi-person payroll summary.',
      'Click "Export Payroll CSV" to download a clean spreadsheet-ready summary.',
    ],
    formulas: [
      'Regular pay  = min(40, Total decimal hours) x Hourly rate',
      'Overtime pay = max(0, Total decimal hours - 40) x Hourly rate x 1.5',
      'Gross pay    = Regular pay + Overtime pay (before taxes)',
    ],
    workedExampleIntro: 'Example: 42.50 hours at $18.00/hour with federal 40-hour overtime:',
    workedExampleTable: {
      headers: ['Component', 'Hours', 'Rate', 'Amount'],
      rows: [
        ['Regular Pay', '40.00', '$18.00', '$720.00'],
        ['Overtime Pay (1.5x)', '2.50', '$27.00', '$67.50'],
        ['Total Gross Pay', '42.50', '—', '$787.50'],
      ],
    },
    workedExampleSummary:
      'This calculator computes gross pay only. Federal/state income taxes, FICA (Social Security & Medicare), and benefit deductions are not subtracted.',
    topicSections: [
      {
        heading: 'From Timesheet to Gross Pay & Payroll Checklist',
        paragraphs: [
          'A clean payroll workflow follows four steps: collect all employee timesheets, verify missed punches and meal breaks, convert totals to decimal hours and separate overtime, and store records for at least 3 years.',
        ],
        illustration: 'payroll',
      },
      {
        heading: 'Gross Pay vs Take-Home Pay & Freelance Billing',
        paragraphs: [
          'Gross pay is total earnings before any tax withholdings or deductions. Freelancers can also use this multi-row table by entering each client project as a row with its hourly billing rate and exporting the CSV for invoicing.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Small Business Payroll Run',
        description: 'Calculate gross pay for multiple hourly staff members in seconds.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Timesheet',
      },
      {
        title: 'Converting Minutes to Decimals First',
        description: 'Convert HH:MM time cards into decimal hours before multiplying.',
        href: '/decimal-hours-calculator/',
        linkLabel: 'Open Decimal Hours Converter',
      },
    ],
    commonMistakes: [
      'Confusing gross pay with net take-home pay after taxes.',
      'Combining two weeks of hours before checking the 40-hour weekly overtime threshold.',
    ],
    faqs: [
      {
        question: 'How do I calculate payroll hours?',
        answer: "Total each employee's paid time, convert to decimal hours, and separate overtime.",
      },
      { question: 'Does this calculate taxes?', answer: 'No. It shows gross pay only.' },
      { question: 'Can I add several employees?', answer: 'Yes, add one sheet per employee and export CSV.' },
      {
        question: 'How long must payroll records be kept?',
        answer: 'At least three years under US federal rules; time cards at least two.',
      },
      {
        question: 'What is 42.5 hours at $18 with overtime?',
        answer: '40 x $18 plus 2.5 x $27 equals $787.50.',
      },
    ],
    relatedTools: [
      { href: '/decimal-hours-calculator/', label: 'Payroll Time Conversion' },
      { href: '/overtime-calculator/', label: 'Overtime Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/small-business-payroll-timesheet/', label: 'Small Business Payroll Timesheet Checklist' },
      { href: '/blog/track-freelance-billable-hours/', label: 'How Freelancers Can Track Billable Hours' },
    ],
  },

  '/monthly-hours-calculator/': {
    slug: '/monthly-hours-calculator/',
    breadcrumbLabel: 'Monthly Hours',
    title: 'Work Hours in a Month: 2027 Chart & Calculator',
    metaDescription:
      'See how many working hours are in each month of 2027 and total your monthly timesheet with breaks and overtime. Free calculator and chart.',
    h1: 'Monthly Work Hours Calculator',
    subtitle: 'About 173 hours a month full-time - exact chart and calculator inside.',
    quickAnswer:
      'A 40-hour week averages about 173.33 work hours a month (2,080 hours divided by 12). The exact figure depends on how many weekdays the month has: in 2027 monthly work hours range from 160 in February to 184 in March and December, before holidays.',
    howToSteps: [
      'Select any month in 2027 from the dropdown above.',
      'Adjust your daily hours (default 8) and subtract any unpaid public holidays.',
      'Expand the detailed timesheet below if you want to log shifts week by week.',
    ],
    formulas: [
      'Average monthly hours = 2,080 annual hours / 12 months = 173.33 hrs/month',
      'Salary to hourly      = Monthly salary / 173.33   (or Annual salary / 2,080)',
    ],
    workedExampleIntro:
      'Complete 2027 working hours by month (Monday–Friday, 8 hours/day, public holidays not deducted):',
    workedExampleTable: {
      headers: ['Month (2027)', 'Weekdays (Mon–Fri)', 'Work Hours (8h/day)', 'Total Calendar Hours'],
      rows: [
        ['January 2027', '21', '168', '744 (31 days)'],
        ['February 2027', '20', '160', '672 (28 days)'],
        ['March 2027', '23', '184', '744 (31 days)'],
        ['April 2027', '22', '176', '720 (30 days)'],
        ['May 2027', '21', '168', '744 (31 days)'],
        ['June 2027', '22', '176', '720 (30 days)'],
        ['July 2027', '22', '176', '744 (31 days)'],
        ['August 2027', '22', '176', '744 (31 days)'],
        ['September 2027', '22', '176', '720 (30 days)'],
        ['October 2027', '21', '168', '744 (31 days)'],
        ['November 2027', '22', '176', '720 (30 days)'],
        ['December 2027', '23', '184', '744 (31 days)'],
        ['2027 Total', '261 weekdays', '2,088 hours', '8,760 hours'],
      ],
    },
    workedExampleSummary:
      '2027 has 261 weekdays (Monday through Friday), totalling 2,088 work hours at 8 hours/day before deducting public holidays or PTO.',
    topicSections: [
      {
        heading: 'Average Monthly Hours (173.33) & Salary-to-Hourly Conversion',
        paragraphs: [
          'Because 52 weeks x 40 hours = 2,080 hours/year, dividing 2,080 by 12 months gives 173.33 average work hours per month. Divide a monthly salary by 173.33 (for example, $5,200 / 173.33 = $30.00/hr) to estimate an equivalent hourly rate.',
        ],
        illustration: 'calendar',
      },
    ],
    useCases: [
      {
        title: 'Converting Salary to Hourly Rate',
        description: 'Use 173.33 monthly hours or 2,080 annual hours for job comparisons.',
        href: '/payroll-hours-calculator/',
        linkLabel: 'Open Payroll Hours Calculator',
      },
      {
        title: 'Biweekly vs Monthly Planning',
        description: 'Compare 80-hour biweekly periods with monthly project capacity.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Timesheet',
      },
    ],
    commonMistakes: [
      'Assuming every month has exactly 160 work hours (only 20-weekday months like February 2027 have 160).',
      'Forgetting to subtract paid or unpaid company holidays from the weekday count.',
    ],
    faqs: [
      {
        question: 'How many work hours are in a month?',
        answer: 'About 173.33 on average for a 40-hour week; 2027 months range from 160 to 184.',
      },
      {
        question: 'How many total hours are in a month?',
        answer: 'Between 672 (28 days) and 744 (31 days).',
      },
      {
        question: 'How many work hours are in a year?',
        answer: '2,080 at 40 hours a week for 52 weeks, before holidays and leave.',
      },
      {
        question: 'Are public holidays included?',
        answer: 'The chart counts Monday to Friday. Subtract your own holidays.',
      },
      {
        question: 'How do I convert a monthly salary to hourly?',
        answer: 'Divide the monthly salary by 173.33 for a 40-hour week.',
      },
    ],
    relatedTools: [
      { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Calculator' },
      { href: '/payroll-hours-calculator/', label: 'Payroll Calculator' },
      { href: '/how-many-hours-in-two-weeks/', label: 'How Many Hours in Two Weeks' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/how-many-work-hours-in-2027/', label: 'How Many Work Hours Are in 2027?' },
      { href: '/blog/biweekly-pay-overtime/', label: 'Biweekly Pay and Overtime' },
    ],
  },

  '/how-many-hours-in-two-weeks/': {
    slug: '/how-many-hours-in-two-weeks/',
    breadcrumbLabel: 'Hours in Two Weeks',
    title: 'How Many Hours in Two Weeks? 80-Hour Work Week Guide',
    metaDescription:
      'Two weeks of full-time work is 80 hours (40 hours x 2). Use the free calculator to adjust daily hours, breaks and overtime for your schedule.',
    h1: 'How Many Hours Are in Two Weeks?',
    subtitle: '80 work hours full-time, 336 calendar hours - calculator included.',
    quickAnswer:
      'Two weeks of full-time work at 40 hours a week is 80 hours. Two calendar weeks contain 336 hours in total. Part-time at 25 hours a week is 50 hours, and 36-hour weeks give 72. Adjust the calculator above for your own schedule and breaks.',
    howToSteps: [
      'Click a preset (Full-Time 40h/wk, Part-Time 25h/wk, or 36-Hour Weeks) or enter your own shift length.',
      'Set the number of shifts you work across the 14-day period.',
      'Enter any unpaid break minutes per shift to see your net paid hours.',
    ],
    formulas: [
      'Full-time two weeks = 40 hours x 2 = 80 work hours',
      'Calendar two weeks  = 14 days x 24 hours = 336 total hours',
    ],
    workedExampleIntro: 'Two-week work hour totals across common schedules:',
    workedExampleTable: {
      headers: ['Weekly Schedule', '1 Week', '2 Weeks Total', 'Annual (52 wks)'],
      rows: [
        ['20 hrs/week (Part-time)', '20 hours', '40 hours', '1,040 hours'],
        ['25 hrs/week (Part-time)', '25 hours', '50 hours', '1,300 hours'],
        ['30 hrs/week (Part-time)', '30 hours', '60 hours', '1,560 hours'],
        ['36 hrs/week (3x12h)', '36 hours', '72 hours', '1,872 hours'],
        ['40 hrs/week (Full-time)', '40 hours', '80 hours', '2,080 hours'],
      ],
    },
    workedExampleSummary:
      'Overtime in a two-week period is still judged per 7-day workweek (45h + 35h = 80h total, with 5 overtime hours in Week 1).',
    topicSections: [
      {
        heading: 'Calendar Hours (336) vs Work Hours (80 vs 72)',
        paragraphs: [
          'There are 336 total hours in 14 calendar days. A standard 5x8 full-time employee works 80 of those hours, while a nurse on three 12-hour shifts per week works 72 hours over two weeks.',
        ],
        illustration: 'calendar',
      },
    ],
    useCases: [
      {
        title: 'Checking a Biweekly Paycheck',
        description: 'Log all 14 days with per-week overtime calculation.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Timesheet',
      },
      {
        title: 'Comparing Monthly Hours',
        description: 'See how 80-hour biweekly periods compare to 173.33 monthly hours.',
        href: '/monthly-hours-calculator/',
        linkLabel: 'Open Monthly Hours Calculator',
      },
    ],
    commonMistakes: [
      'Assuming 45 hours in Week 1 and 35 hours in Week 2 has zero overtime.',
      'Forgetting unpaid 30-minute lunches when counting 8-hour shifts.',
    ],
    faqs: [
      { question: 'How many work hours are in two weeks?', answer: '80 hours at 40 hours a week.' },
      { question: 'How many calendar hours are in two weeks?', answer: '336 hours (14 x 24).' },
      { question: 'How many hours is two weeks part-time at 25 h/week?', answer: '50 hours.' },
      { question: 'How many hours are 36-hour weeks over two weeks?', answer: '72 hours.' },
      { question: 'Is overtime counted over 80 hours?', answer: 'Generally no - federal overtime is per workweek over 40.' },
    ],
    relatedTools: [
      { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet Calculator' },
      { href: '/monthly-hours-calculator/', label: 'Monthly Hours Calculator' },
      { href: '/overtime-calculator/', label: 'Overtime Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/biweekly-pay-overtime/', label: 'Biweekly Pay and Overtime: Why 80 Hours Is Not the Test' },
      { href: '/blog/how-many-work-hours-in-2027/', label: 'How Many Work Hours Are in 2027?' },
    ],
  },

  '/hours-between-times/': {
    slug: '/hours-between-times/',
    breadcrumbLabel: 'Hours Between Times',
    title: 'Hours Between Two Times Calculator (With Breaks)',
    metaDescription:
      'Calculate hours between any two times, including overnight. Quick answers for 9 to 5, 7 to 3, 11am to 7pm and more. Free and instant.',
    h1: 'How Many Hours Between Two Times?',
    subtitle: 'Any start, any end - duration in hours, minutes and decimals.',
    quickAnswer:
      'Subtract the earlier time from the later time. 11 AM to 7 PM is 8 hours, and 10 PM to 6 AM across midnight is also 8 hours. Enter any two times above to get the duration in hours and minutes, decimal hours, and paid time after an optional break.',
    howToSteps: [
      'Click a quick preset chip (9–5, 7–3, 11am–7pm, 10pm–6am) or enter your own From and To times.',
      'Add an optional unpaid break in minutes.',
      'Read the exact duration in both HH:MM and decimal hours.',
    ],
    formulas: [
      'Same-day duration  = End time - Start time - Break',
      'Overnight duration = (End time + 24 hours) - Start time - Break',
    ],
    workedExampleIntro: 'Quick answers for the most common shift time ranges:',
    workedExampleTable: {
      headers: ['Time Range', 'Hours (No Break)', 'With 30-Min Lunch', 'Notes'],
      rows: [
        ['7:00 AM to 3:00 PM', '8:00 (8.00)', '7:30 (7.50)', '8 hours on site'],
        ['8:00 AM to 6:00 PM', '10:00 (10.00)', '9:30 (9.50)', '10 hours on site'],
        ['9:00 AM to 4:00 PM', '7:00 (7.00)', '6:30 (6.50)', '7 hours on site'],
        ['11:00 AM to 5:00 PM', '6:00 (6.00)', '5:30 (5.50)', '6 hours on site'],
        ['11:00 AM to 7:00 PM', '8:00 (8.00)', '7:30 (7.50)', '8 hours on site'],
        ['10:00 PM to 6:00 AM', '8:00 (8.00)', '7:30 (7.50)', 'Overnight (next day)'],
        ['7:30 AM to 3:30 PM', '8:00 (8.00)', '7:30 (7.50)', '8 hours on site'],
      ],
    },
    workedExampleSummary:
      'Whenever the end time is earlier than the start time (such as 10:00 PM to 6:00 AM), the calculator adds 24 hours automatically.',
    topicSections: [
      {
        heading: 'How to Count Hours Between Times & Across Midnight',
        paragraphs: [
          'For daytime shifts that cross noon (like 11 AM to 7 PM), count up to 12:00 PM (1 hour) and add 7 hours to reach 8 hours total. For overnight shifts like 10 PM to 6 AM, count 2 hours to midnight plus 6 hours after midnight = 8 hours.',
        ],
        illustration: 'clockout',
      },
    ],
    useCases: [
      {
        title: 'Checking Shift Length',
        description: 'Verify any start and end pair before logging it on a timesheet.',
        href: '/work-hours-calculator/',
        linkLabel: 'Open Work Hours Calculator',
      },
      {
        title: 'Finding Your Leave Time',
        description: 'Work backward from your start time and shift length.',
        href: '/clock-out-calculator/',
        linkLabel: 'Open Clock Out Calculator',
      },
    ],
    commonMistakes: [
      'Subtracting 10 from 6 without adding 24 hours for overnight shifts.',
      'Forgetting to subtract an unpaid meal break.',
    ],
    faqs: [
      { question: 'How many hours is 9 to 4?', answer: '7 hours.' },
      { question: 'How many hours is 7 to 3?', answer: '8 hours.' },
      { question: 'How many hours is 8 to 6?', answer: '10 hours.' },
      { question: 'How many hours is 10 PM to 6 AM?', answer: '8 hours.' },
      { question: 'How many hours is 7:30 to 3:30?', answer: '8 hours, from 7:30 AM to 3:30 PM.' },
    ],
    relatedTools: [
      { href: '/work-hours-calculator/', label: 'Work Hours Calculator' },
      { href: '/clock-out-calculator/', label: 'Clock Out Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/night-shift-hours/', label: 'How to Calculate Night Shift and Overnight Hours' },
      { href: '/blog/what-time-should-i-clock-out/', label: 'What Time Should I Clock Out? Quick Charts' },
    ],
  },

  '/military-time-calculator/': {
    slug: '/military-time-calculator/',
    breadcrumbLabel: 'Military Time',
    title: 'Military Time Calculator + 24-Hour Chart (0000-2359)',
    metaDescription:
      'Convert military time to standard time and back: 1730 is 5:30 PM. Live military clock, full 24-hour chart, print chart, plus weekly hours.',
    h1: 'Military Time Timesheet Calculator',
    subtitle: '24-hour times in, paid hours out - no AM/PM confusion.',
    quickAnswer:
      'Military time runs from 0000 to 2359 with no AM or PM. To find hours worked, subtract the start time from the end time, borrowing 60 minutes when needed: 1530 minus 0700 is 8 hours 30 minutes before breaks. Enter 24-hour times above for daily and weekly totals.',
    howToSteps: [
      'Enter 4-digit 24-hour times (for example, 0700 for 7:00 AM and 1530 for 3:30 PM).',
      'Enter unpaid break minutes for each day.',
      'Overnight shifts like 2200 to 0600 are detected and totalled automatically.',
    ],
    formulas: [
      '1530 - 0700 = 8 hours 30 minutes (8.50 decimal)',
      'Overnight: 2200 to 0600 -> (0600 + 2400) - 2200 = 8 hours 00 minutes',
    ],
    workedExampleIntro: '12-hour to 24-hour military time conversion chart:',
    workedExampleTable: {
      headers: ['12-Hour Time', 'Military Time', '12-Hour Time', 'Military Time'],
      rows: [
        ['12:00 AM (Midnight)', '0000', '12:00 PM (Noon)', '1200'],
        ['6:00 AM', '0600', '1:00 PM', '1300'],
        ['7:00 AM', '0700', '3:30 PM', '1530'],
        ['8:00 AM', '0800', '5:00 PM', '1700'],
        ['9:00 AM', '0900', '5:30 PM', '1730'],
        ['11:00 AM', '1100', '10:00 PM', '2200'],
      ],
    },
    workedExampleSummary:
      'With a 30-minute break, 0700 to 1530 gives 8:00 paid hours (8.00). Without a break, 0700 to 1530 gives 8:30 (8.50).',
    topicSections: [
      {
        heading: 'How to Enter and Subtract Military Time',
        paragraphs: [
          'Always include leading zeros for morning hours (0700, 0830). When subtracting 0745 from 1530, borrow 1 hour (60 minutes) from 15 to make 14:90, then subtract 07:45 to get 7 hours 45 minutes (7.75).',
        ],
        illustration: 'formula',
      },
      {
        heading: 'Colon Format: 14:30 Is 1430',
        paragraphs: [
          'A colon is sometimes included for readability, but it does not change the value: 14:30 and 1430 both mean 2:30 PM. The calculator accepts common colon and four-digit forms; keep the hour from 00 to 23 and the minutes from 00 to 59.',
        ],
      },
      {
        heading: 'Common Military Time Mistakes',
        paragraphs: [
          'Do not subtract a four-digit number as if it were a decimal: 1530 minus 0745 is 7 hours 45 minutes, not 785 minutes. Remember that 0000 is midnight, 1200 is noon, and afternoon hours add 12 to the standard hour (except 12 PM).',
        ],
      },
    ],
    useCases: [
      {
        title: 'Hospital & Nursing Shifts',
        description: 'Log 0700–1930 or 1900–0730 shifts without AM/PM errors.',
        href: '/work-hours-calculator/',
        linkLabel: 'Open Work Hours Calculator',
      },
      {
        title: 'Security & Logistics Logs',
        description: 'Convert 24-hour shift logs directly into decimal payroll hours.',
        href: '/decimal-hours-calculator/',
        linkLabel: 'Open Decimal Hours Converter',
      },
    ],
    commonMistakes: [
      'Borrowing 100 instead of 60 when subtracting military minutes (e.g., 1530 - 0745).',
      'Mixing 12-hour and 24-hour entries on the same sheet.',
    ],
    faqs: [
      { question: 'What is 5:30 PM in military time?', answer: '1730.' },
      { question: 'How many hours is 0700 to 1530?', answer: '8 hours 30 minutes before breaks.' },
      { question: 'What is midnight in military time?', answer: '0000 is the start of the day.' },
      {
        question: 'Can I mix 12-hour and 24-hour entries?',
        answer: 'Use one format per sheet to avoid mistakes.',
      },
      {
        question: 'How do I calculate a shift past midnight?',
        answer: 'Add 24 hours to the end time, then subtract the start time.',
      },
      ...Array.from({ length: 24 }, (_, hour) => {
        const standardHour = hour % 12 || 12;
        const meridiem = hour < 12 ? 'AM' : 'PM';
        const military = String(hour).padStart(2, '0') + '00';
        return {
          question: `What is ${military} in regular time?`,
          answer: `${military} is ${standardHour}:00 ${meridiem}. For example, 1400 is 2:00 PM.`,
        };
      }),
    ],
    relatedTools: [
      { href: '/work-hours-calculator/', label: 'Work Hours Calculator' },
      { href: '/decimal-hours-calculator/', label: 'Decimal Hours Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/convert-military-time/', label: 'How to Read and Convert Military Time' },
      { href: '/blog/night-shift-hours/', label: 'How to Calculate Night Shift and Overnight Hours' },
    ],
  },
};
