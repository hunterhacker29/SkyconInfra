// "use client";

// import { useEffect, useRef, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import "bootstrap-icons/font/bootstrap-icons.css";
// import FloatingSkyconContact from "./components/FloatingSkyconContact";
// import { Header, Footer } from "./components";
// const heroImages = [
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.01.jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.01 (1).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.01 (2).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02.jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02 (1).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02 (2).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02 (3).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.03.jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.03 (1).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.03 (2).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.04.jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.04 (1).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.04 (2).jpeg",
//   "/images/hero/WhatsApp Image 2026-08-27 at 16.16.05.jpeg",
// ];

// const servicesBackgroundImages = [
//   "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
//   "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=85",
//   "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=85",
//   "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1800&q=85",
// ];

// const services = [
//   {
//     number: "01",
//     title: "Structural Repairs",
//     slug: "structural",
//     icon: "bi-building-gear",
//     description:
//       "Repair work for damaged concrete, RCC members, cracks and other structural elements, with the focus on putting the building back in sound condition.",
//     items: [
//       "RCC Column & Beam Repairs",
//       "Structural Concrete Repairs",
//       "Crack Repair & Treatment",
//       "Polymer Strengthening",
//       "Structural Restoration",
//       "Plaster & Concrete Restoration",
//       "Damaged RCC Member Rehabilitation",
//       "Spalling Concrete Treatment",
//     ],
//   },
//   {
//     number: "02",
//     title: "Waterproofing",
//     slug: "waterproofing",
//     icon: "bi-droplet-half",
//     description:
//       "Waterproofing work aimed at stopping leakage and seepage and protecting terraces, concrete surfaces, ducts and joints from recurring water damage.",
//     items: [
//       "Terrace Waterproofing",
//       "Concrete Waterproofing",
//       "Leakage Treatment",
//       "Duct Waterproofing",
//       "Expansion Joint Treatment",
//       "IPS Waterproofing",
//       "Chin-o-Chip Finishing",
//       "Terrace Surface Restoration",
//     ],
//   },
//   {
//     number: "03",
//     title: "External & Internal Repairs",
//     slug: "external",
//     icon: "bi-house-gear",
//     description:
//       "Repair and restoration for worn plaster, chajjas, ducts, cracks and other damaged surfaces inside and outside the building.",
//     items: [
//       "External Plaster Repairs",
//       "Internal Plaster Restoration",
//       "Chajja Repairs",
//       "Duct Rectification",
//       "Internal Refurbishment",
//       "Crack Filling & Treatment",
//       "Damaged Surface Restoration",
//       "Civil Repair & Finishing Works",
//     ],
//   },
//   {
//     number: "04",
//     title: "Painting & Finishing",
//     slug: "painting",
//     icon: "bi-paint-bucket",
//     description:
//       "Painting and finishing carried out after repair work, covering building exteriors, interiors and common areas with a clean, finished appearance.",
//     items: [
//       "External Building Painting",
//       "Internal Painting",
//       "Staircase Painting",
//       "Parking Area Painting",
//       "Compound Wall Painting",
//       "MS Grill Painting",
//       "Texture Application",
//       "Final Finishing & Touch-Up",
//     ],
//   },
//   {
//     number: "05",
//     title: "Civil & Plumbing Works",
//     slug: "civil",
//     icon: "bi-tools",
//     description:
//       "Civil and plumbing work that takes care of the practical finishing details, from water lines and drainage to tiles and general repair work.",
//     items: [
//       "Fresh Water Line Plumbing",
//       "UPVC Plumbing",
//       "Plumbing Line Replacement",
//       "Tile Fixing",
//       "IPS Works",
//       "Civil Restoration",
//       "Drain Modification",
//       "Repair Works",
//     ],
//   },
// ];

// const process = [
//   {
//     number: "01",
//     title: "Inspect",
//     description:
//       "We start by looking closely at the building and the areas that need attention.",
//   },
//   {
//     number: "02",
//     title: "Assess",
//     description:
//       "We identify the problem, its likely cause and what needs to be repaired.",
//   },
//   {
//     number: "03",
//     title: "Repair",
//     description:
//       "The repair is carried out using the method and materials suited to the work.",
//   },
//   {
//     number: "04",
//     title: "Protect",
//     description:
//       "Once the repair is complete, exposed areas are protected against further damage.",
//   },
//   {
//     number: "05",
//     title: "Finish",
//     description:
//       "We check the finished work, attend to remaining details and prepare it for handover.",
//   },
// ];

// const partners = [
//   ["Asian Paints", "/images/asian-paints.png"],
//   ["Berger Paints", "/images/berger.png"],
//   ["Kansai Nerolac", "/images/nerolac.png"],
//   ["Pidilite", "/images/pidilite.png"],
//   ["Fosroc", "/images/fosroc.png"],
//   ["Birla Opus", "/images/birla-opus.png"],
//   ["Dulux", "/images/dulux.png"],
//   ["Sunanda", "/images/sunanda.png"],
//   ["Sika", "/images/sika.png"],
//   ["Dr. Fixit", "/images/dr-fixit.png"],
// ];



// export default function Home() {
//   const [currentImage, setCurrentImage] = useState(0);
//   const [servicesBackgroundImage, setServicesBackgroundImage] = useState(0);
//   const [videoMuted, setVideoMuted] = useState(true);
//   const [videoError, setVideoError] = useState(false);
//   const videoRef = useRef<HTMLVideoElement | null>(null);

//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setCurrentImage(
//         (previous) => (previous + 1) % heroImages.length
//       );
//     }, 5000);

//     return () => window.clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setServicesBackgroundImage(
//         (previous) =>
//           (previous + 1) % servicesBackgroundImages.length
//       );
//     }, 4500);

//     return () => window.clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const video = videoRef.current;

//     if (!video) return;

//     video.muted = true;
//     setVideoMuted(true);

//     const startVideo = async () => {
//       try {
//         await video.play();
//         setVideoError(false);
//       } catch {
//         setVideoError(true);
//       }
//     };

//     startVideo();
//   }, []);

//   useEffect(() => {
//     const revealItems = document.querySelectorAll<HTMLElement>(
//       "section, article, .service-card, .process-card, .partner-card, .project-card"
//     );

//     revealItems.forEach((element, index) => {
//       element.classList.add("scroll-reveal");
//       element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
//     });

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("is-visible");
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
//     );

//     revealItems.forEach((element) => observer.observe(element));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <main className="site" id="top">
//       <FloatingSkyconContact />

//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <header className="site-header">
//         <div className="nav-container">

//           <Link href="/" className="brand">
//             <span className="brand-logo">
//               <Image
//                 src="/images/logo.png"
//                 alt="Skycon Infra"
//                 width={58}
//                 height={58}
//                 priority
//               />
//             </span>

//             <span className="brand-copy">
//               <strong className="brand-name-highlight">
//                 SKYCON <span>INFRA</span>
//               </strong>
//               <small>
//                 BUILDING · RESTORING · STRENGTHENING
//               </small>
//             </span>
//           </Link>

//           <nav className="main-nav">
//             <Link href="#about">About</Link>

//             <Link href="#services">
//               Services
//             </Link>

//             {/* IMPORTANT: Projects now opens portfolio */}
            

//             <Link href="#partners">
//               Partners
//             </Link>

//             <Link href="#contact">
//               Contact
//             </Link>
//           </nav>

//           <Link
//             href="#estimation"
//             className="nav-quote"
//           >
//             Get Free Quote
//             <span>→</span>
//           </Link>

//         </div>
//       </header>


//       {/* =====================================================
//           HERO
//       ===================================================== */}

//       <section className="hero">

//         <div className="hero-slideshow">

//           {heroImages.map((image, index) => (
//             <div
//               key={image}
//               className={`hero-slide ${
//                 index === currentImage
//                   ? "hero-slide-active"
//                   : ""
//               }`}
//               style={{
//                 backgroundImage: `url("${image}")`,
//               }}
//             />
//           ))}

//         </div>

//         <div className="hero-overlay" />

//         <div className="hero-content">

//           <div className="hero-kicker">
//             <span>ISO 9001-2015</span>
//             <i />
//             <span>FREE SITE INSPECTION</span>
//           </div>

//           <h1>
//             Enhance your
//             <br />
//             building&apos;s
//             <br />
//             <span>strength.</span>
//           </h1>

//           <p>
//             Specialised building repair, structural rehabilitation,
//             waterproofing, painting and civil restoration solutions for
//             residential societies, commercial buildings and existing
//             structures.
//           </p>

//           <div className="hero-buttons">

//             <Link
//               href="#estimation"
//               className="btn btn-primary"
//             >
//               Get a Free Estimation
//               <span>→</span>
//             </Link>

//             <a
//               href="https://wa.me/917977411434"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="btn btn-glass"
//             >
//               WhatsApp Us
//               <span>↗</span>
//             </a>

//           </div>

//         </div>

//         <div className="hero-stats">

//           <div>
//             <strong>25+</strong>
//             <span>
//               Projects completed &amp; handed over
//             </span>
//           </div>

//           {/* <div>
//             <strong>12+</strong>
//             <span>
//               Exterior painting works
//             </span>
//           </div> */}

//           {/* <div>
//             <strong>4+</strong>
//             <span>
//               Structural repair works
//             </span>
//           </div> */}

//         </div>

//         <div className="hero-controls">

//           {heroImages.map((_, index) => (
//             <button
//               key={index}
//               type="button"
//               aria-label={`Show building image ${index + 1}`}
//               className={
//                 index === currentImage
//                   ? "active"
//                   : ""
//               }
//               onClick={() => setCurrentImage(index)}
//             />
//           ))}

//         </div>

//       </section>


//       {/* =====================================================
//           PROJECT VIDEO
//       ===================================================== */}

//       <section
//         className="video-section"
//         aria-label="Skycon Infra project video"
//       >

//         <div className="container">

//           <div className="video-heading">

//             <div>

//               <div className="section-label">
//                 PROJECT SHOWCASE
//               </div>

//               <h2>
//                 See the work.
//                 <br />
//                 <span>Hear the story.</span>
//               </h2>

//             </div>

//             <p>
//               A glimpse into Skycon Infra&apos;s building repair,
//               rehabilitation and restoration work.
//             </p>

//           </div>


//           <div className="video-frame">

//             <video
//               ref={videoRef}
//               className="project-video"
//               autoPlay
//               muted
//               loop
//               playsInline
//               preload="metadata"
//               onError={() => setVideoError(true)}
//             >
//               <source
//                 src="/videos/skycon-project.mp4"
//                 type="video/mp4"
//               />

//               Your browser does not support the video tag.
//             </video>

//             <div className="video-overlay" />

//             <div className="video-top-label">
//               <span>SKYCON INFRA</span>
//               <span>PROJECT FILM</span>
//             </div>


//             {videoError && (
//               <div className="video-error">
//                 <strong>
//                   Video could not be loaded.
//                 </strong>

//                 <span>
//                   Check that{" "}
//                   <code>
//                     /public/videos/skycon-project.mp4
//                   </code>{" "}
//                   exists and is encoded as H.264 MP4.
//                 </span>
//               </div>
//             )}


//             <button
//               type="button"
//               className={`video-sound-button ${
//                 !videoMuted
//                   ? "video-sound-button-active"
//                   : ""
//               }`}
//               aria-label={
//                 videoMuted
//                   ? "Turn video sound on"
//                   : "Turn video sound off"
//               }
//               onClick={async () => {

//                 const video = videoRef.current;

//                 if (!video) return;

//                 if (videoMuted) {

//                   video.muted = false;
//                   video.volume = 1;

//                   try {
//                     await video.play();

//                     setVideoMuted(false);
//                     setVideoError(false);

//                   } catch {

//                     video.muted = true;
//                     setVideoMuted(true);

//                   }

//                 } else {

//                   video.muted = true;
//                   setVideoMuted(true);

//                 }

//               }}
//             >

//               <span className="video-sound-icon">
//                 {videoMuted ? "🔇" : "🔊"}
//               </span>

//               <span>
//                 {videoMuted
//                   ? "Enable Sound"
//                   : "Sound On"}
//               </span>

//             </button>


//             <div className="video-caption">

//               <span>
//                 BUILDING · RESTORING · STRENGTHENING
//               </span>

//               <strong>
//                 Work that starts with the building.
//               </strong>

//             </div>

//           </div>


//           <div className="video-note">

//             <span>01</span>

//             <p>
//               See the kind of building work we handle in practice.
//               Tap <strong>Enable Sound</strong>{" "}
//               if you want to hear the original audio.
//             </p>

//           </div>

//         </div>

//       </section>


//       {/* =====================================================
//           ABOUT
//       ===================================================== */}

//       <section
//         id="about"
//         className="section about-section about-section-enhanced about-section-compact"
//       >

//         <div className="container">

//           <div className="section-label">
//             01 — WHO WE ARE
//           </div>

//           <div className="about-heading">

//             <h2>
//               Building repair with
//               <span> engineering at the core.</span>
//             </h2>

//             <p className="heading-note">
//               Skycon Infra is focused on restoring existing buildings
//               with the right diagnosis, the right materials and a
//               clear, coordinated approach from inspection to handover.
//             </p>

//           </div>


//           <div className="about-grid">

//             <div className="about-lead">

//               <span className="red-line" />

//               <h3>
//                 Restore the building.
//                 <br />
//                 Protect its future.
//               </h3>

//               <p>
//                 Skycon Infra is a civil contracting firm serving Mumbai and Navi Mumbai,
//                 focused on structural repair, civil rehabilitation, waterproofing and finishing.
//               </p>

//               <div className="about-credential-strip">
//                 <span>ISO 9001-2015</span>
//                 <span>10+ YEARS EXPERIENCE</span>
//                 <span>25+ PROJECTS</span>
//               </div>

//             </div>


//             <div className="about-content">

//               <p>
//                 Led by <strong>Akash Jadhav, BE Civil Engineering</strong>,
//                 Skycon Infra combines engineering knowledge with hands-on execution
//                 to diagnose building problems and coordinate structural repair,
//                 waterproofing, civil work, painting and finishing. For housing societies
//                 and existing structures, the team manages the work from
//                 <strong>site inspection and estimation through execution and handover</strong>,
//                 with a focus on sound repair, dependable execution and easier long-term maintenance.
//               </p>

//             </div>

//           </div>


//           <div className="about-highlights">

//             <div>
//               <span>01</span>
//               <strong>25+ Projects Completed</strong>
//               <p>
//                 Building repair and restoration projects completed and handed over.
//               </p>
//             </div>

//             <div>
//               <span>02</span>
//               <strong>End-to-End Management</strong>
//               <p>
//                 From site inspection and estimate through execution and handover.
//               </p>
//             </div>

//             <div>
//               <span>03</span>
//               <strong>Proven Materials</strong>
//               <p>
//                 Quality-focused systems and established construction material brands.
//               </p>
//             </div>

//             <div>
//               <span>04</span>
//               <strong>Warranty Support</strong>
//               <p>
//                 Post-work warranty support for waterproofing and structural repairs.
//               </p>
//             </div>

//           </div>


//           <div className="about-visual-strip">
//             <div className="about-visual-image">
//               <div className="about-visual-overlay">
//                 <span>EXISTING BUILDING RESTORATION</span>
//                 <strong>Repair it right.<br />Protect it longer.</strong>
//               </div>
//             </div>
//             <div className="about-visual-points">
//               <div>
//                 <i className="bi bi-search" />
//                 <span>Diagnose before repair</span>
//               </div>
//               <div>
//                 <i className="bi bi-layers" />
//                 <span>Coordinate connected works</span>
//               </div>
//               <div>
//                 <i className="bi bi-shield-check" />
//                 <span>Finish with protection</span>
//               </div>
//             </div>
//           </div>

//           <div className="about-profile-action">

//             <div>
//               <span>WANT TO KNOW MORE ABOUT SKYCON INFRA?</span>
//               <strong>
//                 Meet the team, explore our credentials and see the company behind the work.
//               </strong>
//             </div>

//             <Link
//               href="/profile"
//               className="btn btn-primary"
//             >
//               Explore Company Profile
//               <span>↗</span>
//             </Link>

//           </div>

//         </div>

//       </section>


//       {/* =====================================================
//           SERVICES → PROJECT PORTFOLIO
//       ===================================================== */}

//       <section
//         id="services"
//         className="section services-section services-section-enhanced"
//       >

//         <div
//           className="services-background-slideshow"
//           aria-hidden="true"
//           style={{
//             backgroundImage: `url("${servicesBackgroundImages[servicesBackgroundImage]}")`,
//           }}
//         >
//           <div className="services-background-wash" />
//           <div className="services-background-dots">
//             {servicesBackgroundImages.map((_, index) => (
//               <span
//                 key={index}
//                 className={
//                   index === servicesBackgroundImage
//                     ? "active"
//                     : ""
//                 }
//               />
//             ))}
//           </div>
//         </div>

//         <div className="container">

//           <div className="section-label light">
//             02 — WHAT WE DO
//           </div>


//           <div className="section-heading-row">

//             <div>

//               <div className="services-heading-mark">
//                 <i className="bi bi-buildings" aria-hidden="true" />
//                 <span>SKYCON INFRA</span>
//                 <i />
//                 <span>BUILDING RESTORATION</span>
//               </div>

//               <h2 className="light-heading">
//                 Complete building
//                 <br />
//                 <span>
//                   restoration solutions.
//                 </span>
//               </h2>

//             </div>

//             <p className="section-intro light-text">
//               From a damaged beam or leaking terrace to
//               plaster repairs, painting and plumbing, we handle
//               the connected work needed to bring an existing
//               building back into good condition.
//             </p>

//           </div>


//           <div className="services-grid">

//             {services.map((service) => (

//               <Link
//                 key={service.number}
//                 href={`/projects?category=${service.slug}`}
//                 className="service-card service-card-link"
//                 data-number={service.number}
//               >

//                 <div className="service-number">
//                   {service.number}
//                 </div>

//                 <div className="service-icon" aria-hidden="true">
//                   <i className={`bi ${service.icon}`} />
//                 </div>

//                 <h3>
//                   {service.title}
//                 </h3>

//                 <p>
//                   {service.description}
//                 </p>

//                 <ul>

//                   {service.items.map((item) => (
//                     <li key={item}>
//                       {item}
//                     </li>
//                   ))}

//                 </ul>


//                 <div className="service-view-link">
//                   <span>VIEW RELATED WORK</span>
//                   <i className="bi bi-arrow-up-right" aria-hidden="true" />
//                 </div>

//               </Link>

//             ))}

//           </div>

//         </div>

//       </section>


//       {/* =====================================================
//           PROCESS
//       ===================================================== */}

//       <section
//         id="process"
//         className="section process-section process-section-enhanced"
//       >

//         <div className="container">

//           <div className="section-label">
//             03 — OUR APPROACH
//           </div>


//           <div
//             className="process-heading"
//             style={{
//               backgroundImage: `url("${heroImages[currentImage]}")`,
//             }}
//           >
//             <div className="process-heading-left">
//               <div className="process-kicker">
//                 <i className="bi bi-diagram-3" />
//                 <span>A SIMPLE PROCESS. A BETTER BUILDING.</span>
//               </div>

//               <p className="process-heading-description">
//                 A structured workflow helps convert an ageing or
//                 damaged building into a properly restored and
//                 protected structure.
//               </p>

//               <div className="process-mini-points">
//                 <div>
//                   <i className="bi bi-search" />
//                   <span>Understand the condition</span>
//                 </div>
//                 <div>
//                   <i className="bi bi-tools" />
//                   <span>Repair the actual problem</span>
//                 </div>
//                 <div>
//                   <i className="bi bi-shield-check" />
//                   <span>Protect the finished work</span>
//                 </div>
//               </div>

//               <div className="process-restoration-caption">
//                 <span>EXISTING BUILDING RESTORATION</span>
//                 <strong>
//                   Repair it right.
//                   <br />
//                   Protect it longer.
//                 </strong>
//               </div>
//             </div>

//             <div className="process-heading-right">
//               <span className="process-stage-label">
//                 05 STAGE RESTORATION WORKFLOW
//               </span>

//               <h2>
//                 Inspect.
//                 <br />
//                 Assess.
//                 <span> Restore.</span>
//               </h2>

//               <div className="process-heading-line">
//                 <span />
//                 <i className="bi bi-arrow-right" />
//               </div>
//             </div>
//           </div>


//           <div className="process-grid">

//             {process.map((item) => (

//               <div
//                 className="process-card"
//                 key={item.number}
//               >

//                 <div className="process-top">
//                   <span>{item.number}</span>
//                   <div />
//                 </div>

//                 <div className="process-icon" aria-hidden="true">
//                   <i
//                     className={`bi ${
//                       item.number === "01"
//                         ? "bi-search"
//                         : item.number === "02"
//                         ? "bi-clipboard2-pulse"
//                         : item.number === "03"
//                         ? "bi-hammer"
//                         : item.number === "04"
//                         ? "bi-shield-check"
//                         : "bi-check2-circle"
//                     }`}
//                   />
//                 </div>

//                 <h3>
//                   {item.title}
//                 </h3>

//                 <p>
//                   {item.description}
//                 </p>

//               </div>

//             ))}

//           </div>


            

//         </div>

//       </section>


//       {/* =====================================================
//           OUR WORK CTA
//       ===================================================== */}

//       <section
//         id="projects"
//         className="work-cta-section work-cta-enhanced"
//       >

//         <div className="container">

//           <div className="work-cta-grid">

//             <div>

//               <span className="section-label light">
//                 04 — COMPLETED PROJECTS
//               </span>

//               <h2>
//                 See the work.
//                 <br />
//                 <span>Explore the projects.</span>
//               </h2>

//               <p>
//                 Explore completed building rehabilitation,
//                 structural repair, waterproofing, painting and
//                 civil restoration work through the complete
//                 Skycon Infra project portfolio.
//               </p>

//             </div>


//             <Link
//               href="/projects"
//               className="work-cta-button"
//             >
//               <span>
//                 View Complete
//                 <br />
                
//                 Project Portfolio
//               </span>

//               <strong>
//                 <i className="bi bi-arrow-up-right" />

//               </strong>
//             </Link>

//           </div>

//         </div>

//       </section>


//       {/* =====================================================
//           PARTNERS
//       ===================================================== */}

//       <section
//         id="partners"
//         className="section partners-section partners-section-enhanced"
//       >

//         <div className="container">

//           <div className="section-label">
//             05 — TRUSTED PRODUCT PARTNERS
//           </div>


//           <div className="section-heading-row">

//             <div>

//               <div className="partners-heading-mark">
//                 <i className="bi bi-patch-check-fill" />
//                 <span>QUALITY-FOCUSED MATERIAL SELECTION</span>
//               </div>

//               <h2>
//                 Trusted
//                 <br />
//                 <span>product partners.</span>
//               </h2>

//             </div>

//             <p className="section-intro">
//               Experience with established paint, waterproofing
//               and construction material brands used across
//               building restoration applications.
//             </p>

//           </div>


//           <div className="partners-grid">

//             {partners.map(([name, logo]) => (

//               <article
//                 className="partner-card"
//                 key={name}
//               >

//                 <div className="partner-card-top">
//                   <span>PARTNER</span>
//                   <span>↗</span>
//                 </div>


//                 <div className="partner-logo">

//                   <Image
//                     src={logo}
//                     alt={`${name} logo`}
//                     width={260}
//                     height={120}
//                     sizes="(max-width: 600px) 80vw, (max-width: 1000px) 30vw, 220px"
//                     style={{
//                       width: "100%",
//                       height: "100%",
//                       objectFit: "contain",
//                     }}
//                   />

//                 </div>


//                 <div className="partner-name">
//                   <span className="partner-name-text">{name}</span>
//                   <strong>+</strong>
//                 </div>

//               </article>

//             ))}

//           </div>

//         </div>

//       </section>


//       {/* =====================================================
//           ESTIMATION
//       ===================================================== */}

//       <section
//         id="estimation"
//         className="section estimation-section estimation-section-enhanced"
//       >

//         <div className="container">

//           <div className="estimation-grid">

//             <div className="estimation-copy">
//               <div className="estimation-badge">
//                 <i className="bi bi-chat-square-text-fill" />
//                 <span>NO OBLIGATION · START WITH A CONVERSATION</span>
//               </div>

//               <div className="section-label">
//                 06 — FREE ESTIMATION
//               </div>

//               <h2>
//                 Tell us what needs
//                 <br />
//                 <span>attention.</span>
//               </h2>

//               <p>
//                 Tell us a little about the building and the work
//                 you are considering. We can then understand the
//                 requirement and discuss what should happen next.
//               </p>


//               <div className="estimation-benefits">

//                 <div>
//                   <strong>01</strong>
//                   <span>
//                     Initial discussion
//                   </span>
//                 </div>

//                 <div>
//                   <strong>02</strong>
//                   <span>
//                     Site inspection
//                   </span>
//                 </div>

//                 <div>
//                   <strong>03</strong>
//                   <span>
//                     Understand the requirement
//                   </span>
//                 </div>

//               </div>

//             </div>


//             <form
//               className="estimation-form"
//               onSubmit={(event) => {

//                 event.preventDefault();

//                 const form = event.currentTarget;
//                 const formData = new FormData(form);

//                 const person =
//                   String(formData.get("person") || "");

//                 const phone =
//                   String(formData.get("phone") || "");

//                 const building =
//                   String(formData.get("building") || "");

//                 const address =
//                   String(formData.get("address") || "");

//                 const message = [
//                   "Hello Skycon Infra,",
//                   "",
//                   "I would like to request a free estimation.",
//                   "",
//                   `Contact Person: ${person}`,
//                   `Contact Number: ${phone}`,
//                   `Building Name: ${building}`,
//                   `Building Address: ${address}`,
//                 ].join("\n");

//                 const whatsappUrl =
//                   `https://wa.me/917977411434?text=${encodeURIComponent(
//                     message
//                   )}`;

//                 window.open(
//                   whatsappUrl,
//                   "_blank"
//                 );

//               }}
//             >

//               <label>
//                 <span>
//                   Contact person name
//                 </span>

//                 <input
//                   required
//                   name="person"
//                   type="text"
//                   placeholder="Your name"
//                 />
//               </label>


//               <label>
//                 <span>
//                   Contact number
//                 </span>

//                 <input
//                   required
//                   name="phone"
//                   type="tel"
//                   placeholder="+91"
//                 />
//               </label>


//               <label>
//                 <span>
//                   Building name
//                 </span>

//                 <input
//                   required
//                   name="building"
//                   type="text"
//                   placeholder="Society / building name"
//                 />
//               </label>


//               <label>
//                 <span>
//                   Building address
//                 </span>

//                 <textarea
//                   required
//                   name="address"
//                   rows={4}
//                   placeholder="Complete building address"
//                 />
//               </label>


//               <button
//                 type="submit"
//                 className="form-submit"
//               >
//                 Get a Free Estimation
//                 <span>→</span>
//               </button>


//               <small>
//                 Your details will be prepared as a
//                 WhatsApp enquiry.
//               </small>

//             </form>

//           </div>

//         </div>

//       </section>


//       {/* =====================================================
//           CONTACT
//       ===================================================== */}

//       <section
//         id="contact"
//         className="contact-section"
//       >
//         <div className="contact-glow contact-glow-one" />
//         <div className="contact-glow contact-glow-two" />

//         <div className="container">
//           <div className="contact-hero">
//             <div className="contact-heading">
//               <span className="section-label light">
//                 07 — CONTACT SKYCON INFRA
//               </span>

//               <h2>
//                 Let&apos;s restore
//                 <br />
//                 <span>your building properly.</span>
//               </h2>

//               <p>
//                 Have a repair, waterproofing or rehabilitation requirement?
//                 Talk to our team and let&apos;s understand what your building needs.
//               </p>
//             </div>

//             <Link href="#estimation" className="contact-main-cta">
//               <span>Get Free Quote</span>
//               <span className="contact-main-cta-icon">
//                 <i className="bi bi-arrow-right" />
//               </span>
//             </Link>
//           </div>

//           <div className="contact-cards">
//             <div className="contact-card">
//               <div className="contact-card-top">
//                 <div className="contact-icon contact-icon-red">
//                   <i className="bi bi-geo-alt-fill" />
//                 </div>
//                 <span className="contact-card-number">01</span>
//               </div>

//               <div className="contact-card-label">OFFICE</div>
//               <h3>Visit our office</h3>
//               <p>
//                 Shop No. B8,
//                 <br />
//                 Sun Srishti Complex,
//                 <br />
//                 Saki Vihar Road,
//                 <br />
//                 Opp. Gurukripa Hotel,
//                 <br />
//                 Chandivali, Powai,
//                 <br />
//                 Mumbai – 400072
//               </p>
//               <div className="contact-card-line" />
//             </div>

//             <div className="contact-card">
//               <div className="contact-card-top">
//                 <div className="contact-icon contact-icon-whatsapp">
//                   <i className="bi bi-whatsapp" />
//                 </div>
//                 <span className="contact-card-number">02</span>
//               </div>

//               <div className="contact-card-label">CALL / WHATSAPP</div>
//               <h3>Speak with our team</h3>

//               <a href="tel:+917977411434" className="contact-phone">
//                 <i className="bi bi-telephone-fill" />
//                 +91 79774 11434
//               </a>

//               <a
//                 href="https://wa.me/917977411434"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="contact-action-link whatsapp-link"
//               >
//                 <i className="bi bi-whatsapp" />
//                 <span>WhatsApp Us</span>
//                 <i className="bi bi-arrow-right" />
//               </a>

//               <div className="contact-card-line" />
//             </div>

//             <div className="contact-card">
//               <div className="contact-card-top">
//                 <div className="contact-icon contact-icon-blue">
//                   <i className="bi bi-envelope-fill" />
//                 </div>
//                 <span className="contact-card-number">03</span>
//               </div>

//               <div className="contact-card-label">EMAIL</div>
//               <h3>Send us your requirement</h3>

//               <a href="mailto:skyconinfra9@gmail.com" className="contact-email">
//                 skyconinfra9@gmail.com
//               </a>

//               <a
//                 href="mailto:skyconinfra9@gmail.com"
//                 className="contact-action-link email-link"
//               >
//                 <i className="bi bi-envelope-fill" />
//                 <span>Email Skycon Infra</span>
//                 <i className="bi bi-arrow-right" />
//               </a>

//               <div className="contact-card-line" />
//             </div>

//             <div className="contact-card">
//               <div className="contact-card-top">
//                 <div className="contact-icon contact-icon-instagram">
//                   <i className="bi bi-instagram" />
//                 </div>
//                 <span className="contact-card-number">04</span>
//               </div>

//               <div className="contact-card-label"> STAY CONNECTED</div>
//               <h3> Connect with us</h3>

//               <p className="social-description">
//                 Follow Skycon Infra on Instagram for project updates,
//                 site activity, restoration work and behind-the-scenes
//                 progress.              </p>

//               <a
//                 href="https://www.instagram.com/skycon_infra/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="contact-action-link instagram-link"
//               >
//                 <i className="bi bi-instagram" />
//                 <span>Instagram</span>
//                 <i className="bi bi-arrow-right" />
//               </a>

//               <div className="contact-card-line" />
//             </div>
//           </div>

//           <div className="contact-bottom">
//             <div className="contact-bottom-main">
//               <div className="contact-bottom-mark">
//                 <span />
//                 <span />
//                 <span />
//               </div>

//               <div>
//                 <strong>Building repair starts with the right conversation.</strong>
//                 <p>Tell us what your building needs. We&apos;ll help you understand the next step.</p>
//               </div>
//             </div>

//             <div className="contact-bottom-stats">
//               <div>
//                 <strong>10+</strong>
//                 <span>Years Experience</span>
//               </div>
//               <div>
//                 <strong>25+</strong>
//                 <span>Projects Completed</span>
//               </div>
//               <div>
//                 <strong>ISO</strong>
//                 <span>9001-2015</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>


//       {/* =====================================================
//           FOOTER
//       ===================================================== */}

//       <footer className="footer">

//         <div className="container footer-inner">

//           <div className="footer-brand">

//             <Image
//               src="/images/logo.png"
//               alt="Skycon Infra"
//               width={48}
//               height={48}
//             />

//             <div>

//               <strong>
//                 SKYCON INFRA
//               </strong>

//               <span>
//                 BUILDING · RESTORING · STRENGTHENING
//               </span>

//             </div>

//           </div>


//           <p>
//             © {new Date().getFullYear()} Skycon Infra.
//             Building repair, rehabilitation &amp;
//             waterproofing.
//           </p>


//           <a href="#top">
//             Back to top ↑
//           </a>

//         </div>

//       </footer>

//       <style jsx global>{`
//         /* Smooth reveal / loading effect for page sections and cards */
//         .scroll-reveal {
//           opacity: 0;
//           transform: translateY(24px);
//           transition:
//             opacity 700ms cubic-bezier(.22,1,.36,1) var(--reveal-delay, 0ms),
//             transform 700ms cubic-bezier(.22,1,.36,1) var(--reveal-delay, 0ms);
//           will-change: opacity, transform;
//         }

//         .scroll-reveal.is-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .credentials-teaser {
//           display: grid;
//           grid-template-columns: minmax(0, 1.2fr) minmax(300px, .8fr);
//           gap: 70px;
//           align-items: center;
//           padding: 56px 0 10px;
//           border-top: 1px solid var(--border);
//         }

//         .credentials-copy h2 {
//           margin: 0 0 22px;
//           font-size: clamp(42px, 5vw, 70px);
//           line-height: .96;
//           letter-spacing: -.055em;
//         }

//         .credentials-copy h2 span {
//           color: var(--red);
//         }

//         .credentials-copy p {
//           max-width: 650px;
//           margin: 0;
//           color: var(--muted);
//           font-size: 15px;
//           line-height: 1.8;
//         }

//         .credentials-action {
//           padding: 30px;
//           border: 1px solid var(--border);
//           background: linear-gradient(135deg, #f7fafc, #eef4f7);
//         }

//         .credentials-badge {
//           display: flex;
//           align-items: baseline;
//           gap: 14px;
//           margin-bottom: 25px;
//         }

//         .credentials-badge strong {
//           color: var(--red);
//           font-size: 52px;
//           line-height: 1;
//           letter-spacing: -.06em;
//         }

//         .credentials-badge span {
//           color: var(--muted);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: .06em;
//           text-transform: uppercase;
//         }

//         .credentials-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           min-height: 50px;
//           padding: 0 20px;
//           background: var(--red);
//           color: #fff;
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: .08em;
//           text-transform: uppercase;
//           text-decoration: none;
//           transition: transform .2s ease, background .2s ease;
//         }

//         .credentials-button:hover {
//           background: #c92b28;
//           transform: translateY(-2px);
//         }

//         .credentials-button span {
//           font-size: 17px;
//         }

//         .credentials-action small {
//           display: block;
//           margin-top: 14px;
//           color: #718596;
//           font-size: 11px;
//           line-height: 1.6;
//         }

//         @media (max-width: 800px) {
//           .credentials-teaser {
//             grid-template-columns: 1fr;
//             gap: 35px;
//             padding-top: 40px;
//           }

//           .credentials-copy h2 {
//             font-size: 43px;
//           }

//           .credentials-action {
//             padding: 24px;
//           }

//           .credentials-button {
//             width: 100%;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .scroll-reveal {
//             opacity: 1;
//             transform: none;
//             transition: none;
//           }

//           .credentials-button {

//             transition: none;
//           }
//         }
//       `}</style>
      

//     </main>

//   );
// }






"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";
import FloatingSkyconContact from "./components/FloatingSkyconContact";
import { Header, Footer } from "./components";

const heroImages = [
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.01.jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.01 (1).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.01 (2).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02.jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02 (1).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02 (2).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.02 (3).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.03.jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.03 (1).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.03 (2).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.04.jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.04 (1).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.04 (2).jpeg",
  "/images/hero/WhatsApp Image 2026-08-27 at 16.16.05.jpeg",
];

const servicesBackgroundImages = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1800&q=85",
];

const services = [
  {
    number: "01",
    title: "Structural Repairs",
    slug: "structural",
    icon: "bi-building-gear",
    description:
      "Repair work for damaged concrete, RCC members, cracks and other structural elements, with the focus on putting the building back in sound condition.",
    items: [
      "RCC Column & Beam Repairs",
      "Structural Concrete Repairs",
      "Crack Repair & Treatment",
      "Polymer Strengthening",
      "Structural Restoration",
      "Plaster & Concrete Restoration",
      "Damaged RCC Member Rehabilitation",
      "Spalling Concrete Treatment",
    ],
  },
  {
    number: "02",
    title: "Waterproofing",
    slug: "waterproofing",
    icon: "bi-droplet-half",
    description:
      "Waterproofing work aimed at stopping leakage and seepage and protecting terraces, concrete surfaces, ducts and joints from recurring water damage.",
    items: [
      "Terrace Waterproofing",
      "Concrete Waterproofing",
      "Leakage Treatment",
      "Duct Waterproofing",
      "Expansion Joint Treatment",
      "IPS Waterproofing",
      "Chin-o-Chip Finishing",
      "Terrace Surface Restoration",
    ],
  },
  {
    number: "03",
    title: "External & Internal Repairs",
    slug: "external",
    icon: "bi-house-gear",
    description:
      "Repair and restoration for worn plaster, chajjas, ducts, cracks and other damaged surfaces inside and outside the building.",
    items: [
      "External Plaster Repairs",
      "Internal Plaster Restoration",
      "Chajja Repairs",
      "Duct Rectification",
      "Internal Refurbishment",
      "Crack Filling & Treatment",
      "Damaged Surface Restoration",
      "Civil Repair & Finishing Works",
    ],
  },
  {
    number: "04",
    title: "Painting & Finishing",
    slug: "painting",
    icon: "bi-paint-bucket",
    description:
      "Painting and finishing carried out after repair work, covering building exteriors, interiors and common areas with a clean, finished appearance.",
    items: [
      "External Building Painting",
      "Internal Painting",
      "Staircase Painting",
      "Parking Area Painting",
      "Compound Wall Painting",
      "MS Grill Painting",
      "Texture Application",
      "Final Finishing & Touch-Up",
    ],
  },
  {
    number: "05",
    title: "Civil & Plumbing Works",
    slug: "civil",
    icon: "bi-tools",
    description:
      "Civil and plumbing work that takes care of the practical finishing details, from water lines and drainage to tiles and general repair work.",
    items: [
      "Fresh Water Line Plumbing",
      "UPVC Plumbing",
      "Plumbing Line Replacement",
      "Tile Fixing",
      "IPS Works",
      "Civil Restoration",
      "Drain Modification",
      "Repair Works",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Inspect",
    description:
      "We start by looking closely at the building and the areas that need attention.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "We identify the problem, its likely cause and what needs to be repaired.",
  },
  {
    number: "03",
    title: "Repair",
    description:
      "The repair is carried out using the method and materials suited to the work.",
  },
  {
    number: "04",
    title: "Protect",
    description:
      "Once the repair is complete, exposed areas are protected against further damage.",
  },
  {
    number: "05",
    title: "Finish",
    description:
      "We check the finished work, attend to remaining details and prepare it for handover.",
  },
];

const partners = [
  ["Asian Paints", "/images/asian-paints.png"],
  ["Berger Paints", "/images/berger.png"],
  ["Kansai Nerolac", "/images/nerolac.png"],
  ["Pidilite", "/images/pidilite.png"],
  ["Fosroc", "/images/fosroc.png"],
  ["Birla Opus", "/images/birla-opus.png"],
  ["Dulux", "/images/dulux.png"],
  ["Sunanda", "/images/sunanda.png"],
  ["Sika", "/images/sika.png"],
  ["Dr. Fixit", "/images/dr-fixit.png"],
];

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const [servicesBackgroundImage, setServicesBackgroundImage] = useState(0);
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentImage(
        (previous) => (previous + 1) % heroImages.length
      );
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setServicesBackgroundImage(
        (previous) =>
          (previous + 1) % servicesBackgroundImages.length
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = true;
    setVideoMuted(true);

    const startVideo = async () => {
      try {
        await video.play();
        setVideoError(false);
      } catch {
        setVideoError(true);
      }
    };

    startVideo();
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(
      "section, article, .service-card, .process-card, .partner-card, .project-card"
    );

    revealItems.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index % 6, 5) * 70}ms`
      );
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealItems.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="site" id="top">

      <FloatingSkyconContact />

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="site-header">
        <div className="nav-container">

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

          <nav className="main-nav">
            <Link href="#about">
              About
            </Link>

            <Link href="#services">
              Services
            </Link>

            <Link href="#partners">
              Partners
            </Link>

            <Link href="#contact">
              Contact
            </Link>
          </nav>

          <Link
            href="#estimation"
            className="nav-quote"
          >
            Get Free Quote
            <span>→</span>
          </Link>

        </div>
      </header>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hero">

        <div className="hero-slideshow">

          {heroImages.map((image, index) => (
            <div
              key={image}
              className={`hero-slide ${
                index === currentImage
                  ? "hero-slide-active"
                  : ""
              }`}
              style={{
                backgroundImage: `url("${image}")`,
              }}
            />
          ))}

        </div>

        <div className="hero-overlay" />

        <div className="hero-content">

          <div className="hero-kicker">
            <span>ISO 9001-2015</span>
            <i />
            <span>FREE SITE INSPECTION</span>
          </div>

          <h1>
            Enhance your
            <br />
            building&apos;s
            <br />
            <span>strength.</span>
          </h1>

          <p>
            Specialised building repair, structural rehabilitation,
            waterproofing, painting and civil restoration solutions for
            residential societies, commercial buildings and existing
            structures.
          </p>

          <div className="hero-buttons">

            <Link
              href="#estimation"
              className="btn btn-primary"
            >
              Get a Free Estimation
              <span>→</span>
            </Link>

            <a
              href="https://wa.me/917977411434"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass"
            >
              WhatsApp Us
              <span>↗</span>
            </a>

          </div>

        </div>

        <div className="hero-stats">

          <div>
            <strong>25+</strong>
            <span>
              Projects completed &amp; handed over
            </span>
          </div>

        </div>

        <div className="hero-controls">

          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show building image ${index + 1}`}
              className={
                index === currentImage
                  ? "active"
                  : ""
              }
              onClick={() => setCurrentImage(index)}
            />
          ))}

        </div>

      </section>


      {/* =====================================================
          PROJECT VIDEO
      ===================================================== */}

      <section
        className="video-section"
        aria-label="Skycon Infra project video"
      >

        <div className="container">

          <div className="video-heading">

            <div>

              <div className="section-label">
                PROJECT SHOWCASE
              </div>

              <h2>
                See the work.
                <br />
                <span>Hear the story.</span>
              </h2>

            </div>

            <p>
              A glimpse into Skycon Infra&apos;s building repair,
              rehabilitation and restoration work.
            </p>

          </div>


          <div className="video-frame">

            <video
              ref={videoRef}
              className="project-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoError(true)}
            >
              <source
                src="/videos/skycon-project.mp4"
                type="video/mp4"
              />

              Your browser does not support the video tag.
            </video>

            <div className="video-overlay" />

            <div className="video-top-label">
              <span>SKYCON INFRA</span>
              <span>PROJECT FILM</span>
            </div>


            {videoError && (
              <div className="video-error">
                <strong>
                  Video could not be loaded.
                </strong>

                <span>
                  Check that{" "}
                  <code>
                    /public/videos/skycon-project.mp4
                  </code>{" "}
                  exists and is encoded as H.264 MP4.
                </span>
              </div>
            )}


            <button
              type="button"
              className={`video-sound-button ${
                !videoMuted
                  ? "video-sound-button-active"
                  : ""
              }`}
              aria-label={
                videoMuted
                  ? "Turn video sound on"
                  : "Turn video sound off"
              }
              onClick={async () => {

                const video = videoRef.current;

                if (!video) return;

                if (videoMuted) {

                  video.muted = false;
                  video.volume = 1;

                  try {
                    await video.play();

                    setVideoMuted(false);
                    setVideoError(false);

                  } catch {

                    video.muted = true;
                    setVideoMuted(true);

                  }

                } else {

                  video.muted = true;
                  setVideoMuted(true);

                }

              }}
            >

              <span className="video-sound-icon">
                {videoMuted ? "🔇" : "🔊"}
              </span>

              <span>
                {videoMuted
                  ? "Enable Sound"
                  : "Sound On"}
              </span>

            </button>


            <div className="video-caption">

              <span>
                BUILDING · RESTORING · STRENGTHENING
              </span>

              <strong>
                Work that starts with the building.
              </strong>

            </div>

          </div>


          <div className="video-note">

            <span>01</span>

            <p>
              See the kind of building work we handle in practice.
              Tap <strong>Enable Sound</strong>{" "}
              if you want to hear the original audio.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section
        id="about"
        className="section about-section about-section-enhanced about-section-compact"
      >

        <div className="container">

          <div className="section-label">
            01 — WHO WE ARE
          </div>

          <div className="about-heading">

            <h2>
              Building repair with
              <span> engineering at the core.</span>
            </h2>

            <p className="heading-note">
              Skycon Infra is focused on restoring existing buildings
              with the right diagnosis, the right materials and a
              clear, coordinated approach from inspection to handover.
            </p>

          </div>


          <div className="about-grid">

            <div className="about-lead">

              <span className="red-line" />

              <h3>
                Restore the building.
                <br />
                Protect its future.
              </h3>

              <p>
                Skycon Infra is a civil contracting firm serving Mumbai and Navi Mumbai,
                focused on structural repair, civil rehabilitation, waterproofing and finishing.
              </p>

              <div className="about-credential-strip">
                <span>ISO 9001-2015</span>
                <span>10+ YEARS EXPERIENCE</span>
                <span>25+ PROJECTS</span>
              </div>

            </div>


            <div className="about-content">

              <p>
                Led by <strong>Akash Jadhav, BE Civil Engineering</strong>,
                Skycon Infra combines engineering knowledge with hands-on execution
                to diagnose building problems and coordinate structural repair,
                waterproofing, civil work, painting and finishing. For housing societies
                and existing structures, the team manages the work from
                <strong>site inspection and estimation through execution and handover</strong>,
                with a focus on sound repair, dependable execution and easier long-term maintenance.
              </p>

            </div>

          </div>


          <div className="about-highlights">

            <div>
              <span>01</span>
              <strong>25+ Projects Completed</strong>
              <p>
                Building repair and restoration projects completed and handed over.
              </p>
            </div>

            <div>
              <span>02</span>
              <strong>End-to-End Management</strong>
              <p>
                From site inspection and estimate through execution and handover.
              </p>
            </div>

            <div>
              <span>03</span>
              <strong>Proven Materials</strong>
              <p>
                Quality-focused systems and established construction material brands.
              </p>
            </div>

            <div>
              <span>04</span>
              <strong>Warranty Support</strong>
              <p>
                Post-work warranty support for waterproofing and structural repairs.
              </p>
            </div>

          </div>


          <div className="about-visual-strip">

            <div className="about-visual-image">

              <div className="about-visual-overlay">

                <span>
                  EXISTING BUILDING RESTORATION
                </span>

                <strong>
                  Repair it right.
                  <br />
                  Protect it longer.
                </strong>

              </div>

            </div>

            <div className="about-visual-points">

              <div>
                <i className="bi bi-search" />
                <span>Diagnose before repair</span>
              </div>

              <div>
                <i className="bi bi-layers" />
                <span>Coordinate connected works</span>
              </div>

              <div>
                <i className="bi bi-shield-check" />
                <span>Finish with protection</span>
              </div>

            </div>

          </div>


          <div className="about-profile-action">

            <div>

              <span>
                WANT TO KNOW MORE ABOUT SKYCON INFRA?
              </span>

              <strong>
                Meet the team, explore our credentials and see the company behind the work.
              </strong>

            </div>

            <Link
              href="/profile"
              className="btn btn-primary"
            >
              Explore Company Profile
              <span>↗</span>
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section
        id="services"
        className="section services-section services-section-enhanced"
      >

        <div
          className="services-background-slideshow"
          aria-hidden="true"
          style={{
            backgroundImage: `url("${servicesBackgroundImages[servicesBackgroundImage]}")`,
          }}
        >

          <div className="services-background-wash" />

          <div className="services-background-dots">

            {servicesBackgroundImages.map((_, index) => (
              <span
                key={index}
                className={
                  index === servicesBackgroundImage
                    ? "active"
                    : ""
                }
              />
            ))}

          </div>

        </div>

        <div className="container">

          <div className="section-label light">
            02 — WHAT WE DO
          </div>


          <div className="section-heading-row">

            <div>

              <div className="services-heading-mark">

                <i
                  className="bi bi-buildings"
                  aria-hidden="true"
                />

                <span>SKYCON INFRA</span>

                <i />

                <span>BUILDING RESTORATION</span>

              </div>

              <h2 className="light-heading">
                Complete building
                <br />
                <span>
                  restoration solutions.
                </span>
              </h2>

            </div>

            <p className="section-intro light-text">
              From a damaged beam or leaking terrace to
              plaster repairs, painting and plumbing, we handle
              the connected work needed to bring an existing
              building back into good condition.
            </p>

          </div>


          <div className="services-grid">

            {services.map((service) => (

              <Link
                key={service.number}
                href={`/projects?category=${service.slug}`}
                className="service-card service-card-link"
                data-number={service.number}
              >

                <div className="service-number">
                  {service.number}
                </div>

                <div
                  className="service-icon"
                  aria-hidden="true"
                >
                  <i className={`bi ${service.icon}`} />
                </div>

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.description}
                </p>

                <ul>

                  {service.items.map((item) => (
                    <li key={item}>
                      {item}
                    </li>
                  ))}

                </ul>


                <div className="service-view-link">

                  <span>
                    VIEW RELATED WORK
                  </span>

                  <i
                    className="bi bi-arrow-up-right"
                    aria-hidden="true"
                  />

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          PROCESS
      ===================================================== */}

      <section
        id="process"
        className="section process-section process-section-enhanced"
      >

        <div className="container">

          <div className="section-label">
            03 — OUR APPROACH
          </div>


          <div
            className="process-heading"
            style={{
              backgroundImage: `url("${heroImages[currentImage]}")`,
            }}
          >

            <div className="process-heading-left">

              <div className="process-kicker">

                <i className="bi bi-diagram-3" />

                <span>
                  A SIMPLE PROCESS. A BETTER BUILDING.
                </span>

              </div>

              <p className="process-heading-description">
                A structured workflow helps convert an ageing or
                damaged building into a properly restored and
                protected structure.
              </p>

              <div className="process-mini-points">

                <div>
                  <i className="bi bi-search" />
                  <span>Understand the condition</span>
                </div>

                <div>
                  <i className="bi bi-tools" />
                  <span>Repair the actual problem</span>
                </div>

                <div>
                  <i className="bi bi-shield-check" />
                  <span>Protect the finished work</span>
                </div>

              </div>

              <div className="process-restoration-caption">

                <span>
                  EXISTING BUILDING RESTORATION
                </span>

                <strong>
                  Repair it right.
                  <br />
                  Protect it longer.
                </strong>

              </div>

            </div>

            <div className="process-heading-right">

              <span className="process-stage-label">
                05 STAGE RESTORATION WORKFLOW
              </span>

              <h2>
                Inspect.
                <br />
                Assess.
                <span> Restore.</span>
              </h2>

              <div className="process-heading-line">
                <span />
                <i className="bi bi-arrow-right" />
              </div>

            </div>

          </div>


          <div className="process-grid">

            {process.map((item) => (

              <div
                className="process-card"
                key={item.number}
              >

                <div className="process-top">
                  <span>{item.number}</span>
                  <div />
                </div>

                <div
                  className="process-icon"
                  aria-hidden="true"
                >

                  <i
                    className={`bi ${
                      item.number === "01"
                        ? "bi-search"
                        : item.number === "02"
                        ? "bi-clipboard2-pulse"
                        : item.number === "03"
                        ? "bi-hammer"
                        : item.number === "04"
                        ? "bi-shield-check"
                        : "bi-check2-circle"
                    }`}
                  />

                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          OUR WORK CTA
      ===================================================== */}

      <section
        id="projects"
        className="work-cta-section work-cta-enhanced"
      >

        <div className="container">

          <div className="work-cta-grid">

            <div>

              <span className="section-label light">
                04 — COMPLETED PROJECTS
              </span>

              <h2>
                See the work.
                <br />
                <span>Explore the projects.</span>
              </h2>

              <p>
                Explore completed building rehabilitation,
                structural repair, waterproofing, painting and
                civil restoration work through the complete
                Skycon Infra project portfolio.
              </p>

            </div>


            <Link
              href="/projects"
              className="work-cta-button"
            >

              <span>
                View Complete
                <br />
                Project Portfolio
              </span>

              <strong>
                <i className="bi bi-arrow-up-right" />
              </strong>

            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          PARTNERS
      ===================================================== */}

      <section
        id="partners"
        className="section partners-section partners-section-enhanced"
      >

        <div className="container">

          <div className="section-label">
            05 — TRUSTED PRODUCT PARTNERS
          </div>


          <div className="section-heading-row">

            <div>

              <div className="partners-heading-mark">

                <i className="bi bi-patch-check-fill" />

                <span>
                  QUALITY-FOCUSED MATERIAL SELECTION
                </span>

              </div>

              <h2>
                Trusted
                <br />
                <span>product partners.</span>
              </h2>

            </div>

            <p className="section-intro">
              Experience with established paint, waterproofing
              and construction material brands used across
              building restoration applications.
            </p>

          </div>


          <div className="partners-grid">

            {partners.map(([name, logo]) => (

              <article
                className="partner-card"
                key={name}
              >

                <div className="partner-card-top">
                  <span>PARTNER</span>
                  <span>↗</span>
                </div>


                <div className="partner-logo">

                  <Image
                    src={logo}
                    alt={`${name} logo`}
                    width={260}
                    height={120}
                    sizes="(max-width: 600px) 80vw, (max-width: 1000px) 30vw, 220px"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />

                </div>


                <div className="partner-name">
                  <span className="partner-name-text">
                    {name}
                  </span>

                  <strong>+</strong>
                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          ESTIMATION
      ===================================================== */}

      <section
        id="estimation"
        className="section estimation-section estimation-section-enhanced"
      >

        <div className="container">

          <div className="estimation-grid">

            <div className="estimation-copy">

              <div className="estimation-badge">

                <i className="bi bi-chat-square-text-fill" />

                <span>
                  NO OBLIGATION · START WITH A CONVERSATION
                </span>

              </div>

              <div className="section-label">
                06 — FREE ESTIMATION
              </div>

              <h2>
                Tell us what needs
                <br />
                <span>attention.</span>
              </h2>

              <p>
                Tell us a little about the building and the work
                you are considering. We can then understand the
                requirement and discuss what should happen next.
              </p>


              <div className="estimation-benefits">

                <div>
                  <strong>01</strong>
                  <span>
                    Initial discussion
                  </span>
                </div>

                <div>
                  <strong>02</strong>
                  <span>
                    Site inspection
                  </span>
                </div>

                <div>
                  <strong>03</strong>
                  <span>
                    Understand the requirement
                  </span>
                </div>

              </div>

            </div>


            <form
              className="estimation-form"
              onSubmit={(event) => {

                event.preventDefault();

                const form = event.currentTarget;
                const formData = new FormData(form);

                const person =
                  String(formData.get("person") || "");

                const phone =
                  String(formData.get("phone") || "");

                const building =
                  String(formData.get("building") || "");

                const address =
                  String(formData.get("address") || "");

                const message = [
                  "Hello Skycon Infra,",
                  "",
                  "I would like to request a free estimation.",
                  "",
                  `Contact Person: ${person}`,
                  `Contact Number: ${phone}`,
                  `Building Name: ${building}`,
                  `Building Address: ${address}`,
                ].join("\n");

                const whatsappUrl =
                  `https://wa.me/917977411434?text=${encodeURIComponent(
                    message
                  )}`;

                window.open(
                  whatsappUrl,
                  "_blank"
                );

              }}
            >

              <label>
                <span>
                  Contact person name
                </span>

                <input
                  required
                  name="person"
                  type="text"
                  placeholder="Your name"
                />
              </label>


              <label>
                <span>
                  Contact number
                </span>

                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+91"
                />
              </label>


              <label>
                <span>
                  Building name
                </span>

                <input
                  required
                  name="building"
                  type="text"
                  placeholder="Society / building name"
                />
              </label>


              <label>
                <span>
                  Building address
                </span>

                <textarea
                  required
                  name="address"
                  rows={4}
                  placeholder="Complete building address"
                />
              </label>


              <button
                type="submit"
                className="form-submit"
              >
                Get a Free Estimation
                <span>→</span>
              </button>


              <small>
                Your details will be prepared as a
                WhatsApp enquiry.
              </small>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        id="contact"
        className="contact-section"
      >

        <div className="contact-glow contact-glow-one" />
        <div className="contact-glow contact-glow-two" />

        <div className="container">

          <div className="contact-hero">

            <div className="contact-heading">

              <span className="section-label light">
                07 — CONTACT SKYCON INFRA
              </span>

              <h2>
                Let&apos;s restore
                <br />
                <span>your building properly.</span>
              </h2>

              <p>
                Have a repair, waterproofing or rehabilitation requirement?
                Talk to our team and let&apos;s understand what your building needs.
              </p>

            </div>

            <Link
              href="#estimation"
              className="contact-main-cta"
            >
              <span>
                Get Free Quote
              </span>

              <span className="contact-main-cta-icon">
                <i className="bi bi-arrow-right" />
              </span>
            </Link>

          </div>


          <div className="contact-cards">

            {/* OFFICE */}

            <div className="contact-card">

              <div className="contact-card-top">

                <div className="contact-icon contact-icon-red">
                  <i className="bi bi-geo-alt-fill" />
                </div>

                <span className="contact-card-number">
                  01
                </span>

              </div>

              <div className="contact-card-label">
                OFFICE
              </div>

              <h3>
                Visit our office
              </h3>

              <p>
                Shop No. B8,
                <br />
                Sun Srishti Complex,
                <br />
                Saki Vihar Road,
                <br />
                Opp. Gurukripa Hotel,
                <br />
                Chandivali, Powai,
                <br />
                Mumbai – 400072
              </p>

              <div className="contact-card-line" />

            </div>


            {/* CALL / WHATSAPP */}

            <div className="contact-card">

              <div className="contact-card-top">

                <div className="contact-icon contact-icon-whatsapp">
                  <i className="bi bi-whatsapp" />
                </div>

                <span className="contact-card-number">
                  02
                </span>

              </div>

              <div className="contact-card-label">
                CALL / WHATSAPP
              </div>

              <h3>
                Speak with our team
              </h3>

              <a
                href="tel:+917977411434"
                className="contact-phone"
              >
                <i className="bi bi-telephone-fill" />
                +91 79774 11434
              </a>

              <a
                href="https://wa.me/917977411434"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-link whatsapp-link"
              >
                <i className="bi bi-whatsapp" />
                <span>
                  WhatsApp Us
                </span>
                <i className="bi bi-arrow-right" />
              </a>

              <div className="contact-card-line" />

            </div>


            {/* EMAIL */}

            <div className="contact-card">

              <div className="contact-card-top">

                <div className="contact-icon contact-icon-blue">
                  <i className="bi bi-envelope-fill" />
                </div>

                <span className="contact-card-number">
                  03
                </span>

              </div>

              <div className="contact-card-label">
                EMAIL
              </div>

              <h3>
                Send us your requirement
              </h3>

              <a
                href="mailto:skyconinfra9@gmail.com"
                className="contact-email"
              >
                skyconinfra9@gmail.com
              </a>

              <a
                href="mailto:skyconinfra9@gmail.com"
                className="contact-action-link email-link"
              >
                <i className="bi bi-envelope-fill" />
                <span>
                  Email Skycon Infra
                </span>
                <i className="bi bi-arrow-right" />
              </a>

              <div className="contact-card-line" />

            </div>


            {/* INSTAGRAM */}

            <div className="contact-card">

              <div className="contact-card-top">

                <div className="contact-icon contact-icon-instagram">
                  <i className="bi bi-instagram" />
                </div>

                <span className="contact-card-number">
                  04
                </span>

              </div>

              <div className="contact-card-label">
                STAY CONNECTED
              </div>

              <h3>
                Connect with us
                <br />
                on Instagram
              </h3>

              <p className="social-description">
                Follow Skycon Infra on Instagram for project updates,
                site activity, restoration work and behind-the-scenes
                progress.
              </p>

              <a
                href="https://www.instagram.com/skycon_infra/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-link instagram-link"
              >
                <i className="bi bi-instagram" />

                <span>
                  Follow us on Instagram
                </span>

                <i className="bi bi-arrow-right" />
              </a>

              <div className="contact-card-line" />

            </div>

          </div>


          <div className="contact-bottom">

            <div className="contact-bottom-main">

              <div className="contact-bottom-mark">
                <span />
                <span />
                <span />
              </div>

              <div>

                <strong>
                  Building repair starts with the right conversation.
                </strong>

                <p>
                  Tell us what your building needs.
                  We&apos;ll help you understand the next step.
                </p>

              </div>

            </div>


            <div className="contact-bottom-stats">

              <div>
                <strong>10+</strong>
                <span>
                  Years Experience
                </span>
              </div>

              <div>
                <strong>25+</strong>
                <span>
                  Projects Completed
                </span>
              </div>

              <div>
                <strong>ISO</strong>
                <span>
                  9001-2015
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="container footer-inner">

          <div className="footer-brand">

            <Image
              src="/images/logo.png"
              alt="Skycon Infra"
              width={48}
              height={48}
            />

            <div>

              <strong>
                SKYCON INFRA
              </strong>

              <span>
                BUILDING · RESTORING · STRENGTHENING
              </span>

            </div>

          </div>


          <p>
            © {new Date().getFullYear()} Skycon Infra.
            Building repair, rehabilitation &amp;
            waterproofing.
          </p>


          <a href="#top">
            Back to top ↑
          </a>

        </div>

      </footer>


      <style jsx global>{`

        /* Smooth reveal / loading effect for page sections and cards */

        .scroll-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 700ms cubic-bezier(.22,1,.36,1) var(--reveal-delay, 0ms),
            transform 700ms cubic-bezier(.22,1,.36,1) var(--reveal-delay, 0ms);
          will-change: opacity, transform;
        }

        .scroll-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .credentials-teaser {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(300px, .8fr);
          gap: 70px;
          align-items: center;
          padding: 56px 0 10px;
          border-top: 1px solid var(--border);
        }

        .credentials-copy h2 {
          margin: 0 0 22px;
          font-size: clamp(42px, 5vw, 70px);
          line-height: .96;
          letter-spacing: -.055em;
        }

        .credentials-copy h2 span {
          color: var(--red);
        }

        .credentials-copy p {
          max-width: 650px;
          margin: 0;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .credentials-action {
          padding: 30px;
          border: 1px solid var(--border);
          background: linear-gradient(135deg, #f7fafc, #eef4f7);
        }

        .credentials-badge {
          display: flex;
          align-items: baseline;
          gap: 14px;
          margin-bottom: 25px;
        }

        .credentials-badge strong {
          color: var(--red);
          font-size: 52px;
          line-height: 1;
          letter-spacing: -.06em;
        }

        .credentials-badge span {
          color: var(--muted);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .credentials-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 50px;
          padding: 0 20px;
          background: var(--red);
          color: #fff;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: transform .2s ease, background .2s ease;
        }

        .credentials-button:hover {
          background: #c92b28;
          transform: translateY(-2px);
        }

        .credentials-button span {
          font-size: 17px;
        }

        .credentials-action small {
          display: block;
          margin-top: 14px;
          color: #718596;
          font-size: 11px;
          line-height: 1.6;
        }

        @media (max-width: 800px) {

          .credentials-teaser {
            grid-template-columns: 1fr;
            gap: 35px;
            padding-top: 40px;
          }

          .credentials-copy h2 {
            font-size: 43px;
          }

          .credentials-action {
            padding: 24px;
          }

          .credentials-button {
            width: 100%;
          }

        }

        @media (prefers-reduced-motion: reduce) {

          .scroll-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .credentials-button {
            transition: none;
          }

        }

      `}</style>

    </main>
  );
}



