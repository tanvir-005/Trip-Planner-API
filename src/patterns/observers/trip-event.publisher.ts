import type {
  TripCreatedEvent,
  TripCreatedObserver,
} from "./trip-created.observer.js";

class TripEventPublisher {
  private observers: TripCreatedObserver[] = [];

  subscribe(observer: TripCreatedObserver): void {
    this.observers.push(observer);
  }

  async notify(event: TripCreatedEvent): Promise<void> {
    for (const observer of this.observers) {
      await observer.onTripCreated(event);
    }
  }
}

export default new TripEventPublisher();