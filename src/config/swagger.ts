import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  // swagger-jsdoc requires this array even when all paths are defined inline below.
  apis: [],
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Trip Planner API",
      version: "1.0.0",
      description:
        "API for authentication, user profiles, trips, destinations, itineraries, expenses, budget summaries, and destination weather.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local development server",
      },
    ],
    tags: [
      { name: "System", description: "Health check" },
      { name: "Authentication", description: "Registration and login" },
      { name: "Users", description: "Authenticated user profile" },
      { name: "Trips", description: "Trip management" },
      { name: "Destinations", description: "Destinations belonging to a trip" },
      { name: "Itinerary", description: "Daily activities belonging to a trip" },
      { name: "Expenses", description: "Trip expense management" },
      { name: "Budget", description: "Trip budget summary" },
      { name: "Weather", description: "Weather for a trip destination" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Paste the JWT access token returned by login.",
        },
      },
      schemas: {
        Error: {
          type: "object",
          properties: {
            message: { type: "string", example: "Validation failed" },
          },
        },
        User: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Tanvir" },
            email: { type: "string", format: "email", example: "tanvir@example.com" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        RegisterRequest: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string", minLength: 2, maxLength: 100, example: "Tanvir" },
            email: { type: "string", format: "email", example: "tanvir@example.com" },
            password: { type: "string", minLength: 8, example: "password123" },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", format: "email", example: "tanvir@example.com" },
            password: { type: "string", example: "password123" },
          },
        },
        LoginResponse: {
          type: "object",
          properties: {
            message: { type: "string", example: "Login successful" },
            data: {
              type: "object",
              properties: {
                user: { $ref: "#/components/schemas/User" },
                token: { type: "string", description: "JWT access token" },
              },
            },
          },
        },
        TripInput: {
          type: "object",
          required: ["title", "startDate", "endDate", "budget"],
          properties: {
            title: { type: "string", minLength: 2, maxLength: 150, example: "Cox's Bazar trip" },
            startDate: { type: "string", format: "date", example: "2026-12-20" },
            endDate: { type: "string", format: "date", example: "2026-12-24" },
            budget: { type: "number", minimum: 0, exclusiveMinimum: true, example: 20000 },
          },
        },
        TripUpdate: {
          type: "object",
          minProperties: 1,
          properties: {
            title: { type: "string", minLength: 2, maxLength: 150 },
            startDate: { type: "string", format: "date" },
            endDate: { type: "string", format: "date" },
            budget: { type: "number", minimum: 0, exclusiveMinimum: true },
          },
        },
        Trip: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            title: { type: "string", example: "Cox's Bazar trip" },
            startDate: { type: "string", format: "date", example: "2026-12-20" },
            endDate: { type: "string", format: "date", example: "2026-12-24" },
            // Sequelize DECIMAL values are serialized as strings in model responses.
            budget: { type: "number", example: 20000 },
            userId: { type: "integer", example: 1 },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        DestinationInput: {
          type: "object",
          required: ["name", "location"],
          properties: {
            name: { type: "string", minLength: 2, maxLength: 150, example: "Himchari" },
            location: { type: "string", minLength: 2, maxLength: 255, example: "Cox's Bazar, Bangladesh" },
            description: { type: "string", maxLength: 1000, example: "Waterfall and hill viewpoint" },
          },
        },
        DestinationUpdate: {
          type: "object",
          minProperties: 1,
          properties: {
            name: { type: "string", minLength: 2, maxLength: 150 },
            location: { type: "string", minLength: 2, maxLength: 255 },
            description: { type: "string", maxLength: 1000 },
          },
        },
        Destination: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Himchari" },
            location: { type: "string", example: "Cox's Bazar, Bangladesh" },
            description: { type: "string", nullable: true, example: "Waterfall and hill viewpoint" },
            tripId: { type: "integer", example: 1 },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        ItineraryInput: {
          type: "object",
          required: ["title", "date"],
          properties: {
            title: { type: "string", minLength: 2, maxLength: 150, example: "Visit Inani Beach" },
            description: { type: "string", maxLength: 1000 },
            date: { type: "string", format: "date", example: "2026-12-22" },
            estimatedCost: { type: "number", minimum: 0, default: 0, example: 1500 },
          },
        },
        ItineraryUpdate: {
          type: "object",
          minProperties: 1,
          properties: {
            title: { type: "string", minLength: 2, maxLength: 150 },
            description: { type: "string", maxLength: 1000 },
            date: { type: "string", format: "date" },
            estimatedCost: { type: "number", minimum: 0 },
          },
        },
        Itinerary: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            title: { type: "string", example: "Visit Inani Beach" },
            description: { type: "string", nullable: true },
            date: { type: "string", format: "date", example: "2026-12-22" },
            // Sequelize DECIMAL values are serialized as strings in model responses.
            estimatedCost: { type: "string", example: "1500.00" },
            tripId: { type: "integer", example: 1 },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        ExpenseInput: {
          oneOf: [
            {
              type: "object",
              required: ["title", "amount", "date", "type", "details"],
              properties: {
                title: { type: "string", minLength: 2, maxLength: 150, example: "Hotel booking" },
                amount: { type: "number", minimum: 0, exclusiveMinimum: true, example: 3000 },
                date: { type: "string", format: "date", example: "2026-12-20" },
                description: { type: "string", maxLength: 1000 },
                type: { type: "string", enum: ["ACCOMMODATION"] },
                details: {
                  type: "object",
                  required: ["accommodationName", "nights"],
                  properties: {
                    accommodationName: { type: "string", example: "Sea View Hotel" },
                    nights: { type: "integer", minimum: 1, example: 2 },
                  },
                },
              },
            },
            {
              type: "object",
              required: ["title", "amount", "date", "type", "details"],
              properties: {
                title: { type: "string", minLength: 2, maxLength: 150 },
                amount: { type: "number", minimum: 0, exclusiveMinimum: true },
                date: { type: "string", format: "date" },
                description: { type: "string", maxLength: 1000 },
                type: { type: "string", enum: ["TRANSPORT"] },
                details: {
                  type: "object",
                  required: ["mode", "origin", "destination"],
                  properties: {
                    mode: { type: "string", example: "Bus" },
                    origin: { type: "string", example: "Dhaka" },
                    destination: { type: "string", example: "Cox's Bazar" },
                  },
                },
              },
            },
            {
              type: "object",
              required: ["title", "amount", "date", "type", "details"],
              properties: {
                title: { type: "string", minLength: 2, maxLength: 150 },
                amount: { type: "number", minimum: 0, exclusiveMinimum: true },
                date: { type: "string", format: "date" },
                description: { type: "string", maxLength: 1000 },
                type: { type: "string", enum: ["FOOD"] },
                details: {
                  type: "object",
                  required: ["mealType"],
                  properties: {
                    vendor: { type: "string" },
                    mealType: { type: "string", example: "Lunch" },
                  },
                },
              },
            },
            {
              type: "object",
              required: ["title", "amount", "date", "type", "details"],
              properties: {
                title: { type: "string", minLength: 2, maxLength: 150 },
                amount: { type: "number", minimum: 0, exclusiveMinimum: true },
                date: { type: "string", format: "date" },
                description: { type: "string", maxLength: 1000 },
                type: { type: "string", enum: ["ACTIVITY"] },
                details: {
                  type: "object",
                  required: ["activityName"],
                  properties: {
                    activityName: { type: "string", example: "Beach activities" },
                    location: { type: "string" },
                  },
                },
              },
            },
          ],
        },
        ExpenseUpdate: {
          type: "object",
          minProperties: 1,
          properties: {
            title: { type: "string", minLength: 2, maxLength: 150 },
            amount: { type: "number", minimum: 0, exclusiveMinimum: true },
            date: { type: "string", format: "date" },
            description: { type: "string", maxLength: 1000 },
          },
        },
        Expense: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            title: { type: "string", example: "Hotel booking" },
            // Sequelize DECIMAL values are serialized as strings in model responses.
            amount: { type: "string", example: "3000.00" },
            type: { type: "string", enum: ["ACCOMMODATION", "TRANSPORT", "FOOD", "ACTIVITY"] },
            date: { type: "string", format: "date" },
            description: { type: "string", nullable: true },
            details: { type: "object", additionalProperties: true },
            tripId: { type: "integer", example: 1 },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        BudgetSummary: {
          type: "object",
          properties: {
            strategy: { type: "string", enum: ["fixed", "per-person", "daily"] },
            totalBudget: { type: "number", example: 20000 },
            budgetAllocation: { type: "number", example: 4000 },
            totalEstimatedExpense: { type: "number", example: 6000 },
            totalActualExpense: { type: "number", example: 5000 },
            remainingBudget: { type: "number", example: 15000 },
            budgetUtilization: { type: "number", example: 25 },
          },
        },
      },
      responses: {
        BadRequest: {
          description: "Validation failed or invalid request",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        Unauthorized: {
          description: "Authentication required or token invalid",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        NotFound: {
          description: "Requested resource or route not found",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        Conflict: {
          description: "Resource conflicts with existing data",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
        ServerError: {
          description: "Unexpected server error",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
        },
      },
      parameters: {
        TripId: {
          name: "tripId",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1 },
          example: 1,
        },
        Id: {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1 },
          example: 1,
        },
        DestinationId: {
          name: "destinationId",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1 },
          example: 1,
        },
        ItineraryId: {
          name: "itineraryId",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1 },
          example: 1,
        },
        ExpenseId: {
          name: "expenseId",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1 },
          example: 1,
        },
      },
    },
    paths: {
      "/health": {
        get: {
          tags: ["System"],
          summary: "Check API health",
          responses: {
            "200": {
              description: "API is running",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      status: { type: "string", example: "OK" },
                      message: { type: "string", example: "Trip Planner API is running" },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/api/auth/register": {
        post: {
          tags: ["Authentication"],
          summary: "Register a user",
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/RegisterRequest" } } },
          },
          responses: {
            "201": {
              description: "User created",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string", example: "User created successfully" },
                      data: { $ref: "#/components/schemas/User" },
                    },
                  },
                },
              },
            },
            "400": { $ref: "#/components/responses/BadRequest" },
            "409": { $ref: "#/components/responses/Conflict" },
            "500": { $ref: "#/components/responses/ServerError" },
          },
        },
      },
      "/api/auth/login": {
        post: {
          tags: ["Authentication"],
          summary: "Log in and receive a JWT",
          requestBody: {
            required: true,
            content: { "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } } },
          },
          responses: {
            "200": { description: "Login successful", content: { "application/json": { schema: { $ref: "#/components/schemas/LoginResponse" } } } },
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "500": { $ref: "#/components/responses/ServerError" },
          },
        },
      },
      "/api/users/me": {
        get: {
          tags: ["Users"],
          summary: "Get current user profile",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Current user", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/User" } } } } } },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        patch: {
          tags: ["Users"],
          summary: "Update current user profile",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  minProperties: 1,
                  properties: {
                    name: { type: "string", minLength: 2, maxLength: 100 },
                    email: { type: "string", format: "email" },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "Profile updated", content: { "application/json": { schema: { type: "object", properties: { message: { type: "string", example: "Profile updated successfully" }, data: { $ref: "#/components/schemas/User" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
            "409": { $ref: "#/components/responses/Conflict" },
          },
        },
      },
      "/api/trips": {
        post: {
          tags: ["Trips"],
          summary: "Create a trip",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/TripInput" } } } },
          responses: {
            "201": { description: "Trip created", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Trip" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
          },
        },
        get: {
          tags: ["Trips"],
          summary: "List trips belonging to the current user",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Trip list", content: { "application/json": { schema: { type: "object", properties: { data: { type: "array", items: { $ref: "#/components/schemas/Trip" } } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
          },
        },
      },
      "/api/trips/{id}": {
        parameters: [{ $ref: "#/components/parameters/Id" }],
        get: {
          tags: ["Trips"],
          summary: "Get a trip",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Trip details", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Trip" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        patch: {
          tags: ["Trips"],
          summary: "Update a trip",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/TripUpdate" } } } },
          responses: {
            "200": { description: "Trip updated", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Trip" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        delete: {
          tags: ["Trips"],
          summary: "Delete a trip",
          security: [{ bearerAuth: [] }],
          responses: {
            "204": { description: "Trip deleted" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/destinations": {
        parameters: [{ $ref: "#/components/parameters/TripId" }],
        post: {
          tags: ["Destinations"],
          summary: "Add a destination to a trip",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/DestinationInput" } } } },
          responses: {
            "201": { description: "Destination created", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Destination" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        get: {
          tags: ["Destinations"],
          summary: "List destinations for a trip",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Destination list", content: { "application/json": { schema: { type: "object", properties: { data: { type: "array", items: { $ref: "#/components/schemas/Destination" } } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/destinations/{destinationId}": {
        parameters: [
          { $ref: "#/components/parameters/TripId" },
          { $ref: "#/components/parameters/DestinationId" },
        ],
        get: {
          tags: ["Destinations"],
          summary: "Get a destination",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Destination details", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Destination" } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        patch: {
          tags: ["Destinations"],
          summary: "Update a destination",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/DestinationUpdate" } } } },
          responses: {
            "200": { description: "Destination updated", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Destination" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        delete: {
          tags: ["Destinations"],
          summary: "Delete a destination",
          security: [{ bearerAuth: [] }],
          responses: {
            "204": { description: "Destination deleted" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/itinerary": {
        parameters: [{ $ref: "#/components/parameters/TripId" }],
        post: {
          tags: ["Itinerary"],
          summary: "Add an itinerary item",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/ItineraryInput" } } } },
          responses: {
            "201": { description: "Itinerary item created", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Itinerary" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        get: {
          tags: ["Itinerary"],
          summary: "List itinerary items for a trip",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Itinerary list", content: { "application/json": { schema: { type: "object", properties: { data: { type: "array", items: { $ref: "#/components/schemas/Itinerary" } } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/itinerary/{itineraryId}": {
        parameters: [
          { $ref: "#/components/parameters/TripId" },
          { $ref: "#/components/parameters/ItineraryId" },
        ],
        get: {
          tags: ["Itinerary"],
          summary: "Get an itinerary item",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Itinerary item", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Itinerary" } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        patch: {
          tags: ["Itinerary"],
          summary: "Update an itinerary item",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/ItineraryUpdate" } } } },
          responses: {
            "200": { description: "Itinerary item updated", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Itinerary" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        delete: {
          tags: ["Itinerary"],
          summary: "Delete an itinerary item",
          security: [{ bearerAuth: [] }],
          responses: {
            "204": { description: "Itinerary item deleted" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/expenses": {
        parameters: [{ $ref: "#/components/parameters/TripId" }],
        post: {
          tags: ["Expenses"],
          summary: "Add an expense to a trip",
          description: "Expense type determines the required details object.",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/ExpenseInput" } } } },
          responses: {
            "201": { description: "Expense created", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Expense" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        get: {
          tags: ["Expenses"],
          summary: "List expenses for a trip",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Expense list", content: { "application/json": { schema: { type: "object", properties: { data: { type: "array", items: { $ref: "#/components/schemas/Expense" } } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/expenses/{expenseId}": {
        parameters: [
          { $ref: "#/components/parameters/TripId" },
          { $ref: "#/components/parameters/ExpenseId" },
        ],
        get: {
          tags: ["Expenses"],
          summary: "Get an expense",
          security: [{ bearerAuth: [] }],
          responses: {
            "200": { description: "Expense details", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Expense" } } } } }},
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        patch: {
          tags: ["Expenses"],
          summary: "Update an expense",
          security: [{ bearerAuth: [] }],
          requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/ExpenseUpdate" } } } },
          responses: {
            "200": { description: "Expense updated", content: { "application/json": { schema: { type: "object", properties: { data: { $ref: "#/components/schemas/Expense" } } } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
        delete: {
          tags: ["Expenses"],
          summary: "Delete an expense",
          security: [{ bearerAuth: [] }],
          responses: {
            "204": { description: "Expense deleted" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/summary": {
        get: {
          tags: ["Budget"],
          summary: "Get trip budget summary",
          description: "Returns total budget, selected allocation, estimated and actual expenses, remaining budget, and utilization percentage.",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/TripId" },
            {
              name: "strategy",
              in: "query",
              required: false,
              schema: { type: "string", enum: ["fixed", "per-person", "daily"], default: "fixed" },
            },
            {
              name: "people",
              in: "query",
              required: false,
              description: "Positive integer used by the per-person strategy.",
              schema: { type: "integer", minimum: 1, default: 1 },
            },
          ],
          responses: {
            "200": { description: "Budget summary", content: { "application/json": { schema: { $ref: "#/components/schemas/BudgetSummary" } } }},
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
          },
        },
      },
      "/api/trips/{tripId}/weather": {
        get: {
          tags: ["Weather"],
          summary: "Get weather for a trip destination",
          description: "If location is omitted, the API uses the first saved destination for the trip.",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/TripId" },
            {
              name: "location",
              in: "query",
              required: false,
              schema: { type: "string", maxLength: 200, example: "Cox's Bazar" },
              description: "Optional location override.",
            },
          ],
          responses: {
            "200": {
              description: "Weather information returned by the configured weather provider.",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["location", "current", "daily"],
                    properties: {
                      location: {
                        type: "object",
                        required: ["name", "country", "latitude", "longitude"],
                        properties: {
                          name: { type: "string", example: "Cox's Bazar" },
                          country: { type: "string", example: "Bangladesh" },
                          latitude: { type: "number", example: 21.4272 },
                          longitude: { type: "number", example: 92.0058 },
                        },
                      },
                      current: {
                        type: "object",
                        required: ["time", "temperature", "feelsLike", "humidity", "precipitation", "windSpeed", "weatherCode"],
                        properties: {
                          time: { type: "string", format: "date-time" },
                          temperature: { type: "number", example: 27.4 },
                          feelsLike: { type: "number", example: 30.1 },
                          humidity: { type: "number", example: 78 },
                          precipitation: { type: "number", example: 0 },
                          windSpeed: { type: "number", example: 12.5 },
                          weatherCode: { type: "integer", example: 3 },
                        },
                      },
                      daily: {
                        type: "array",
                        items: {
                          type: "object",
                          required: ["date", "minTemperature", "maxTemperature", "precipitation", "weatherCode"],
                          properties: {
                            date: { type: "string", format: "date" },
                            minTemperature: { type: "number", example: 24.2 },
                            maxTemperature: { type: "number", example: 29.8 },
                            precipitation: { type: "number", example: 1.2 },
                            weatherCode: { type: "integer", example: 3 },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            "400": { $ref: "#/components/responses/BadRequest" },
            "401": { $ref: "#/components/responses/Unauthorized" },
            "404": { $ref: "#/components/responses/NotFound" },
            "502": {
              description: "Weather provider unavailable or failed",
              content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
            },
          },
        },
      },
    },
  },
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
