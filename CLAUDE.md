# CLAUDE.md - Developer Guide & SDD Guidelines for Paytm WalletIQ

## Development Commands
- **Install Dependencies**: `npm install`
- **Development Server**: `npm run dev` (Runs Vite dev server with Express backend on port 3000)
- **Build Applet**: `npm run build`
- **Lint Code**: `npm run lint`

## Specification-Driven Development (SDD) Workflow
1. **Source of Truth**: All features, data models, API routes, and UI designs are strictly governed by files in `/specs/`.
2. **Requirement IDs**: Every feature, user story, and task must reference its requirement ID (e.g., `REQ-WAL-01`, `REQ-AI-02`).
3. **Verification**: Every implemented feature must be verified against `/specs/010-verification-spec.md` and pass all test scenarios.

## Coding Standards
- **TypeScript**: Strict typing across all components, API routes, and state stores.
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss";`) with clean mobile-first design, semantic colors, and zero inline styles.
- **Architecture**: Modular structure under `/src/components`, `/src/services`, `/src/types`, and server routes in `server.ts`.
