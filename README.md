# Developer Activity Dashboard

This project is a single-page dashboard application built using React and TypeScript. The dashboard provides an interactive interface for visualizing developer activity data over the course of a week, including various activities like committing code, opening and merging pull requests, and attending meetings. The data ships with the app in `src/data.ts` and is shown through a series of charts and tables.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Pages Overview](#pages-overview)
- [Charts Overview](#charts-overview)
- [Performance Optimizations](#performance-optimizations)
- [Build Configuration](#build-configuration)
- [Running Tests](#running-tests)
- [Building for Production](#building-for-production)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Features

- **Interactive Data Visualization**: Visualize developer activities using interactive charts.
- **Working Days Grid**: See who was active on each day, and who has gone too long without a break.
- **Light and Dark Themes**: Follow the device, or choose one in Settings.
- **Lazy Loading**: Chart.js loads only on pages that draw a canvas chart.
- **Tree Shaking**: Remove unused code from the production build for a leaner bundle.
- **Responsive Design**: Tab bar on phones, icon rail on tablets, sidebar on wide screens.
- **Fixed Sidebar Navigation**: The sidebar remains fixed while allowing the main content to scroll.

## Tech Stack

- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A strongly typed programming language that builds on JavaScript.
- **Vite**: A modern frontend build tool that provides a faster and leaner development experience.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **Chart.js** and **react-chartjs-2**: For creating interactive charts.
- **ESLint**: For identifying and reporting on patterns in JavaScript/TypeScript.
- **PostCSS**: A tool for transforming CSS with JavaScript.
- **Firebase**: For hosting and potentially other backend services.

## Installation

### Prerequisites

- Node.js (version 14 or later)
- npm or Yarn

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/developer-activity-dashboard.git
   cd developer-activity-dashboard
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

The app will run in development mode. Open http://localhost:5173 to view it in the browser.

## Project Structure

```
├── index.html            Sets the theme before first paint
├── public                Favicon
├── src
│   ├── assets/fonts      Self-hosted IBM Plex Sans
│   ├── charts            Charts and data grids
│   ├── components        Sidebar, page layout, dialog, toast
│   ├── lib
│   │   ├── logic.ts      Pure helpers, covered by tests
│   │   ├── metrics.ts    Totals, days and dates derived from data.ts
│   │   ├── theme.ts      Light, dark or system
│   │   └── users.ts      Starting users, roles and statuses
│   ├── pages             One file per route
│   ├── data.ts
│   ├── index.css         Design tokens and shared styles
│   └── types.ts
├── tailwind.config.js    Maps the tokens to class names
└── tests                 Run with `npm run test`
```

## Pages Overview

1. **Overview Page**: Working days, burnout risk and totals for each person.
2. **Activity Page**: Team activity by day, by type and by developer.
3. **Users Page**: Add, edit, remove, search and filter users. Search and filters are kept in the URL.
4. **Settings Page**: Edit your profile and choose a theme. Security, language and notifications are not available yet.

## Charts Overview

Rendered charts:

1. Working days (`WorkingDays`)
2. User activity over the week, sample data (`UserActivityChart`)
3. Team activity over time (`TeamActivityOverTimeChart`)
4. Commit patterns (`CommitPatternsHeatmap`)
5. Activity by developer (`DeveloperActivityCompositionChart`)
6. Activity distribution (`ActivityDistributionPieChart`)
7. Code reviews (`CodeReviewDistributionChart`)
8. Incidents resolved (`IncidentResponseTimeChart`)
9. PR process efficiency (`PRProcessEfficiencyGaugeChart`)

`charts/` also holds components that no page renders: `ActiveDaysComparisonChart`, `ActivityChart`, `ActivityDistributionOverTimeChart`, `BurnoutRisk`, `DayWiseActivity`, `TeamInteractionsNetworkGraph` and `TotalActivity`.

Colours, themes and motion are CSS variables in `src/index.css`. All figures come from `src/lib/metrics.ts`.

## Performance Optimizations

1. Use of Vite for fast builds and hot module replacement
2. Code Splitting (automatic with Vite)
3. Tree Shaking (built into Vite)
4. Minification and Compression (handled by Vite in production builds)
5. Responsive Design with Tailwind CSS

## Build Configuration

This project uses Vite as the build tool. The main configuration files are:

- `vite.config.ts`: Vite configuration
- `tsconfig.json`: TypeScript configuration
- `postcss.config.js`: PostCSS configuration for processing CSS
- `tailwind.config.js`: Tailwind CSS configuration
- `eslint.config.js`: ESLint configuration for code linting

## Running Tests

Tests use Node's built-in runner and import TypeScript directly, so they need Node.js 22.18 or later:

```bash
npm run test
# or
yarn test
```

## Building for Production

To build the application for production, run:

```bash
npm run build
# or
yarn build
```

This command creates an optimized build of the app in the `dist` folder.

## Contributing

If you'd like to contribute to this project, please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature-branch`).
3. Make your changes and commit them (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature-branch`).
5. Open a pull request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For any questions or suggestions, feel free to reach out:

- Email: padmarachan@gmail.com
- GitHub: https://github.com/rachanpadmanabha/dashboard-dev-activity
- Project Link: https://dev-activity-4e838.web.app/overview
