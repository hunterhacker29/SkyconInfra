"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const aboutHref = isHome ? "#about" : "/#about";
  const servicesHref = isHome ? "#services" : "/#services";
  const partnersHref = isHome ? "#partners" : "/#partners";
  const contactHref = isHome ? "#contact" : "/#contact";
  const estimationHref = isHome ? "#estimation" : "/#estimation";

  return (
    <header className="site-header">
      <div className="nav-container">

        {/* LOGO / BRAND */}
        <Link href="/" className="brand">
          <span className="brand-logo">
            <Image
              src="/images/logo.png"
              alt="Skycon Infra"
              width={58}
              height={58}
              priority
            />
          </span>

          <span className="brand-copy">
            <strong className="brand-name-highlight">
              SKYCON <span>INFRA</span>
            </strong>

            <small>
              BUILDING · RESTORING · STRENGTHENING
            </small>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="main-nav"
          aria-label="Main navigation"
        >
          <Link href={aboutHref}>
            About
          </Link>

          <Link href={servicesHref}>
            Services
          </Link>

          <Link href={partnersHref}>
            Partners
          </Link>

          <Link href={contactHref}>
            Contact
          </Link>
        </nav>

        {/* CTA */}
        <Link
          href={estimationHref}
          className="nav-quote"
        >
          <span>
            Get Free Quote
          </span>

          <ArrowRight
            size={15}
            strokeWidth={2.5}
          />
        </Link>

      </div>
    </header>
  );
}

export default Header;