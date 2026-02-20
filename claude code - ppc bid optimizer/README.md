# Amazon PPC BID Optimizer

A modern, single-page Amazon PPC bid optimizer built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Base Bid Input**: Primary numeric input serving as calculation baseline
- **Three Placement Types**: Top of Search (TOS), Rest of Search (ROS), Product Pages (PP)
- **Bidirectional Sync**: Modify percentages or max bids - both stay in sync
- **Three Bidding Strategies**:
  - Fixed Bids (1.0x multiplier for all placements)
  - Down Only (1.0x multiplier for all placements)
  - Up and Down (2.0x for TOS, 1.5x for ROS/PP)
- **Real-time Visualization**: Interactive bar chart showing final potential bids
- **Reset Functionality**: One-click reset to defaults

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React Icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Calculation Formulas

**When Modifier % changes:**
```
MaxBid = BaseBid × (1 + Modifier/100) × StrategyMultiplier
```

**When Max Bid $ changes:**
```
Modifier = ((MaxBid / (BaseBid × StrategyMultiplier)) - 1) × 100
```

## Default Values

- Base Bid: $1.00
- Strategy: Fixed Bids
- All Modifiers: 0%
- All Max Bids: $1.00

## Project Structure

```
src/
├── app/                    # Next.js app router
├── components/             # React components
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
└── constants/              # Configuration constants
```

## By Consologist.com

© 2026 consologist.com
