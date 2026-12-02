import Image from "next/image";

// Page header. With an image ({ src }) it becomes a decorative banner under a navy overlay.
export function PageHero({ title, lead, image }) {
  return (
    <section className={"page-hero" + (image ? " page-hero--image" : "")}>
      {image && (
        <Image className="page-hero-image" src={image.src} alt="" fill priority sizes="100vw" />
      )}
      <div className="container">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
