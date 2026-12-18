# NOVA STORE – Enterprise Deployment Platform

A demonstration e-commerce platform built to practice production deployment, CI/CD automation, containerization, and deployment security.

## Project Overview

NOVA STORE is an online store prototype developed with Next.js, React, TypeScript, and Tailwind CSS.

### Features
- Homepage and product catalogue
- Product detail pages
- Shopping cart using browser local storage
- Demo login and registration pages
- Product inventory dashboard
- Custom error and 404 pages

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Docker
- GitHub Actions
- Vitest
- ESLint
- Vercel (planned deployment platform)
- Sentry (planned monitoring integration)

## Requirements

- Node.js 24
- npm
- Docker Desktop (for container deployment)

## Getting Started

Clone the repository:

```bash
git clone https://github.com/omerr420/enterprise-deployment-platform.git
cd enterprise-deployment-platform
```

Install dependencies:

```bash
npm ci
```

Create your local environment file:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests |
| `npm run build` | Create production build |
| `npm start` | Start production server |

## Docker Deployment

Build the Docker image:

```bash
docker build -t nova-store:latest .
```

Run the container:

```bash
docker run -p 3000:3000 nova-store:latest
```

Open http://localhost:3000.

## CI/CD

GitHub Actions workflow is located at `.github/workflows/ci.yml`.

It runs:
- Unit tests
- ESLint
- Production build
- npm security audit

The workflow is triggered by pushes and pull requests targeting `main` and `develop`.

## Environment Variables

See `.env.example` for the required variable names.

Never commit real credentials, API keys, or secrets. Configure production secrets in the deployment platform.

## Security

The project configures several HTTP security headers and uses a non-root user in its Docker runtime.

Dependency auditing is performed with `npm audit`.

## Current Limitations

This is a demonstration project, not a production-ready online store.

- Login and registration are demo interfaces; real authentication is not implemented.
- The cart uses browser local storage.
- Payment processing is not implemented.
- Admin authorization is not implemented.
- Sentry, analytics, and Core Web Vitals integrations require configuration.
- Staging and production deployment automation remain to be implemented.

No PCI DSS compliance is claimed.

## Deployment Documentation

See [DEPLOYMENT-INSIGHTS.md](./DEPLOYMENT-INSIGHTS.md) for deployment architecture, environments, CI/CD, security, and production-readiness notes.

## Repository

https://github.com/omerr420/enterprise-deployment-platform