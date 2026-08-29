import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  HardHat,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { Footer } from "../components";
import FloatingSkyconContact from "../components/FloatingSkyconContact";
import "./profile.css";

const phone = "+91 79774 11434";
const whatsapp = "https://wa.me/917977411434";

const team = [
  {
    name: "Akash A. Jadhav",
    role: "Proprietor · BE Civil",
    text: "Civil engineer with extensive experience in building repairs, consultancy, structural methodologies, waterproofing, plumbing and sanitary installations. Skycon Infra was established as a proprietorship company in 2020.",
  },
  {
    name: "Chinmay Shinde",
    role: "Project Head · ME Civil",
    text: "Master's-level civil engineer with around five years of experience, coordinating site activities and supporting project execution, strategy and smooth site functioning.",
  },
  {
    name: "Sanket Chimane",
    role: "Project Head · BE Civil",
    text: "Civil engineer experienced in building repair and rehabilitation, supporting project execution, client communication and overall project progress.",
  },
  {
    name: "Mihir Wagh",
    role: "Site Engineer · BE Civil",
    text: "Civil engineer involved in building repair, site coordination, documentation and resolving work-related issues during execution.",
  },
  {
    name: "Prathmesh Vanjare",
    role: "Site Engineer · BE Civil",
    text: "Civil engineer responsible for site activities, daily progress reporting and maintaining site material records.",
  },
  {
    name: "Fareed Siddique",
    role: "DCE",
    text: "Part of the project execution team supporting Skycon Infra's civil and building repair activities.",
  },
  {
    name: "Sushant Kokare",
    role: "BE Civil",
    text: "Part of the project team supporting execution and site-related civil work.",
  },
];

const certificates = [
  {
    file: "supranav-authorized-applicator.png",
    title: "Supranav / Protégé",
    label: "Authorized Applicator Certificate",
  },
  {
    file: "mcon-rasayan-authorized-applicator.png",
    title: "MCON Rasayan",
    label: "Authorized Applicator Certificate",
  },
  {
    file: "sunanda-approved-applicator.png",
    title: "Sunanda",
    label: "Approved Applicator Certificate",
  },
  {
    file: "dr-fixit-training-certificate.png",
    title: "Dr. Fixit / Pidilite",
    label: "Secondary Training Programme Certificate",
  },
  {
    file: "nerolac-applicator-certificate.png",
    title: "Nerolac",
    label: "Approved Applicator Certificate",
  },
  {
    file: "dulux-akzonobel-certificate.png",
    title: "Dulux / AkzoNobel",
    label: "Applicator / Professional Certificate",
  },
  {
    file: "pidilite-certificate.png",
    title: "Pidilite",
    label: "Company Certificate",
  },
  {
    file: "birla-opus-certificate.png",
    title: "Birla Opus",
    label: "Applicator / Company Certificate",
  },
];

export default function ProfilePage() {
  return (
    <>
      <FloatingSkyconContact />

      <main className="company-profile">

        {/* =====================================================
            HERO
        ===================================================== */}
        <section className="profile-hero">

          <div className="profile-wrap">

            {/* BACK TO HOME */}
            <div className="profile-back-wrap">
              <Link href="/" className="profile-back-btn">
                <span className="profile-back-arrow">←</span>
                <span>Back to Home</span>
              </Link>
            </div>

            <div className="profile-hero-grid">

              <div className="profile-hero-copy">

                <div className="profile-eyebrow profile-eyebrow-light">
                  COMPANY PROFILE · SKYCON INFRA
                </div>

                <h1>
                  Building repair.
                  <br />
                  <span>Done properly.</span>
                </h1>

                <p>
                  Skycon Infra is a civil contracting and building
                  rehabilitation firm focused on restoring existing
                  residential and commercial buildings through structured
                  repair, waterproofing, civil work and finishing.
                </p>

                <div className="profile-actions">

                  <Link
                    href="/#estimation"
                    className="profile-btn profile-btn-red"
                  >
                    Get a free estimation
                    <ArrowRight size={17} />
                  </Link>

                  <a
                    href={`tel:${phone.replaceAll(" ", "")}`}
                    className="profile-btn profile-btn-outline"
                  >
                    Call {phone}
                  </a>

                </div>
              </div>

              <div className="profile-hero-side">

                <div className="profile-stat">
                  <span className="profile-stat-number">
                    25+
                  </span>

                  <span className="profile-stat-label">
                    Projects completed & handed over
                  </span>
                </div>

                <div className="profile-stat">
                  <span className="profile-stat-number">
                    10+
                  </span>

                  <span className="profile-stat-label">
                    Years of civil / building-repair experience
                  </span>
                </div>

                <div className="profile-stat">
                  <span className="profile-stat-number">
                    360°
                  </span>

                  <span className="profile-stat-label">
                    Repair, rehabilitation, waterproofing & finishing
                  </span>
                </div>

              </div>

            </div>
          </div>
        </section>


        {/* =====================================================
            01 — WHO WE ARE
        ===================================================== */}
        <section className="profile-section profile-white">

          <div className="profile-wrap">

            <div className="profile-section-head">

              <div className="profile-eyebrow">
                01 — WHO WE ARE
              </div>

              <h2>
                A civil contracting firm built around
                <span> restoration.</span>
              </h2>

            </div>

            <div className="profile-story profile-story-compact">

              <div className="profile-story-lead">
                Skycon Infra entered the Mumbai and Navi Mumbai market
                with an experienced team focused on building repair,
                civil restoration and rehabilitation.
              </div>

              <div className="profile-story-copy">

                <p>
                  The company combines practical site experience with
                  civil-engineering knowledge to handle common building
                  problems such as structural deterioration, damaged
                  concrete, cracks, leakage, seepage, waterproofing,
                  plaster, plumbing and external finishing. Its approach
                  is straightforward: understand the condition, select
                  the right treatment, execute systematically and focus
                  on quality, technical execution and client satisfaction.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            02 — WORKING PHILOSOPHY
        ===================================================== */}
        <section className="profile-section profile-soft profile-philosophy-section">

          <div className="profile-wrap">

            <div className="profile-eyebrow">
              02 — OUR WORKING PHILOSOPHY
            </div>

            <div className="profile-philosophy-grid">

              <div className="profile-philosophy-title">

                <h2>
                  Diagnose.
                  <br />
                  Execute.
                  <br />
                  <span>Protect.</span>
                </h2>

                <p>
                  Understand the building first. Choose the right repair.
                  Execute with control.
                </p>

              </div>


              <div className="profile-philosophy-content">

                <article className="profile-philosophy-card philosophy-blue">

                  <div className="profile-number">
                    01
                  </div>

                  <div>

                    <h3>
                      Understand the actual problem
                    </h3>

                    <p>
                      Start with the existing condition — cracks,
                      damaged concrete, leakage, plaster deterioration
                      and other visible or underlying issues.
                    </p>

                  </div>

                </article>


                <article className="profile-philosophy-card philosophy-red">

                  <div className="profile-number">
                    02
                  </div>

                  <div>

                    <h3>
                      Choose the right repair system
                    </h3>

                    <p>
                      Select the appropriate treatment and materials
                      according to the building condition and repair
                      requirement.
                    </p>

                  </div>

                </article>


                <article className="profile-philosophy-card philosophy-navy">

                  <div className="profile-number">
                    03
                  </div>

                  <div>

                    <h3>
                      Control quality during execution
                    </h3>

                    <p>
                      Planned execution, technical supervision and
                      attention to finishing help deliver reliable
                      restoration work.
                    </p>

                  </div>

                </article>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            03 — TEAM & EXPERIENCE
        ===================================================== */}
        <section className="profile-section profile-soft">

          <div className="profile-wrap">

            <div className="profile-eyebrow">
              03 — TEAM & EXPERIENCE
            </div>

            <div className="profile-section-head">

              <h2>
                Engineering knowledge backed by
                <span> site experience.</span>
              </h2>

              <p>
                A civil-engineering-led team supporting planning,
                execution, site coordination and client communication.
              </p>

            </div>

            <div className="profile-team-grid">

              {team.map((member, index) => (

                <article
                  className="profile-team-card"
                  key={member.name}
                >

                  <div className="profile-team-index">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="profile-team-card-top">

                    <div>

                      <h3>
                        {member.name}
                      </h3>

                      <div className="profile-team-role">
                        {member.role}
                      </div>

                    </div>

                  </div>

                  <p>
                    {member.text}
                  </p>

                </article>

              ))}

            </div>

          </div>

        </section>


        {/* =====================================================
            04 — QUALITY
        ===================================================== */}
        <section className="profile-quality">

          <div className="profile-wrap">

            <div className="profile-quality-grid">

              <div className="profile-quality-copy">

                <div className="profile-eyebrow profile-eyebrow-light">
                  04 — QUALITY & CLIENT COMMITMENT
                </div>

                <h2>
                  Quality is not a final
                  <span> inspection.</span>
                </h2>

                <p>
                  It is built into planning, execution, supervision and
                  finishing throughout the restoration process.
                </p>

              </div>


              <div className="profile-quality-points">

                <div>
                  <ClipboardCheck size={22} />

                  <span>
                    Planned execution with technical supervision
                  </span>
                </div>

                <div>
                  <HardHat size={22} />

                  <span>
                    Safety-conscious work around occupied buildings
                  </span>
                </div>

                <div>
                  <ShieldCheck size={22} />

                  <span>
                    Quality materials and established product systems
                  </span>
                </div>

                <div>
                  <CheckCircle2 size={22} />

                  <span>
                    Attention to finishing and final rectification
                  </span>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            05 — CERTIFICATES
        ===================================================== */}
        <section className="profile-section profile-white">

          <div className="profile-wrap">

            <div className="profile-eyebrow">
              05 — CERTIFICATES & CREDENTIALS
            </div>

            <div className="profile-section-head">

              <h2>
                Credentials that support
                <span> our technical work.</span>
              </h2>

              <p>
                Selected certificates and applicator credentials
                associated with the company's technical work.
              </p>

            </div>


            <div className="profile-certificate-grid">

              {certificates.map((certificate) => (

                <article
                  className="profile-certificate-card"
                  key={certificate.file}
                >

                  <div className="profile-certificate-image">

                    <Image
                      src={`/images/certificates/${certificate.file}`}
                      alt={`${certificate.title} certificate`}
                      width={900}
                      height={1100}
                    />

                    <div className="profile-certificate-overlay">

                      <span>
                        SKYCON INFRA
                      </span>

                      <strong>
                        ↗
                      </strong>

                    </div>

                  </div>


                  <div className="profile-certificate-info">

                    <div className="profile-certificate-label">
                      {certificate.label}
                    </div>

                    <h3>
                      {certificate.title}
                    </h3>

                    <span className="profile-certificate-arrow">
                      +
                    </span>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>


        {/* =====================================================
            06 — FINAL CTA
        ===================================================== */}
        <section className="profile-cta">

          <div className="profile-wrap">

            <div className="profile-cta-inner">

              <div>

                <div className="profile-eyebrow profile-eyebrow-light">
                  06 — WORK WITH SKYCON INFRA
                </div>

                <h2>
                  Have a building that
                  <span> needs attention?</span>
                </h2>

                <p>
                  Discuss your building condition, repair requirement
                  or waterproofing issue with the team and arrange a
                  site inspection.
                </p>

              </div>


              <div className="profile-actions">

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-btn profile-btn-white"
                >
                  WhatsApp us
                  <ArrowRight size={17} />
                </a>

                <a
                  href={`tel:${phone.replaceAll(" ", "")}`}
                  className="profile-btn profile-btn-outline"
                >
                  Call {phone}
                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}