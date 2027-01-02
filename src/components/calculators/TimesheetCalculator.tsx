'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  calculateDayShift,
  calculateWeek,
  DayInput,
  formatMinutes12,
  formatMinutesHHMM,
  normalizeTimeInput,
  OvertimeMode,
  parseTimeInput,
  RoundingMode,
  setTimeMeridiem,
} from '@/lib/calc/engine';
import { trackCalculatorEvent } from '@/lib/analytics';

export type TimesheetPreset =
  | 'default'
  | 'overtime'
  | 'lunch'
  | 'lunch30'
  | 'timeclock'
  | 'hoursWorked'
  | 'workHours'
  | 'biweekly'
  | 'weekly'
  | 'timecard'
  | 'military'
  | 'compact';

interface TimesheetCalculatorProps {
  preset?: TimesheetPreset;
  calculatorId?: string;
  advancedSettingsAlwaysCollapsed?: boolean;
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const ALL_DAYS = [...WEEKDAYS, 'Saturday', 'Sunday'];
const WEEK_ORDER = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
type WeekStartDay = (typeof WEEK_ORDER)[number];
const METADATA_PRESETS = new Set<TimesheetPreset>(['default', 'workHours', 'biweekly', 'lunch', 'weekly', 'timecard']);
const HOLIDAY_MULTIPLIER_PRESETS = new Set<TimesheetPreset>(['default', 'timecard', 'weekly']);
const LEGACY_STORAGE_OWNER: Partial<Record<TimesheetPreset, string>> = {
  default: 'home-timesheet',
  overtime: 'overtime',
  lunch: 'lunch',
  lunch30: 'lunch30',
  timeclock: 'timeclock',
  hoursWorked: 'hours-worked',
  workHours: 'work-hours',
  biweekly: 'biweekly',
  weekly: 'weekly',
  timecard: 'timecard',
  military: 'military',
};

function orderRowsForWeekStart(rows: DayInput[], weekStart: WeekStartDay, includeWeekend: boolean): DayInput[] {
  const nextRows = [...rows];
  if (includeWeekend) {
    for (const day of ['Saturday', 'Sunday']) {
      if (!nextRows.some((row) => row.label === day)) {
        nextRows.push({
          id: `timecard-${day.toLowerCase()}-${Date.now()}`,
          label: day,
          clockIn: '',
          clockOut: '',
          breakMinutes: 0,
          lunchOut: '',
          lunchIn: '',
          isHoliday: false,
        });
      }
    }
  }

  const startIndex = WEEK_ORDER.indexOf(weekStart);
  const orderedWeek = [...WEEK_ORDER.slice(startIndex), ...WEEK_ORDER.slice(0, startIndex)];
  const dayOrder = new Map(orderedWeek.map((day, index) => [day, index]));
  return nextRows.sort(
    (a, b) => (dayOrder.get(a.label as WeekStartDay) ?? WEEK_ORDER.length) -
      (dayOrder.get(b.label as WeekStartDay) ?? WEEK_ORDER.length)
  );
}

function makeRows(
  days: string[],
  inTime = '9:00 AM',
  outTime = '5:30 PM',
  breakMin = 30,
  prefix = 'w1'
): DayInput[] {
  return days.map((label, idx) => ({
    id: `${prefix}-${idx}`,
    label,
    clockIn: inTime,
    clockOut: outTime,
    breakMinutes: breakMin,
    lunchOut: '',
    lunchIn: '',
    isPaidBreak: false,
    isHoliday: false,
    amPmConfirmed: false,
  }));
}

function getInitialRows(preset: TimesheetPreset): { w1: DayInput[]; w2: DayInput[] } {
  if (preset === 'military') {
    return { w1: makeRows(WEEKDAYS, '0700', '1530', 30, 'w1'), w2: [] };
  }
  if (preset === 'hoursWorked' || preset === 'workHours' || preset === 'compact') {
    return { w1: makeRows(['Today'], '8:30 AM', '5:00 PM', 30, 'w1'), w2: [] };
  }
  if (preset === 'weekly') {
    return {
      w1: ALL_DAYS.map((label, idx) => ({
        id: `w1-${idx}`,
        label,
        clockIn: idx < 5 ? '9:00 AM' : '',
        clockOut: idx < 5 ? '5:30 PM' : '',
        breakMinutes: idx < 5 ? 30 : 0,
        isHoliday: false,
      })),
      w2: [],
    };
  }
  if (preset === 'biweekly') {
    return {
      w1: makeRows(WEEKDAYS, '9:00 AM', '5:30 PM', 30, 'w1'),
      w2: makeRows(WEEKDAYS, '9:00 AM', '5:30 PM', 30, 'w2'),
    };
  }
  if (preset === 'lunch') {
    return {
      w1: WEEKDAYS.map((label, idx) => ({
        id: `w1-${idx}`,
        label,
        clockIn: '8:00 AM',
        clockOut: '4:30 PM',
        breakMinutes: 30,
        lunchOut: '12:00 PM',
        lunchIn: '12:30 PM',
        isPaidBreak: false,
        isHoliday: false,
      })),
      w2: [],
    };
  }
  return { w1: makeRows(WEEKDAYS, '9:00 AM', '5:30 PM', 30, 'w1'), w2: [] };
}

function detectMeridiem(val: string): 'AM' | 'PM' | null {
  const parsed = parseTimeInput(val);
  if (!parsed.value) return null;
  return parsed.value.minutes >= 12 * 60 ? 'PM' : 'AM';
}

export function TimesheetCalculator({
  preset = 'default',
  calculatorId = 'timesheet-main',
  advancedSettingsAlwaysCollapsed = false,
}: TimesheetCalculatorProps) {
  const is24Hour = preset === 'military';
  const storageKey = `tsc_v2_${calculatorId}`;
  const legacyStorageKey = `tsc_v1_${preset}`;
  const initial = useMemo(() => getInitialRows(preset), [preset]);
  const showMetadata = METADATA_PRESETS.has(preset) && !['decimal-sheet', 'monthly-sheet'].includes(calculatorId);
  const showHolidayMultiplier =
    HOLIDAY_MULTIPLIER_PRESETS.has(preset) && calculatorId !== 'decimal-sheet';

  const [rowsW1, setRowsW1] = useState<DayInput[]>(initial.w1);
  const [rowsW2, setRowsW2] = useState<DayInput[]>(initial.w2);
  const [activeWeekTab, setActiveWeekTab] = useState<1 | 2>(1);
  const [rounding, setRounding] = useState<RoundingMode>('none');
  const [overtimeMode, setOvertimeMode] = useState<OvertimeMode>('federal');
  const [customThreshold, setCustomThreshold] = useState<number>(40);
  const [customMultiplier, setCustomMultiplier] = useState<number>(1.5);
  const [holidayMultiplier, setHolidayMultiplier] = useState<string>('1.5');
  const [hourlyRate, setHourlyRate] = useState<string>(preset === 'overtime' ? '20' : '');
  const [currency, setCurrency] = useState<string>('$');
  const [useLunchOutIn, setUseLunchOutIn] = useState<boolean>(false);
  const [breakEntryMode, setBreakEntryMode] = useState<'minutes' | 'lunch' | 'lunchAndOther'>('minutes');
  const [timeCardBreakMode, setTimeCardBreakMode] = useState<'minutes' | 'lunch' | 'multiple'>('minutes');
  const [autoDeductBreak, setAutoDeductBreak] = useState(false);
  const [autoBreakMinutes, setAutoBreakMinutes] = useState('30');
  const [autoBreakThreshold, setAutoBreakThreshold] = useState('6');
  const [ptoHours, setPtoHours] = useState('0');
  const [payPeriod, setPayPeriod] = useState<'Weekly' | 'Biweekly' | 'Semimonthly' | 'Monthly'>('Weekly');
  const [showDates, setShowDates] = useState(false);
  const [resultFormat, setResultFormat] = useState<'hhmm' | 'decimal'>('hhmm');
  const [reportHeader, setReportHeader] = useState('');
  const [reportNotes, setReportNotes] = useState('');
  const [showSecondShift, setShowSecondShift] = useState<boolean>(false);
  const [employeeName, setEmployeeName] = useState<string>('');
  const [weekOf, setWeekOf] = useState<string>('');
  const [periodEnd, setPeriodEnd] = useState<string>('');
  const [workweekStart, setWorkweekStart] = useState<WeekStartDay>('Monday');
  const [lunchMeridiem, setLunchMeridiem] = useState<Record<string, { lunchOut?: 'AM' | 'PM'; lunchIn?: 'AM' | 'PM' }>>({});
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [savedInBrowser, setSavedInBrowser] = useState(false);
  const [hasRestored, setHasRestored] = useState(false);
  const [undoSnapshot, setUndoSnapshot] = useState<{ w1: DayInput[]; w2: DayInput[] } | null>(null);
  const usedTrackedRef = useRef(false);
  const advancedSettingsRef = useRef<HTMLDetailsElement>(null);
  const isBiweeklyPeriod = preset === 'biweekly' || (preset === 'default' && payPeriod === 'Biweekly');

  useEffect(() => {
    if (preset === 'default' && payPeriod === 'Biweekly' && rowsW2.length === 0) {
      setRowsW2(makeRows(WEEKDAYS, '', '', 0, 'w2'));
    }
    if (!isBiweeklyPeriod) setActiveWeekTab(1);
  }, [preset, payPeriod, rowsW2.length, isBiweeklyPeriod]);

  useEffect(() => {
    if (preset === 'compact') return;
    const details = advancedSettingsRef.current;
    if (!details) return;

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const syncOpenState = () => {
      details.open = !advancedSettingsAlwaysCollapsed && desktopQuery.matches;
    };

    syncOpenState();
    desktopQuery.addEventListener('change', syncOpenState);
    return () => desktopQuery.removeEventListener('change', syncOpenState);
  }, [preset, advancedSettingsAlwaysCollapsed]);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.location.hash.startsWith('#t=')) {
        const encoded = window.location.hash.slice(3);
        const parsed = JSON.parse(decodeURIComponent(atob(encoded)));
        if (Array.isArray(parsed.w1) && parsed.w1.length > 0) setRowsW1(parsed.w1);
        if (Array.isArray(parsed.w2)) setRowsW2(parsed.w2);
        if (parsed.breakEntryMode) setBreakEntryMode(parsed.breakEntryMode);
        if (parsed.useLunchOutIn !== undefined) setUseLunchOutIn(Boolean(parsed.useLunchOutIn));
        if (parsed.ptoHours !== undefined) setPtoHours(String(parsed.ptoHours));
        if (parsed.payPeriod) setPayPeriod(parsed.payPeriod);
        if (parsed.rounding !== undefined) setRounding(parsed.rounding);
        if (parsed.overtimeMode !== undefined) setOvertimeMode(parsed.overtimeMode);
        if (parsed.rate !== undefined) setHourlyRate(String(parsed.rate));
        if (parsed.customThreshold !== undefined) setCustomThreshold(Number(parsed.customThreshold) || 40);
        if (parsed.customMultiplier !== undefined) setCustomMultiplier(Number(parsed.customMultiplier) || 1.5);
        if (parsed.autoDeductBreak !== undefined) setAutoDeductBreak(Boolean(parsed.autoDeductBreak));
        if (parsed.autoBreakMinutes !== undefined) setAutoBreakMinutes(String(parsed.autoBreakMinutes));
        if (parsed.autoBreakThreshold !== undefined) setAutoBreakThreshold(String(parsed.autoBreakThreshold));
        setHasRestored(true);
        return;
      }
      const saved =
        localStorage.getItem(storageKey) ??
        (LEGACY_STORAGE_OWNER[preset] === calculatorId ? localStorage.getItem(legacyStorageKey) : null);
      if (saved) {
        const parsed = JSON.parse(saved);
        const savedWeekStart = WEEK_ORDER.find((day) => day === parsed.weekStart) ?? 'Monday';
        if ((preset === 'timecard' || preset === 'default') && parsed.weekStart) {
          setWorkweekStart(savedWeekStart);
        }
        if (Array.isArray(parsed.w1) && parsed.w1.length > 0) {
          const includeWeekend = savedWeekStart !== 'Monday' ||
            parsed.w1.some((row: DayInput) => row.label === 'Saturday' || row.label === 'Sunday');
          setRowsW1(
            (preset === 'timecard' || preset === 'default')
              ? orderRowsForWeekStart(parsed.w1, savedWeekStart, includeWeekend)
              : parsed.w1
          );
        }
        if (Array.isArray(parsed.w2)) setRowsW2(parsed.w2);
        if (parsed.rate !== undefined) setHourlyRate(String(parsed.rate));
        if (parsed.rounding !== undefined) setRounding(parsed.rounding);
        if (parsed.overtimeMode !== undefined) setOvertimeMode(parsed.overtimeMode);
        if (parsed.customThreshold !== undefined) setCustomThreshold(Number(parsed.customThreshold) || 40);
        if (parsed.customMultiplier !== undefined) setCustomMultiplier(Number(parsed.customMultiplier) || 1.5);
        if (parsed.holidayMultiplier !== undefined) setHolidayMultiplier(String(parsed.holidayMultiplier));
        if (parsed.currency !== undefined) setCurrency(parsed.currency);
        if (parsed.useLunchOutIn !== undefined) setUseLunchOutIn(Boolean(parsed.useLunchOutIn));
        if (parsed.breakEntryMode) setBreakEntryMode(parsed.breakEntryMode);
        if (parsed.timeCardBreakMode) setTimeCardBreakMode(parsed.timeCardBreakMode);
        if (parsed.autoDeductBreak !== undefined) setAutoDeductBreak(Boolean(parsed.autoDeductBreak));
        if (parsed.autoBreakMinutes !== undefined) setAutoBreakMinutes(String(parsed.autoBreakMinutes));
        if (parsed.autoBreakThreshold !== undefined) setAutoBreakThreshold(String(parsed.autoBreakThreshold));
        if (parsed.ptoHours !== undefined) setPtoHours(String(parsed.ptoHours));
        if (parsed.payPeriod) setPayPeriod(parsed.payPeriod);
        if (parsed.showDates !== undefined) setShowDates(Boolean(parsed.showDates));
        if (parsed.resultFormat) setResultFormat(parsed.resultFormat);
        if (parsed.reportHeader !== undefined) setReportHeader(String(parsed.reportHeader));
        if (parsed.reportNotes !== undefined) setReportNotes(String(parsed.reportNotes));
        if (parsed.showSecondShift !== undefined) setShowSecondShift(Boolean(parsed.showSecondShift));
        if (parsed.employeeName !== undefined) setEmployeeName(String(parsed.employeeName));
        if (parsed.weekOf !== undefined) setWeekOf(String(parsed.weekOf));
        if (parsed.periodEnd !== undefined) setPeriodEnd(String(parsed.periodEnd));
        if (parsed.activeWeekTab === 2) setActiveWeekTab(2);
      }
      setHasRestored(true);
    } catch {
      setStatusMsg('Saved calculator data could not be restored.');
    }
  }, [storageKey, legacyStorageKey, calculatorId, preset]);

  useEffect(() => {
    if (!hasRestored) return;
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          w1: rowsW1,
          w2: rowsW2,
          rate: hourlyRate,
          rounding,
          overtimeMode,
          customThreshold,
          customMultiplier,
          holidayMultiplier,
          currency,
          useLunchOutIn,
          breakEntryMode,
          timeCardBreakMode,
          autoDeductBreak,
          autoBreakMinutes,
          autoBreakThreshold,
          ptoHours,
          payPeriod,
          showDates,
          resultFormat,
          reportHeader,
          reportNotes,
          showSecondShift,
          employeeName,
          weekOf,
          periodEnd,
          activeWeekTab,
          ...(['timecard', 'default'].includes(preset) ? { weekStart: workweekStart } : {}),
        })
      );
      setSavedInBrowser(true);
    } catch {
      setSavedInBrowser(false);
      setStatusMsg('Could not save calculator data in this browser.');
    }
  }, [
    rowsW1, rowsW2, hourlyRate, rounding, overtimeMode, customThreshold, customMultiplier,
    holidayMultiplier, currency, useLunchOutIn, breakEntryMode, timeCardBreakMode, autoDeductBreak,
    autoBreakMinutes, autoBreakThreshold, ptoHours, payPeriod, showDates, resultFormat,
    reportHeader, reportNotes, showSecondShift, employeeName, weekOf,
    periodEnd, activeWeekTab, storageKey, preset, workweekStart, hasRestored,
  ]);

  const numericRate = hourlyRate.trim() === '' ? 0 : Number(hourlyRate);
  const rateError =
    hourlyRate.trim() !== '' && (Number.isNaN(numericRate) || numericRate < 0)
      ? 'Rate must be 0 or greater'
      : null;

  const numericHolidayMult = Number(holidayMultiplier) >= 0 ? Number(holidayMultiplier) : 1.5;

  const numericPtoMinutes = preset === 'default' && Number.isFinite(Number(ptoHours))
    ? Math.max(0, Math.round(Number(ptoHours) * 60))
    : 0;
  const rowsForCalculation = useMemo(() => {
    const thresholdMinutes = Math.max(0, Number(autoBreakThreshold) * 60);
    const deduction = Math.max(0, Math.round(Number(autoBreakMinutes) || 0));
    const applyRowMode = (row: DayInput): DayInput => {
      if (preset === 'timecard') {
        if (timeCardBreakMode === 'minutes') {
          return { ...row, lunchOut: '', lunchIn: '', breakPeriods: undefined, otherBreakMinutes: undefined };
        }
        if (timeCardBreakMode === 'lunch') {
          return { ...row, breakMinutes: 0, breakPeriods: undefined, otherBreakMinutes: undefined };
        }
        return { ...row, breakMinutes: 0, lunchOut: '', lunchIn: '', otherBreakMinutes: undefined };
      }
      if (preset === 'default') {
        if (breakEntryMode === 'lunch') {
          return { ...row, breakPeriods: undefined, otherBreakMinutes: undefined };
        }
        if (breakEntryMode === 'lunchAndOther') {
          return { ...row, breakPeriods: undefined, otherBreakMinutes: row.otherBreakMinutes ?? 0 };
        }
        const rowWithBreak = { ...row, lunchOut: '', lunchIn: '', breakPeriods: undefined, otherBreakMinutes: undefined };
        if (!autoDeductBreak || deduction <= 0) return rowWithBreak;
        const elapsed = calculateDayShift(rowWithBreak, 'none', is24Hour).grossMinutes;
        return elapsed >= thresholdMinutes
          ? { ...rowWithBreak, breakMinutes: Math.max(Number(rowWithBreak.breakMinutes) || 0, deduction) }
          : rowWithBreak;
      }
      return row;
    };
    return rowsW1.map(applyRowMode);
  }, [rowsW1, preset, timeCardBreakMode, breakEntryMode, autoDeductBreak, autoBreakMinutes, autoBreakThreshold, is24Hour]);

  const week1Result = useMemo(
    () =>
      calculateWeek(rowsForCalculation, {
        rounding,
        overtimeMode,
        hourlyRate: rateError ? 0 : numericRate,
        customThresholdHours: customThreshold,
        customMultiplier,
        holidayMultiplier: numericHolidayMult,
        is24HourMode: is24Hour,
        ptoMinutes: numericPtoMinutes,
      }),
    [rowsForCalculation, rounding, overtimeMode, numericRate, rateError, customThreshold, customMultiplier, numericHolidayMult, is24Hour, numericPtoMinutes]
  );

  const week2Result = useMemo(
    () =>
      isBiweeklyPeriod
        ? calculateWeek(rowsW2, {
            rounding,
            overtimeMode,
            hourlyRate: rateError ? 0 : numericRate,
            customThresholdHours: customThreshold,
            customMultiplier,
            holidayMultiplier: numericHolidayMult,
            is24HourMode: is24Hour,
          })
        : null,
    [preset, isBiweeklyPeriod, rowsW2, rounding, overtimeMode, numericRate, rateError, customThreshold, customMultiplier, numericHolidayMult, is24Hour]
  );

  const markUsed = () => {
    if (!usedTrackedRef.current) {
      usedTrackedRef.current = true;
      trackCalculatorEvent('calculator_used', calculatorId, 'tool');
    }
  };

  const activeRows = activeWeekTab === 1 ? rowsW1 : rowsW2;
  const setActiveRows = activeWeekTab === 1 ? setRowsW1 : setRowsW2;
  const activeResult = activeWeekTab === 1 || !week2Result ? week1Result : week2Result;

  const updateRow = (idx: number, patch: Partial<DayInput>) => {
    markUsed();
    setActiveRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const getLunchMeridiem = (row: DayInput, field: 'lunchOut' | 'lunchIn'): 'AM' | 'PM' => {
    const raw = row[field] ?? '';
    const parsed = parseTimeInput(raw);
    if (parsed.value?.hasMeridiem) return parsed.value.minutes >= 12 * 60 ? 'PM' : 'AM';
    return lunchMeridiem[row.id]?.[field] ?? detectMeridiem(raw) ?? 'AM';
  };

  const updateLunchTime = (idx: number, row: DayInput, field: 'lunchOut' | 'lunchIn', value: string) => {
    updateRow(idx, field === 'lunchOut' ? { lunchOut: value } : { lunchIn: value });
    const suffix = value.trim().match(/(?:am|pm|a|p)$/i)?.[0];
    if (suffix) {
      setLunchMeridiem((prev) => ({
        ...prev,
        [row.id]: { ...prev[row.id], [field]: suffix.toLowerCase().startsWith('p') ? 'PM' : 'AM' },
      }));
    }
  };

  const toggleLunchTimeMeridiem = (idx: number, row: DayInput, field: 'lunchOut' | 'lunchIn') => {
    const current = getLunchMeridiem(row, field);
    const next = current === 'PM' ? 'AM' : 'PM';
    const raw = row[field] ?? '';
    setLunchMeridiem((prev) => ({ ...prev, [row.id]: { ...prev[row.id], [field]: next } }));
    if (raw.trim()) {
      updateRow(idx, field === 'lunchOut'
        ? { lunchOut: setTimeMeridiem(raw, next) }
        : { lunchIn: setTimeMeridiem(raw, next) });
    }
  };

  const normalizeLunchTime = (idx: number, row: DayInput, field: 'lunchOut' | 'lunchIn') => {
    const raw = row[field] ?? '';
    const parsed = parseTimeInput(raw);
    if (!raw.trim() || !parsed.value || parsed.value.hasMeridiem) return;
    const meridiem = lunchMeridiem[row.id]?.[field] ?? detectMeridiem(raw) ?? 'AM';
    updateRow(idx, field === 'lunchOut'
      ? { lunchOut: setTimeMeridiem(raw, meridiem) }
      : { lunchIn: setTimeMeridiem(raw, meridiem) });
  };

  const handleWorkweekStartChange = (weekStart: WeekStartDay) => {
    setWorkweekStart(weekStart);
    setRowsW1((prev) => orderRowsForWeekStart(prev, weekStart, true));
  };

  const addDayRow = () => {
    markUsed();
    setActiveRows((prev) => {
      const nextDayName = ALL_DAYS[prev.length % 7] || `Day ${prev.length + 1}`;
      return [
        ...prev,
        {
          id: `w${activeWeekTab}-${Date.now()}-${prev.length}`,
          label: prev.length < 7 ? nextDayName : `Day ${prev.length + 1}`,
          clockIn: '',
          clockOut: '',
          breakMinutes: preset === 'lunch30' ? 30 : 0,
          isHoliday: false,
        },
      ];
    });
  };

  const addWeekend = () => {
    markUsed();
    setActiveRows((prev) => {
      const hasWeekend = prev.some((r) => r.label === 'Saturday' || r.label === 'Sunday');
      if (hasWeekend) return prev;
      return [
        ...prev,
        { id: `w${activeWeekTab}-sat-${Date.now()}`, label: 'Saturday', clockIn: '', clockOut: '', breakMinutes: 0, isHoliday: false },
        { id: `w${activeWeekTab}-sun-${Date.now()}`, label: 'Sunday', clockIn: '', clockOut: '', breakMinutes: 0, isHoliday: false },
      ];
    });
  };

  const copyMondayToAll = () => {
    markUsed();
    setActiveRows((prev) => {
      if (prev.length === 0) return prev;
      const first = prev[0];
      return prev.map((r, i) =>
        i === 0
          ? r
          : {
              ...r,
              clockIn: first.clockIn,
              clockOut: first.clockOut,
              breakMinutes: first.breakMinutes,
              lunchOut: first.lunchOut,
              lunchIn: first.lunchIn,
              otherBreakMinutes: first.otherBreakMinutes,
              breakPeriods: first.breakPeriods,
              isPaidBreak: first.isPaidBreak,
            }
      );
    });
    setStatusMsg('Copied first row to all days.');
  };

  const copyWeek1ToWeek2 = () => {
    markUsed();
    setRowsW2(rowsW1.map((r, i) => ({ ...r, id: `w2-${i}-${Date.now()}` })));
    setStatusMsg('Copied Week 1 to Week 2.');
  };

  const handleClear = () => {
    setUndoSnapshot({ w1: rowsW1, w2: rowsW2 });
    setLunchMeridiem({});
    setEmployeeName('');
    setWeekOf('');
    setPeriodEnd('');
    setPtoHours('0');
    setReportHeader('');
    setReportNotes('');
    setRowsW1((prev) =>
      prev.map((r) => ({ ...r, clockIn: '', clockOut: '', breakMinutes: 0, lunchOut: '', lunchIn: '', breakPeriods: undefined, otherBreakMinutes: 0, clockIn2: '', clockOut2: '', isHoliday: false, amPmConfirmed: false }))
    );
    if (preset === 'biweekly' || payPeriod === 'Biweekly') {
      setRowsW2((prev) =>
        prev.map((r) => ({ ...r, clockIn: '', clockOut: '', breakMinutes: 0, lunchOut: '', lunchIn: '', breakPeriods: undefined, otherBreakMinutes: 0, isHoliday: false, amPmConfirmed: false }))
      );
    }
    setStatusMsg('Cleared. Click Undo to restore.');
  };

  const handleUndo = () => {
    if (!undoSnapshot) return;
    setRowsW1(undoSnapshot.w1);
    setRowsW2(undoSnapshot.w2);
    setUndoSnapshot(null);
    setStatusMsg('Restored previous entries.');
  };

  const loadExample = () => {
    markUsed();
    setRowsW1(
      preset === 'timecard'
        ? orderRowsForWeekStart(initial.w1, workweekStart, workweekStart !== 'Monday')
        : initial.w1
    );
    setRowsW2(initial.w2);
    setHourlyRate('20');
    setLunchMeridiem({});
    setStatusMsg('Loaded sample schedule.');
  };

  const handleCopyResults = async () => {
    const lines = activeResult.days
      .filter((d) => !d.isEmpty && !d.needsAmPmConfirm)
      .map((d) => `${d.label}${d.isHoliday ? ' (Holiday)' : ''}: ${d.hhmm} (${d.decimal} hrs)`);
    lines.push(`Total: ${activeResult.totalHHMM} (${activeResult.totalDecimal} hrs)`);
    if (activeResult.ptoMinutes > 0) lines.push(`Paid PTO: ${formatMinutesHHMM(activeResult.ptoMinutes)}`);
    if (numericRate > 0) {
      lines.push(`Estimated Gross Pay: ${currency}${activeResult.grossPay.toFixed(2)}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      trackCalculatorEvent('copy_results', calculatorId, 'tool');
      setStatusMsg('Results copied to clipboard.');
    } catch {
      setStatusMsg('Copy failed — please select and copy manually.');
    }
  };

  const handleDownloadCsv = () => {
    const isTimeCard = preset === 'timecard';
    const headers = isTimeCard
      ? ['Day', 'Clock In', 'Lunch Out', 'Lunch In', 'Additional Break Periods', 'Clock Out', 'Break (min)', 'Holiday', 'Paid (HH:MM)', 'Decimal Hours']
      : ['Day', 'Clock In', 'Clock Out', 'Break (min)', 'Holiday', 'Paid (HH:MM)', 'Decimal Hours'];
    const quoteCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const csvRows = [
      ...(METADATA_PRESETS.has(preset) ? [
        `"Employee Name",${quoteCsv(employeeName)}`,
        `${quoteCsv(preset === 'timecard' ? 'Week Starting' : 'Period Starting')},${quoteCsv(weekOf)}`,
        `"Period Ending",${quoteCsv(periodEnd)}`,
      ] : []),
      ...(preset === 'default' ? [
        `"Pay Period",${quoteCsv(payPeriod)}`,
        `"Report Header",${quoteCsv(reportHeader)}`,
        `"Report Notes",${quoteCsv(reportNotes)}`,
        `"Paid PTO Hours",${quoteCsv(ptoHours)}`,
      ] : []),
      ...(isTimeCard ? [`"Workweek Starts On",${quoteCsv(workweekStart)}`] : []),
      ...(METADATA_PRESETS.has(preset) ? [''] : []),
      headers.join(','),
    ];
    activeRows.forEach((r, idx) => {
      const res = activeResult.days[idx];
      const row = isTimeCard
        ? [
            quoteCsv(r.label),
            quoteCsv(r.clockIn),
            quoteCsv(r.lunchOut ?? ''),
            quoteCsv(r.lunchIn ?? ''),
            quoteCsv((r.breakPeriods ?? []).map((period) => `${period.outTime}-${period.inTime}`).join('; ')),
            quoteCsv(r.clockOut),
            String(res?.breakMinutes ?? 0),
            r.isHoliday ? 'Yes' : 'No',
            res?.hhmm ?? '0:00',
            res?.decimal ?? '0.00',
          ]
        : [
            quoteCsv(r.label),
            quoteCsv(r.clockIn),
            quoteCsv(r.clockOut),
            String(res?.breakMinutes ?? 0),
            r.isHoliday ? 'Yes' : 'No',
            res?.hhmm ?? '0:00',
            res?.decimal ?? '0.00',
          ];
      csvRows.push(row.join(','));
    });
    csvRows.push(
      isTimeCard
        ? [quoteCsv('Total'), '', '', '', '', '', '', '', activeResult.totalHHMM, activeResult.totalDecimal].join(',')
        : [quoteCsv('Total'), '', '', '', '', activeResult.totalHHMM, activeResult.totalDecimal].join(',')
    );
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timesheet-${preset}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    trackCalculatorEvent('download_csv', calculatorId, 'tool');
    setStatusMsg('CSV downloaded.');
  };

  const handleShareLink = async () => {
    const payload = {
      w1: rowsW1,
      w2: rowsW2,
      breakEntryMode: preset === 'default' ? breakEntryMode : undefined,
      ptoHours: preset === 'default' ? ptoHours : undefined,
      payPeriod: preset === 'default' ? payPeriod : undefined,
      useLunchOutIn: preset === 'default' ? useLunchOutIn : undefined,
      rate: hourlyRate,
      overtimeMode,
      rounding,
      customThreshold,
      customMultiplier,
      autoDeductBreak: preset === 'default' ? autoDeductBreak : undefined,
      autoBreakMinutes: preset === 'default' ? autoBreakMinutes : undefined,
      autoBreakThreshold: preset === 'default' ? autoBreakThreshold : undefined,
    };
    const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
    const url = `${window.location.origin}${window.location.pathname}#t=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatusMsg('Share link copied (times encoded in URL fragment).');
    } catch {
      window.location.hash = `t=${encoded}`;
      setStatusMsg('Share link updated in address bar.');
    }
  };

  const handlePrint = () => {
    trackCalculatorEvent('print_timesheet', calculatorId, 'tool');
    window.print();
  };

  const biweeklyTotalMin = week1Result.totalPaidMinutes + (week2Result?.totalPaidMinutes ?? 0);
  const biweeklyTotalOTMin =
    week1Result.overtime15Minutes +
    week1Result.overtime20Minutes +
    (week2Result?.overtime15Minutes ?? 0) +
    (week2Result?.overtime20Minutes ?? 0);
  const biweeklyHolidayMin = week1Result.holidayMinutes + (week2Result?.holidayMinutes ?? 0);
  const biweeklyGrossPay = week1Result.grossPay + (week2Result?.grossPay ?? 0);

  const totalGrossWithoutBreak = activeResult.days.reduce((a, d) => a + d.grossMinutes, 0);
  const totalBreakRemoved = activeResult.days.reduce((a, d) => a + d.breakMinutes, 0);
  const activeWorkedDays = activeResult.days.filter((day) => !day.isEmpty && !day.error && !day.needsAmPmConfirm && day.paidMinutes > 0).length;
  const activeWorkMinutes = Math.max(0, activeResult.totalPaidMinutes - activeResult.ptoMinutes);
  const averageHoursPerDay = activeWorkedDays > 0 ? activeWorkMinutes / activeWorkedDays / 60 : 0;

  const progressPct = Math.min(100, Math.round((activeResult.totalPaidMinutes / (40 * 60)) * 100));
  const remainingTo40Min = Math.max(0, 40 * 60 - activeResult.totalPaidMinutes);

  // Consistent high-contrast button styles for BOTH light & dark modes
  const btnSecondary =
    'px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-slate-100 border border-[#CBD5E1] dark:border-[#475569] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] active:bg-[#CBD5E1] dark:active:bg-[#475569] transition-colors tap-target cursor-pointer';
  const btnPrimary =
    'px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0E7C86] text-white border border-[#0E7C86] hover:bg-[#0B656D] active:bg-[#09535A] transition-colors tap-target cursor-pointer';
  const btnSoftTeal =
    'px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#E6F4F5] dark:bg-[#13333A] text-[#0B2A4A] dark:text-[#2DD4BF] border border-[#0E7C86]/30 dark:border-[#2DD4BF]/30 hover:bg-[#d2ecee] dark:hover:bg-[#1b4650] transition-colors tap-target cursor-pointer';
  const btnDanger =
    'px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#FEF2F2] dark:bg-[#450A0A] text-[#B91C1C] dark:text-[#FCA5A5] border border-[#FECACA] dark:border-[#7F1D1D] hover:bg-[#FEE2E2] dark:hover:bg-[#7F1D1D] transition-colors tap-target cursor-pointer';

  const activeHolidayMin = isBiweeklyPeriod ? biweeklyHolidayMin : activeResult.holidayMinutes;
  const dateForRow = (idx: number) => {
    if (!showDates || !weekOf) return '';
    const date = new Date(`${weekOf}T12:00:00`);
    if (Number.isNaN(date.getTime())) return '';
    date.setDate(date.getDate() + idx + (preset === 'default' && activeWeekTab === 2 ? 7 : 0));
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };
  const advancedSettingsControls = (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 no-print">
        <div>
          <label htmlFor={`${calculatorId}-ot`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
            Overtime Rule
          </label>
          <select
            id={`${calculatorId}-ot`}
            value={overtimeMode}
            onChange={(e) => {
              markUsed();
              setOvertimeMode(e.target.value as OvertimeMode);
            }}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
          >
            <option value="federal">US Federal (40h / week)</option>
            <option value="california">California (Daily 8/12 + 7th Day)</option>
            <option value="custom">Custom Threshold</option>
            <option value="none">No Overtime</option>
          </select>
        </div>

        {preset !== 'timeclock' && <div>
          <label htmlFor={`${calculatorId}-round`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
            Time Rounding
          </label>
          <select
            id={`${calculatorId}-round`}
            value={String(rounding)}
            onChange={(e) => {
              markUsed();
              const val = e.target.value;
              setRounding(val === 'none' ? 'none' : (Number(val) as 5 | 6 | 15));
            }}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
          >
            <option value="none">None (exact minutes)</option>
            <option value="5">Nearest 5 minutes</option>
            <option value="6">Nearest 6 minutes (0.1 hr)</option>
            <option value="15">Nearest 15 min (7-minute rule)</option>
          </select>
        </div>}

        <div>
          <label htmlFor={`${calculatorId}-rate`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
            Hourly Rate (Optional)
          </label>
          <div className="flex">
            <select
              aria-label="Currency symbol"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="h-11 px-2 rounded-l-lg border border-r-0 border-[#CBD5E1] bg-[#EEF3F8] text-[#0F172A]"
            >
              <option value="$">$</option>
              <option value="£">£</option>
              <option value="€">€</option>
              <option value="C$">C$</option>
            </select>
            <input
              id={`${calculatorId}-rate`}
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder="e.g. 20.00"
              value={hourlyRate}
              onChange={(e) => {
                markUsed();
                setHourlyRate(e.target.value);
              }}
              className={`w-full h-11 px-3 rounded-r-lg border ${
                rateError ? 'border-[#B91C1C] bg-[#FEF2F2]' : 'border-[#CBD5E1] bg-white'
              } text-[#0F172A]`}
            />
          </div>
          {rateError && <p className="text-xs text-[#B91C1C] mt-1">{rateError}</p>}
        </div>

        {showHolidayMultiplier && <div>
          <label htmlFor={`${calculatorId}-holmult`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
            Holiday Multiplier (x)
          </label>
          <input
            id={`${calculatorId}-holmult`}
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={holidayMultiplier}
            onChange={(e) => {
              markUsed();
              setHolidayMultiplier(e.target.value);
            }}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
          />
        </div>}
      </div>

      {overtimeMode === 'custom' && (
        <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-[#F6F9FC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] no-print">
          <div>
            <label htmlFor={`${calculatorId}-cth`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
              Weekly OT Threshold (hrs)
            </label>
            <input
              id={`${calculatorId}-cth`}
              type="number"
              min="1"
              max="168"
              value={customThreshold}
              onChange={(e) => setCustomThreshold(Number(e.target.value) || 40)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white"
            />
          </div>
          <div>
            <label htmlFor={`${calculatorId}-cmul`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
              Overtime Multiplier
            </label>
            <input
              id={`${calculatorId}-cmul`}
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={customMultiplier}
              onChange={(e) => setCustomMultiplier(Number(e.target.value) || 1.5)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white"
            />
          </div>
        </div>
      )}
    </>
  );

  return (
    <section
      aria-label="Interactive Time Sheet Calculator"
      className="bg-white dark:bg-[#1E293B] rounded-2xl border border-[#CBD5E1] dark:border-[#334155] shadow-md p-4 sm:p-6 print-card"
    >
      <p className="mb-3 text-xs text-[#475569] dark:text-slate-300" role="status">
        {savedInBrowser ? 'Saved in your browser' : statusMsg || 'Saving in your browser...'}
      </p>

      {showMetadata && (
        <div className="print-only mb-4 pb-3 border-b border-slate-400 text-sm">
          {preset === 'timecard' && <h2 className="text-xl font-bold mb-2">Time Card</h2>}
          {preset === 'default' && reportHeader && <h2 className="text-xl font-bold mb-2">{reportHeader}</h2>}
          <p>Employee Name: {employeeName || '____________________________'}</p>
          <p>{preset === 'timecard' ? 'Week' : 'Period'}: {weekOf || '____________'} to {periodEnd || '____________'}</p>
          {preset === 'timecard' && <p>Workweek starts on: {workweekStart}</p>}
          {preset === 'default' && <p>Pay Period: {payPeriod}</p>}
          {preset === 'default' && numericPtoMinutes > 0 && <p>Paid PTO: {formatMinutesHHMM(numericPtoMinutes)}</p>}
          {preset === 'default' && reportNotes && <p>Notes: {reportNotes}</p>}
        </div>
      )}

      {showMetadata && preset === 'timecard' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 pb-4 border-b border-[#E2E8F0] dark:border-[#334155] no-print">
            <div>
              <label htmlFor={`${calculatorId}-emp-name`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
                Employee Name (optional)
              </label>
              <input
                id={`${calculatorId}-emp-name`}
                type="text"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                placeholder="e.g. Jordan Taylor"
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
              />
            </div>
            <div>
              <label htmlFor={`${calculatorId}-week-of`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
                Week Starting
              </label>
              <input
                id={`${calculatorId}-week-of`}
                type="date"
                value={weekOf}
                onChange={(e) => setWeekOf(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
              />
            </div>
            <div>
              <label htmlFor={`${calculatorId}-period-end`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
                Period Ending
              </label>
              <input
                id={`${calculatorId}-period-end`}
                type="date"
                value={periodEnd}
                onChange={(e) => setPeriodEnd(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
              />
            </div>
            <div>
              <label htmlFor="tc-week-start" className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
                Workweek starts on
              </label>
              <select
                id="tc-week-start"
                value={workweekStart}
                onChange={(e) => handleWorkweekStartChange(e.target.value as WeekStartDay)}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
              >
                {WEEK_ORDER.map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>
          </div>
      )}

      {preset === 'timeclock' && (
        <div className="mb-4 no-print">
          <label htmlFor={`${calculatorId}-round-visible`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Time Rounding</label>
          <select
            id={`${calculatorId}-round-visible`}
            value={String(rounding)}
            onChange={(e) => {
              const val = e.target.value;
              setRounding(val === 'none' ? 'none' : (Number(val) as 5 | 6 | 15));
            }}
            className="w-full sm:max-w-sm h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
          >
            <option value="none">None (exact minutes)</option>
            <option value="5">Nearest 5 minutes</option>
            <option value="6">Nearest 6 minutes (0.1 hr)</option>
            <option value="15">Nearest 15 min (7-minute rule)</option>
          </select>
        </div>
      )}

      {preset === 'default' && (
        <div className="mb-4 space-y-3 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] p-3 no-print">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor={`${calculatorId}-pay-period`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Pay Period</label>
              <select id={`${calculatorId}-pay-period`} value={payPeriod} onChange={(e) => {
                const next = e.target.value as typeof payPeriod;
                setPayPeriod(next);
                if (next !== 'Biweekly') setActiveWeekTab(1);
              }} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]">
                <option>Weekly</option>
                <option>Biweekly</option>
                <option>Semimonthly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div>
              <label htmlFor={`${calculatorId}-week-start`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Week Begins On</label>
              <select id={`${calculatorId}-week-start`} value={workweekStart} onChange={(e) => handleWorkweekStartChange(e.target.value as WeekStartDay)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]">
                {WEEK_ORDER.map((day) => <option key={day}>{day}</option>)}
              </select>
            </div>
            <label className="flex items-center gap-2 self-end min-h-11 text-sm font-medium text-[#334155] dark:text-slate-200">
              <input type="checkbox" checked={showDates} onChange={(e) => setShowDates(e.target.checked)} />
              Show dates on day rows
            </label>
          </div>
          <div>
            <label htmlFor={`${calculatorId}-date-start`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Period Starting / first day date</label>
            <input id={`${calculatorId}-date-start`} type="date" value={weekOf} onChange={(e) => setWeekOf(e.target.value)} className="w-full sm:w-64 h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${calculatorId}-pto`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Paid PTO hours (excluded from overtime)</label>
              <input id={`${calculatorId}-pto`} type="number" min="0" step="0.25" value={ptoHours} onChange={(e) => setPtoHours(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor={`${calculatorId}-format`} className="text-xs font-semibold text-[#334155] dark:text-slate-200">Results format</label>
              <select id={`${calculatorId}-format`} value={resultFormat} onChange={(e) => setResultFormat(e.target.value as typeof resultFormat)} className="h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]">
                <option value="hhmm">HH:MM</option>
                <option value="decimal">Decimal hours</option>
              </select>
            </div>
          </div>
          <div>
            <p className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Lunch entry mode</p>
            <div className="flex flex-wrap gap-2">
              {([
                ['minutes', 'Break minutes'],
                ['lunch', 'Lunch out & in'],
                ['lunchAndOther', 'Lunch + other breaks'],
              ] as const).map(([mode, label]) => (
                <button key={mode} type="button" aria-pressed={breakEntryMode === mode} onClick={() => {
                  setBreakEntryMode(mode);
                  setUseLunchOutIn(mode !== 'minutes');
                  if (mode === 'lunchAndOther') setRowsW1((prev) => prev.map((row) => ({ ...row, breakMinutes: 0, otherBreakMinutes: 0 })));
                }} className={`min-h-10 rounded-lg border px-3 text-xs font-semibold ${breakEntryMode === mode ? 'bg-[#0E7C86] text-white border-[#0E7C86]' : 'bg-white dark:bg-[#162033] text-[#0B2A4A] dark:text-slate-100 border-[#CBD5E1] dark:border-[#475569]'}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          {breakEntryMode === 'minutes' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-end">
              <label className="flex items-center gap-2 min-h-10 text-xs font-medium text-[#334155] dark:text-slate-200 sm:col-span-1">
                <input type="checkbox" checked={autoDeductBreak} onChange={(e) => setAutoDeductBreak(e.target.checked)} />
                Auto-deduct a break
              </label>
              <label className="text-xs font-medium text-[#475569] dark:text-slate-300">Deduct minutes
                <input type="number" min="0" value={autoBreakMinutes} onChange={(e) => setAutoBreakMinutes(e.target.value)} className="mt-1 w-full h-10 px-2 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
              </label>
              <label className="text-xs font-medium text-[#475569] dark:text-slate-300">On shifts of at least (hours)
                <input type="number" min="0" step="0.5" value={autoBreakThreshold} onChange={(e) => setAutoBreakThreshold(e.target.value)} className="mt-1 w-full h-10 px-2 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
              </label>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#E2E8F0] dark:border-[#334155] pt-3">
            <div>
              <label htmlFor={`${calculatorId}-emp-name`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Employee Name (optional)</label>
              <input id={`${calculatorId}-emp-name`} type="text" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
            </div>
            <div>
              <label htmlFor={`${calculatorId}-period-end`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Period Ending (optional)</label>
              <input id={`${calculatorId}-period-end`} type="date" value={periodEnd} onChange={(e) => setPeriodEnd(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
            </div>
            <div>
              <label htmlFor={`${calculatorId}-report-header`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Report Header (optional)</label>
              <input id={`${calculatorId}-report-header`} type="text" value={reportHeader} onChange={(e) => setReportHeader(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
            </div>
            <div>
              <label htmlFor={`${calculatorId}-report-notes`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">Report Notes (optional)</label>
              <input id={`${calculatorId}-report-notes`} type="text" value={reportNotes} onChange={(e) => setReportNotes(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
            </div>
          </div>
        </div>
      )}

      {preset === 'timecard' && (
        <div className="mb-4 flex flex-wrap items-center gap-2 no-print">
          <span className="text-xs font-semibold text-[#334155] dark:text-slate-200">Break entry:</span>
          {([
            ['minutes', 'Break minutes'],
            ['lunch', 'Lunch out / in'],
            ['multiple', 'Multiple break periods'],
          ] as const).map(([mode, label]) => (
            <button key={mode} type="button" aria-pressed={timeCardBreakMode === mode} onClick={() => {
              setTimeCardBreakMode(mode);
              setUseLunchOutIn(mode !== 'minutes');
            }} className={`min-h-10 rounded-lg border px-3 text-xs font-semibold ${timeCardBreakMode === mode ? 'bg-[#0E7C86] text-white border-[#0E7C86]' : 'bg-white dark:bg-[#162033] text-[#0B2A4A] dark:text-slate-100 border-[#CBD5E1] dark:border-[#475569]'}`}>
              {label}
            </button>
          ))}
        </div>
      )}

      {isBiweeklyPeriod && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 no-print">
          <div className="inline-flex rounded-lg bg-[#EEF3F8] dark:bg-[#0F172A] p-1 border border-[#CBD5E1] dark:border-[#334155]" role="tablist" aria-label="Pay period weeks">
            <button
              type="button"
              role="tab"
              aria-selected={activeWeekTab === 1}
              onClick={() => setActiveWeekTab(1)}
              className={`px-4 py-2 rounded-md text-sm font-semibold tap-target transition-colors cursor-pointer ${
                activeWeekTab === 1
                  ? 'bg-[#0B2A4A] text-white'
                  : 'text-[#334155] dark:text-slate-200 hover:text-[#0B2A4A] dark:hover:text-white'
              }`}
            >
              Week 1 ({week1Result.totalHHMM})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeWeekTab === 2}
              onClick={() => setActiveWeekTab(2)}
              className={`px-4 py-2 rounded-md text-sm font-semibold tap-target transition-colors cursor-pointer ${
                activeWeekTab === 2
                  ? 'bg-[#0B2A4A] text-white'
                  : 'text-[#334155] dark:text-slate-200 hover:text-[#0B2A4A] dark:hover:text-white'
              }`}
            >
              Week 2 ({week2Result?.totalHHMM ?? '0:00'})
            </button>
          </div>
          <button type="button" onClick={copyWeek1ToWeek2} className={btnSoftTeal}>
            Copy Week 1 to Week 2
          </button>
        </div>
      )}

      {preset === 'lunch' && (
        <div className="flex flex-wrap items-center gap-2 mb-4 pb-3 border-b border-[#E2E8F0] dark:border-[#334155] no-print">
          <span className="text-xs font-semibold text-[#334155] dark:text-slate-200 mr-1">Quick Lunch:</span>
          {[30, 45, 60].map((min) => (
            <button
              key={min}
              type="button"
              onClick={() => {
                markUsed();
                setUseLunchOutIn(false);
                setActiveRows((prev) => prev.map((r) => ({ ...r, breakMinutes: min, lunchOut: '', lunchIn: '' })));
              }}
              className={btnSoftTeal}
            >
              {min} min
            </button>
          ))}
          <button
            type="button"
            onClick={() => setUseLunchOutIn((v) => !v)}
            className={`ml-auto ${btnSecondary}`}
          >
            {useLunchOutIn ? 'Use Break Minutes' : 'Use Lunch Out / In'}
          </button>
        </div>
      )}

      {preset !== 'compact' && (
        <details ref={advancedSettingsRef} className="group mb-4 rounded-xl border border-[#CBD5E1] dark:border-[#334155]">
          <summary className="min-h-11 px-4 py-2 flex items-center justify-between gap-2 cursor-pointer font-semibold text-sm text-[#0B2A4A] dark:text-white">
            Advanced Settings
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-150 group-open:rotate-180"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <div className="px-3 pb-3 space-y-3">
            {advancedSettingsControls}
          </div>
        </details>
      )}

      {/* Time Rows */}
      <div className="space-y-2.5">
        {activeRows.map((row, idx) => {
          const dayRes = activeResult.days[idx];
          const inMer = detectMeridiem(row.clockIn);
          const outMer = detectMeridiem(row.clockOut);

          return (
            <div
              key={row.id}
              className={`rounded-xl border p-3 transition-colors ${
                dayRes?.error
                  ? 'border-[#B91C1C] bg-[#FEF2F2]/60 dark:bg-[#450A0A]/40'
                  : dayRes?.needsAmPmConfirm
                    ? 'border-[#F2A007] bg-[#FEF5E3]/70 dark:bg-[#422006]/40'
                    : 'border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#162033]'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                {/* Day label + Holiday toggle */}
                <div className="sm:col-span-2 flex sm:flex-col items-center sm:items-start justify-between gap-1">
                  <span className="text-sm font-bold text-[#0B2A4A] dark:text-white">
                    {row.label}{preset === 'default' && dateForRow(idx) ? <span className="ml-1 font-normal text-xs text-[#475569] dark:text-slate-300">{dateForRow(idx)}</span> : null}
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1 text-[11px] font-medium text-[#475569] dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(row.isHoliday)}
                        onChange={(e) => updateRow(idx, { isHoliday: e.target.checked })}
                        className="rounded border-[#CBD5E1] text-[#0E7C86]"
                      />
                      Holiday
                    </label>
                    <span className="sm:hidden text-xs font-bold text-[#0E7C86] dark:text-[#2DD4BF]">
                      {dayRes?.needsAmPmConfirm ? 'Confirm' : dayRes?.hhmm ?? '0:00'}
                    </span>
                  </div>
                </div>

                {/* Clock In + AM/PM picker */}
                <div className="sm:col-span-3">
                  <label htmlFor={`${row.id}-in`} className="block text-xs font-medium text-[#475569] dark:text-slate-300 mb-1">
                    Clock In
                  </label>
                  <div className="flex gap-1">
                    <input
                      id={`${row.id}-in`}
                      type="text"
                      inputMode={is24Hour ? 'numeric' : 'text'}
                      placeholder={is24Hour ? '0700' : '9:00 AM'}
                      value={row.clockIn}
                      onChange={(e) => updateRow(idx, { clockIn: e.target.value, amPmConfirmed: false })}
                      onBlur={(e) => {
                        const norm = normalizeTimeInput(e.target.value, is24Hour);
                        if (norm !== e.target.value) updateRow(idx, { clockIn: norm });
                      }}
                      className="w-full min-w-0 h-11 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
                    />
                    {!is24Hour && (
                      <button
                        type="button"
                        aria-label={`Toggle Clock In AM/PM for ${row.label}`}
                        onClick={() => {
                          const nextMer = inMer === 'PM' ? 'AM' : 'PM';
                          updateRow(idx, {
                            clockIn: setTimeMeridiem(row.clockIn || '9:00', nextMer),
                            amPmConfirmed: true,
                          });
                        }}
                        className="px-2 h-11 rounded-lg text-xs font-bold border border-[#CBD5E1] dark:border-[#475569] bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-[#2DD4BF] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] shrink-0 cursor-pointer"
                      >
                        {inMer || 'AM'}
                      </button>
                    )}
                    {preset === 'timeclock' && (
                      <button
                        type="button"
                        onClick={() => {
                          const now = new Date();
                          updateRow(idx, { clockIn: formatMinutes12(now.getHours() * 60 + now.getMinutes()), amPmConfirmed: true });
                        }}
                        className="px-2 h-11 rounded-lg text-xs font-semibold bg-[#E6F4F5] dark:bg-[#13333A] text-[#0E7C86] dark:text-[#2DD4BF] hover:bg-[#0E7C86] hover:text-white shrink-0 cursor-pointer"
                      >
                        Now
                      </button>
                    )}
                  </div>
                </div>

                {/* Clock Out + AM/PM picker */}
                <div className="sm:col-span-3">
                  <label htmlFor={`${row.id}-out`} className="block text-xs font-medium text-[#475569] dark:text-slate-300 mb-1">
                    Clock Out
                  </label>
                  <div className="flex gap-1">
                    <input
                      id={`${row.id}-out`}
                      type="text"
                      inputMode={is24Hour ? 'numeric' : 'text'}
                      placeholder={is24Hour ? '1530' : '5:30 PM'}
                      value={row.clockOut}
                      onChange={(e) => updateRow(idx, { clockOut: e.target.value, amPmConfirmed: false })}
                      onBlur={(e) => {
                        const norm = normalizeTimeInput(e.target.value, is24Hour);
                        if (norm !== e.target.value) updateRow(idx, { clockOut: norm });
                      }}
                      className="w-full min-w-0 h-11 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
                    />
                    {!is24Hour && (
                      <button
                        type="button"
                        aria-label={`Toggle Clock Out AM/PM for ${row.label}`}
                        onClick={() => {
                          const nextMer = outMer === 'PM' ? 'AM' : 'PM';
                          updateRow(idx, {
                            clockOut: setTimeMeridiem(row.clockOut || '5:00', nextMer),
                            amPmConfirmed: true,
                          });
                        }}
                        className="px-2 h-11 rounded-lg text-xs font-bold border border-[#CBD5E1] dark:border-[#475569] bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-[#2DD4BF] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] shrink-0 cursor-pointer"
                      >
                        {outMer || 'PM'}
                      </button>
                    )}
                    {preset === 'timeclock' && (
                      <button
                        type="button"
                        onClick={() => {
                          const now = new Date();
                          updateRow(idx, { clockOut: formatMinutes12(now.getHours() * 60 + now.getMinutes()), amPmConfirmed: true });
                        }}
                        className="px-2 h-11 rounded-lg text-xs font-semibold bg-[#E6F4F5] dark:bg-[#13333A] text-[#0E7C86] dark:text-[#2DD4BF] hover:bg-[#0E7C86] hover:text-white shrink-0 cursor-pointer"
                      >
                        Now
                      </button>
                    )}
                  </div>
                </div>

                {/* Break */}
                {preset === 'timecard' && timeCardBreakMode !== 'minutes' ? null : !useLunchOutIn ? (
                  <div className="sm:col-span-2">
                    <label htmlFor={`${row.id}-brk`} className="block text-xs font-medium text-[#475569] dark:text-slate-300 mb-1">
                      {preset === 'default' && breakEntryMode === 'lunchAndOther' ? 'Other breaks (min)' : 'Break (min)'}
                    </label>
                    <input
                      id={`${row.id}-brk`}
                      type="number"
                      min="0"
                      max="480"
                      inputMode="numeric"
                      value={preset === 'default' && breakEntryMode === 'lunchAndOther' ? row.otherBreakMinutes ?? '' : row.breakMinutes}
                      onChange={(e) => updateRow(idx, preset === 'default' && breakEntryMode === 'lunchAndOther' ? { otherBreakMinutes: e.target.value } : { breakMinutes: e.target.value })}
                      className="w-full h-11 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
                    />
                  </div>
                ) : (
                  <div className="sm:col-span-2 grid grid-cols-2 gap-1">
                    <div>
                      <label htmlFor={`${row.id}-lo`} className="block text-[11px] font-medium text-[#475569] dark:text-slate-300 mb-1">
                        Lunch Out
                      </label>
                      <input
                        id={`${row.id}-lo`}
                        type="text"
                        placeholder="12:00p"
                        value={row.lunchOut ?? ''}
                        onChange={(e) => updateRow(idx, { lunchOut: e.target.value })}
                        className="w-full h-11 px-2 rounded-lg border border-[#CBD5E1] bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${row.id}-li`} className="block text-[11px] font-medium text-[#475569] dark:text-slate-300 mb-1">
                        Lunch In
                      </label>
                      <input
                        id={`${row.id}-li`}
                        type="text"
                        placeholder="12:30p"
                        value={row.lunchIn ?? ''}
                        onChange={(e) => updateRow(idx, { lunchIn: e.target.value })}
                        className="w-full h-11 px-2 rounded-lg border border-[#CBD5E1] bg-white text-sm"
                      />
                    </div>
                    {preset === 'default' && breakEntryMode === 'lunchAndOther' && (
                      <div className="col-span-2">
                        <label htmlFor={`${row.id}-other-breaks`} className="block text-[11px] font-medium text-[#475569] dark:text-slate-300 mb-1">Other unpaid breaks (min)</label>
                        <input id={`${row.id}-other-breaks`} type="number" min="0" value={row.otherBreakMinutes ?? 0} onChange={(e) => updateRow(idx, { otherBreakMinutes: e.target.value })} className="w-full h-11 px-2 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#0F172A]" />
                      </div>
                    )}
                  </div>
                )}

                {/* Row total */}
                <div className="hidden sm:flex sm:col-span-2 flex-col items-end justify-center pb-1">
                  <div className="flex items-center gap-1.5">
                    {dayRes?.isHoliday && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-[#E6F4F5] text-[#0E7C86]">
                        Hol
                      </span>
                    )}
                    {dayRes?.isOvernight && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-[#FEF5E3] text-[#92400E] border border-[#F2A007]">
                        Next day
                      </span>
                    )}
                    <span className="text-base font-bold text-[#0B2A4A] dark:text-white">
                      {dayRes?.needsAmPmConfirm ? '—' : dayRes?.hhmm ?? '0:00'}
                    </span>
                  </div>
                  <span className="text-xs text-[#475569] dark:text-slate-300">
                    {dayRes?.needsAmPmConfirm ? 'Confirm AM/PM' : `${dayRes?.decimal ?? '0.00'} hrs`}
                  </span>
                </div>
              </div>

              {preset === 'timecard' && timeCardBreakMode === 'lunch' && (
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(['lunchOut', 'lunchIn'] as const).map((field) => {
                    const label = field === 'lunchOut' ? 'Lunch Out' : 'Lunch In';
                    const value = row[field] ?? '';
                    const meridiem = getLunchMeridiem(row, field);
                    return (
                      <div key={field}>
                        <label htmlFor={`${row.id}-${field}`} className="block text-xs font-medium text-[#475569] dark:text-slate-300 mb-1">
                          {label}
                        </label>
                        <div className="flex gap-1">
                          <input
                            id={`${row.id}-${field}`}
                            type="text"
                            value={value}
                            placeholder={field === 'lunchOut' ? '12:00 PM' : '12:30 PM'}
                            onChange={(e) => updateLunchTime(idx, row, field, e.target.value)}
                            onBlur={() => normalizeLunchTime(idx, row, field)}
                            className="w-full min-w-0 h-11 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]"
                          />
                          <button
                            type="button"
                            aria-label={`Toggle ${label} AM/PM for ${row.label}`}
                            onClick={() => toggleLunchTimeMeridiem(idx, row, field)}
                            className="px-2 h-11 rounded-lg text-xs font-bold border border-[#CBD5E1] dark:border-[#475569] bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-[#2DD4BF] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] shrink-0 cursor-pointer"
                          >
                            {meridiem}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {preset === 'timecard' && timeCardBreakMode === 'multiple' && (
                <div className="mt-2 space-y-2">
                  {(row.breakPeriods ?? []).map((period, periodIndex) => (
                    <div key={`${row.id}-break-${periodIndex}`} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end">
                      <div>
                        <label htmlFor={`${row.id}-break-${periodIndex}-out`} className="block text-xs font-medium text-[#475569] dark:text-slate-300 mb-1">Break {periodIndex + 1} Out</label>
                        <input id={`${row.id}-break-${periodIndex}-out`} type="text" value={period.outTime} placeholder="10:00 AM" onChange={(e) => updateRow(idx, { breakPeriods: (row.breakPeriods ?? []).map((item, i) => i === periodIndex ? { ...item, outTime: e.target.value } : item) })} className="w-full min-w-0 h-11 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
                      </div>
                      <div>
                        <label htmlFor={`${row.id}-break-${periodIndex}-in`} className="block text-xs font-medium text-[#475569] dark:text-slate-300 mb-1">Break {periodIndex + 1} In</label>
                        <input id={`${row.id}-break-${periodIndex}-in`} type="text" value={period.inTime} placeholder="10:15 AM" onChange={(e) => updateRow(idx, { breakPeriods: (row.breakPeriods ?? []).map((item, i) => i === periodIndex ? { ...item, inTime: e.target.value } : item) })} className="w-full min-w-0 h-11 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A]" />
                      </div>
                      <button type="button" aria-label={`Remove break ${periodIndex + 1} for ${row.label}`} onClick={() => updateRow(idx, { breakPeriods: (row.breakPeriods ?? []).filter((_, i) => i !== periodIndex) })} className="min-h-11 px-3 rounded-lg border border-[#CBD5E1] text-[#B91C1C]">Remove</button>
                    </div>
                  ))}
                  <button type="button" onClick={() => updateRow(idx, { breakPeriods: [...(row.breakPeriods ?? []), { outTime: '', inTime: '', isPaid: false }] })} className={btnSecondary}>
                    + Add break period
                  </button>
                </div>
              )}

              {showSecondShift && (
                <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0] dark:border-[#334155] grid grid-cols-2 sm:grid-cols-6 gap-2">
                  <div>
                    <label htmlFor={`${row.id}-in2`} className="block text-xs text-[#475569] dark:text-slate-300 mb-1">
                      Shift 2 In
                    </label>
                    <input
                      id={`${row.id}-in2`}
                      type="text"
                      placeholder="6:00 PM"
                      value={row.clockIn2 ?? ''}
                      onChange={(e) => updateRow(idx, { clockIn2: e.target.value })}
                      className="w-full h-10 px-2.5 rounded-lg border border-[#CBD5E1] bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${row.id}-out2`} className="block text-xs text-[#475569] dark:text-slate-300 mb-1">
                      Shift 2 Out
                    </label>
                    <input
                      id={`${row.id}-out2`}
                      type="text"
                      placeholder="9:00 PM"
                      value={row.clockOut2 ?? ''}
                      onChange={(e) => updateRow(idx, { clockOut2: e.target.value })}
                      className="w-full h-10 px-2.5 rounded-lg border border-[#CBD5E1] bg-white"
                    />
                  </div>
                </div>
              )}

              {dayRes?.error && (
                <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
                  {dayRes.error}
                </p>
              )}

              {!dayRes?.error && dayRes?.needsAmPmConfirm && (
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#78350F] dark:text-amber-200 bg-[#FEF5E3] dark:bg-[#422006] px-3 py-2 rounded-lg border border-[#F2A007]">
                  <span>
                    Unrealistic shift ({dayRes.hhmm}) without AM/PM — excluded from totals until confirmed:
                  </span>
                  <button
                    type="button"
                    onClick={() => updateRow(idx, { amPmConfirmed: true })}
                    className="px-2.5 py-1 rounded bg-[#0B2A4A] text-white font-semibold cursor-pointer"
                  >
                    Confirm Overnight
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateRow(idx, {
                        clockOut: setTimeMeridiem(row.clockOut, 'PM'),
                        amPmConfirmed: true,
                      })
                    }
                    className="px-2.5 py-1 rounded bg-[#0E7C86] text-white font-semibold cursor-pointer"
                  >
                    Switch Out to PM
                  </button>
                </div>
              )}

              {!dayRes?.error && !dayRes?.needsAmPmConfirm && dayRes?.pmSuggestion && (
                <p className="mt-1.5 text-xs text-[#92400E] dark:text-amber-200 bg-[#FEF5E3] dark:bg-[#422006] px-2.5 py-1 rounded">
                  {dayRes.pmSuggestion}{' '}
                  <button
                    type="button"
                    onClick={() =>
                      updateRow(idx, {
                        clockOut: setTimeMeridiem(row.clockOut, 'PM'),
                        amPmConfirmed: true,
                      })
                    }
                    className="underline font-semibold ml-1 cursor-pointer"
                  >
                    Switch to PM
                  </button>
                </p>
              )}
            </div>
          );
        })}
      </div>

      {showMetadata && preset !== 'timecard' && preset !== 'default' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#E2E8F0] dark:border-[#334155] no-print">
          <div>
            <label htmlFor={`${calculatorId}-emp-name`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
              Employee Name (optional)
            </label>
            <input
              id={`${calculatorId}-emp-name`}
              type="text"
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)}
              placeholder="e.g. Jordan Taylor"
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
            />
          </div>
          <div>
            <label htmlFor={`${calculatorId}-week-of`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
              Period Starting
            </label>
            <input
              id={`${calculatorId}-week-of`}
              type="date"
              value={weekOf}
              onChange={(e) => setWeekOf(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
            />
          </div>
          <div>
            <label htmlFor={`${calculatorId}-period-end`} className="block text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1">
              Period Ending
            </label>
            <input
              id={`${calculatorId}-period-end`}
              type="date"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
            />
          </div>
        </div>
      )}

      {/* Row Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 mt-3 no-print">
        <button type="button" onClick={addDayRow} className={btnSecondary}>
          + Add Day
        </button>
        {preset !== 'compact' &&
          !activeRows.some((r) => r.label === 'Saturday' || r.label === 'Sunday') && (
            <button type="button" onClick={addWeekend} className={btnSecondary}>
              + Add Weekend
            </button>
          )}
        <button type="button" onClick={() => setShowSecondShift((v) => !v)} className={btnSecondary}>
          {showSecondShift ? 'Hide 2nd Shift' : '+ 2nd Shift'}
        </button>
        <button type="button" onClick={copyMondayToAll} className={btnSecondary}>
          Copy 1st Day to All
        </button>
        <button type="button" onClick={loadExample} className={btnSoftTeal}>
          Load Example
        </button>
        <button type="button" onClick={handleClear} className={btnDanger}>
          Clear
        </button>
        {undoSnapshot && (
          <button
            type="button"
            onClick={handleUndo}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#FEF5E3] dark:bg-[#422006] text-[#92400E] dark:text-[#FBBF24] border border-[#F2A007] tap-target cursor-pointer"
          >
            Undo
          </button>
        )}
      </div>

      {/* Live Totals Summary */}
      <h2 className="mt-5 text-lg font-bold text-[#0B2A4A] dark:text-white">Your Results</h2>
      <div
        aria-live="polite"
        className={`mt-3 rounded-xl bg-[#0B2A4A] text-white p-4 sm:p-5 grid grid-cols-2 ${
          activeHolidayMin > 0 ? 'sm:grid-cols-7' : 'sm:grid-cols-6'
        } gap-4`}
      >
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">
            {isBiweeklyPeriod ? '2-Week Total' : preset === 'default' ? `${payPeriod} Total` : 'Total Paid Hours'}
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            {resultFormat === 'hhmm'
              ? (isBiweeklyPeriod ? formatMinutesHHMM(biweeklyTotalMin) : activeResult.totalHHMM)
              : (isBiweeklyPeriod ? (biweeklyTotalMin / 60).toFixed(2) : activeResult.totalDecimal)}
          </p>
          <p className="text-xs text-[#F2A007] font-semibold">
            {resultFormat === 'hhmm' ? `${isBiweeklyPeriod ? (biweeklyTotalMin / 60).toFixed(2) : activeResult.totalDecimal} decimal hrs` : 'decimal hours'}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Regular Hours</p>
          <p className="text-xl font-bold mt-0.5">
            {isBiweeklyPeriod
              ? formatMinutesHHMM(week1Result.regularMinutes + (week2Result?.regularMinutes ?? 0))
              : formatMinutesHHMM(activeResult.regularMinutes)}
          </p>
          <p className="text-xs text-slate-300">
            {isBiweeklyPeriod
              ? ((week1Result.regularMinutes + (week2Result?.regularMinutes ?? 0)) / 60).toFixed(2)
              : (activeResult.regularMinutes / 60).toFixed(2)}{' '}
            hrs
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Overtime Hours</p>
          <p className="text-xl font-bold text-[#F2A007] mt-0.5">
            {isBiweeklyPeriod
              ? formatMinutesHHMM(biweeklyTotalOTMin)
              : formatMinutesHHMM(activeResult.overtime15Minutes + activeResult.overtime20Minutes)}
          </p>
          <p className="text-xs text-slate-300">
            {isBiweeklyPeriod
              ? (biweeklyTotalOTMin / 60).toFixed(2)
              : ((activeResult.overtime15Minutes + activeResult.overtime20Minutes) / 60).toFixed(2)}{' '}
            hrs
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Days Worked</p>
          <p className="text-xl font-bold mt-0.5">{activeWorkedDays}</p>
          <p className="text-xs text-slate-300">with recorded hours</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Avg Hours / Day</p>
          <p className="text-xl font-bold mt-0.5">{averageHoursPerDay.toFixed(2)}</p>
          <p className="text-xs text-slate-300">worked hours only</p>
        </div>

        {activeHolidayMin > 0 && (
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-300">
              Holiday ({numericHolidayMult}x)
            </p>
            <p className="text-xl font-bold text-[#2DD4BF] mt-0.5">
              {formatMinutesHHMM(activeHolidayMin)}
            </p>
            <p className="text-xs text-slate-300">{(activeHolidayMin / 60).toFixed(2)} hrs</p>
          </div>
        )}

        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Est. Gross Pay</p>
          <p className="text-xl font-bold text-white mt-0.5">
            {numericRate > 0
              ? `${currency}${(isBiweeklyPeriod ? biweeklyGrossPay : activeResult.grossPay).toFixed(2)}`
              : '—'}
          </p>
          <p className="text-[11px] text-slate-300">Before taxes &amp; deductions</p>
        </div>
      </div>

      {preset === 'lunch30' && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-[#F6F9FC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-3">
          <div>
            <span className="text-[#475569] dark:text-slate-300">Without lunch deduction:</span>{' '}
            <strong className="text-[#0B2A4A] dark:text-white">{formatMinutesHHMM(totalGrossWithoutBreak)}</strong>
          </div>
          <div>
            <span className="text-[#475569] dark:text-slate-300">With lunch deduction:</span>{' '}
            <strong className="text-[#0E7C86] dark:text-[#2DD4BF]">{activeResult.totalHHMM}</strong>
          </div>
          <div>
            <span className="text-[#475569] dark:text-slate-300">Weekly lunch deducted:</span>{' '}
            <strong className="text-[#0B2A4A] dark:text-white">{(totalBreakRemoved / 60).toFixed(2)} hrs</strong>
          </div>
        </div>
      )}

      {(preset === 'weekly' || preset === 'hoursWorked') && (
        <div className="mt-3 bg-[#F6F9FC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#334155] dark:text-slate-200 mb-1.5">
            <span>Progress toward 40-hour workweek</span>
            <span>
              {remainingTo40Min > 0
                ? `${formatMinutesHHMM(remainingTo40Min)} remaining`
                : '40h reached'}
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#E2E8F0] dark:bg-[#334155] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0E7C86] transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Export / Print / Share Toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0] dark:border-[#334155] no-print">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleCopyResults} className={btnPrimary}>
            Copy Results
          </button>
          <button type="button" onClick={handleDownloadCsv} className={btnSecondary}>
            Download CSV
          </button>
          <button type="button" onClick={handlePrint} className={btnSecondary}>
            Print / PDF
          </button>
          <button type="button" onClick={handleShareLink} className={btnSecondary}>
            Share Link
          </button>
        </div>
        <p className="text-[11px] text-[#475569] dark:text-slate-300">
          Saved locally in your browser. Nothing is uploaded.
        </p>
      </div>

      {statusMsg && (
        <p role="status" className="mt-2 text-xs font-medium text-[#0E7C86] dark:text-[#2DD4BF] no-print">
          {statusMsg}
        </p>
      )}

      {/* Print-only signature lines */}
      <div className="print-only mt-8 pt-6 border-t border-slate-400">
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="mb-8">Employee Signature: ___________________________</p>
            <p>Date: ___________________</p>
          </div>
          <div>
            <p className="mb-8">Supervisor Signature: _________________________</p>
            <p>Date: ___________________</p>
          </div>
        </div>
      </div>
    </section>
  );
}
