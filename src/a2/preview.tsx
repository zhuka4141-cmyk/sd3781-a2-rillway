import { createRoot } from "react-dom/client";
import { ConfirmationCard, ListingCard, MainNavigation, PropertyHighlight, ReservationCard, ReturnLink } from "./StayComponents";
import { confirmationPath, dateLabel, findStay, guestsLabel, homePath, rillwayStay, stayPath, stays, tripFromQuery } from "./stays";
import type { Stay, Trip } from "./stays";
import { useCurrency, useLocalPreference } from "./preferences";
import "./stay.css";

function App() {
  const query = new URLSearchParams(location.search);
  const path = location.pathname.replace(/\/$/, "");
  const onHome = path === homePath.replace(/\/$/, "");
  const onConfirmation = path === confirmationPath.replace(/\/$/, "");
  const detail = stays.find((stay) => stayPath(stay.id).replace(/\/$/, "") === path);
  const bookedStay = findStay(query.get("stay")) ?? rillwayStay;
  const [saved, setSaved] = useLocalPreference<string[]>("a2-saved", []);
  const [currency, setCurrency] = useCurrency();

  function toggleSaved(id: string) {
    setSaved(saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]);
  }

  const place = query.get("place")?.trim().toLowerCase() ?? "";
  const guests = Number(query.get("guests")) || 0;
  const week = query.get("week") ?? "";
  const savedOnly = query.has("saved");
  const results = stays.filter((stay) =>
    (!savedOnly || saved.includes(stay.id)) &&
    `${stay.name} ${stay.description}`.toLowerCase().includes(place) &&
    (!week || stay.checkIn === week) && stay.capacity >= guests,
  );
  const confirmedTrip: Trip = tripFromQuery(bookedStay, query);
  document.title = onHome ? "Cabin stays" : detail?.name ?? (onConfirmation ? "Booking confirmation" : "Page not found");

  function card(stay: Stay, href?: string) {
    return <ListingCard key={stay.id} stay={stay} href={href} currency={currency}
      saved={saved.includes(stay.id)} onSave={() => toggleSaved(stay.id)} />;
  }

  return (
    <div className="a2">
      <MainNavigation currency={currency} onCurrency={setCurrency} savedCount={saved.length} query={query} />
      {onHome && (
        <main className="a2-page a2-home">
          <h1 className={savedOnly || place || week || guests ? "a2-results" : "a2-sr"}>
            {savedOnly ? "Saved stays" : "Stays"}
            {(savedOnly || place || week || guests > 0) && <small> · {results.length} found · <a href={homePath}>Clear filters</a></small>}
          </h1>
          {results.length ? results.map((stay) => {
            const options = new URLSearchParams();
            if (guests > 0) options.set("guests", String(guests));
            const href = options.size ? `${stayPath(stay.id)}?${options}` : stayPath(stay.id);
            return card(stay, href);
          }) : <p className="a2-results">No matching cabins. Try a different destination, week or guest count.</p>}
        </main>
      )}
      {detail && (
        <main className="a2-page a2-detail">
          <div className="a2-detail-listing">
            <a href={homePath} className="a2-back">← All stays</a>
            <h1>{detail.name}</h1>
            {card(detail)}
            {detail.highlights.map((highlight) => <PropertyHighlight key={highlight}>{highlight}</PropertyHighlight>)}
          </div>
          <ReservationCard stay={detail} initialTrip={tripFromQuery(detail, query)} currency={currency} />
        </main>
      )}
      {onConfirmation && (
        <main className="a2-page a2-booking">
          <div className="a2-booking-message">
            <h1>Booking confirmation</h1>
            <PropertyHighlight>Demo stay · {dateLabel(confirmedTrip.checkIn)} to {dateLabel(confirmedTrip.checkOut)} · {guestsLabel(confirmedTrip.guests)}</PropertyHighlight>
            <ReturnLink />
          </div>
          <ConfirmationCard stay={bookedStay} trip={confirmedTrip} currency={currency} />
        </main>
      )}
      {!onHome && !detail && !onConfirmation &&
        <main className="a2-page a2-missing"><h1>Page not found</h1><ReturnLink /></main>}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
