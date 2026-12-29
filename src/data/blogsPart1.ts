import type { BlogPostData } from '@/components/BlogPostTemplate';

export const BLOGS_PART_1: BlogPostData[] = [
  {
    slug: 'how-to-calculate-timesheet-hours',
    title: 'How to Calculate Timesheet Hours (Step by Step)',
    metaDescription: 'Learn how to calculate timesheet hours step by step: subtract start from end, remove unpaid breaks, convert minutes to decimals, and total the week.',
    category: 'Guides',
    directAnswer: 'Subtract start time from end time, remove unpaid breaks, then add all days together. Convert remaining minutes to decimal hours by dividing by 60 before multiplying by an hourly pay rate.',
    targetToolHref: '/',
    targetToolLabel: 'Free Time Sheet Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'what-you-need',
        heading: 'What You Need Before Totaling a Timesheet',
        paragraphs: [
          'Every accurate timesheet needs four pieces of information per shift: your start time, your end time, the length of any unpaid meal break, and your employer’s rounding rule (if any).',
          'Paid rest breaks (typically 5 to 20 minutes under US federal rules) stay inside your paid hours, whereas bona fide unpaid meal periods (usually 30 minutes or longer) are subtracted.',
        ],
      },
      {
        id: 'subtract-start-end',
        heading: 'Step 1: Subtract Start Time from End Time',
        paragraphs: [
          'Convert both times to 24-hour format so AM and PM never collide. For example, 8:30 AM is 08:30 and 5:00 PM is 17:00. Subtracting 08:30 from 17:00 gives 8 hours and 30 minutes.',
          'If a shift crosses midnight (such as 10:00 PM to 6:00 AM), add 24 hours to the end time (06:00 becomes 30:00), then subtract 22:00 to get 8 hours.',
        ],
      },
      {
        id: 'remove-breaks',
        heading: 'Step 2: Remove Unpaid Breaks and Total the Week',
        paragraphs: [
          'Subtract any unpaid lunch minutes from the shift total. On an 8:30 AM to 5:00 PM shift with a 30-minute lunch, 8h 30m minus 30m equals 8h 00m of paid work.',
          'Add each day’s hours and minutes, carrying every 60 minutes into 1 full hour. Finally, divide any leftover minutes by 60 (for example, 30 / 60 = 0.50) to get decimal hours for payroll.',
        ],
        table: {
          headers: ['Day', 'In', 'Out', 'Unpaid Break', 'Paid Hours', 'Decimal'],
          rows: [
            ['Mon', '9:00 AM', '5:30 PM', '30 min', '8:00', '8.00'],
            ['Tue', '9:00 AM', '6:00 PM', '30 min', '8:30', '8.50'],
            ['Wed', '9:00 AM', '5:00 PM', '30 min', '7:30', '7.50'],
            ['Thu', '9:00 AM', '5:30 PM', '30 min', '8:00', '8.00'],
            ['Fri', '9:00 AM', '4:30 PM', '30 min', '7:00', '7.00'],
            ['Total', '—', '—', '150 min', '39:00', '39.00'],
          ],
        },
      },
    ],
    faqs: [
      { question: 'How do you calculate timesheet hours?', answer: 'Subtract clock in from clock out, subtract unpaid breaks, and sum the daily totals.' },
      { question: 'Should I subtract 15-minute breaks?', answer: 'No, short 5–20 minute rest breaks are generally paid work time under US federal rules.' },
      { question: 'Why convert minutes to decimal hours?', answer: 'Payroll software multiplies decimal hours directly by your hourly wage.' },
      { question: 'How do I handle overnight shifts?', answer: 'Add 24 hours to the end time before subtracting the start time.' },
    ],
    relatedPosts: [
      { slug: 'timesheet-mistakes', title: '10 Timesheet Mistakes That Cost You Money' },
      { slug: 'decimal-hours-payroll-guide', title: 'Minutes to Decimal Hours: Payroll Conversion Guide' },
    ],
  },
  {
    slug: 'timesheet-calculator-excel-google-sheets',
    title: 'Time Sheet Calculator in Excel & Google Sheets (+ Free Template)',
    metaDescription: 'Build a time sheet calculator in Excel or Google Sheets using =MOD(Out-In,1), subtract breaks, handle overnight shifts, and download a free .xlsx template.',
    category: 'Excel',
    directAnswer: 'In Excel or Google Sheets, =MOD(Out-In,1) gives time worked even past midnight; multiply by 24 for decimal hours and subtract Break/60.',
    targetToolHref: '/',
    targetToolLabel: 'Free Time Sheet Calculator',
    hasExcelDownload: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'mod-formula',
        heading: 'The Core Excel & Google Sheets Formula: =MOD(Out-In, 1)',
        paragraphs: [
          'Spreadsheet dates and times are stored as fractions of a 24-hour day (12:00 PM is 0.5, 6:00 AM is 0.25). Subtracting In from Out works for daytime shifts, but fails with negative ##### errors on overnight shifts.',
          'Using =MOD(C5-B5, 1)*24 solves both daytime and overnight shifts in one formula, converting the result directly into decimal hours.',
        ],
      },
      {
        id: 'breaks-overtime',
        heading: 'Subtracting Breaks and Calculating Weekly Overtime',
        paragraphs: [
          'If your unpaid break is stored in minutes in cell D5, subtract D5/60 inside MAX(0, ...): =MAX(0, MOD(C5-B5,1)*24 - (D5/60)).',
          'To calculate weekly overtime over 40 hours from a weekly sum in cell E13, use =MAX(0, E13-40) for overtime hours and =MIN(40, E13) for regular hours.',
        ],
        table: {
          headers: ['Task', 'Excel / Google Sheets Formula', 'Result'],
          rows: [
            ['Daily paid decimal hours', '=MAX(0,MOD(C5-B5,1)*24-(D5/60))', '8.00'],
            ['Weekly total hours', '=SUM(E5:E11)', '45.00'],
            ['Regular hours (up to 40)', '=MIN(40,E13)', '40.00'],
            ['Overtime hours (over 40)', '=MAX(0,E13-40)', '5.00'],
          ],
        },
      },
      {
        id: 'sheets-duration',
        heading: 'Formatting Duration in Google Sheets',
        paragraphs: [
          'In Google Sheets, if you sum HH:MM durations above 24 hours, apply Format > Number > Duration (or custom format [h]:mm) so 39 hours does not wrap back to 15:00.',
        ],
      },
    ],
    faqs: [
      { question: 'Why does Excel show #### on night shifts?', answer: 'Because Out minus In is negative when crossing midnight. Wrap the subtraction in =MOD(Out-In,1).' },
      { question: 'How do I convert Excel time to decimal hours?', answer: 'Multiply the Excel time value by 24 and format the cell as a Number with 2 decimal places.' },
      { question: 'Does the .xlsx template work in Google Sheets?', answer: 'Yes. Upload it to Google Drive and open with Google Sheets — all formulas work identically.' },
      { question: 'How do I calculate overtime in Excel?', answer: 'Use =MAX(0, TotalHours - 40) to isolate weekly overtime hours.' },
    ],
    relatedPosts: [
      { slug: 'how-to-calculate-timesheet-hours', title: 'How to Calculate Timesheet Hours (Step by Step)' },
      { slug: 'decimal-hours-payroll-guide', title: 'Minutes to Decimal Hours: Payroll Conversion Guide' },
    ],
  },
  {
    slug: 'how-many-hours-have-i-worked',
    title: 'How Many Hours Have I Worked? A Simple Method',
    metaDescription: 'Find out how many hours you have worked today or this week using a simple subtraction method, break rules, and payslip checks.',
    category: 'Guides',
    directAnswer: 'End time minus start time minus unpaid breaks gives today’s hours worked; add each day together to see your week total and distance to 40 hours.',
    targetToolHref: '/hours-worked-calculator/',
    targetToolLabel: 'Hours Worked Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'todays-shift',
        heading: 'Calculating Today’s Shift in Seconds',
        paragraphs: [
          'Count the hours from your start time to your end time, then subtract any unpaid meal break. For example, 8:30 AM to 5:00 PM is 8.5 hours on site; minus a 30-minute (0.50h) lunch equals 8.00 paid hours.',
        ],
      },
      {
        id: 'adding-week',
        heading: 'Adding the Week & Checking Your Payslip',
        paragraphs: [
          'Keep a daily note of your net hours. At the end of the week, add your daily totals and compare them to the regular and overtime lines on your pay stub.',
        ],
      },
    ],
    faqs: [
      { question: 'How many hours is 9 to 5 with a 30-minute lunch?', answer: '7.5 paid hours.' },
      { question: 'Do 15-minute rest breaks count as hours worked?', answer: 'Yes, short rest breaks generally count as paid work time.' },
      { question: 'How do I check my weekly hours?', answer: 'Add each day’s paid hours after subtracting unpaid meal breaks.' },
      { question: 'What if I worked past midnight?', answer: 'Add 24 hours to your end time before subtracting your start time.' },
    ],
    relatedPosts: [
      { slug: 'how-to-calculate-timesheet-hours', title: 'How to Calculate Timesheet Hours (Step by Step)' },
      { slug: 'what-time-should-i-clock-out', title: 'What Time Should I Clock Out? Quick Charts' },
    ],
  },
  {
    slug: 'calculate-time-sheets-by-hand',
    title: 'How to Calculate Time Sheets by Hand',
    metaDescription: 'Learn how to calculate time sheets by hand using 24-hour conversion, borrowing 60 minutes, and adding daily hours without errors.',
    category: 'Guides',
    directAnswer: 'Convert both clock-in and clock-out times to 24-hour format, subtract start from end (borrowing 60 minutes when needed), subtract breaks, and carry every 60 minutes into an hour.',
    targetToolHref: '/work-hours-calculator/',
    targetToolLabel: 'Work Hours Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: '24-hour-conversion',
        heading: 'Step 1: Convert to 24-Hour Time',
        paragraphs: [
          'Leave morning times as-is (8:15 AM = 08:15) and add 12 to afternoon hours from 1:00 PM onward (4:45 PM = 16:45).',
        ],
      },
      {
        id: 'borrowing-minutes',
        heading: 'Step 2: Borrowing 60 Minutes (Never 100)',
        paragraphs: [
          'If you worked 8:45 AM to 4:15 PM (16:15 - 08:45), 15 is smaller than 45. Borrow 1 hour (60 minutes) from 16 to make 15:75, then subtract 08:45 to get 7 hours 30 minutes.',
        ],
      },
    ],
    faqs: [
      { question: 'Why do I borrow 60 instead of 100?', answer: 'Because there are 60 minutes in an hour, not 100.' },
      { question: 'How do I add 7:45 and 8:30 by hand?', answer: 'Add hours (15) and minutes (75), then carry 60 minutes into 1 hour to get 16:15.' },
      { question: 'What is 16:15 in decimal hours?', answer: '16.25 hours.' },
      { question: 'How do I handle midnight on paper?', answer: 'Add 24:00 to the morning clock-out time before subtracting.' },
    ],
    relatedPosts: [
      { slug: 'convert-military-time', title: 'How to Read and Convert Military Time' },
      { slug: 'how-to-calculate-timesheet-hours', title: 'How to Calculate Timesheet Hours' },
    ],
  },
  {
    slug: '7-minute-rule-time-clock',
    title: 'The 7-Minute Rule for Time Clock Rounding',
    metaDescription: 'Understand the federal 7-minute rule for quarter-hour time clock rounding (29 CFR 785.48), examples, and fair-use requirements.',
    category: 'Payroll',
    directAnswer: 'With quarter-hour rounding, 1–7 extra minutes round down to the previous 15-minute mark, and 8–14 extra minutes round up to the next quarter hour.',
    targetToolHref: '/time-clock-calculator/',
    targetToolLabel: 'Time Clock Calculator',
    hasLabourLawDisclaimer: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'quarter-hour-rounding',
        heading: 'How Quarter-Hour Rounding Works',
        paragraphs: [
          'The 7-minute rule splits each 15-minute block in half. Punches at :01 through :07 round down to :00; punches at :08 through :14 round up to :15.',
        ],
        table: {
          headers: ['Minute Range', 'Rounds To', 'Example'],
          rows: [
            [':53 – :07', ':00', '8:07 -> 8:00'],
            [':08 – :22', ':15', '8:08 -> 8:15'],
            [':23 – :37', ':30', '8:25 -> 8:30'],
            [':38 – :52', ':45', '8:42 -> 8:45'],
          ],
        },
        externalSource: {
          label: '29 CFR 785.48(b) — eCFR',
          href: 'https://www.ecfr.gov/current/title-29/part-785/section-785.48',
        },
      },
      {
        id: 'fair-use',
        heading: 'What Federal Law Says About Fair Rounding',
        paragraphs: [
          'Under 29 CFR 785.48(b), rounding is lawful only if it is neutral and does not systematically shortchange employees over time.',
        ],
      },
    ],
    faqs: [
      { question: 'What is 9:07 under the 7-minute rule?', answer: '9:00.' },
      { question: 'What is 9:08 under the 7-minute rule?', answer: '9:15.' },
      { question: 'Can an employer always round down?', answer: 'No. Rounding must work in both directions fairly.' },
      { question: 'Are 5-minute and 6-minute rounding also allowed?', answer: 'Yes, under 29 CFR 785.48(b), provided they are neutral.' },
    ],
    relatedPosts: [
      { slug: 'time-card-vs-timesheet', title: 'Time Card vs Timesheet: What Is the Difference?' },
      { slug: 'timesheet-mistakes', title: '10 Timesheet Mistakes That Cost You Money' },
    ],
  },
  {
    slug: 'decimal-hours-payroll-guide',
    title: 'Minutes to Decimal Hours: Payroll Conversion Guide',
    metaDescription: 'Convert minutes to decimal hours for payroll by dividing by 60. Includes conversion table and common mistakes like 7.30 vs 7.50.',
    category: 'Payroll',
    directAnswer: 'Divide minutes by 60 to get decimal hours; 7 hours 30 minutes is 7.50 decimal hours, not 7.30.',
    targetToolHref: '/decimal-hours-calculator/',
    targetToolLabel: 'Decimal Hours Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'why-decimals',
        heading: 'Why Payroll Uses Decimal Hours',
        paragraphs: [
          'You cannot multiply "7:45" directly by $20/hour. Converting 45 minutes to 0.75 hours lets payroll multiply 7.75 x $20 = $155.00 cleanly.',
        ],
      },
      {
        id: 'conversion-chart',
        heading: 'Common Minutes-to-Decimal Benchmarks',
        paragraphs: ['Keep full precision internally during the week and round to two decimal places only for final display.'],
        table: {
          headers: ['Minutes', 'Formula', 'Decimal'],
          rows: [
            ['15 min', '15 / 60', '0.25'],
            ['20 min', '20 / 60', '0.33'],
            ['30 min', '30 / 60', '0.50'],
            ['45 min', '45 / 60', '0.75'],
          ],
        },
      },
    ],
    faqs: [
      { question: 'What is 45 minutes in decimal hours?', answer: '0.75 hours.' },
      { question: 'What is 8.30 decimal hours in minutes?', answer: '8 hours 18 minutes (0.30 x 60 = 18).' },
      { question: 'How do I convert decimal back to minutes?', answer: 'Multiply the decimal part by 60.' },
      { question: 'What is 24 minutes in decimal?', answer: '0.40 hours.' },
    ],
    relatedPosts: [
      { slug: 'timesheet-calculator-excel-google-sheets', title: 'Excel & Google Sheets Timesheet Template' },
      { slug: 'small-business-payroll-timesheet', title: 'Small Business Payroll Timesheet Checklist' },
    ],
  },
  {
    slug: 'how-many-work-hours-in-2027',
    title: 'How Many Work Hours Are in 2027?',
    metaDescription: '2027 has 261 weekdays (2,088 work hours at 8 hours/day before holidays). See the full month-by-month 2027 breakdown and salary conversion.',
    category: 'Guides',
    directAnswer: '2027 has 261 weekdays (Monday to Friday), which equals 2,088 work hours at 8 hours per day before deducting public holidays or PTO.',
    targetToolHref: '/monthly-hours-calculator/',
    targetToolLabel: 'Monthly Hours Calculator',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'weekdays-2027',
        heading: 'Month-by-Month 2027 Work Hours',
        paragraphs: [
          'Because 2027 begins and ends on a Friday, it contains 261 Monday–Friday workdays instead of the 260-day baseline (52 x 5). Monthly hours range from 160 in February to 184 in March and December.',
        ],
        table: {
          headers: ['Quarter', 'Months', 'Total Weekdays', 'Hours (8h/day)'],
          rows: [
            ['Q1 2027', 'Jan–Mar', '64', '512'],
            ['Q2 2027', 'Apr–Jun', '65', '520'],
            ['Q3 2027', 'Jul–Sep', '66', '528'],
            ['Q4 2027', 'Oct–Dec', '66', '528'],
          ],
        },
      },
    ],
    faqs: [
      { question: 'How many weekdays are in 2027?', answer: '261 weekdays.' },
      { question: 'How many work hours are in 2027?', answer: '2,088 hours at 8 hours/day before holidays.' },
      { question: 'Which 2027 month has the fewest work hours?', answer: 'February 2027 with 160 hours (20 weekdays).' },
      { question: 'What is the average work hours per month?', answer: '173.33 hours based on a 2,080-hour year.' },
    ],
    relatedPosts: [
      { slug: 'biweekly-pay-overtime', title: 'Biweekly Pay and Overtime: Why 80 Hours Is Not the Test' },
      { slug: '40-hour-work-week-schedules', title: '40-Hour Work Week Schedules Compared' },
    ],
  },
  {
    slug: 'biweekly-pay-overtime',
    title: 'Biweekly Pay and Overtime: Why 80 Hours Is Not the Test',
    metaDescription: 'Learn why US federal overtime is judged one 7-day workweek at a time (40 hours), not over 80 hours in a biweekly pay period.',
    category: 'Overtime',
    directAnswer: 'Overtime is judged one 7-day workweek at a time (over 40 hours), not over 80 hours across a two-week pay period.',
    targetToolHref: '/biweekly-timesheet-calculator/',
    targetToolLabel: 'Biweekly Timesheet Calculator',
    hasLabourLawDisclaimer: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'workweek-rule',
        heading: 'The 45 + 35 = 80 Hours Example',
        paragraphs: [
          'If you work 45 hours in Week 1 and 35 hours in Week 2, your two-week total is 80 hours. Under the FLSA, Week 1 still has 5 hours of overtime at 1.5x because each workweek stands alone.',
        ],
      },
    ],
    faqs: [
      { question: 'Can employers average hours over two weeks?', answer: 'Generally no; each 7-day workweek is separate under federal law.' },
      { question: 'Are there any exceptions?', answer: 'Certain hospitals using an approved 8/80 system may have specific rules.' },
      { question: 'How many biweekly pay periods are in a year?', answer: 'Usually 26, occasionally 27.' },
      { question: 'Does PTO count toward weekly overtime?', answer: 'Generally no; overtime is based on hours actually worked.' },
    ],
    relatedPosts: [
      { slug: 'california-overtime-guide', title: 'California Overtime Rules Explained' },
      { slug: 'time-and-a-half-explained', title: 'Time and a Half Explained with Examples' },
    ],
  },
  {
    slug: 'california-overtime-guide',
    title: 'California Overtime Rules Explained',
    metaDescription: 'Guide to California daily overtime (1.5x over 8 hours), double time (2x over 12 hours), and 7th consecutive workday rules.',
    category: 'Overtime',
    directAnswer: 'California requires 1.5x overtime over 8 hours up to 12 in a workday, 2x double time over 12 hours, and special 7th consecutive workday protections.',
    targetToolHref: '/overtime-calculator/',
    targetToolLabel: 'Overtime Calculator',
    hasLabourLawDisclaimer: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'daily-double',
        heading: 'Daily Overtime, Double Time, and 7th Day Rules',
        paragraphs: [
          'Non-exempt California workers earn 1.5x for hours over 8 up to 12 in a day, and 2x for hours over 12 in a day. On the 7th consecutive workday in a workweek, the first 8 hours earn 1.5x and hours over 8 earn 2x.',
        ],
        externalSource: {
          label: 'California DIR Overtime FAQ (dir.ca.gov)',
          href: 'https://www.dir.ca.gov/dlse/FAQ_Overtime.htm',
        },
      },
    ],
    faqs: [
      { question: 'When does California daily overtime start?', answer: 'After 8 hours in a workday.' },
      { question: 'When does California double time start?', answer: 'After 12 hours in a workday, or after 8 hours on the 7th consecutive workday.' },
      { question: 'Does California also have a 40-hour weekly rule?', answer: 'Yes, hours over 40 regular hours in a workweek also earn 1.5x.' },
      { question: 'Is this legal advice?', answer: 'No; this is general information. Check dir.ca.gov or counsel for your specific case.' },
    ],
    relatedPosts: [
      { slug: 'biweekly-pay-overtime', title: 'Biweekly Pay and Overtime' },
      { slug: '40-hour-work-week-schedules', title: '40-Hour Work Week Schedules Compared' },
    ],
  },
  {
    slug: 'paid-vs-unpaid-breaks',
    title: 'Paid vs Unpaid Breaks: What Counts as Work Time',
    metaDescription: 'Learn the difference between short paid rest breaks (5–20 min) and unpaid bona fide meal periods (30+ min) under US federal rules.',
    category: 'Payroll',
    directAnswer: 'Short rest breaks (5–20 minutes) are generally paid work time, while true duty-free meal periods (usually 30+ minutes) are generally unpaid.',
    targetToolHref: '/timesheet-calculator-with-lunch/',
    targetToolLabel: 'Timesheet with Lunch Calculator',
    hasLabourLawDisclaimer: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    sections: [
      {
        id: 'rest-vs-meal',
        heading: 'Short Rest Breaks vs Bona Fide Meal Periods',
        paragraphs: [
          'Under federal FLSA rules, rest breaks lasting about 5 to 20 minutes are counted as hours worked. Meal periods of 30 minutes or more can be unpaid only if the employee is completely relieved of all duties.',
        ],
        externalSource: {
          label: 'US DOL Fact Sheet #22: Hours Worked',
          href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
        },
      },
    ],
    faqs: [
      { question: 'Are 15-minute breaks paid?', answer: 'Yes, short rest breaks of 5–20 minutes generally count as paid work time under federal rules.' },
      { question: 'Is a 30-minute lunch paid?', answer: 'Usually unpaid if you are completely relieved of duty.' },
      { question: 'What if I work through lunch?', answer: 'Time spent working must be paid and not deducted.' },
      { question: 'Do state break laws differ?', answer: 'Yes, many states have stricter meal and rest break rules.' },
    ],
    relatedPosts: [
      { slug: 'how-to-calculate-timesheet-hours', title: 'How to Calculate Timesheet Hours' },
      { slug: 'timesheet-mistakes', title: '10 Timesheet Mistakes That Cost You Money' },
    ],
  },
];
