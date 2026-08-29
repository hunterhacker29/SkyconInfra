import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  HardHat,
  Layers3,
  Paintbrush,
  Ruler,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { Footer } from "../components";
import Header from "../components/Header";
import FloatingSkyconContact from "../components/FloatingSkyconContact";
import "./profile.css";

const phone = "+91 79774 11434";
const whatsapp = "https://wa.me/917977411434";

const services = [
  {
    no: "01",
    icon: Building2,
    title: "Structural Building Repair",
    text: "Repair and rehabilitation of RCC structural members including columns, beams and slabs, with attention to damaged concrete, exposed reinforcement, cracks and strengthening requirements.",
  },
  {
    no: "02",
    icon: Wrench,
    title: "Civil Repairs",
    text: "Civil restoration work including damaged plaster, brickwork, parapet coping, separation cracks and other deteriorated building elements.",
  },
  {
    no: "03",
    icon: Droplets,
    title: "Waterproofing",
    text: "Waterproofing solutions for terraces, overhead tanks, chajjas and other areas affected by leakage, seepage or water-related deterioration.",
  },
  {
    no: "04",
    icon: Paintbrush,
    title: "Painting",
    text: "External and internal painting systems including crack filling, elastomeric coatings, textured finishes, oil paint and internal plastic paint.",
  },
  {
    no: "05",
    icon: Ruler,
    title: "Plumbing",
    text: "Plumbing-related works covering water lines, drainage lines, down-take systems, AC lines and associated building services.",
  },
  {
    no: "06",
    icon: Layers3,
    title: "External Flooring",
    text: "Repair and finishing solutions for external flooring and associated building surfaces as required during rehabilitation projects.",
  },
];

const technicalAreas = [
  "Polymer treatment",
  "Micro concrete repair",
  "Structural jacketing",
  "Expansion joint treatment",
  "Pressure grouting",
  "External plaster repair",
  "Parapet wall coping",
  "Brickwork repair",
  "Separation crack treatment",
  "Terrace waterproofing",
  "Overhead tank waterproofing",
  "Chajja waterproofing",
  "Crack filling",
  "Elastomeric painting",
  "Textured painting",
  "Internal plastic painting",
];





const team = [
  {
    name: "Akash A. Jadhav",
    role: "Proprietor · BE Civil",
    text: "A qualified civil engineer with extensive experience in building repairs and consultancy. His background includes residential projects, high-rise buildings, civil and structural methodologies, waterproofing techniques, plumbing and sanitary installations. Skycon Infra was established as a proprietorship company in 2020.",
  },
  {
    name: "Chinmay Shinde",
    role: "Project Head · ME Civil",
    text: "A master's-level civil engineer with around five years of experience. He coordinates activities across sites and works as an important link between project execution, strategy and smooth site functioning.",
  },
  {
    name: "Sanket Chimane",
    role: "Project Head · BE Civil",
    text: "A civil engineer with experience in building repair and rehabilitation. His responsibilities include project execution, client communication and maintaining smooth project progress.",
  },
  {
    name: "Mihir Wagh",
    role: "Site Engineer · BE Civil",
    text: "A civil engineer involved in building repair activities, site coordination, documentation and resolving work-related issues during execution.",
  },
  {
    name: "Prathmesh Vanjare",
    role: "Site Engineer · BE Civil",
    text: "A civil engineer responsible for site activities, daily progress reporting and maintaining site material records.",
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
      {/* <Header /> */}

      <main className="company-profile">

        {/* =====================================================
            HERO
        ===================================================== */}
        <section className="profile-hero">
          <div className="profile-wrap">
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
                  <Link href="/contact" className="profile-btn profile-btn-red">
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
                  <span className="profile-stat-number">25+</span>
                  <span className="profile-stat-label">
                    Projects completed & handed over
                  </span>
                </div>

                <div className="profile-stat">
                  <span className="profile-stat-number">10+</span>
                  <span className="profile-stat-label">
                    Years of civil / building-repair experience
                  </span>
                </div>

                <div className="profile-stat">
                  <span className="profile-stat-number">360°</span>
                  <span className="profile-stat-label">
                    Repair, rehabilitation, waterproofing & finishing
                  </span>
                </div>

              </div>

            </div>
          </div>
        </section>


        {/* =====================================================
            WHO WE ARE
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

            <div className="profile-story">

              <div className="profile-story-lead">
                <div className="profile-story-mark" aria-hidden="true">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    width={92}
                    height={92}
                  />
                </div>
                Skycon Infra entered the Mumbai and Navi Mumbai market with
                an experienced and focused team working across building repair,
                civil repairs and rehabilitation.
              </div>

              <div className="profile-story-copy">
                <p>
                  The company's foundation comes from practical experience in
                  building repair and project execution. The team combines
                  engineering knowledge with on-site experience to approach
                  existing buildings from a technical and execution-focused
                  perspective.
                </p>

                <p>
                  Skycon Infra works primarily around the problems that
                  ageing buildings commonly face — structural deterioration,
                  damaged concrete, cracks, leakage, seepage, waterproofing
                  failures, plaster deterioration, plumbing requirements and
                  external finishing.
                </p>

                <p>
                  Rather than treating every defect as an isolated problem,
                  the company approaches restoration as a coordinated project:
                  understand the condition, identify the appropriate treatment,
                  execute the work systematically and finish the building
                  properly.
                </p>

                <p>
                  The company's stated objective is to provide genuine civil
                  repair solutions to cooperative housing societies and other
                  premises while maintaining attention to quality, technical
                  execution and client satisfaction.
                </p>
              </div>

            </div>
          </div>
        </section>


        {/* =====================================================
            PHILOSOPHY
        ===================================================== */}
        <section className="profile-section profile-soft">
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
                  A structured approach to understanding the building,
                  selecting the right treatment and delivering durable work.
                </p>
              </div>

              <div className="profile-philosophy-content">

                <article className="profile-philosophy-card">
                  <div className="profile-number">01</div>
                  <div>
                    <h3>Understand the actual problem</h3>
                    <p>
                      Building repair starts with understanding the existing
                      condition. Visible cracks, damaged plaster, leakage and
                      deterioration are considered as part of the larger
                      building condition.
                    </p>
                  </div>
                </article>

                <article className="profile-philosophy-card">
                  <div className="profile-number">02</div>
                  <div>
                    <h3>Use the appropriate repair system</h3>
                    <p>
                      The profile describes repair systems including polymer
                      treatment, micro concrete, structural jacketing,
                      grouting, expansion-joint treatment and waterproofing
                      systems depending on the requirement.
                    </p>
                  </div>
                </article>

                <article className="profile-philosophy-card">
                  <div className="profile-number">03</div>
                  <div>
                    <h3>Control quality throughout execution</h3>
                    <p>
                      Skycon Infra's stated quality philosophy includes
                      monitoring materials and processes with technical
                      supervision and planned execution.
                    </p>
                  </div>
                </article>

              </div>

            </div>
          </div>
        </section>


        {/* =====================================================
            SERVICES
        ===================================================== */}
        <section className="profile-section profile-dark">
          <div className="profile-wrap">

            <div className="profile-eyebrow profile-eyebrow-light">
              03 — WHAT WE DO
            </div>

            <div className="profile-section-head profile-dark-head">
              <h2>
                Complete building
                <span> restoration services.</span>
              </h2>

              <p>
                A coordinated range of structural, civil, waterproofing,
                plumbing and finishing services for existing buildings.
              </p>
            </div>

            <div className="profile-service-grid">

              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.no}
                    className="profile-service-card"
                  >
                    <div className="profile-service-top">
                      <span>{service.no}</span>
                      <Icon size={26} strokeWidth={1.7} />
                    </div>

                    <h3>{service.title}</h3>

                    <p>{service.text}</p>

                    <div className="profile-service-line" />
                  </article>
                );
              })}

            </div>
          </div>
        </section>


        {/* =====================================================
            TECHNICAL CAPABILITIES
        ===================================================== */}
        <section className="profile-section profile-white">
          <div className="profile-wrap">

            <div className="profile-eyebrow">
              04 — TECHNICAL CAPABILITIES
            </div>

            <div className="profile-section-head">
              <h2>
                Repair systems for the
                <span> details that matter.</span>
              </h2>

              <p>
                The company profile describes a range of repair and restoration
                activities used across structural, civil, waterproofing and
                finishing work.
              </p>
            </div>

            <div className="profile-technical-grid">
              {technicalAreas.map((item, index) => (
                <div className="profile-technical-item" key={item}>
                  <span className="profile-tech-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <CheckCircle2 size={17} />

                  <strong>{item}</strong>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* =====================================================
            TEAM
        ===================================================== */}
        <section className="profile-section profile-soft">
          <div className="profile-wrap">

            <div className="profile-eyebrow">
              05 — TEAM & EXPERIENCE
            </div>

            <div className="profile-section-head">
              <h2>
                Engineering knowledge backed by
                <span> site experience.</span>
              </h2>

              <p>
                The profile presents a civil-engineering-led team supporting
                project planning, execution, site coordination and client
                communication.
              </p>
            </div>

            <div className="profile-team-grid">

              {team.map((member, index) => (
                <article className="profile-team-card" key={member.name}>

                  <div className="profile-team-index">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="profile-team-card-top">
                    <div>
                      <h3>{member.name}</h3>
                      <div className="profile-team-role">
                        {member.role}
                      </div>
                    </div>
                  </div>

                  <p>{member.text}</p>

                </article>
              ))}

            </div>

          </div>
        </section>


        {/* =====================================================
            QUALITY
        ===================================================== */}
        <section className="profile-quality">
          <div className="profile-wrap">

            <div className="profile-quality-grid">

              <div className="profile-quality-copy">

                <div className="profile-eyebrow profile-eyebrow-light">
                  06 — QUALITY & CLIENT COMMITMENT
                </div>

                <h2>
                  Quality is not a final
                  <span> inspection.</span>
                </h2>

                <p>
                  It is built into the planning, execution, supervision and
                  finishing of every restoration project.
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
            CERTIFICATES
        ===================================================== */}
        <section className="profile-section profile-white">
          <div className="profile-wrap">

            <div className="profile-eyebrow">
              07 — CERTIFICATES & CREDENTIALS
            </div>

            <div className="profile-section-head">
              <h2>
                Credentials that support
                <span> our technical work.</span>
              </h2>

              <p>
                Selected certificate documents from the supplied company
                profile are presented here individually rather than showing
                the original PDF pages.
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
                      <span>SKYCON INFRA</span>
                      <strong>↗</strong>
                    </div>

                  </div>

                  <div className="profile-certificate-info">

                    <div className="profile-certificate-label">
                      {certificate.label}
                    </div>

                    <h3>{certificate.title}</h3>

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
            FINAL CTA
        ===================================================== */}
        <section className="profile-cta">
          <div className="profile-wrap">

            <div className="profile-cta-inner">

              <div>

                <div className="profile-eyebrow profile-eyebrow-light">
                  08 — WORK WITH SKYCON INFRA
                </div>

                <h2>
                  Have a building that
                  <span> needs attention?</span>
                </h2>

                <p>
                  Discuss your building condition, repair requirement or
                  waterproofing issue with the team and arrange a site
                  inspection.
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
