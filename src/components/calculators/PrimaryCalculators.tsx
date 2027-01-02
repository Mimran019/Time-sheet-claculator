'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  calculateDayShift,
  DayInput,
  formatMinutes12,
  formatMinutes24,
  formatMinutesHHMM,
  parseTimeInput,
} from '@/lib/calc/engine';
import { TimesheetCalculator } from './TimesheetCalculator';

type OvertimeMode = 'weekly' | 'known' | 'clock';
type RulePreset = 'federal' | 'california' | 'alaska' | 'nevada' | 'colorado';
type Currency = '$' | '€' | '£';
type OvertimeForm = {
  mode: OvertimeMode;
  rule: RulePreset;
  threshold: string;
  multiplier: string;
  secondThreshold: string;
  secondMultiplier: string;
  rateType: 'hourly' | 'salary';
  rate: string;
  salaryPeriod: 'weekly' | 'biweekly' | 'monthly' | 'annual';
  regularHoursPerWeek: string;
  currency: Currency;
  payPeriod: 'weekly' | 'monthly' | 'annual';
  weeklyHours: string;
  knownRegular: string;
  knownOvertime: string;
  knownDouble: string;
  bonus: string;
  shiftDifferential: string;
  days: DayInput[];
};

const initialOvertimeForm: OvertimeForm = {
  mode: 'weekly',
  rule: 'federal',
  threshold: '40',
  multiplier: '1.5',
  secondThreshold: '60',
  secondMultiplier: '2',
  rateType: 'hourly',
  rate: '20',
  salaryPeriod: 'annual',
  regularHoursPerWeek: '40',
  currency: '$',
  payPeriod: 'weekly',
  weeklyHours: '45',
  knownRegular: '40',
  knownOvertime: '5',
  knownDouble: '0',
  bonus: '0',
  shiftDifferential: '0',
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((label, index) => ({
    id: `ot-${index}`,
    label,
    clockIn: '',
    clockOut: '',
    breakMinutes: 0,
  })),
};

const ruleInfo: Record<RulePreset, { label: string; daily: string; href: string }> = {
  federal: { label: 'Federal', daily: 'Overtime after 40 hours in a workweek', href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay' },
  california: { label: 'California', daily: 'Daily overtime after 8 hours; double time after 12 hours and special seventh-day rules', href: 'https://www.dir.ca.gov/dlse/faq_overtime.htm' },
  alaska: { label: 'Alaska', daily: 'Daily overtime generally applies after 8 hours, subject to statutory exceptions', href: 'https://labor.alaska.gov/lss/whact.htm' },
  nevada: { label: 'Nevada', daily: 'Daily overtime may apply after 8 hours for qualifying employees, as well as weekly overtime', href: 'https://labor.nv.gov/About/Forms/FORMS_FOR_EMPLOYERS/' },
  colorado: { label: 'Colorado', daily: 'Overtime generally applies after 12 hours in a workday or 40 hours in a workweek', href: 'https://cdle.colorado.gov/dlss-home-page/wage-and-hour-law/overtime' },
};

function safeNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function getOvertimeBuckets(
  mode: OvertimeMode,
  rule: RulePreset,
  threshold: number,
  secondThreshold: number,
  days: DayInput[],
  known: { regular: number; overtime: number; double: number },
  weeklyHours: number
) {
  if (mode === 'known') return known;
  if (mode === 'weekly') {
    const regular = Math.min(weeklyHours, threshold);
    const overtime = Math.max(0, Math.min(weeklyHours, secondThreshold) - threshold);
    const double = Math.max(0, weeklyHours - secondThreshold);
    return { regular, overtime, double };
  }

  const dayHours = days.map((day) => {
    const result = calculateDayShift(day);
    return result.error || result.needsAmPmConfirm ? 0 : result.paidMinutes / 60;
  });
  const total = dayHours.reduce((sum, hours) => sum + hours, 0);
  if (rule === 'california') {
    let regular = 0;
    let overtime = 0;
    let double = 0;
    dayHours.forEach((hours, index) => {
      const isSeventhDay = index === 6 && hours > 0;
      const dayRegular = isSeventhDay ? 0 : Math.min(hours, 8);
      const dayOvertime = isSeventhDay
        ? Math.min(hours, 8)
        : Math.max(0, Math.min(hours, 12) - 8);
      const dayDouble = isSeventhDay
        ? Math.max(0, hours - 8)
        : Math.max(0, hours - 12);
      regular += dayRegular;
      overtime += dayOvertime;
      double += dayDouble;
    });
    const weeklyRegularExcess = Math.max(0, regular - threshold);
    regular -= weeklyRegularExcess;
    overtime += weeklyRegularExcess;
    return { regular, overtime, double };
  }

  const dailyThreshold = rule === 'alaska' || rule === 'nevada' ? 8 : rule === 'colorado' ? 12 : Infinity;
  const dailyOvertime = dayHours.reduce((sum, hours) => sum + Math.max(0, hours - dailyThreshold), 0);
  const overtime = Math.max(dailyOvertime, Math.max(0, total - threshold));
  const regular = Math.max(0, total - overtime);
  return { regular, overtime, double: 0 };
}

export function OvertimeCalculator() {
  const [form, setForm] = useState<OvertimeForm>(initialOvertimeForm);
  const [ready, setReady] = useState(false);
  const [persistenceError, setPersistenceError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tsc_overtime_v2');
      if (saved) setForm({ ...initialOvertimeForm, ...JSON.parse(saved) as Partial<OvertimeForm> });
      setReady(true);
    } catch {
      setPersistenceError(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem('tsc_overtime_v2', JSON.stringify(form));
      setPersistenceError(false);
    } catch {
      setPersistenceError(true);
    }
  }, [form, ready]);

  const update = <K extends keyof OvertimeForm>(key: K, value: OvertimeForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };
  const rateValue = safeNumber(form.rate);
  const regularHoursPerWeek = Math.max(1, safeNumber(form.regularHoursPerWeek));
  const weeklySalary = form.salaryPeriod === 'weekly'
    ? rateValue
    : form.salaryPeriod === 'biweekly'
      ? rateValue / 2
      : form.salaryPeriod === 'monthly'
        ? rateValue * 12 / 52
        : rateValue / 52;
  const hourlyRate = form.rateType === 'salary' ? weeklySalary / regularHoursPerWeek : rateValue;
  const threshold = Math.max(0, safeNumber(form.threshold));
  const multiplier = Math.max(1, safeNumber(form.multiplier));
  const secondThreshold = Math.max(threshold, safeNumber(form.secondThreshold));
  const secondMultiplier = Math.max(1, safeNumber(form.secondMultiplier));
  const known = {
    regular: safeNumber(form.knownRegular),
    overtime: safeNumber(form.knownOvertime),
    double: safeNumber(form.knownDouble),
  };
  const weeklyHours = safeNumber(form.weeklyHours);
  const buckets = useMemo(
    () => getOvertimeBuckets(form.mode, form.rule, threshold, secondThreshold, form.days, known, weeklyHours),
    [form.mode, form.rule, threshold, secondThreshold, form.days, known.regular, known.overtime, known.double, weeklyHours]
  );
  const totalHours = buckets.regular + buckets.overtime + buckets.double;
  const bonusAndDifferential = safeNumber(form.bonus) + safeNumber(form.shiftDifferential);
  const effectiveRate = totalHours > 0 ? hourlyRate + bonusAndDifferential / totalHours : hourlyRate;
  const overtimePremium = effectiveRate * ((multiplier - 1) * buckets.overtime + (secondMultiplier - 1) * buckets.double);
  const grossWeekly = hourlyRate * totalHours + bonusAndDifferential + overtimePremium;
  const displayedPay = form.payPeriod === 'weekly'
    ? grossWeekly
    : form.payPeriod === 'monthly'
      ? grossWeekly * 52 / 12
      : grossWeekly * 52;
  const formHasInvalidRate = form.rate.trim() !== '' && (!Number.isFinite(Number(form.rate)) || Number(form.rate) < 0);

  const clear = () => {
    setForm(initialOvertimeForm);
    try {
      localStorage.removeItem('tsc_overtime_v2');
      setPersistenceError(false);
    } catch {
      setPersistenceError(true);
    }
  };
  const updateDay = (index: number, patch: Partial<DayInput>) => {
    update('days', form.days.map((day, i) => i === index ? { ...day, ...patch } : day));
  };
  const setRule = (rule: RulePreset) => {
    update('rule', rule);
    update('threshold', rule === 'california' ? '40' : '40');
    update('multiplier', '1.5');
  };
  const fieldClass = 'w-full min-w-0 h-11 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[#0F172A]';
  const labelClass = 'mb-1 block text-xs font-semibold text-[#334155] dark:text-slate-200';
  const activeTabClass = 'min-h-11 rounded-lg px-3 text-sm font-semibold bg-[#0E7C86] text-white';
  const inactiveTabClass = 'min-h-11 rounded-lg px-3 text-sm font-semibold border border-[#CBD5E1] bg-white dark:bg-[#162033] text-[#0B2A4A] dark:text-white';

  return (
    <section aria-label="Overtime Pay Calculator" className="space-y-5">
      <div className="rounded-2xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] p-4 sm:p-6 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p role="status" className={persistenceError ? 'text-red-700 dark:text-red-300' : 'text-[#475569] dark:text-slate-300'}>
            {persistenceError ? 'Could not save or restore this calculator in your browser.' : ready ? 'Saved in your browser' : 'Loading saved entries...'}
          </p>
          <button type="button" onClick={clear} className="min-h-10 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 text-xs font-semibold text-[#B91C1C]">Clear</button>
        </div>
        <div role="tablist" aria-label="Overtime calculation method" className="mb-4 flex flex-wrap gap-2">
          {([
            ['weekly', 'Weekly hours + rate'],
            ['known', 'Known regular / OT hours'],
            ['clock', 'Clock times by day'],
          ] as const).map(([mode, label]) => (
            <button key={mode} type="button" role="tab" aria-selected={form.mode === mode} onClick={() => update('mode', mode)} className={form.mode === mode ? activeTabClass : inactiveTabClass}>{label}</button>
          ))}
        </div>

        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="ot-rule" className={labelClass}>State rule preset</label>
            <select id="ot-rule" value={form.rule} onChange={(e) => setRule(e.target.value as RulePreset)} className={fieldClass}>
              {Object.entries(ruleInfo).map(([key, info]) => <option key={key} value={key}>{info.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="ot-threshold" className={labelClass}>Weekly OT threshold (hours)</label>
            <input id="ot-threshold" type="number" min="0" value={form.threshold} onChange={(e) => update('threshold', e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="ot-multiplier" className={labelClass}>First overtime multiplier</label>
            <input id="ot-multiplier" type="number" min="1" step="0.1" value={form.multiplier} onChange={(e) => update('multiplier', e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="ot-second-threshold" className={labelClass}>Second-tier threshold (hours)</label>
            <input id="ot-second-threshold" type="number" min="0" value={form.secondThreshold} onChange={(e) => update('secondThreshold', e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="ot-second-multiplier" className={labelClass}>Second-tier multiplier</label>
            <input id="ot-second-multiplier" type="number" min="1" step="0.1" value={form.secondMultiplier} onChange={(e) => update('secondMultiplier', e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="ot-currency" className={labelClass}>Currency</label>
            <select id="ot-currency" value={form.currency} onChange={(e) => update('currency', e.target.value as Currency)} className={fieldClass}>
              <option value="$">US Dollar ($)</option><option value="€">Euro (€)</option><option value="£">Pound (£)</option>
            </select>
          </div>
          <div>
            <label htmlFor="ot-pay-period" className={labelClass}>Pay-period output</label>
            <select id="ot-pay-period" value={form.payPeriod} onChange={(e) => update('payPeriod', e.target.value as OvertimeForm['payPeriod'])} className={fieldClass}>
              <option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="annual">Annual</option>
            </select>
          </div>
          <div>
            <label htmlFor="ot-rate-type" className={labelClass}>Pay basis</label>
            <select id="ot-rate-type" value={form.rateType} onChange={(e) => update('rateType', e.target.value as OvertimeForm['rateType'])} className={fieldClass}>
              <option value="hourly">Hourly rate</option><option value="salary">Salary converted to hourly</option>
            </select>
          </div>
          <div>
            <label htmlFor="ot-rate" className={labelClass}>{form.rateType === 'salary' ? `Salary (${form.salaryPeriod})` : 'Hourly rate'}</label>
            <input id="ot-rate" type="number" min="0" step="0.01" value={form.rate} onChange={(e) => update('rate', e.target.value)} className={fieldClass} />
            {formHasInvalidRate && <p role="alert" className="mt-1 text-xs text-red-700">Enter a valid non-negative amount.</p>}
          </div>
          {form.rateType === 'salary' && (
            <>
              <div>
                <label htmlFor="ot-salary-period" className={labelClass}>Salary period</label>
                <select id="ot-salary-period" value={form.salaryPeriod} onChange={(e) => update('salaryPeriod', e.target.value as OvertimeForm['salaryPeriod'])} className={fieldClass}>
                  <option value="weekly">Weekly</option><option value="biweekly">Biweekly</option><option value="monthly">Monthly</option><option value="annual">Annual</option>
                </select>
              </div>
              <div>
                <label htmlFor="ot-regular-hours" className={labelClass}>Regular hours per week</label>
                <input id="ot-regular-hours" type="number" min="1" value={form.regularHoursPerWeek} onChange={(e) => update('regularHoursPerWeek', e.target.value)} className={fieldClass} />
              </div>
            </>
          )}
          <div>
            <label htmlFor="ot-bonus" className={labelClass}>Bonus for this period</label>
            <input id="ot-bonus" type="number" min="0" step="0.01" value={form.bonus} onChange={(e) => update('bonus', e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="ot-differential" className={labelClass}>Shift differential</label>
            <input id="ot-differential" type="number" min="0" step="0.01" value={form.shiftDifferential} onChange={(e) => update('shiftDifferential', e.target.value)} className={fieldClass} />
          </div>
        </div>

        {form.mode === 'weekly' && (
          <div className="mb-4 max-w-sm">
            <label htmlFor="ot-weekly-hours" className={labelClass}>Total hours this week</label>
            <input id="ot-weekly-hours" type="number" min="0" step="0.25" value={form.weeklyHours} onChange={(e) => update('weeklyHours', e.target.value)} className={fieldClass} />
          </div>
        )}
        {form.mode === 'known' && (
          <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {([
              ['knownRegular', 'Regular hours'],
              ['knownOvertime', 'Overtime hours'],
              ['knownDouble', 'Double-time hours'],
            ] as const).map(([key, label]) => (
              <div key={key}><label htmlFor={`ot-${key}`} className={labelClass}>{label}</label><input id={`ot-${key}`} type="number" min="0" step="0.25" value={form[key]} onChange={(e) => update(key, e.target.value)} className={fieldClass} /></div>
            ))}
          </div>
        )}
        {form.mode === 'clock' && (
          <div className="mb-4 space-y-2">
            {form.days.map((day, index) => {
              const result = calculateDayShift(day);
              return (
                <div key={day.id} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-2 items-end rounded-lg border border-[#E2E8F0] dark:border-[#334155] p-3">
                  <span className="text-sm font-bold text-[#0B2A4A] dark:text-white">{day.label}</span>
                  <label className={labelClass}>Clock in<input aria-label={`${day.label} clock in`} value={day.clockIn} onChange={(e) => updateDay(index, { clockIn: e.target.value })} placeholder="9:00 AM" className={fieldClass} /></label>
                  <label className={labelClass}>Clock out<input aria-label={`${day.label} clock out`} value={day.clockOut} onChange={(e) => updateDay(index, { clockOut: e.target.value })} placeholder="5:30 PM" className={fieldClass} /></label>
                  <label className={labelClass}>Break min<input aria-label={`${day.label} break minutes`} type="number" min="0" value={String(day.breakMinutes ?? 0)} onChange={(e) => updateDay(index, { breakMinutes: e.target.value })} className={fieldClass} /></label>
                  <span aria-live="polite" className="pb-3 text-sm font-bold text-[#0E7C86]">{result.error ? 'Invalid' : result.hhmm}</span>
                </div>
              );
            })}
            <p className="text-xs text-[#475569] dark:text-slate-300">Unpaid gaps between separate work periods are not included. California, Alaska, Nevada, and Colorado may also have daily overtime rules.</p>
          </div>
        )}

        <div aria-live="polite" className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-[#0B2A4A] p-4 text-white">
          <div><p className="text-xs text-slate-300">Regular hours</p><p className="text-xl font-bold">{buckets.regular.toFixed(2)}</p></div>
          <div><p className="text-xs text-slate-300">Overtime hours</p><p className="text-xl font-bold">{buckets.overtime.toFixed(2)}</p></div>
          <div><p className="text-xs text-slate-300">Double-time hours</p><p className="text-xl font-bold">{buckets.double.toFixed(2)}</p></div>
          <div><p className="text-xs text-slate-300">Effective hourly rate</p><p className="text-xl font-bold">{form.currency}{effectiveRate.toFixed(2)}</p></div>
        </div>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-[#CBD5E1] dark:border-[#475569] p-4">
          <div><p className="text-xs text-[#475569] dark:text-slate-300">Estimated {form.payPeriod} pay</p><p className="text-xl font-bold text-[#0B2A4A] dark:text-white">{form.currency}{displayedPay.toFixed(2)}</p></div>
          <div><p className="text-xs text-[#475569] dark:text-slate-300">Overtime premium earned</p><p className="text-xl font-bold text-[#0E7C86]">{form.currency}{overtimePremium.toFixed(2)}</p></div>
          <div><p className="text-xs text-[#475569] dark:text-slate-300">Weekly / monthly / annual</p><p className="text-sm font-semibold text-[#0B2A4A] dark:text-white">{form.currency}{grossWeekly.toFixed(2)} / {form.currency}{(grossWeekly * 52 / 12).toFixed(2)} / {form.currency}{(grossWeekly * 52).toFixed(2)}</p></div>
        </div>
        <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">The bonus and shift differential are included in an estimated regular rate; the overtime premium is shown separately. This estimate does not determine employee eligibility or replace payroll/legal advice.</p>
      </div>

      <section className="rounded-2xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] p-4 sm:p-6">
        <h2 className="text-xl font-bold text-[#0B2A4A] dark:text-white">Exempt vs. Non-Exempt Employees</h2>
        <p className="mt-2 text-sm text-[#475569] dark:text-slate-300">The FLSA generally requires overtime for covered non-exempt employees after 40 hours in a workweek. Exempt status depends on applicable duties and salary tests, not job title alone. State rules can provide additional protections.</p>
        <a className="mt-2 inline-block text-sm font-semibold text-[#0E7C86] underline" href="https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime">US Department of Labor: Fact Sheet #23 — Overtime Pay</a>
        <h3 className="mt-5 text-lg font-bold text-[#0B2A4A] dark:text-white">Overtime Rate Chart</h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-[#EEF3F8] dark:bg-[#0F172A]"><th className="p-2">Base rate</th><th className="p-2">1.5x rate</th><th className="p-2">2x rate</th><th className="p-2">45-hour week pay</th></tr></thead>
            <tbody>{[15, 20, 25, 30].map((rate) => <tr key={rate} className="border-b border-[#E2E8F0] dark:border-[#334155]"><td className="p-2">{form.currency}{rate.toFixed(2)}</td><td className="p-2">{form.currency}{(rate * 1.5).toFixed(2)}</td><td className="p-2">{form.currency}{(rate * 2).toFixed(2)}</td><td className="p-2">{form.currency}{(rate * 40 + rate * 1.5 * 5).toFixed(2)}</td></tr>)}</tbody>
          </table>
        </div>
        <h3 className="mt-5 text-lg font-bold text-[#0B2A4A] dark:text-white">State Rules at a Glance</h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-[#EEF3F8] dark:bg-[#0F172A]"><th className="p-2">Rule preset</th><th className="p-2">General threshold</th><th className="p-2">Official source</th></tr></thead>
            <tbody>{Object.entries(ruleInfo).map(([key, info]) => <tr key={key} className="border-b border-[#E2E8F0] dark:border-[#334155]"><td className="p-2">{info.label}</td><td className="p-2">{info.daily}</td><td className="p-2"><a className="text-[#0E7C86] underline" href={info.href} target="_blank" rel="noreferrer">Source</a></td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#475569] dark:text-slate-300">State rules have exceptions and can change. Confirm the rule that applies to the employee and workweek before using an estimate for payroll.</p>
      </section>
    </section>
  );
}

type Punch = { id: string; clockIn: string; clockOut: string; breakMinutes: string };
type PunchForm = { mode: 'single' | 'pairs'; punches: Punch[]; increment: 'none' | '5' | '6' | '15'; direction: 'nearest' | 'up' | 'down'; use24Hour: boolean };
const initialPunchForm: PunchForm = {
  mode: 'single',
  punches: [{ id: 'punch-1', clockIn: '9:00 AM', clockOut: '5:00 PM', breakMinutes: '30' }],
  increment: '15',
  direction: 'nearest',
  use24Hour: false,
};

function roundPunch(minutes: number, increment: number, direction: PunchForm['direction']): number {
  const quotient = minutes / increment;
  if (direction === 'up') return Math.ceil(quotient) * increment;
  if (direction === 'down') return Math.floor(quotient) * increment;
  return Math.round(quotient) * increment;
}

function punchDurations(punch: Punch, increment: number, direction: PunchForm['direction']) {
  const result = calculateDayShift({
    id: punch.id,
    label: punch.id,
    clockIn: punch.clockIn,
    clockOut: punch.clockOut,
    breakMinutes: punch.breakMinutes,
  });
  const start = parseTimeInput(punch.clockIn);
  const end = parseTimeInput(punch.clockOut);
  if (result.error || result.needsAmPmConfirm || !start.value || !end.value) {
    return { result, rounded: 0, inChange: 0, outChange: 0 };
  }
  if (increment <= 0) return { result, rounded: result.paidMinutes, inChange: 0, outChange: 0 };
  let endMinutes = end.value.minutes;
  if (endMinutes < start.value.minutes) endMinutes += 1440;
  const roundedStart = roundPunch(start.value.minutes, increment, direction);
  const roundedEnd = roundPunch(endMinutes, increment, direction);
  const breakMinutes = Math.max(0, safeNumber(punch.breakMinutes));
  return {
    result,
    rounded: Math.max(0, roundedEnd - roundedStart - breakMinutes),
    inChange: roundedStart - start.value.minutes,
    outChange: roundedEnd - endMinutes,
  };
}

export function TimeClockSuite() {
  const [form, setForm] = useState<PunchForm>(initialPunchForm);
  const [ready, setReady] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(() => {
    try {
      if (window.location.hash.startsWith('#clock=')) {
        const shared = JSON.parse(decodeURIComponent(atob(window.location.hash.slice(7))));
        setForm({ ...initialPunchForm, ...shared as Partial<PunchForm> });
        setReady(true);
        return;
      }
      const saved = localStorage.getItem('tsc_timeclock_punch_v1');
      if (saved) setForm({ ...initialPunchForm, ...JSON.parse(saved) as Partial<PunchForm> });
      setReady(true);
    } catch {
      setSaveError(true);
    }
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem('tsc_timeclock_punch_v1', JSON.stringify(form));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [form, ready]);

  const increment = Number(form.increment);
  const results = useMemo(() => form.punches.map((punch) => punchDurations(punch, increment, form.direction)), [form.punches, increment, form.direction]);
  const exactMinutes = results.reduce((sum, item) => sum + item.result.paidMinutes, 0);
  const roundedMinutes = results.reduce((sum, item) => sum + item.rounded, 0);
  const updatePunch = (index: number, patch: Partial<Punch>) => setForm((current) => ({
    ...current,
    punches: current.punches.map((punch, i) => i === index ? { ...punch, ...patch } : punch),
  }));
  const nowText = () => {
    const now = new Date();
    return form.use24Hour
      ? formatMinutes24(now.getHours() * 60 + now.getMinutes())
      : formatMinutes12(now.getHours() * 60 + now.getMinutes());
  };
  const share = async () => {
    const value = btoa(encodeURIComponent(JSON.stringify({ mode: form.mode, punches: form.punches, increment: form.increment, direction: form.direction })));
    const url = `${window.location.origin}${window.location.pathname}#clock=${value}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Share link copied. Only punch times are encoded in the URL fragment.');
    } catch {
      window.location.hash = `clock=${value}`;
      setStatus('Share link added to the address bar.');
    }
  };
  const email = () => {
    const body = `Exact time: ${formatMinutesHHMM(exactMinutes)}\\nRounded time: ${formatMinutesHHMM(roundedMinutes)}\\nRounding difference: ${formatMinutesHHMM(Math.abs(roundedMinutes - exactMinutes))}`;
    window.location.href = `mailto:?subject=${encodeURIComponent('Time Clock Results')}&body=${encodeURIComponent(body)}`;
  };
  const clear = () => {
    setForm(initialPunchForm);
    setStatus('Calculator cleared.');
    try {
      localStorage.removeItem('tsc_timeclock_punch_v1');
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  };
  const fieldClass = 'w-full min-w-0 h-11 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[#0F172A]';
  const labelClass = 'mb-1 block text-xs font-semibold text-[#334155] dark:text-slate-200';

  return (
    <div className="space-y-5">
      <section aria-label="Single shift time clock calculator" className="rounded-2xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] p-4 sm:p-6 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p role="status" className={saveError ? 'text-red-700 dark:text-red-300' : 'text-[#475569] dark:text-slate-300'}>{saveError ? 'Could not save this calculator in your browser.' : ready ? 'Saved in your browser' : 'Loading saved entries...'}</p>
          <button type="button" onClick={clear} className="min-h-10 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 text-xs font-semibold text-[#B91C1C]">Clear</button>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          <button type="button" aria-pressed={form.mode === 'single'} onClick={() => setForm((current) => ({ ...current, mode: 'single' }))} className={`min-h-10 rounded-lg px-3 text-sm font-semibold ${form.mode === 'single' ? 'bg-[#0E7C86] text-white' : 'border border-[#CBD5E1] text-[#0B2A4A] dark:text-white'}`}>Single shift</button>
          <button type="button" aria-pressed={form.mode === 'pairs'} onClick={() => setForm((current) => ({ ...current, mode: 'pairs' }))} className={`min-h-10 rounded-lg px-3 text-sm font-semibold ${form.mode === 'pairs' ? 'bg-[#0E7C86] text-white' : 'border border-[#CBD5E1] text-[#0B2A4A] dark:text-white'}`}>Punch pairs</button>
          <button type="button" aria-pressed={form.use24Hour} onClick={() => setForm((current) => ({ ...current, use24Hour: !current.use24Hour }))} className="min-h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm font-semibold text-[#0B2A4A] dark:text-white">{form.use24Hour ? 'Use 12-hour time' : 'Use 24-hour time'}</button>
        </div>
        {form.punches.map((punch, index) => {
          const item = results[index];
          return (
            <div key={punch.id} className="mb-3 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] p-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
                <label className={labelClass}>Clock In
                  <span className="mt-1 flex gap-1">
                    <input value={punch.clockIn} onChange={(e) => updatePunch(index, { clockIn: e.target.value })} placeholder={form.use24Hour ? '0700' : '9:00 AM'} className={fieldClass} />
                    <button type="button" onClick={() => updatePunch(index, { clockIn: nowText() })} className="min-h-11 rounded-lg bg-[#E6F4F5] px-3 font-semibold text-[#0E7C86]">Now</button>
                  </span>
                </label>
                <label className={labelClass}>Clock Out
                  <span className="mt-1 flex gap-1">
                    <input value={punch.clockOut} onChange={(e) => updatePunch(index, { clockOut: e.target.value })} placeholder={form.use24Hour ? '1700' : '5:00 PM'} className={fieldClass} />
                    <button type="button" onClick={() => updatePunch(index, { clockOut: nowText() })} className="min-h-11 rounded-lg bg-[#E6F4F5] px-3 font-semibold text-[#0E7C86]">Now</button>
                  </span>
                </label>
                <label className={labelClass}>Unpaid break (minutes)
                  <input type="number" min="0" value={punch.breakMinutes} onChange={(e) => updatePunch(index, { breakMinutes: e.target.value })} className={`${fieldClass} mt-1`} />
                </label>
                <div className="text-sm font-semibold text-[#0E7C86]">
                  {item.result.error ? <span role="alert" className="text-red-700">{item.result.error}</span> : item.result.needsAmPmConfirm ? <span role="alert" className="text-amber-700">Confirm AM/PM in the input.</span> : `Exact: ${item.result.hhmm}`}
                  {form.mode === 'pairs' && <button type="button" onClick={() => setForm((current) => ({ ...current, punches: current.punches.filter((_, i) => i !== index) }))} className="ml-3 text-xs text-red-700 underline">Remove pair</button>}
                </div>
              </div>
              {form.mode === 'pairs' && <p className="mt-2 text-xs text-[#475569] dark:text-slate-300">Time between punch pairs is unpaid. Enter each separate work period as its own pair.</p>}
              {form.mode === 'pairs' && item.result.error === null && !item.result.needsAmPmConfirm && (
                <p className="mt-1 text-xs text-[#475569] dark:text-slate-300">Punch effect: clock-in {item.inChange > 0 ? '+' : ''}{item.inChange} min; clock-out {item.outChange > 0 ? '+' : ''}{item.outChange} min.</p>
              )}
            </div>
          );
        })}
        {form.mode === 'pairs' && (
          <button type="button" onClick={() => setForm((current) => ({ ...current, punches: [...current.punches, { id: `punch-${Date.now()}`, clockIn: '', clockOut: '', breakMinutes: '0' }] }))} className="min-h-10 rounded-lg border border-[#CBD5E1] px-3 text-sm font-semibold text-[#0B2A4A] dark:text-white">+ Add punch pair</button>
        )}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div><label htmlFor="clock-round-increment" className={labelClass}>Rounding interval</label><select id="clock-round-increment" value={form.increment} onChange={(e) => setForm((current) => ({ ...current, increment: e.target.value as PunchForm['increment'] }))} className={fieldClass}><option value="none">Exact minutes</option><option value="5">5 minutes</option><option value="6">6 minutes</option><option value="15">15 minutes</option></select></div>
          <div><label htmlFor="clock-round-direction" className={labelClass}>Rounding direction</label><select id="clock-round-direction" value={form.direction} onChange={(e) => setForm((current) => ({ ...current, direction: e.target.value as PunchForm['direction'] }))} className={fieldClass}><option value="nearest">Nearest</option><option value="up">Always up</option><option value="down">Always down</option></select></div>
          <div className="flex items-end gap-2"><button type="button" onClick={email} className="min-h-11 rounded-lg bg-[#EEF3F8] px-3 text-sm font-semibold text-[#0B2A4A]">Email Results</button><button type="button" onClick={share} className="min-h-11 rounded-lg bg-[#EEF3F8] px-3 text-sm font-semibold text-[#0B2A4A]">Share Link</button></div>
        </div>
        <div aria-live="polite" className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-[#0B2A4A] p-4 text-white">
          <div><p className="text-xs text-slate-300">Exact hours</p><p className="text-2xl font-extrabold">{formatMinutesHHMM(exactMinutes)}</p></div>
          <div><p className="text-xs text-slate-300">Rounded hours</p><p className="text-2xl font-extrabold">{formatMinutesHHMM(roundedMinutes)}</p></div>
          <div><p className="text-xs text-slate-300">Rounding difference</p><p className="text-2xl font-extrabold">{roundedMinutes > exactMinutes ? '+' : roundedMinutes < exactMinutes ? '−' : ''}{formatMinutesHHMM(Math.abs(roundedMinutes - exactMinutes))}</p></div>
        </div>
        {status && <p role="status" className="mt-2 text-xs text-[#0E7C86]">{status}</p>}
      </section>

      <TimesheetCalculator preset="timeclock" calculatorId="timeclock" advancedSettingsAlwaysCollapsed />

      <section className="rounded-2xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] p-4 sm:p-6">
        <h2 className="text-xl font-bold text-[#0B2A4A] dark:text-white">Single-Punch Rounding Grid</h2>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">Example punch: 9:07. Each punch is rounded independently.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm"><thead><tr className="bg-[#EEF3F8] dark:bg-[#0F172A]"><th className="p-2">Interval</th><th className="p-2">Nearest</th><th className="p-2">Up</th><th className="p-2">Down</th></tr></thead>
            <tbody>{[5, 6, 15].map((unit) => <tr key={unit} className="border-b border-[#E2E8F0] dark:border-[#334155]"><td className="p-2">{unit} minutes</td>{(['nearest', 'up', 'down'] as const).map((direction) => {
              const rounded = roundPunch(9 * 60 + 7, unit, direction);
              const display = `${String(Math.floor(rounded / 60) % 12 || 12)}:${String(rounded % 60).padStart(2, '0')} ${Math.floor(rounded / 60) % 24 < 12 ? 'AM' : 'PM'}`;
              return <td key={direction} className="p-2">{display}</td>;
            })}</tr>)}</tbody>
          </table>
        </div>
        <h2 className="mt-5 text-xl font-bold text-[#0B2A4A] dark:text-white">Quarter-Hour 7-Minute Rule Chart</h2>
        <p className="mt-1 text-sm text-[#475569] dark:text-slate-300">For nearest-quarter rounding, 1–7 minutes past the quarter rounds down and 8–14 minutes rounds up.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm"><thead><tr className="bg-[#EEF3F8] dark:bg-[#0F172A]"><th className="p-2">Minutes past quarter</th><th className="p-2">Nearest quarter result</th></tr></thead>
            <tbody>{Array.from({ length: 14 }, (_, index) => index + 1).map((minute) => <tr key={minute} className="border-b border-[#E2E8F0] dark:border-[#334155]"><td className="p-2">{minute} min</td><td className="p-2">{minute <= 7 ? 'Round down' : 'Round up'}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
