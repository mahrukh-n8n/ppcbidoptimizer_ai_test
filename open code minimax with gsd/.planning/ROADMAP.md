# Roadmap: Amazon PPC Bid Optimizer

**Created:** 2025-02-14
**Phases:** 5
**Requirements:** 45 mapped

---

## Phase 1: Project Setup & Layout Foundation

**Goal:** Initialize Next.js project with required dependencies and create the responsive layout structure

**Requirements:**
- LAYOUT-01: Header with title and subtitle
- LAYOUT-02: Base Bid input section
- LAYOUT-03: Modifier table structure
- LAYOUT-04: Chart section container
- LAYOUT-05: Base Bid reference line placeholder
- LAYOUT-06: Footer branding
- LAYOUT-07: Mobile responsive layout
- LAYOUT-08: Desktop side-by-side layout

**Plans:** 3 plans

Plans:
- [x] 01-01-PLAN.md — Initialize Next.js 16 project with TypeScript, Tailwind, and dependencies
- [x] 01-02-PLAN.md — Create responsive layout structure with Header, Footer, and two-column grid
- [x] 01-03-PLAN.md — Create BidCalculator component with all input sections and chart placeholder

**Status:** ✓ Complete (2026-02-14)

**Success Criteria:**
1. Next.js 16 project initialized with TypeScript and Tailwind CSS
2. All dependencies installed (recharts, lucide-react)
3. Two-column layout renders correctly on desktop
4. Single-column layout renders correctly on mobile
5. Header and footer visible with proper branding
6. All layout sections present with placeholder content
7. Inter font applied globally

**Estimated Complexity:** Low

---

## Phase 2: Core Input Components

**Goal:** Build the Base Bid input and three placement rows with modifier/Max Bid inputs

**Requirements:**
- BASE-01: Base Bid numeric input
- BASE-02: Base Bid label
- BASE-03: Default value/placeholder
- BASE-04: Real-time update capability
- BASE-05: Negative value validation
- PLACE-01: Three placement rows
- PLACE-02: Placement name labels
- PLACE-03: Modifier % inputs
- PLACE-04: Max Bid $ inputs
- PLACE-05: Decimal precision (2 places)
- PLACE-06: Modifier range (0-1000%)
- PLACE-07: Consistent styling

**Plans:** 2 plans (Complete)

Plans:
- [x] 03-01-PLAN.md — Bid Calculation Logic
- [x] 03-02-PLAN.md — Strategy Toggle Controls
- [x] 02-01-PLAN.md — Create BaseBidInput component with validation and decimal formatting
- [x] 02-02-PLAN.md — Create PlacementRow component and integrate three instances (TOS, ROS, PP)

**Status:** ✓ Complete (2026-02-14)

**Success Criteria:**
1. Base Bid input accepts numeric values with proper formatting
2. Three placement rows render with correct labels (TOS, ROS, PP)
3. Each row has Modifier % and Max Bid $ inputs
4. All inputs styled consistently with focus states
5. Input validation prevents invalid values
6. Values display with 2 decimal precision
7. Component structure ready for calculation logic

**Estimated Complexity:** Medium

---

## Phase 3: Calculation Logic & Strategy Controls

**Goal:** Implement bidirectional calculation logic and bidding strategy toggle buttons

**Requirements:**
- CALC-01: Modifier % → Max Bid calculation
- CALC-02: Max Bid $ → Modifier % reverse calculation
- CALC-03: Real-time execution (< 100ms)
- CALC-04: Floating-point precision handling
- CALC-05: Edge case handling
- CALC-06: 2 decimal formatting
- STRAT-01: Toggle button group
- STRAT-02: Three strategies (Fixed, Down Only, Up and Down)
- STRAT-03: Fixed Bids multiplier = 1.0
- STRAT-04: Down Only multiplier = 1.0
- STRAT-05: Up and Down multipliers (TOS=2.0, ROS=1.5, PP=1.5)
- STRAT-06: Real-time recalculation on strategy change
- STRAT-07: Active strategy highlighting
- STRAT-08: Clear strategy button labels

**Success Criteria:**
1. ✓ Changing Modifier % correctly calculates Max Bid using formula
2. ✓ Changing Max Bid $ correctly calculates Modifier % using reverse formula
3. ✓ Strategy toggle buttons work (Fixed, Down Only, Up and Down)
4. ✓ Multipliers applied correctly per placement per strategy
5. ✓ Calculations complete in under 100ms
6. ✓ No floating-point drift (values stay in sync)
7. ✓ Edge cases handled gracefully (zero, empty, large values)
8. ✓ All values display with 2 decimal places

**Estimated Complexity:** High

**Status:** ✓ Complete (2026-02-14)

---

## Phase 4: Visualization & Chart

**Goal:** Integrate recharts bar chart with real-time bid visualization and base bid reference line

**Requirements:**
- CHART-01: Vertical bar chart for bids
- CHART-02: Three bars (TOS, ROS, PP)
- CHART-03: Indigo-600 bar coloring
- CHART-04: Y-axis with appropriate scale
- CHART-05: Red dashed Base Bid line
- CHART-06: Real-time chart updates
- CHART-07: Responsive chart sizing
- CHART-08: Clear bar labels

**Success Criteria:**
1. Bar chart renders with three vertical bars
2. Bar heights correspond to calculated Max Bid values
3. Bars colored with indigo-600
4. Y-axis auto-scales to show all values
5. Red dashed horizontal line shows Base Bid
6. Chart updates immediately when inputs change
7. Chart is readable on mobile and desktop
8. Each bar clearly labeled (Top of Search, Rest of Search, Product Pages)

**Estimated Complexity:** Medium

**Status:** ✓ Complete (2026-02-14)

**Plans:** 1 plan (Complete)

Plans:
- [x] 04-01-PLAN.md — Integrate recharts bar chart with real-time bid visualization

---

## Phase 5: Design System & Polish

**Goal:** Apply complete design system, ensure consistency, and finalize responsive behavior

**Requirements:**
- DESIGN-01: Slate-50 background
- DESIGN-02: White card backgrounds
- DESIGN-03: Indigo-600 primary accent
- DESIGN-04: Inter font family
- DESIGN-05: One-view desktop layout
- DESIGN-06: Consistent spacing
- DESIGN-07: Input focus states
- DESIGN-08: Error state styling

**Success Criteria:**
1. Background color is slate-50
2. All cards/containers use white background
3. Primary buttons and accents use indigo-600
4. Inter font applied throughout
5. Desktop view shows all content without scrolling
6. Consistent spacing and padding (use Tailwind spacing scale)
7. Input focus states clearly visible
8. Error states styled consistently
9. All interactive elements have hover states
10. Professional SaaS aesthetic achieved
11. Responsive breakpoints tested (mobile, tablet, desktop)

**Status:** Planned

**Plans:** 2 plans

Plans:
- [ ] 05-01-PLAN.md — Apply consistent spacing and hover states to all components
- [ ] 05-02-PLAN.md — Optimize layout for one-view desktop and responsive behavior

---

## Summary

| Phase | Name | Requirements | Complexity | Duration Estimate |
|-------|------|--------------|------------|-------------------|
| 1 | Project Setup & Layout | 8 | Low | 1-2 hours |
| 2 | Core Input Components | 12 | Medium | 2-3 hours |
| 3 | Calculation Logic | 14 | High | 3-4 hours |
| 4 | Visualization | 8 | Medium | 2-3 hours |
| 5 | Design Polish | 8 | Low | 1-2 hours |

**Total:** 5 phases | 50 requirements | 9-14 hours estimated

---

## Dependencies Between Phases

```
Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5
```

**Sequential requirements:**
- Phase 2 requires Phase 1 layout structure
- Phase 3 requires Phase 2 input components
- Phase 4 requires Phase 3 calculated values
- Phase 5 requires all previous phases for final styling

---

## Definition of Done (Project)

The Amazon PPC Bid Optimizer is complete when:

1. ✓ User can enter a Base Bid value
2. ✓ Three placement rows show Modifier % and Max Bid $ inputs
3. ✓ Changing Modifier % calculates Max Bid correctly
4. ✓ Changing Max Bid $ calculates Modifier % correctly
5. ✓ Strategy toggle buttons change multipliers appropriately
6. ✓ Bar chart visualizes all three bids with Base Bid reference line
7. ✓ Layout is responsive (side-by-side desktop, stacked mobile)
8. ✓ Design matches specifications (slate-50, white, indigo-600, Inter)
9. ✓ Performance: < 100ms response to input changes
10. ✓ Professional branding present (Consologist.com)

---

*Roadmap created: 2025-02-14*
*Last updated: 2025-02-14 after initial creation*
