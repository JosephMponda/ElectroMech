import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { siteImages } from "@/lib/site-data";

export const metadata = {
  title: "Insights",
  description: "Engineering insights from ElectroMech Solutions Limited.",
  robots: { index: false, follow: true },
};

export default function Insights() {
  return (
    <>
      <PageHero
        title="Insights are on the way."
        lead="We are preparing practical articles on electrical and mechanical engineering. In the meantime, our team is happy to answer your questions directly."
        image={siteImages.headers.insights}
      >
        <div className="hero-actions">
            <Link className="button" href="/contact/">
              Ask the team
            </Link>
          </div>
      </PageHero>
    </>
  );
}
