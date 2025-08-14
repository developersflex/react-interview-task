# React Interview Task

A React-based dashboard application built with TypeScript, Vite, and PrimeReact components. This project demonstrates a modern React application with job site management and inventory tracking features.

## 🚀 Features

- **Dashboard Module**: Job site management with status tracking and service management
- **Inventory Module**: Category-based inventory management system
- **Modern UI**: Built with PrimeReact components and PrimeFlex CSS framework
- **Form Handling**: React Hook Form with Yup validation
- **API Integration**: Axios for HTTP requests with mock data support
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1, TypeScript 5.8.3
- **Build Tool**: Vite 7.1.0
- **UI Framework**: PrimeReact 10.9.6, PrimeFlex 4.0.0
- **Form Management**: React Hook Form 7.62.0, Yup 1.7.0
- **HTTP Client**: Axios 1.11.0
- **Routing**: React Router DOM 7.8.0
- **Styling**: SCSS with Sass Embedded
- **Backend**: JSON Server for mock API

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd react-interview-task
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

You need to run both the frontend and backend servers:

#### Option A: Run Both Servers (Recommended)

```bash
# Terminal 1: Start the JSON Server (Backend)
npm run server

# Terminal 2: Start the React Development Server (Frontend)
npm run dev
```

#### Option B: Run Server.js Directly

```bash
# Terminal 1: Start the custom server with delay
node server.js

# Terminal 2: Start the React Development Server
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000 (Custom Server)

## 📁 Project Structure

```
react-interview-task/
├── public/                     # Static assets
│   └── vite.svg
├── src/                        # Source code
│   ├── assets/                 # Images and static files
│   │   ├── empty-box.png
│   │   └── react.svg
│   ├── axios/                  # API configuration
│   │   └── api.js             # Axios setup and interceptors
│   ├── components/             # Reusable components
│   │   ├── buttons/
│   │   │   └── ActionButton.tsx
│   │   ├── fields/
│   │   │   └── CustomizedInput.tsx
│   │   └── Loading.tsx
│   ├── helpers/                # Utility functions
│   │   └── helpers.js
│   ├── modules/                # Feature modules
│   │   ├── dashboard/          # Dashboard module
│   │   │   ├── components/     # Dashboard-specific components
│   │   │   │   ├── JobSiteTable.tsx
│   │   │   │   ├── JobStatusBadge.tsx
│   │   │   │   ├── JobStatusCard.tsx
│   │   │   │   ├── ServiceDropdown.tsx
│   │   │   │   └── StatusDropdown.tsx
│   │   │   ├── models/         # Data models and mock data
│   │   │   │   └── mockData.js
│   │   │   ├── pages/          # Page components
│   │   │   │   └── Dashboard.tsx
│   │   │   ├── popups/         # Modal components
│   │   │   │   └── CreateJobSitePopup.tsx
│   │   │   └── styles/         # SCSS styles for dashboard
│   │   │       ├── create-job-site-popup.scss
│   │   │       ├── dashboard.scss
│   │   │       ├── job-site-table.scss
│   │   │       ├── job-status-badge.scss
│   │   │       ├── job-status-card.scss
│   │   │       ├── service-dropdown.scss
│   │   │       └── status-dropdown.scss
│   │   └── inventory/          # Inventory module
│   │       ├── components/     # Inventory-specific components
│   │       │   ├── CategoryOption.tsx
│   │       │   └── InventoryDetails.tsx
│   │       ├── models/         # Data models
│   │       │   └── mockData.js
│   │       ├── pages/          # Page components
│   │       │   └── Inventory.tsx
│   │       ├── popups/         # Modal components
│   │       │   └── EditCategoryItemPopup.tsx
│   │       └── styles/         # SCSS styles for inventory
│   │           ├── category-option.scss
│   │           ├── edit-category-item-popup.scss
│   │           ├── inventory-details.scss
│   │           └── inventory.scss
│   ├── styles/                 # Global styles
│   │   ├── action-button.scss
│   │   ├── customized-input.scss
│   │   ├── forms.scss
│   │   └── loading.scss
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # App-specific styles
│   ├── index.css               # Global CSS
│   ├── main.tsx                # Application entry point
│   └── vite-env.d.ts           # Vite type definitions
├── db.json                     # JSON Server database file
├── server.js                   # Custom JSON Server with delay
├── package.json                # Project dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite build configuration
└── eslint.config.js            # ESLint configuration
```

## 🔧 Configuration Files

- **`vite.config.ts`**: Vite build configuration with React plugin
- **`tsconfig.json`**: TypeScript compiler options
- **`eslint.config.js`**: ESLint rules and TypeScript integration
- **`db.json`**: Mock database for JSON Server
- **`server.js`**: Custom JSON Server with artificial delay

## 🌐 API Endpoints

The application uses JSON Server to provide mock API endpoints:

- **Job Sites**: `/jobSites` - CRUD operations for job sites
- **Inventory**: `/inventory` - CRUD operations for inventory items

 Questions & Answers

### 1. How might you make this app more secure?

#### Authentication & Authorization

#### API Security

#### Data Protection

#### Frontend Security

### 2. How would you make this solution scale to millions of records?

#### Database Optimization

#### Caching Strategy

#### API Performance

#### Frontend Optimization

#### Infrastructure Scaling
