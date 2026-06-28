// "Find us" — address, phone and opening hours.
//
// Address, postcode, phone and the opening hours are LIVE from the API.
// The delivery/collection/payment lines are fixed marketing copy.

const DAY_ORDER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

function formatTime(hour, min) {
  return `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

function capitalise(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// Turns the 7 raw day objects into tidy rows, merging neighbouring days that
// share the same hours into a range, e.g. "Monday – Thursday  17:00 – 22:00".
function buildHoursRows(openingTimes) {
  const byDay = {};
  for (const t of openingTimes) {
    byDay[t.open_day] = t;
  }

  const rows = [];
  let current = null;

  for (const day of DAY_ORDER) {
    const t = byDay[day];
    if (!t) continue;

    const hours = `${formatTime(t.open_hour, t.open_min)} – ${formatTime(
      t.close_hour,
      t.close_min
    )}`;

    if (current && current.hours === hours) {
      current.endDay = day; // extend the current range
    } else {
      if (current) rows.push(current);
      current = { startDay: day, endDay: day, hours };
    }
  }
  if (current) rows.push(current);

  return rows.map((r) => ({
    label:
      r.startDay === r.endDay
        ? capitalise(r.startDay)
        : `${capitalise(r.startDay)} – ${capitalise(r.endDay)}`,
    hours: r.hours,
  }));
}

function FindUs({ shop, openingTimes }) {
  const hoursRows = buildHoursRows(openingTimes);

  return (
    <section className="findus">
      <div className="container findus-grid">
        <div>
          <div className="section-label">Find us</div>

          <div className="findus-address">
            {shop.address}
            <br />
            {shop.postcode}
          </div>

          <p className="findus-phone">
            <span className="findus-phone-number">{shop.phone}</span>
            <span className="findus-phone-note"> — call for collection orders</span>
          </p>

          <div className="findus-lines">
            <p>
              <strong>Delivery:</strong> Free, around 60 minutes
            </p>
            <p>
              <strong>Collection:</strong> Ready in about 30 minutes
            </p>
            <p>
              <strong>Payment:</strong> Card online via Stripe, or cash on
              collection
            </p>
          </div>
        </div>

        <div className="hours-box">
          <h3 className="hours-title">Opening hours</h3>
          {hoursRows.map((row) => (
            <div className="hours-row" key={row.label}>
              <span className="hours-day">{row.label}</span>
              <span className="hours-time">{row.hours}</span>
            </div>
          ))}
          <div className="hours-pill">
            <span className="dot"></span> Open every evening, 7 days a week
          </div>
        </div>
      </div>
    </section>
  );
}

export default FindUs;
