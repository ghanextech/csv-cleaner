import Papa from 'papaparse';

export type HeaderStyle = 'preserve' | 'trimmed' | 'snake_case' | 'camelCase';
export type DedupeMode = 'none' | 'exact' | 'column';
export type MalformedPolicy = 'keep' | 'pad' | 'drop';

export interface CleanOptions {
  delimiter?: string;
  trimWhitespace: boolean;
  headerStyle: HeaderStyle;
  removeEmptyRows: boolean;
  dedupeMode: DedupeMode;
  dedupeColumnIndex?: number;
  malformedPolicy: MalformedPolicy;
}

export interface MalformedRowInfo {
  rowIndex: number; // 1-based data row index
  expectedCols: number;
  actualCols: number;
  rawPreview: string[];
}

export interface CleanSummary {
  detectedDelimiter: string;
  originalDataRows: number;
  cleanedDataRows: number;
  duplicatesRemoved: number;
  emptyRowsRemoved: number;
  malformedRowsFound: number;
  cellsTrimmed: number;
}

export interface CleanResult {
  headers: string[];
  rows: string[][];
  malformedRows: MalformedRowInfo[];
  summary: CleanSummary;
  csvOutput: string;
}

export function normalizeHeader(header: string, style: HeaderStyle): string {
  const trimmed = header.trim();
  if (style === 'preserve') return header;
  if (style === 'trimmed') return trimmed;
  if (style === 'snake_case') {
    return trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'column';
  }
  // camelCase
  const words = trimmed
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'column';
  return words[0] + words.slice(1).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
}

export function cleanCsvData(rawCsv: string, options: CleanOptions): CleanResult {
  if (!rawCsv.trim()) {
    return {
      headers: [],
      rows: [],
      malformedRows: [],
      summary: {
        detectedDelimiter: options.delimiter || ',',
        originalDataRows: 0,
        cleanedDataRows: 0,
        duplicatesRemoved: 0,
        emptyRowsRemoved: 0,
        malformedRowsFound: 0,
        cellsTrimmed: 0,
      },
      csvOutput: '',
    };
  }

  const parsed = Papa.parse<string[]>(rawCsv, {
    delimiter: options.delimiter || '',
    skipEmptyLines: false,
  });

  const detectedDelimiter = parsed.meta.delimiter || options.delimiter || ',';
  const allRows = parsed.data;
  if (allRows.length === 0) {
    return {
      headers: [],
      rows: [],
      malformedRows: [],
      summary: {
        detectedDelimiter,
        originalDataRows: 0,
        cleanedDataRows: 0,
        duplicatesRemoved: 0,
        emptyRowsRemoved: 0,
        malformedRowsFound: 0,
        cellsTrimmed: 0,
      },
      csvOutput: '',
    };
  }

  const rawHeaders = allRows[0];
  const expectedCols = rawHeaders.length;
  const headers = rawHeaders.map((h) => normalizeHeader(h, options.headerStyle));
  const dataRows = allRows.slice(1);

  const malformedRows: MalformedRowInfo[] = [];
  let emptyRowsRemoved = 0;
  let duplicatesRemoved = 0;
  let cellsTrimmed = 0;

  const seenKeys = new Set<string>();
  const cleanedRows: string[][] = [];

  for (let i = 0; i < dataRows.length; i++) {
    let row = [...dataRows[i]];

    if (options.trimWhitespace) {
      row = row.map((cell) => {
        const trimmed = cell.trim();
        if (trimmed !== cell) cellsTrimmed++;
        return trimmed;
      });
    }

    const isEmpty = row.every((c) => c.trim() === '');
    if (isEmpty && options.removeEmptyRows) {
      emptyRowsRemoved++;
      continue;
    }

    const isMalformed = row.length !== expectedCols;
    if (isMalformed) {
      malformedRows.push({
        rowIndex: i + 1,
        expectedCols,
        actualCols: row.length,
        rawPreview: row,
      });
      if (options.malformedPolicy === 'drop') {
        continue;
      }
      if (options.malformedPolicy === 'pad') {
        while (row.length < expectedCols) row.push('');
        if (row.length > expectedCols) row = row.slice(0, expectedCols);
      }
    }

    if (options.dedupeMode === 'exact') {
      const signature = JSON.stringify(row);
      if (seenKeys.has(signature)) {
        duplicatesRemoved++;
        continue;
      }
      seenKeys.add(signature);
    } else if (options.dedupeMode === 'column') {
      const colIdx = options.dedupeColumnIndex ?? 0;
      const keyVal = (row[colIdx] ?? '').toLowerCase();
      if (keyVal !== '' && seenKeys.has(keyVal)) {
        duplicatesRemoved++;
        continue;
      }
      if (keyVal !== '') seenKeys.add(keyVal);
    }

    cleanedRows.push(row);
  }

  const csvOutput = Papa.unparse([headers, ...cleanedRows], {
    delimiter: detectedDelimiter,
  });

  return {
    headers,
    rows: cleanedRows,
    malformedRows,
    summary: {
      detectedDelimiter,
      originalDataRows: dataRows.length,
      cleanedDataRows: cleanedRows.length,
      duplicatesRemoved,
      emptyRowsRemoved,
      malformedRowsFound: malformedRows.length,
      cellsTrimmed,
    },
    csvOutput,
  };
}
