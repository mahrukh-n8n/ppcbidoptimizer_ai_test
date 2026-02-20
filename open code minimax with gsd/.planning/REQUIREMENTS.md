# Requirements: Amazon PPC Bid Optimizer

**Defined:** 2025-02-14
**Core Value:** Enable Amazon sellers to instantly calculate optimal bid amounts across Top of Search, Rest of Search, and Product Pages placements with accurate modifier-to-bid synchronization and clear visual feedback.

## v1 Requirements

### UI Layout

- [ ] **LAYOUT-01**: Header displays "Amazon PPC BID Optimizer" title with "By Consologist.com" subtitle
- [ ] **LAYOUT-02**: Left section contains Base Bid input grouped separately at top
- [ ] **LAYOUT-03**: Modifier table displays three placement rows (TOS, ROS, PP) in consistent row structure
- [ ] **LAYOUT-04**: Right section displays responsive vertical bar chart showing final bids
- [ ] **LAYOUT-05**: Chart includes red dashed horizontal line representing Base Bid reference
- [ ] **LAYOUT-06**: Footer displays "© [Year] consologist.com" branding
- [ ] **LAYOUT-07**: Mobile layout stacks chart below inputs (responsive breakpoint)
- [ ] **LAYOUT-08**: Desktop layout shows inputs and chart side-by-side

### Base Bid Input

- [ ] **BASE-01**: Numeric input field accepts decimal values for Base Bid
- [ ] **BASE-02**: Input labeled clearly as "Base Bid ($)"
- [ ] **BASE-03**: Default value of 1.00 or empty placeholder
- [ ] **BASE-04**: Input updates all placement calculations in real-time
- [ ] **BASE-05**: Validation prevents negative values

### Placement Inputs

- [ ] **PLACE-01**: Three identical input rows for Top of Search, Rest of Search, Product Pages
- [ ] **PLACE-02**: Each row contains Placement Name label (TOS/ROS/PP)
- [ ] **PLACE-03**: Each row contains Modifier (%) numeric input
- [ ] **PLACE-04**: Each row contains Max Bid ($) numeric input
- [ ] **PLACE-05**: All inputs accept decimal values with 2 decimal precision for currency
- [ ] **PLACE-06**: Modifier input accepts percentage values (0-1000% range)
- [ ] **PLACE-07**: Inputs styled consistently with clear visual hierarchy

### Bidirectional Calculation Logic

- [ ] **CALC-01**: Changing Modifier % calculates Max Bid = Base Bid × (1 + Mod/100) × StrategyMultiplier
- [ ] **CALC-02**: Changing Max Bid $ reverse-calculates Modifier = ((Max Bid / (Base Bid × StrategyMultiplier)) - 1) × 100
- [ ] **CALC-03**: Calculations execute in real-time (< 100ms response)
- [ ] **CALC-04**: Floating-point precision handled correctly (no rounding drift)
- [ ] **CALC-05**: Edge cases handled: zero base bid, empty inputs, very large values
- [ ] **CALC-06**: Display values formatted to 2 decimal places for currency

### Bidding Strategy Controls

- [ ] **STRAT-01**: Toggle button group for strategy selection (not dropdown)
- [ ] **STRAT-02**: Three strategies: Fixed Bids, Down Only, Up and Down
- [ ] **STRAT-03**: Fixed Bids multiplier = 1.0 for all placements
- [ ] **STRAT-04**: Down Only multiplier = 1.0 for all placements
- [ ] **STRAT-05**: Up and Down multipliers: TOS = 2.0, ROS = 1.5, PP = 1.5
- [ ] **STRAT-06**: Strategy change immediately recalculates all placement values
- [ ] **STRAT-07**: Active strategy visually highlighted
- [ ] **STRAT-08**: Strategy buttons labeled clearly

### Visualization

- [ ] **CHART-01**: Vertical bar chart displays final bid for each placement
- [ ] **CHART-02**: Three bars: Top of Search, Rest of Search, Product Pages
- [ ] **CHART-03**: Bars colored distinctly (indigo-600 primary)
- [ ] **CHART-04**: Y-axis shows bid values with appropriate scale
- [ ] **CHART-05**: Red dashed horizontal line shows Base Bid reference
- [ ] **CHART-06**: Chart updates in real-time with input changes
- [ ] **CHART-07**: Chart is responsive and readable on all screen sizes
- [ ] **CHART-08**: Bar labels clearly identify each placement

### Design System

- [ ] **DESIGN-01**: Background color: slate-50
- [ ] **DESIGN-02**: Card/container backgrounds: white
- [ ] **DESIGN-03**: Primary accent color: indigo-600
- [ ] **DESIGN-04**: Font family: Inter (professional SaaS feel)
- [ ] **DESIGN-05**: Sleek, modern "one-view" layout without scrolling on desktop
- [ ] **DESIGN-06**: Consistent spacing and padding throughout
- [ ] **DESIGN-07**: Input fields styled with clear focus states
- [ ] **DESIGN-08**: Error states styled consistently

## v2 Requirements

### Data Persistence

- **PERS-01**: Save bid configurations to localStorage
- **PERS-02**: Load previous configurations on page load
- **PERS-03**: Clear/reset configuration button

### Enhanced Features

- **ENH-01**: Copy bid values to clipboard button
- **ENH-02**: Keyboard shortcuts for common actions
- **ENH-03**: Dark mode toggle
- **ENH-04**: Export configuration as JSON

## Out of Scope

| Feature | Reason |
|---------|--------|
| Backend API | Client-side tool only, no server needed |
| User accounts | Public utility, no authentication required |
| Historical tracking | Single-session focus for v1 |
| Amazon API integration | Manual input tool, not automated |
| Mobile native app | Web-first responsive design |
| Bulk bid operations | Single campaign focus |
| A/B testing features | Complexity beyond calculation tool scope |
| Multi-currency support | USD only for initial version |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| LAYOUT-01 | Phase 1 | Pending |
| LAYOUT-02 | Phase 1 | Pending |
| LAYOUT-03 | Phase 1 | Pending |
| LAYOUT-04 | Phase 1 | Pending |
| LAYOUT-05 | Phase 1 | Pending |
| LAYOUT-06 | Phase 1 | Pending |
| LAYOUT-07 | Phase 1 | Pending |
| LAYOUT-08 | Phase 1 | Pending |
| BASE-01 | Phase 2 | Pending |
| BASE-02 | Phase 2 | Pending |
| BASE-03 | Phase 2 | Pending |
| BASE-04 | Phase 2 | Pending |
| BASE-05 | Phase 2 | Pending |
| PLACE-01 | Phase 2 | Pending |
| PLACE-02 | Phase 2 | Pending |
| PLACE-03 | Phase 2 | Pending |
| PLACE-04 | Phase 2 | Pending |
| PLACE-05 | Phase 2 | Pending |
| PLACE-06 | Phase 2 | Pending |
| PLACE-07 | Phase 2 | Pending |
| CALC-01 | Phase 3 | Pending |
| CALC-02 | Phase 3 | Pending |
| CALC-03 | Phase 3 | Pending |
| CALC-04 | Phase 3 | Pending |
| CALC-05 | Phase 3 | Pending |
| CALC-06 | Phase 3 | Pending |
| STRAT-01 | Phase 3 | Pending |
| STRAT-02 | Phase 3 | Pending |
| STRAT-03 | Phase 3 | Pending |
| STRAT-04 | Phase 3 | Pending |
| STRAT-05 | Phase 3 | Pending |
| STRAT-06 | Phase 3 | Pending |
| STRAT-07 | Phase 3 | Pending |
| STRAT-08 | Phase 3 | Pending |
| CHART-01 | Phase 4 | Pending |
| CHART-02 | Phase 4 | Pending |
| CHART-03 | Phase 4 | Pending |
| CHART-04 | Phase 4 | Pending |
| CHART-05 | Phase 4 | Pending |
| CHART-06 | Phase 4 | Pending |
| CHART-07 | Phase 4 | Pending |
| CHART-08 | Phase 4 | Pending |
| DESIGN-01 | Phase 5 | Pending |
| DESIGN-02 | Phase 5 | Pending |
| DESIGN-03 | Phase 5 | Pending |
| DESIGN-04 | Phase 5 | Pending |
| DESIGN-05 | Phase 5 | Pending |
| DESIGN-06 | Phase 5 | Pending |
| DESIGN-07 | Phase 5 | Pending |
| DESIGN-08 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 45 total
- Mapped to phases: 45
- Unmapped: 0 ✓

---
*Requirements defined: 2025-02-14*
*Last updated: 2025-02-14 after initial definition*
