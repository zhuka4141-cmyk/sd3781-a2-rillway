import { createRoot } from "react-dom/client";
import { ConfirmationCard, ListingCard, MainNavigation, PropertyHighlight, ReservationCard, ReturnLink } from "./StayComponents";
import { confirmationPath, detailPath, homePath, previewStays, rillwayStay, trip } from "./stays";
import "./stay.css";

function Home() {
  return (
    <main className="a2-page a2-home">
      <h1 className="a2-sr">Stays</h1>
      <ListingCard stay={rillwayStay} href={detailPath} />
      {previewStays.map((stay) => <ListingCard key={stay.name} stay={stay} />)}
    </main>
  );
}

function Detail() {
  return (
    <main className="a2-page a2-detail">
      <h1 className="a2-sr">{rillwayStay.name}</h1>
      <div className="a2-detail-listing">
        <ListingCard stay={rillwayStay} />
        <PropertyHighlight>A log cabin with a metal roof and a clearing at the edge of the woods.</PropertyHighlight>
        <PropertyHighlight>Three sets of bunk beds, a propane stove and a vault toilet. No electricity or running water.</PropertyHighlight>
      </div>
      <ReservationCard />
    </main>
  );
}

function Confirmation() {
  return (
    <main className="a2-page a2-booking">
      <h1 className="a2-sr">Booking confirmation</h1>
      <div className="a2-booking-message">
        <PropertyHighlight>Demo stay: {trip.summary}. {trip.guests}. No payment was made.</PropertyHighlight>
        <ReturnLink />
      </div>
      <ConfirmationCard />
    </main>
  );
}

const pages = {
  [homePath]: { title: "Stays", view: <Home /> },
  [detailPath]: { title: "Rillway Cabin", view: <Detail /> },
  [confirmationPath]: { title: "Booking confirmation", view: <Confirmation /> },
};
const path = location.pathname.replace(/\/$/, "");
const route = Object.keys(pages).find((candidate) => candidate.replace(/\/$/, "") === path);
const page = route ? pages[route] : undefined;
document.title = page?.title ?? "Page not found";
createRoot(document.getElementById("root")!).render(
  <div className="a2">
    <MainNavigation />
    {page?.view ?? <main className="a2-page a2-missing"><h1>Page not found</h1><ReturnLink /></main>}
  </div>,
);
