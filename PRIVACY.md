# Privacy notes — CSV Cleaner

## Data minimization

The intended product direction is local-first processing wherever practical. The application should collect only what is required to complete the user-requested operation.

## Project-specific considerations

Process data locally in the browser. Do not send CSV contents to analytics or remote AI services. Avoid automatically deleting rows; show a preview and require user confirmation.

## Contributor requirements

- Do not add telemetry that captures user files, document contents, credentials, or sensitive values.
- If analytics are proposed, document the event schema, retention, opt-out, and consent behaviour in an issue first.
- If a remote service is added, state exactly what data leaves the device and which provider receives it.
- Provide clear controls to delete temporary data and avoid retaining uploads by default.
- Use synthetic or explicitly licensed sample data in tests and screenshots.

This document describes design intent for the project scaffold. The implementation must be reviewed to verify actual privacy behaviour before any privacy claims are made to users.
