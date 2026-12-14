import type {
  TripCreatedEvent,
  TripCreatedObserver,
} from "./trip-created.observer.js";

export class ConsoleTripCreatedObserver
  implements TripCreatedObserver
{
  onTripCreated(event: TripCreatedEvent): void {
    console.log("Trip created:", event);
  }
}