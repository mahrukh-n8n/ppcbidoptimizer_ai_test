# Amazon PPC Bid Optimizer

## What This Is

A high-performance web application for Amazon PPC (Pay-Per-Click) advertisers to calculate and optimize bid amounts across different ad placements. The tool provides real-time bid calculations with bidirectional sync between modifier percentages and maximum bid values, visualized through an interactive bar chart. Built for Consologist.com as a professional SaaS utility tool.

## Core Value

Enable Amazon sellers to instantly calculate optimal bid amounts across Top of Search, Rest of Search, and Product Pages placements with accurate modifier-to-bid synchronization and clear visual feedback.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Base Bid input as calculation anchor
- [ ] Three placement rows (TOS, ROS, PP) with modifier % and max bid $ inputs
- [ ] Bidirectional sync: Modifier % → Max Bid $ calculation
- [ ] Bidirectional sync: Max Bid $ → Modifier % reverse calculation
- [ ] Bidding strategy toggle buttons (Fixed, Down Only, Up and Down)
- [ ] Strategy multipliers: Fixed/Down Only = 1.0, Up and Down: TOS = 2.0, ROS/PP = 1.5
- [ ] Responsive bar chart visualization with base bid reference line
- [ ] Mobile-responsive layout (stack chart below inputs)
- [ ] Professional branding with Consologist.com attribution

### Out of Scope

- Backend/persistence — Client-side only tool, no data storage needed
- Historical bid tracking — Single-session calculations only
- API integration with Amazon Advertising — Manual input tool
- User accounts/authentication — Public utility tool
- Export functionality — Copy-paste sufficient for v1
- Advanced analytics — Focus on calculation accuracy only

## Context

**Target Users:** Amazon PPC advertisers and agencies managing Sponsored Products campaigns who need quick bid calculations without complex spreadsheets.

**Technical Environment:** Modern web browsers, desktop and mobile devices.

**Key Challenge:** The bidirectional calculation logic must handle floating-point precision carefully to ensure modifier percentages and bid amounts stay in sync without rounding errors.

**Design Philosophy:** "One-view" dashboard where all inputs and the visualization are visible simultaneously without scrolling on desktop.

## Constraints

- **Tech Stack**: Next.js 16 (App Router), TypeScript, Tailwind CSS — Required for modern React patterns and type safety
- **Styling**: Tailwind utility-first with Inter font — Professional SaaS aesthetic
- **State Management**: React useState/useMemo only — No external state libraries for this simple tool
- **Charts**: recharts library — Responsive vertical bar chart requirement
- **Icons**: lucide-react — Consistent iconography
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Performance**: Sub-100ms re-render on input changes

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js 16 App Router | Modern React patterns, static export capability | — Pending |
| Client-side only | No backend needed for calculation tool | — Pending |
| Bidirectional sync | Users expect either input method to work | — Pending |
| Toggle buttons vs dropdown | Faster UX for strategy switching | — Pending |
| Slate-50 background | Professional, easy on eyes for extended use | — Pending |

---
*Last updated: 2025-02-14 after initialization*
