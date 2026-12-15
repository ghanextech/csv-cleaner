# Project brief — CSV Cleaner

## Name

CSV Cleaner (`csv-cleaner`)

## One-line description

Clean messy CSV files before importing them into another system.

## What is the project about?

A browser-first CSV cleanup utility for duplicate rows, whitespace, inconsistent headers, and malformed records.

## User problem

Analysts and developers waste time cleaning inconsistent spreadsheet exports before importing or analyzing them.

## Proposed idea

Preview the dataset, select cleanup operations, inspect a change summary, and export a cleaned file without uploading business data.

## Target users

- Analysts and operations teams
- Developers importing data
- Small businesses managing spreadsheet exports

## MVP scope

- [ ] Preview rows, columns, and detected delimiters.
- [ ] Trim whitespace and normalize headers.
- [ ] Remove exact duplicate rows or selected duplicate keys.
- [ ] Flag malformed rows and inconsistent column counts.
- [ ] Show a before/after summary and export a cleaned CSV.

## Out of scope for the first version

- User accounts, cloud sync, and paid plans unless a later issue demonstrates a real need.
- Unreviewed destructive actions or automatic submission of user data.
- Unsupported claims about accuracy, legal compliance, or guaranteed output quality.
- Mandatory third-party AI services where a useful local or manual workflow is possible.

## Proposed technology stack

| TypeScript + React + Vite | interface |
| PapaParse | CSV parsing |
| Web Workers | large-file processing |
| Vitest | transformation tests |
| Playwright | import/export tests |

## Acceptance criteria for the MVP

- A first-time user can understand the purpose and use the core workflow from the documentation.
- Input validation and failure states are clear.
- Output is verified before the application reports success.
- Automated tests cover the main transformation or workflow.
- Privacy-sensitive data is not collected or transmitted without explicit user action.
- Setup instructions are tested on at least one documented development environment.

## First contribution candidates

- **Add delimiter detection with manual override**
- **Create a duplicate-row preview**
- **Add a transformation summary before export**

## Project status

Documentation and product definition scaffold. Implementation has not yet been completed. Maintainers should update this section as working features land.
