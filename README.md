# Trip Planner API

A RESTful backend application for managing trips, destinations, daily itineraries, and travel expenses. It calculates travel budgets and provides destination weather information.

## Features

- **Authentication:** User registration, login, password hashing, and JWT authentication.
- **User Management:** Retrieve and update user profiles.
- **Trip Management:** Create, retrieve, update, and delete trips.
- **Destinations:** Manage multiple destinations within a trip.
- **Itinerary:** Organize daily activities with estimated costs.
- **Expenses:** Track accommodation, transport, food, and activity expenses.
- **Budget Calculation:** Calculate estimated expenses, actual expenses, remaining budget, and budget utilization.
- **Budget Strategies:** Support fixed, per-person, and daily budget calculations.
- **Weather:** Retrieve destination weather information through Open-Meteo.
- **API Documentation:** Interactive Swagger UI.
- **Containerization:** Docker Compose configuration for the API and PostgreSQL.

## Technology Stack

| Component | Technology |
|---|---|
| Runtime | Node.js |
| Language | TypeScript |
| Framework | Express.js |
| Database | PostgreSQL |
| ORM | Sequelize |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| Validation | Zod |
| Testing | Vitest, Supertest |
| API Documentation | Swagger / OpenAPI |
| Containerization | Docker, Docker Compose |

## Architecture

The application follows a **Layered Architecture** to separate HTTP handling, business logic, database operations, and persistence.

```text
                   Client
                     |
                     v
          PRESENTATION LAYER
          Routes · Controllers
               Middleware
                     |
                     v
          BUSINESS LOGIC LAYER
          Services · Business Rules
               Design Patterns
                     |
                     v
           DATA ACCESS LAYER
          Repository Interfaces
          Sequelize Repositories
                     |
                     v
             DATABASE LAYER
                 PostgreSQL
```

### Layer Responsibilities

| Layer | Components | Responsibility |
|---|---|---|
| Presentation | Routes, Controllers, Middleware | Define endpoints, handle HTTP requests, validate input, and manage authentication and errors. |
| Business Logic | Services | Implement business rules and coordinate application operations. |
| Data Access | Repositories | Encapsulate database queries and persistence operations. |
| Database | Sequelize Models, PostgreSQL | Define data entities, relationships, and persistent storage. |

**Architectural principles:**

- Controllers handle HTTP requests and responses; they do not contain business logic.
- Services implement business rules and do not execute database queries directly.
- Repositories encapsulate Sequelize operations.
- Services depend on repository interfaces rather than concrete database implementations.
- Dependency injection is used to manage service dependencies.

## Design Patterns

Five design patterns are implemented to address specific application requirements.

### 1. Factory Pattern — Expense Creation

**Problem:** The application supports different categories of travel expenses, each with its own type and associated details.

**Implementation:** `ExpenseFactory` creates expense objects based on their category.

Supported types:

- Accommodation
- Transport
- Food
- Activity

This centralizes expense creation and avoids scattering category-selection logic throughout the application.

### 2. Strategy Pattern — Budget Calculation

**Problem:** Travel budgets can be calculated using different allocation methods.

**Implementation:** Each strategy implements a common `BudgetStrategy` interface.

| Strategy | Calculation |
|---|---|
| Fixed | Total budget |
| Per-person | Total budget / Number of people |
| Daily | Total budget / Number of trip days |

The `BudgetService` selects the appropriate strategy at runtime.

This allows new budget calculation methods to be introduced without changing the existing strategies.

### 3. Repository Pattern — Data Access

**Problem:** Business logic should remain independent of database implementation details.

**Implementation:** Repository interfaces define data access contracts, while Sequelize repositories implement them.

Repositories are provided for:

- Users
- Trips
- Destinations
- Itineraries
- Expenses

Services use these abstractions to perform database operations without directly depending on Sequelize queries.

### 4. Adapter Pattern — Weather Integration

**Problem:** External weather providers may have different APIs and response formats.

**Implementation:** The `WeatherProvider` interface defines a common contract, implemented by `OpenMeteoWeatherAdapter`.

The adapter handles communication with Open-Meteo and maps its responses into the application's expected weather format.

This isolates external API dependencies from the business logic.

### 5. Observer Pattern — Trip Events

**Problem:** Trip-related events may need to trigger additional processes without tightly coupling those processes to the trip service.

**Implementation:** `TripEventPublisher` manages event subscribers and notifies them when a trip is created.

The current implementation includes `ConsoleTripCreatedObserver`, which logs trip creation events.

Additional observers can be introduced without changing the event publisher's core notification mechanism.

## Project Structure

```text
src/
├── config/
│   ├── database.ts
│   ├── environment.ts
│   └── swagger.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   ├── validate.middleware.ts
│   └── error.middleware.ts
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── trips/
│   ├── destinations/
│   ├── itinerary/
│   ├── expenses/
│   ├── budget/
│   └── weather/
│
├── patterns/
│   ├── adapters/
│   ├── factories/
│   ├── observers/
│   └── strategies/
│
├── utils/
├── app.ts
└── server.ts

tests/
├── unit/
├── integration/
└── setup.ts
```

Each business module contains its relevant controllers, services, repositories, models, validation schemas, and routes as applicable.

## Getting Started

### Prerequisites

- Node.js 24
- npm
- PostgreSQL

For Docker-based execution:

- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/tanvir-005/Trip-Planner-API.git
cd trip-planner-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=trip_planner
DB_USER=trip_user
DB_PASS=trip_password

JWT_SECRET=replace_with_a_secret_of_at_least_32_characters
```

Generate a secure JWT secret:

```bash
openssl rand -hex 32
```

Use the generated value for `JWT_SECRET`. Do not commit your `.env` file.

### 4. Configure PostgreSQL

Create a PostgreSQL database and user matching the environment variables.

Alternatively, start the database using Docker Compose:

```bash
docker compose up -d db
```

### 5. Start the development server

```bash
npm run dev
```

The API runs at:

```text
http://localhost:3000
```

## Docker

Docker Compose runs the API and PostgreSQL together.

Configure the required environment variables in `.env`, then run:

```bash
docker compose up --build -d
```

Useful commands:

```bash
# Check container status
docker compose ps

# View API logs
docker compose logs -f api

# View database logs
docker compose logs -f db

# Stop containers
docker compose down

# Stop containers and remove database volume
docker compose down -v
```

**Note:** Removing the volume permanently deletes the stored PostgreSQL data.

## API Endpoints

Base URL:

```text
http://localhost:3000
```

Interactive API documentation:

```text
http://localhost:3000/api-docs
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API availability |

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Authenticate and receive a JWT | No |

### User Profile

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/me` | Retrieve current user |
| PATCH | `/api/users/me` | Update current user |

### Trips

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/trips` | Create a trip |
| GET | `/api/trips` | List user's trips |
| GET | `/api/trips/:id` | Retrieve a trip |
| PATCH | `/api/trips/:id` | Update a trip |
| DELETE | `/api/trips/:id` | Delete a trip |

### Destinations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/trips/:tripId/destinations` | Add a destination |
| GET | `/api/trips/:tripId/destinations` | List destinations |
| GET | `/api/trips/:tripId/destinations/:destinationId` | Retrieve a destination |
| PATCH | `/api/trips/:tripId/destinations/:destinationId` | Update a destination |
| DELETE | `/api/trips/:tripId/destinations/:destinationId` | Delete a destination |

### Itinerary

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/trips/:tripId/itinerary` | Add an activity |
| GET | `/api/trips/:tripId/itinerary` | List activities |
| GET | `/api/trips/:tripId/itinerary/:itineraryId` | Retrieve an activity |
| PATCH | `/api/trips/:tripId/itinerary/:itineraryId` | Update an activity |
| DELETE | `/api/trips/:tripId/itinerary/:itineraryId` | Delete an activity |

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/trips/:tripId/expenses` | Add an expense |
| GET | `/api/trips/:tripId/expenses` | List expenses |
| GET | `/api/trips/:tripId/expenses/:expenseId` | Retrieve an expense |
| PATCH | `/api/trips/:tripId/expenses/:expenseId` | Update an expense |
| DELETE | `/api/trips/:tripId/expenses/:expenseId` | Delete an expense |

Supported expense types:

- `ACCOMMODATION`
- `TRANSPORT`
- `FOOD`
- `ACTIVITY`

Each type has its own required `details` fields, validated before creation.

### Budget Summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/trips/:tripId/summary` | Retrieve budget summary |

Optional query parameters:

| Parameter | Values | Default |
|---|---|---|
| `strategy` | `fixed`, `per-person`, `daily` | `fixed` |
| `people` | Positive integer | `1` |

Example:

```text
GET /api/trips/1/summary?strategy=per-person&people=3
```

The summary includes:

- Total budget
- Budget allocation
- Total estimated expense
- Total actual expense
- Remaining budget
- Budget utilization percentage

### Weather

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/trips/:tripId/weather` | Retrieve destination weather |

Optional query parameter:

- `location`: Specify a location. If omitted, the first saved destination is used.

Example:

```text
GET /api/trips/1/weather?location=Cox's%20Bazar
```

### Authentication

All endpoints except registration, login, health check, and Swagger documentation require JWT authentication.

Include the token in the request header:

```text
Authorization: Bearer <JWT>
```

## Validation and Error Handling

- Zod validates request bodies, route parameters, and query parameters.
- JWT middleware protects authenticated routes.
- Trip-related resources are accessed within the authenticated user's ownership scope.
- Centralized error middleware handles application errors.
- Unmatched routes return a 404 response.

## Testing

The project uses Vitest for unit testing and Supertest for API integration testing.

```bash
# Run tests in watch mode
npm test

# Run all tests once
npm run test:run

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Compile TypeScript |
| `npm start` | Start compiled application |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run all tests once |
| `npm run test:unit` | Run unit tests |
| `npm run test:integration` | Run integration tests |

## Implementation Notes

- Sequelize synchronizes database models at application startup in the current implementation.
- The application validates required environment variables before starting.
- Weather information is provided by the Open-Meteo integration.
- The Observer implementation currently uses a console listener.
- Keep credentials and environment files out of version control.
