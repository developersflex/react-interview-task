# Flex Business Solutions Tech Test - Inventory Management

## Overview
This project is a ReactJS inventory management app built for the Flex Business Solutions tech test. It allows users to view, create, and manage job sites and their inventories, following the provided Figma design.

## Features
- List job sites with status
- Create new job sites with categories
- Search/filter job sites
- Inventory dashboard for each job site
- Edit inventory items in a modal
- State management with Redux Toolkit
- Responsive, Figma-matching UI
- Unit tests for key components and hooks

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Installation
```bash
npm install
```

### Running the App
```bash
npm start
```

### Running Tests
```bash
npm test
```

## Project Structure
- `src/components/` - Reusable UI components
- `src/pages/` - Main app pages (Home, Jobsite, etc.)
- `src/data/` - Centralized data/constants
- `src/hooks/` - Custom React hooks
- `src/store/` - Redux store and slices
- `src/assets/` - Images and static assets

## Answers to Task Questions

### How might you make this app more secure?
- **Authentication & Authorization:** Integrate user authentication (e.g., JWT, OAuth) and restrict access to sensitive routes and actions.
- **Input Validation & Sanitization:** Validate and sanitize all user input on both client and server to prevent XSS and injection attacks.
- **HTTPS:** Serve the app over HTTPS to encrypt data in transit.
- **Dependency Management:** Keep dependencies up to date and monitor for vulnerabilities.
- **Environment Variables:** Store sensitive config (API keys, secrets) in environment variables, not in the codebase.
- **CORS & CSRF Protection:** Configure CORS properly and implement CSRF protection for API endpoints.

### How would you make this solution scale to millions of records?
- **Backend Pagination & Filtering:** Implement server-side pagination, filtering, and sorting to only fetch and display a subset of records at a time.
- **Virtualized Lists:** Use UI virtualization libraries (e.g., react-window, react-virtualized) to efficiently render large lists in the browser.
- **Efficient Data Fetching:** Use caching, lazy loading, and data-fetching strategies (e.g., SWR, React Query) to minimize network and rendering overhead.
- **Database Optimization:** Use indexed queries and optimized database schemas on the backend.
- **Microservices & Load Balancing:** For very large scale, split backend into microservices and use load balancers to distribute traffic.
- **Cloud Infrastructure:** Deploy on scalable cloud infrastructure (e.g., AWS, Azure, GCP) with autoscaling and CDN support.


