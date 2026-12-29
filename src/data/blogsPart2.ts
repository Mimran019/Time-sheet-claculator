import type { BlogPostData } from '@/components/BlogPostTemplate';

export const BLOGS_PART_2: BlogPostData[] = [
  {
    slug: 'timesheet-mistakes',
    title: '10 Timesheet Mistakes That Cost You Money',
    metaDescription: 'Avoid the 10 most expensive timesheet mistakes: minute-to-decimal mix-ups, missed punches, break errors, and biweekly overtime averaging.',
    category: 'Guides',
    directAnswer: 'Most timesheet errors come from minute-to-decimal mix-ups (writing 8.30 instead of 8.50), missed punches, and unlogged unpaid breaks.',
    targetToolHref: '/',
    targetToolLabel: 'Free Time Sheet Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'decimal-break-errors',
        heading: 'Decimal, Break, and Overtime Mistakes',
        paragraphs: [
          '1. Writing 8:30 as 8.30 instead of 8.50 (a 12-minute error per shift). 2. Forgetting to subtract unpaid 30-minute lunches. 3. Subtracting paid 15-minute rest breaks. 4. Averaging Week 1 (45h) and Week 2 (35h) into 80 regular hours. 5. Rounding punches only in one direction.',
          '6. Missing an afternoon or overnight punch. 7. Confusing 5:00 AM with 5:00 PM. 8. Borrowing 100 instead of 60 in manual subtraction. 9. Rounding daily decimals prematurely before summing the week. 10. Failing to keep signed time cards for federal retention periods.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the most common timesheet mistake?', answer: 'Treating 8 hours 30 minutes as 8.30 decimal hours instead of 8.50.' },
      { question: 'How much does a 12-minute daily error cost?', answer: 'Over 260 workdays at $25/hour, 12 minutes/day equals 52 hours or $1,300/year.' },
      { question: 'Should I round each day before adding?', answer: 'No; sum exact minutes first and convert at the end.' },
      { question: 'How do I prevent missed punches?', answer: 'Review your time card daily and note corrections before payroll closes.' },
    ],
    relatedPosts: [
      { slug: 'how-to-calculate-timesheet-hours', title: 'How to Calculate Timesheet Hours (Step by Step)' },
      { slug: 'decimal-hours-payroll-guide', title: 'Minutes to Decimal Hours: Payroll Conversion Guide' },
    ],
  },
  {
    slug: 'time-card-vs-timesheet',
    title: 'Time Card vs Timesheet: What Is the Difference?',
    metaDescription: 'Understand the difference between a time card (punch-in/out attendance) and a timesheet (hours by day or task), plus federal recordkeeping rules.',
    category: 'Payroll',
    directAnswer: 'A time card records raw in and out punches for hourly attendance, while a timesheet records total hours worked by day, project, or task.',
    targetToolHref: '/time-card-calculator/',
    targetToolLabel: 'Time Card Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'definitions',
        heading: 'Time Card vs Timesheet Comparison',
        paragraphs: [
          'Time cards are ideal for shift-based hourly teams who punch in and out at fixed start/end times and need supervisor sign-off. Timesheets are ideal for salaried, freelance, or project-based staff logging hours across tasks.',
        ],
        table: {
          headers: ['Feature', 'Time Card', 'Timesheet'],
          rows: [
            ['Primary input', 'In / Out / Lunch punches', 'Hours by day or project'],
            ['Common users', 'Hourly shift workers', 'Office staff, freelancers'],
            ['Recordkeeping (FLSA)', '2 years minimum', '3 years for payroll records'],
          ],
        },
      },
    ],
    faqs: [
      { question: 'Is timecard one word or two?', answer: 'Both "timecard" and "time card" are widely used and mean the same thing.' },
      { question: 'Which is better for small businesses?', answer: 'Time cards work best for hourly shift attendance; timesheets work best for project billing.' },
      { question: 'Can I print a digital time card?', answer: 'Yes, use our Time Card Calculator Print / PDF button with signature lines.' },
      { question: 'How long must time cards be kept?', answer: 'At least 2 years under US federal rules (3 years for payroll records).' },
    ],
    relatedPosts: [
      { slug: '7-minute-rule-time-clock', title: 'The 7-Minute Rule for Time Clock Rounding' },
      { slug: 'small-business-payroll-timesheet', title: 'Small Business Payroll Timesheet Checklist' },
    ],
  },
  {
    slug: 'night-shift-hours',
    title: 'How to Calculate Night Shift and Overnight Hours',
    metaDescription: 'Learn how to calculate overnight shifts crossing midnight (like 10 PM to 6 AM), deduct night breaks, and log them on a timesheet.',
    category: 'Guides',
    directAnswer: 'Add 24 hours to the morning end time before subtracting the evening start time — for example, 10:00 PM to 6:00 AM is (30:00 - 22:00) = 8 hours.',
    targetToolHref: '/hours-between-times/',
    targetToolLabel: 'Hours Between Times Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'crossing-midnight',
        heading: 'Crossing Midnight Without Math Errors',
        paragraphs: [
          'Split the shift at midnight (10:00 PM to 12:00 AM = 2 hours; 12:00 AM to 6:00 AM = 6 hours; 2 + 6 = 8 hours), or add 24 hours to the end time in 24-hour notation.',
          'Most employers log an overnight shift on the calendar day the shift started, though pay-period cutoffs at midnight can split hours across weeks.',
        ],
      },
    ],
    faqs: [
      { question: 'How many hours is 10 PM to 6 AM?', answer: '8 hours (or 7.5 hours with a 30-minute unpaid break).' },
      { question: 'How many hours is 11 PM to 7 AM?', answer: '8 hours before breaks.' },
      { question: 'Which day do I log a night shift on?', answer: 'Usually the day the shift began, unless your employer splits at midnight.' },
      { question: 'Is night shift pay automatically higher?', answer: 'Not under federal law; shift differentials are set by employer policy or contract.' },
    ],
    relatedPosts: [
      { slug: 'convert-military-time', title: 'How to Read and Convert Military Time' },
      { slug: 'what-time-should-i-clock-out', title: 'What Time Should I Clock Out? Quick Charts' },
    ],
  },
  {
    slug: '40-hour-work-week-schedules',
    title: '40-Hour Work Week Schedules Compared (5x8, 4x10, 9/80)',
    metaDescription: 'Compare 5x8, 4x10, and 9/80 40-hour workweek schedules and see how daily overtime states like California treat 10-hour shifts.',
    category: 'Overtime',
    directAnswer: 'All three schedules can total 40 hours per week under federal rules, but daily overtime states like California treat 4x10 and 9/80 shifts differently.',
    targetToolHref: '/weekly-hours-calculator/',
    targetToolLabel: 'Weekly Hours Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'schedule-comparison',
        heading: '5x8 vs 4x10 vs 9/80 Work Schedules',
        paragraphs: [
          'A 5x8 schedule runs five 8-hour days. A 4x10 schedule runs four 10-hour days with a 3-day weekend. A 9/80 schedule compresses 80 hours into 9 workdays over two weeks (eight 9-hour days + one 8-hour day + one day off).',
        ],
      },
    ],
    faqs: [
      { question: 'Does a 4x10 schedule earn overtime?', answer: 'Not under federal law (40h/week), but daily-overtime states may require overtime after 8 hours unless an alternative workweek election applies.' },
      { question: 'How many hours is 40 hours a week per year?', answer: '2,080 hours (40 x 52) before holidays and leave.' },
      { question: 'What is a 9/80 schedule?', answer: '80 hours worked across 9 days in a 2-week period with every other Friday off.' },
      { question: 'Which schedule has the fewest commutes?', answer: '4x10 cuts weekly commuting days by 20%.' },
    ],
    relatedPosts: [
      { slug: 'california-overtime-guide', title: 'California Overtime Rules Explained' },
      { slug: 'how-many-work-hours-in-2027', title: 'How Many Work Hours Are in 2027?' },
    ],
  },
  {
    slug: 'time-and-a-half-explained',
    title: 'Time and a Half Explained with Examples',
    metaDescription: 'Learn how time and a half (1.5x) works, see common hourly wage examples ($15 to $30), and know when 1.5x vs 2x double time applies.',
    category: 'Overtime',
    directAnswer: 'Multiply your regular hourly rate by 1.5 to find your overtime rate — for example, $19/hour becomes $28.50/hour.',
    targetToolHref: '/time-and-a-half-calculator/',
    targetToolLabel: 'Time and a Half Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'formula-examples',
        heading: 'Time and a Half Formula and Wage Examples',
        paragraphs: [
          'Your overtime rate equals Regular Rate x 1.5. At $16/hr, 1.5x is $24.00/hr. At $19/hr, 1.5x is $28.50/hr. At $22/hr, 1.5x is $33.00/hr.',
        ],
      },
    ],
    faqs: [
      { question: 'What is time and a half for $19/hour?', answer: '$28.50 per hour.' },
      { question: 'What is time and a half for $25/hour?', answer: '$37.50 per hour.' },
      { question: 'When does double time (2x) apply?', answer: 'In California after 12 hours/day, or under specific union/employer policies.' },
      { question: 'Are holidays automatically time and a half?', answer: 'Not under US federal law unless total hours exceed 40 or employer policy grants holiday pay.' },
    ],
    relatedPosts: [
      { slug: 'california-overtime-guide', title: 'California Overtime Rules Explained' },
      { slug: 'biweekly-pay-overtime', title: 'Biweekly Pay and Overtime' },
    ],
  },
  {
    slug: 'convert-military-time',
    title: 'How to Read and Convert Military Time',
    metaDescription: 'Quick guide to reading 24-hour military time (0000 to 2359), converting PM hours by adding 12, and subtracting shifts for payroll.',
    category: 'Guides',
    directAnswer: 'From 1:00 PM onward, add 12 to the hour to convert to 24-hour military time (for example, 3:00 PM = 1500); midnight is 0000.',
    targetToolHref: '/military-time-calculator/',
    targetToolLabel: 'Military Time Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'basics',
        heading: '24-Hour Basics and Subtracting Times',
        paragraphs: [
          'Morning times from 1:00 AM to 11:59 AM keep their hour with a leading zero (0730 = 7:30 AM). Afternoon times from 1:00 PM to 11:59 PM add 12 (1730 = 5:30 PM).',
        ],
      },
    ],
    faqs: [
      { question: 'What is 1500 in regular time?', answer: '3:00 PM.' },
      { question: 'What is 0000 in military time?', answer: '12:00 AM (midnight, start of the day).' },
      { question: 'What is 5:30 PM in military time?', answer: '1730.' },
      { question: 'How many hours is 0700 to 1530?', answer: '8 hours 30 minutes before breaks.' },
    ],
    relatedPosts: [
      { slug: 'night-shift-hours', title: 'How to Calculate Night Shift and Overnight Hours' },
      { slug: 'calculate-time-sheets-by-hand', title: 'How to Calculate Time Sheets by Hand' },
    ],
  },
  {
    slug: 'track-freelance-billable-hours',
    title: 'How Freelancers Can Track Billable Hours',
    metaDescription: 'Practical guide for freelancers: separating billable vs non-billable time, contract rounding increments, and converting to decimal hours for invoices.',
    category: 'Payroll',
    directAnswer: 'Log each client task as you work, agree on rounding increments (such as 6 or 15 minutes) in your contract, and convert totals to decimal hours for invoicing.',
    targetToolHref: '/payroll-hours-calculator/',
    targetToolLabel: 'Payroll Hours Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'billable-vs-non',
        heading: 'Billable vs Non-Billable Hours & Invoicing',
        paragraphs: [
          'Client meetings, research, and deliverables are typically billable when specified in your scope; admin, invoicing, and marketing are non-billable overhead. Export your weekly hours to CSV and multiply decimal hours by your hourly rate.',
        ],
      },
    ],
    faqs: [
      { question: 'Should freelancers bill in 6-minute or 15-minute increments?', answer: 'Either works — 6 minutes (0.1 hr) is common for consulting; put your increment in the contract.' },
      { question: 'Why use decimal hours on invoices?', answer: 'Clients can multiply 12.75 hours x $100/hr = $1,275 immediately.' },
      { question: 'How do I track multiple clients?', answer: 'Use the multi-row Payroll Hours Calculator and export a CSV.' },
      { question: 'Should I log breaks on client timesheets?', answer: 'Only bill active client work time; exclude personal breaks.' },
    ],
    relatedPosts: [
      { slug: 'decimal-hours-payroll-guide', title: 'Minutes to Decimal Hours: Payroll Conversion Guide' },
      { slug: 'small-business-payroll-timesheet', title: 'Small Business Payroll Timesheet Checklist' },
    ],
  },
  {
    slug: 'small-business-payroll-timesheet',
    title: 'Small Business Payroll Timesheet Checklist',
    metaDescription: 'A 4-step small business payroll checklist: collect timesheets, verify punches and breaks, calculate overtime and decimals, and store records.',
    category: 'Payroll',
    directAnswer: 'Collect timesheets on a fixed cutoff, verify missed punches and meal breaks, calculate per-week overtime and decimal hours, and store records for 3 years.',
    targetToolHref: '/payroll-hours-calculator/',
    targetToolLabel: 'Payroll Hours Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'four-steps',
        heading: 'Collect, Verify, Calculate, and Store',
        paragraphs: [
          'Set a consistent weekly cutoff (for example, Monday 10:00 AM). Review every sheet for missing punches, confirm unpaid meal breaks were actually taken, separate weekly overtime above 40 hours, and archive signed cards and payroll ledgers.',
        ],
      },
    ],
    faqs: [
      { question: 'How long must small businesses keep payroll records?', answer: 'At least 3 years under US federal FLSA rules (2 years for basic time cards).' },
      { question: 'Can I delay payroll if an employee forgets a punch?', answer: 'No — pay for all known hours worked on time and adjust if needed on the next cycle.' },
      { question: 'Does the Payroll Hours Calculator compute taxes?', answer: 'No, it computes gross pay before tax withholdings.' },
      { question: 'Can I export payroll totals to Excel?', answer: 'Yes, click Export Payroll CSV in our Payroll Hours Calculator.' },
    ],
    relatedPosts: [
      { slug: 'timesheet-mistakes', title: '10 Timesheet Mistakes That Cost You Money' },
      { slug: 'time-card-vs-timesheet', title: 'Time Card vs Timesheet: What Is the Difference?' },
    ],
  },
  {
    slug: 'what-time-should-i-clock-out',
    title: 'What Time Should I Clock Out? Quick Charts',
    metaDescription: 'Quick clock-out charts for 8-hour shifts with 0, 30, and 60-minute lunches, plus how to finish a 40-hour week on Friday.',
    category: 'Guides',
    directAnswer: 'Your clock-out time equals your start time plus your paid shift hours plus any unpaid lunch break.',
    targetToolHref: '/clock-out-calculator/',
    targetToolLabel: 'Clock Out Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'quick-charts',
        heading: '8-Hour Shift Clock-Out Chart & Finishing 40 Hours',
        paragraphs: [
          'Starting at 8:00 AM with a 30-minute lunch puts your 8-hour clock-out at 4:30 PM. Starting at 9:00 AM with a 1-hour lunch puts it at 6:00 PM. Every unpaid break minute pushes your departure later by one minute.',
        ],
      },
    ],
    faqs: [
      { question: 'If I start at 8:30 with a 30-minute lunch, when do I leave for 8 hours?', answer: '5:00 PM.' },
      { question: 'If I start at 7:00 with a 60-minute lunch, when do I leave?', answer: '4:00 PM.' },
      { question: 'How do I stop at exactly 40 hours on Friday?', answer: 'Subtract Mon–Thu hours from 40 and add that plus your break to Friday’s start time.' },
      { question: 'What if my shift ends after midnight?', answer: 'The Clock Out Calculator marks post-midnight results as Next Day.' },
    ],
    relatedPosts: [
      { slug: 'how-many-hours-have-i-worked', title: 'How Many Hours Have I Worked? A Simple Method' },
      { slug: 'night-shift-hours', title: 'How to Calculate Night Shift and Overnight Hours' },
    ],
  },
  {
    slug: 'pto-accrual-explained',
    title: 'PTO Accrual Explained: How Paid Time Off Builds Up',
    metaDescription: 'Learn how PTO accrual works (per-hour, per-paycheck, and front-loaded), carryover caps, and how to check your balance.',
    category: 'Payroll',
    directAnswer: 'PTO accrual earns a fraction of hours worked (such as 0.0385 hours per hour for 10 days/year) or a fixed amount each pay period.',
    targetToolHref: '/time-off-calculator/',
    targetToolLabel: 'Time Off (PTO) Calculator',
    hasLabourLawDisclaimer: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'accrual-methods',
        heading: 'Per-Hour, Per-Paycheck, and Carryover Rules',
        paragraphs: [
          'Divide your annual PTO hours (e.g., 80 hours for 10 days) by 2,080 annual work hours to get 0.0385 PTO hours per hour worked, or divide by 26 biweekly paychecks to get 3.08 hours per paycheck. Always check your employee handbook for carryover caps.',
        ],
      },
    ],
    faqs: [
      { question: 'How much PTO is 10 days a year per paycheck?', answer: 'About 3.08 hours per biweekly paycheck (26 pay periods).' },
      { question: 'How many hours is 1 PTO day?', answer: 'Usually 8 hours for full-time schedules.' },
      { question: 'Does PTO count toward overtime?', answer: 'Generally no; federal overtime is based on hours actually worked.' },
      { question: 'What is a carryover cap?', answer: 'The maximum unused PTO hours you can roll over into the next year.' },
    ],
    relatedPosts: [
      { slug: 'biweekly-pay-overtime', title: 'Biweekly Pay and Overtime' },
      { slug: 'small-business-payroll-timesheet', title: 'Small Business Payroll Timesheet Checklist' },
    ],
  },
];
