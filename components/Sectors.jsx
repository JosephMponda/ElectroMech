import { SectionHeading } from "@/components/SectionHeading";
import { sectors } from "@/lib/site-data";

// Renders only sectors the company has confirmed. With none, it renders nothing.
export function Sectors() {
  const items = sectors.filter((item) => item.confirmed && item.name);
  if (!items.length) return null;
  return (
    <section className="section section--tint">
      <div className="container">
        <SectionHeading title="Sectors we support." />
        <div className="reasons">
          {items.map((item) => (
            <article key={item.name}>
              <h3>{item.name}</h3>
              {item.description && <p>{item.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
