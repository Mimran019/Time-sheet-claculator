export type RoundingMode = 'none' | 5 | 6 | 15;
export type OvertimeMode = 'federal' | 'california' | 'custom' | 'none';

export interface ParsedTime {
  minutes: number; // 0..1439
  hasMeridiem: boolean;
  formatted12: string;
  formatted24: string;
}

export interface DayInput {
  id: string;
  label: string;
  clockIn: string;
  clockOut: string;
  breakMinutes: number | string;
  lunchOut?: string;
  lunchIn?: string;
  otherBreakMinutes?: number | string;
  breakPeriods?: Array<{ outTime: string; inTime: string; isPaid?: boolean }>;
  isPaidBreak?: boolean;
  isHoliday?: boolean;
  amPmConfirmed?: boolean;
  // Optional second shift
  clockIn2?: string;
  clockOut2?: string;
}

export interface DayResult {
  id: string;
  label: string;
  isEmpty: boolean;
  error: string | null;
  pmSuggestion: string | null;
  needsAmPmConfirm: boolean;
  isOvernight: boolean;
  isHoliday: boolean;
  grossMinutes: number;
  breakMinutes: number;
  paidMinutes: number;
  hhmm: string;
  decimal: string;
  regularMinutes: number;
  overtime15Minutes: number;
  overtime20Minutes: number;
}

export interface WeekResult {
  days: DayResult[];
  totalPaidMinutes: number;
  totalHHMM: string;
  totalDecimal: string;
  regularMinutes: number;
  overtime15Minutes: number;
  overtime20Minutes: number;
  holidayMinutes: number;
  ptoMinutes: number;
  regularPay: number;
  overtimePay: number;
  holidayPay: number;
  grossPay: number;
  hasErrors: boolean;
}

/**
 * Parse flexible time strings:
 * "9", "930", "9:30", "5:30p", "5:30 pm", "17:30", "0700", "2200"
 */
export function parseTimeInput(raw: string): { value?: ParsedTime; error?: string } {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) {
    return { error: 'Enter a time' };
  }

  let meridiem: 'a' | 'p' | null = null;
  let core = trimmed;

  const merMatch = trimmed.match(/^(.+?)\s*(am|pm|a|p)$/);
  if (merMatch) {
    core = merMatch[1].trim();
    meridiem = merMatch[2].startsWith('p') ? 'p' : 'a';
  }

  let hours = 0;
  let mins = 0;

  if (/^\d{1,2}:\d{2}$/.test(core)) {
    const [hStr, mStr] = core.split(':');
    hours = Number(hStr);
    mins = Number(mStr);
  } else if (/^\d{1,2}$/.test(core)) {
    hours = Number(core);
    mins = 0;
  } else if (/^\d{3,4}$/.test(core)) {
    const padded = core.padStart(4, '0');
    hours = Number(padded.slice(0, 2));
    mins = Number(padded.slice(2, 4));
  } else {
    return { error: 'Use formats like 9:00, 930, 5:30p, or 17:30' };
  }

  if (!Number.isInteger(hours) || !Number.isInteger(mins) || mins < 0 || mins > 59) {
    return { error: 'Minutes must be 00–59' };
  }

  if (meridiem) {
    if (hours < 1 || hours > 12) {
      return { error: '12-hour time must be 1–12' };
    }
    if (meridiem === 'a') {
      hours = hours === 12 ? 0 : hours;
    } else {
      hours = hours === 12 ? 12 : hours + 12;
    }
  } else {
    if (hours < 0 || hours > 23) {
      return { error: '24-hour time must be 00–23' };
    }
  }

  const totalMinutes = hours * 60 + mins;
  return {
    value: {
      minutes: totalMinutes,
      hasMeridiem: meridiem !== null,
      formatted12: formatMinutes12(totalMinutes),
      formatted24: formatMinutes24(totalMinutes),
    },
  };
}

export function roundMinutes(minutes: number, mode: RoundingMode): number {
  if (mode === 'none') return minutes;
  return Math.round(minutes / mode) * mode;
}

export function formatMinutesHHMM(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return `${h}:${String(m).padStart(2, '0')}`;
}

export function formatMinutesDecimal(totalMinutes: number): string {
  const safe = Math.max(0, totalMinutes);
  return (safe / 60).toFixed(2);
}

export function formatMinutes12(minutesOfDay: number): string {
  const norm = ((Math.round(minutesOfDay) % 1440) + 1440) % 1440;
  const h24 = Math.floor(norm / 60);
  const m = norm % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatMinutes24(minutesOfDay: number): string {
  const norm = ((Math.round(minutesOfDay) % 1440) + 1440) % 1440;
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  return `${String(h).padStart(2, '0')}${String(m).padStart(2, '0')}`;
}

/**
 * Normalize shorthand like "530p" -> "5:30 PM" or "9" -> "9:00 AM"
 */
export function normalizeTimeInput(raw: string, is24Hour = false): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const parsed = parseTimeInput(trimmed);
  if (!parsed.value) return raw;
  return is24Hour ? parsed.value.formatted24 : parsed.value.formatted12;
}

/**
 * Set AM or PM on an existing time string
 */
export function setTimeMeridiem(raw: string, meridiem: 'AM' | 'PM'): string {
  const parsed = parseTimeInput(raw);
  if (!parsed.value) return raw;
  const h24 = Math.floor(parsed.value.minutes / 60);
  const m = parsed.value.minutes % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${meridiem}`;
}

export function calculateDayShift(
  day: DayInput,
  rounding: RoundingMode = 'none',
  is24HourMode = false
): DayResult {
  const inTrim = day.clockIn.trim();
  const outTrim = day.clockOut.trim();
  const isHoliday = Boolean(day.isHoliday);

  const emptyResult = (error: string | null, isEmpty = false): DayResult => ({
    id: day.id,
    label: day.label,
    isEmpty,
    error,
    pmSuggestion: null,
    needsAmPmConfirm: false,
    isOvernight: false,
    isHoliday,
    grossMinutes: 0,
    breakMinutes: 0,
    paidMinutes: 0,
    hhmm: '0:00',
    decimal: '0.00',
    regularMinutes: 0,
    overtime15Minutes: 0,
    overtime20Minutes: 0,
  });

  if (!inTrim && !outTrim) {
    return emptyResult(null, true);
  }

  if (!inTrim || !outTrim) {
    return emptyResult('Both clock in and clock out times are required');
  }

  const parsedIn = parseTimeInput(inTrim);
  const parsedOut = parseTimeInput(outTrim);
  if (parsedIn.error || !parsedIn.value) {
    return emptyResult(`Clock in: ${parsedIn.error}`);
  }
  if (parsedOut.error || !parsedOut.value) {
    return emptyResult(`Clock out: ${parsedOut.error}`);
  }

  const inRounded = roundMinutes(parsedIn.value.minutes, rounding);
  const outRounded = roundMinutes(parsedOut.value.minutes, rounding);

  let pmSuggestion: string | null = null;
  if (
    !is24HourMode &&
    !parsedOut.value.hasMeridiem &&
    parsedOut.value.minutes < 12 * 60 &&
    parsedOut.value.minutes < parsedIn.value.minutes
  ) {
    pmSuggestion = `Entered ${parsedOut.value.formatted12} without AM/PM. Did you mean ${formatMinutes12(
      parsedOut.value.minutes + 12 * 60
    )}?`;
  }

  let isOvernight = false;
  let shiftMinutes = outRounded - inRounded;
  if (shiftMinutes < 0) {
    shiftMinutes += 1440;
    isOvernight = true;
  }

  // Unrealistic day (>= 16 hours) without explicit AM/PM -> require user confirmation before counting
  const needsAmPmConfirm =
    !is24HourMode &&
    !day.amPmConfirmed &&
    (!parsedIn.value.hasMeridiem || !parsedOut.value.hasMeridiem) &&
    shiftMinutes >= 16 * 60;

  // Optional second shift
  if (day.clockIn2?.trim() || day.clockOut2?.trim()) {
    if (!day.clockIn2?.trim() || !day.clockOut2?.trim()) {
      return emptyResult('Second shift requires both clock in and clock out');
    }
    const pIn2 = parseTimeInput(day.clockIn2);
    const pOut2 = parseTimeInput(day.clockOut2);
    if (pIn2.error || !pIn2.value || pOut2.error || !pOut2.value) {
      return emptyResult('Invalid second shift time');
    }
    let shift2 = roundMinutes(pOut2.value.minutes, rounding) - roundMinutes(pIn2.value.minutes, rounding);
    if (shift2 < 0) {
      shift2 += 1440;
      isOvernight = true;
    }
    shiftMinutes += shift2;
  }

  if (shiftMinutes > 1440) {
    return emptyResult('Shift cannot exceed 24 hours');
  }

  // Break calculation supports a simple duration or one or more punch pairs.
  let unpaidBreak = 0;
  const hasLunchOut = Boolean(day.lunchOut?.trim());
  const hasLunchIn = Boolean(day.lunchIn?.trim());
  if (hasLunchOut !== hasLunchIn) {
    return emptyResult('Both lunch out and lunch in times are required');
  }

  if (day.breakPeriods?.length) {
    for (const period of day.breakPeriods) {
      if (!period.outTime.trim() || !period.inTime.trim()) {
        return emptyResult('Each break period requires both an out and in time');
      }
      const breakOut = parseTimeInput(period.outTime);
      const breakIn = parseTimeInput(period.inTime);
      if (breakOut.error || !breakOut.value || breakIn.error || !breakIn.value) {
        return emptyResult('Invalid break period time');
      }
      let duration = breakIn.value.minutes - breakOut.value.minutes;
      if (duration < 0) duration += 1440;
      if (!period.isPaid) unpaidBreak += duration;
    }
  } else if (hasLunchOut && hasLunchIn) {
    const lOut = parseTimeInput(day.lunchOut ?? '');
    const lIn = parseTimeInput(day.lunchIn ?? '');
    if (lOut.error || !lOut.value || lIn.error || !lIn.value) {
      return emptyResult('Invalid lunch out/in time');
    }
    let lDiff = lIn.value.minutes - lOut.value.minutes;
    if (lDiff < 0) lDiff += 1440;
    unpaidBreak = day.isPaidBreak ? 0 : lDiff;
    if (!day.isPaidBreak) {
      const otherBreak = Number(day.otherBreakMinutes || 0);
      if (Number.isNaN(otherBreak) || otherBreak < 0) {
        return emptyResult('Break minutes cannot be negative');
      }
      unpaidBreak += Math.round(otherBreak);
    }
  } else {
    const parsedBreak = Number(day.breakMinutes || 0);
    if (Number.isNaN(parsedBreak) || parsedBreak < 0) {
      return emptyResult('Break minutes cannot be negative');
    }
    unpaidBreak = day.isPaidBreak ? 0 : Math.round(parsedBreak);
  }

  if (unpaidBreak >= shiftMinutes && shiftMinutes > 0) {
    return emptyResult('Unpaid break must be less than shift duration');
  }

  const paidMinutes = Math.max(0, shiftMinutes - unpaidBreak);

  return {
    id: day.id,
    label: day.label,
    isEmpty: false,
    error: null,
    pmSuggestion,
    needsAmPmConfirm,
    isOvernight,
    isHoliday,
    grossMinutes: shiftMinutes,
    breakMinutes: unpaidBreak,
    paidMinutes,
    hhmm: formatMinutesHHMM(paidMinutes),
    decimal: formatMinutesDecimal(paidMinutes),
    regularMinutes: isHoliday ? 0 : paidMinutes,
    overtime15Minutes: 0,
    overtime20Minutes: 0,
  };
}

export interface WeekOptions {
  rounding?: RoundingMode;
  overtimeMode?: OvertimeMode;
  hourlyRate?: number;
  customThresholdHours?: number;
  customMultiplier?: number;
  holidayMultiplier?: number;
  is24HourMode?: boolean;
  ptoMinutes?: number;
}

export function calculateWeek(daysInput: DayInput[], opts: WeekOptions = {}): WeekResult {
  const rounding = opts.rounding ?? 'none';
  const overtimeMode = opts.overtimeMode ?? 'federal';
  const is24HourMode = opts.is24HourMode ?? false;
  const rate = typeof opts.hourlyRate === 'number' && !Number.isNaN(opts.hourlyRate) && opts.hourlyRate >= 0
    ? opts.hourlyRate
    : 0;
  const customThresholdMin = Math.max(0, (opts.customThresholdHours ?? 40) * 60);
  const customMult = opts.customMultiplier ?? 1.5;
  const holidayMult = typeof opts.holidayMultiplier === 'number' && !Number.isNaN(opts.holidayMultiplier) && opts.holidayMultiplier >= 0
    ? opts.holidayMultiplier
    : 1.5;

  const days = daysInput.map((d) => calculateDayShift(d, rounding, is24HourMode));
  const hasErrors = days.some((d) => d.error !== null);
  const ptoMinutes = Number.isFinite(opts.ptoMinutes) && (opts.ptoMinutes ?? 0) > 0
    ? Math.round(opts.ptoMinutes ?? 0)
    : 0;

  // Exclude unconfirmed unrealistic AM/PM rows from totals
  const countedDays = days.filter((d) => !d.needsAmPmConfirm);
  const totalWorkedMinutes = countedDays.reduce((acc, d) => acc + d.paidMinutes, 0);
  const totalPaidMinutes = totalWorkedMinutes + ptoMinutes;
  const holidayMinutes = countedDays
    .filter((d) => d.isHoliday)
    .reduce((acc, d) => acc + d.paidMinutes, 0);
  const nonHolidayDays = countedDays.filter((d) => !d.isHoliday);
  const nonHolidayMinutes = nonHolidayDays.reduce((acc, d) => acc + d.paidMinutes, 0);

  let regularMinutes = 0;
  let overtime15Minutes = 0;
  let overtime20Minutes = 0;

  if (overtimeMode === 'none') {
    regularMinutes = nonHolidayMinutes;
  } else if (overtimeMode === 'federal') {
    regularMinutes = Math.min(nonHolidayMinutes, 40 * 60);
    overtime15Minutes = Math.max(0, nonHolidayMinutes - 40 * 60);
  } else if (overtimeMode === 'custom') {
    regularMinutes = Math.min(nonHolidayMinutes, customThresholdMin);
    overtime15Minutes = Math.max(0, nonHolidayMinutes - customThresholdMin);
  } else if (overtimeMode === 'california') {
    let workedDaysCount = 0;
    let runningRegular = 0;
    for (const d of nonHolidayDays) {
      if (d.paidMinutes <= 0) continue;
      workedDaysCount += 1;
      let dayReg = 0;
      let day15 = 0;
      let day20 = 0;

      if (workedDaysCount === 7) {
        day15 = Math.min(d.paidMinutes, 8 * 60);
        day20 = Math.max(0, d.paidMinutes - 8 * 60);
      } else {
        dayReg = Math.min(d.paidMinutes, 8 * 60);
        day15 = Math.max(0, Math.min(d.paidMinutes, 12 * 60) - 8 * 60);
        day20 = Math.max(0, d.paidMinutes - 12 * 60);
      }

      // Weekly 40h regular cap without double-counting daily OT
      const remainingRegCap = Math.max(0, 40 * 60 - runningRegular);
      if (dayReg > remainingRegCap) {
        day15 += dayReg - remainingRegCap;
        dayReg = remainingRegCap;
      }
      runningRegular += dayReg;

      d.regularMinutes = dayReg;
      d.overtime15Minutes = day15;
      d.overtime20Minutes = day20;

      regularMinutes += dayReg;
      overtime15Minutes += day15;
      overtime20Minutes += day20;
    }
  }

  regularMinutes += ptoMinutes;
  const mult15 = overtimeMode === 'custom' ? customMult : 1.5;
  const regularPay = (regularMinutes / 60) * rate;
  const overtimePay = (overtime15Minutes / 60) * rate * mult15 + (overtime20Minutes / 60) * rate * 2.0;
  const holidayPay = (holidayMinutes / 60) * rate * holidayMult;
  const grossPay = regularPay + overtimePay + holidayPay;

  return {
    days,
    totalPaidMinutes,
    totalHHMM: formatMinutesHHMM(totalPaidMinutes),
    totalDecimal: formatMinutesDecimal(totalPaidMinutes),
    regularMinutes,
    overtime15Minutes,
    overtime20Minutes,
    holidayMinutes,
    ptoMinutes,
    regularPay,
    overtimePay,
    holidayPay,
    grossPay,
    hasErrors,
  };
}

export function calculateClockOut(
  startTimeRaw: string,
  targetPaidHours: number,
  breakMinutes: number
): { clockOut12?: string; clockOut24?: string; isNextDay?: boolean; error?: string } {
  const parsed = parseTimeInput(startTimeRaw);
  if (parsed.error || !parsed.value) {
    return { error: parsed.error || 'Invalid start time' };
  }
  if (Number.isNaN(targetPaidHours) || targetPaidHours < 0 || targetPaidHours > 24) {
    return { error: 'Target hours must be between 0 and 24' };
  }
  if (Number.isNaN(breakMinutes) || breakMinutes < 0 || breakMinutes > 480) {
    return { error: 'Break minutes must be between 0 and 480' };
  }
  const totalAdd = Math.round(targetPaidHours * 60 + breakMinutes);
  const endTotal = parsed.value.minutes + totalAdd;
  return {
    clockOut12: formatMinutes12(endTotal),
    clockOut24: formatMinutes24(endTotal),
    isNextDay: endTotal >= 1440,
  };
}

export function convertHoursMinutesToDecimal(hours: number, minutes: number): { decimal: string; totalMinutes: number } {
  const h = Math.max(0, Math.floor(hours || 0));
  const m = Math.max(0, Math.floor(minutes || 0));
  const totalMinutes = h * 60 + m;
  return {
    totalMinutes,
    decimal: formatMinutesDecimal(totalMinutes),
  };
}

export function convertDecimalToHoursMinutes(decimalHours: number): { hours: number; minutes: number; hhmm: string } {
  const safe = Math.max(0, decimalHours || 0);
  const totalMinutes = Math.round(safe * 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return {
    hours,
    minutes,
    hhmm: `${hours}:${String(minutes).padStart(2, '0')}`,
  };
}

export interface PtoInput {
  mode: 'per_hour' | 'per_period' | 'per_year';
  rate: number;
  hoursOrPeriodsWorked: number;
  startingBalance: number;
  ptoUsed: number;
  carryoverCap: number | null;
}

export function calculatePto(input: PtoInput) {
  const earned =
    input.mode === 'per_year'
      ? input.rate
      : Math.max(0, input.rate) * Math.max(0, input.hoursOrPeriodsWorked);
  const rawBalance = Math.max(0, input.startingBalance) + earned - Math.max(0, input.ptoUsed);
  const cappedBalance =
    input.carryoverCap !== null && input.carryoverCap >= 0
      ? Math.min(rawBalance, input.carryoverCap)
      : rawBalance;
  const forfeited = Math.max(0, rawBalance - cappedBalance);
  return {
    earnedHours: earned,
    rawBalance,
    currentBalance: Math.max(0, rawBalance),
    projectedYearEnd: Math.max(0, cappedBalance),
    forfeited,
  };
}
