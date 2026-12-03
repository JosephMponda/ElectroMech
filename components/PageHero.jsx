import Image from "next/image";

// Page header. With an image ({ src }) it becomes a decorative banner under a navy overlay.
// Children (for example buttons) render below the lead text.
export function PageHero({ title, lead, image, children }) {
  return (
    <section className={"page-hero" + (image ? " page-hero--image" : "")}>
      {image && (
        <Image className="page-hero-image" src={image.src} alt="" fill priority sizes="100vw" />
      )}
      <div className="container">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
