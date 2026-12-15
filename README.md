# CSV Cleaner

> Clean messy CSV files without uploading business data.

**An open-source project maintained by [Ghanex Tech](https://github.com/ghanextech).** We welcome contributors from every background and experience level.

![Status](https://img.shields.io/badge/status-early%20development-blue) ![License](https://img.shields.io/badge/license-Apache--2.0-green) ![Contributions](https://img.shields.io/badge/contributions-welcome-brightgreen)

## Project status

This repository is an **early project foundation**. The product direction, requirements and proposed technology are documented here; features are not considered implemented until code, tests and release notes are available. The first contribution is to turn this specification into a small, dependable MVP.

## What is CSV Cleaner?

Clean messy CSV files without uploading business data. A browser-first utility that previews a CSV, lets the user select transparent cleanup operations, shows a before/after summary and exports a cleaned file.

## The problem

People receive spreadsheet exports with duplicate rows, whitespace, inconsistent headers, mixed line endings, malformed records and inconsistent values. Cleaning these files manually is repetitive and risky.

## Our idea and user workflow

1. Select a CSV file and inspect a preview with detected headers and row count.
2. Choose cleanup actions such as trimming whitespace, normalizing headers and removing exact duplicates.
3. Review a change summary and inspect affected rows before applying changes.
4. Download the cleaned CSV while keeping the original file unchanged.

## Who is this for?

- Operations and finance teams
- Data analysts and developers
- Small businesses preparing CSV imports
- Students working with datasets

## Planned MVP

The first release should solve one focused job end-to-end. Keep the initial experience understandable and avoid adding accounts, tracking or unnecessary configuration.

- [ ] CSV import with delimiter and encoding feedback
- [ ] Preview first and last rows with row/column counts
- [ ] Trim leading and trailing whitespace
- [ ] Normalize or rename headers with collision checks
- [ ] Remove exact duplicate rows with a count report
- [ ] Detect malformed rows and let the user choose how to handle them
- [ ] Export cleaned CSV and retain original input

## What is not in the first version?

- No paid account or subscription requirement for core local functionality.
- No automatic destructive action or external sharing without an explicit user action.
- No claim that AI, OCR, compression or generated results are guaranteed correct.
- No collection of user files for analytics or model training.
- No large feature expansion before the MVP has tests and user feedback.

## Proposed technology stack

The stack below is a practical starting point, not a fixed requirement. A contributor proposing a different library or architecture should open an issue explaining the user benefit, maintenance cost, licence compatibility and testing plan.

| Technology | Purpose |
|---|---|
| **TypeScript + React + Vite** | Browser-first interface |
| **PapaParse** | CSV parsing and serialization |
| **Web Workers** | Keep large-file parsing and transformations from blocking the UI |
| **Vitest + Playwright** | Transformation and import/export tests |

## Architecture direction

The preferred design is modular and testable:

1. **Input layer:** validate user-provided files, text, settings and supported formats.
2. **Core processing:** keep the domain logic independent of the UI and external providers.
3. **Presentation layer:** show previews, errors, progress and results in accessible language.
4. **Export layer:** produce a verifiable output and report its actual properties.
5. **Test layer:** cover normal inputs, malformed inputs, edge cases and failure recovery.

Where browser capabilities are sufficient, prefer local processing. If a server or external AI provider is introduced, make that boundary visible and document what data is transmitted.

## Getting started

### For users

The application is not yet packaged as a stable release. Watch this repository for the first runnable MVP. Do not rely on this project for important workflows until a version is released and its limitations are documented.

### For developers

1. Fork this repository and clone your fork.
2. Read this README and review the open issues before choosing work.
3. Open an issue before substantial changes so maintainers can agree on scope.
4. Add the smallest useful implementation with tests and documentation.
5. Run the project checks described in the first implementation pull request. The actual install and run commands will be added when the initial application scaffold and package manifests are committed.

The repository may initially contain only this specification. A pull request that adds the first working scaffold is welcome.

## How to contribute

**Everyone is welcome.** You do not need to work at Ghanex Tech or have prior open-source experience.

### Ways to help

- **Developers:** implement the MVP, improve core processing, add tests and fix bugs.
- **Designers:** improve task flow, visual hierarchy, mobile layouts and accessibility.
- **Testers and users:** try realistic inputs, report reproducible issues and identify confusing steps.
- **Technical writers:** improve setup instructions, examples, troubleshooting and translations.
- **Domain specialists:** review file-format behaviour, language handling, accounting rules, privacy or other project-specific assumptions.

### Contribution workflow

1. Search open issues and discussions to avoid duplicate work.
2. For a new feature or a large change, open an issue describing the problem and proposed behaviour before coding.
3. Fork the repository and create a focused branch, for example `feat/short-description` or `fix/short-description`.
4. Make a small, focused change. Add or update tests and user-facing documentation.
5. Run relevant tests, formatters and linters. Include the commands and results in your pull request.
6. Open a pull request using the repository template. Explain the problem, solution, testing performed and any trade-offs.
7. Respond constructively to review feedback and update the same pull request.

### Pull request quality checklist

- [ ] The change addresses an existing issue or clearly documented need.
- [ ] The scope is focused and does not include unrelated refactoring.
- [ ] Tests cover the new behaviour and important edge cases.
- [ ] Documentation and examples are updated.
- [ ] No credentials, real customer documents or personal data are committed.
- [ ] New dependencies have a clear purpose and compatible licence.
- [ ] Accessibility, privacy and error states have been considered.

### First contributions

Good first tasks for this repository:

1. **Build CSV import and preview**
2. **Implement whitespace trimming with unit tests**
3. **Implement exact duplicate detection**
4. **Add safe header normalization and duplicate-header warnings**
5. **Add change summary and cleaned CSV export**

If you are new to the project, ask questions in an issue before starting a task. Maintainers should help clarify requirements and keep beginner-friendly tasks small.

## Acceptance criteria for the MVP

The MVP is ready for an initial public release when the following are satisfied:

- [ ] The original file is never modified in place.
- [ ] Each transformation is previewable and produces a count of affected rows.
- [ ] Quoted delimiters, escaped quotes and newlines inside quoted cells are parsed correctly.
- [ ] Header normalization never silently merges columns with the same resulting name.
- [ ] Malformed rows are reported rather than silently dropped.
- [ ] Files remain local to the browser in the default mode.

## Roadmap

### Phase 1 — Foundations
- [ ] Agree on the MVP scope and supported input/output formats.
- [ ] Add the application scaffold, development commands and automated checks.
- [ ] Define domain types, validation rules and representative test fixtures.

### Phase 2 — Core workflow
- [ ] Implement the primary workflow described above.
- [ ] Provide understandable progress, error and empty states.
- [ ] Add export or download functionality and verify produced outputs.

### Phase 3 — Quality and release
- [ ] Add accessibility and responsive-layout checks.
- [ ] Test malformed, large and boundary-case inputs.
- [ ] Document known limitations, privacy behaviour and support policy.
- [ ] Publish a tagged release only after the core acceptance criteria pass.

Roadmap items are goals for community discussion, not delivery guarantees. Priorities may change based on contributor capacity and user feedback.

## Privacy, security and responsible use

- CSV has dialect differences; expose or detect delimiter and quote settings.
- Large files need streaming or worker processing and documented limits.
- Do not infer spreadsheet formulas or execute cell content; exports should neutralize formula injection where appropriate.

General rules:

- Never commit API keys, passwords, private documents, customer data or real credentials.
- Use synthetic or appropriately licensed sample data in tests and screenshots.
- Collect the minimum data required for the feature.
- Make any external service or AI-provider use explicit and opt-in.
- Report suspected security vulnerabilities privately to the repository maintainer rather than publishing exploit details in a public issue.

## Support and feedback

- **Bug reports:** open a GitHub issue with steps to reproduce, expected behaviour, actual behaviour and a minimal sample that contains no sensitive data.
- **Feature ideas:** describe the user problem and who benefits before proposing implementation details.
- **Questions:** use GitHub Discussions if enabled, or open a clearly titled question issue.
- **Security concerns:** contact the maintainers privately through the GitHub profile or repository security reporting controls.

## Licence

This project is intended to be released under the **Apache License 2.0**. See [LICENSE](LICENSE) in the repository. Contributions should be compatible with that licence.

## Maintained by

**[Ghanex Tech](https://github.com/ghanextech)**

We build practical software and open-source tools that make everyday work easier. Contributions, constructive feedback and collaboration are welcome.

---

**Project topics:** csv-cleaner
