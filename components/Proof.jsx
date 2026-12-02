import { credentials, proofPoints } from "@/lib/site-data";

// Renders only entries the company has verified. With none, it renders nothing.
export function ProofStrip() {
  const items = proofPoints.filter((item) => item.verified && item.label);
  if (!items.length) return null;
  return (
    <div className="credibility-strip">
      <div className="container">
        {items.map((item) => (
          <div key={item.label}>
            {item.value && <strong>{item.value} </strong>}
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Credentials() {
  const items = credentials.filter((item) => item.verified && item.name);
  if (!items.length) return null;
  return (
    <section className="section section--tint">
      <div className="container">
        <h2>Registrations and standards</h2>
        <ul className="credentials-list">
          {items.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              {item.detail && <span> {item.detail}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
