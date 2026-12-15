import { describe, expect, it } from 'vitest';
import { cleanCsvData, normalizeHeader } from '../src/transform/csvCleaner';

describe('CSV Cleaner', () => {
  it('normalizes headers to snake_case and camelCase', () => {
    expect(normalizeHeader(' First Name ', 'snake_case')).toBe('first_name');
    expect(normalizeHeader('First Name', 'camelCase')).toBe('firstName');
  });

  it('trims whitespace, removes empty rows, and deduplicates exact rows', () => {
    const raw = ` Name , Email , Role
 Alice , alice@example.com , Admin
 Alice , alice@example.com , Admin
 , ,
 Bob , bob@example.com , User `;

    const result = cleanCsvData(raw, {
      trimWhitespace: true,
      headerStyle: 'snake_case',
      removeEmptyRows: true,
      dedupeMode: 'exact',
      malformedPolicy: 'keep',
    });

    expect(result.headers).toEqual(['name', 'email', 'role']);
    expect(result.rows).toHaveLength(2);
    expect(result.summary.duplicatesRemoved).toBe(1);
    expect(result.summary.emptyRowsRemoved).toBe(1);
    expect(result.summary.cellsTrimmed).toBeGreaterThan(0);
  });

  it('detects and pads malformed rows when configured', () => {
    const raw = `id,name,city\n1,Alice,Accra\n2,Bob`;
    const result = cleanCsvData(raw, {
      trimWhitespace: true,
      headerStyle: 'trimmed',
      removeEmptyRows: true,
      dedupeMode: 'none',
      malformedPolicy: 'pad',
    });

    expect(result.malformedRows).toHaveLength(1);
    expect(result.rows[1]).toEqual(['2', 'Bob', '']);
  });
});
