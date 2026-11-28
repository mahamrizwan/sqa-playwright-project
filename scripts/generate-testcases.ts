import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';
import { testCases } from '../test-data/test-cases';
import { EXCEL_PATH, HEADERS, SHEET_NAME, WIDTHS } from '../utils/excel';
import { meta } from '../test-data/test-case-meta';

const BLACK = { argb: 'FF000000' };
const WHITE = { argb: 'FFFFFFFF' };

/** Builds testcases/Test_Cases.xlsx. Actual Result / Status / Remarks are left blank on purpose. */
async function main() {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(SHEET_NAME);
  const today = new Date().toISOString().slice(0, 10);

  // History block, then a blank row, then the table.
  const history: [string, string][] = [
    ['Project', 'Shady Meadows B&B – https://automationintesting.online'],
    ['Created By', 'Maham Rizwan, Fatima Umar, Rida Mudassar'],
    ['Created Date', today],
  ];
  history.forEach(([k, v]) => {
    const r = ws.addRow([k, v]);
    r.getCell(1).font = { bold: true, color: BLACK };
    r.getCell(2).font = { color: BLACK };
  });

  // Priority legend beside the history block (columns F:G)
  const legend: [string, string][] = [
    ['Priority Legend', ''],
    ['P1', 'Critical – core feature; failure blocks the user (e.g. booking, sending a message, login)'],
    ['P2', 'High – important validation or supporting behaviour'],
    ['P3', 'Medium – navigation, formatting and boundary checks'],
    ['P4', 'Low – cosmetic or rarely used'],
  ];
  legend.forEach(([k, v], i) => {
    ws.getCell(i + 1, 6).value = k;
    ws.getCell(i + 1, 7).value = v;
    ws.getCell(i + 1, 6).font = { bold: true, color: BLACK };
    ws.getCell(i + 1, 7).font = { color: BLACK };
  });

  ws.addRow([]);
  const headerRowNo = ws.rowCount + 1;
  ws.addRow([...HEADERS]);
  for (const tc of testCases) {
    const m = meta[tc.id];
    if (!m) throw new Error(`Missing meta for ${tc.id}`);
    ws.addRow([m.module, tc.id, tc.scenario, tc.type, m.objective, tc.preconditions,
      tc.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'), tc.data, tc.expected, m.priority, '', '', '']);
  }
  WIDTHS.forEach((w, i) => (ws.getColumn(i + 1).width = w));

  // Blue header row with white text
  ws.getRow(headerRowNo).eachCell((c) => {
    c.font = { bold: true, color: WHITE };
    c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E78' } };
    c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  });

  // Table body: borders, wrapped text, black font
  ws.eachRow((row, n) => {
    if (n < headerRowNo) return;
    row.eachCell({ includeEmpty: true }, (c) => {
      c.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
      if (n > headerRowNo) {
        c.alignment = { vertical: 'top', wrapText: true };
        c.font = { color: BLACK };
      }
    });
  });

  ws.views = [{ state: 'frozen', ySplit: headerRowNo }];
  ws.autoFilter = { from: { row: headerRowNo, column: 1 }, to: { row: headerRowNo, column: HEADERS.length } };

  fs.mkdirSync(path.dirname(EXCEL_PATH), { recursive: true });
  await wb.xlsx.writeFile(EXCEL_PATH);
  const count = (t: string) => testCases.filter((c) => c.type === t).length;
  console.log(`Wrote ${testCases.length} test cases (Positive ${count('Positive')}, Negative ${count('Negative')}, BVA ${count('BVA')}) -> ${EXCEL_PATH}`);
}
main();