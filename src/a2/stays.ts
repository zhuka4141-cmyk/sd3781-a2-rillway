import rillway from "./photos/rillway.png";
import ninko from "./photos/ninko-2.png";
import schnaus from "./photos/schnaus-alt.png";
import kenck from "./photos/kenck.png";

export const homePath = import.meta.env.BASE_URL;
const suffix = homePath === "/" ? "" : "/";
export const stayPath = (id: string) => `${homePath}stays/${id}${suffix}`;
export const confirmationPath = `${homePath}booking/confirmation${suffix}`;

export interface Stay {
  id: string;
  name: string;
  description: string;
  checkIn: string;
  checkOut: string;
  rate: number;
  rating: string;
  photo: string;
  capacity: number;
  highlights: string[];
}

export const stays: Stay[] = [
  { id: "rillway", name: "Rillway Cabin", description: "Entire cabin", checkIn: "2026-12-12", checkOut: "2026-12-17", rate: 440, rating: "4.91", photo: rillway, capacity: 6,
    highlights: ["A log cabin with a metal roof and a clearing at the edge of the woods.", "Three sets of bunk beds, a propane stove and a vault toilet. No electricity or running water."] },
  { id: "ninko", name: "Ninko Cabin", description: "Flathead National Forest", checkIn: "2026-12-18", checkOut: "2026-12-21", rate: 125, rating: "4.82", photo: ninko, capacity: 4, highlights: ["Wood-paneled cabin with a kitchen and dining area."] },
  { id: "schnaus", name: "Schnaus Cabin", description: "Flathead National Forest", checkIn: "2026-12-21", checkOut: "2026-12-24", rate: 145, rating: "4.87", photo: schnaus, capacity: 5, highlights: ["Timber cabin with a loft and a shared seating area."] },
  { id: "kenck", name: "Kenck Cabin", description: "Forest cabin", checkIn: "2026-12-26", checkOut: "2026-12-29", rate: 120, rating: "4.85", photo: kenck, capacity: 4, highlights: ["Forest cabin with a covered front porch."] },
];
export const rillwayStay = stays[0]!;
export const previewStays = stays.slice(1);
export const detailPath = stayPath(rillwayStay.id);
export const findStay = (id: string | null) => stays.find((stay) => stay.id === id);

export interface Trip {
  checkIn: string;
  checkOut: string;
  guests: number;
}

export function defaultTrip(stay: Stay): Trip {
  return { checkIn: stay.checkIn, checkOut: stay.checkOut, guests: 1 };
}

export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function tripFromQuery(stay: Stay, query: URLSearchParams): Trip {
  const checkIn = query.get("checkIn") ?? "";
  const checkOut = query.get("checkOut") ?? "";
  const guests = Number(query.get("guests")) || 1;
  return {
    ...(validDate(checkIn) && validDate(checkOut) && checkOut > checkIn
      ? { checkIn, checkOut } : defaultTrip(stay)),
    guests: Math.min(stay.capacity, Math.max(1, Math.trunc(guests))),
  };
}

export const dateLabel = (date: string) => new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
}).format(new Date(date));
export const guestsLabel = (guests: number) => `${guests} guest${guests === 1 ? "" : "s"}`;

export function priceBreakdown(stay: Stay, trip: Trip) {
  const nights = (Date.parse(trip.checkOut) - Date.parse(trip.checkIn)) / 86_400_000;
  const nightly = stay.id === "rillway" ? 500 : stay.rate;
  return [
    { label: `Nightly rate × ${nights} night${nights === 1 ? "" : "s"}`, amount: nightly * nights, note: `Per-night rate before discounts and fees.` },
    ...(nightly > stay.rate ? [{ label: "Stay discount", amount: (stay.rate - nightly) * nights, note: "Discount applied to each night." }] : []),
    { label: "Cleaning fee", amount: stay.id === "rillway" ? 200 : 0, note: "One-time cleaning charge for this demo stay." },
    { label: "Service fee", amount: 0, note: "This demo has no service fee." },
  ];
}
