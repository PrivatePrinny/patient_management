# Patient Management Application

A React + TypeScript application for viewing and managing patient information from a FHIR server.

## Prerequisites

- Node.js 18+
- npm or yarn

## Setup

### 1. Configure Environment Variables

Navigate to the `client` directory and create a `.env` file:

```bash
cd client
```

Copy from the example:

```bash
cp .env.example .env
```

Edit `.env` and set your FHIR server base URL:

```env
VITE_FHIR_BASE_URL=https://hapi.fhir.org/baseR4
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
client/
├── src/
│   ├── components/     # React components
│   ├── data/          # TypeScript type definitions
│   ├── App.tsx        # Main app component
│   └── main.tsx       # Entry point
├── .env               # Environment variables (local, not committed)
├── .env.example       # Environment variables template
└── package.json
```

## Features

- View patient list from FHIR server
- View detailed patient information
- Display clinical details and summaries
- Responsive Bootstrap UI

## Technologies

- React 19
- TypeScript
- Vite
- Bootstrap 5
- FHIR API integration
