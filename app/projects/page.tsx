// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useMemo, useState } from "react";
// import { projects, categories } from "../../data/projects";
// import styles from "./projects.module.css";
// import FloatingSkyconContact from "../components/FloatingSkyconContact";

// export default function ProjectsPage() {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [heroSlide, setHeroSlide] = useState(0);

//   const [selectedProject, setSelectedProject] = useState<
//     (typeof projects)[number] | null
//   >(null);

//   const [selectedImage, setSelectedImage] = useState<string | null>(null);

//   /*
//    * =========================================================
//    * HERO SLIDESHOW
//    * =========================================================
//    */

//   const heroImages = [
//     "/images/work/painting/1.png",
//     "/images/work/painting/SA2.png",
//     "/images/work/painting/PJ.png",
//     "/images/work/painting/Tk1.png",
//     "/images/work/painting/gh1.png",
//     "/images/work/painting/kh1.png",
//     "/images/work/painting/AD1.png",
//     "/images/work/painting/pk1.png",
//   ];

//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setHeroSlide(
//         (current) => (current + 1) % heroImages.length
//       );
//     }, 4500);

//     return () => window.clearInterval(timer);
//   }, [heroImages.length]);

//   /*
//    * =========================================================
//    * FILTER PROJECTS
//    * =========================================================
//    */

//   const filteredProjects = useMemo(() => {
//     if (activeCategory === "all") {
//       return projects;
//     }

//     return projects.filter((project) =>
//       project.categories.includes(
//         activeCategory as (typeof project.categories)[number]
//       )
//     );
//   }, [activeCategory]);

//   return (
//     <main className={styles.page}>
//       {/* =====================================================
//           FLOATING CONTACT
//       ===================================================== */}

//       <FloatingSkyconContact />

//       {/* =====================================================
//           HERO
//       ===================================================== */}

//       <section className={styles.hero}>
//         {/* Background slideshow */}
//         <div
//           className={styles.heroBackground}
//           aria-hidden="true"
//         >
//           {heroImages.map((image, index) => (
//             <Image
//               key={image}
//               src={image}
//               alt=""
//               fill
//               priority={index === 0}
//               sizes="100vw"
//               className={`${styles.heroSlide} ${
//                 heroSlide === index
//                   ? styles.heroSlideActive
//                   : ""
//               }`}
//             />
//           ))}
//         </div>

//         <div
//           className={styles.heroImageShade}
//           aria-hidden="true"
//         />

//         <div className={styles.heroGlow} />

//         {/* Slide indicator */}
//         <div
//           className={styles.heroSlideIndicator}
//           aria-hidden="true"
//         >
//           <span>
//             {String(heroSlide + 1).padStart(2, "0")}
//           </span>

//           <i />

//           <span>
//             {String(heroImages.length).padStart(2, "0")}
//           </span>
//         </div>

//         <div className={styles.container}>

//           {/* =================================================
//               BACK BUTTON
//           ================================================= */}

//           <Link
//             href="/"
//             className={styles.backLink}
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: "10px",
//               padding: "9px 15px 9px 9px",
//               marginBottom: "32px",
//               border:
//                 "1px solid rgba(255,255,255,0.26)",
//               borderRadius: "999px",
//               background:
//                 "linear-gradient(135deg, rgba(3,31,50,0.94), rgba(11,82,113,0.78))",
//               color: "#fff",
//               fontSize: "11px",
//               fontWeight: 800,
//               letterSpacing: "0.02em",
//               textDecoration: "none",
//               boxShadow:
//                 "0 8px 28px rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.12)",
//               backdropFilter: "blur(12px)",
//               WebkitBackdropFilter: "blur(12px)",
//               transition:
//                 "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
//             }}
//           >
//             <span
//               style={{
//                 display: "grid",
//                 placeItems: "center",
//                 width: "27px",
//                 height: "27px",
//                 borderRadius: "50%",
//                 background: "#ff3b35",
//                 color: "#fff",
//                 fontSize: "15px",
//                 fontWeight: 900,
//                 lineHeight: 1,
//                 boxShadow:
//                   "0 4px 12px rgba(255,59,53,0.35)",
//               }}
//             >
//               ←
//             </span>

//             <span>Back to Skycon Infra</span>
//           </Link>

//           {/* =================================================
//               HERO CONTENT
//           ================================================= */}

//           <div
//             className={styles.heroGrid}
//             style={{
//               alignItems: "center",
//               gap: "clamp(35px, 6vw, 85px)",
//             }}
//           >
//             {/* =================================================
//                 LEFT
//             ================================================= */}

//             <div className={styles.heroHeadingBlock}>
//               <span className={styles.eyebrow}>
//                 03 — OUR WORK
//               </span>

//               <h1>
//                 Buildings restored.
//                 <br />
//                 <span>Problems solved.</span>
//               </h1>

//               <p
//                 style={{
//                   maxWidth: "500px",
//                   marginTop: "18px",
//                   marginBottom: 0,
//                   color:
//                     "rgba(255,255,255,0.72)",
//                   fontSize: "13px",
//                   lineHeight: 1.65,
//                 }}
//               >
//                 Practical repair, rehabilitation and
//                 restoration work focused on extending
//                 the life of existing buildings.
//               </p>
//             </div>

//             {/* =================================================
//                 RIGHT — KEY WORK AREAS
//             ================================================= */}

//             <div
//               className={styles.heroAside}
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "11px",
//                 maxWidth: "390px",
//                 width: "100%",
//               }}
//             >
//               <div
//                 style={{
//                   marginBottom: "2px",
//                   color:
//                     "rgba(255,255,255,0.56)",
//                   fontSize: "9px",
//                   fontWeight: 900,
//                   letterSpacing: "0.18em",
//                   textTransform: "uppercase",
//                 }}
//               >
//                 What we handle
//               </div>

//               {/* Structural */}
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "13px",
//                   padding: "12px 14px",
//                   borderRadius: "12px",
//                   border:
//                     "1px solid rgba(255,255,255,0.13)",
//                   background:
//                     "rgba(3,31,50,0.54)",
//                   backdropFilter: "blur(10px)",
//                   WebkitBackdropFilter:
//                     "blur(10px)",
//                 }}
//               >
//                 <span
//                   style={{
//                     flexShrink: 0,
//                     display: "grid",
//                     placeItems: "center",
//                     width: "34px",
//                     height: "34px",
//                     borderRadius: "9px",
//                     background:
//                       "rgba(255,59,53,0.13)",
//                     border:
//                       "1px solid rgba(255,59,53,0.35)",
//                     color: "#ff514a",
//                     fontSize: "10px",
//                     fontWeight: 900,
//                   }}
//                 >
//                   01
//                 </span>

//                 <div>
//                   <strong
//                     style={{
//                       display: "block",
//                       color: "#fff",
//                       fontSize: "12px",
//                       marginBottom: "3px",
//                     }}
//                   >
//                     Structural Repair
//                   </strong>

//                   <span
//                     style={{
//                       color:
//                         "rgba(255,255,255,0.60)",
//                       fontSize: "10px",
//                     }}
//                   >
//                     RCC • cracks • strengthening
//                   </span>
//                 </div>
//               </div>

//               {/* Waterproofing */}
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "13px",
//                   padding: "12px 14px",
//                   borderRadius: "12px",
//                   border:
//                     "1px solid rgba(255,255,255,0.13)",
//                   background:
//                     "rgba(3,31,50,0.54)",
//                   backdropFilter: "blur(10px)",
//                   WebkitBackdropFilter:
//                     "blur(10px)",
//                 }}
//               >
//                 <span
//                   style={{
//                     flexShrink: 0,
//                     display: "grid",
//                     placeItems: "center",
//                     width: "34px",
//                     height: "34px",
//                     borderRadius: "9px",
//                     background:
//                       "rgba(255,59,53,0.13)",
//                     border:
//                       "1px solid rgba(255,59,53,0.35)",
//                     color: "#ff514a",
//                     fontSize: "10px",
//                     fontWeight: 900,
//                   }}
//                 >
//                   02
//                 </span>

//                 <div>
//                   <strong
//                     style={{
//                       display: "block",
//                       color: "#fff",
//                       fontSize: "12px",
//                       marginBottom: "3px",
//                     }}
//                   >
//                     Waterproofing
//                   </strong>

//                   <span
//                     style={{
//                       color:
//                         "rgba(255,255,255,0.60)",
//                       fontSize: "10px",
//                     }}
//                   >
//                     Terraces • exposed areas
//                   </span>
//                 </div>
//               </div>

//               {/* Painting */}
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: "13px",
//                   padding: "12px 14px",
//                   borderRadius: "12px",
//                   border:
//                     "1px solid rgba(255,255,255,0.13)",
//                   background:
//                     "rgba(3,31,50,0.54)",
//                   backdropFilter: "blur(10px)",
//                   WebkitBackdropFilter:
//                     "blur(10px)",
//                 }}
//               >
//                 <span
//                   style={{
//                     flexShrink: 0,
//                     display: "grid",
//                     placeItems: "center",
//                     width: "34px",
//                     height: "34px",
//                     borderRadius: "9px",
//                     background:
//                       "rgba(255,59,53,0.13)",
//                     border:
//                       "1px solid rgba(255,59,53,0.35)",
//                     color: "#ff514a",
//                     fontSize: "10px",
//                     fontWeight: 900,
//                   }}
//                 >
//                   03
//                 </span>

//                 <div>
//                   <strong
//                     style={{
//                       display: "block",
//                       color: "#fff",
//                       fontSize: "12px",
//                       marginBottom: "3px",
//                     }}
//                   >
//                     Painting & Restoration
//                   </strong>

//                   <span
//                     style={{
//                       color:
//                         "rgba(255,255,255,0.60)",
//                       fontSize: "10px",
//                     }}
//                   >
//                     Repair • finish • protect
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* =================================================
//               STATS
//           ================================================= */}

//           <div
//             className={styles.stats}
//             style={{
//               marginTop: "34px",
//             }}
//           >
//             <div>
//               <strong>25+</strong>
//               <span>Completed projects</span>
//             </div>

//             <div>
//               <strong>7</strong>
//               <span>Core categories</span>
//             </div>

//             <div>
//               <strong>Maharashtra</strong>
//               <span>Primary region</span>
//             </div>

//             <div>
//               <strong>360°</strong>
//               <span>Repair to finish</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =====================================================
//           WORK / PROJECTS
//       ===================================================== */}

//       <section className={styles.workSection}>
//         <div className={styles.container}>

//           {/* =================================================
//               PROJECT INTRO
//           ================================================= */}

//           <div className={styles.workIntro}>
//             <div className={styles.workEyebrow}>
//               <span
//                 className={styles.workEyebrowLine}
//               />

//               <span>
//                 03 — PROJECT SHOWCASE
//               </span>
//             </div>

//             <h2>
//               Explore the work.
//               <span>
//                 See what Skycon Infra delivers.
//               </span>
//             </h2>

//             <p>
//               Browse completed projects by work
//               category and open any project to view
//               the photographs, location and scope of
//               work.
//             </p>
//           </div>

//           {/* =================================================
//               CATEGORY FILTER
//           ================================================= */}

//           <div className={styles.categoryBar}>
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 type="button"
//                 className={`${styles.categoryButton} ${
//                   activeCategory === category.id
//                     ? styles.categoryActive
//                     : ""
//                 }`}
//                 onClick={() =>
//                   setActiveCategory(category.id)
//                 }
//               >
//                 {category.label}
//               </button>
//             ))}
//           </div>

//           {/* =================================================
//               PROJECT COUNT
//           ================================================= */}

//           <div className={styles.projectCount}>
//             <span>
//               {String(
//                 filteredProjects.length
//               ).padStart(2, "0")}
//             </span>

//             {activeCategory === "all"
//               ? "PROJECTS SHOWN"
//               : `${
//                   categories.find(
//                     (item) =>
//                       item.id === activeCategory
//                   )?.label ?? "PROJECTS"
//                 }`}
//           </div>

//           {/* =================================================
//               STRUCTURAL REPAIRS
//           ================================================= */}

//           {activeCategory === "structural" && (
//             <div
//               className={
//                 styles.categoryDescription
//               }
//             >
//               <span
//                 className={
//                   styles.categoryDescriptionLabel
//                 }
//               >
//                 STRUCTURAL REPAIRS
//               </span>

//               <h2>
//                 RCC column, beam and slab repair,
//                 crack injection and{" "}
//                 <span>
//                   structural strengthening for
//                   ageing buildings.
//                 </span>
//               </h2>
//             </div>
//           )}

//           {/* =================================================
//               WATERPROOFING
//           ================================================= */}

//           {activeCategory === "waterproofing" && (
//             <div
//               className={
//                 styles.categoryDescription
//               }
//             >
//               <span
//                 className={
//                   styles.categoryDescriptionLabel
//                 }
//               >
//                 WATERPROOFING
//               </span>

//               <h2>
//                 Waterproofing solutions for terraces
//                 and exposed areas with{" "}
//                 <span>
//                   proper surface preparation, repair
//                   and protection.
//                 </span>
//               </h2>

//               <ol
//                 className={
//                   styles.categoryDescriptionList
//                 }
//               >
//                 <li>
//                   Remove the existing damaged
//                   waterproofing layer, loose plaster,
//                   and cracked IPS.
//                 </li>

//                 <li>
//                   Clean the surface thoroughly and
//                   repair all cracks, honeycombs, and
//                   damaged areas with a
//                   polymer-modified repair mortar.
//                 </li>

//                 <li>
//                   Ensure the surface has the proper
//                   slope (minimum 1:100) towards drain
//                   outlets to prevent water stagnation.
//                 </li>

//                 <li>
//                   Apply a suitable primer if
//                   recommended by the waterproofing
//                   manufacturer.
//                 </li>

//                 <li>
//                   Apply two coats of a high-quality
//                   elastomeric cementitious
//                   waterproofing coating or
//                   polyurethane (PU) waterproofing
//                   coating, depending on the project
//                   requirements.
//                 </li>
//               </ol>
//             </div>
//           )}

//           {/* =================================================
//               PAINTING
//           ================================================= */}

//           {activeCategory === "painting" && (
//             <div
//               className={
//                 styles.categoryDescription
//               }
//             >
//               <span
//                 className={
//                   styles.categoryDescriptionLabel
//                 }
//               >
//                 PAINTING & FINISHING
//               </span>

//               <h2>
//                 Full building exterior painting using{" "}
//                 <span>
//                   certified applicator systems and
//                   quality weather-resistant finishes.
//                 </span>
//               </h2>
//             </div>
//           )}

//           {/* =================================================
//               PLUMBING
//           ================================================= */}

//           {activeCategory === "plumbing" && (
//             <div
//               className={
//                 styles.categoryDescription
//               }
//             >
//               <span
//                 className={
//                   styles.categoryDescriptionLabel
//                 }
//               >
//                 PLUMBING WORK
//               </span>

//               <h2>
//                 Building plumbing and service-line
//                 work with{" "}
//                 <span>
//                   organised routing, AC line
//                   provision and practical terrace
//                   pipeline installation.
//                 </span>
//               </h2>
//             </div>
//           )}

//           {/* =================================================
//               CIVIL REHABILITATION
//           ================================================= */}

//           {activeCategory ===
//             "civil-rehabilitation" && (
//             <div
//               className={
//                 styles.categoryDescription
//               }
//             >
//               <span
//                 className={
//                   styles.categoryDescriptionLabel
//                 }
//               >
//                 CIVIL REHABILITATION
//               </span>

//               <h2>
//                 Civil repair, restoration and finishing
//                 work for{" "}
//                 <span>
//                   existing buildings and rehabilitated
//                   structures.
//                 </span>
//               </h2>
//             </div>
//           )}

//           {/* =================================================
//               PIGEON NET
//           ================================================= */}

//           {activeCategory === "pigeon-net" && (
//             <div
//               className={
//                 styles.categoryDescription
//               }
//             >
//               <span
//                 className={
//                   styles.categoryDescriptionLabel
//                 }
//               >
//                 PIGEON NET
//               </span>

//               <h2>
//                 Protective pigeon netting for balconies
//                 and building openings with{" "}
//                 <span>
//                   secure installation and minimal
//                   visual obstruction.
//                 </span>
//               </h2>
//             </div>
//           )}

//           {/* =================================================
//               PROJECT GRID
//           ================================================= */}

//           <div className={styles.projectGrid}>
//             {filteredProjects.map(
//               (project, index) => (
//                 <article
//                   key={project.id}
//                   className={styles.projectCard}
//                   onClick={() =>
//                     setSelectedProject(project)
//                   }
//                 >
//                   <div
//                     className={styles.imageWrap}
//                   >
//                     <Image
//                       src={project.images[0]}
//                       alt={project.title}
//                       fill
//                       sizes="
//                         (max-width: 600px) 100vw,
//                         (max-width: 900px) 50vw,
//                         (max-width: 1200px) 33vw,
//                         25vw
//                       "
//                       className={
//                         styles.projectImage
//                       }
//                     />

//                     <div
//                       className={
//                         styles.imageShade
//                       }
//                     />

//                     <div
//                       className={
//                         styles.projectNumber
//                       }
//                     >
//                       {String(index + 1).padStart(
//                         2,
//                         "0"
//                       )}
//                     </div>

//                     <div
//                       className={
//                         styles.viewProject
//                       }
//                     >
//                       <span>
//                         VIEW PROJECT
//                       </span>

//                       <strong>↗</strong>
//                     </div>

//                     <div
//                       className={
//                         styles.projectCategory
//                       }
//                     >
//                       {project.categoryLabel}
//                     </div>
//                   </div>

//                   <div
//                     className={
//                       styles.projectInfo
//                     }
//                   >
//                     <div>
//                       <span>
//                         {project.location}
//                       </span>

//                       <h2>
//                         {project.title}
//                       </h2>
//                     </div>

//                     <div
//                       className={
//                         styles.projectArrow
//                       }
//                     >
//                       →
//                     </div>
//                   </div>
//                 </article>
//               )
//             )}
//           </div>

//           {/* =================================================
//               EMPTY STATE
//           ================================================= */}

//           {filteredProjects.length === 0 && (
//             <div
//               className={styles.emptyState}
//             >
//               <span>
//                 No projects found in this
//                 category.
//               </span>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* =====================================================
//           PROJECT MODAL
//       ===================================================== */}

//       {selectedProject && (
//         <div
//           className={styles.projectModal}
//           onClick={() =>
//             setSelectedProject(null)
//           }
//         >
//           <div
//             className={
//               styles.projectModalContent
//             }
//             onClick={(event) =>
//               event.stopPropagation()
//             }
//           >
//             <button
//               type="button"
//               className={
//                 styles.closeButton
//               }
//               onClick={() =>
//                 setSelectedProject(null)
//               }
//               aria-label="Close project"
//             >
//               ×
//             </button>

//             {/* Modal Header */}
//             <div
//               className={styles.modalHeader}
//             >
//               <div>
//                 <span>
//                   {selectedProject.categoryLabel}
//                 </span>

//                 <h2>
//                   {selectedProject.title}
//                 </h2>

//                 <p>
//                   {selectedProject.location}
//                 </p>
//               </div>

//               <div
//                 className={styles.modalMeta}
//               >
//                 {selectedProject.configuration && (
//                   <div>
//                     <small>
//                       CONFIGURATION
//                     </small>

//                     <strong>
//                       {
//                         selectedProject.configuration
//                       }
//                     </strong>
//                   </div>
//                 )}

//                 {selectedProject.duration && (
//                   <div>
//                     <small>
//                       DURATION
//                     </small>

//                     <strong>
//                       {selectedProject.duration}
//                     </strong>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Gallery */}
//             <div className={styles.gallery}>
//               {selectedProject.images.map(
//                 (image, index) => (
//                   <button
//                     key={image}
//                     type="button"
//                     className={
//                       styles.galleryItem
//                     }
//                     onClick={() =>
//                       setSelectedImage(image)
//                     }
//                   >
//                     <Image
//                       src={image}
//                       alt={`${selectedProject.title} project image ${
//                         index + 1
//                       }`}
//                       fill
//                       sizes="
//                         (max-width: 700px) 100vw,
//                         50vw
//                       "
//                       className={
//                         styles.galleryImage
//                       }
//                     />

//                     <span>
//                       VIEW ↗
//                     </span>
//                   </button>
//                 )
//               )}
//             </div>

//             {/* Scope */}
//             {selectedProject.scope && (
//               <div className={styles.scope}>
//                 <span>
//                   SCOPE OF WORK
//                 </span>

//                 <p>
//                   {selectedProject.scope}
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {/* =====================================================
//           FULL IMAGE MODAL
//       ===================================================== */}

//       {selectedImage && (
//         <div
//           className={styles.imageModal}
//           onClick={() =>
//             setSelectedImage(null)
//           }
//         >
//           <button
//             type="button"
//             className={styles.imageClose}
//             onClick={() =>
//               setSelectedImage(null)
//             }
//             aria-label="Close image"
//           >
//             ×
//           </button>

//           <div
//             className={
//               styles.fullImageWrap
//             }
//             onClick={(event) =>
//               event.stopPropagation()
//             }
//           >
//             <Image
//               src={selectedImage}
//               alt="Project photograph"
//               fill
//               sizes="95vw"
//               className={styles.fullImage}
//             />
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }



"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { projects, categories } from "../../data/projects";
import styles from "./projects.module.css";
import FloatingSkyconContact from "../components/FloatingSkyconContact";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [heroSlide, setHeroSlide] = useState(0);

  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  /*
   * =========================================================
   * HERO SLIDESHOW
   * =========================================================
   */

  const heroImages = [
    "/images/work/painting/1.png",
    "/images/work/painting/SA2.png",
    "/images/work/painting/PJ.png",
    "/images/work/painting/Tk1.png",
    "/images/work/painting/gh1.png",
    "/images/work/painting/kh1.png",
    "/images/work/painting/AD1.png",
    "/images/work/painting/pk1.png",
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide(
        (current) => (current + 1) % heroImages.length
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [heroImages.length]);

  /*
   * =========================================================
   * FILTER PROJECTS
   * =========================================================
   */

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") {
      return projects;
    }

    return projects.filter((project) =>
      project.categories.includes(
        activeCategory as (typeof project.categories)[number]
      )
    );
  }, [activeCategory]);

  return (
    <main className={styles.page}>
      {/* =====================================================
          FLOATING CONTACT
      ===================================================== */}

      <FloatingSkyconContact />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className={styles.hero}>
        {/* Background slideshow */}
        <div
          className={styles.heroBackground}
          aria-hidden="true"
        >
          {heroImages.map((image, index) => (
            <Image
              key={image}
              src={image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className={`${styles.heroSlide} ${
                heroSlide === index
                  ? styles.heroSlideActive
                  : ""
              }`}
            />
          ))}
        </div>

        <div
          className={styles.heroImageShade}
          aria-hidden="true"
        />

        <div className={styles.heroGlow} />

        {/* SKYCON BRAND WATERMARK */}
        <div className={styles.heroBrandMark} aria-hidden="true">
          <Image
            src="/images/logo.png"
            alt=""
            fill
            sizes="420px"
          />
        </div>

        <div className={styles.heroBrandText} aria-hidden="true">
          SKYCON INFRA
        </div>

        {/* Slide indicator */}
        <div
          className={styles.heroSlideIndicator}
          aria-hidden="true"
        >
          <span>
            {String(heroSlide + 1).padStart(2, "0")}
          </span>

          <i />

          <span>
            {String(heroImages.length).padStart(2, "0")}
          </span>
        </div>

        <div className={styles.container}>

          {/* =================================================
              BACK BUTTON
          ================================================= */}

          <Link
            href="/"
            className={styles.backLink}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "9px 15px 9px 9px",
              marginBottom: "32px",
              border:
                "1px solid rgba(255,255,255,0.26)",
              borderRadius: "999px",
              background:
                "linear-gradient(135deg, rgba(3,31,50,0.94), rgba(11,82,113,0.78))",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.02em",
              textDecoration: "none",
              boxShadow:
                "0 8px 28px rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              transition:
                "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
            }}
          >
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: "27px",
                height: "27px",
                borderRadius: "50%",
                background: "#ff3b35",
                color: "#fff",
                fontSize: "15px",
                fontWeight: 900,
                lineHeight: 1,
                boxShadow:
                  "0 4px 12px rgba(255,59,53,0.35)",
              }}
            >
              ←
            </span>

            <span>Back to Skycon Infra</span>
          </Link>

          {/* =================================================
              HERO CONTENT
          ================================================= */}

          <div
            className={styles.heroGrid}
            style={{
              alignItems: "center",
              gap: "clamp(35px, 6vw, 85px)",
            }}
          >
            {/* =================================================
                LEFT
            ================================================= */}

            <div className={styles.heroHeadingBlock}>
              <span className={styles.eyebrow}>
                03 — OUR WORK
              </span>

              <h1>
                Buildings restored.
                <br />
                <span>Problems solved.</span>
              </h1>

              <p
                style={{
                  maxWidth: "500px",
                  marginTop: "18px",
                  marginBottom: 0,
                  color:
                    "rgba(255,255,255,0.72)",
                  fontSize: "13px",
                  lineHeight: 1.65,
                }}
              >
                Practical repair, rehabilitation and
                restoration work focused on extending
                the life of existing buildings.
              </p>
            </div>

            {/* =================================================
                RIGHT — KEY WORK AREAS
            ================================================= */}

            <div
              className={styles.heroAside}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "11px",
                maxWidth: "390px",
                width: "100%",
              }}
            >
              <div
                style={{
                  marginBottom: "2px",
                  color:
                    "rgba(255,255,255,0.56)",
                  fontSize: "9px",
                  fontWeight: 900,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                What we handle
              </div>

              {/* Structural */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "13px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  border:
                    "1px solid rgba(255,255,255,0.13)",
                  background:
                    "rgba(3,31,50,0.54)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter:
                    "blur(10px)",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "9px",
                    background:
                      "rgba(255,59,53,0.13)",
                    border:
                      "1px solid rgba(255,59,53,0.35)",
                    color: "#ff514a",
                    fontSize: "10px",
                    fontWeight: 900,
                  }}
                >
                  01
                </span>

                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#fff",
                      fontSize: "12px",
                      marginBottom: "3px",
                    }}
                  >
                    Structural Repair
                  </strong>

                  <span
                    style={{
                      color:
                        "rgba(255,255,255,0.60)",
                      fontSize: "10px",
                    }}
                  >
                    RCC • cracks • strengthening
                  </span>
                </div>
              </div>

              {/* Waterproofing */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "13px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  border:
                    "1px solid rgba(255,255,255,0.13)",
                  background:
                    "rgba(3,31,50,0.54)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter:
                    "blur(10px)",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "9px",
                    background:
                      "rgba(255,59,53,0.13)",
                    border:
                      "1px solid rgba(255,59,53,0.35)",
                    color: "#ff514a",
                    fontSize: "10px",
                    fontWeight: 900,
                  }}
                >
                  02
                </span>

                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#fff",
                      fontSize: "12px",
                      marginBottom: "3px",
                    }}
                  >
                    Waterproofing
                  </strong>

                  <span
                    style={{
                      color:
                        "rgba(255,255,255,0.60)",
                      fontSize: "10px",
                    }}
                  >
                    Terraces • exposed areas
                  </span>
                </div>
              </div>

              {/* Painting */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "13px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  border:
                    "1px solid rgba(255,255,255,0.13)",
                  background:
                    "rgba(3,31,50,0.54)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter:
                    "blur(10px)",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "9px",
                    background:
                      "rgba(255,59,53,0.13)",
                    border:
                      "1px solid rgba(255,59,53,0.35)",
                    color: "#ff514a",
                    fontSize: "10px",
                    fontWeight: 900,
                  }}
                >
                  03
                </span>

                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#fff",
                      fontSize: "12px",
                      marginBottom: "3px",
                    }}
                  >
                    Painting & Restoration
                  </strong>

                  <span
                    style={{
                      color:
                        "rgba(255,255,255,0.60)",
                      fontSize: "10px",
                    }}
                  >
                    Repair • finish • protect
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              STATS
          ================================================= */}

          <div
            className={styles.stats}
            style={{
              marginTop: "34px",
            }}
          >
            <div>
              <strong>25+</strong>
              <span>Completed projects</span>
            </div>

            <div>
              <strong>7</strong>
              <span>Core categories</span>
            </div>

            <div>
              <strong>Maharashtra</strong>
              <span>Primary region</span>
            </div>

            <div>
              <strong>360°</strong>
              <span>Repair to finish</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WORK / PROJECTS
      ===================================================== */}

      <section className={styles.workSection}>

        {/* LARGE BACKGROUND BRAND WATERMARK */}
        <div className={styles.workBrandWatermark} aria-hidden="true">
          <Image
            src="/images/logo.png"
            alt=""
            fill
            sizes="700px"
          />
        </div>

        <div className={styles.workBrandWord} aria-hidden="true">
          SKYCON
        </div>

        <div className={styles.container}>

          {/* =================================================
              PROJECT INTRO
          ================================================= */}

          <div className={styles.workIntro}>

            <div className={styles.brandSignature}>
              <span className={styles.brandSignatureDot} />
              <span>SKYCON INFRA</span>
              <i />
              <span>PROJECT ARCHIVE</span>
            </div>

            <div className={styles.workEyebrow}>
              <span
                className={styles.workEyebrowLine}
              />

              <span>
                03 — PROJECT SHOWCASE
              </span>
            </div>

            <h2>
              Explore the work.
              <span>
                See what Skycon Infra delivers.
              </span>
            </h2>

            <p>
              Browse completed projects by work
              category and open any project to view
              the photographs, location and scope of
              work.
            </p>
          </div>

          {/* =================================================
              CATEGORY FILTER
          ================================================= */}

          <div className={styles.categoryBar}>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`${styles.categoryButton} ${
                  activeCategory === category.id
                    ? styles.categoryActive
                    : ""
                }`}
                onClick={() =>
                  setActiveCategory(category.id)
                }
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* =================================================
              PROJECT COUNT
          ================================================= */}

          <div className={styles.projectCount}>
            <span>
              {String(
                filteredProjects.length
              ).padStart(2, "0")}
            </span>

            {activeCategory === "all"
              ? "PROJECTS SHOWN"
              : `${
                  categories.find(
                    (item) =>
                      item.id === activeCategory
                  )?.label ?? "PROJECTS"
                }`}
          </div>

          {/* =================================================
              STRUCTURAL REPAIRS
          ================================================= */}

          {activeCategory === "structural" && (
            <div
              className={
                styles.categoryDescription
              }
            >
              <span
                className={
                  styles.categoryDescriptionLabel
                }
              >
                STRUCTURAL REPAIRS
              </span>

              <h2>
                RCC column, beam and slab repair,
                crack injection and{" "}
                <span>
                  structural strengthening for
                  ageing buildings.
                </span>
              </h2>
            </div>
          )}

          {/* =================================================
              WATERPROOFING
          ================================================= */}

          {activeCategory === "waterproofing" && (
            <div
              className={
                styles.categoryDescription
              }
            >
              <span
                className={
                  styles.categoryDescriptionLabel
                }
              >
                WATERPROOFING
              </span>

              <h2>
                Waterproofing solutions for terraces
                and exposed areas with{" "}
                <span>
                  proper surface preparation, repair
                  and protection.
                </span>
              </h2>

              <ol
                className={
                  styles.categoryDescriptionList
                }
              >
                <li>
                  Remove the existing damaged
                  waterproofing layer, loose plaster,
                  and cracked IPS.
                </li>

                <li>
                  Clean the surface thoroughly and
                  repair all cracks, honeycombs, and
                  damaged areas with a
                  polymer-modified repair mortar.
                </li>

                <li>
                  Ensure the surface has the proper
                  slope (minimum 1:100) towards drain
                  outlets to prevent water stagnation.
                </li>

                <li>
                  Apply a suitable primer if
                  recommended by the waterproofing
                  manufacturer.
                </li>

                <li>
                  Apply two coats of a high-quality
                  elastomeric cementitious
                  waterproofing coating or
                  polyurethane (PU) waterproofing
                  coating, depending on the project
                  requirements.
                </li>
              </ol>
            </div>
          )}

          {/* =================================================
              PAINTING
          ================================================= */}

          {activeCategory === "painting" && (
            <div
              className={
                styles.categoryDescription
              }
            >
              <span
                className={
                  styles.categoryDescriptionLabel
                }
              >
                PAINTING & FINISHING
              </span>

              <h2>
                Full building exterior painting using{" "}
                <span>
                  certified applicator systems and
                  quality weather-resistant finishes.
                </span>
              </h2>
            </div>
          )}

          {/* =================================================
              PLUMBING
          ================================================= */}

          {activeCategory === "plumbing" && (
            <div
              className={
                styles.categoryDescription
              }
            >
              <span
                className={
                  styles.categoryDescriptionLabel
                }
              >
                PLUMBING WORK
              </span>

              <h2>
                Building plumbing and service-line
                work with{" "}
                <span>
                  organised routing, AC line
                  provision and practical terrace
                  pipeline installation.
                </span>
              </h2>
            </div>
          )}

          {/* =================================================
              CIVIL REHABILITATION
          ================================================= */}

          {activeCategory ===
            "civil-rehabilitation" && (
            <div
              className={
                styles.categoryDescription
              }
            >
              <span
                className={
                  styles.categoryDescriptionLabel
                }
              >
                CIVIL REHABILITATION
              </span>

              <h2>
                Civil repair, restoration and finishing
                work for{" "}
                <span>
                  existing buildings and rehabilitated
                  structures.
                </span>
              </h2>
            </div>
          )}

          {/* =================================================
              PIGEON NET
          ================================================= */}

          {activeCategory === "pigeon-net" && (
            <div
              className={
                styles.categoryDescription
              }
            >
              <span
                className={
                  styles.categoryDescriptionLabel
                }
              >
                PIGEON NET
              </span>

              <h2>
                Protective pigeon netting for balconies
                and building openings with{" "}
                <span>
                  secure installation and minimal
                  visual obstruction.
                </span>
              </h2>
            </div>
          )}

          {/* =================================================
              PROJECT GRID
          ================================================= */}

          <div className={styles.projectGrid}>
            {filteredProjects.map(
              (project, index) => (
                <article
                  key={project.id}
                  className={styles.projectCard}
                  onClick={() =>
                    setSelectedProject(project)
                  }
                >
                  <div
                    className={styles.imageWrap}
                  >
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      sizes="
                        (max-width: 600px) 100vw,
                        (max-width: 900px) 50vw,
                        (max-width: 1200px) 33vw,
                        25vw
                      "
                      className={
                        styles.projectImage
                      }
                    />

                    {/* SUBTLE SKYCON BRAND STAMP */}
                    <div className={styles.projectBrandStamp} aria-hidden="true">
                      <Image
                        src="/images/logo.png"
                        alt=""
                        width={58}
                        height={58}
                      />
                      <span>SKYCON INFRA</span>
                    </div>

                    <div
                      className={
                        styles.imageShade
                      }
                    />

                    <div
                      className={
                        styles.projectNumber
                      }
                    >
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </div>

                    <div
                      className={
                        styles.viewProject
                      }
                    >
                      <span>
                        VIEW PROJECT
                      </span>

                      <strong>↗</strong>
                    </div>

                    <div
                      className={
                        styles.projectCategory
                      }
                    >
                      {project.categoryLabel}
                    </div>
                  </div>

                  <div
                    className={
                      styles.projectInfo
                    }
                  >
                    <div>
                      <span>
                        {project.location}
                      </span>

                      <h2>
                        {project.title}
                      </h2>
                    </div>

                    <div
                      className={
                        styles.projectArrow
                      }
                    >
                      →
                    </div>
                  </div>
                </article>
              )
            )}
          </div>

          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {filteredProjects.length === 0 && (
            <div
              className={styles.emptyState}
            >
              <span>
                No projects found in this
                category.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          PROJECT MODAL
      ===================================================== */}

      {selectedProject && (
        <div
          className={styles.projectModal}
          onClick={() =>
            setSelectedProject(null)
          }
        >
          <div
            className={
              styles.projectModalContent
            }
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <button
              type="button"
              className={
                styles.closeButton
              }
              onClick={() =>
                setSelectedProject(null)
              }
              aria-label="Close project"
            >
              ×
            </button>

            {/* Modal Header */}
            <div
              className={styles.modalHeader}
            >
              <div>
                <span>
                  {selectedProject.categoryLabel}
                </span>

                <h2>
                  {selectedProject.title}
                </h2>

                <p>
                  {selectedProject.location}
                </p>
              </div>

              <div
                className={styles.modalMeta}
              >
                {selectedProject.configuration && (
                  <div>
                    <small>
                      CONFIGURATION
                    </small>

                    <strong>
                      {
                        selectedProject.configuration
                      }
                    </strong>
                  </div>
                )}

                {selectedProject.duration && (
                  <div>
                    <small>
                      DURATION
                    </small>

                    <strong>
                      {selectedProject.duration}
                    </strong>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery */}
            <div className={styles.gallery}>
              {selectedProject.images.map(
                (image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={
                      styles.galleryItem
                    }
                    onClick={() =>
                      setSelectedImage(image)
                    }
                  >
                    <Image
                      src={image}
                      alt={`${selectedProject.title} project image ${
                        index + 1
                      }`}
                      fill
                      sizes="
                        (max-width: 700px) 100vw,
                        50vw
                      "
                      className={
                        styles.galleryImage
                      }
                    />

                    <span>
                      VIEW ↗
                    </span>
                  </button>
                )
              )}
            </div>

            {/* Scope */}
            {selectedProject.scope && (
              <div className={styles.scope}>
                <span>
                  SCOPE OF WORK
                </span>

                <p>
                  {selectedProject.scope}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================
          FULL IMAGE MODAL
      ===================================================== */}

      {selectedImage && (
        <div
          className={styles.imageModal}
          onClick={() =>
            setSelectedImage(null)
          }
        >
          <button
            type="button"
            className={styles.imageClose}
            onClick={() =>
              setSelectedImage(null)
            }
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className={
              styles.fullImageWrap
            }
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <Image
              src={selectedImage}
              alt="Project photograph"
              fill
              sizes="95vw"
              className={styles.fullImage}
            />
          </div>
        </div>
      )}
    </main>
  );
}