import { createSightIcon } from "./create-icon"
import {
  carArt,
  truckArt,
  busArt,
  motorbikeArt,
  bicycleArt,
  trafficLightArt,
  laneArt,
  parkingArt,
  evChargerArt,
} from "./data/vehicles"

export const CarIcon = /* @__PURE__ */ createSightIcon(carArt)
export const TruckIcon = /* @__PURE__ */ createSightIcon(truckArt)
export const BusIcon = /* @__PURE__ */ createSightIcon(busArt)
export const MotorbikeIcon = /* @__PURE__ */ createSightIcon(motorbikeArt)
export const BicycleIcon = /* @__PURE__ */ createSightIcon(bicycleArt)
export const TrafficLightIcon = /* @__PURE__ */ createSightIcon(trafficLightArt)
export const LaneIcon = /* @__PURE__ */ createSightIcon(laneArt)
export const ParkingIcon = /* @__PURE__ */ createSightIcon(parkingArt)
export const EvChargerIcon = /* @__PURE__ */ createSightIcon(evChargerArt)
