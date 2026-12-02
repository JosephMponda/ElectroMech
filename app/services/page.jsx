import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { PageHero } from "@/components/PageHero";
import { services, siteImages } from "@/lib/site-data";
export const metadata = {
  title: "Services",
  description:
    "Design, project management, asset management and advisory services from ElectroMech Solutions.",
};
export default function Services() {
  return (
    <>
      <PageHero
        title="Engineering excellence through focused, dependable services."
        lead="From planning to delivery, our consultancy services bring together innovation, precision and practical long-term value."
        image={siteImages.headers.services}
      />
      <section className="section">
        <div className="container">
          <SectionHeading title="The right level of technical support for the job." />
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
