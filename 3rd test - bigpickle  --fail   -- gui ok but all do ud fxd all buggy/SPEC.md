# Amazon PPC BID Optimizer - Specification

## Project Overview
- **Project Name**: Amazon PPC BID Optimizer
- **Type**: Web Application (Next.js App Router)
- **Core Functionality**: Real-time bid calculation and optimization tool for Amazon PPC campaigns
- **Target Users**: Amazon sellers, PPC managers, e-commerce professionals

## Tech Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- lucide-react (icons)
- recharts (charts)
- Inter font

## UI/UX Specification

### Color Palette
- **Background**: `slate-50` (#f8fafc)
- **Card Background**: `white` (#ffffff)
- **Primary Accent**: `indigo-600` (#4f46e5)
- **Primary Hover**: `indigo-700` (#4338ca)
- **Text Primary**: `slate-900` (#0f172a)
- **Text Secondary**: `slate-500` (#64748b)
- **Border**: `slate-200` (#e2e8f0)
- **Success/Positive**: `emerald-500` (#10b981)
- **Warning**: `amber-500` (#f59e0b)
- **Danger**: `red-500` (#ef4444)

### Typography
- **Font Family**: Inter (via `next/font/google`)
- **Header Title**: 28px, font-bold, slate-900
- **Subtitle**: 14px, font-medium, slate-500
- **Section Headers**: 16px, font-semibold, slate-800
- **Body Text**: 14px, font-normal, slate-700
- **Input Text**: 14px, slate-900
- **Small/Labels**: 12px, font-medium, slate-500

### Layout Structure
- **Container**: max-w-6xl, centered, padding 24px
- **Header**: Centered, margin-bottom 32px
- **Main Grid**: 2 columns (inputs left, chart right)
- **Desktop Gap**: 32px between columns
- **Mobile**: Single column, stack vertically

### Components

#### Header
- Title: "Amazon PPC BID Optimizer" - 28px bold
- Subtitle: "By Consologist.com" - 14px medium, slate-500

#### Base Bid Section (Left)
- Card with white background, rounded-lg, shadow-sm
- Label: "Base Bid Anchor ($)"
- Large numeric input with $ prefix
- Default value: 1.00
- Range: 0.01 - 1000.00

#### Strategy Toggle Buttons
- Horizontal button group, no dropdown
- Three buttons: "Fixed Bids", "Down Only", "Up and Down"
- Active state: indigo-600 background, white text
- Inactive state: white background, slate-700 text, border
- Hover: slate-50 background
- Multiplier values:
  - Fixed Bids: TOS=1.0, ROS=1.0, PP=1.0
  - Down Only: TOS=1.0, ROS=1.0, PP=1.0
  - Up and Down: TOS=2.0, ROS=1.5, PP=1.5

#### Modifier Table (Three Pillars)
Each row contains:
- **Placement Name**: Icon + Label (Top of Search, Rest of Search, Product Pages)
- **Modifier (%) Input**: Numeric, default 0
- **Max Bid ($) Input**: Numeric, calculated from modifier
- **Calculated Bid Display**: Read-only, shows final bid

Icons:
- Top of Search: `Search` (lucide)
- Rest of Search: `List` (lucide)
- Product Pages: `LayoutGrid` (lucide)

#### Bidirectional Sync Logic
- **Modifier → Max Bid**: `Max Bid = Base Bid * (1 + Modifier/100) * StrategyMultiplier`
- **Max Bid → Modifier**: `Modifier = ((Max Bid / (Base Bid * StrategyMultiplier)) - 1) * 100`
- Round to 2 decimal places

#### Right Section - Visualization
- **Bar Chart**: Recharts ResponsiveBarChart
- **Data**: Three bars for TOS, ROS, PP
- **Colors**: 
  - TOS: indigo-600
  - ROS: indigo-400
  - PP: indigo-300
- **Reference Line**: Red dashed line at Base Bid value
- **Axis Labels**: Placement names on X, Dollar amounts on Y
- **Tooltip**: Show placement name and exact bid value
- **Animation**: Smooth transitions on value changes

### Responsive Breakpoints
- **Desktop**: ≥1024px - 2 column grid
- **Tablet**: 768px-1023px - 2 column, smaller chart
- **Mobile**: <768px - Single column, chart below inputs

### Footer
- Centered text
- Text: "© [Year] consologist.com"
- Current year: 2026
- Color: slate-400, 12px

## Functionality Specification

### State Management
- `baseBid`: number (default 1.00)
- `strategy`: 'fixed' | 'down-only' | 'up-down' (default 'fixed')
- `placements`: Array of { name, modifier, maxBid, icon }

### Calculated Values (useMemo)
- Each placement's final bid based on baseBid, modifier, and strategy multiplier
- Chart data derived from placements

### Interactions
1. Changing Base Bid recalculates all Max Bids
2. Changing Modifier recalculates Max Bid
3. Changing Max Bid recalculates Modifier
4. Changing Strategy updates multipliers and recalculates

### Edge Cases
- Base Bid = 0: Show warning, use 0.01 minimum
- Negative modifier: Allow (represents decrease)
- Max Bid < Base Bid: Allow (valid for Down Only strategy)
- Empty inputs: Treat as 0

## Acceptance Criteria
1. ✓ Page loads with default values (Base Bid: $1.00, Strategy: Fixed Bids)
2. ✓ All three placements display with default 0% modifier
3. ✓ Changing Base Bid updates all Max Bids proportionally
4. ✓ Changing Modifier updates corresponding Max Bid
5. ✓ Changing Max Bid updates corresponding Modifier
6. ✓ Strategy buttons toggle and affect calculations correctly
7. ✓ Bar chart displays all three placements with correct values
8. ✓ Red dashed line shows Base Bid reference
9. ✓ Mobile layout stacks inputs above chart
10. ✓ Footer displays current year
