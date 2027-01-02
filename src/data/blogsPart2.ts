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
      {
        id: "spot-and-correct-errors",
        heading: "A Practical Review Before Payroll Closes",
        paragraphs: [
          "Most errors are easier to fix when a worker checks entries each day rather than reconstructing an entire pay period at the deadline. Compare the scheduled shift with actual clock-in and clock-out times, verify the date and AM or PM, and record a missed punch as soon as it is noticed. A correction should identify what changed and why under workplace process. Never change a time merely to make the total match a planned schedule.",
          "Decimal notation deserves a reverse check. Seven hours 30 minutes is 7.50 hours because 30 divided by 60 equals one half. If a form says 7.30, it represents 7 hours 18 minutes, not 7:30. For a $25 hourly rate, that 12-minute difference is $5 per shift before considering premiums. Multiply affected shifts by minutes, convert to hours, then multiply by the rate to understand the scale of a recurring error.",
          "Break deductions should reflect what happened, not only what the schedule expected. A planned 30-minute meal that was skipped or interrupted should be reported through the employer process instead of being silently deducted. Likewise, do not subtract a short paid rest break as though it were an unpaid meal. Federal, state, and local rules can differ, so preserve the details and ask payroll how the time should be recorded.",
          "Check overtime in the correct workweek. A two-week total of 80 may hide 45 hours in one week and 35 in the next. Under the general federal framework, those five hours above 40 in the first workweek are not erased by the short second week. Additional state daily rules or a different regular-rate calculation can apply. A weekly breakdown is more useful than a single biweekly total when investigating a difference.",
          "Rounding punches only downward is another warning sign. A permitted rounding practice must be evaluated for how it works over time, not just whether a particular punch moved by a few minutes. Keep raw punches and compare them with payroll entries across shifts. Also check for duplicate dates, overlapping shifts, early clock-outs, unpaid breaks entered twice, and totals rounded before the week was added.",
          "Close the review by reconciling timecard hours with the pay statement and documenting open questions. Note each date, submitted value, value believed correct, and supporting details. Submit corrections before the stated cutoff when possible and retain a copy. This practical trail helps payroll reproduce the calculation and gives you a clear record if an adjustment must be followed up in the next cycle."
        ]
      },
      {
        id: "verify-a-repeated-pay-period-error",
        heading: "Estimate the Effect and Report the Specific Dates",
        paragraphs: [
          "To estimate a repeated discrepancy, calculate the per-shift difference in minutes, multiply by the number of affected shifts, and divide by 60. A 12-minute discrepancy across five shifts is 60 minutes, or one hour; at $25 per hour that is $25 in straight-time value before any overtime implications. This is a way to describe the scale, not a replacement for a payroll review. Provide the original time entries and ask how corrections are processed."
        ]
      },
      {
        id: "communicate-a-correction",
        heading: "Make Corrections Traceable",
        paragraphs: [
          "When submitting a correction, include the pay-period dates and the individual shift rather than only a new total. Keep a copy of the message or form and confirm whether payroll will issue an adjustment now or on the next statement. This avoids repeating the same investigation and lets both the employee and payroll verify that the corrected hours reached the final record."
        ]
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
      {
        id: "choosing-and-maintaining-the-record",
        heading: "Choose the Record That Matches the Work",
        paragraphs: [
          "A time card is organized around attendance: when a person started, stopped, and took a break. A timesheet may instead summarize time by project, client, task, or day. A company can use both: punches preserve raw attendance events while a separate allocation sheet assigns portions of those hours to projects. The records should reconcile, but they serve different questions and should not be confused when investigating a missed punch or client charge.",
          "For an hourly shift worker with predictable start and finish times, a time card makes exceptions visible. For a consultant moving among clients, a task-based timesheet can explain where the day went. A project record should still be honest about actual working time and not replace required payroll records. If staff must enter both systems, explain which controls attendance and how supervisors resolve inconsistencies.",
          "Federal recordkeeping rules distinguish payroll records from basic time records. The FLSA generally requires payroll records to be preserved for three years and supplementary records, including time cards and work schedules, for two years. State rules, litigation holds, contracts, or other regulations may call for longer retention. Confirm the applicable schedule with a qualified source rather than treating a short summary as permission to discard records early.",
          "Use a consistent approval trail: workers review their entries, supervisors confirm corrections, and payroll retains the submitted version and supporting edits. A signature can document review but does not make an inaccurate entry correct. A digital record should preserve who changed a punch and when. A paper card should be legible and corrected transparently according to policy rather than overwritten without explanation.",
          "When comparing a task sheet with punches, the total allocated time should not exceed the actual paid work interval unless there is a clear documented reason. For example, a day with 7.5 paid hours might show 3.0 hours for Client A, 2.5 for Client B, and 2.0 for internal work. Those categories sum to 7.5. This check can catch duplicate project entries while leaving payroll attendance separate from billing decisions.",
          "Choose a format based on its purpose, then train users on its limits. A time card is not automatically a project invoice, and a task list is not automatically proof of attendance. Keep definitions, cutoff dates, correction steps, and access permissions written down. Review the process when schedules or systems change so workers do not enter the same hour twice or assume an unapproved rounding rule applies to every record."
        ],
        table: {
          headers: [
            "Feature",
            "Time card",
            "Timesheet"
          ],
          rows: [
            [
              "Primary detail",
              "Clock-in/out and breaks",
              "Hours by task, day, or project"
            ],
            [
              "Best fit",
              "Shift attendance",
              "Project allocation or billing"
            ],
            [
              "Useful review",
              "Compare punches with schedule",
              "Reconcile categories to work time"
            ],
            [
              "Federal retention summary",
              "Supplementary time records: generally 2 years",
              "Payroll records: generally 3 years"
            ]
          ]
        }
      },
      {
        id: "make-the-records-reconcile",
        heading: "Reconcile Attendance With Project Allocations",
        paragraphs: [
          "At a month-end review, compare project allocations to approved attendance totals for the same dates. Suppose a time card shows 38 paid hours in a week while project entries show 36 billable hours and 2 internal hours; those figures reconcile. If the task sheet shows 41 hours, identify duplicated blocks or different date ranges before billing or approving the report. The purpose is to explain every hour, not to force every attendance hour to be billable."
        ]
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
      {
        id: "overnight-records-and-breaks",
        heading: "Record the Date, Break, and Shift Crossing",
        paragraphs: [
          "An overnight shift should be represented as a positive duration even though the displayed clock time after midnight looks earlier than the start. In 24-hour notation, 10:00 PM is 22:00 and 6:00 AM the next day is 06:00. Add 24 hours to the finish, producing 30:00; 30:00 minus 22:00 equals eight hours. A calculator may handle that rollover automatically, but review its next-day indicator.",
          "A detailed example is 9:45 PM to 6:15 AM. The interval to midnight is 2:15, and midnight to 6:15 is 6:15, for 8:30 elapsed. Subtract a 30-minute unpaid meal only if it was actually a qualifying unpaid period, leaving 8:00 paid. Writing the two segments can catch a date error or an accidental one-hour AM/PM mistake.",
          "Pay-period boundaries and workweek boundaries are separate from midnight. If an overnight shift crosses the employer workweek start, payroll may need to allocate time according to established timekeeping and legal rules. Do not assume the whole shift belongs to whichever date appears on the schedule. Keep the actual start and finish, identify the next-day date, and ask payroll how hours near a workweek boundary are assigned.",
          "When building a weekly record, agree on a convention for listing a night shift: start date, split at midnight, or separate calendar-date intervals. The convention should make total time and workweek allocation clear, not conceal hours. If splitting, enter 10:00 PM to midnight as 2:00 and midnight to 6:00 AM as 6:00, then reconcile the two segments to eight hours before breaks.",
          "Break timing can matter on a night shift just as it does during daytime work. Note when the break began and ended, whether the worker was relieved of all duties, and whether it was shortened or interrupted. A fixed deduction may not reflect an actual shift. Federal rules provide general principles for paid rest periods and unpaid bona fide meals, while state requirements may be stricter.",
          "Night differential pay is a separate question from duration. Federal law does not generally require a higher rate solely because work occurs at night, but an employer policy, collective agreement, or state rule may provide a premium. Record the shift accurately first, then check the compensation agreement to determine whether a differential applies. Do not build a rate assumption into the hours subtraction."
        ]
      },
      {
        id: "calculate-a-longer-night-shift",
        heading: "Longer Example: Split the Shift and Reconcile It",
        paragraphs: [
          "Consider a 7:50 PM to 5:20 AM shift. From 7:50 PM to midnight is 4 hours 10 minutes; from midnight to 5:20 AM is 5 hours 20 minutes. Together that is 9 hours 30 minutes elapsed. If a 30-minute meal was actually unpaid and duty-free, net time is 9:00. Check that the calendar date changes at midnight and that the timecard does not omit the first or second segment.",
          "If the shift includes multiple pauses, list each separately and identify whether each was paid. For example, a 15-minute paid rest remains in the total, while a qualifying 30-minute unpaid meal is deducted; the net calculation is not a rule to subtract every break If a shift spans the workweek boundary or involves a differential, ask payroll how it allocates the intervals and applicable pay rate. Keep the underlying timestamps so the result can be reproduced."
        ]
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
      {
        id: "compare-the-weekly-patterns",
        heading: "Compare Time, Commutes, and Daily Overtime",
        paragraphs: [
          "The schedules differ in how hours are distributed even when each is planned to total 40 per week. A 5x8 pattern uses five equal workdays. A 4x10 pattern uses four longer workdays and usually three nonwork days. A 9/80 pattern spreads 80 hours across a two-week cycle, with one day off; its precise daily pattern and workweek boundary must be specified. Breaks may extend time spent at work beyond paid hours.",
          "Consider a 9/80 cycle with eight nine-hour days and one eight-hour day: 8 x 9 + 8 = 80 hours, with the tenth weekday off. The order of the eight-hour day and workweek boundary are not incidental details. Employers using such a schedule must establish the schedule and workweek correctly. A two-week total alone does not determine overtime treatment in every jurisdiction.",
          "For commuting, a four-day schedule means one fewer commute day than a five-day pattern in a typical week, but each commute may occur on a longer shift day. Compare travel time, childcare needs, and recovery between workdays rather than assuming fewer days are always preferable. Employees should ask how holidays, scheduled leave, and a partial week are handled under the written policy.",
          "In a daily-overtime jurisdiction, a ten-hour shift can produce a different premium from five eight-hour shifts even when weekly hours match. California, for example, generally has daily overtime rules for covered nonexempt workers, subject to exceptions and valid alternative schedules. Federal rules generally use a 40-hour workweek threshold for covered nonexempt workers. Check the law and agreement before describing a schedule as overtime-free.",
          "Use a schedule comparison as a planning tool, not a payroll verdict. Identify paid work hours, unpaid meals, on-call requirements, and the employer workweek start. If a schedule alternates day lengths, calculate each day separately and keep weekly totals distinct. A manager can explain in writing how a holiday or absence affects scheduled hours so employees know what a particular 40-hour week means."
        ],
        table: {
          headers: [
            "Pattern",
            "Typical two-week distribution",
            "Days worked",
            "Planned hours",
            "Planning note"
          ],
          rows: [
            [
              "5x8",
              "5 days x 8 hours each week",
              "10",
              "80",
              "Five shorter workdays per week"
            ],
            [
              "4x10",
              "4 days x 10 hours each week",
              "8",
              "80",
              "Four longer days; review daily overtime rules"
            ],
            [
              "9/80",
              "Eight 9-hour days + one 8-hour day",
              "9",
              "80",
              "One weekday off; define workweek boundary"
            ]
          ]
        }
      },
      {
        id: "choose-a-pattern-with-clear-rules",
        heading: "Questions to Ask Before Changing Schedules",
        paragraphs: [
          "Before adopting a compressed schedule, document start and finish times, unpaid meal expectations, coverage needs, and how holidays or leave affect the weekly total. Confirm that employees know which days are scheduled and how to report extra work. A schedule called 4x10 does not mean every week will contain exactly 40 hours: training, a partial week, sick leave, or a call-back can change actual hours and may affect overtime.",
          "For a 9/80 rotation, write down the specific recurring workweek boundary and which day is the shorter shift. If employees or payroll use different interpretations, the same punches can be assigned to different weekly calculations. Review the arrangement against jurisdictional rules before launch and communicate how the schedule changes in holiday weeks. The table compares planned hours only; actual payroll depends on time worked and applicable law."
        ]
      },
      {
        id: "measure-the-real-schedule",
        heading: "Compare Actual Hours After the Trial Period",
        paragraphs: [
          "After a schedule change, compare several ordinary weeks with the intended pattern. Note call-backs, training, partial shifts, and unpaid meals separately, because these can change both time at the workplace and paid weekly hours. Discuss recurring differences with management and update the written schedule when needed; the comparison table describes planned hours, not a guarantee of how every workweek will be recorded."
        ]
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
      {
        id: "calculate-an-overtime-total",
        heading: "Calculate the Premium and Weekly Gross",
        paragraphs: [
          "Multiply the applicable regular hourly rate by 1.5 to find the usual time-and-a-half rate. If the rate is $19, the premium rate is $28.50. To calculate a week with 40 regular hours and 5 overtime hours, compute 40 x $19 = $760 and 5 x $28.50 = $142.50, for $902.50 gross under this simple example. It assumes the rate used for overtime is correct and excludes other pay elements and deductions.",
          "The overtime premium portion is the extra half-rate above straight time: at $19 per hour, that additional amount is $9.50 for each overtime hour. Some payroll presentations show all overtime hours at 1.5x; others separate straight-time and premium amounts. The total should still match the applicable calculation. Do not compare a single line item without checking how the pay statement labels regular wages and overtime premium.",
          "Federal overtime eligibility is not decided by a job title alone. Coverage, duties, salary basis, pay arrangement, and applicable exemptions can matter. State law may set a different or additional threshold. When checking a real paycheck, confirm the workweek, hours worked, regular rate, and any relevant agreement or state rule rather than assuming every worker uses the same formula.",
          "Holiday pay is another distinct concept. Federal law does not generally require a higher rate just because a shift falls on a holiday, although employer policy or agreement may promise one. If total hours trigger overtime, that overtime question is separate from a holiday premium. Review the written policy and pay statement to see which rule produced the amount.",
          "Double time means twice the relevant rate, but it does not apply universally. California has circumstances where state law requires it, and employers or collective agreements may provide it elsewhere. Identify the triggering rule and the hours it covers before multiplying by two. This page offers general arithmetic, not legal advice about eligibility or the regular rate.",
          "When validating the result, multiply each bucket by its rate and add the amounts before taxes and deductions. For example, 38 regular hours at $19 plus 4 overtime hours at $28.50 is $722 + $114 = $836. If a separate bonus or different rate applies, ask payroll how it affects the regular-rate calculation. Save the time record and calculation together for a clear reconciliation."
        ],
        table: {
          headers: [
            "Base rate",
            "1.5x rate",
            "2x rate"
          ],
          rows: [
            [
              "$15",
              "$22.50",
              "$30.00"
            ],
            [
              "$19",
              "$28.50",
              "$38.00"
            ],
            [
              "$22",
              "$33.00",
              "$44.00"
            ],
            [
              "$25",
              "$37.50",
              "$50.00"
            ],
            [
              "$30",
              "$45.00",
              "$60.00"
            ]
          ]
        }
      },
      {
        id: "check-the-regular-rate-and-context",
        heading: "Check Which Rate and Hours Belong in the Formula",
        paragraphs: [
          "Time and a half is a multiplier, so the arithmetic is simple once the correct regular rate and qualifying overtime hours are known. A worker with a $22 base rate has a 1.5x rate of $33. If five hours qualify, those hours total $165 at that rate. The full weekly amount also includes regular hours, and certain compensation may affect the regular-rate calculation. Ask payroll how bonuses, multiple rates, or other earnings are handled.",
          "Do not multiply all hours in a pay period by 1.5 merely because the paycheck includes an overtime line. The threshold is evaluated under the applicable workweek rules, and state daily overtime can create a separate calculation. A useful review lists the workweek dates, actual hours, rate used, and overtime category. If the listed rate differs from the base wage, request the calculation method and compare it with official federal or state guidance."
        ]
      },
      {
        id: "keep-a-clear-overtime-record",
        heading: "Keep the Calculation Easy to Follow",
        paragraphs: [
          "A transparent calculation lists the workweek dates, regular hours, overtime hours, base or regular rate, multiplier, and gross amount for each bucket. Keep the time record beside that summary. If a number cannot be reproduced from the punches and applicable method, ask for a line-by-line explanation before assuming the displayed total is correct."
        ]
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
      {
        id: "military-time-reference-chart",
        heading: "Military Time Conversion Chart and Shift Arithmetic",
        paragraphs: [
          "The 24-hour clock labels each time with a two-digit hour from 00 through 23 and minutes from 00 through 59. Read 0700 as zero-seven hundred, or 7:00 AM; read 1900 as nineteen hundred, or 7:00 PM. The leading zero is useful because it keeps hours aligned in tables and electronic records. Minutes stay the same during conversion: 7:35 AM is 0735 and 7:35 PM is 1935.",
          "To convert a PM time after noon, add 12 to its hour: 1:00 PM becomes 13:00, 4:25 PM becomes 16:25, and 11:50 PM becomes 23:50. Noon itself is 1200, not 2400. Midnight at the start of a calendar day is 0000. Some organizations use 2400 to label the end of a day, but ordinary time-entry systems usually represent that instant as 0000 on the next date; follow the system convention.",
          "For subtraction, convert both endpoints and keep the date relationship visible. A 07:15 start and 15:45 finish span 8 hours 30 minutes. For an overnight shift from 22:30 to 06:15, add 24:00 to the finish, giving 30:15 minus 22:30, or 7:45. You can also split it into 1:30 before midnight and 6:15 after midnight. Subtract an unpaid break only after finding elapsed duration.",
          "Common errors include treating 1300 as 1:00 AM, forgetting that noon is 1200, or adding 12 to midnight. A quick conversion check is to ask whether the hour is in the morning or afternoon and whether the result falls between 0000 and 2359. For a time like 12:20 AM, use 0020; for 12:20 PM, use 1220. The minutes do not change.",
          "For a payroll record, the clock format does not determine the paid amount or overtime category. It simply removes ambiguity about AM and PM. Keep dates and break notes with the numeric times, particularly around midnight or the workweek boundary. If a software form accepts compact input such as 1730, verify whether it expects four digits or a colon-separated value before submitting.",
          "Practice by converting a sample sequence: 6:05 AM is 0605, 12:00 PM is 1200, 3:40 PM is 1540, and 10:15 PM is 2215. Then calculate the elapsed time between 1540 and 2215: 6 hours 35 minutes. Reverse-convert 2215 by subtracting 12 from 22 to get 10:15 PM. Using both directions is a fast way to catch a transcription error."
        ],
        table: {
          headers: [
            "24-hour time",
            "12-hour time",
            "24-hour time",
            "12-hour time"
          ],
          rows: [
            [
              "0000",
              "12:00 AM midnight",
              "1200",
              "12:00 PM noon"
            ],
            [
              "0100",
              "1:00 AM",
              "1300",
              "1:00 PM"
            ],
            [
              "0600",
              "6:00 AM",
              "1800",
              "6:00 PM"
            ],
            [
              "0900",
              "9:00 AM",
              "2100",
              "9:00 PM"
            ],
            [
              "1100",
              "11:00 AM",
              "2300",
              "11:00 PM"
            ],
            [
              "0730",
              "7:30 AM",
              "1530",
              "3:30 PM"
            ],
            [
              "1145",
              "11:45 AM",
              "1745",
              "5:45 PM"
            ]
          ]
        }
      },
      {
        id: "work-with-compact-time-inputs",
        heading: "Enter Compact Times Without Dropping Digits",
        paragraphs: [
          "When a system accepts four digits, enter a leading zero for times before 10:00 AM: 0730 means 7:30 AM and 0915 means 9:15 AM. The same minutes remain unchanged for afternoon times, so 1545 means 3:45 PM. Do not write a decimal point between hours and minutes; 15.45 can be mistaken for a decimal quantity, not 15:45 on a 24-hour clock.",
          "For a quick cross-check, convert the entry back to a familiar clock time before calculating duration. A shift from 0645 to 1515 runs from 6:45 AM to 3:15 PM, or 8 hours 30 minutes before breaks. From 2310 to 0710 the next day is eight hours: 50 minutes to midnight plus 7 hours 10 minutes after midnight. Record the next-day date explicitly so a sequence of compact numbers cannot hide a rollover."
        ]
      },
      {
        id: "confirm-the-calendar-date",
        heading: "Pair Every Time With Its Date",
        paragraphs: [
          "The same 0000 or 0600 value occurs every day, so a four-digit time is incomplete without its date when recording attendance. This is especially important for an overnight shift, a schedule change, or a workweek boundary. Write the start date and finish date explicitly, then calculate the interval; the 24-hour format removes AM/PM ambiguity but does not replace calendar information."
        ]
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
      {
        id: "build-a-client-ready-time-log",
        heading: "Build a Client-Ready Billable Hours Log",
        paragraphs: [
          "Agree with the client on what counts as billable before work begins. The engagement terms can say whether meetings, research, revisions, travel, and brief communications are included, and whether a minimum increment applies. Apply the same documented method to everyone on the project. A clear scope prevents a later invoice from turning into a debate over whether an activity was expected.",
          "Use a separate row for each task or uninterrupted work block. Record the date, client, project, concise task description, start and stop times or duration, and billable status. Enter notes while the work is fresh rather than reconstructing a week from calendar reminders. If you pause for a personal break, stop the billable interval unless the contract specifically says otherwise.",
          "Example: research takes 1 hour 20 minutes, a client call takes 35 minutes, and drafting takes 2 hours 10 minutes. Total actual time is 4 hours 5 minutes, or 4 + 5/60 = 4.0833 decimal hours. At $100 per hour, the unrounded amount is $408.33 before any agreed rounding, taxes, or expenses. State your rounding practice in the agreement and apply it consistently rather than rounding each task opportunistically.",
          "Not every working hour needs to be billed. Marketing, bookkeeping, and proposal writing may be overhead unless a client contract includes them. Track nonbillable time too if you want to understand utilization: 24 client hours in a 40-hour workweek means 60 percent of recorded work time was billable. That ratio is a planning measure, not a universal productivity benchmark or a promise to clients.",
          "At invoice time, group entries by client and project, review descriptions for clarity, and reconcile the sum with the working log. Preserve the underlying detail even if an invoice displays only weekly totals. A client should be able to understand what the charge covers without receiving unnecessary confidential notes. Correct mistakes transparently and keep a copy of the version actually sent.",
          "For several clients, use distinct identifiers and verify that no block is allocated to two accounts. If a day includes three clients, each task row should add to the total hours available, with breaks and administrative work identified separately. Exporting a CSV can make review easier, but inspect the columns and decimal format before sharing so hours are not mistaken for minutes or a timestamp."
        ]
      },
      {
        id: "review-invoice-math-before-sending",
        heading: "Review the Invoice Calculation Before Sending",
        paragraphs: [
          "Round only according to the agreed contract and show the arithmetic consistently. If a contract bills in six-minute increments, one increment is 0.1 hour; if it uses quarter hours, 15 minutes is 0.25 hour. Those are different policies, and a freelancer should not switch methods between clients or tasks without agreement. Keep raw start and stop times alongside any rounded billable total so a question can be answered from the record.",
          "Before sending an invoice, total each task in minutes, convert the summed duration to decimal hours, and multiply by the applicable rate. For 3 hours 45 minutes at $80 per hour, 45/60 is .75, so 3.75 x $80 = $300. Add expenses separately if the agreement permits them and label them clearly. Confirm client name, covered dates, project code, and payment terms, then retain a copy of the exact invoice sent."
        ]
      },
      {
        id: "keep-audit-support",
        heading: "Retain Support for Each Invoice",
        paragraphs: [
          "Store the approved scope, time log, rounding terms, and final invoice together for the period covered. Limit client-facing notes to useful task descriptions and protect private project details in your internal record. If a client questions a charge, provide the relevant dates and calculation without sharing unrelated work for another account. Consistent records support a professional discussion and faster correction when an entry is wrong."
        ]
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
      {
        id: "payroll-close-checklist",
        heading: "A Small-Business Payroll Close Checklist",
        paragraphs: [
          "Publish a consistent pay-period cutoff and explain when workers submit time, when supervisors approve it, and how corrections are handled. Give each employee a straightforward way to report a missing punch or interrupted meal. A reliable cutoff leaves time for review before payroll is processed; it should not encourage staff to omit late work or wait until the next pay period to record a known hour.",
          "Review exceptions rather than scanning only the grand total. Look for blank punches, overlapping shifts, duplicate rows, unusually long workdays, repeated identical break deductions, and edits without notes. Compare a sample to the schedule and confirm that all work performed is included. If an entry needs clarification, ask promptly and keep the employee response with the correction trail.",
          "Calculate hours within the employer established workweek and apply relevant federal, state, and local rules. A biweekly total cannot replace a separate weekly overtime review. Verify pay rates, applicable premiums, and approved adjustments, then compare calculated gross pay with the payroll register. A calculator can total time and estimate gross wages, but it does not determine taxes, exemptions, or every legal obligation.",
          "Keep payroll records in a controlled location with access limited to people who need them. Federal retention periods differ for payroll records and supplementary time records; state law and other obligations may require more. Set a retention schedule with a qualified source, and preserve records longer if a legal hold or other requirement applies. Backups and exports should not expose employee details unnecessarily.",
          "After payroll, reconcile the payroll register to approved time and document unresolved items for follow-up. If an employee forgot a punch, follow the process to make a timely, supportable correction; do not delay known wages unlawfully. Tell employees how to review their pay and whom to contact. A short written procedure reduces repeated questions and makes responsibilities clear for managers and staff.",
          "For a small team, assign one person to collect timesheets and another reviewer where practical. The reviewer can confirm the cutoff, exceptions, weekly totals, and approval status before processing. If one person performs both tasks, use a saved checklist and retain evidence of review. Periodically check that exported totals still match source records after payroll software, schedules, or wage policies change."
        ],
        table: {
          headers: [
            "Before payroll",
            "Check",
            "Record or action"
          ],
          rows: [
            [
              "Collect",
              "All employees submitted by cutoff",
              "Follow up on missing records"
            ],
            [
              "Verify",
              "Punches, dates, breaks, corrections",
              "Document exceptions and approvals"
            ],
            [
              "Calculate",
              "Daily totals and each workweek",
              "Separate applicable overtime"
            ],
            [
              "Reconcile",
              "Rates, gross pay, payroll register",
              "Resolve mismatches before close"
            ],
            [
              "Store",
              "Payroll and time records securely",
              "Apply retention policy; restrict access"
            ],
            [
              "Communicate",
              "Pay statements and questions",
              "Provide correction contact and process"
            ]
          ]
        }
      },
      {
        id: "handle-a-missing-punch",
        heading: "Respond to a Missing Punch Without Guessing",
        paragraphs: [
          "When an employee reports a missed punch, collect the actual time and a brief explanation, then follow the documented approval path. Do not invent a time from the schedule or leave known work off the record. Update the payroll calculation as required and preserve the original entry and correction history. A clear process helps pay remain timely while giving the employer an auditable reason for the edit."
        ]
      },
      {
        id: "review-the-process-periodically",
        heading: "Review the Process When the Business Changes",
        paragraphs: [
          "A payroll checklist should be revisited when staffing, pay frequency, timekeeping tools, or work locations change. A new state or local jurisdiction can bring different break and overtime requirements, and a new export can alter how decimals are rounded. Assign someone to verify the updated process, communicate changes before they take effect, and retain an example showing that time totals still reconcile from source punch through payroll register."
        ]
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
      {
        id: "clock-out-reference-chart",
        heading: "8-Hour Paid Shift Clock-Out Chart",
        paragraphs: [
          "Use the chart as a planning reference for a shift that includes eight paid work hours. Add the unpaid meal break to the eight hours, then add that elapsed span to the start time. A paid rest break is already part of paid time and does not extend the shift in the same way. These examples assume a continuous shift and no other unpaid interval; actual schedules and local rules may differ.",
          "For example, a 7:30 AM start with a 30-minute unpaid lunch means eight hours and 30 minutes from start to finish, so the clock-out is 4:00 PM. If the same start includes a full hour unpaid, the end becomes 4:30 PM. The lunch shifts departure by exactly its unpaid duration. If a scheduled meal was missed or interrupted, record the actual situation rather than treating the chart as proof the break occurred.",
          "To estimate Friday's end after a shorter week, add the actual paid hours for Monday through Thursday and subtract from the target. If those four days total 31:30, the remaining amount to 40 is 8:30. With a 9:00 AM Friday start and a 30-minute unpaid lunch, the planning end is 6:00 PM. Confirm the plan with the employer; do not change actual punches to force a target total.",
          "A calculator may display a next-day result when the shift crosses midnight. That does not change the arithmetic: add the required paid duration and unpaid break to the start, then label the finish date as the next calendar day. For payroll, note the actual dates and workweek boundary. A night shift may need special allocation if it crosses a fixed workweek, so use the employer's established recordkeeping rules.",
          "Check whether the requested eight-hour day means eight hours on site or eight hours paid. Those are different when an unpaid meal is scheduled. Eight hours on site with a 30-minute meal yields 7.5 paid hours; eight paid hours with that meal takes 8.5 hours on site. Ask which measure the schedule uses before comparing a planned departure with a timecard or salary expectation.",
          "If the timecard and chart disagree, actual work records take priority over a prediction. Review the date, start punch, end punch, and meal record, then report a correction through the normal procedure. The chart is a convenience for planning typical hours, not a way to infer attendance or whether a break was duty-free. Preserve the details if a schedule changes during the day."
        ],
        table: {
          headers: [
            "Start",
            "No unpaid lunch",
            "30-minute lunch",
            "60-minute lunch"
          ],
          rows: [
            [
              "7:00 AM",
              "3:00 PM",
              "3:30 PM",
              "4:00 PM"
            ],
            [
              "8:00 AM",
              "4:00 PM",
              "4:30 PM",
              "5:00 PM"
            ],
            [
              "8:30 AM",
              "4:30 PM",
              "5:00 PM",
              "5:30 PM"
            ],
            [
              "9:00 AM",
              "5:00 PM",
              "5:30 PM",
              "6:00 PM"
            ],
            [
              "10:00 AM",
              "6:00 PM",
              "6:30 PM",
              "7:00 PM"
            ]
          ]
        }
      },
      {
        id: "adjust-the-chart-for-a-shorter-paid-day",
        heading: "Adjust the Result for a Different Paid Target",
        paragraphs: [
          "For a target other than eight paid hours, substitute the desired paid duration before adding the unpaid meal. A seven-hour paid shift beginning at 8:00 AM with a 30-minute unpaid meal ends at 3:30 PM: 7 hours plus 30 minutes after the start. A 6.5-hour paid shift with the same meal ends at 3:00 PM. Confirm whether your workplace means hours on site or hours paid, and record actual time if the schedule changes."
        ]
      },
      {
        id: "treat-the-chart-as-an-estimate",
        heading: "Use Actual Punches for the Final Record",
        paragraphs: [
          "A planned clock-out calculation is only an estimate until the shift occurs. If work runs late, begins early, or a break changes, enter the actual time and report it under workplace procedure. The chart helps estimate a departure for a typical shift; it cannot substitute for a timecard or confirm that a scheduled meal was actually taken."
        ]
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
      {
        id: "pto-accrual-examples",
        heading: "Compare Common PTO Accrual Rates",
        paragraphs: [
          "An accrual rate converts a stated annual leave amount into smaller additions to a balance. If a policy grants 10 eight-hour days per year, that is 80 hours annually. Dividing by 26 biweekly pay periods gives about 3.08 hours each paycheck. Dividing by 2,080 scheduled annual work hours gives 0.03846 PTO hours per hour worked. The appropriate denominator depends on the plan and eligible hours; use the employer policy rather than assuming every paid hour accrues leave.",
          "An employee who works 80 eligible hours in a biweekly period at that 10-day rate would accrue about 80 x 0.03846 = 3.08 hours. If the policy instead provides a fixed amount per paycheck, the credited amount may not change with actual hours in that pay period. Part-time schedules, waiting periods, service tiers, and leaves of absence can change the calculation. Check the plan document for the governing method and rounding precision.",
          "The available balance can be reconciled as opening balance plus earned PTO plus adjustments, minus approved usage. For example, 24.00 starting hours + 3.08 earned - 8.00 used = 19.08 hours before any carryover cap or correction. Compare the balance statement with approved requests and the accrual date. If figures differ, ask payroll to show the period and rate used rather than estimating from a rounded display.",
          "Front-loaded leave is different from gradual accrual: an employer may make a stated amount available at the start of a plan year, subject to applicable rules and written terms. A carryover limit, maximum bank, or use-it policy also affects how a balance behaves. Local law can restrict forfeiture or require specific treatment of earned vacation. The federal overtime rule generally distinguishes hours worked from paid time off, but policies and state law may vary.",
          "Use an accrual table as an estimate, not a statement of legal entitlement. Confirm whether the employer counts scheduled hours, hours worked, or another basis; whether the plan uses 24 or 26 pay dates; and how midyear hires are prorated. When an employee changes from full-time to part-time, ask how the annual grant or accrual rate is adjusted. Keep the written plan and balance history available for review.",
          "When requesting time off, check both the available balance and the approval process. A positive balance does not necessarily mean a specific date has been approved, and an approved request can be entered after the balance snapshot. Submit requests in the designated system, retain confirmations, and verify that the final pay statement reflects the leave used. This avoids mixing the question of entitlement with simple subtraction."
        ],
        table: {
          headers: [
            "Annual PTO",
            "Hours/year (8h day)",
            "Per biweekly check (26)",
            "Per eligible hour (2,080h basis)"
          ],
          rows: [
            [
              "5 days",
              "40",
              "1.54",
              "0.0192"
            ],
            [
              "10 days",
              "80",
              "3.08",
              "0.0385"
            ],
            [
              "15 days",
              "120",
              "4.62",
              "0.0577"
            ],
            [
              "20 days",
              "160",
              "6.15",
              "0.0769"
            ]
          ]
        }
      },
      {
        id: "audit-a-pto-balance",
        heading: "Audit the PTO Balance Against Transactions",
        paragraphs: [
          "When a balance seems wrong, compare the opening balance, each accrual credit, approved leave used, carryover adjustment, and current balance in date order. For example, 40 opening hours plus 1.54 accrued minus 8 used should equal 33.54 before other adjustments. Ask which accrual rate and eligible hours were used if the statement differs. A displayed balance may be rounded, so compare underlying transactions and the policy precision rather than summing rounded screen values."
        ]
      },
      {
        id: "keep-plan-terms-with-the-estimate",
        heading: "Use the Employer Plan for Final Balances",
        paragraphs: [
          "The sample rates assume eight-hour days and a 2,080-hour annual basis, with the displayed biweekly figures rounded to two decimals. A plan may use another annual schedule, accrue only on eligible hours, or apply service tiers. Keep those assumptions next to any personal estimate and use the written plan and official balance statement to resolve a difference."
        ]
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
