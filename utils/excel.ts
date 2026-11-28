import path from 'path';

/** Location of the Excel workbook with the manual test cases and execution results. */
export const EXCEL_PATH = path.resolve(__dirname, '../testcases/Test_Cases.xlsx');
export const SHEET_NAME = 'Test Cases';
export const HEADERS = [
  'Module', 'Test Case ID', 'Test Scenario', 'Test Type', 'Objective', 'Preconditions', 'Test Steps',
  'Test Data', 'Expected Result', 'Priority', 'Actual Result', 'Status', 'Remarks',
] as const;
export const WIDTHS = [13, 34, 40, 11, 38, 38, 52, 40, 52, 9, 36, 10, 30];

/** Finds the header row (the one containing "Test Case ID") and maps header name -> column number. */
export function findColumns(ws: import('exceljs').Worksheet) {
  let headerRow = 0;
  const col: Record<string, number> = {};
  ws.eachRow((row, n) => {
    if (headerRow) return;
    row.eachCell((c, i) => { if (c.value === 'Test Case ID') headerRow = n; });
    if (headerRow === n) row.eachCell((c, i) => { col[String(c.value)] = i; });
  });
  return { headerRow, col };
}
