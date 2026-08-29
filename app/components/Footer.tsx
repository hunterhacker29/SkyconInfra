"use client";

import Image from "next/image";
import Link from "next/link";

import {
  MessageCircle,
  Mail,
  Instagram,
  Phone,
  MapPin,
} from "lucide-react";

import {
  ADDRESS,
  DISPLAY_PHONE,
  EMAIL,
  INSTAGRAM,
  PHONE,
} from "../data";

export function Footer() {
  return (
    <footer className="footer">

      <div className="wrap footer-grid">

        {/* =================================================
            COMPANY
            ================================================= */}

        <div className="footer-company">

          <Image
            src="/images/logo.png"
            alt="Skycon Infra"
            width={72}
            height={72}
          />

          <h3>
            SKYCON INFRA
          </h3>

          <p>
            Building repair, rehabilitation,
            waterproofing, painting and restoration
            for existing residential and commercial
            buildings.
          </p>

          <div className="socials">

            <a
              href={`https://wa.me/${PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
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
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram />
            </a>

          </div>

        </div>


        {/* =================================================
            EXPLORE
            ================================================= */}

        <div className="footer-column">

          <h4>
            Explore
          </h4>

          <Link href="/#about">
            Company Profile
          </Link>

          <Link href="/#services">
            What We Do
          </Link>

          <Link href="/projects">
            All Projects
          </Link>

          <Link href="/certificates">
            Credentials
          </Link>

          <Link href="/#estimation">
            Free Estimation
          </Link>

        </div>


        {/* =================================================
            CONTACT
            ================================================= */}

        <div className="footer-column footer-contact-column">

          <h4>
            Contact
          </h4>

          <a href={`tel:+${PHONE}`}>
            <Phone size={14} />

            <span>
              {DISPLAY_PHONE}
            </span>
          </a>

          <a href={`mailto:${EMAIL}`}>
            <Mail size={14} />

            <span>
              {EMAIL}
            </span>
          </a>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={14} />

            <span>
              Instagram
            </span>
          </a>

          <p>
            <MapPin size={14} />

            <span>
              {ADDRESS}
            </span>
          </p>

        </div>

      </div>


      {/* =================================================
          FOOTER BOTTOM
          ================================================= */}

      <div className="wrap footer-bottom">

        <span>
          © {new Date().getFullYear()}
          {" "}
          Skycon Infra.
          All rights reserved.
        </span>

        <span>
          ISO 9001-2015 · Repair · Restore · Protect
        </span>

      </div>

    </footer>
  );
}

export default Footer;