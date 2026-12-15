import { beforeEach, describe, expect, it, vi } from "vitest";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AuthService } from "../../../src/modules/auth/auth.service";
import type { UserRepository } from "../../../src/modules/users/user.repository.interface";

describe("AuthService", () => {
  let repository: UserRepository;
  let service: AuthService;
  let passwordHash: string;

  beforeEach(async () => {
    passwordHash = await bcrypt.hash("correct-password", 4);

    repository = {
      findById: vi.fn(),
      findByEmail: vi.fn(),
      findByEmailWithPassword: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    };

    service = new AuthService(repository);
  });

  it("authenticates a user and returns a JWT without the password", async () => {
    vi.mocked(repository.findByEmailWithPassword).mockResolvedValue({
      id: 7,
      name: "Test User",
      email: "test@example.com",
      password: passwordHash,
      createdAt: new Date("2026-12-15T00:00:00.000Z"),
      updatedAt: new Date("2026-12-15T00:00:00.000Z"),
    });

    const result = await service.login(
      "test@example.com",
      "correct-password"
    );

    expect(result.user).toMatchObject({
      id: 7,
      name: "Test User",
      email: "test@example.com",
    });
    expect(result.user).not.toHaveProperty("password");
    expect(jwt.decode(result.token)).toMatchObject({ userId: 7 });
  });

  it("rejects an unknown email", async () => {
    vi.mocked(repository.findByEmailWithPassword).mockResolvedValue(null);

    await expect(
      service.login("unknown@example.com", "password")
    ).rejects.toMatchObject({ statusCode: 401 });
  });

  it("rejects an incorrect password", async () => {
    vi.mocked(repository.findByEmailWithPassword).mockResolvedValue({
      id: 7,
      name: "Test User",
      email: "test@example.com",
      password: passwordHash,
      createdAt: new Date("2026-12-15T00:00:00.000Z"),
      updatedAt: new Date("2026-12-15T00:00:00.000Z"),
    });

    await expect(
      service.login("test@example.com", "wrong-password")
    ).rejects.toMatchObject({ statusCode: 401 });
  });
});
