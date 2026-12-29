import fs from 'node:fs';
import path from 'node:path';
import * as XLSX from 'xlsx';

const outDir = path.join(process.cwd(), 'public', 'downloads');
fs.mkdirSync(outDir, { recursive: true });

const wb = XLSX.utils.book_new();

// Weekly Timesheet with working Excel & Google Sheets compatible formulas
const rows = [
  ['TimeSheet Calculator — Weekly Timesheet Template (timesheetcalculator.site)'],
  ['Employee Name:', '', 'Hourly Rate ($):', 20, 'OT Multiplier:', 1.5],
  [],
  ['Day', 'Clock In', 'Clock Out', 'Unpaid Break (min)', 'Paid Hours (Decimal)', 'Regular Hours', 'Overtime Hours'],
  ['Monday', 9 / 24, 17.5 / 24, 30, { f: 'MAX(0,MOD(C5-B5,1)*24-(D5/60))' }, { f: 'E5' }, 0],
  ['Tuesday', 9 / 24, 18 / 24, 30, { f: 'MAX(0,MOD(C6-B6,1)*24-(D6/60))' }, { f: 'E6' }, 0],
  ['Wednesday', 9 / 24, 17 / 24, 30, { f: 'MAX(0,MOD(C7-B7,1)*24-(D7/60))' }, { f: 'E7' }, 0],
  ['Thursday', 9 / 24, 17.5 / 24, 30, { f: 'MAX(0,MOD(C8-B8,1)*24-(D8/60))' }, { f: 'E8' }, 0],
  ['Friday', 9 / 24, 16.5 / 24, 30, { f: 'MAX(0,MOD(C9-B9,1)*24-(D9/60))' }, { f: 'E9' }, 0],
  ['Saturday', '', '', 0, { f: 'IF(OR(B10="",C10=""),0,MAX(0,MOD(C10-B10,1)*24-(D10/60)))' }, { f: 'E10' }, 0],
  ['Sunday', '', '', 0, { f: 'IF(OR(B11="",C11=""),0,MAX(0,MOD(C11-B11,1)*24-(D11/60)))' }, { f: 'E11' }, 0],
  [],
  ['Weekly Total Hours', '', '', '', { f: 'SUM(E5:E11)' }, { f: 'MIN(40,E13)' }, { f: 'MAX(0,E13-40)' }],
  ['Estimated Gross Pay ($)', '', '', '', { f: '(F13*D2)+(G13*D2*F2)' }, '', ''],
];

const ws = XLSX.utils.aoa_to_sheet(rows);

// Format time cells as h:mm AM/PM and decimals as 0.00
for (let r = 5; r <= 11; r++) {
  if (ws[`B${r}`]) ws[`B${r}`].z = 'h:mm AM/PM';
  if (ws[`C${r}`]) ws[`C${r}`].z = 'h:mm AM/PM';
  if (ws[`E${r}`]) ws[`E${r}`].z = '0.00';
}
if (ws['E13']) ws['E13'].z = '0.00';
if (ws['F13']) ws['F13'].z = '0.00';
if (ws['G13']) ws['G13'].z = '0.00';
if (ws['E14']) ws['E14'].z = '$#,##0.00';

ws['!cols'] = [
  { wch: 22 },
  { wch: 14 },
  { wch: 14 },
  { wch: 18 },
  { wch: 20 },
  { wch: 15 },
  { wch: 15 },
];

XLSX.utils.book_append_sheet(wb, ws, 'Weekly Timesheet');
const outPath = path.join(outDir, 'timesheet-calculator-template.xlsx');
XLSX.writeFile(wb, outPath);
console.log('Generated:', outPath);
