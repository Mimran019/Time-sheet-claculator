import test from 'node:test';
import assert from 'node:assert/strict';

// Using tsx/node or importing compiled? Node 26 supports native TypeScript stripping!
import {
  calculateDayShift,
  calculateWeek,
  calculateClockOut,
  convertHoursMinutesToDecimal,
  convertDecimalToHoursMinutes,
} from '../src/lib/calc/engine.ts';

test('QA 1: Normal day 9:00 AM-5:30 PM, break 30 -> 8:00 = 8.00', () => {
  const res = calculateDayShift({
    id: 'mon',
    label: 'Monday',
    clockIn: '9:00 AM',
    clockOut: '5:30 PM',
    breakMinutes: 30,
  });
  assert.equal(res.error, null);
  assert.equal(res.hhmm, '8:00');
  assert.equal(res.decimal, '8.00');
});

test('QA 2: Short lunch day 9:00 AM-5:00 PM, 30-min lunch -> 7:30 = 7.50', () => {
  const res = calculateDayShift({
    id: 'mon',
    label: 'Monday',
    clockIn: '9:00 AM',
    clockOut: '5:00 PM',
    breakMinutes: 30,
  });
  assert.equal(res.hhmm, '7:30');
  assert.equal(res.decimal, '7.50');
});

test('QA 3: Overnight 10:00 PM-6:00 AM, break 0 and break 30', () => {
  const noBreak = calculateDayShift({
    id: 'mon',
    label: 'Monday',
    clockIn: '10:00 PM',
    clockOut: '6:00 AM',
    breakMinutes: 0,
  });
  assert.equal(noBreak.isOvernight, true);
  assert.equal(noBreak.hhmm, '8:00');

  const withBreak = calculateDayShift({
    id: 'mon',
    label: 'Monday',
    clockIn: '10:00 PM',
    clockOut: '6:00 AM',
    breakMinutes: 30,
  });
  assert.equal(withBreak.isOvernight, true);
  assert.equal(withBreak.hhmm, '7:30');
  assert.equal(withBreak.decimal, '7.50');
});

test('QA 4: Simple duration 11 AM-7 PM -> 8:00', () => {
  const res = calculateDayShift({
    id: 'mon',
    label: 'Monday',
    clockIn: '11 AM'.replace(' ', ''),
    clockOut: '7 PM'.replace(' ', ''),
    breakMinutes: 0,
  });
  assert.equal(res.hhmm, '8:00');

  const resWithSpace = calculateDayShift({
    id: 'mon',
    label: 'Monday',
    clockIn: '11 am',
    clockOut: '7 pm',
    breakMinutes: 0,
  });
  assert.equal(resWithSpace.hhmm, '8:00');
});

test('QA 5: 7-minute rounding (15-min nearest)', () => {
  const rDown = calculateDayShift(
    { id: 'd1', label: 'Mon', clockIn: '9:07', clockOut: '17:00', breakMinutes: 0 },
    15
  );
  assert.equal(rDown.hhmm, '8:00');

  const rUp = calculateDayShift(
    { id: 'd2', label: 'Mon', clockIn: '9:08', clockOut: '17:00', breakMinutes: 0 },
    15
  );
  assert.equal(rUp.hhmm, '7:45');
});

test('QA 6: Standard week 5 paid days x 8:00 -> 40:00 = 40.00; overtime 0:00', () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => ({
    id: d,
    label: d,
    clockIn: '9:00 AM',
    clockOut: '5:30 PM',
    breakMinutes: 30,
  }));
  const week = calculateWeek(days, { overtimeMode: 'federal', hourlyRate: 20 });
  assert.equal(week.totalHHMM, '40:00');
  assert.equal(week.totalDecimal, '40.00');
  assert.equal(week.overtime15Minutes, 0);
});

test('QA 7: Overtime pay 8:00-17:30, break 30, 5 days, $20 -> 45:00; OT 5:00; pay $950.00', () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => ({
    id: d,
    label: d,
    clockIn: '8:00',
    clockOut: '17:30',
    breakMinutes: 30,
  }));
  const week = calculateWeek(days, { overtimeMode: 'federal', hourlyRate: 20 });
  assert.equal(week.totalHHMM, '45:00');
  assert.equal(week.overtime15Minutes, 5 * 60);
  assert.equal(week.grossPay.toFixed(2), '950.00');
});

test('QA 8: Biweekly OT Week 1 = 45 h, Week 2 = 35 h -> 80 h total, 5 OT hours in week 1', () => {
  const w1Days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => ({
    id: d,
    label: d,
    clockIn: '8:00',
    clockOut: '17:30',
    breakMinutes: 30,
  }));
  const w2Days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => ({
    id: d,
    label: d,
    clockIn: '9:00',
    clockOut: '16:30',
    breakMinutes: 30,
  }));
  const w1 = calculateWeek(w1Days, { overtimeMode: 'federal' });
  const w2 = calculateWeek(w2Days, { overtimeMode: 'federal' });
  assert.equal(w1.totalPaidMinutes + w2.totalPaidMinutes, 80 * 60);
  assert.equal(w1.overtime15Minutes, 5 * 60);
  assert.equal(w2.overtime15Minutes, 0);
});

test('QA 9: Decimal conversion 7h 45m -> 7.75; reverse 0.40 -> 24 min', () => {
  const d = convertHoursMinutesToDecimal(7, 45);
  assert.equal(d.decimal, '7.75');

  const rev = convertDecimalToHoursMinutes(0.4);
  assert.equal(rev.minutes, 24);
});

test('QA 10: Clock-out reverse Start 9:00 AM, target 8 paid hours, 30-min lunch -> 5:30 PM', () => {
  const res = calculateClockOut('9:00 AM', 8, 30);
  assert.equal(res.clockOut12, '5:30 PM');
  assert.equal(res.isNextDay, false);
});

test('QA 11: Military time 0700-1530, no break / 2200-0600 -> 8:30 / 8:00 overnight', () => {
  const d1 = calculateDayShift({
    id: 'm1',
    label: 'Mon',
    clockIn: '0700',
    clockOut: '1530',
    breakMinutes: 0,
  });
  assert.equal(d1.hhmm, '8:30');

  const d2 = calculateDayShift({
    id: 'm2',
    label: 'Tue',
    clockIn: '2200',
    clockOut: '0600',
    breakMinutes: 0,
  });
  assert.equal(d2.hhmm, '8:00');
  assert.equal(d2.isOvernight, true);
});

test('QA 12: Empty row -> 0:00, no error', () => {
  const res = calculateDayShift({
    id: 'e1',
    label: 'Sat',
    clockIn: '',
    clockOut: '',
    breakMinutes: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.hhmm, '0:00');
});

test('QA 13: Invalid input -> inline error, no NaN/Infinity', () => {
  const missingOut = calculateDayShift({
    id: 'x1',
    label: 'Mon',
    clockIn: '9:00',
    clockOut: '',
    breakMinutes: 0,
  });
  assert.ok(missingOut.error);
  assert.equal(Number.isNaN(missingOut.paidMinutes), false);

  const breakTooLong = calculateDayShift({
    id: 'x2',
    label: 'Mon',
    clockIn: '9:00',
    clockOut: '10:00',
    breakMinutes: 90,
  });
  assert.ok(breakTooLong.error);
  assert.equal(breakTooLong.hhmm, '0:00');
});

test('QA 14: Holiday hours tracked separately and not double-counted in overtime', () => {
  const days = [
    { id: 'd1', label: 'Mon', clockIn: '8:00 AM', clockOut: '4:30 PM', breakMinutes: 30, isHoliday: true },
    { id: 'd2', label: 'Tue', clockIn: '8:00 AM', clockOut: '4:30 PM', breakMinutes: 30 },
    { id: 'd3', label: 'Wed', clockIn: '8:00 AM', clockOut: '4:30 PM', breakMinutes: 30 },
    { id: 'd4', label: 'Thu', clockIn: '8:00 AM', clockOut: '4:30 PM', breakMinutes: 30 },
    { id: 'd5', label: 'Fri', clockIn: '8:00 AM', clockOut: '4:30 PM', breakMinutes: 30 },
    { id: 'd6', label: 'Sat', clockIn: '8:00 AM', clockOut: '12:00 PM', breakMinutes: 0 },
  ];
  const week = calculateWeek(days, { hourlyRate: 20, holidayMultiplier: 1.5 });
  assert.equal(week.holidayMinutes, 8 * 60);
  assert.equal(week.regularMinutes, 36 * 60);
  assert.equal(week.overtime15Minutes, 0);
  assert.equal(week.holidayPay, 240);
});

test('QA 15: Unrealistic day without AM/PM (>=16h) excluded until confirmed', () => {
  const week = calculateWeek([
    { id: 'd1', label: 'Mon', clockIn: '9:00', clockOut: '5:00', breakMinutes: 0 },
  ]);
  assert.equal(week.days[0].needsAmPmConfirm, true);
  assert.equal(week.totalPaidMinutes, 0);
});

test('Lunch plus other breaks subtracts both intervals', () => {
  const result = calculateDayShift({
    id: 'breaks',
    label: 'Monday',
    clockIn: '9:00 AM',
    clockOut: '5:30 PM',
    breakMinutes: 0,
    lunchOut: '12:00 PM',
    lunchIn: '12:30 PM',
    otherBreakMinutes: 15,
  });
  assert.equal(result.hhmm, '7:45');
  assert.equal(result.breakMinutes, 45);
});

test('Multiple break periods are summed and paid PTO does not count toward overtime', () => {
  const day = calculateDayShift({
    id: 'multiple-breaks',
    label: 'Monday',
    clockIn: '9:00 AM',
    clockOut: '5:30 PM',
    breakMinutes: 0,
    breakPeriods: [
      { outTime: '10:00 AM', inTime: '10:15 AM' },
      { outTime: '12:00 PM', inTime: '12:30 PM' },
    ],
  });
  assert.equal(day.hhmm, '7:45');

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((label) => ({
    id: label,
    label,
    clockIn: '8:00 AM',
    clockOut: '5:30 PM',
    breakMinutes: 30,
  }));
  const week = calculateWeek(days, { hourlyRate: 20, ptoMinutes: 8 * 60 });
  assert.equal(week.totalHHMM, '53:00');
  assert.equal(week.ptoMinutes, 8 * 60);
  assert.equal(week.regularMinutes, 48 * 60);
  assert.equal(week.overtime15Minutes, 5 * 60);
  assert.equal(week.grossPay.toFixed(2), '1110.00');
});
