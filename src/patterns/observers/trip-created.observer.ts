export interface TripCreatedEvent {
  tripId: number;
  userId: number;
  title: string;
}

export interface TripCreatedObserver {
  onTripCreated(event: TripCreatedEvent): void | Promise<void>;
}