import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';
import { ACTUAL_RESULTS } from '../test-data/actual-results';
import { EXCEL_PATH, SHEET_NAME, findColumns } from '../utils/excel';

/**
 * Reads reports/results.json (written by the Playwright JSON reporter) and fills
 * Actual Result, Status and Remarks in testcases/Test_Cases.xlsx.
 * Uses the chromium project; falls back to whichever project ran.
 */
const RESULTS = path.resolve(__dirname, '../reports/results.json');
const PROJECT = process.env.EXCEL_PROJECT ?? 'chromium';
const BLACK = { argb: 'FF000000' };

type Spec = { title: string; tests: { projectName: string; results: { status: string; duration: number; error?: { message?: string } }[] }[] };
type Suite = { specs?: Spec[]; suites?: Suite[] };

const strip = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '');
function collect(s: Suite, out: Spec[] = []): Spec[] {
  out.push(...(s.specs ?? []));
  (s.suites ?? []).forEach((c) => collect(c, out));
  return out;
}

async function main() {
  if (!fs.existsSync(RESULTS)) throw new Error('reports/results.json not found – run `npm test` first.');
  const json = JSON.parse(fs.readFileSync(RESULTS, 'utf8')) as { suites: Suite[] };
  const specs = json.suites.flatMap((s) => collect(s));

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(EXCEL_PATH);
  const ws = wb.getWorksheet(SHEET_NAME)!;
  const { headerRow, col } = findColumns(ws);
  const [cId, cAct, cStat, cRem] = [col['Test Case ID'], col['Actual Result'], col['Status'], col['Remarks']];
  let filled = 0;

  ws.eachRow((row, n) => {
    if (n <= headerRow) return;
    const id = String(row.getCell(cId).value);
    const num = id.match(/^TC_\d+/)?.[0] ?? id;
    const spec = specs.find((s) => s.title.startsWith(num + '_'));
    if (!spec) { row.getCell(cRem).value = 'Not executed – no matching automated test found'; return; }
    const t = spec.tests.find((x) => x.projectName === PROJECT) ?? spec.tests[0];
    const r = t.results[t.results.length - 1];
    const passed = r.status === 'passed';
    row.getCell(cAct).value = passed ? (ACTUAL_RESULTS[num] ?? 'Behaved as expected (see Expected Result).') : strip(r.error?.message ?? r.status).split('\n').slice(0, 4).join(' ').slice(0, 400);
    row.getCell(cStat).value = passed ? 'Pass' : 'Fail';
    row.getCell(cRem).value = `Automated in Playwright (${t.projectName}), ${(r.duration / 1000).toFixed(1)}s, ${new Date().toISOString().slice(0, 10)}`;
    [cAct, cStat, cRem].forEach((c) => {
      row.getCell(c).alignment = { vertical: 'top', wrapText: true };
      row.getCell(c).font = { color: BLACK };
    });
    filled++;
  });

  await wb.xlsx.writeFile(EXCEL_PATH);
  console.log(`Updated ${filled} rows in ${EXCEL_PATH}`);
}
main();