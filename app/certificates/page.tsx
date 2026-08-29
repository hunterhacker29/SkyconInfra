"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./certificates.module.css";

const certificates = [
  {
    number: "01",
    title: "Birla Opus Certificate",
    subtitle: "Applicator / professional credential",
    image: "/images/certificates/birla-opus-certificate.png",
  },
  {
    number: "02",
    title: "Dr. Fixit Training Certificate",
    subtitle: "Training and application credential",
    image: "/images/certificates/dr-fixit-training-certificate.png",
  },
  {
    number: "03",
    title: "Dulux AkzoNobel Certificate",
    subtitle: "Applicator / product credential",
    image: "/images/certificates/dulux-akzonobel-certificate.png",
  },
  {
    number: "04",
    title: "MCON Rasayan Authorized Applicator",
    subtitle: "Authorized applicator credential",
    image:
      "/images/certificates/mcon-rasayan-authorized-applicator.png",
  },
  {
    number: "05",
    title: "Nerolac Applicator Certificate",
    subtitle: "Applicator credential",
    image:
      "/images/certificates/nerolac-applicator-certificate.png",
  },
  {
    number: "06",
    title: "Pidilite Certificate",
    subtitle: "Product / applicator credential",
    image: "/images/certificates/pidilite-certificate.png",
  },
  {
    number: "07",
    title: "Sunanda Approved Applicator",
    subtitle: "Approved applicator credential",
    image:
      "/images/certificates/sunanda-approved-applicator.png",
  },
  {
    number: "08",
    title: "Supranav Authorized Applicator",
    subtitle: "Authorized applicator credential",
    image:
      "/images/certificates/supranav-authorized-applicator.png",
  },
];

type Certificate = (typeof certificates)[number];

export default function CertificatesPage() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  useEffect(() => {
    if (!selectedCertificate) {
      document.body.style.overflow = "";
      return;
    }

    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    document.addEventListener("keydown", handleKeyboard);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyboard);
      document.body.style.overflow = "";
    };
  }, [selectedCertificate]);

  return (
    <main className={styles.page}>
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/" className={styles.brand}>
            <Image
              src="/images/logo.png"
              alt="Skycon Infra"
              width={52}
              height={52}
              priority
            />

            <div className={styles.brandText}>
              <strong>SKYCON INFRA</strong>

              <span>
                BUILDING · RESTORING · STRENGTHENING
              </span>
            </div>
          </Link>

          <Link href="/" className={styles.backLink}>
            <span>←</span>
            Back to Home
          </Link>
        </div>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroLabel}>
            06 — CERTIFICATES &amp; CREDENTIALS
          </div>

          <div className={styles.heroGrid}>
            <div>
              <h1>
                Credentials
                <br />
                <span>that support the work.</span>
              </h1>
            </div>

            <div className={styles.heroSide}>
              <p>
                Professional applicator, training and
                product-related credentials associated with
                Skycon Infra&apos;s building restoration and
                finishing work.
              </p>

              <div className={styles.count}>
                <strong>08</strong>
                <span>CREDENTIALS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          GALLERY
      ===================================================== */}

      <section className={styles.gallery}>
        <div className={styles.container}>
          <div className={styles.galleryHeading}>
            <div>
              <span className={styles.galleryEyebrow}>
                VERIFIED CREDENTIALS
              </span>

              <h2>
                Professional
                <br />
                <em>credentials.</em>
              </h2>
            </div>

            <p>
              Explore the certificates supporting Skycon
              Infra&apos;s professional applications and
              restoration work.
              <br />
              <strong>
                Hover to preview · Click to enlarge
              </strong>
            </p>
          </div>

          <div className={styles.grid}>
            {certificates.map((certificate, index) => (
              <button
                key={certificate.title}
                type="button"
                className={`${styles.card} ${
                  styles[`card${index + 1}`]
                }`}
                onClick={() =>
                  setSelectedCertificate(certificate)
                }
                aria-label={`View ${certificate.title}`}
              >
                <div className={styles.imageWrap}>
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    sizes="
                      (max-width: 600px) 100vw,
                      (max-width: 900px) 50vw,
                      25vw
                    "
                    className={styles.image}
                  />

                  <div className={styles.overlay}>
                    <span>VIEW CERTIFICATE</span>

                    <strong>↗</strong>
                  </div>
                </div>

                <div className={styles.cardInfo}>
                  <span>{certificate.number}</span>

                  <div>
                    <h3>{certificate.title}</h3>

                    <p>{certificate.subtitle}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className={styles.cta}>
        <div className={styles.container}>
          <div>
            <span>SKYCON INFRA</span>

            <h2>
              Experience matters.
              <br />
              <em>Credentials prove it.</em>
            </h2>
          </div>

          <Link
            href="/#estimation"
            className={styles.ctaButton}
          >
            <span>Start a Project</span>
            <strong>↗</strong>
          </Link>
        </div>
      </section>

      {/* =====================================================
          LIGHTBOX
      ===================================================== */}

      {selectedCertificate && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCertificate.title}
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.close}
              onClick={() =>
                setSelectedCertificate(null)
              }
              aria-label="Close certificate"
            >
              ×
            </button>

            <div className={styles.lightboxImage}>
              <Image
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                fill
                sizes="95vw"
                className={styles.fullImage}
                priority
              />
            </div>

            <div className={styles.lightboxInfo}>
              <div>
                <span>CREDENTIAL</span>

                <h3>
                  {selectedCertificate.title}
                </h3>

                <p>
                  {selectedCertificate.subtitle}
                </p>
              </div>

              <strong>
                {selectedCertificate.number}
              </strong>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}