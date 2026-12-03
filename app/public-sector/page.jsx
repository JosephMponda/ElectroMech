import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { profileUrl, publicSector, siteImages } from "@/lib/site-data";

export const metadata = {
  title: "Public sector and procurement",
  description:
    "How public institutions and procurement teams can engage ElectroMech Solutions Limited.",
  // While the page is switched off it must never be indexed.
  robots: publicSector.show ? undefined : { index: false, follow: false },
};

// Renders only facts the company has confirmed in lib/site-data.js. With show: false it is a 404.
export default function PublicSector() {
  if (!publicSector.show) notFound();
  const { intro, maneps, categories, documents } = publicSector;
  return (
    <>
      <PageHero
        title="Working with public institutions."
        lead={intro || "Procurement information for institutions and tender teams."}
        image={siteImages.headers.publicSector}
      />
      {maneps.registered && (
        <section className="section">
          <div className="container">
            <SectionHeading title="Registered on MANEPS." />
            <p>
              {maneps.vendorName ? <strong>{maneps.vendorName}</strong> : "ElectroMech Solutions Limited"}
              {maneps.status ? ` is listed on MANEPS as: ${maneps.status}.` : " is registered on MANEPS."}{" "}
              You can verify our registration on the{" "}
              <a href="https://maneps.mw" target="_blank" rel="noreferrer">
                MANEPS portal
              </a>
              , operated by the Public Procurement and Disposal of Assets Authority.
            </p>
          </div>
        </section>
      )}
      {categories.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <SectionHeading title="Areas we bid for." />
            <ul className="credentials-list">
              {categories.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {documents.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading title="Documents available on request." />
            <ul className="credentials-list">
              {documents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="section dark-section">
        <div className="container">
          <SectionHeading title="Send us the requirement." />
          <p>Tell us what the tender or request asks for and we will respond with the right next step.</p>
          <div className="hero-actions">
            <Link className="button" href="/contact/">
              Request a quote
            </Link>
            <a className="button button--ghost" href={profileUrl} target="_blank" rel="noreferrer">
              Company profile (PDF)
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
