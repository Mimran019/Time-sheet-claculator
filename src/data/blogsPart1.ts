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
      {
        id: "worked-example-and-review",
        heading: "Step 3: Check the Weekly Total and Pay Entry",
        paragraphs: [
          "Use one sequence for every date: record the actual start and finish, identify whether the shift crosses midnight, subtract a bona fide unpaid break, and retain the result in hours and minutes. Keeping minutes intact matters: 7 hours 50 minutes plus 8 hours 25 minutes is 16 hours 15 minutes, not 15.75. Convert after adding daily minutes; early rounding can change the total and related pay. Keep paid rest periods within the duration rather than deducting every pause automatically.",
          "For a sample week, suppose Monday through Friday net paid time is 7:45, 8:00, 8:15, 7:30, and 8:00. Add hours to get 38 and minutes to get 90; carry 60 minutes to make 39:30. Decimal form is 39 + 30/60 = 39.50 hours. At $22 per hour, gross straight-time pay is $869.00 if all hours are paid at that rate and no special premium applies. This arithmetic explains the time total; payroll rules decide whether different rates apply.",
          "Before submitting, compare each shift against the schedule, not just the weekly sum. A correct total can conceal a missed punch on one day and an offsetting mistake on another. Verify the date, AM or PM, break duration, and any approved correction against a reliable record such as a schedule or contemporaneous note. If you edit a punch, follow the employer correction procedure and explain what changed rather than silently replacing the original entry.",
          "Keep the time-card total separate from pay calculations that depend on local rules, workweek boundaries, or a worker classification. A pay period can include two workweeks, and overtime may not be calculated by multiplying the entire displayed total by one rate. When uncertain, preserve raw punch times and ask payroll how the employer defines its fixed workweek. This gives both sides enough detail to reproduce the arithmetic and spot a date assigned to the wrong week.",
          "If you use a spreadsheet or paper ledger, give each row a date and retain both clock times and net duration. That makes a later review possible without guessing how a rounded decimal was produced. Use a written convention for entries such as 7:05 versus 7.05: the first is hours and minutes; the second may be interpreted as a decimal. Label the column clearly and check that formulas treat midnight, blank cells, and breaks as intended."
        ]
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
      {
        id: "template-design-and-validation",
        heading: "Design a Sheet You Can Audit",
        paragraphs: [
          "Put one shift on each row and use separate columns for date, start, finish, unpaid-break minutes, paid duration, and a short note. Format start and finish as time values, while storing break length as a number of minutes. A formula should not silently turn a blank punch into a full-day shift, so add a completeness check or leave the result blank until both time cells are filled. Protect formula cells after testing if several people will enter data.",
          "Test the template with cases whose answers are known before copying it for payroll: 9:00 AM to 5:30 PM with 30 minutes unpaid is 8.00 hours; 10:00 PM to 6:00 AM with no break is 8.00; and a 45-minute unpaid break reduces that overnight example to 7.25. Verify how an identical start and finish should behave. It might mean zero elapsed time or a 24-hour shift, so do not let an ambiguous entry decide itself.",
          "For a weekly total, sum the paid-duration column. If entries are decimal hours, 7.75 means seven hours and 45 minutes. If they are spreadsheet time fractions, multiply their sum by 24 before displaying decimal hours. Do not mix storage styles in one range. A total shown as elapsed time should use a format such as [h]:mm so a 39-hour week does not wrap at 24 hours. Keep the formula and display format consistent across copied rows.",
          "Treat overtime formulas as a calculation aid, not a complete legal determination. In a simple weekly example with 44 hours, a threshold split yields 40 regular and 4 overtime hours, but daily rules, special workweeks, exemptions, and other compensation can affect the real calculation. Keep each workweek distinct even when a biweekly report shows 80 combined hours. Confirm the applicable workweek and rules with payroll before relying on a sheet for wages.",
          "Add a visible review area that flags negative results, missing entries, unusually long shifts, and breaks greater than elapsed time. Reconcile sample rows manually each pay period, then compare the weekly total with source punches. For a check, daily results of 8.00, 8.50, 7.75, 8.00, and 7.75 sum to 40.00. This catches range errors, copied formulas pointing to the wrong row, and accidental text-formatted times. Keep a clean copy of the tested template."
        ]
      },
      {
        id: "protect-and-use-the-template",
        heading: "Protect the Template and Share It Safely",
        paragraphs: [
          "Before sharing a workbook, label the time zone or location convention if staff work across regions, and state whether the recorded date is the shift start date or a calendar-day split. Use data validation where practical to restrict entries to valid times and nonnegative break minutes. Store a clean master copy separately from completed payroll records. When sending a filled sheet, limit access to people authorized to see employee information."
        ]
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
      {
        id: "track-progress-with-a-running-total",
        heading: "Track Today, Week-to-Date, and the Pay Period",
        paragraphs: [
          "To answer the question of how many hours have I worked decide which window you mean. A shift total answers how long you worked today; week-to-date answers how close you are to scheduled weekly hours; and a pay-period total combines dates that may belong to separate workweeks. Label the date range next to every total. Otherwise, a number like 38.5 has no clear meaning when compared with a schedule or pay statement.",
          "For today, write down the start and end as clock times, calculate elapsed time, then subtract only the unpaid portion of a break. Example: 7:20 AM to 3:50 PM spans 8 hours 30 minutes. Subtract a 30-minute unpaid meal and the result is 8:00. A short rest break that is paid time remains included. If a meal period was interrupted by work, record what happened and follow the correction process rather than automatically deducting the planned break.",
          "For the week, add net daily minutes before translating the total into decimal notation. Suppose the first three days are 8:00, 7:45, and 8:30. That is 24 hours plus 75 minutes, or 25:15; decimal form is 25.25. If Thursday adds 8:00, week-to-date becomes 33:15. A running total makes it easier to notice a missing day or unexpected difference while the schedule and messages are still easy to check.",
          "Use the scheduled workweek rather than an arbitrary Sunday-to-Saturday calendar if the employer's fixed workweek starts on a different day. A two-week pay period can cross calendar weeks or end midweek, so the pay-period total alone does not determine weekly overtime. Compare time worked with the timecard and pay statement by date, and ask payroll how a discrepancy is handled. Keep your own lawful records so you can explain the dates and arithmetic clearly.",
          "A weekly review can help with planning, but a target is not permission to stop work or skip a required break. If you expect 40 hours and have 31:30 after four days, the remaining arithmetic is 8:30. At a 9:00 AM Friday start with a 30-minute unpaid lunch, an 8:30 paid shift ends at 6:00 PM. Confirm the schedule and authorization with a supervisor; recorded time should reflect work performed, not a planned target.",
          "When comparing a pay statement, first match the covered dates and confirm each daily entry. Then compare regular and overtime hours separately rather than relying only on the gross amount, which can include different rates or adjustments. Note the specific date and punch if something is unclear. A concrete payroll question, such as whether Tuesday's 30-minute break was deducted, is easier to resolve than a general statement that the total feels wrong."
        ]
      },
      {
        id: "review-your-hours",
        heading: "Resolve Differences While the Dates Are Current",
        paragraphs: [
          "If your personal running total differs from the timekeeping system, compare one date at a time instead of changing the final weekly number. Check whether each start and finish is AM or PM, whether an overnight shift was assigned to the right date, and whether an unpaid break was actually taken. Write down the exact row that differs and the expected arithmetic. A dated note is easier to discuss than a recalculation made weeks later from memory.",
          "A pay statement may show regular hours, overtime, leave, and adjustments on separate lines. Compare each line with the dates it covers, and remember that a gross-pay figure can change because of a rate difference even when the time total is correct. If an entry remains unclear, ask payroll how its workweek is defined and what correction documentation is needed. Retain the answer with your records so the same question can be resolved consistently next time."
        ]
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
      {
        id: "steps-three-and-four",
        heading: "Step 3: Subtract Breaks and Add the Daily Results",
        paragraphs: [
          "After finding elapsed time, subtract the exact unpaid break in minutes. In the 8:45 AM to 4:15 PM example, elapsed time is 7 hours 30 minutes. If the person had a 30-minute unpaid meal, paid work time is 7:00; a short paid rest break remains part of the duration. Write the break beside the shift rather than trying to remember it later. If a meal period was interrupted by work, note the facts and follow the employer correction process.",
          "For an overnight shift, put the end time on the next day before subtracting. A shift from 10:20 PM to 6:05 AM becomes 30:05 minus 22:20. Borrow one hour to make 29:65 minus 22:20, which equals 7:45 elapsed. Splitting at midnight is another paper method: 1:40 until midnight plus 6:05 after midnight is also 7:45. Mark the next-day date so another person can review the calculation.",
          "Step 4 is to total each day without treating minutes as hundredths. Add hours in one column and minutes in another. For 7:45 + 8:30 + 6:55, hours sum to 21 and minutes sum to 130. Exchange 120 minutes for 2 hours, leaving 10 minutes: the total is 23:10. Decimal form is 23 + 10/60 = 23.1667 hours, or 23.17 for a two-decimal display. The exact minute total is preferable for intermediate arithmetic.",
          "For a five-day check, imagine net shifts of 7:30, 8:00, 8:15, 7:45, and 8:00. Add to 39 hours and 30 minutes. Independently verify by converting each day to minutes: 450 + 480 + 495 + 465 + 480 = 2,370 minutes; divide by 60 to get 39.5 hours. If the two methods disagree, look for a missed carry, a break deducted twice, or an AM/PM mistake.",
          "Keep raw times, break notes, and the final total together, and mark any entry that is an estimate or correction. Paper arithmetic is transparent when another person can follow each carry and borrow. Do not erase the original record if a correction is needed; make it traceable under workplace policy. At the end, compare the written total with the pay period's actual workweek and apply relevant payroll rules separately instead of assuming every hour has the same rate.",
          "A compact worksheet can have columns for date, start, finish, elapsed time, unpaid minutes, paid time, and reviewer initials. Fill the row from contemporaneous records, then run the subtraction and the minutes-based cross-check before summing the week. Example: 8:00 elapsed minus 45 unpaid minutes is 7:15, not 7:45. The extra notation may seem slower than a single total, but it exposes exactly where a mismatch entered the calculation."
        ]
      },
      {
        id: "paper-ledger-example",
        heading: "A Paper Ledger That Is Easy to Recheck",
        paragraphs: [
          "A useful hand-calculation sheet has one row per date and separate boxes for clock-in, clock-out, elapsed time, unpaid break, and paid time. Add a note for the next-day finish on an overnight shift. For example, 9:10 AM to 5:55 PM is 8:45 elapsed; after a 30-minute unpaid meal, it is 8:15 paid. Keeping the two intermediate values visible makes it clear that the break was subtracted once, not omitted or deducted twice.",
          "At week end, use a second line to total hours and minutes separately, then carry each full 60 minutes into the hour column. Check the result by converting the complete duration to minutes. Never convert each colon-separated value into a decimal by replacing punctuation: 8:15 is 8.25 hours because 15/60 equals .25. Have another person review a correction or an unusually long shift against the original records before submitting it."
        ]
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
      {
        id: "examples-and-neutrality",
        heading: "Read the Quarter-Hour Chart and Audit Rounding",
        paragraphs: [
          "Quarter-hour rounding uses four points per hour: :00, :15, :30, and :45. Each mark is a boundary, so :07 is seven minutes after :00 and rounds to :00 under the common quarter-hour method, while :08 is eight minutes after :00 and rounds to :15. Around the next boundary, :22 is seven minutes after :15 and rounds to :15; :23 is eight minutes after and rounds to :30. The same pattern continues at :37 and :38.",
          "Apply a stated rule to punches consistently, rather than choosing a favorable direction for a particular worker or shift. A sample day might start at 8:07, round to 8:00, and end at 4:53, round to 5:00. That produces a rounded span of nine hours before an unpaid meal deduction. Compare the result with actual punches and applicable policy: a rule that changes recorded minutes must not become a method that systematically erases compensable time.",
          "Rounding can affect both sides of a shift. An arrival at 8:08 rounds later to 8:15, but a departure at 4:52 rounds earlier to 4:45. Looking at just one punch does not reveal the net effect. For a fair review, examine representative records over time, including early arrivals, late departures, and work before or after a scheduled shift. The question is whether the method, in practice, captures time worked in a neutral way.",
          "Keep the original punch alongside any rounded payroll entry so the process is auditable. If records show that a person regularly performs work before the rounded start time, or that a method repeatedly reduces paid time, escalate the concern and seek a review. The Department of Labor regulation describes rounding practices in limited increments when they average out over time; it does not make every rounding policy automatically acceptable. State or local rules and current guidance may add requirements.",
          "For a manual check, group punches by the nearest quarter-hour, write the difference for each one, and total those differences across the sample. Rounding 8:08 to 8:15 adds 7 minutes, while 4:52 to 4:45 removes 7; those changes offset. If both punches instead round in a way that removes time, investigate the pattern. Preserve underlying time records and discuss specific dates with payroll.",
          "An employee should report all time actually worked even when the time clock is configured to round. A manager should not instruct staff to delay work or alter punches to make the schedule appear exact. When a punch is missed, use the correction process and state the actual time as accurately as possible. The goal is a record that reflects the work, with any permitted rounding applied consistently rather than guessed after the fact."
        ],
        table: {
          headers: [
            "Punch minute",
            "Nearest quarter-hour",
            "Example"
          ],
          rows: [
            [
              ":01-:07",
              ":00",
              "8:07 to 8:00"
            ],
            [
              ":08-:14",
              ":15",
              "8:08 to 8:15"
            ],
            [
              ":16-:22",
              ":15",
              "8:22 to 8:15"
            ],
            [
              ":23-:29",
              ":30",
              "8:23 to 8:30"
            ],
            [
              ":31-:37",
              ":30",
              "8:37 to 8:30"
            ],
            [
              ":38-:44",
              ":45",
              "8:38 to 8:45"
            ],
            [
              ":46-:52",
              ":45",
              "8:52 to 8:45"
            ],
            [
              ":53-:59",
              "next :00",
              "8:53 to 9:00"
            ]
          ]
        }
      },
      {
        id: "rounding-audit-checklist",
        heading: "A Practical Punch Review",
        paragraphs: [
          "Check the policy itself: identify the rounding increment, boundaries, and treatment of each punch type. Compare a sample of raw punches with payroll entries over a meaningful span instead of judging a single shift. Look for directional patterns, especially if start punches move later and end punches move earlier. Keep the date range and calculation notes so the review can be repeated or discussed with payroll.",
          "If you notice a mismatch, save the original punch details and write down the specific date, scheduled time, actual work, and recorded result. Ask a focused question and request the applicable correction procedure. Regulations and workplace circumstances differ, so this guide is not a determination that a particular policy complies. The cited federal rule is a starting point for understanding quarter-hour rounding; consult current official guidance or a qualified adviser about a dispute."
        ]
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
      {
        id: "conversion-and-pay-check",
        heading: "Use the Conversion Chart and Verify Gross Pay",
        paragraphs: [
          "The conversion is division, not a punctuation change: decimal hours equal minutes divided by 60. Thus 12 minutes is 0.20 hour, 24 minutes is 0.40, 36 minutes is 0.60, and 48 minutes is 0.80. Add the whole-hour portion after converting minutes. For example, 6 hours 24 minutes becomes 6 + 24/60 = 6.40 hours. The decimal digits describe a fraction of an hour, not a second base-60 clock display.",
          "A reverse check helps: convert the decimal fraction back into minutes. A value of 7.30 means 7 hours plus 0.30 times 60, or 18 minutes: 7:18. A value of 7.50 means 7:30. Since 30 minutes is half an hour, its decimal fraction should be .50. Values ending in .25, .50, and .75 correspond to 15, 30, and 45 minutes. This catches the common mistake of copying :30 as .30.",
          "Worked pay example: a shift totals 7 hours 45 minutes and the hourly rate is $20. Convert 45/60 to 0.75, giving 7.75 hours; multiplying 7.75 by $20 yields $155 gross straight-time pay before deductions or any overtime premium. If you entered 7.45, the calculation would instead be $149, a $6 difference. The correct rate and wage treatment still depend on payroll rules; conversion only represents duration accurately.",
          "Keep exact minutes through the week when possible. Two shifts of 7:20 and 7:40 convert to about 7.3333 and 7.6667, exactly 15 hours together. Rounding each displayed shift to two decimals gives 7.33 and 7.67, which also happens to total 15.00, but that coincidence is not guaranteed for every group of shifts. Sum total minutes first, divide by 60, and round only the final display.",
          "When copying hours to a form, check the column heading and required precision. An hours-and-minutes field may accept 7:45, while a decimal payroll field expects 7.75. Do not enter a colon-formatted time into a decimal-only field or interpret a displayed decimal as a timestamp. If the system rounds to tenths or hundredths, follow its documented policy and retain the underlying punches for reconciliation."
        ],
        table: {
          headers: [
            "Minutes",
            "Calculation",
            "Decimal hours"
          ],
          rows: [
            [
              "5",
              "5 / 60",
              "0.08"
            ],
            [
              "10",
              "10 / 60",
              "0.17"
            ],
            [
              "15",
              "15 / 60",
              "0.25"
            ],
            [
              "20",
              "20 / 60",
              "0.33"
            ],
            [
              "30",
              "30 / 60",
              "0.50"
            ],
            [
              "40",
              "40 / 60",
              "0.67"
            ],
            [
              "45",
              "45 / 60",
              "0.75"
            ],
            [
              "50",
              "50 / 60",
              "0.83"
            ],
            [
              "60",
              "60 / 60",
              "1.00"
            ]
          ]
        }
      },
      {
        id: "rounding-and-entry-checks",
        heading: "Rounding, Data Entry, and Reconciliation",
        paragraphs: [
          "Use the conversion chart as a reference, but keep the exact minute count while adding multiple shifts. A displayed value rounded to two decimals is convenient for a payroll field, yet the display is not a new measurement of the underlying punches. For a 7-hour-20-minute shift, the precise value is 7.3333 hours; enter the precision the system requests and retain 7:20 as the auditable original. Do not mix exact durations and rounded decimals in the same weekly sum.",
          "When reconciling, convert a submitted decimal back to hours and minutes and compare it with the timecard. If 8.40 appears on the form, it represents 8 hours and 24 minutes, not 8 hours and 40 minutes. If a form accepts only hundredths, follow its documented rounding convention; do not make a separate rounding adjustment by hand. Accurate conversion supports a wage calculation, but it does not determine overtime eligibility, deductions, tax withholding, or the correct rate."
        ]
      },
      {
        id: "avoid-decimal-field-confusion",
        heading: "Avoid Confusing Decimal Hours With Clock Time",
        paragraphs: [
          "A decimal value is a quantity of hours, not a time of day. For instance, 0.75 hours is 45 minutes, whereas 7:45 is a clock-style duration; both describe three quarters of an hour only after interpreting the whole-hour part. Confirm whether a payroll import expects a number like 7.75 or a duration like 7:45. A correctly calculated value entered in the wrong field can still produce an incorrect paycheck."
        ]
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
      {
        id: "monthly-hours-and-salary",
        heading: "Month-by-Month Hours and Salary Equivalents",
        paragraphs: [
          "The calendar table counts Monday through Friday as weekdays and uses eight scheduled hours per weekday. It does not subtract federal, state, or employer holidays, vacation, sick leave, or unpaid closures; those vary by location and workplace. 2027 has 261 weekdays, or 2,088 scheduled weekday hours on this simple calendar basis. That is eight hours above a 2,080-hour 52-week convention because the calendar year has an extra weekday beyond 260.",
          "To turn a monthly scheduled-hours estimate into a salary equivalent, multiply the hours by an hourly rate. At $25 per hour, a 168-hour month corresponds to $4,200 gross, while a 184-hour month corresponds to $4,600 gross. These are comparison amounts, not a prediction of a salaried employee paycheck: salary is commonly set annually and paid according to an employer calendar. The annual straight-time equivalent at $25 times 2,088 is $52,200 before holidays or leave.",
          "An average month is not a fixed work schedule. Dividing 2,088 by 12 gives 174 hours per month on the weekday-count method, but actual months differ because their weekday counts differ. For budget comparisons, choose a consistent basis: the actual calendar weekdays, a standard 2,080-hour year, or an individualized schedule after holidays. State assumptions beside a projection so readers do not mistake gross scheduled time for paid hours or take-home pay.",
          "For a personal estimate, identify normal paid hours per workday, then multiply by weekdays actually scheduled. A four-day, ten-hour schedule can still total 40 hours in a complete week, but the daily pattern differs from a five-day schedule and local overtime rules may matter. To estimate salary from an hourly amount, multiply applicable annual hours by the rate; to estimate an hourly equivalent from salary, divide by the chosen annual-hours assumption and explain that choice."
        ],
        table: {
          headers: [
            "Month 2027",
            "Weekdays",
            "Hours at 8/day",
            "Gross at $25/hour"
          ],
          rows: [
            [
              "January",
              "21",
              "168",
              "$4,200"
            ],
            [
              "February",
              "20",
              "160",
              "$4,000"
            ],
            [
              "March",
              "23",
              "184",
              "$4,600"
            ],
            [
              "April",
              "22",
              "176",
              "$4,400"
            ],
            [
              "May",
              "21",
              "168",
              "$4,200"
            ],
            [
              "June",
              "22",
              "176",
              "$4,400"
            ],
            [
              "July",
              "22",
              "176",
              "$4,400"
            ],
            [
              "August",
              "22",
              "176",
              "$4,400"
            ],
            [
              "September",
              "22",
              "176",
              "$4,400"
            ],
            [
              "October",
              "21",
              "168",
              "$4,200"
            ],
            [
              "November",
              "22",
              "176",
              "$4,400"
            ],
            [
              "December",
              "23",
              "184",
              "$4,600"
            ]
          ]
        }
      },
      {
        id: "calendar-assumptions-and-planning",
        heading: "Use the Calendar Without Overstating Paid Hours",
        paragraphs: [
          "Weekday counts are calendar facts, while work hours depend on the person's schedule. The monthly figures assume every Monday through Friday is scheduled for eight hours. A public holiday on a weekday still appears in the calendar count, even if a workplace closes or pays holiday leave. To estimate actual scheduled hours, subtract only the dates that apply to the employee and account for part-time patterns, shutdowns, and planned leave separately.",
          "The monthly gross equivalents in the table use a constant $25 hourly comparison rate. Multiply the displayed monthly hours by that rate; for January, 168 times $25 equals $4,200. This is not a monthly salary promise, tax estimate, or take-home amount. Annual payroll often distributes a fixed salary evenly, so checks need not rise in months with more weekdays. If comparing offers, state whether your calculation uses 2,080 standard hours or 2,088 calendar weekdays.",
          "For a quick annualization, 2,088 weekday hours at $25 per hour gives $52,200 before time off or premiums. At $30 per hour the same simple basis gives $62,640. A 2,080-hour standard instead gives $52,000 and $62,400 respectively. The difference comes only from the chosen hour assumption. A good comparison labels that assumption, excludes unpaid absences consistently, and uses the actual schedule when it is known."
        ]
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
      {
        id: "two-week-pay-example",
        heading: "A Biweekly Paycheck Does Not Merge Workweeks",
        paragraphs: [
          "A pay period is an administrative window for issuing wages; the fixed workweek is the unit used for the general federal overtime test. The workweek is a regularly recurring period of 168 hours, or seven consecutive 24-hour days, and does not have to match Sunday through Saturday. Once established, it is generally treated separately. A pay period that pays every other Friday can therefore contain two overtime calculations.",
          "Consider an employee paid $20 per hour who records 45 hours in the first workweek and 35 in the second. The combined total is 80 hours, but the first week has five hours above 40. At a simple 1.5-times rate, those five overtime hours are paid at $30 each. Week one gross is 40 times $20 plus 5 times $30, or $950; week two is 35 times $20, or $700. The two-week gross is $1,650 before deductions, assuming no other pay components or special rules.",
          "The reverse pattern has a different result: 35 hours in Week 1 and 45 in Week 2 also totals 80, but the five overtime hours now fall in Week 2. A total-only report would conceal which week triggered the premium. A 50-hour first week and 30-hour second week is not made into 40 and 40 merely because the employer issues one combined paycheck. Keep the daily records grouped by the employer workweek.",
          "Federal overtime calculations can involve a regular rate that includes certain nondiscretionary compensation, and state law can provide additional protections such as daily overtime. Certain narrow exceptions exist, including specific hospital or residential-care arrangements that meet statutory requirements. Do not use this illustration as a substitute for checking the employee classification, compensation arrangement, established workweek, and applicable law. Ask payroll to show the weekly breakdown if a biweekly statement only displays combined hours.",
          "For a practical reconciliation, list the seven dates assigned to each workweek, sum actual hours for each row, and separate regular from overtime totals before combining pay. Confirm that paid leave is not incorrectly counted as hours actually worked for federal overtime, while also checking any stricter applicable rule. Keep the original punches and note corrections. A clear two-row summary makes a pay question easier to explain and prevents the 80-hour shortcut from hiding weekly overtime."
        ],
        table: {
          headers: [
            "Workweek",
            "Hours worked",
            "Regular hours",
            "Overtime hours",
            "Gross at $20; OT $30"
          ],
          rows: [
            [
              "Week 1",
              "45",
              "40",
              "5",
              "$950"
            ],
            [
              "Week 2",
              "35",
              "35",
              "0",
              "$700"
            ],
            [
              "Biweekly total",
              "80",
              "75",
              "5",
              "$1,650"
            ]
          ]
        },
        externalSource: {
          label: "U.S. Department of Labor, Fact Sheet #23: Overtime Pay Requirements of the FLSA",
          href: "https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay"
        }
      },
      {
        id: "pay-period-review-steps",
        heading: "How to Review a Two-Week Time Record",
        paragraphs: [
          "Start with the employer's established workweek start and end, then assign each daily shift to the right seven-day block. Record actual hours worked for every day and total the two workweeks separately. Next, identify the hours above the applicable threshold in each week and apply the correct regular-rate method. Only after each week is reviewed should the amounts be combined for the biweekly payroll statement. This order prevents a combined 80-hour total from masking a 45-hour week.",
          "Compare the calculation with the pay statement and retain supporting time entries. If a week includes a bonus, commission, paid leave, multiple rates, or work in a state with daily overtime, ask how that item was handled; the simple table does not cover every regular-rate or state-law issue. Fact Sheet #23 describes federal overtime requirements and exclusions. For a case-specific question, use the official source and consult payroll or a qualified adviser with the employee's full records."
        ]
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
      {
        id: "worked-pay-example",
        heading: "Worked Pay Example: A Ten-Hour California Shift",
        paragraphs: [
          "For a nonexempt employee covered by California's general daily overtime rule, the first eight hours worked in a workday are generally paid at the regular rate, and hours over eight through twelve are generally paid at one and one-half times that rate. Hours above twelve in the workday are generally double time. The rules have qualifications and exceptions, and weekly overtime and the seventh consecutive workday provisions may also apply. Review official state guidance for the facts of a specific job.",
          "Suppose an eligible employee earns $20 per hour and works ten hours in one workday. Under the general daily calculation, eight regular hours pay $160, and two overtime hours at $30 per hour pay $60. The shift total is $220 gross, before deductions. The arithmetic is 8 x $20 + 2 x ($20 x 1.5) = $220. This example assumes the ten hours are in one workday and does not include other compensation affecting the regular rate.",
          "If the same ten hours were spread across two workdays, the daily calculation could be different even though the total duration is unchanged. For example, five hours on each day would not cross the eight-hour daily threshold, though total weekly hours and other circumstances still need review. The date and workday boundaries matter. Do not infer the result from a timesheet total alone; preserve actual daily start and finish times and identify the employer workday.",
          "For a longer shift, a hypothetical 13-hour workday under the general rule includes eight hours at the base rate, four hours at 1.5 times, and one hour at twice the rate. At $20 per hour, that is $160 + $240 + $40 = $440. This illustrates the rate tiers only; meal-period compliance, rounding, regular-rate components, exemptions, alternative workweek schedules, and other rules can change an actual paycheck.",
          "Check whether an alternative workweek schedule or an industry-specific exemption applies before classifying a ten-hour shift. A schedule alone does not establish an exception. Compare the employee's actual daily hours, consecutive workdays, and weekly total with official state requirements. If the calculation affects wages due, consult the California Labor Commissioner or a qualified professional rather than relying solely on this general example."
        ],
        externalSource: {
          label: "California DIR Overtime FAQ",
          href: "https://www.dir.ca.gov/dlse/FAQ_Overtime.htm"
        }
      },
      {
        id: "daily-record-review",
        heading: "Separate Daily and Weekly Review",
        paragraphs: [
          "For California payroll, start with each employee workday and distinguish regular, overtime, and double-time tiers before reviewing the weekly total. Then check whether weekly overtime, the seventh consecutive workday provision, or an applicable exception adds another rule. Do not count the same hour twice as a premium without applying the governing rule for overlapping thresholds. Payroll systems may use established allocation methods; the exact calculation depends on current law and the employee's circumstances.",
          "Keep the daily punch record, meal-period entries, rate information, and schedule together. A simple hours calculator can establish elapsed time and subtract an unpaid break, but it cannot decide employee classification or whether an alternative workweek election is valid. The California DIR FAQ is an official starting point for current state guidance. If a shift spans midnight or crosses the employer workday, confirm how the workday is defined before assigning hours to a daily bucket."
        ]
      },
      {
        id: "verify-the-employer-workday",
        heading: "Confirm the Defined Workday Before Applying Tiers",
        paragraphs: [
          "When a shift is close to midnight, first confirm the employer workday start and assign hours consistently before applying daily tiers. A calendar date and a defined workday are not always interchangeable for payroll analysis. Keep the actual clock records, schedule, and any meal-period notes together. If the workday boundary or alternative schedule is disputed, ask the California Labor Commissioner or a qualified adviser to review the facts rather than assuming a calculator can resolve the legal question."
        ]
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
      {
        id: "break-deduction-examples",
        heading: "How Break Entries Change Paid Hours",
        paragraphs: [
          "The key question is not simply how long a break lasted; it is whether the employee was relieved from duty and what rules apply. Under federal guidance, short rest periods of about five to twenty minutes are generally counted as hours worked. A meal period is generally unpaid only when it is bona fide and the employee is completely relieved of duties. State or local laws may impose additional meal timing, length, or paid-rest requirements.",
          "Example: a shift from 8:00 AM to 4:30 PM spans 8 hours 30 minutes. If a 30-minute meal is duty-free and properly unpaid, net paid time is 8:00. If the employee must answer calls, watch equipment, or perform other work during that period, the break may not qualify as unpaid under the applicable rule; document the actual circumstances and ask payroll how to correct the record.",
          "A short paid rest break should not be subtracted as if it were an unpaid meal. If a worker has two ten-minute paid rest breaks and one 30-minute bona fide unpaid meal during a ten-hour elapsed shift, the general arithmetic deducts only the unpaid meal, leaving 9.5 hours paid. This example describes time accounting, not an entitlement to a particular break schedule; entitlements vary by jurisdiction, occupation, and policy.",
          "When a scheduled meal is interrupted, record the interruption instead of leaving a standard automatic deduction in place. A timekeeping system may require a missed-meal or edit code, while a written timesheet may need a note and supervisor review. The record should reflect work actually performed. A planned break and an actual break are not interchangeable, so a payroll process should offer workers a practical way to report a missed or shortened meal.",
          "For a weekly review, compare each scheduled break with the employee's record and investigate missing or identical deductions rather than assuming every shift followed the same pattern. Keep a note of the date, actual duration, and work performed during the pause. The Department of Labor source explains federal hours-worked principles, but state requirements can be stricter. Use official state labor-agency material for local rules and seek qualified advice for a dispute."
        ],
        table: {
          headers: [
            "Shift / break situation",
            "Elapsed time",
            "Deduction example",
            "Paid time"
          ],
          rows: [
            [
              "8:00 to 4:30; 30-min duty-free meal",
              "8:30",
              "0:30",
              "8:00"
            ],
            [
              "8:00 to 4:30; meal worked through",
              "8:30",
              "0:00 pending review",
              "8:30"
            ],
            [
              "8:00 to 6:00; 30-min meal + two paid 10-min rests",
              "10:00",
              "0:30",
              "9:30"
            ]
          ]
        },
        externalSource: {
          label: "U.S. DOL Fact Sheet #22: Hours Worked",
          href: "https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked"
        }
      },
      {
        id: "recording-break-exceptions",
        heading: "Document Missed or Interrupted Meals",
        paragraphs: [
          "A time record should distinguish an ordinary meal from a missed, shortened, or interrupted one. If work continues during a scheduled lunch, note when the work occurred and notify the responsible supervisor using the employer's reporting process. A system that applies an automatic deduction should provide a way to report an exception. Do not change the punch to make a schedule look complete; accuracy depends on actual conditions, not the planned break duration.",
          "For managers, review exception reports promptly and ask neutral questions about the specific shift. A recurring pattern may point to a staffing or scheduling issue as well as a payroll adjustment. Federal rules provide a baseline for hours worked, while state and local requirements may add duties and deadlines. The DOL Fact Sheet #22 explains federal principles; consult the labor agency for the jurisdiction and qualified counsel for a particular dispute."
        ]
      },
      {
        id: "apply-the-right-break-rule",
        heading: "Keep Federal Principles Separate From Local Entitlements",
        paragraphs: [
          "Federal hours-worked guidance explains when a short rest break or a bona fide meal period is counted as work, but it does not by itself answer every question about when a break must be offered. State and local laws may set required timing, length, or additional premiums. An employer policy or collective agreement may also be more generous. Identify the employee location and applicable policy, then record actual breaks accurately; do not treat a general federal example as the complete local schedule."
        ]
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
