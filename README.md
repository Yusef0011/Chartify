# Chartify

<p align="center">
  <img src="assets/dashboard1.png" alt="Chartify Dashboard" width="100%">
</p>

<p align="center">
  A modern chart visualization studio for creating, managing, and processing data-driven charts.
</p>

<p align="center">
  <img src="assets/dashboard2.png" alt="Chartify Dashboard" width="100%">
</p>

## Overview

Chartify is a chart visualization studio built with React, TypeScript, and Chart.js. It provides tools to create, customize, analyze, and manage chart projects through a modern dashboard.

The project includes a dedicated backend API and a modular core engine designed to handle chart specifications and data processing.

## Features

- Create and manage multiple chart projects.
- Support for Line, Bar, Pie, Doughnut, and Area charts.
- Customize chart titles, colors, labels, and datasets.
- Import and export project data using JSON.
- Export charts as PNG images.
- Process structured data into chart-ready formats.
- Validate chart configurations and data.
- Save and load projects through the backend API.
- Browser-based local storage support.
- Responsive dark-themed interface.

## Architecture

Chartify is organized into several main components:

- **Frontend:** React and TypeScript dashboard.
- **Core Engine:** Data parsing, analysis, validation, and chart generation.
- **Chart Adapter:** Converts chart specifications into Chart.js configurations.
- **Backend API:** Express-based API for chart processing and project management.
- **Database:** SQLite with Prisma ORM.

## Tech Stack

### Frontend
- React 19
- TypeScript
- Chart.js 4
- React Chart.js 2
- Zod
- Sass

### Backend
- Node.js
- Express 5
- TypeScript
- Prisma ORM
- SQLite
- Better-SQLite3

## Project Structure

```text
Chartify/
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── controller/
│   │   ├── core/
│   │   ├── lib/
│   │   ├── middleware/
│   │   └── routes/
│   └── package.json
│
├── src/
│   ├── adapters/
│   ├── core/
│   │   ├── analyzer/
│   │   ├── generator/
│   │   ├── parser/
│   │   ├── schemas/
│   │   ├── types/
│   │   └── validation/
│   ├── features/
│   └── services/
│
├── assets/
├── package.json
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Yusef0011/Chartify.git
cd Chartify
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure the database

Configure the required environment variables and Prisma database settings according to the backend configuration.

Generate the Prisma Client and apply the database migrations using the Prisma CLI.

### 5. Start the backend

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm start
```

The frontend development server will start using Create React App.

## Build

Build the frontend:

```bash
npm run build
```

Build the backend:

```bash
cd backend
npm run build
```

## Data Storage

Chartify supports browser-based storage and backend project persistence.

Projects can be exported and imported as JSON files, while chart visualizations can be exported as PNG images.

## Contributing

Contributions, suggestions, and bug reports are welcome.

If you want to improve Chartify, feel free to fork the repository and submit a pull request.

## Author

**[P O L M A X](https://github.com/Yusef0011)**

## License

This project is licensed under the MIT License.
