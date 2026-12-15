import { beforeEach, describe, expect, it, vi } from "vitest";
import bcrypt from "bcryptjs";
import { UserService } from "../../../src/modules/users/user.service";
import type {
  UserEntity,
  UserRepository,
} from "../../../src/modules/users/user.repository.interface";

describe("UserService", () => {
  const user: UserEntity = {
    id: 1,
    name: "Test User",
    email: "test@example.com",
    createdAt: new Date("2026-12-15T00:00:00.000Z"),
    updatedAt: new Date("2026-12-15T00:00:00.000Z"),
  };

  let repository: UserRepository;
  let service: UserService;

  beforeEach(() => {
    repository = {
      findById: vi.fn(),
      findByEmail: vi.fn(),
      findByEmailWithPassword: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    };
    service = new UserService(repository);
  });

  it("creates a user with a hashed password", async () => {
    vi.mocked(repository.findByEmail).mockResolvedValue(null);
    vi.mocked(repository.create).mockImplementation(async (data) => {
      expect(await bcrypt.compare("password123", data.password)).toBe(true);
      return user;
    });

    const result = await service.createUser({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });

    expect(result).toEqual(user);
    expect(repository.findByEmail).toHaveBeenCalledWith("test@example.com");
    expect(repository.create).toHaveBeenCalledOnce();
  });

  it("rejects registration when the email is already registered", async () => {
    vi.mocked(repository.findByEmail).mockResolvedValue(user);

    await expect(
      service.createUser({
        name: "Another User",
        email: "test@example.com",
        password: "password123",
      })
    ).rejects.toMatchObject({ statusCode: 409 });

    expect(repository.create).not.toHaveBeenCalled();
  });

  it("returns a user by ID", async () => {
    vi.mocked(repository.findById).mockResolvedValue(user);

    await expect(service.getUserById(1)).resolves.toEqual(user);
  });

  it("throws 404 when the requested user does not exist", async () => {
    vi.mocked(repository.findById).mockResolvedValue(null);

    await expect(service.getUserById(99)).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it("updates a user's profile", async () => {
    const updated = { ...user, name: "Updated User" };
    vi.mocked(repository.update).mockResolvedValue(updated);

    await expect(
      service.updateUser(1, { name: "Updated User" })
    ).resolves.toEqual(updated);

    expect(repository.update).toHaveBeenCalledWith(1, {
      name: "Updated User",
    });
  });

  it("rejects changing to another user's email", async () => {
    vi.mocked(repository.findByEmail).mockResolvedValue({
      ...user,
      id: 2,
      email: "taken@example.com",
    });

    await expect(
      service.updateUser(1, { email: "taken@example.com" })
    ).rejects.toMatchObject({ statusCode: 409 });

    expect(repository.update).not.toHaveBeenCalled();
  });

  it("throws 404 when the profile update target does not exist", async () => {
    vi.mocked(repository.update).mockResolvedValue(null);

    await expect(
      service.updateUser(99, { name: "Updated User" })
    ).rejects.toMatchObject({ statusCode: 404 });
  });
});
