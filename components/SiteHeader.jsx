"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["About", "/about/"],
  ["Services", "/services/"],
  ["Contact", "/contact/"],
];

const hasSvgLogo = process.env.NEXT_PUBLIC_LOGO_SVG === "1";

export function Brand() {
  return (
    <Link
      href="/"
      className={"brand" + (hasSvgLogo ? " brand--clear" : "")}
      aria-label="ElectroMech Solutions home"
    >
      <img
        className="brand-logo"
        src={hasSvgLogo ? "/electromech-logo.svg" : "/electromech-logo.jpg"}
        width="249"
        height="169"
        alt="ElectroMech Solutions Limited"
      />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button
          className="nav-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span />
        </button>
        <nav
          id="primary-navigation"
          className={"primary-nav " + (open ? "is-open" : "")}
          aria-label="Primary navigation"
        >
          {links.map(([label, href]) => (
            <Link onClick={() => setOpen(false)} key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link
            className="button button--small mobile-quote"
            href="/contact/"
            onClick={() => setOpen(false)}
          >
            Request a quote
          </Link>
        </nav>
        <Link className="button button--small desktop-quote" href="/contact/">
          Request a quote
        </Link>
      </div>
    </header>
  );
}
