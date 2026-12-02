import Image from "next/image";
import Link from "next/link";
import { Credentials } from "@/components/Proof";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutDetails, leadership, siteImages } from "@/lib/site-data";

const icons = {
  vision: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  mission: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  services: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
};

function ValueIcon({ name }) {
  return (
    <svg
      className="value-icon"
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
export const metadata = {
  title: "About / Our Team",
  description:
    "About ElectroMech Solutions Limited, mechanical and electrical engineering consultants in Lilongwe.",
};
export default function About() {
  return (
    <>
      <PageHero
        title="Engineering with purpose, leading with vision."
        lead="A professional consulting firm providing mechanical and electrical engineering services to industry."
        image={siteImages.headers.about}
      />
      <section className="section">
        <div className="container split">
          <div className="image-frame">
            <Image
              src={siteImages.about.src}
              alt={siteImages.about.alt}
              width="800"
              height="300"
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div>
            <SectionHeading
              title="Technical work grounded in your requirement."
              lead="ElectroMech is set up to support industry with practical electrical and mechanical engineering input. We focus on clarity, disciplined delivery and solutions that work in context."
            />
            <p>
              Our work covers design and development, project management, asset
              management and technical advisory.
            </p>
          </div>
        </div>
      </section>
      {(aboutDetails.foundedYear || aboutDetails.story) && (
        <section className="section section--tint">
          <div className="container">
            <SectionHeading title="Our story." />
            {aboutDetails.foundedYear && <p>Founded in {aboutDetails.foundedYear}.</p>}
            {aboutDetails.story && <p>{aboutDetails.story}</p>}
          </div>
        </section>
      )}
      <section className="section dark-section">
        <div className="container">
          <SectionHeading
            dark
            title="Where we are going, and how we get there."
          />
          <div className="values">
            <article className="value">
              <ValueIcon name="vision" />
              <h3>Vision</h3>
              <p>
                To be the electrical and mechanical consultant of choice in
                Malawi and beyond.
              </p>
            </article>
            <article className="value">
              <ValueIcon name="mission" />
              <h3>Mission</h3>
              <p>
                Specifically-designed, practical, innovative, cost-effective
                engineering solutions and unmatched customer service.
              </p>
            </article>
            <article className="value">
              <ValueIcon name="services" />
              <h3>What we do</h3>
              <p>
                Design & Development, Project Management, Asset Management and
                Advisory.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              title="Leadership."
              lead="Eng. Eugenio Tebulo, Managing Director, leads ElectroMech Solutions Limited."
            />
            <Link className="button button--outline" href="/contact/">
              Speak to the team
            </Link>
          </div>
          <div>
            {leadership.map((person) => (
              <article className="team-card" key={person.name}>
                {person.photo && (
                  <Image
                    className="team-photo"
                    src={person.photo.src}
                    alt={person.photo.alt}
                    width={400}
                    height={500}
                  />
                )}
                <p className="role">{person.role}</p>
                <h2>{person.name}</h2>
                {person.bio && <p>{person.bio}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
      <Credentials />
    </>
  );
}
