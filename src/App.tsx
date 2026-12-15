import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  cleanCsvData,
  type CleanOptions,
  type DedupeMode,
  type HeaderStyle,
  type MalformedPolicy,
} from './transform/csvCleaner';

const SAMPLE_CSV = ` Full Name , Email Address , Phone , City
 Ama Mensah , ama@ghanex.dev , +233-20-111-2222 , Accra
 Ama Mensah , ama@ghanex.dev , +233-20-111-2222 , Accra
 , , ,
 Kwame Boateng , kwame@example.com , +233-24-555-8888 , Kumasi
 Efua Asante , efua@example.com
 Kojo Owusu , kojo@example.com , +233-50-999-0000 , Takoradi `;

export function App() {
  const [rawCsv, setRawCsv] = useState<string>(SAMPLE_CSV);
  const [delimiter, setDelimiter] = useState<string>('');
  const [trimWhitespace, setTrimWhitespace] = useState<boolean>(true);
  const [headerStyle, setHeaderStyle] = useState<HeaderStyle>('snake_case');
  const [removeEmptyRows, setRemoveEmptyRows] = useState<boolean>(true);
  const [dedupeMode, setDedupeMode] = useState<DedupeMode>('exact');
  const [dedupeColumnIndex, setDedupeColumnIndex] = useState<number>(0);
  const [malformedPolicy, setMalformedPolicy] = useState<MalformedPolicy>('pad');
  const [copied, setCopied] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const options: CleanOptions = {
    delimiter: delimiter || undefined,
    trimWhitespace,
    headerStyle,
    removeEmptyRows,
    dedupeMode,
    dedupeColumnIndex,
    malformedPolicy,
  };

  const result = useMemo(() => cleanCsvData(rawCsv, options), [rawCsv, delimiter, trimWhitespace, headerStyle, removeEmptyRows, dedupeMode, dedupeColumnIndex, malformedPolicy]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setRawCsv(reader.result);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownload = () => {
    if (!result.csvOutput) return;
    const blob = new Blob([result.csvOutput], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cleaned.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    if (!result.csvOutput) return;
    await navigator.clipboard.writeText(result.csvOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-teal-500/15 text-teal-400 border border-teal-500/30">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">CSV Cleaner</h1>
              <p className="text-xs text-slate-400">
                Deduplicate, trim whitespace, normalize headers, and fix malformed CSV rows
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Local · Your spreadsheets stay on your device</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 py-5 flex-1 flex flex-col gap-5">
        {/* Controls */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Delimiter</label>
            <select
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs"
            >
              <option value="">Auto-detect ({result.summary.detectedDelimiter === '\t' ? 'Tab' : result.summary.detectedDelimiter})</option>
              <option value=",">Comma (,)</option>
              <option value=";">Semicolon (;)</option>
              <option value={'\t'}>Tab (\t)</option>
              <option value="|">Pipe (|)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Header Style</label>
            <select
              value={headerStyle}
              onChange={(e) => setHeaderStyle(e.target.value as HeaderStyle)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs"
            >
              <option value="snake_case">snake_case</option>
              <option value="camelCase">camelCase</option>
              <option value="trimmed">Trimmed only</option>
              <option value="preserve">Preserve original</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Deduplication</label>
            <select
              value={dedupeMode}
              onChange={(e) => setDedupeMode(e.target.value as DedupeMode)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs"
            >
              <option value="exact">Remove exact duplicates</option>
              <option value="column">Dedupe by key column</option>
              <option value="none">Keep all rows</option>
            </select>
          </div>

          {dedupeMode === 'column' ? (
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Key Column</label>
              <select
                value={dedupeColumnIndex}
                onChange={(e) => setDedupeColumnIndex(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs"
              >
                {result.headers.map((h, idx) => (
                  <option key={`${h}-${idx}`} value={idx}>
                    {h || `Column ${idx + 1}`}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Malformed Rows</label>
              <select
                value={malformedPolicy}
                onChange={(e) => setMalformedPolicy(e.target.value as MalformedPolicy)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs"
              >
                <option value="pad">Pad / truncate to header count</option>
                <option value="drop">Drop malformed rows</option>
                <option value="keep">Keep as-is</option>
              </select>
            </div>
          )}

          <div className="flex flex-col gap-1.5 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={trimWhitespace}
                onChange={(e) => setTrimWhitespace(e.target.checked)}
                className="rounded border-slate-700 bg-slate-950 text-teal-500"
              />
              Trim cell whitespace
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={removeEmptyRows}
                onChange={(e) => setRemoveEmptyRows(e.target.checked)}
                className="rounded border-slate-700 bg-slate-950 text-teal-500"
              />
              Remove blank rows
            </label>
          </div>
        </div>

        {/* Summary Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-teal-300 font-medium">
              <Sparkles className="w-4 h-4" />
              {result.summary.originalDataRows} → {result.summary.cleanedDataRows} rows
            </span>
            <span className="text-slate-300">
              Duplicates removed: <strong>{result.summary.duplicatesRemoved}</strong>
            </span>
            <span className="text-slate-300">
              Blank rows removed: <strong>{result.summary.emptyRowsRemoved}</strong>
            </span>
            <span className="text-slate-300">
              Cells trimmed: <strong>{result.summary.cellsTrimmed}</strong>
            </span>
            <span className={result.summary.malformedRowsFound > 0 ? 'text-amber-300' : 'text-emerald-300'}>
              Malformed rows: <strong>{result.summary.malformedRowsFound}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.tsv,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload CSV
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? 'Copied!' : 'Copy CSV'}
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-teal-600 hover:bg-teal-500 text-white font-medium cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Cleaned CSV
            </button>
          </div>
        </div>

        {/* Malformed Warning */}
        {result.malformedRows.length > 0 && (
          <div className="bg-amber-950/35 border border-amber-800/60 rounded-xl p-3 text-xs text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <div>
              <p className="font-medium">
                Detected {result.malformedRows.length} row(s) with inconsistent column counts (expected {result.headers.length} columns):
              </p>
              <p className="text-amber-300/80 mt-0.5">
                {result.malformedRows
                  .slice(0, 5)
                  .map((m) => `Row ${m.rowIndex} (had ${m.actualCols} cols)`)
                  .join(' · ')}
              </p>
            </div>
          </div>
        )}

        {/* Input + Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col min-h-[340px]">
            <div className="px-3.5 py-2 border-b border-slate-800 text-xs font-medium text-slate-300">
              Raw CSV Input
            </div>
            <textarea
              value={rawCsv}
              onChange={(e) => setRawCsv(e.target.value)}
              spellCheck={false}
              placeholder="Paste CSV content here..."
              className="flex-1 w-full p-3.5 bg-slate-950 text-slate-200 font-mono text-xs leading-relaxed resize-none focus:outline-none"
            />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col min-h-[340px]">
            <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                Cleaned Table Preview
              </span>
              <span className="text-slate-400">{result.rows.length} rows</span>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950">
              {result.headers.length === 0 ? (
                <p className="p-4 text-xs text-slate-500">No CSV data to preview.</p>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-900 sticky top-0">
                    <tr>
                      <th className="px-3 py-2 border-b border-slate-800 text-slate-500 font-mono">#</th>
                      {result.headers.map((h, i) => (
                        <th key={`${h}-${i}`} className="px-3 py-2 border-b border-slate-800 text-teal-300 font-mono">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.slice(0, 100).map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-slate-900 hover:bg-slate-900/50">
                        <td className="px-3 py-1.5 text-slate-500 font-mono">{rIdx + 1}</td>
                        {result.headers.map((_, cIdx) => (
                          <td key={cIdx} className="px-3 py-1.5 text-slate-200 font-mono">
                            {row[cIdx] ?? ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
