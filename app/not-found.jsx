import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { siteImages } from "@/lib/site-data";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      title="We could not find that page."
      lead="The link may be out of date. Try one of these instead."
      image={siteImages.headers.notFound}
    >
      <div className="hero-actions">
          <Link className="button" href="/">
            Go to the homepage
          </Link>
          <Link className="button button--ghost" href="/services/">
            View services
          </Link>
          <Link className="button button--ghost" href="/contact/">
            Contact us
          </Link>
        </div>
    </PageHero>
  );
}
