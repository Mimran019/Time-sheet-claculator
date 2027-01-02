'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  calculateClockOut,
  calculateDayShift,
  calculatePto,
  convertDecimalToHoursMinutes,
  convertHoursMinutesToDecimal,
  formatMinutes12,
  formatMinutes24,
  parseTimeInput,
} from '@/lib/calc/engine';
import { TimesheetCalculator } from './TimesheetCalculator';

function useBrowserSavedValue<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [readyToSave, setReadyToSave] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'loading' | 'saved' | 'error'>('loading');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) setValue(JSON.parse(saved) as T);
      setReadyToSave(true);
    } catch {
      setSaveStatus('error');
    }
  }, [key]);

  useEffect(() => {
    if (!readyToSave) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setSaveStatus('saved');
    } catch {
      setSaveStatus('error');
    }
  }, [key, readyToSave, value]);

  return [value, setValue, saveStatus] as const;
}

function CalculatorPersistenceActions({
  status,
  onClear,
}: {
  status: 'loading' | 'saved' | 'error';
  onClear: () => void;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
      <p role="status" className={status === 'error' ? 'text-red-700' : 'text-[#475569]'}>
        {status === 'saved' ? 'Saved in your browser' : status === 'error' ? 'Could not save or restore this calculator in your browser.' : 'Loading saved entries...'}
      </p>
      <button
        type="button"
        onClick={onClear}
        className="min-h-10 rounded-lg border border-[#CBD5E1] bg-[#FEF2F2] px-3 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]"
      >
        Clear
      </button>
    </div>
  );
}

/* 1. Clock Out Reverse Calculator */
export function ClockOutCalculator() {
  const [startTime, setStartTime, startStatus] = useBrowserSavedValue('tsc_clockout_start', '8:30 AM');
  const [targetHours, setTargetHours, targetStatus] = useBrowserSavedValue('tsc_clockout_target', '8');
  const [breakMin, setBreakMin, breakStatus] = useBrowserSavedValue('tsc_clockout_break', '30');
  const [hoursWorkedSoFar, setHoursWorkedSoFar, workedStatus] = useBrowserSavedValue('tsc_clockout_worked', '');
  const persistenceStatus = [startStatus, targetStatus, breakStatus, workedStatus].includes('error')
    ? 'error'
    : [startStatus, targetStatus, breakStatus, workedStatus].every((status) => status === 'saved') ? 'saved' : 'loading';
  const clearInputs = () => {
    setStartTime('8:30 AM');
    setTargetHours('8');
    setBreakMin('30');
    setHoursWorkedSoFar('');
  };

  const effectiveTarget =
    hoursWorkedSoFar.trim() !== '' && !Number.isNaN(Number(hoursWorkedSoFar))
      ? Math.max(0, 40 - Number(hoursWorkedSoFar))
      : Number(targetHours);

  const result = useMemo(
    () => calculateClockOut(startTime, effectiveTarget, Number(breakMin || 0)),
    [startTime, effectiveTarget, breakMin]
  );

  return (
    <section aria-label="Clock Out Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
      <CalculatorPersistenceActions status={persistenceStatus} onClear={clearInputs} />
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { label: '8h Shift', val: '8' },
          { label: '7.5h Shift', val: '7.5' },
          { label: 'Half Day (4h)', val: '4' },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setHoursWorkedSoFar('');
              setTargetHours(p.val);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
              targetHours === p.val && !hoursWorkedSoFar
                ? 'bg-[#0B2A4A] text-white'
                : 'bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-slate-100 border border-[#CBD5E1] dark:border-[#475569] hover:bg-[#E2E8F0] dark:hover:bg-[#334155]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label htmlFor="co-start" className="block text-xs font-semibold text-[#334155] mb-1">
            Clock In Time
          </label>
          <input
            id="co-start"
            type="text"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
        <div>
          <label htmlFor="co-target" className="block text-xs font-semibold text-[#334155] mb-1">
            Target Paid Hours
          </label>
          <input
            id="co-target"
            type="number"
            step="0.25"
            value={targetHours}
            onChange={(e) => {
              setHoursWorkedSoFar('');
              setTargetHours(e.target.value);
            }}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
        <div>
          <label htmlFor="co-break" className="block text-xs font-semibold text-[#334155] mb-1">
            Unpaid Lunch / Break (min)
          </label>
          <input
            id="co-break"
            type="number"
            min="0"
            value={breakMin}
            onChange={(e) => setBreakMin(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
        <div>
          <label htmlFor="co-40" className="block text-xs font-semibold text-[#334155] mb-1">
            Or Hours Already Worked (40h cap)
          </label>
          <input
            id="co-40"
            type="number"
            step="0.25"
            placeholder="e.g. 32.5"
            value={hoursWorkedSoFar}
            onChange={(e) => setHoursWorkedSoFar(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
      </div>

      <div aria-live="polite" className="mt-5 rounded-xl bg-[#0B2A4A] text-white p-5 flex flex-wrap items-center justify-between gap-4">
        {result.error ? (
          <p role="alert" className="text-amber-300 font-semibold">{result.error}</p>
        ) : (
          <>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-300">Clock Out At</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#F2A007] mt-1">
                {result.clockOut12}{' '}
                {result.isNextDay && (
                  <span className="text-xs font-bold uppercase px-2 py-1 rounded bg-white/15 text-white align-middle">
                    Next day
                  </span>
                )}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-300">24-Hour Time</p>
              <p className="text-xl font-bold">{result.clockOut24}</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* 2. Time and a Half Calculator */
export function TimeAndAHalfCalculator() {
  const [rate, setRate, rateStatus] = useBrowserSavedValue('tsc_time_half_rate', '20');
  const [otHours, setOtHours, hoursStatus] = useBrowserSavedValue('tsc_time_half_hours', '5');
  const [multiplier, setMultiplier, multiplierStatus] = useBrowserSavedValue<1.5 | 2>('tsc_time_half_multiplier', 1.5);
  const [showSheet, setShowSheet, sheetStatus] = useBrowserSavedValue('tsc_time_half_sheet', false);
  const persistenceStatus = [rateStatus, hoursStatus, multiplierStatus, sheetStatus].includes('error')
    ? 'error'
    : [rateStatus, hoursStatus, multiplierStatus, sheetStatus].every((status) => status === 'saved') ? 'saved' : 'loading';

  const r = Math.max(0, Number(rate) || 0);
  const h = Math.max(0, Number(otHours) || 0);
  const otRate = r * multiplier;
  const otPay = otRate * h;

  return (
    <div className="space-y-4">
      <section aria-label="Time and a Half Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
        <CalculatorPersistenceActions
          status={persistenceStatus}
          onClear={() => {
            setRate('20');
            setOtHours('5');
            setMultiplier(1.5);
            setShowSheet(false);
          }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="tah-rate" className="block text-xs font-semibold text-[#334155] mb-1">
              Regular Hourly Wage ($)
            </label>
            <input
              id="tah-rate"
              type="number"
              min="0"
              step="0.25"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
            />
          </div>
          <div>
            <label htmlFor="tah-hrs" className="block text-xs font-semibold text-[#334155] mb-1">
              Overtime Hours
            </label>
            <input
              id="tah-hrs"
              type="number"
              min="0"
              step="0.25"
              value={otHours}
              onChange={(e) => setOtHours(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
            />
          </div>
          <div>
            <span className="block text-xs font-semibold text-[#334155] mb-1">Multiplier</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMultiplier(1.5)}
                className={`h-11 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                  multiplier === 1.5
                    ? 'bg-[#0B2A4A] text-white'
                    : 'bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-slate-100 border border-[#CBD5E1] dark:border-[#475569] hover:bg-[#E2E8F0] dark:hover:bg-[#334155]'
                }`}
              >
                1.5x (OT)
              </button>
              <button
                type="button"
                onClick={() => setMultiplier(2)}
                className={`h-11 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                  multiplier === 2
                    ? 'bg-[#0B2A4A] text-white'
                    : 'bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-slate-100 border border-[#CBD5E1] dark:border-[#475569] hover:bg-[#E2E8F0] dark:hover:bg-[#334155]'
                }`}
              >
                2.0x (Double)
              </button>
            </div>
          </div>
        </div>

        <div aria-live="polite" className="mt-5 rounded-xl bg-[#0B2A4A] text-white p-5 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-300">Overtime Hourly Rate</p>
            <p className="text-3xl font-extrabold text-[#F2A007] mt-1">${otRate.toFixed(2)}/hr</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-300">Total Overtime Pay</p>
            <p className="text-3xl font-extrabold text-white mt-1">${otPay.toFixed(2)}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowSheet((v) => !v)}
          className="mt-3 text-xs font-semibold text-[#0E7C86] underline"
        >
          {showSheet ? 'Hide full weekly timesheet' : '+ Add full weekly timesheet below'}
        </button>
      </section>

      {showSheet && <TimesheetCalculator preset="overtime" calculatorId="tah-sheet" />}
    </div>
  );
}

/* 3. Decimal Hours Converter + Timesheet */
export function DecimalHoursCalculator() {
  const [hours, setHours, hoursStatus] = useBrowserSavedValue('tsc_decimal_hours', '7');
  const [minutes, setMinutes, minutesStatus] = useBrowserSavedValue('tsc_decimal_minutes', '45');
  const [decInput, setDecInput, decimalStatus] = useBrowserSavedValue('tsc_decimal_input', '0.40');
  const persistenceStatus = [hoursStatus, minutesStatus, decimalStatus].includes('error')
    ? 'error'
    : [hoursStatus, minutesStatus, decimalStatus].every((status) => status === 'saved') ? 'saved' : 'loading';

  const toDec = useMemo(
    () => convertHoursMinutesToDecimal(Number(hours || 0), Number(minutes || 0)),
    [hours, minutes]
  );
  const toHM = useMemo(() => convertDecimalToHoursMinutes(Number(decInput || 0)), [decInput]);

  return (
    <div className="space-y-5">
      <section aria-label="Decimal Hours Converter" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
        <CalculatorPersistenceActions
          status={persistenceStatus}
          onClear={() => {
            setHours('7');
            setMinutes('45');
            setDecInput('0.40');
          }}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl bg-[#F6F9FC] border border-[#E2E8F0]">
            <p className="text-sm font-bold text-[#0B2A4A] mb-3">Hours &amp; Minutes → Decimal</p>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <label htmlFor="dec-h" className="block text-xs font-medium text-[#475569] mb-1">Hours</label>
                <input
                  id="dec-h"
                  type="number"
                  min="0"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
                />
              </div>
              <div>
                <label htmlFor="dec-m" className="block text-xs font-medium text-[#475569] mb-1">Minutes</label>
                <input
                  id="dec-m"
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
                />
              </div>
            </div>
            <div className="rounded-lg bg-[#0B2A4A] text-white p-3">
              <span className="text-xs text-slate-300">Decimal Hours: </span>
              <strong className="text-xl text-[#F2A007]">{toDec.decimal}</strong>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F6F9FC] border border-[#E2E8F0]">
            <p className="text-sm font-bold text-[#0B2A4A] mb-3">Decimal → Hours &amp; Minutes</p>
            <div className="mb-3">
              <label htmlFor="dec-in" className="block text-xs font-medium text-[#475569] mb-1">Decimal Hours</label>
              <input
                id="dec-in"
                type="number"
                min="0"
                step="0.01"
                value={decInput}
                onChange={(e) => setDecInput(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
              />
            </div>
            <div className="rounded-lg bg-[#0E7C86] text-white p-3">
              <span className="text-xs text-teal-100">Hours &amp; Minutes: </span>
              <strong className="text-xl">
                {toHM.hours}h {toHM.minutes}m ({toHM.hhmm})
              </strong>
            </div>
          </div>
        </div>
      </section>

      <TimesheetCalculator preset="default" calculatorId="decimal-sheet" />
    </div>
  );
}

/* 4. Hours Between Two Times */
export function HoursBetweenCalculator() {
  const [fromTime, setFromTime, fromStatus] = useBrowserSavedValue('tsc_between_from', '11:00 AM');
  const [toTime, setToTime, toStatus] = useBrowserSavedValue('tsc_between_to', '7:00 PM');
  const [breakMin, setBreakMin, breakStatus] = useBrowserSavedValue('tsc_between_break', '0');
  const persistenceStatus = [fromStatus, toStatus, breakStatus].includes('error')
    ? 'error'
    : [fromStatus, toStatus, breakStatus].every((status) => status === 'saved') ? 'saved' : 'loading';

  const res = useMemo(
    () =>
      calculateDayShift({
        id: 'between',
        label: 'Duration',
        clockIn: fromTime,
        clockOut: toTime,
        breakMinutes: breakMin,
      }),
    [fromTime, toTime, breakMin]
  );

  return (
    <section aria-label="Hours Between Two Times Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
      <CalculatorPersistenceActions
        status={persistenceStatus}
        onClear={() => {
          setFromTime('11:00 AM');
          setToTime('7:00 PM');
          setBreakMin('0');
        }}
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { label: '9–5', from: '9:00 AM', to: '5:00 PM' },
          { label: '7–3', from: '7:00 AM', to: '3:00 PM' },
          { label: '11am–7pm', from: '11:00 AM', to: '7:00 PM' },
          { label: '10pm–6am', from: '10:00 PM', to: '6:00 AM' },
        ].map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => {
              setFromTime(chip.from);
              setToTime(chip.to);
            }}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#E6F4F5] text-[#0E7C86] hover:bg-[#0E7C86] hover:text-white"
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label htmlFor="hb-from" className="block text-xs font-semibold text-[#334155] mb-1">From Time</label>
          <input
            id="hb-from"
            type="text"
            value={fromTime}
            onChange={(e) => setFromTime(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
        <div>
          <label htmlFor="hb-to" className="block text-xs font-semibold text-[#334155] mb-1">To Time</label>
          <input
            id="hb-to"
            type="text"
            value={toTime}
            onChange={(e) => setToTime(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
        <div>
          <label htmlFor="hb-brk" className="block text-xs font-semibold text-[#334155] mb-1">Unpaid Break (min)</label>
          <input
            id="hb-brk"
            type="number"
            min="0"
            value={breakMin}
            onChange={(e) => setBreakMin(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
      </div>

      <div aria-live="polite" className="mt-5 rounded-xl bg-[#0B2A4A] text-white p-5">
        {res.error ? (
          <p role="alert" className="text-amber-300 font-semibold">{res.error}</p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-300">Total Duration</p>
              <p className="text-3xl font-extrabold text-[#F2A007] mt-1">
                {res.hhmm} ({res.decimal} hrs)
              </p>
            </div>
            {res.isOvernight && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FEF5E3] text-[#92400E]">
                Overnight (Next Day)
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* 5. Time Off / PTO Accrual Calculator */
export function PtoCalculator() {
  const [mode, setMode, modeStatus] = useBrowserSavedValue<'per_hour' | 'per_period' | 'per_year'>('tsc_pto_mode', 'per_hour');
  const [rate, setRate, rateStatus] = useBrowserSavedValue('tsc_pto_rate', '0.0385');
  const [worked, setWorked, workedStatus] = useBrowserSavedValue('tsc_pto_worked', '1040');
  const [starting, setStarting, startingStatus] = useBrowserSavedValue('tsc_pto_starting', '0');
  const [used, setUsed, usedStatus] = useBrowserSavedValue('tsc_pto_used', '16');
  const [cap, setCap, capStatus] = useBrowserSavedValue('tsc_pto_cap', '120');
  const ptoStatuses = [modeStatus, rateStatus, workedStatus, startingStatus, usedStatus, capStatus];
  const persistenceStatus = ptoStatuses.includes('error')
    ? 'error'
    : ptoStatuses.every((status) => status === 'saved') ? 'saved' : 'loading';

  const res = useMemo(
    () =>
      calculatePto({
        mode,
        rate: Number(rate || 0),
        hoursOrPeriodsWorked: Number(worked || 0),
        startingBalance: Number(starting || 0),
        ptoUsed: Number(used || 0),
        carryoverCap: cap.trim() === '' ? null : Number(cap),
      }),
    [mode, rate, worked, starting, used, cap]
  );

  return (
    <section aria-label="Time Off PTO Accrual Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
      <CalculatorPersistenceActions
        status={persistenceStatus}
        onClear={() => {
          setMode('per_hour');
          setRate('0.0385');
          setWorked('1040');
          setStarting('0');
          setUsed('16');
          setCap('120');
        }}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
        <div>
          <label htmlFor="pto-mode" className="block text-xs font-semibold text-[#334155] mb-1">Accrual Method</label>
          <select
            id="pto-mode"
            value={mode}
            onChange={(e) => {
              const m = e.target.value as 'per_hour' | 'per_period' | 'per_year';
              setMode(m);
              if (m === 'per_hour') { setRate('0.0385'); setWorked('1040'); }
              if (m === 'per_period') { setRate('3.08'); setWorked('13'); }
              if (m === 'per_year') { setRate('80'); setWorked('1'); }
            }}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
          >
            <option value="per_hour">Per Hour Worked</option>
            <option value="per_period">Per Pay Period</option>
            <option value="per_year">Front-Loaded Yearly</option>
          </select>
        </div>
        <div>
          <label htmlFor="pto-rate" className="block text-xs font-semibold text-[#334155] mb-1">
            Accrual Rate (hrs)
          </label>
          <input
            id="pto-rate"
            type="number"
            step="0.0001"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
          />
        </div>
        {mode !== 'per_year' && (
          <div>
            <label htmlFor="pto-worked" className="block text-xs font-semibold text-[#334155] mb-1">
              {mode === 'per_hour' ? 'Hours Worked' : 'Pay Periods Completed'}
            </label>
            <input
              id="pto-worked"
              type="number"
              value={worked}
              onChange={(e) => setWorked(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label htmlFor="pto-start" className="block text-xs font-semibold text-[#334155] mb-1">Starting Balance (hrs)</label>
          <input id="pto-start" type="number" value={starting} onChange={(e) => setStarting(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
        </div>
        <div>
          <label htmlFor="pto-used" className="block text-xs font-semibold text-[#334155] mb-1">PTO Used (hrs)</label>
          <input id="pto-used" type="number" value={used} onChange={(e) => setUsed(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
        </div>
        <div>
          <label htmlFor="pto-cap" className="block text-xs font-semibold text-[#334155] mb-1">Carryover Cap (hrs)</label>
          <input id="pto-cap" type="number" value={cap} onChange={(e) => setCap(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
        </div>
      </div>

      <p className="mt-3 text-xs text-[#475569] bg-[#FEF5E3] border border-[#F2A007]/40 rounded-lg px-3 py-2">
        Estimate only — your employer&apos;s written PTO policy and payroll ledger are authoritative.
      </p>

      <div aria-live="polite" className="mt-3 rounded-xl bg-[#0B2A4A] text-white p-5 grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-slate-300">Earned PTO</p>
          <p className="text-2xl font-bold">{res.earnedHours.toFixed(2)} h</p>
        </div>
        <div>
          <p className="text-xs text-slate-300">Current Balance</p>
          <p className="text-2xl font-bold text-[#F2A007]">{res.currentBalance.toFixed(2)} h</p>
          <p className="text-xs text-slate-300">({(res.currentBalance / 8).toFixed(1)} days)</p>
        </div>
        <div>
          <p className="text-xs text-slate-300">After Carryover Cap</p>
          <p className="text-2xl font-bold">{res.projectedYearEnd.toFixed(2)} h</p>
        </div>
      </div>
    </section>
  );
}

/* 6. Payroll Hours Multi-Employee Calculator */
interface PayrollEmp {
  id: string;
  name: string;
  rate: string;
  hours: string;
}

export function PayrollCalculator() {
  const [employees, setEmployees, employeesStatus] = useBrowserSavedValue<PayrollEmp[]>('tsc_payroll_employees', [
    { id: '1', name: 'Employee 1', rate: '18', hours: '42.5' },
    { id: '2', name: 'Employee 2', rate: '22', hours: '40' },
  ]);

  const computed = useMemo(
    () =>
      employees.map((e) => {
        const rate = Math.max(0, Number(e.rate) || 0);
        const total = Math.max(0, Number(e.hours) || 0);
        const reg = Math.min(total, 40);
        const ot = Math.max(0, total - 40);
        const gross = reg * rate + ot * rate * 1.5;
        return { ...e, reg, ot, gross };
      }),
    [employees]
  );

  const totalPayroll = computed.reduce((a, c) => a + c.gross, 0);

  const exportCsv = () => {
    const rows = ['Name,Hourly Rate,Regular Hours,Overtime Hours,Gross Pay'];
    computed.forEach((c) => {
      rows.push(`"${c.name}",${c.rate},${c.reg.toFixed(2)},${c.ot.toFixed(2)},${c.gross.toFixed(2)}`);
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'payroll-summary.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-label="Payroll Hours Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
      <CalculatorPersistenceActions
        status={employeesStatus}
        onClear={() => setEmployees([
          { id: '1', name: 'Employee 1', rate: '18', hours: '42.5' },
          { id: '2', name: 'Employee 2', rate: '22', hours: '40' },
        ])}
      />
      <div className="space-y-2.5">
        {computed.map((emp, idx) => (
          <div key={emp.id} className="grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="col-span-2 sm:col-span-4">
              <label htmlFor={`pr-n-${emp.id}`} className="block text-xs font-medium text-[#475569] mb-1">Employee</label>
              <input
                id={`pr-n-${emp.id}`}
                type="text"
                value={emp.name}
                onChange={(e) => setEmployees((p) => p.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
              />
            </div>
            <div className="col-span-1 sm:col-span-3">
              <label htmlFor={`pr-r-${emp.id}`} className="block text-xs font-medium text-[#475569] mb-1">Rate ($/hr)</label>
              <input
                id={`pr-r-${emp.id}`}
                type="number"
                step="0.25"
                value={emp.rate}
                onChange={(e) => setEmployees((p) => p.map((x, i) => (i === idx ? { ...x, rate: e.target.value } : x)))}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
              />
            </div>
            <div className="col-span-1 sm:col-span-3">
              <label htmlFor={`pr-h-${emp.id}`} className="block text-xs font-medium text-[#475569] mb-1">Decimal Hours</label>
              <input
                id={`pr-h-${emp.id}`}
                type="number"
                step="0.01"
                value={emp.hours}
                onChange={(e) => setEmployees((p) => p.map((x, i) => (i === idx ? { ...x, hours: e.target.value } : x)))}
                className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
              />
            </div>
            <div className="col-span-2 sm:col-span-2 text-right pb-1">
              <p className="text-xs text-[#475569]">Gross (OT: {emp.ot.toFixed(2)}h)</p>
              <p className="text-base font-bold text-[#0B2A4A]">${emp.gross.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            setEmployees((p) => [...p, { id: String(Date.now()), name: `Employee ${p.length + 1}`, rate: '20', hours: '40' }])
          }
          className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-slate-100 border border-[#CBD5E1] dark:border-[#475569] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] cursor-pointer tap-target"
        >
          + Add Employee
        </button>
        <button
          type="button"
          onClick={exportCsv}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0E7C86] text-white hover:bg-[#0B656D] cursor-pointer tap-target"
        >
          Export Payroll CSV
        </button>
      </div>

      <div aria-live="polite" className="mt-4 rounded-xl bg-[#0B2A4A] text-white p-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Total Gross Payroll (Before Tax)</p>
          <p className="text-3xl font-extrabold text-[#F2A007]">${totalPayroll.toFixed(2)}</p>
        </div>
        <p className="text-xs text-slate-300">{employees.length} employees</p>
      </div>
    </section>
  );
}

/* 7. Monthly Hours Calculator (2027) */
const MONTHS_2027 = [
  { name: 'January 2027', weekdays: 21 },
  { name: 'February 2027', weekdays: 20 },
  { name: 'March 2027', weekdays: 23 },
  { name: 'April 2027', weekdays: 22 },
  { name: 'May 2027', weekdays: 21 },
  { name: 'June 2027', weekdays: 22 },
  { name: 'July 2027', weekdays: 22 },
  { name: 'August 2027', weekdays: 22 },
  { name: 'September 2027', weekdays: 22 },
  { name: 'October 2027', weekdays: 21 },
  { name: 'November 2027', weekdays: 22 },
  { name: 'December 2027', weekdays: 23 },
];

export function MonthlyHoursCalculator() {
  const [monthIdx, setMonthIdx, monthStatus] = useBrowserSavedValue('tsc_monthly_month', 0);
  const [dailyHours, setDailyHours, hoursStatus] = useBrowserSavedValue('tsc_monthly_hours', '8');
  const [holidays, setHolidays, holidaysStatus] = useBrowserSavedValue('tsc_monthly_holidays', '0');
  const [showDetailed, setShowDetailed, detailedStatus] = useBrowserSavedValue('tsc_monthly_detailed', false);
  const monthlyStatuses = [monthStatus, hoursStatus, holidaysStatus, detailedStatus];
  const persistenceStatus = monthlyStatuses.includes('error')
    ? 'error'
    : monthlyStatuses.every((status) => status === 'saved') ? 'saved' : 'loading';

  const selected = MONTHS_2027[monthIdx];
  const workdays = Math.max(0, selected.weekdays - Math.max(0, Number(holidays || 0)));
  const totalHours = workdays * Math.max(0, Number(dailyHours || 0));

  return (
    <div className="space-y-4">
      <section aria-label="Monthly Work Hours Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
        <CalculatorPersistenceActions
          status={persistenceStatus}
          onClear={() => {
            setMonthIdx(0);
            setDailyHours('8');
            setHolidays('0');
            setShowDetailed(false);
          }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="mo-pick" className="block text-xs font-semibold text-[#334155] mb-1">Month (2027)</label>
            <select
              id="mo-pick"
              value={monthIdx}
              onChange={(e) => setMonthIdx(Number(e.target.value))}
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
            >
              {MONTHS_2027.map((m, i) => (
                <option key={m.name} value={i}>{m.name} ({m.weekdays} weekdays)</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="mo-daily" className="block text-xs font-semibold text-[#334155] mb-1">Hours per Day</label>
            <input id="mo-daily" type="number" step="0.5" value={dailyHours} onChange={(e) => setDailyHours(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
          </div>
          <div>
            <label htmlFor="mo-hol" className="block text-xs font-semibold text-[#334155] mb-1">Unpaid Holidays</label>
            <input id="mo-hol" type="number" min="0" value={holidays} onChange={(e) => setHolidays(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
          </div>
        </div>

        <div aria-live="polite" className="mt-4 rounded-xl bg-[#0B2A4A] text-white p-5 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-300">{selected.name} Work Hours</p>
            <p className="text-3xl font-extrabold text-[#F2A007]">{totalHours.toFixed(2)} hours</p>
          </div>
          <p className="text-sm text-slate-300">{workdays} workdays</p>
        </div>

        <button
          type="button"
          onClick={() => setShowDetailed((v) => !v)}
          className="mt-3 text-xs font-semibold text-[#0E7C86] underline"
        >
          {showDetailed ? 'Hide detailed timesheet' : '+ Open detailed timesheet'}
        </button>
      </section>

      {showDetailed && <TimesheetCalculator preset="biweekly" calculatorId="monthly-sheet" />}
    </div>
  );
}

/* 8. Two Weeks Answer + Mini Calculator */
export function TwoWeeksHoursCalculator() {
  const [hoursPerDay, setHoursPerDay, hoursStatus] = useBrowserSavedValue('tsc_two_weeks_hours', '8');
  const [daysInTwoWeeks, setDaysInTwoWeeks, daysStatus] = useBrowserSavedValue('tsc_two_weeks_days', '10');
  const [breakMin, setBreakMin, breakStatus] = useBrowserSavedValue('tsc_two_weeks_break', '0');
  const twoWeekStatuses = [hoursStatus, daysStatus, breakStatus];
  const persistenceStatus = twoWeekStatuses.includes('error')
    ? 'error'
    : twoWeekStatuses.every((status) => status === 'saved') ? 'saved' : 'loading';

  const netPerDay = Math.max(0, Number(hoursPerDay || 0) - Number(breakMin || 0) / 60);
  const total = netPerDay * Math.max(0, Number(daysInTwoWeeks || 0));

  return (
    <section aria-label="Hours in Two Weeks Calculator" className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-5">
      <CalculatorPersistenceActions
        status={persistenceStatus}
        onClear={() => {
          setHoursPerDay('8');
          setDaysInTwoWeeks('10');
          setBreakMin('0');
        }}
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { label: 'Full-Time (40h/wk)', h: '8', d: '10' },
          { label: 'Part-Time (25h/wk)', h: '5', d: '10' },
          { label: '36-Hour Weeks (3x12h)', h: '12', d: '6' },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setHoursPerDay(p.h); setDaysInTwoWeeks(p.d); }}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#E6F4F5] text-[#0E7C86] hover:bg-[#0E7C86] hover:text-white"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label htmlFor="tw-h" className="block text-xs font-semibold text-[#334155] mb-1">Hours per Shift</label>
          <input id="tw-h" type="number" step="0.5" value={hoursPerDay} onChange={(e) => setHoursPerDay(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
        </div>
        <div>
          <label htmlFor="tw-d" className="block text-xs font-semibold text-[#334155] mb-1">Shifts in 2 Weeks</label>
          <input id="tw-d" type="number" min="0" max="14" value={daysInTwoWeeks} onChange={(e) => setDaysInTwoWeeks(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
        </div>
        <div>
          <label htmlFor="tw-b" className="block text-xs font-semibold text-[#334155] mb-1">Unpaid Break / Shift (min)</label>
          <input id="tw-b" type="number" min="0" value={breakMin} onChange={(e) => setBreakMin(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1]" />
        </div>
      </div>

      <div aria-live="polite" className="mt-4 rounded-xl bg-[#0B2A4A] text-white p-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-300">Work Hours in Two Weeks</p>
          <p className="text-3xl font-extrabold text-[#F2A007]">{total.toFixed(2)} hours</p>
        </div>
        <p className="text-xs text-slate-300">336 calendar hours in 14 days</p>
      </div>
    </section>
  );
}

/* 9. Military Time Two-Way Converter + Complete 24-Hour Chart + Timesheet */
const HOUR_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen',
  'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three',
];

function sayMilitaryTime(minutesOfDay: number): string {
  const h = Math.floor(minutesOfDay / 60) % 24;
  const m = minutesOfDay % 60;
  const hWord = h < 10 && h > 0 ? `zero ${HOUR_WORDS[h]}` : HOUR_WORDS[h];
  if (m === 0) return `${hWord} hundred hours`;
  const mWord = m < 10 ? `zero ${m}` : String(m);
  return `${hWord} ${mWord} hours`;
}

const FULL_24_HOURS = Array.from({ length: 24 }, (_, h) => {
  const mins = h * 60;
  return {
    mil: formatMinutes24(mins),
    std: formatMinutes12(mins),
    spoken: sayMilitaryTime(mins),
  };
});

const QUARTER_HOUR_TIMES = Array.from({ length: 96 }, (_, index) => {
  const minutes = index * 15;
  return {
    military: formatMinutes24(minutes),
    standard: formatMinutes12(minutes),
  };
});

export function MilitaryTimeSuite() {
  const [stdInput, setStdInput, standardStatus] = useBrowserSavedValue('tsc_military_standard', '5:30');
  const [stdMeridiem, setStdMeridiem, meridiemStatus] = useBrowserSavedValue<'AM' | 'PM'>('tsc_military_meridiem', 'PM');
  const [milInput, setMilInput, militaryStatus] = useBrowserSavedValue('tsc_military_input', '1730');
  const [currentTimestamp, setCurrentTimestamp] = useState<number | null>(null);
  const militaryStatuses = [standardStatus, meridiemStatus, militaryStatus];
  const persistenceStatus = militaryStatuses.includes('error')
    ? 'error'
    : militaryStatuses.every((status) => status === 'saved') ? 'saved' : 'loading';

  useEffect(() => {
    const updateTime = () => setCurrentTimestamp(Date.now());
    updateTime();
    const intervalId = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const stdParsed = useMemo(() => {
    const trimmed = stdInput.trim();
    const hasMeridiem = /(?:am|pm|a|p)$/i.test(trimmed);
    return parseTimeInput(hasMeridiem ? trimmed : `${trimmed} ${stdMeridiem}`);
  }, [stdInput, stdMeridiem]);
  const milParsed = useMemo(() => parseTimeInput(milInput), [milInput]);
  const currentTime = currentTimestamp === null ? null : new Date(currentTimestamp);
  const currentMinutes = currentTime ? currentTime.getHours() * 60 + currentTime.getMinutes() : 0;
  const currentSeconds = currentTime ? String(currentTime.getSeconds()).padStart(2, '0') : '00';
  const handlePrintChart = () => {
    const clearPrintClass = () => {
      document.body.classList.remove('print-military-chart');
      window.removeEventListener('afterprint', clearPrintClass);
    };
    document.body.classList.add('print-military-chart');
    window.addEventListener('afterprint', clearPrintClass);
    window.print();
  };

  return (
    <div className="space-y-5">
      <section aria-label="Military Time Two-Way Converter" className="bg-white dark:bg-[#1E293B] rounded-2xl border border-[#CBD5E1] dark:border-[#334155] shadow-sm p-5">
        <CalculatorPersistenceActions
          status={persistenceStatus}
          onClear={() => {
            setStdInput('5:30');
            setStdMeridiem('PM');
            setMilInput('1730');
          }}
        />
        <div className="mb-4 rounded-xl bg-[#EEF3F8] dark:bg-[#0F172A] border border-[#CBD5E1] dark:border-[#334155] p-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-slate-300">Military time right now</p>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <p className="text-2xl font-extrabold text-[#0B2A4A] dark:text-[#2DD4BF]" aria-live="off">
              {currentTime ? `${formatMinutes24(currentMinutes)}:${currentSeconds}` : '--:--:--'}
            </p>
            <p className="text-sm font-semibold text-[#334155] dark:text-slate-200">
              {currentTime ? `${formatMinutes12(currentMinutes).replace(/ (AM|PM)$/, `:${currentSeconds} $1`)}` : '--:--:-- --'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#F6F9FC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155]">
            <label htmlFor="mil-std" className="block text-xs font-bold uppercase tracking-wider text-[#0E7C86] mb-1.5">
              12-Hour Standard &rarr; Military (24-Hour)
            </label>
            <div className="flex gap-1 mb-2.5">
              <input
                id="mil-std"
                type="text"
                value={stdInput}
                onChange={(e) => {
                  const value = e.target.value;
                  setStdInput(value);
                  const suffix = value.trim().match(/(?:am|pm|a|p)$/i)?.[0];
                  if (suffix) setStdMeridiem(suffix.toLowerCase().startsWith('p') ? 'PM' : 'AM');
                }}
                placeholder="e.g. 5:30"
                className="w-full min-w-0 h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white"
              />
              <div role="group" aria-label="Select AM or PM" className="flex gap-1 shrink-0">
                {(['AM', 'PM'] as const).map((meridiem) => (
                  <button
                    key={meridiem}
                    type="button"
                    aria-label={`Select ${meridiem}`}
                    aria-pressed={stdMeridiem === meridiem}
                    onClick={() => {
                      setStdMeridiem(meridiem);
                      setStdInput((current) => current.trim().replace(/\s*(?:am|pm|a|p)$/i, ''));
                    }}
                    className={`px-2 h-11 rounded-lg text-xs font-bold border shrink-0 cursor-pointer ${
                      stdMeridiem === meridiem
                        ? 'bg-[#0E7C86] text-white border-[#0E7C86]'
                        : 'border-[#CBD5E1] bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-[#2DD4BF] hover:bg-[#E2E8F0] dark:hover:bg-[#334155]'
                    }`}
                  >
                    {meridiem}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-[#0B2A4A] text-white p-3">
              {stdParsed.value ? (
                <>
                  <p className="text-xl font-extrabold text-[#F2A007]">{stdParsed.value.formatted24}</p>
                  <p className="text-xs text-slate-300 capitalize">{sayMilitaryTime(stdParsed.value.minutes)}</p>
                  <p className="text-xs text-slate-300">{stdParsed.value.minutes} minutes after midnight</p>
                </>
              ) : (
                <p className="text-xs text-amber-300">Enter a valid time (e.g. 5:30 PM or 530p)</p>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F6F9FC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155]">
            <label htmlFor="mil-24" className="block text-xs font-bold uppercase tracking-wider text-[#0E7C86] mb-1.5">
              Military (24-Hour) &rarr; 12-Hour Standard
            </label>
            <input
              id="mil-24"
              type="text"
              inputMode="numeric"
              value={milInput}
              onChange={(e) => setMilInput(e.target.value)}
              placeholder="e.g. 1730"
              className="w-full h-11 px-3 rounded-lg border border-[#CBD5E1] bg-white mb-2.5"
            />
            <div className="rounded-lg bg-[#0E7C86] text-white p-3">
              {milParsed.value ? (
                <>
                  <p className="text-xl font-extrabold">{milParsed.value.formatted12}</p>
                  <p className="text-xs text-teal-100 capitalize">{sayMilitaryTime(milParsed.value.minutes)}</p>
                  <p className="text-xs text-teal-100">{milParsed.value.minutes} minutes after midnight</p>
                </>
              ) : (
                <p className="text-xs text-amber-200">Enter 4-digit military time (0000–2359)</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Military time page sections" className="flex flex-wrap gap-3 text-sm font-semibold">
        <a href="#military-hourly-chart" className="text-[#0E7C86] underline">24-hour chart</a>
        <a href="#military-quarter-chart" className="text-[#0E7C86] underline">15-minute chart</a>
        <a href="#military-weekly-timesheet" className="text-[#0E7C86] underline">Weekly timesheet</a>
      </nav>

      <section className="military-chart-print bg-white dark:bg-[#1E293B] rounded-2xl border border-[#CBD5E1] dark:border-[#334155] p-5">
        <div className="flex justify-end mb-3 no-print">
          <button
            type="button"
            onClick={handlePrintChart}
            className="min-h-11 px-4 rounded-lg bg-[#0E7C86] text-white text-sm font-semibold hover:bg-[#0B6972] cursor-pointer"
          >
            Print chart
          </button>
        </div>
        <h2 id="military-hourly-chart" className="scroll-mt-24 text-lg font-bold text-[#0B2A4A] dark:text-white mb-3">
          Complete 24-Hour Military Time Chart (0000 to 2300)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] dark:border-[#334155]">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-white">
              <tr>
                <th className="px-3 py-2 font-semibold border-b border-[#CBD5E1]">Military Time</th>
                <th className="px-3 py-2 font-semibold border-b border-[#CBD5E1]">Standard Time</th>
                <th className="px-3 py-2 font-semibold border-b border-[#CBD5E1]">How to Say It</th>
              </tr>
            </thead>
            <tbody>
              {FULL_24_HOURS.map((row) => (
                <tr key={row.mil} className="border-b border-[#E2E8F0] last:border-b-0">
                  <td className="px-3 py-2 font-mono font-bold text-[#0B2A4A] dark:text-[#2DD4BF]">{row.mil}</td>
                  <td className="px-3 py-2 text-[#1E293B] dark:text-slate-200">{row.std}</td>
                  <td className="px-3 py-2 text-[#475569] dark:text-slate-300 capitalize">{row.spoken}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="military-quarter-chart" className="scroll-mt-24 mt-6 text-lg font-bold text-[#0B2A4A] dark:text-white mb-3">
          Military Time Every 15 Minutes (0000 to 2345)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] dark:border-[#334155]">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-[#EEF3F8] dark:bg-[#0F172A] text-[#0B2A4A] dark:text-white">
              <tr>
                <th className="px-3 py-2 font-semibold border-b border-[#CBD5E1]">Military Time</th>
                <th className="px-3 py-2 font-semibold border-b border-[#CBD5E1]">Standard Time</th>
              </tr>
            </thead>
            <tbody>
              {QUARTER_HOUR_TIMES.map((row) => (
                <tr key={row.military} className="border-b border-[#E2E8F0] last:border-b-0">
                  <td className="px-3 py-1.5 font-mono font-bold text-[#0B2A4A] dark:text-[#2DD4BF]">{row.military}</td>
                  <td className="px-3 py-1.5 text-[#1E293B] dark:text-slate-200">{row.standard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="military-weekly-timesheet" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-[#0B2A4A] dark:text-white mb-2">Weekly Military Time Timesheet</h2>
        <p className="text-sm text-[#475569] dark:text-slate-300 mb-3">Enter 24-hour clock-in and clock-out times to total work hours for the week.</p>
        <TimesheetCalculator preset="military" calculatorId="military" advancedSettingsAlwaysCollapsed />
      </section>
    </div>
  );
}
