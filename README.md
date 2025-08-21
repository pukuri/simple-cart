# Simple Cart - React TypeScript Docker App

A modern, dockerized React TypeScript application with routing, Vite, Tailwind CSS, and ESLint.

## Features

- ⚛️ React 18
- 🔷 TypeScript
- 🛣️ React Router DOM for navigation
- ⚡ Vite for fast development
- 🎨 Tailwind CSS for styling
- 🐳 Docker & Docker Compose
- 📏 ESLint for code quality
- 🔥 Hot Module Replacement (HMR)

## Quick Start

### Prerequisites

- Docker and Docker Compose installed on your machine

### Running with Docker Compose (Recommended)

1. Clone this repository
2. Run the application:

```bash
npm run docker:dev
```

This will build the Docker image and start the development server on `http://localhost:3000`.

### Alternative Docker Commands

Build and run manually:

```bash
# Build the Docker image
npm run docker:build

# Run the container
npm run docker:run
```

### Local Development (without Docker)

If you prefer to run locally:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking
- `npm run docker:build` - Build Docker image
- `npm run docker:run` - Run Docker container
- `npm run docker:dev` - Run with Docker Compose

## Project Structure

```
├── src/
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles with Tailwind
├── public/              # Static assets
├── Dockerfile           # Docker configuration
├── docker-compose.yml   # Docker Compose configuration
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Docker** - Containerization
- **ESLint** - Code linting

## Docker Configuration

The Docker setup includes:
- Multi-stage build for optimization
- Hot reload support in development
- Volume mounting for live code changes
- Proper port mapping (3000:3000)

## Customization

### Tailwind CSS
Modify `tailwind.config.js` to customize your design system.

### TypeScript
Adjust `tsconfig.json` for your TypeScript preferences.

### ESLint
Update `.eslintrc.cjs` to modify linting rules.

## License

MIT
