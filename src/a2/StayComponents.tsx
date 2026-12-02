import { useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link } from "../components/Link/Link";
import { confirmationPath, dateLabel, defaultTrip, homePath, priceBreakdown, rillwayStay, stays, validDate } from "./stays";
import type { Stay, Trip } from "./stays";
import { currencies, formatMoney, useLocalPreference } from "./preferences";
import type { Currency } from "./preferences";
import "./stay.css";

function Modal({ label, trigger, children, wide = false }: {
  label: string; trigger: string; children: ReactNode; wide?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();

  return (
    <>
      <button type="button" className="a2-control" onClick={() => dialog.current?.showModal()}>{trigger}</button>
      <dialog ref={dialog} className={wide ? "a2-dialog a2-dialog-wide" : "a2-dialog"} aria-labelledby={heading}>
        <div className="a2-dialog-title">
          <h2 id={heading}>{label}</h2>
          <button type="button" className="a2-control" aria-label="Close dialog" onClick={() => dialog.current?.close()}>✕</button>
        </div>
        {children}
      </dialog>
    </>
  );
}

function HostInterest() {
  const [draft, setDraft] = useLocalPreference("a2-host-draft", "");
  const [status, setStatus] = useState("");
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = String(new FormData(event.currentTarget).get("title") ?? "").trim();
    if (!title) return;
    setDraft(title);
    setStatus("Hosting draft saved on this device.");
  }

  return (
    <form className="a2-fields" onSubmit={save}>
      <label>Listing title <input name="title" required maxLength={80} defaultValue={draft} /></label>
      <button className="a2-control" type="submit">Save draft</button>
      <p role="status">{status}</p>
    </form>
  );
}

export function MainNavigation({ currency = "USD", onCurrency, savedCount = 0, query = new URLSearchParams() }: {
  currency?: Currency; onCurrency?: (currency: Currency) => void; savedCount?: number; query?: URLSearchParams;
}) {
  return (
    <header className="a2-header">
      <div className="a2-header-inner">
        <a className="a2-brand" href={homePath}>Cabin stays</a>
        <form className="a2-search" action={homePath} aria-label="Find a stay" onSubmit={(event) => {
          event.preventDefault();
          const values = new URLSearchParams();
          new FormData(event.currentTarget).forEach((value, key) => {
            if (typeof value === "string" && value.trim()) values.set(key, value.trim());
          });
          window.location.assign(values.size ? `${homePath}?${values}` : homePath);
        }}>
          <label><span className="a2-sr">Destination</span><input name="place" placeholder="Anywhere" defaultValue={query.get("place") ?? ""} /></label>
          <label><span className="a2-sr">Week</span><select name="week" defaultValue={query.get("week") ?? ""}>
            <option value="">Any week</option>
            {stays.map((stay) => <option value={stay.checkIn} key={stay.id}>{dateLabel(stay.checkIn)}</option>)}
          </select></label>
          <label><span className="a2-sr">Search guests</span><select name="guests" defaultValue={query.get("guests") ?? ""}>
            <option value="">Add guests</option>
            {Array.from({ length: 6 }, (_, index) => index + 1).map((count) => <option key={count}>{count}</option>)}
          </select></label>
          <button className="a2-search-icon" type="submit" aria-label="Search">⌕</button>
        </form>
        <div className="a2-account">
          <Modal label="Become a host" trigger="Become a host"><HostInterest /></Modal>
          <Modal label="Display currency" trigger={currency}>
            <p className="a2-muted">Demo conversion rates</p>
            <label>Currency <select value={currency} onChange={(event) => onCurrency?.(event.target.value as Currency)}>
              {Object.entries(currencies).map(([code, { label }]) => <option value={code} key={code}>{label} ({code})</option>)}
            </select></label>
          </Modal>
          <Modal label="Menu" trigger="Menu">
            <ul className="a2-menu">
              <li><a href={homePath}>Browse stays</a></li>
              <li><a href={`${homePath}?saved=1`}>Saved stays ({savedCount})</a></li>
            </ul>
          </Modal>
        </div>
      </div>
    </header>
  );
}

export function ListingCard({ stay, href, currency = "USD", saved, onSave }: {
  stay: Stay; href?: string; currency?: Currency; saved?: boolean; onSave?: () => void;
}) {
  const [localSaved, setLocalSaved] = useState(false);
  const active = saved ?? localSaved;
  return (
    <article className="a2-listing" aria-label={stay.name}>
      <div className="a2-listing-photo">
        {href ? (
          <Link className="a2-listing-link" href={href} aria-label={`View stay: ${stay.name}`}>
            <img src={stay.photo} alt={stay.name} />
            <span className="a2-view-stay">View stay <span aria-hidden="true">→</span></span>
          </Link>
        ) : (
          <>
            <img src={stay.photo} alt={stay.name} />
            <div className="a2-view-photo">
              <Modal label={stay.name} trigger="View photo" wide><img className="a2-full-photo" src={stay.photo} alt={stay.name} /></Modal>
            </div>
          </>
        )}
        <button className="a2-heart" type="button" aria-label={`Save ${stay.name}`} aria-pressed={active}
          onClick={onSave ?? (() => setLocalSaved(!active))}>{active ? "♥" : "♡"}</button>
      </div>
      <div className="a2-listing-heading">
        <strong>{href ? <a href={href} tabIndex={-1}>{stay.name}</a> : stay.name}</strong>
        <span><span aria-hidden="true">★ </span><span className="a2-sr">Rating </span>{stay.rating}</span>
      </div>
      <div className="a2-muted">{stay.description}</div>
      <div className="a2-muted">{dateLabel(stay.checkIn)} to {dateLabel(stay.checkOut)}</div>
      <div className="a2-nightly"><strong>{formatMoney(stay.rate, currency)} night</strong></div>
    </article>
  );
}

export function PropertyHighlight({ children }: { children: ReactNode }) {
  return <div className="a2-highlight"><strong>{children}</strong><span aria-hidden="true" className="a2-gem">♢</span></div>;
}

function PriceBreakdown({ stay, trip, currency, confirmation }: {
  stay: Stay; trip: Trip; currency: Currency; confirmation?: boolean;
}) {
  const rows = priceBreakdown(stay, trip);
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return (
    <dl className="a2-prices">
      {rows.map(({ label, amount, note }) => (
        <div key={label}>
          <dt><details><summary>{label}</summary><small>{note}</small></details></dt>
          <dd className={amount < 0 ? "a2-discount" : undefined}>{formatMoney(amount, currency)}</dd>
        </div>
      ))}
      <div className="a2-total">
        <dt>{confirmation ? `Total (${currency})` : "Total before taxes"}</dt>
        <dd>{formatMoney(total, currency)}</dd>
      </div>
    </dl>
  );
}

export function ReservationCard({ stay = rillwayStay, initialTrip = defaultTrip(stay), currency = "USD" }: {
  stay?: Stay; initialTrip?: Trip; currency?: Currency;
}) {
  const [trip, setTrip] = useState(initialTrip);
  const canReserve = validDate(trip.checkIn) && validDate(trip.checkOut) && trip.checkOut > trip.checkIn;
  const nextDay = validDate(trip.checkIn)
    ? new Date(Date.parse(trip.checkIn) + 86_400_000).toISOString().slice(0, 10) : undefined;
  function reserve(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canReserve) return;
    const query = new URLSearchParams({ stay: stay.id, checkIn: trip.checkIn, checkOut: trip.checkOut, guests: String(trip.guests) });
    window.location.assign(`${confirmationPath}?${query}`);
  }

  return (
    <section className="a2-panel a2-reservation" aria-label="Reservation details">
      <div className="a2-rates">
        <span><strong>{formatMoney(stay.rate, currency)}</strong> night</span>
        <Modal label={`${stay.name} rating`} trigger={`★ ${stay.rating}`}>
          <p>{stay.rating} out of 5 in the demo catalog.</p>
          {stay.id === "rillway" && <p>110 reviews in the design reference.</p>}
        </Modal>
      </div>
      <form onSubmit={reserve}>
        <div className="a2-trip">
          <label>Check-in <input type="date" required value={trip.checkIn}
            onChange={(event) => setTrip({ ...trip, checkIn: event.target.value })} /></label>
          <label>Checkout <input type="date" required min={nextDay} value={trip.checkOut}
            onChange={(event) => setTrip({ ...trip, checkOut: event.target.value })} /></label>
          <label>Guests <select value={trip.guests} onChange={(event) => setTrip({ ...trip, guests: Number(event.target.value) })}>
            {Array.from({ length: stay.capacity }, (_, index) => index + 1).map((count) =>
              <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
          </select></label>
        </div>
        <button className="a2-action a2-reserve" type="submit" disabled={!canReserve}>Reserve</button>
      </form>
      <p className="a2-charge a2-muted">{canReserve ? "Class demo · no payment" : "Choose a checkout date after check-in."}</p>
      {canReserve && <PriceBreakdown stay={stay} trip={trip} currency={currency} />}
    </section>
  );
}

export function ConfirmationCard({ stay = rillwayStay, trip = defaultTrip(stay), currency = "USD" }: {
  stay?: Stay; trip?: Trip; currency?: Currency;
}) {
  return (
    <section className="a2-panel a2-confirmation" aria-label="Booking summary">
      <div className="a2-confirmation-listing">
        <img src={stay.photo} alt="" />
        <div>
          <div><small className="a2-muted">{stay.description}</small><div>{stay.name}</div></div>
          <div>★ {stay.rating}</div>
        </div>
      </div>
      <p className="a2-demo a2-muted">This is a class demo. No booking was made.</p>
      <h2>Price details</h2>
      <PriceBreakdown stay={stay} trip={trip} currency={currency} confirmation />
    </section>
  );
}

export function ReturnLink() {
  return <Link className="a2-action a2-return" href={homePath}>Back to stays</Link>;
}
