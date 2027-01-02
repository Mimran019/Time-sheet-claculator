import type { ToolPageData } from '@/components/ToolPageTemplate';

export const TOOLS_PART_1: Record<string, ToolPageData> = {
  '/': {
    slug: '/',
    isHome: true,
    title: 'Time Sheet Calculator: Free Hours, Breaks & Overtime',
    metaDescription:
      'Free time sheet calculator. Enter clock in, clock out and breaks to get daily and weekly hours, overtime and gross pay. No sign-up, works on mobile.',
    h1: 'Free Time Sheet Calculator',
    subtitle:
      'Add clock in, clock out and breaks — daily and weekly hours, overtime and gross pay update instantly.',
    quickAnswer:
      'A time sheet calculator adds up the hours you worked each day, subtracts unpaid breaks and shows your weekly total. Enter your clock in and clock out times above; totals, overtime and gross pay update instantly. It is free, needs no account, and your times never leave your browser.',
    howToSteps: [
      'Enter your Clock In and Clock Out times for each workday using flexible formats like 9, 930, 9:30, 5:30p, or 17:30.',
      'Type any unpaid lunch or meal break in minutes (for example, 30 or 60) — the calculator subtracts it from that day automatically.',
      'Optional: select an overtime rule, choose time rounding, or enter your hourly rate to see estimated regular pay, overtime pay, and gross pay.',
    ],
    formulas: [
      'Daily hours    = (Clock out - Clock in) - Unpaid break',
      'Decimal hours  = Total minutes / 60   (example: 7h 30m = 7.50)',
      'Overtime hours = max(0, Weekly hours - 40)',
      'Gross pay      = (Regular hours x Rate) + (Overtime hours x Rate x 1.5)',
    ],
    workedExampleIntro:
      'Below is a standard Monday-to-Friday employee timesheet with a 30-minute unpaid lunch break each day, plus an example of a 45-hour overtime week at $20/hour:',
    workedExampleTable: {
      headers: ['Day', 'Start', 'End', 'Break', 'Worked', 'Decimal'],
      rows: [
        ['Monday', '9:00 AM', '5:30 PM', '30 min', '8h 00m', '8.00'],
        ['Tuesday', '9:00 AM', '6:00 PM', '30 min', '8h 30m', '8.50'],
        ['Wednesday', '9:00 AM', '5:00 PM', '30 min', '7h 30m', '7.50'],
        ['Thursday', '9:00 AM', '5:30 PM', '30 min', '8h 00m', '8.00'],
        ['Friday', '9:00 AM', '4:30 PM', '30 min', '7h 00m', '7.00'],
        ['Week Total', '—', '—', '150 min', '39h 00m', '39.00'],
      ],
    },
    workedExampleSummary:
      'At $20/hour with no overtime, 39.00 x $20 = $780.00 gross. In a 45-hour week at $20/hour, the first 40 hours pay $800.00 and the 5 overtime hours pay $150.00 ($30/hr), totalling $950.00 gross. Overnight shifts like 10:00 PM to 6:00 AM are handled automatically by adding 24 hours.',
    topicSections: [
      {
        heading: 'How Time Sheet Hours Are Calculated',
        paragraphs: [
          'Every shift is calculated in exact integer minutes first, then converted to HH:MM and decimal hours so totals never drift from premature rounding. When you enter 9:00 AM to 5:30 PM with a 30-minute unpaid lunch, the elapsed time is 8 hours 30 minutes (510 minutes), minus 30 minutes = 480 paid minutes, or 8:00 (8.00 decimal hours).',
          'Whether you call it a time sheet calculator or a timesheet calculator, the goal is identical: accurate daily logs, clean weekly totals, and clear separation between regular hours and overtime. You can also switch between US Federal 40-hour weekly overtime, California daily overtime, or custom thresholds.',
        ],
        illustration: 'overtime',
      },
      {
        heading: 'Who Uses This Free Timesheet Calculator?',
        paragraphs: [
          'Hourly employees use it to double-check a weekly payslip before payday. Small business owners and managers use it to verify employee timesheets with breaks, export clean CSV summaries, or print a signed copy.',
          'Freelancers and contractors use the decimal hours output to bill clients accurately without doing manual base-60 minute math, while shift workers rely on automatic overnight detection for late-night schedules.',
        ],
        illustration: 'payroll',
      },
    ],
    useCases: [
      {
        title: 'Checking a Weekly Payslip',
        description: 'Verify your regular hours, lunch deductions, and 1.5x overtime before payroll runs.',
        href: '/overtime-calculator/',
        linkLabel: 'Open Overtime Calculator',
      },
      {
        title: 'Preparing Small Team Payroll',
        description: 'Total employee timesheets with breaks and convert minutes into payroll-ready decimals.',
        href: '/payroll-hours-calculator/',
        linkLabel: 'Open Payroll Hours Calculator',
      },
      {
        title: 'Biweekly Pay Period Review',
        description: 'Track Week 1 and Week 2 separately so per-week overtime is never missed.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Timesheet',
      },
      {
        title: 'Printing a Paper Time Card',
        description: 'Format punch-style in/out rows and print with employee and supervisor signature lines.',
        href: '/time-card-calculator/',
        linkLabel: 'Open Time Card Calculator',
      },
    ],
    commonMistakes: [
      'Treating 8:30 as 8.30 decimal hours — 30 minutes is 0.50 hours, not 0.30.',
      'Forgetting to subtract an unpaid 30-minute or 60-minute meal break.',
      'Averaging two weeks together on a biweekly timesheet instead of checking overtime per workweek.',
      'Confusing 5:00 AM and 5:00 PM when entering short numbers without AM/PM.',
    ],
    faqs: [
      {
        question: 'How many paid hours are 9:00 AM to 5:30 PM with a 30-minute lunch?',
        answer: 'That shift is 8 paid hours. The elapsed time is 8 hours 30 minutes, then subtract the 30-minute unpaid lunch.',
      },
      {
        question: 'How do I calculate my time sheet hours?',
        answer: 'Subtract clock in from clock out, subtract any unpaid break, and add the daily results together.',
      },
      {
        question: 'Does it subtract lunch breaks?',
        answer: 'Yes. Type the unpaid break in minutes for each day and it is removed from that day.',
      },
      {
        question: 'Can it calculate overnight shifts?',
        answer: 'Yes. If clock out is earlier than clock in, the calculator treats it as the next day.',
      },
      {
        question: 'How is overtime shown when I work 42.5 hours in one week?',
        answer: 'Under the federal 40-hour workweek threshold, 40 hours are regular and the remaining 2.5 hours are overtime. State rules may differ.',
      },
    ],
    relatedTools: [
      { href: '/timesheet-calculator-with-lunch/', label: 'Timesheet Calculator with Lunch' },
      { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet Calculator' },
      { href: '/overtime-calculator/', label: 'Overtime Calculator' },
      { href: '/decimal-hours-calculator/', label: 'Convert Hours to Decimal' },
      { href: '/time-card-calculator/', label: 'Time Card Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/how-to-calculate-timesheet-hours/', label: 'How to Calculate Timesheet Hours (Step by Step)' },
      { href: '/blog/timesheet-mistakes/', label: '10 Timesheet Mistakes That Cost You Money' },
      { href: '/blog/timesheet-calculator-excel-google-sheets/', label: 'Excel & Google Sheets Timesheet Template' },
    ],
  },

  '/overtime-calculator/': {
    slug: '/overtime-calculator/',
    breadcrumbLabel: 'Overtime',
    title: 'Overtime Calculator: Weekly, Daily & Double Time',
    metaDescription:
      'Calculate overtime hours and pay from your timesheet. Weekly 40-hour rule, California daily overtime and double time options. Free, no sign-up.',
    h1: 'Overtime Calculator',
    subtitle: 'Split regular and overtime hours and see overtime pay at 1.5x or 2x.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'Under US federal law, non-exempt employees earn at least 1.5 times their regular rate for hours over 40 in a workweek. Some states, such as California, also require daily overtime. Enter your hours and rate above to split regular and overtime pay instantly.',
    howToSteps: [
      'Choose your Overtime Rule in the selector above: US Federal (40h/week), California (daily 8/12 + 7th day), or Custom.',
      'Enter your hourly rate so the calculator can compute regular pay, 1.5x overtime pay, and 2x double-time pay.',
      'Enter your daily clock-in, clock-out, and unpaid break minutes to view your split and gross total.',
    ],
    formulas: [
      'Federal Overtime = max(0, Weekly Paid Hours - 40) x Rate x 1.5',
      'California 1.5x  = Hours over 8 up to 12/day (or first 8h on 7th consecutive day)',
      'California 2.0x  = Hours over 12/day (or over 8h on 7th consecutive day)',
    ],
    workedExampleIntro:
      'Example: A non-exempt employee works 45 paid hours in one workweek at $20.00/hour under the US Federal 40-hour rule:',
    workedExampleTable: {
      headers: ['Pay Type', 'Hours', 'Hourly Rate', 'Multiplier', 'Subtotal'],
      rows: [
        ['Regular Pay', '40.00', '$20.00', '1.0x', '$800.00'],
        ['Overtime Pay', '5.00', '$30.00', '1.5x', '$150.00'],
        ['Total Gross Pay', '45.00', '—', '—', '$950.00'],
      ],
    },
    workedExampleSummary:
      'Notice that the 5 overtime hours earn $30.00/hour instead of $20.00/hour, adding $150.00 to the $800.00 base pay for a total of $950.00 gross before taxes.',
    topicSections: [
      {
        heading: 'How to Calculate Overtime Pay (Weekly vs Daily)',
        paragraphs: [
          'Under the Fair Labor Standards Act (FLSA), federal overtime is measured strictly by the 40-hour workweek — not by an 8-hour day. You could work four 10-hour days (40 hours total) and owe zero federal overtime.',
          'Daily overtime states such as California, Alaska, and Nevada add daily thresholds on top of the weekly rule. Selecting California in our calculator applies daily 1.5x after 8 hours, 2x double time after 12 hours, and 7th-day protections without double-counting hours.',
        ],
        illustration: 'overtime',
      },
      {
        heading: 'California Overtime Rules & Double Time',
        paragraphs: [
          'In California, non-exempt employees generally earn 1.5x their regular rate for hours worked over 8 and up to 12 in a workday, and for the first 8 hours worked on the 7th consecutive workday in a workweek.',
          'Double time (2x) applies to hours worked over 12 in any workday and hours worked over 8 on the 7th consecutive workday in a workweek. Last reviewed: December 29, 2026.',
        ],
        externalSource: {
          label: 'California DIR Overtime FAQ (dir.ca.gov)',
          href: 'https://www.dir.ca.gov/dlse/FAQ_Overtime.htm',
        },
      },
      {
        heading: 'Who Is Exempt and Outside the United States',
        paragraphs: [
          'Certain salaried executive, administrative, and professional roles may be exempt from overtime under US Department of Labor (DOL) rules if they meet both salary-level and duties tests. Outside the US, overtime thresholds vary by country (for example, 44 hours in parts of Canada) — use the Custom Threshold option above to match your local rules.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #22: Hours Worked',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
        },
      },
    ],
    useCases: [
      {
        title: 'Checking Overtime on a Payslip',
        description: 'Confirm your 1.5x and 2x hours match your employer’s payroll stub.',
        href: '/time-and-a-half-calculator/',
        linkLabel: 'Calculate Time and a Half Rate',
      },
      {
        title: 'Biweekly Overtime Verification',
        description: 'Check each 7-day workweek separately across a 14-day pay period.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Calculator',
      },
      {
        title: 'Budgeting for an Extra Shift',
        description: 'See how picking up an extra 8-hour shift impacts your gross pay.',
        href: '/payroll-hours-calculator/',
        linkLabel: 'Open Payroll Calculator',
      },
    ],
    commonMistakes: [
      'Averaging 45 hours in Week 1 and 35 hours in Week 2 as "80 regular hours" — federal law judges each workweek separately.',
      'Counting paid time off (PTO) or holiday hours toward the 40-hour overtime threshold when not actually worked.',
      'Forgetting that California requires daily overtime after 8 hours even if weekly hours are under 40.',
    ],
    faqs: [
      {
        question: 'How is overtime calculated?',
        answer: 'Multiply your regular hourly rate by 1.5 and then by the number of overtime hours.',
      },
      {
        question: 'Is overtime after 8 hours a day?',
        answer: 'Not under federal law. California and a few other places have daily overtime rules.',
      },
      {
        question: 'What is double time?',
        answer: '2 times the regular rate. California requires it after 12 hours in a workday, among other cases.',
      },
      {
        question: 'Do holidays count as overtime?',
        answer: 'Holiday work is not automatically overtime under federal law.',
      },
      {
        question: 'Can overtime be averaged over two weeks?',
        answer: 'Generally no; each workweek stands alone.',
      },
    ],
    relatedTools: [
      { href: '/time-and-a-half-calculator/', label: 'Time and a Half Calculator' },
      { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet Calculator' },
      { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/california-overtime-guide/', label: 'California Overtime Rules Explained' },
      { href: '/blog/biweekly-pay-overtime/', label: 'Biweekly Pay and Overtime: Why 80 Hours Is Not the Test' },
    ],
  },

  '/time-and-a-half-calculator/': {
    slug: '/time-and-a-half-calculator/',
    breadcrumbLabel: 'Time and a Half',
    title: 'Time and a Half Calculator: Find Your OT Rate',
    metaDescription:
      'Enter your hourly wage to get your time and a half rate and total overtime pay. Includes a ready chart for common wages. Free and instant.',
    h1: 'Time and a Half Calculator',
    subtitle: 'Your hourly rate x 1.5, with a wage chart and overtime totals.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'Time and a half is your hourly rate multiplied by 1.5. At $15 an hour it is $22.50; at $20 an hour it is $30. Enter your wage above to see your overtime rate and what any number of overtime hours pays.',
    howToSteps: [
      'Enter your regular hourly wage in dollars (for example, 18.00 or 20.00).',
      'Type the number of overtime hours you worked (decimals like 2.5 are supported).',
      'Toggle between 1.5x (time and a half) and 2.0x (double time), or expand the full weekly timesheet below.',
    ],
    formulas: [
      'Time and a half rate = Regular hourly rate x 1.5',
      'Total overtime pay   = Regular hourly rate x 1.5 x Overtime hours',
    ],
    workedExampleIntro:
      'Quick reference chart for common US hourly wages from $10 to $40/hour at 1.5x time and a half:',
    workedExampleTable: {
      headers: ['Regular Rate', '1.5x OT Rate', '5 Hours OT Pay', '10 Hours OT Pay'],
      rows: [
        ['$12.00/hr', '$18.00/hr', '$90.00', '$180.00'],
        ['$15.00/hr', '$22.50/hr', '$112.50', '$225.00'],
        ['$18.00/hr', '$27.00/hr', '$135.00', '$270.00'],
        ['$20.00/hr', '$30.00/hr', '$150.00', '$300.00'],
        ['$25.00/hr', '$37.50/hr', '$187.50', '$375.00'],
        ['$30.00/hr', '$45.00/hr', '$225.00', '$450.00'],
        ['$40.00/hr', '$60.00/hr', '$300.00', '$600.00'],
      ],
    },
    workedExampleSummary:
      'Example: At $18/hour, your time and a half rate is $27.00/hour. Working 5 hours of overtime adds $135.00 to your gross paycheck.',
    topicSections: [
      {
        heading: 'When Is Time and a Half Paid?',
        paragraphs: [
          'Under US federal law, non-exempt employees receive time and a half for hours actually worked beyond 40 in a single workweek. Working on a Saturday, Sunday, or federal holiday does not automatically trigger time and a half unless those hours push you past 40 hours (or a union contract or state law specifies otherwise).',
        ],
        illustration: 'overtime',
      },
      {
        heading: 'Time and a Half for Salaried Employees',
        paragraphs: [
          'Salaried non-exempt employees can still qualify for time and a half. Divide the weekly salary by the regular hours it covers to find the regular hourly rate, then multiply by 1.5 for overtime hours. Exempt salaried workers generally do not receive overtime.',
        ],
        externalSource: {
          label: 'US DOL Overtime Pay Guidance',
          href: 'https://www.dol.gov/agencies/whd/overtime',
        },
      },
    ],
    useCases: [
      {
        title: 'Earnings from an Extra Shift',
        description: 'Check how much picking up an extra 8-hour overtime shift will add before taxes.',
        href: '/overtime-calculator/',
        linkLabel: 'Open Full Overtime Calculator',
      },
      {
        title: 'Payroll Double-Check',
        description: 'Verify your employer’s 1.5x rate calculation on your pay stub.',
        href: '/payroll-hours-calculator/',
        linkLabel: 'Open Payroll Hours Calculator',
      },
      {
        title: 'Weekly Timesheet Entry',
        description: 'Log your daily clock-in and clock-out times for the full week.',
        href: '/',
        linkLabel: 'Open Time Sheet Calculator',
      },
    ],
    commonMistakes: [
      'Multiplying by 0.5 instead of 1.5 when calculating total overtime pay (0.5x is only the extra premium, not the full OT rate).',
      'Applying time and a half to PTO or paid holiday hours that were not actually worked.',
    ],
    faqs: [
      { question: 'What is time and a half for $15?', answer: '$22.50 per hour.' },
      { question: 'What is time and a half for $18?', answer: '$27.00 per hour.' },
      { question: 'What is time and a half for $20?', answer: '$30.00 per hour.' },
      {
        question: 'Is time and a half required on weekends?',
        answer: 'Not by federal law, unless those hours take you past 40 in the week. State law or contracts may add more.',
      },
      {
        question: 'How do I calculate 10 hours of time and a half?',
        answer: 'Multiply your rate by 1.5, then by 10.',
      },
    ],
    relatedTools: [
      { href: '/overtime-calculator/', label: 'Overtime Calculator' },
      { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/time-and-a-half-explained/', label: 'Time and a Half Explained with Examples' },
      { href: '/blog/california-overtime-guide/', label: 'California Overtime Rules Explained' },
    ],
  },

  '/clock-out-calculator/': {
    slug: '/clock-out-calculator/',
    breadcrumbLabel: 'Clock Out',
    title: 'Clock Out Calculator: What Time Should I Leave?',
    metaDescription:
      'Enter your clock in time, shift length and lunch to see exactly what time to clock out. Also shows the time you reach 40 hours. Free.',
    h1: 'Clock Out Calculator',
    subtitle: 'Start time + hours you need + unpaid break = your clock out time.',
    quickAnswer:
      'Your clock out time is your clock in time plus the hours you need to work plus your unpaid break. Clock in at 8:30 AM for 8 hours with a 30-minute lunch and you clock out at 5:00 PM. Enter your start time above for your exact leave time.',
    howToSteps: [
      'Enter the time you clocked in (for example, 8:30 AM or 07:00).',
      'Select your target paid hours (8h, 7.5h, 4h, or type how many hours you have worked so far to stop at 40h).',
      'Enter your unpaid lunch break in minutes — your exact clock-out time updates immediately.',
    ],
    formulas: [
      'Clock-out time = Clock-in time + Target paid hours + Unpaid break',
      'Friday leave time = Last clock-in + (40 - Mon–Thu hours) + Unpaid break',
    ],
    workedExampleIntro: 'Quick clock-out reference chart for an 8-hour paid shift with a 30-minute or 60-minute unpaid lunch:',
    workedExampleTable: {
      headers: ['Clock In Time', 'No Break (8h)', '30-Min Lunch', '60-Min Lunch'],
      rows: [
        ['6:00 AM', '2:00 PM', '2:30 PM', '3:00 PM'],
        ['7:00 AM', '3:00 PM', '3:30 PM', '4:00 PM'],
        ['8:00 AM', '4:00 PM', '4:30 PM', '5:00 PM'],
        ['8:30 AM', '4:30 PM', '5:00 PM', '5:30 PM'],
        ['9:00 AM', '5:00 PM', '5:30 PM', '6:00 PM'],
        ['10:00 AM', '6:00 PM', '6:30 PM', '7:00 PM'],
      ],
    },
    workedExampleSummary:
      'Every unpaid break minute pushes your clock-out time later by one minute. If you start at 9:00 AM for 8 paid hours with a 30-minute lunch, you leave at 5:30 PM.',
    topicSections: [
      {
        heading: 'How to Finish a 40-Hour Week Without Overtime',
        paragraphs: [
          'If your employer caps schedules at 40 hours per week, add up your Monday through Thursday paid hours, subtract that total from 40, and enter the remaining hours into the calculator above. For example, if you worked 33.5 hours Mon–Thu and clock in at 8:00 AM Friday with a 30-minute lunch, you have 6.5 hours left and should clock out at 3:00 PM.',
        ],
        illustration: 'clockout',
      },
      {
        heading: 'Avoiding Accidental Overtime',
        paragraphs: [
          'Clocking in 5 minutes early and leaving 5 minutes late adds 50 minutes over a 5-day week. Using a reverse clock-out check before Friday afternoon helps you stay within approved hours.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Stopping at Exactly 40 Hours on Friday',
        description: 'Use the 40-hour cap field to find your exact Friday departure time.',
        href: '/overtime-calculator/',
        linkLabel: 'Check Overtime Rules',
      },
      {
        title: 'Planning an 8-Hour Shift with Lunch',
        description: 'See how a 30, 45, or 60-minute lunch shifts your end of day.',
        href: '/timesheet-calculator-with-lunch/',
        linkLabel: 'Open Lunch Break Calculator',
      },
      {
        title: 'Logging Punch Times',
        description: 'Verify rounded punch-in and punch-out times.',
        href: '/time-clock-calculator/',
        linkLabel: 'Open Time Clock Calculator',
      },
    ],
    commonMistakes: [
      'Forgetting to add your unpaid 30-minute or 60-minute lunch to an 8-hour shift (9 to 5 with a 30-min lunch is only 7.5 paid hours).',
      'Ignoring 7-minute rounding rules when punching out near the top of the hour.',
    ],
    faqs: [
      {
        question: 'If I clock in at 9, when do I clock out for 8 hours?',
        answer: 'At 5:00 with no unpaid break, or 5:30 with a 30-minute lunch.',
      },
      {
        question: 'What time do I clock out if I start at 7:00 with a 1-hour lunch?',
        answer: 'For 8 paid hours, clock out at 4:00 PM.',
      },
      {
        question: 'How do I finish exactly 40 hours?',
        answer: 'Subtract hours already worked from 40 and add the remainder, plus break, to your last clock in time.',
      },
      {
        question: 'Does the break change my clock out time?',
        answer: 'Yes. Every unpaid minute pushes the clock out time later by one minute.',
      },
      {
        question: 'Can it handle night shifts?',
        answer: 'Yes. A result after midnight is marked as the next day.',
      },
    ],
    relatedTools: [
      { href: '/timesheet-calculator-with-lunch/', label: 'Lunch Break Calculator' },
      { href: '/time-clock-calculator/', label: 'Time Clock Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
      { href: '/overtime-calculator/', label: 'Overtime Pay Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/what-time-should-i-clock-out/', label: 'What Time Should I Clock Out? Quick Charts' },
      { href: '/blog/night-shift-hours/', label: 'How to Calculate Night Shift and Overnight Hours' },
    ],
  },

  '/timesheet-calculator-with-lunch/': {
    slug: '/timesheet-calculator-with-lunch/',
    breadcrumbLabel: 'Lunch Break',
    title: 'Timesheet Calculator with Lunch Break Deduction',
    metaDescription:
      'Timesheet calculator with lunch: deduct 30, 45 or 60 minute breaks, or enter lunch out and lunch in times. See daily and weekly paid hours instantly.',
    h1: 'Timesheet Calculator with Lunch Breaks',
    subtitle: 'Deduct unpaid meal breaks from every day and see true paid hours.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'To calculate hours with lunch, subtract the unpaid meal break from the time between clock in and clock out. For example, 8:00 AM to 4:30 PM with a 30-minute lunch is 8 paid hours. Enter your times and lunch length above for daily and weekly totals.',
    howToSteps: [
      'Click a quick lunch chip (30, 45, or 60 min) or switch to "Use Lunch Out / In" to enter exact meal punch times.',
      'Enter your Clock In and Clock Out times for each day.',
      'Review your daily and weekly paid hours after lunch deductions.',
    ],
    formulas: [
      'Paid hours = (Clock out - Clock in) - Unpaid meal break',
      'With Lunch Punches = (Lunch out - Clock in) + (Clock out - Lunch in)',
    ],
    workedExampleIntro: 'How different unpaid lunch durations affect the same 8:00 AM to 5:00 PM workday:',
    workedExampleTable: {
      headers: ['Shift Window', 'Unpaid Lunch', 'Paid Hours (HH:MM)', 'Decimal Hours'],
      rows: [
        ['8:00 AM – 5:00 PM', '30 minutes', '8:30', '8.50'],
        ['8:00 AM – 5:00 PM', '45 minutes', '8:15', '8.25'],
        ['8:00 AM – 5:00 PM', '60 minutes', '8:00', '8.00'],
      ],
    },
    workedExampleSummary:
      'A 45-minute lunch removes 0.75 hours per day (3.75 hours over a 5-day week), while a 60-minute lunch removes 1.00 hour per day.',
    topicSections: [
      {
        heading: 'Paid vs Unpaid Breaks Under US Rules',
        paragraphs: [
          'Under US federal rules (FLSA), short rest breaks lasting roughly 5 to 20 minutes are generally counted as paid work time. Bona fide meal periods (usually 30 minutes or more) where the employee is completely relieved from duty may be unpaid.',
          'State meal-period laws differ — some states mandate specific meal break timing and penalties. Always verify your state labor rules.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #22: Hours Worked',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
        },
        illustration: 'lunch',
      },
      {
        heading: 'Two Breaks in One Day',
        paragraphs: [
          'If you take two unpaid breaks in a long shift (such as a 30-minute lunch and a 30-minute dinner on a 12-hour nursing or retail shift), enter the combined unpaid minutes (60) or use the "+ 2nd Shift" button to log each work block separately.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Office Staff with Unpaid Lunch',
        description: 'Deduct 30, 45, or 60-minute lunches across a 5-day week.',
        href: '/30-minute-lunch-break-calculator/',
        linkLabel: 'Open 30-Minute Lunch Calculator',
      },
      {
        title: 'Nursing & Retail Split Shifts',
        description: 'Log morning and evening blocks with separate meal deductions.',
        href: '/hours-worked-calculator/',
        linkLabel: 'Open Hours Worked Calculator',
      },
      {
        title: 'Converting Lunch Minutes to Decimals',
        description: 'See why 45 minutes equals 0.75 decimal hours in payroll.',
        href: '/decimal-hours-calculator/',
        linkLabel: 'Open Decimal Hours Chart',
      },
    ],
    commonMistakes: [
      'Auto-deducting a 30-minute lunch that the employee actually worked through.',
      'Subtracting 0.30 instead of 0.50 decimal hours for a 30-minute break.',
      'Deducting paid 15-minute rest breaks as if they were unpaid meal periods.',
    ],
    faqs: [
      {
        question: 'How do I calculate hours worked with a 30-minute lunch?',
        answer: 'Time between clock in and out minus 30 minutes. 9:00 to 5:30 gives 8 hours.',
      },
      {
        question: 'Is a 30-minute lunch break paid?',
        answer: 'Under US federal rules a bona fide meal period where you are fully relieved of duty is usually unpaid. State law or contract may differ.',
      },
      {
        question: 'Are 15-minute breaks paid?',
        answer: 'Short rest breaks of about 5 to 20 minutes count as hours worked under US federal rules.',
      },
      {
        question: 'What if I work through lunch?',
        answer: 'Time spent working is work time, so do not deduct it.',
      },
      {
        question: 'What is 45 minutes in decimal hours?',
        answer: '45 minutes is 0.75 hours.',
      },
    ],
    relatedTools: [
      { href: '/30-minute-lunch-break-calculator/', label: '30-Minute Lunch Break Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
      { href: '/decimal-hours-calculator/', label: 'Decimal Hours Calculator' },
      { href: '/clock-out-calculator/', label: 'What Time Should I Clock Out?' },
    ],
    relatedBlogs: [
      { href: '/blog/paid-vs-unpaid-breaks/', label: 'Paid vs Unpaid Breaks: What Counts as Work Time' },
      { href: '/blog/timesheet-mistakes/', label: '10 Timesheet Mistakes That Cost You Money' },
    ],
  },

  '/30-minute-lunch-break-calculator/': {
    slug: '/30-minute-lunch-break-calculator/',
    breadcrumbLabel: '30-Minute Lunch Break',
    title: '30-Minute Lunch Break Calculator - Paid Hours, Free',
    metaDescription:
      'See how a 30-minute lunch break affects your paid hours and pay. Enter start and end times for instant daily and weekly totals. Free.',
    h1: '30-Minute Lunch Break Calculator',
    subtitle: 'Exactly what a half-hour unpaid lunch does to your day, week and pay.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'A 30-minute unpaid lunch removes 0.50 hours from your paid day. A 9:00 AM to 5:30 PM shift is 8.5 hours on site but 8.0 paid hours, and 2.5 hours a week over five days. Enter your start and end times above to see your exact paid hours and pay.',
    howToSteps: [
      'The break is pre-set to 30 minutes per day (you can still edit any row if a day differs).',
      'Enter your Clock In and Clock Out times for each workday.',
      'Compare your "Without lunch deduction" and "With lunch deduction" totals right below the calculator.',
    ],
    formulas: [
      '30 minutes = 30 / 60 = 0.50 decimal hours',
      '5 days x 30 minutes = 150 minutes = 2.50 hours per week',
    ],
    workedExampleIntro: 'Common 8-hour and 8.5-hour shifts with a 30-minute unpaid lunch break:',
    workedExampleTable: {
      headers: ['Shift', 'Time On Site', 'Unpaid Lunch', 'Paid Hours'],
      rows: [
        ['9:00 AM – 5:00 PM', '8.00 hrs', '30 min (0.50)', '7.50 hrs (7:30)'],
        ['9:00 AM – 5:30 PM', '8.50 hrs', '30 min (0.50)', '8.00 hrs (8:00)'],
        ['8:00 AM – 4:30 PM', '8.50 hrs', '30 min (0.50)', '8.00 hrs (8:00)'],
        ['7:00 AM – 3:30 PM', '8.50 hrs', '30 min (0.50)', '8.00 hrs (8:00)'],
      ],
    },
    workedExampleSummary:
      'Over a 52-week year at 5 days per week, a daily 30-minute unpaid lunch equals 130 hours of unpaid meal time — or $2,600/year at $20/hour if you are comparing on-site time to paid time.',
    topicSections: [
      {
        heading: '30 Minutes = 0.50 Hours (Not 0.30)',
        paragraphs: [
          'The most common payroll mistake with a 30-minute lunch is subtracting 0.30 instead of 0.50. Because an hour has 60 minutes, 30 minutes is half an hour (0.50). Always convert minutes to decimals before subtracting from decimal hours.',
        ],
        illustration: 'lunch',
      },
      {
        heading: 'Is a 30-Minute Lunch Paid or Unpaid?',
        paragraphs: [
          'Under US federal rules, a 30-minute meal period is unpaid only if you are completely relieved of duty. If you eat at your desk while answering phones or covering a register, that time is work time and must be paid.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #22: Hours Worked',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
        },
      },
    ],
    useCases: [
      {
        title: 'Checking Auto-Deducted Lunches',
        description: 'Verify that an automatic 30-minute deduction matches breaks you actually took.',
        href: '/timesheet-calculator-with-lunch/',
        linkLabel: 'Open Flexible Lunch Calculator',
      },
      {
        title: 'Planning an 8-Hour Paid Day',
        description: 'Find your exact departure time when a 30-minute lunch is added.',
        href: '/clock-out-calculator/',
        linkLabel: 'Open Clock Out Calculator',
      },
    ],
    commonMistakes: [
      'Assuming 9:00 AM to 5:00 PM with a 30-minute lunch equals 8 paid hours (it equals 7.5 paid hours).',
      'Subtracting 30 minutes even on a day when you only took a 15-minute break or worked through lunch.',
    ],
    faqs: [
      {
        question: 'How many paid hours is 9 to 5 with a 30-minute lunch?',
        answer: '7.5 paid hours (8 hours on site minus 0.5).',
      },
      {
        question: 'What is 30 minutes in decimal hours?',
        answer: '0.50 hours.',
      },
      {
        question: 'How much does a daily 30-minute lunch remove per week?',
        answer: '2.5 hours over five days.',
      },
      {
        question: 'Can my employer auto-deduct 30 minutes?',
        answer: 'Only for a meal period actually taken and duty-free; rules vary - check policy and state law.',
      },
      {
        question: 'What if I only took 20 minutes?',
        answer: 'Deduct only the time actually taken; correct the record with your manager.',
      },
    ],
    relatedTools: [
      { href: '/timesheet-calculator-with-lunch/', label: 'Timesheet Calculator with Lunch' },
      { href: '/clock-out-calculator/', label: 'Clock Out Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/paid-vs-unpaid-breaks/', label: 'Paid vs Unpaid Breaks: What Counts as Work Time' },
      { href: '/blog/decimal-hours-payroll-guide/', label: 'Minutes to Decimal Hours: Payroll Conversion Guide' },
    ],
  },

  '/time-clock-calculator/': {
    slug: '/time-clock-calculator/',
    breadcrumbLabel: 'Time Clock',
    title: 'Free Time Clock Calculator: Punch In & Out Hours',
    metaDescription:
      'Time clock calculator for punch in and punch out times. Supports lunch, rounding and overtime. Free, fast and mobile friendly.',
    h1: 'Free Time Clock Calculator',
    subtitle: 'Turn punch in and punch out times into paid hours, with rounding.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'A time clock calculator converts punch in and punch out times into paid hours. It can also round punches to 5, 6 or 15 minutes if your employer uses rounding. Enter each punch pair above to see daily and weekly totals with breaks removed.',
    howToSteps: [
      'Click "Now" to stamp the current time or type your punch-in and punch-out times.',
      'Select your employer’s Time Rounding rule (None, 5 min, 6 min, or 15 min / 7-minute rule).',
      'Enter unpaid lunch minutes and review daily, weekly, and overtime totals.',
    ],
    formulas: [
      'Quarter-hour rounding (7-minute rule):',
      '  1–7 minutes past the quarter hour  -> rounds DOWN (:00, :15, :30, :45)',
      '  8–14 minutes past the quarter hour -> rounds UP   (:15, :30, :45, :00)',
    ],
    workedExampleIntro: 'How the federal 7-minute rule rounds punch times to the nearest 15 minutes:',
    workedExampleTable: {
      headers: ['Actual Punch', 'Minutes Past Quarter', 'Rounded Punch', 'Direction'],
      rows: [
        ['9:04 AM', '4 min', '9:00 AM', 'Down (-4 min)'],
        ['9:07 AM', '7 min', '9:00 AM', 'Down (-7 min)'],
        ['9:08 AM', '8 min', '9:15 AM', 'Up (+7 min)'],
        ['5:22 PM', '7 min (past 5:15)', '5:15 PM', 'Down (-7 min)'],
        ['5:23 PM', '8 min (past 5:15)', '5:30 PM', 'Up (+7 min)'],
      ],
    },
    workedExampleSummary:
      'For example, punching in at 9:07 AM and out at 5:00 PM with 15-minute rounding gives 8:00 hours (9:07 rounds to 9:00). Punching in at 9:08 AM rounds to 9:15 AM, giving 7:45 hours.',
    topicSections: [
      {
        heading: 'Time Clock Rounding and the 7-Minute Rule',
        paragraphs: [
          'Under 29 CFR 785.48(b), employers may round employee punch times to the nearest 5 minutes, one-tenth of an hour (6 minutes), or quarter hour (15 minutes), provided the rounding arrangement averages out over time so employees are not systematically underpaid.',
        ],
        externalSource: {
          label: '29 CFR 785.48(b) — eCFR',
          href: 'https://www.ecfr.gov/current/title-29/part-785/section-785.48',
        },
        illustration: 'howto',
      },
      {
        heading: 'Missed Punches & Calculator vs Time Clock Software',
        paragraphs: [
          'If you miss a punch, write down the exact time you started or left, add a note for your supervisor, and have it corrected before payroll closes. Note that this free time clock calculator computes hours from punches you enter — it does not record live attendance for a team.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Verifying a Punch Report',
        description: 'Compare your raw punch times against rounded payroll totals.',
        href: '/time-card-calculator/',
        linkLabel: 'Open Time Card Calculator',
      },
      {
        title: 'Converting Punches to Decimals',
        description: 'Turn rounded punch totals into decimal hours for payroll.',
        href: '/decimal-hours-calculator/',
        linkLabel: 'Open Decimal Hours Calculator',
      },
    ],
    commonMistakes: [
      'Always rounding in the employer’s favor (federal rules require symmetric rounding).',
      'Forgetting to log a lunch-out and lunch-in punch on long shifts.',
    ],
    faqs: [
      {
        question: 'What is the 7-minute rule?',
        answer: 'With quarter-hour rounding, 1 to 7 extra minutes round down and 8 to 14 minutes round up.',
      },
      {
        question: 'Can an employer always round down?',
        answer: 'No. Rounding practices must not systematically short employees over time.',
      },
      {
        question: 'Does this work as a time clock?',
        answer: 'It calculates hours from punch times you enter. It does not record attendance for a team.',
      },
      {
        question: 'How do I calculate clock in and clock out time?',
        answer: 'Subtract clock in from clock out, then remove unpaid breaks.',
      },
      {
        question: 'Is there an app?',
        answer: 'The page works in any mobile browser and can be added to your home screen.',
      },
    ],
    relatedTools: [
      { href: '/clock-out-calculator/', label: 'Clock Out Calculator' },
      { href: '/time-card-calculator/', label: 'Time Card Calculator' },
      { href: '/decimal-hours-calculator/', label: 'Decimal Time Converter' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/7-minute-rule-time-clock/', label: 'The 7-Minute Rule for Time Clock Rounding' },
      { href: '/blog/time-card-vs-timesheet/', label: 'Time Card vs Timesheet: What Is the Difference?' },
    ],
  },

  '/time-off-calculator/': {
    slug: '/time-off-calculator/',
    breadcrumbLabel: 'Time Off',
    title: 'Time Off Calculator - PTO Accrual & Balance, Free',
    metaDescription:
      "Time off calculator: estimate PTO accrual per pay period, current balance and hours available. Free and instant - check your employer's policy for exact rules.",
    h1: 'Time Off Calculator (PTO Accrual)',
    subtitle: 'Estimate accrued PTO, current balance and projected year-end hours.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'PTO usually accrues as a fraction of hours worked or a fixed amount each pay period. At 0.0385 hours per hour worked, a 40-hour week earns about 1.54 PTO hours - roughly 10 days a year. Enter your accrual rate and hours above to estimate your balance.',
    howToSteps: [
      'Choose how your PTO accrues: Per Hour Worked, Per Pay Period, or Front-Loaded Yearly.',
      'Enter your accrual rate, hours or pay periods completed, starting balance, and PTO already used.',
      'Add an optional carryover cap to see your current balance and projected year-end hours.',
    ],
    formulas: [
      'Per-hour accrual rate = Annual PTO hours / 2,080   (80h / 2080 = 0.0385 hrs/hr)',
      'Current PTO balance   = Starting balance + Earned PTO - PTO used',
    ],
    workedExampleIntro: 'Standard full-time (2,080 hours/year) PTO accrual benchmarks:',
    workedExampleTable: {
      headers: ['Annual Allowance', 'Hours / Year', 'Per Hour Worked', 'Per Biweekly Paycheck (26x)'],
      rows: [
        ['10 days (2 weeks)', '80 hours', '0.0385 hrs', '3.08 hrs'],
        ['15 days (3 weeks)', '120 hours', '0.0577 hrs', '4.62 hrs'],
        ['20 days (4 weeks)', '160 hours', '0.0769 hrs', '6.15 hrs'],
      ],
    },
    workedExampleSummary:
      'Example: With a 10-day (80-hour) annual policy, after 1,040 hours worked (half a year), you earn 40.04 PTO hours. Subtracting 16 hours used leaves 24.04 hours (3.0 days).',
    topicSections: [
      {
        heading: 'How PTO Accrual, Carryover, and Caps Work',
        paragraphs: [
          'Employers typically use one of three methods: per-hour accrual (earned on every hour worked), per-pay-period accrual (fixed hours added each paycheck), or front-loaded annual grants (all hours available January 1).',
          'Many policies include a carryover cap (for example, max 40 or 80 unused hours rolling into next year) or a "use-it-or-lose-it" rule where allowed by state law.',
        ],
        illustration: 'calendar',
      },
      {
        heading: 'Does PTO Count Toward Overtime?',
        paragraphs: [
          'Under US federal rules, overtime is based on hours actually worked. Paid time off, vacation, and sick days generally do not count toward the 40-hour overtime threshold unless your employer policy or union contract says otherwise.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #22: Hours Worked',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
        },
      },
    ],
    useCases: [
      {
        title: 'Planning Upcoming Leave',
        description: 'Check whether you will have enough accrued PTO before booking a trip.',
        href: '/biweekly-timesheet-calculator/',
        linkLabel: 'Open Biweekly Timesheet',
      },
      {
        title: 'Estimating First-Year Accrual',
        description: 'Compare 10-day vs 15-day job offer PTO rates.',
        href: '/weekly-hours-calculator/',
        linkLabel: 'Open Weekly Hours Calculator',
      },
    ],
    commonMistakes: [
      'Assuming PTO hours count toward weekly 40-hour overtime.',
      'Forgetting an employer’s annual carryover cap at year-end.',
    ],
    faqs: [
      {
        question: 'How does PTO accrual work?',
        answer: 'You earn a small amount of paid time off for hours worked or each pay period, up to your yearly allowance.',
      },
      {
        question: 'How many hours is one PTO day?',
        answer: 'Usually 8 hours for a full-time schedule; part-time is pro-rated.',
      },
      {
        question: 'Does PTO count toward overtime?',
        answer: 'Generally no under federal rules - overtime is based on hours actually worked. Policy may differ.',
      },
      {
        question: 'What is a carryover cap?',
        answer: 'The maximum unused PTO you may keep into the next year.',
      },
      {
        question: 'Is this my exact balance?',
        answer: "No - it is an estimate. Your employer's policy and payroll record are authoritative.",
      },
    ],
    relatedTools: [
      { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet Calculator' },
      { href: '/weekly-hours-calculator/', label: 'Weekly Hours Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/pto-accrual-explained/', label: 'PTO Accrual Explained: How Paid Time Off Builds Up' },
      { href: '/blog/biweekly-pay-overtime/', label: 'Biweekly Pay and Overtime' },
    ],
  },

  '/hours-worked-calculator/': {
    slug: '/hours-worked-calculator/',
    breadcrumbLabel: 'Hours Worked',
    title: 'Hours Worked Calculator - How Many Hours Did I Work?',
    metaDescription:
      'Hours worked calculator: enter start and end times to see exactly how many hours you worked today or this week, breaks deducted. Free.',
    h1: 'Hours Worked Calculator',
    subtitle: 'How many hours did you work today - and this week so far?',
    quickAnswer:
      'Your hours worked are your end time minus your start time minus unpaid breaks. From 8:30 AM to 5:00 PM with a 30-minute break you worked 8 hours. Enter today’s times above, then add days to see your week total and how far you are from 40 hours.',
    howToSteps: [
      'Enter today’s Clock In, Clock Out, and unpaid break minutes in the large row above.',
      'Click "+ Add Day" to log additional shifts from earlier in the week.',
      'Check the 40-hour progress strip below to see how many hours remain before overtime.',
    ],
    formulas: [
      'Today’s hours = (End time - Start time) - Unpaid break',
      'Hours left to 40 = max(0, 40 - Week total)',
    ],
    workedExampleIntro: 'Example of logging today’s shift plus earlier days in the week:',
    workedExampleTable: {
      headers: ['Shift', 'Start', 'End', 'Break', 'Paid Hours'],
      rows: [
        ['Day 1', '8:30 AM', '5:00 PM', '30 min', '8:00 (8.00)'],
        ['Day 2', '9:00 AM', '5:30 PM', '30 min', '8:00 (8.00)'],
        ['Day 3 (Overnight)', '10:00 PM', '6:00 AM', '30 min', '7:30 (7.50)'],
        ['Running Total', '—', '—', '90 min', '23:30 (23.50)'],
      ],
    },
    workedExampleSummary:
      'After 23.50 hours worked across three shifts, you have 16.50 regular hours remaining before reaching the 40-hour weekly threshold.',
    topicSections: [
      {
        heading: 'Hours Worked Today vs This Week',
        paragraphs: [
          'Use this single-day-first view when you just clocked out and want a quick check on today’s shift — including overnight shifts past midnight or split shifts using "+ 2nd Shift".',
          'When you add earlier days of the week, the running total and 40-hour progress bar update live so part-time and hourly workers can track weekly caps.',
        ],
        illustration: 'howto',
      },
      {
        heading: 'Checking Your Payslip',
        paragraphs: [
          'Compare the decimal hours column (for example, 23.50) directly against your payroll stub. If your employer deducts a 30-minute lunch automatically, verify that your break column matches.',
        ],
      },
    ],
    useCases: [
      {
        title: 'Checking Today’s Shift',
        description: 'Quickly total a single shift with or without a lunch break.',
        href: '/clock-out-calculator/',
        linkLabel: 'Open Clock Out Calculator',
      },
      {
        title: 'Learning the Manual Method',
        description: 'See the step-by-step formula and 24-hour subtraction method.',
        href: '/work-hours-calculator/',
        linkLabel: 'Open Work Hours Calculator',
      },
      {
        title: 'Tracking a Full 7-Day Week',
        description: 'View Monday through Sunday in a weekly grid.',
        href: '/weekly-hours-calculator/',
        linkLabel: 'Open Weekly Hours Calculator',
      },
    ],
    commonMistakes: [
      'Forgetting to add 24 hours mentally when a shift crosses midnight.',
      'Confusing 7 hours 45 minutes (7.75) with 7.45 on a timesheet.',
    ],
    faqs: [
      {
        question: 'How many hours have I worked today?',
        answer: 'Enter start, end and break above; the total updates instantly.',
      },
      {
        question: 'How many hours is 9 to 5 with lunch?',
        answer: '7.5 paid hours with a 30-minute unpaid lunch.',
      },
      {
        question: 'Do breaks count as hours worked?',
        answer: 'Short paid rest breaks usually do; duty-free meal periods usually do not.',
      },
      {
        question: 'How do I total a week?',
        answer: 'Add each day; the calculator sums HH:MM and decimal totals.',
      },
      {
        question: 'What if I worked past midnight?',
        answer: 'End earlier than start is treated as next day automatically.',
      },
    ],
    relatedTools: [
      { href: '/work-hours-calculator/', label: 'Work Hours Calculator' },
      { href: '/clock-out-calculator/', label: 'Clock Out Calculator' },
      { href: '/weekly-hours-calculator/', label: 'Weekly Hours Calculator' },
      { href: '/', label: 'Time Sheet Calculator' },
    ],
    relatedBlogs: [
      { href: '/blog/how-many-hours-have-i-worked/', label: 'How Many Hours Have I Worked? A Simple Method' },
      { href: '/blog/night-shift-hours/', label: 'How to Calculate Night Shift and Overnight Hours' },
    ],
  },

  '/work-hours-calculator/': {
    slug: '/work-hours-calculator/',
    breadcrumbLabel: 'Work Hours',
    title: 'Work Hours Calculator: How Many Hours Did I Work?',
    metaDescription:
      'Find out how many hours you worked today or this week. Add start time, end time and breaks and get totals in hours, minutes and decimals.',
    h1: 'Work Hours Calculator',
    subtitle: 'The method, the formulas and the schedules - with a calculator on top.',
    hasLabourLawDisclaimer: true,
    quickAnswer:
      'Work hours equal end time minus start time minus unpaid breaks. From 8:30 AM to 5:00 PM with a 30-minute break is 8 hours. This page shows the manual method step by step, then lets you check any shift or week with the calculator above.',
    howToSteps: [
      'Convert both start and end times to 24-hour format (add 12 to PM hours from 1:00 PM to 11:59 PM).',
      'Subtract start time from end time, borrowing 60 minutes from the hour column if needed.',
      'Subtract any unpaid break minutes, then verify your math in the calculator above.',
    ],
    formulas: [
      'Manual 24-hour method:  17:00 - 08:30 = 8h 30m  -> minus 30m break = 8h 00m',
      'Adding hours & minutes: 7h 45m + 8h 30m = 15h 75m = 16h 15m (carry 60 min = 1 hr)',
    ],
    workedExampleIntro: 'Comparison of common 40-hour workweek schedules (including 8-hour calculator shifts):',
    workedExampleTable: {
      headers: ['Schedule', 'Days / Week', 'Paid Hours / Day', 'Weekly Total', 'Daily OT Risk (CA)'],
      rows: [
        ['5x8 Standard', '5 days', '8.00 hrs', '40.00 hrs', 'None'],
        ['4x10 Compressed', '4 days', '10.00 hrs', '40.00 hrs', '2h/day in CA'],
        ['9/80 Schedule', '9 days / 2 wks', '8–9 hrs', '80.00 hrs / 2 wks', '1h on 9h days in CA'],
      ],
    },
    workedExampleSummary:
      'An 8-hour calculator shift (such as 9:00 AM to 5:30 PM with a 30-minute lunch) totals 40 hours over 5 days, or 2,080 hours per 52-week year before holidays and leave.',
    topicSections: [
      {
        heading: 'How to Calculate Work Hours by Hand & Carry 60 Minutes',
        paragraphs: [
          'Unlike base-100 numbers, time uses base-60. When adding 7:45 and 8:30, add the hours (7 + 8 = 15) and the minutes (45 + 30 = 75). Since 75 minutes is 1 hour and 15 minutes, carry 1 hour to get 16:15 (16.25 decimal hours).',
        ],
        illustration: 'formula',
      },
      {
        heading: 'What Counts as Hours Worked for Employees',
        paragraphs: [
          'Under US federal law (DOL Fact Sheet #22), required training, waiting time while on duty, and travel between job sites during the workday generally count as hours worked, whereas normal home-to-work commuting does not.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #22: Hours Worked',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
        },
      },
    ],
    useCases: [
      {
        title: 'Learning the Manual Method',
        description: 'Practice 24-hour subtraction and base-60 carrying for school or payroll.',
        href: '/decimal-hours-calculator/',
        linkLabel: 'Open Decimal Hours Converter',
      },
      {
        title: 'Checking Today’s Shift',
        description: 'Log today’s start and end times with a 40-hour progress tracker.',
        href: '/hours-worked-calculator/',
        linkLabel: 'Open Hours Worked Calculator',
      },
      {
        title: 'Duration Between Two Times',
        description: 'Quickly find how many hours are between any two clock times.',
        href: '/hours-between-times/',
        linkLabel: 'Open Hours Between Times',
      },
    ],
    commonMistakes: [
      'Borrowing 100 instead of 60 when subtracting minutes (e.g., 17:00 - 8:30).',
      'Counting unpaid lunch breaks as paid hours in an 8-hour shift.',
    ],
    faqs: [
      {
        question: 'How many hours have I worked?',
        answer: 'Enter start, end and break above - or use the hours worked calculator for today/week totals.',
      },
      {
        question: 'How do you calculate hours worked without a calculator?',
        answer: 'Convert both times to 24-hour format, subtract start from end, then take away the break.',
      },
      {
        question: 'How many hours is 9 to 5?',
        answer: '8 hours, or 7.5 with a 30-minute unpaid lunch.',
      },
      {
        question: 'How many hours a year is 40 hours a week?',
        answer: '40 x 52 = 2,080 hours before holidays and leave.',
      },
      {
        question: 'Does travel time count as hours worked?',
        answer: 'Normal commuting usually does not; travel between job sites during the day usually does.',
      },
    ],
    relatedTools: [
      { href: '/hours-worked-calculator/', label: 'Hours Worked Calculator' },
      { href: '/hours-between-times/', label: 'Hours Between Two Times' },
      { href: '/', label: 'Time Sheet Calculator' },
      { href: '/decimal-hours-calculator/', label: 'Hours to Decimal' },
    ],
    relatedBlogs: [
      { href: '/blog/calculate-time-sheets-by-hand/', label: 'How to Calculate Time Sheets by Hand' },
      { href: '/blog/40-hour-work-week-schedules/', label: '40-Hour Work Week Schedules Compared' },
    ],
  },
};
