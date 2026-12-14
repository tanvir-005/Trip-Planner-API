import type {
  TripCreatedEvent,
  TripCreatedObserver,
} from "./trip-created.observer.js";

export class TripEventPublisher implements TripEventPublisher {
  private observers: TripCreatedObserver[] = [];

  subscribe(observer: TripCreatedObserver): void {
    this.observers.push(observer);
  }

  async notify(event: TripCreatedEvent): Promise<void> {
    for (const observer of this.observers) {
      try {
        await observer.onTripCreated(event);
      } catch (error) {
        console.error("Trip-created observer failed:", error);
      }
    }
  }
}
