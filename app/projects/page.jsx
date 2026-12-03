import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { profileUrl, siteImages } from "@/lib/site-data";

export const metadata = {
  title: "Projects",
  description: "Selected project work from ElectroMech Solutions is shared on request.",
  robots: { index: false, follow: true },
};

export default function Projects() {
  return (
    <>
      <PageHero
        title="Project work, shared on request."
        lead="Our company profile describes our services and the organisations we work with. To discuss relevant experience for your project, get in touch."
        image={siteImages.headers.projects}
      >
        <div className="hero-actions">
            <a className="button" href={profileUrl} target="_blank" rel="noreferrer">
              Download company profile
            </a>
            <Link className="button button--ghost" href="/contact/">
              Contact us
            </Link>
          </div>
      </PageHero>
    </>
  );
}
