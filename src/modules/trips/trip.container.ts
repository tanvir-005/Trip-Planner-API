import tripRepository from "./trip.repository";
import { TripService } from "./trip.service";
import { TripEventPublisher } from "../../patterns/observers/trip-event.publisher";
import { ConsoleTripCreatedObserver } from "../../patterns/observers/console-trip-created.observer";

const tripEventPublisher = new TripEventPublisher();

tripEventPublisher.subscribe(new ConsoleTripCreatedObserver());

const tripService = new TripService(
  tripRepository,
  tripEventPublisher
);

export default tripService;
