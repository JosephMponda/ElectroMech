import { existsSync } from "node:fs";

// If a vector/transparent logo is added at public/electromech-logo.svg, the header uses it
// automatically (and drops the white badge). Otherwise the supplied JPG stays in place.
const hasSvgLogo = existsSync(new URL("./public/electromech-logo.svg", import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_LOGO_SVG: hasSvgLogo ? "1" : "" },
};
export default nextConfig;
