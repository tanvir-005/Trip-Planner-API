
import { describe, expect, it, vi } from "vitest";
import { TripService } from "../../../src/modules/trips/trip.service";
import { FakeTripRepository } from "../helpers/fake-trip.repository";
import { TripEventPublisher } from "../../../src/patterns/observers/trip-event.publisher";

describe("TripService", () => {
  it("creates a trip and notifies observers", async () => {
    const repository = new FakeTripRepository();
    const publisher = new TripEventPublisher();

    const onTripCreated = vi.fn();

    publisher.subscribe({ onTripCreated });

    const service = new TripService(repository, publisher);

    const trip = await service.createTrip(
      {
        title: "Cox's Bazar Trip",
        startDate: "2026-12-20",
        endDate: "2026-12-24",
        budget: 20000,
      },
      1
    );

    expect(trip).toMatchObject({
      id: 1,
      title: "Cox's Bazar Trip",
      budget: 20000,
      userId: 1,
    });

    expect(onTripCreated).toHaveBeenCalledOnce();

    expect(onTripCreated).toHaveBeenCalledWith({
      tripId: trip.id,
      userId: 1,
      title: "Cox's Bazar Trip",
    });
  });

  it("rejects trips when the end date precedes the start date", async () => {
    const repository = new FakeTripRepository();
    const publisher = new TripEventPublisher();
    const service = new TripService(repository, publisher);

    await expect(
        service.createTrip(
        {
            title: "Invalid Trip",
            startDate: "2026-12-24",
            endDate: "2026-12-20",
            budget: 20000,
        },
        1
        )
    ).rejects.toMatchObject({ statusCode: 400 });

    expect(await repository.findAllByUser(1)).toHaveLength(0);
  });


  it("creates the trip even when an observer fails", async () => {
    const repository = new FakeTripRepository();
    const publisher = new TripEventPublisher();
    
    const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});
    
    publisher.subscribe({
        onTripCreated: vi.fn().mockRejectedValue(
        new Error("Observer failed")
        ),
    });
    
    const service = new TripService(repository, publisher);
    
    const trip = await service.createTrip(
        {
        title: "Cox's Bazar Trip",
        startDate: "2026-12-20",
        endDate: "2026-12-24",
        budget: 20000,
        },
        1
    );

    expect(trip.id).toBe(1);
    expect(await repository.findAllByUser(1)).toHaveLength(1);
    expect(consoleError).toHaveBeenCalled();  
    consoleError.mockRestore();
    });

  it("retrieves a trip belonging to the user", async () => {
    const repository = new FakeTripRepository();
    const publisher = new TripEventPublisher();
    const service = new TripService(repository, publisher);

    const created = await repository.create({
        title: "Cox's Bazar Trip",
        startDate: "2026-12-20",
        endDate: "2026-12-24",
        budget: 20000,
        userId: 1,
    });

    const result = await service.getTrip(created.id, 1);

    expect(result).toEqual(created);
  });

  it("does not allow a user to retrieve another user's trip", async () => {
    const repository = new FakeTripRepository();
    const publisher = new TripEventPublisher();
    const service = new TripService(repository, publisher);

    const trip = await repository.create({
        title: "Cox's Bazar Trip",
        startDate: "2026-12-20",
        endDate: "2026-12-24",
        budget: 20000,
        userId: 1,
    });

    await expect(
        service.getTrip(trip.id, 2)
    ).rejects.toMatchObject({
        statusCode: 404,
    });
  });
});
