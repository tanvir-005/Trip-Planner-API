import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { generateToken } from "../../src/utils/jwt";
import AppError from "../../src/utils/app-error";

const mocks = vi.hoisted(() => ({
  createUser: vi.fn(),
  getUserById: vi.fn(),
  updateUser: vi.fn(),
  login: vi.fn(),
  createTrip: vi.fn(),
  getTrips: vi.fn(),
  getTrip: vi.fn(),
  updateTrip: vi.fn(),
  deleteTrip: vi.fn(),
}));

vi.mock("../../src/modules/users/user.service", () => ({
  default: {
    createUser: mocks.createUser,
    getUserById: mocks.getUserById,
    updateUser: mocks.updateUser,
  },
}));

vi.mock("../../src/modules/auth/auth.service", () => ({
  default: {
    login: mocks.login,
  },
}));

vi.mock("../../src/modules/trips/trip.container", () => ({
  default: {
    createTrip: mocks.createTrip,
    getTrips: mocks.getTrips,
    getTrip: mocks.getTrip,
    updateTrip: mocks.updateTrip,
    deleteTrip: mocks.deleteTrip,
  },
}));

import app from "../../src/app";

describe("API integration", () => {
  const user = {
    id: 1,
    name: "Test User",
    email: "test@example.com",
    createdAt: "2026-12-15T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
  };

  const trip = {
    id: 10,
    title: "Cox's Bazar",
    startDate: "2026-12-20",
    endDate: "2026-12-24",
    budget: 20000,
    userId: 1,
    createdAt: "2026-12-15T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
  };

  const token = () => generateToken(1);

  beforeEach(() => {
    vi.clearAllMocks();

    mocks.createUser.mockResolvedValue(user);
    mocks.getUserById.mockResolvedValue(user);
    mocks.updateUser.mockResolvedValue({ ...user, name: "Updated User" });
    mocks.login.mockResolvedValue({
      user,
      token: "test.jwt.token",
    });

    mocks.createTrip.mockResolvedValue(trip);
    mocks.getTrips.mockResolvedValue([trip]);
    mocks.getTrip.mockResolvedValue(trip);
    mocks.updateTrip.mockResolvedValue({ ...trip, title: "Updated Trip" });
    mocks.deleteTrip.mockResolvedValue(undefined);
  });

  describe("Health", () => {
    it("returns the health status", async () => {
      const response = await request(app).get("/health");

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: "OK",
        message: "Trip Planner API is running",
      });
    });
  });

  describe("Authentication", () => {
    it("registers a user", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "password123",
        });

      expect(response.status).toBe(201);
      expect(response.body.data).toEqual(user);
      expect(mocks.createUser).toHaveBeenCalledWith({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });
    });

    it("rejects invalid registration data", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "T",
          email: "not-an-email",
          password: "short",
        });

      expect(response.status).toBe(400);
      expect(mocks.createUser).not.toHaveBeenCalled();
    });

    it("returns a token on successful login", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "password123",
        });

      expect(response.status).toBe(200);
      expect(response.body.data.token).toBe("test.jwt.token");
      expect(mocks.login).toHaveBeenCalledWith(
        "test@example.com",
        "password123"
      );
    });

    it("returns 401 when login credentials are invalid", async () => {
      mocks.login.mockRejectedValue(
        new AppError("Invalid email or password", 401)
      );

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "wrong-password",
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Invalid email or password");
    });
  });

  describe("User profile", () => {
    it("requires authentication", async () => {
      const response = await request(app).get("/api/users/me");

      expect(response.status).toBe(401);
      expect(mocks.getUserById).not.toHaveBeenCalled();
    });

    it("returns the authenticated user's profile", async () => {
      const response = await request(app)
        .get("/api/users/me")
        .set("Authorization", `Bearer ${token()}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual(user);
      expect(mocks.getUserById).toHaveBeenCalledWith(1);
    });

    it("updates the authenticated user's profile", async () => {
      const response = await request(app)
        .patch("/api/users/me")
        .set("Authorization", `Bearer ${token()}`)
        .send({ name: "Updated User" });

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe("Updated User");
      expect(mocks.updateUser).toHaveBeenCalledWith(1, {
        name: "Updated User",
      });
    });

    it("rejects an empty profile update", async () => {
      const response = await request(app)
        .patch("/api/users/me")
        .set("Authorization", `Bearer ${token()}`)
        .send({});

      expect(response.status).toBe(400);
      expect(mocks.updateUser).not.toHaveBeenCalled();
    });
  });

  describe("Trips", () => {
    it("requires authentication to list trips", async () => {
      const response = await request(app).get("/api/trips");

      expect(response.status).toBe(401);
      expect(mocks.getTrips).not.toHaveBeenCalled();
    });

    it("creates a trip for the authenticated user", async () => {
      const response = await request(app)
        .post("/api/trips")
        .set("Authorization", `Bearer ${token()}`)
        .send({
          title: "Cox's Bazar",
          startDate: "2026-12-20",
          endDate: "2026-12-24",
          budget: 20000,
        });

      expect(response.status).toBe(201);
      expect(response.body.data).toEqual(trip);
      expect(mocks.createTrip).toHaveBeenCalledWith(
        {
          title: "Cox's Bazar",
          startDate: "2026-12-20",
          endDate: "2026-12-24",
          budget: 20000,
        },
        1
      );
    });

    it("rejects invalid trip data", async () => {
      const response = await request(app)
        .post("/api/trips")
        .set("Authorization", `Bearer ${token()}`)
        .send({
          title: "X",
          startDate: "not-a-date",
          endDate: "2026-12-24",
          budget: -1,
        });

      expect(response.status).toBe(400);
      expect(mocks.createTrip).not.toHaveBeenCalled();
    });

    it("lists trips belonging to the authenticated user", async () => {
      const response = await request(app)
        .get("/api/trips")
        .set("Authorization", `Bearer ${token()}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual([trip]);
      expect(mocks.getTrips).toHaveBeenCalledWith(1);
    });

    it("retrieves a trip by ID", async () => {
      const response = await request(app)
        .get("/api/trips/10")
        .set("Authorization", `Bearer ${token()}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual(trip);
      expect(mocks.getTrip).toHaveBeenCalledWith(10, 1);
    });

    it("rejects a malformed trip ID", async () => {
      const response = await request(app)
        .get("/api/trips/invalid")
        .set("Authorization", `Bearer ${token()}`);

      expect(response.status).toBe(400);
      expect(mocks.getTrip).not.toHaveBeenCalled();
    });

    it("updates a trip", async () => {
      const response = await request(app)
        .patch("/api/trips/10")
        .set("Authorization", `Bearer ${token()}`)
        .send({ title: "Updated Trip" });

      expect(response.status).toBe(200);
      expect(response.body.data.title).toBe("Updated Trip");
      expect(mocks.updateTrip).toHaveBeenCalledWith(
        10,
        1,
        { title: "Updated Trip" }
      );
    });

    it("deletes a trip", async () => {
      const response = await request(app)
        .delete("/api/trips/10")
        .set("Authorization", `Bearer ${token()}`);

      expect(response.status).toBe(204);
      expect(mocks.deleteTrip).toHaveBeenCalledWith(10, 1);
    });

    it("returns 404 when the service cannot find an owned trip", async () => {
      mocks.getTrip.mockRejectedValue(new AppError("Trip not found", 404));

      const response = await request(app)
        .get("/api/trips/10")
        .set("Authorization", `Bearer ${token()}`);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Trip not found");
    });
  });

  it("returns 404 for an unknown endpoint", async () => {
    const response = await request(app).get("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body.message).toContain("Route not found");
  });
});
