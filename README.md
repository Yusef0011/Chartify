# Chartify

<p align="center">
  <img src="assets/dashboard1.png" alt="Chartify Dashboard" width="100%">
</p>

<h3 align="center">Create. Analyze. Visualize.</h3>

<p align="center">
  A modern chart visualization studio for creating, managing, and processing data-driven charts.
</p>

<p align="center">
  <img src="assets/dashboard2.png" alt="Chartify Dashboard" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Chart.js-4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express">
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square">
</p>

---

## Overview

Chartify is a chart visualization studio built with React, TypeScript, and Chart.js.

It provides tools to create, customize, analyze, and manage chart projects through a modern dashboard.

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

| Component | Description |
|---|---|
| Frontend | React and TypeScript dashboard |
| Core Engine | Data parsing, analysis, validation, and chart generation |
| Chart Adapter | Converts chart specifications into Chart.js configurations |
| Backend API | Express-based API for chart processing and project management |
| Database | SQLite with Prisma ORM |

## Tech Stack

### Frontend

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,typescript,sass" alt="Frontend Technologies">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Zod-3E67B1?style=flat-square">
  <img src="https://img.shields.io/badge/Create_React_App-09D3AC?style=flat-square&logo=createreactapp&logoColor=white">
</p>

### Backend

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express,prisma,sqlite" alt="Backend Technologies">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/REST_API-005571?style=flat-square">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
</p>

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

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Yusef0011/Chartify.git
cd Chartify
```

**2. Install frontend dependencies**

```bash
npm install
```

**3. Install backend dependencies**

```bash
cd backend
npm install
```

**4. Configure the database**

Configure the required environment variables and Prisma database settings according to the backend configuration.

Generate the Prisma Client and apply the database migrations using the Prisma CLI.

**5. Start the backend**

```bash
npm run dev
```

**6. Start the frontend**

Open another terminal in the project root:

```bash
npm start
```

## Production Build

Frontend:

```bash
npm run build
```

Backend:

```bash
cd backend
npm run build
```

## Data Storage

Chartify supports browser-based storage and backend project persistence.

- JSON project import and export.
- Backend project storage.
- PNG chart export.
- Browser-based local storage.

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a Pull Request.

## Author

<p align="center">
  <a href="https://github.com/Yusef0011">
    <img src="https://img.shields.io/badge/GitHub-P%20O%20L%20M%20A%20X-181717?style=for-the-badge&logo=github&logoColor=white">
  </a>
</p>

## License

This project is licensed under the MIT License.

---

<p align="center">
  <b>Chartify — Turn Data Into Visual Stories.</b>
  <br>
  Built by P O L M A X
</p>