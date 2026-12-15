// Set deterministic environment variables before Vitest imports application modules.
// Model imports initialize Sequelize, but these tests do not connect to PostgreSQL.
process.env.PORT = "3001";
process.env.DB_HOST = "127.0.0.1";
process.env.DB_PORT = "5432";
process.env.DB_NAME = "trip_planner_test";
process.env.DB_USER = "test_user";
process.env.DB_PASS = "test_password";
process.env.JWT_SECRET =
  "integration_test_secret_key_at_least_32_characters";
