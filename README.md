# React + TypeScript Charts

A React application showcasing various chart types using Chart.js and react-chartjs-2.

## Features

- **ProgressBarChart** - Horizontal bar chart for progress visualization
- **BarGrowthChart** - Bar chart for growth data
- **DoughnutChart** - Doughnut/pie chart
- **DrillChart** - Drill-down style chart
- **NoDataChart** - Chart with no data state
- **RadialBarChart** - Radial bar chart
- **StatusChart** - Status visualization chart
- **WaterfallChart** - Waterfall chart
- **TrackbarChart** - Track bar chart
- **ChartCard** - Reusable chart component

## Tech Stack

- React 19
- TypeScript
- Vite
- Chart.js
- react-chartjs-2
- chartjs-plugin-datalabels

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/         # Chart components
│   ├── BarGrowthChart.tsx
│   ├── ChartCard.tsx
│   ├── DoughnutChart.tsx
│   ├── DrillChart.tsx
│   ├── NoDataChart.tsx
│   ├── ProgressBarChart.tsx
│   ├── RadialBarChart.tsx
│   ├── StatusChart.tsx
│   ├── TrackBarChart.tsx
│   ├── WaterfallChart.tsx
│   └── UI/
│       └── ChartContainer.tsx
├── App.tsx             # Main application
├── main.tsx            # Entry point
└── index.css           # Global styles
```
