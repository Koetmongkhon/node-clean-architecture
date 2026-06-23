# Clean Architecture Node.js API

A scalable Node.js + TypeScript backend built using Clean Architecture principles with clear separation of concerns between Domain, Application, Infrastructure, and Presentation layers.

## Project Structure

```bash
src/
├── domain/              # Business rules, entities, value objects
├── application/         # Use cases, interfaces, DTOs
├── infrastructure/      # External systems (DB, config, services)
│   └── config/          # App configuration (env handling)
├── presentation/        # HTTP layer (controllers, routes)
└── main.ts              # Application entry point
```

## Configuration

This project uses environment variables loaded via dotenv.

| ENV Name | Description | type | Default |
| -------- | ----------- | ---- | ------- |
| PORT | http port | integer | 8080 |

## Architecture Principles

This project follows Clean Architecture rules:

Domain layer has no external dependencies
Application layer contains business use cases
Infrastructure layer handles DB, config, external services
Presentation layer handles HTTP (controllers/routes)

## Tech Stack

- Node.js
- TypeScript
- Express
- dotenv

## Getting Started

### Install dependencies

```bash
npm install
```

### Setup environment variables

```bash
cp .env.example .env
```

### Run in development

```bash
npm run dev
```

### Build and run production

```bash
npm run build
npm start
```

## Design Notes

Why this structure?

- Keeps business logic independent from frameworks
- Improves testability
- Makes system easier to scale
- Allows infrastructure swapping without touching core logic

### Configuration Rules

- Environment variables are only accessed in Infrastructure layer
- Domain and Application layers never use process.env
- Config is centralized in infrastructure/config

### Testing Strategy

- Unit test use cases in Application layer
- Mock dependencies using interfaces
- Keep infrastructure tests separate (integration tests)

### Future Improvements

- Add config validation (Zod or Joi)
- Add dependency injection container
- Add logging system
- Add Docker support
- Add CI/CD pipeline

### License

MIT
