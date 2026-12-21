import readXlsxFile from 'read-excel-file/browser';
import { decodeCsv, namesFromCsv, namesFromRows } from './csv';

/** Thrown for a file type that cannot be read. The screen shows its own message for it. */
export class UnsupportedFileError extends Error {}

/** The file types the import accepts (design 7.2): a plain text list is read like a CSV. */
export const IMPORT_ACCEPT = '.csv,.txt,.xlsx';

/** The names in a .csv, .txt or .xlsx file, read in the browser: nothing is uploaded anywhere. */
export async function namesFromFile(file: File): Promise<string[]> {
  const name = file.name.toLowerCase();
  // An Excel file is read from its first sheet.
  if (name.endsWith('.xlsx')) return namesFromRows((await readXlsxFile(file))[0]?.data ?? []);
  if (name.endsWith('.csv') || name.endsWith('.txt')) return namesFromCsv(decodeCsv(await file.arrayBuffer()));
  throw new UnsupportedFileError('Unsupported file');
}
