import rillway from "./photos/rillway.png";
import ninko from "./photos/ninko-2.png";
import schnaus from "./photos/schnaus-alt.png";
import kenck from "./photos/kenck.png";

export const homePath = import.meta.env.BASE_URL;
const routeSuffix = homePath === "/" ? "" : "/";
export const detailPath = `${homePath}stays/rillway${routeSuffix}`;
export const confirmationPath = `${homePath}booking/confirmation${routeSuffix}`;
export const trip = {
  checkIn: "12/12/2026",
  checkOut: "12/17/2026",
  summary: "Dec 12–17, 2026",
  guests: "1 guest",
};

export interface Stay {
  name: string;
  description: string;
  dates: string;
  rate: number;
  rating: string;
  photo: string;
}

export const rillwayStay: Stay = {
  name: "Rillway Cabin",
  description: "Entire cabin",
  dates: "Dec 12 - 17",
  rate: 440,
  rating: "4.91",
  photo: rillway,
};

export const previewStays: Stay[] = [
  { name: "Ninko Cabin", description: "Flathead National Forest", dates: "Dec 18 - 21", rate: 125, rating: "4.82", photo: ninko },
  { name: "Schnaus Cabin", description: "Flathead National Forest", dates: "Dec 21 - 24", rate: 145, rating: "4.87", photo: schnaus },
  { name: "Kenck Cabin", description: "Forest cabin", dates: "Dec 26 - 29", rate: 120, rating: "4.85", photo: kenck },
];

export const priceRows = [
  { label: "500 × 5 nights", amount: 2500 },
  { label: "Long stay discount", amount: -300 },
  { label: "Cleaning fee", amount: 200 },
  { label: "Service fee", amount: 0 },
];
export const total = priceRows.reduce((sum, row) => sum + row.amount, 0);
export const money = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});
