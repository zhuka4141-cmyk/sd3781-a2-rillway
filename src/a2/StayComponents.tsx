import type { ReactNode } from "react";
import { Link } from "../components/Link/Link";
import { confirmationPath, homePath, money, priceRows, rillwayStay, total, trip } from "./stays";
import type { Stay } from "./stays";
import "./stay.css";

export function MainNavigation() {
  return (
    <header className="a2-header">
      <div className="a2-header-inner">
        <div className="a2-brand">airbnb</div>
        <div className="a2-search">
          <span>Anywhere</span><span>Any week</span><span>Add guests</span>
          <span className="a2-search-icon" aria-hidden="true">⌕</span>
        </div>
        <div className="a2-account">
          <strong>Become a Host</strong><span aria-hidden="true">◎</span>
          <span className="a2-account-pill" aria-hidden="true">☰ <span>●</span></span>
        </div>
      </div>
    </header>
  );
}

export function ListingCard({ stay, href }: { stay: Stay; href?: string }) {
  const content = (
    <>
      <div className="a2-listing-photo">
        <img src={stay.photo} alt="" />
        <span className="a2-heart" aria-hidden="true">♡</span>
        <span className="a2-dots" aria-hidden="true"><i /><i /><i /><i /><i /></span>
        {href && <span className="a2-view-stay">View stay <span aria-hidden="true">→</span></span>}
      </div>
      <div className="a2-listing-heading">
        <strong>{stay.name}</strong>
        <span><span aria-hidden="true">★ </span><span className="a2-sr">Rating </span>{stay.rating}</span>
      </div>
      <div className="a2-muted">{stay.description}</div>
      <div className="a2-muted">{stay.dates}</div>
      <div className="a2-nightly"><strong>{money.format(stay.rate)} night</strong></div>
    </>
  );

  return (
    <article className="a2-listing">
      {href ? <Link className="a2-listing-link" href={href}>{content}</Link> : content}
    </article>
  );
}

export function PropertyHighlight({ children }: { children: ReactNode }) {
  return (
    <div className="a2-highlight">
      <strong>{children}</strong><span aria-hidden="true" className="a2-gem">♢</span>
    </div>
  );
}

function PriceBreakdown({ confirmation = false }: { confirmation?: boolean }) {
  return (
    <dl className="a2-prices">
      {priceRows.map(({ label, amount }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className={amount < 0 && !confirmation ? "a2-discount" : undefined}>{money.format(amount)}</dd>
        </div>
      ))}
      <div className="a2-total">
        <dt>{confirmation ? "Total (USD)" : "Total before taxes"}</dt>
        <dd>{money.format(total)}</dd>
      </div>
    </dl>
  );
}

export function ReservationCard() {
  return (
    <section className="a2-panel a2-reservation" aria-label="Reservation details">
      <div className="a2-rates">
        <span><s>$500</s> <strong>{money.format(rillwayStay.rate)}</strong> night</span>
        <span className="a2-rating">★ {rillwayStay.rating} · <span className="a2-muted">110 reviews</span></span>
      </div>
      <dl className="a2-trip">
        <div><dt>Check-in</dt><dd>{trip.checkIn}</dd></div>
        <div><dt>Checkout</dt><dd>{trip.checkOut}</dd></div>
        <div><dt>Guests</dt><dd>{trip.guests}</dd></div>
      </dl>
      <Link className="a2-action a2-reserve" href={confirmationPath}>Reserve</Link>
      <p className="a2-charge a2-muted">You won’t be charged yet</p>
      <PriceBreakdown />
    </section>
  );
}

export function ConfirmationCard() {
  return (
    <section className="a2-panel a2-confirmation" aria-label="Booking summary">
      <div className="a2-confirmation-listing">
        <img src={rillwayStay.photo} alt="" />
        <div>
          <div><small className="a2-muted">{rillwayStay.description}</small><div>{rillwayStay.name}</div></div>
          <div>★ {rillwayStay.rating} <span className="a2-muted">(110 reviews) · Superhost</span></div>
        </div>
      </div>
      <p className="a2-demo a2-muted">This is a class demo. No booking was made.</p>
      <h2>Price details</h2>
      <PriceBreakdown confirmation />
    </section>
  );
}

export function ReturnLink() {
  return <Link className="a2-action a2-return" href={homePath}>Back to stays</Link>;
}
