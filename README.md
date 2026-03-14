# Wind Power Forecast Dashboard

This project is a Next.js-based web application that visualizes actual vs forecasted wind power generation using real data from the UK's BMRS API.

## Features
- Interactive Power Generation Dashboard (`/components/PowerDashboard.js`)
- Date pickers to select specific time windows.
- Slider to select Forecast Horizon from 0 to 48 hours.
- Backend API endpoints that proxy and shape responses from BMRS (`/api/actuals`, `/api/forecasts`).
- Jupyter Notebook containing analysis of the model's error characteristics.

## Files & Directories Present

```
my-app/
├── app/
│   ├── api/
│   │   ├── actuals/
│   │   │   └── route.js        # BMRS FUELHH API wrapper (WIND only)
│   │   └── forecasts/
│   │       └── route.js        # BMRS WINDFOR API wrapper with horizon logic
│   ├── globals.css             # Tailwind configuration & custom UI styling
│   ├── layout.js               # Next.js App Router Root Layout
│   └── page.js                 # Next.js App Router Entry Page
├── components/
│   └── PowerDashboard.js       # Main React UI component with Recharts
├── lib/
│   ├── fetchPowerData.js       # Logic to fetch data from APIs
│   └── mergePowerData.js       # Logic to merge actual and forecast data
├── analysis.ipynb              # Error analysis Jupyter Notebook
├── generate_notebook.py        # Helper script to generate the notebook
├── package.json                # Project dependencies
└── README.md                   # This file
```

## How to Start the Application

### 1. Prerequisites
Ensure you have Node.js (v18+) installed.

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Run the Development Server
```bash
npm run dev
# or 
yarn dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
> **Note:** The UI assumes default data exists between January 1, 2024 and January 3, 2024 per the challenge requirements.

## Deployment Link
You can view the live application here: [https://wind-forecast-monitoring-seven.vercel.app/](https://wind-forecast-monitoring-seven.vercel.app/)

## AI Tool Disclosure
*AI tools were utilized during the development of this project to assist with layout styling, API wrapper generation, and creating boilerplate code for the error analysis notebook.*
