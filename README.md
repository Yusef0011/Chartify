# ✦ CHARTIFY

<h3 align="center">Turn Data Into Visual Stories.</h3>

<p align="center">
  A modern chart visualization studio designed to create, customize, analyze, and manage data-driven visualizations.
</p>

<p align="center">
  <img src="assets/chartify-preview.jpeg" alt="Chartify Dashboard Preview" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.1.0-A855F7?style=for-the-badge">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/License-MIT-22D3EE?style=for-the-badge">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express">
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite">
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-technology-stack">Tech Stack</a> •
  <a href="#-getting-started">Installation</a> •
  <a href="#-project-structure">Structure</a>
</p>

---

## ✦ Overview

**Chartify** is a full-stack chart visualization studio built with React, TypeScript, Chart.js, and a Node.js backend.

It brings chart creation, data customization, project management, and visualization tools together in one workspace.

Whether you're working with simple datasets or managing multiple chart projects, Chartify provides a clean and interactive environment to turn raw data into meaningful visual stories.

## ✦ Features

### 📊 Chart Creation & Customization
- Create Line, Bar, Pie, Doughnut, and Area charts.
- Customize chart titles, labels, colors, and datasets.
- Preview visualizations with smooth animations.
- Export charts as high-quality PNG images.

### ⚡ Dashboard & Productivity
- Create charts instantly using built-in templates.
- Manage multiple chart projects.
- Import and export chart configurations using JSON.
- Save and load projects through the backend API.
- Browser-based local storage support.

### 🛡️ Data Validation
- Detect missing chart titles and datasets.
- Identify empty labels and invalid values.
- Detect duplicate data labels.
- Display validation feedback directly inside the editor.

### ✨ User Experience
- Neon Aurora-inspired interface.
- Custom toast notifications and confirmation dialogs.
- Undo chart deletion within 5 seconds.
- Interactive editor with real-time updates.
- Responsive dashboard layout.
- Smooth transitions and visual feedback.

## ✦ Technology Stack

### Frontend

<p>
  <img src="https://skillicons.dev/icons?i=react,typescript,sass" alt="Frontend Stack">
</p>

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Type safety |
| Chart.js | Chart rendering |
| React Chart.js 2 | React chart integration |
| SCSS | Styling and design |
| Zod | Data validation |

### Backend

<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express,prisma,sqlite" alt="Backend Stack">
</p>

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express 5 | REST API |
| Prisma | Database ORM |
| SQLite | Database |
| TypeScript | Backend development |

## ✦ Architecture

| Layer | Responsibility |
|---|---|
| Frontend | Dashboard and chart editor |
| Core Engine | Parsing, analysis, generation, and validation |
| Chart Adapter | Converts chart configurations into Chart.js data |
| Backend API | Project management and data processing |
| Database | Persistent project storage |

## ✦ Project Structure

```text
Chartify/
│
├── backend/
│   ├── prisma/
│   ├── generated/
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
│   ├── components/
│   │   ├── ChartEditor/
│   │   ├── ChartPreview/
│   │   └── Notifications/
│   ├── core/
│   │   ├── analyzer/
│   │   ├── generator/
│   │   ├── parser/
│   │   ├── schemas/
│   │   ├── types/
│   │   └── validation/
│   ├── features/
│   ├── services/
│   └── styles/
│
├── assets/
├── package.json
└── README.md
```

## ✦ Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Yusef0011/Chartify.git
cd Chartify
```

### 2. Install Dependencies

Frontend:

```bash
npm install
```

Backend:

```bash
cd backend
npm install
cd ..
```

### 3. Configure the Backend

Configure the required environment variables and database settings.

Generate the Prisma Client and apply the database migrations according to your Prisma schema and project configuration.

### 4. Start the Backend

Open a terminal in the backend directory:

```bash
cd backend
npm run dev
```

### 5. Start the Frontend

Open another terminal in the project root:

```bash
npm start
```

The frontend development server will start using the configured React development environment.

## ✦ Production Build

Build the frontend:

```bash
npm run build
```

Build the backend:

```bash
npm --prefix backend run build
```

## ✦ Data Management

Chartify supports multiple ways to manage chart data and projects:

- JSON import and export.
- PNG chart export.
- Browser-based local storage.
- Backend project persistence.
- Database-backed project management.

## ✦ Roadmap

Some ideas for future development:

- [ ] More chart types and visualization options.
- [ ] Advanced data filtering and analysis.
- [ ] Dashboard customization.
- [ ] Improved project organization.
- [ ] Additional export formats.

## ✦ Contributing

Contributions, suggestions, and bug reports are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a Pull Request.

## ✦ Author

<p align="center">
  <a href="https://github.com/Yusef0011">
    <img src="https://img.shields.io/badge/Developed%20by-P%20O%20L%20M%20A%20X-A855F7?style=for-the-badge&logo=github&logoColor=white">
  </a>
</p>

## ✦ License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  <b>CHARTIFY</b>
  <br>
  <i>Turn Data Into Visual Stories.</i>
  <br><br>
  Built with passion by <b>P O L M A X</b>
</p>