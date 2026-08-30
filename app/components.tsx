'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Menu,
  X,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  Instagram,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';
import {
  ADDRESS,
  DISPLAY_PHONE,
  EMAIL,
  INSTAGRAM,
  PHONE,
} from './data';

export function Header() {
  const [open, setOpen] = useState(false);

  const nav = [
    ['About', '/profile'],
    ['Services', '/services'],
    ['Projects', '/projects'],
    ['Partners', '/#partners'],
    ['Contact', '/contact'],
  ];

  return (
    <header className="site-header">
      <div className="wrap header-inner">

        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="Skycon Infra"
            width={58}
            height={58}
            priority
          />

          <span>
            <strong>SKYCON INFRA</strong>
            <small>
              BUILDING · RESTORING · STRENGTHENING
            </small>
          </span>
        </Link>

        <button
          className="menu-btn"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'nav open' : 'nav'}>
          {nav.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}

          <Link
            className="nav-cta"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Get Free Quote
            <ArrowRight size={15} />
          </Link>
        </nav>

      </div>
    </header>
  );
}


export function Footer() {
  return (
    <footer className="footer">

      <div className="wrap footer-grid">

        {/* =========================
            COMPANY
        ========================== */}
        <div>
          <Image
            src="/images/logo.png"
            alt="Skycon Infra"
            width={72}
            height={72}
          />

          <h3>SKYCON INFRA</h3>

          <p>
            Building repair, rehabilitation, waterproofing,
            painting and restoration for existing buildings.
          </p>

          <div className="socials">

            <a
              href={`https://wa.me/${PHONE}`}
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
            </a>

            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
            >
              <Mail />
            </a>

            <a
              href={INSTAGRAM}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram />
            </a>

          </div>
        </div>


        {/* =========================
            EXPLORE
        ========================== */}
        <div>
          <h4>Explore</h4>

          {/* Company Profile */}
          <Link href="/profile">
            Company Profile
          </Link>

          {/* What We Do → Home page What We Do section */}
          <Link href="/#services">
            What We Do
          </Link>

          {/* All Projects → Projects page */}
          <Link href="/projects">
            All Projects
          </Link>

          {/* Free Estimation → Home page estimation section */}
          <Link href="/#estimation">
            Free Estimation
          </Link>
        </div>


        {/* =========================
            CONTACT
        ========================== */}
        <div>
          <h4>Contact</h4>

          <a href={`tel:+${PHONE}`}>
            <Phone size={14} />
            {DISPLAY_PHONE}
          </a>

          <a href={`mailto:${EMAIL}`}>
            <Mail size={14} />
            {EMAIL}
          </a>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={14} />
            @skycon_infra
          </a>

          <p>
            <MapPin size={14} />
            {ADDRESS}
          </p>
        </div>

      </div>


      {/* =========================
          FOOTER BOTTOM
      ========================== */}
      <div className="wrap footer-bottom">

        <span>
          © 2026 Skycon Infra. All rights reserved.
        </span>

        <span>
          ISO 9001-2015 · Repair · Restore · Protect
        </span>

      </div>

    </footer>
  );
}