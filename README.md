# CSV Cleaner

> Clean messy CSV files before importing them into another system.

**An open-source utility by [Ghanex Tech](https://github.com/ghanextech).**

![Project status](https://img.shields.io/badge/status-active-brightgreen) ![License](https://img.shields.io/badge/license-Apache--2.0-green) ![Contributions](https://img.shields.io/badge/contributions-welcome-brightgreen)

## What is CSV Cleaner?

A 100% browser-local CSV cleanup utility that detects delimiters, trims whitespace, normalizes headers (`snake_case` or `camelCase`), removes duplicate and blank rows, flags malformed records, and exports a clean CSV.

## The Problem Being Solved

Analysts and developers waste time manually fixing inconsistent spreadsheet exports—trailing spaces, duplicate rows, messy column headers, and broken row widths—before importing data into databases or SaaS tools.

## Main Features

- **Delimiter Auto-Detection & Manual Override** (comma, semicolon, tab, pipe).
- **Header Normalization** (`snake_case`, `camelCase`, trimmed, or preserved).
- **Whitespace Trimming & Blank Row Removal**.
- **Deduplication** (exact row matching or deduplication by a chosen key column).
- **Malformed Row Detection & Repair** (pad/truncate, drop, or keep rows with mismatched column counts).
- **Live Table Preview & Change Summary** before downloading or copying the cleaned CSV.
- **100% Local Processing** — your spreadsheet data never leaves your browser.

## Technology Stack

| Technology | Purpose |
|---|---|
| **React 18 + TypeScript** | Interactive UI and type-safe transformation pipeline |
| **Vite 6** | Fast dev server and production bundler |
| **Tailwind CSS v4** | Responsive dark-mode styling |
| **PapaParse** | RFC-4180 compliant CSV parsing and serialization |
| **Lucide React** | UI icons |
| **Vitest** | Unit tests for header normalization, deduplication, and malformed rows |

## Installation & Running Locally

Requirements: **Node.js 20+** and **npm**.

```bash
git clone https://github.com/ghanextech/csv-cleaner.git
cd csv-cleaner
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm test
```

## Privacy & Security

- All CSV parsing and cleaning happen locally in browser memory.
- No CSV data is uploaded, logged, or sent to any external service.
- See [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md) for full details.

## Current Implementation Status

- [x] Delimiter auto-detection and manual override
- [x] Header normalization (`snake_case`, `camelCase`, trimmed)
- [x] Exact & key-column deduplication
- [x] Malformed row detection with pad/drop/keep policies
- [x] Live table preview, copy, and `.csv` download
- [x] Vitest unit test suite

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Roadmap

- Web Worker streaming for 50 MB+ CSV files
- Reusable JSON transformation recipes

## License

Licensed under the [Apache License 2.0](LICENSE).
