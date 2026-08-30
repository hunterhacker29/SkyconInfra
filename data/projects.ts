

// data/projects.ts

export type ProjectCategory =
  | "completed"
  | "structural"
  | "waterproofing"
  | "painting"
  | "civil-rehabilitation"
  | "restoration"
  | "plumbing"
  | "pigeon-net";

export type Project = {
  id: string;
  title: string;
  location: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  configuration?: string;
  duration?: string;
  scope?: string;
  images: string[];
};

export const categories: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  {
    id: "all",
    label: "All Work",
  },
  {
    id: "completed",
    label: "Completed Projects",
  },
  {
    id: "painting",
    label: "Exterior Painting",
  },
  {
    id: "restoration",
    label: "Building Restoration",
  },
  {
    id: "structural",
    label: "Structural Repairs",
  },
  {
    id: "waterproofing",
    label: "Waterproofing",
  },
  {
    id: "civil-rehabilitation",
    label: "Civil Rehabilitation",
  },
  {
    id: "plumbing",
    label: "Plumbing Work",
  },
  {
    id: "pigeon-net",
    label: "Pigeon Net",
  },
];

export const projects: Project[] = [
  /* =========================================================
     EXISTING PROJECTS
     ========================================================= */

  // {
  //   id: "nandakumar-chsl",
  //   title: "Nandkumar CHSL",
  //   location: "Vile Parle (E), Mumbai",
  //   categoryLabel: "Building Rehabilitation",
  //   categories: [],
  //   configuration: "G+9",
  //   duration: "Project profile",
  //   scope:
  //     "Building repair and rehabilitation works as documented in the supplied company profile.",
  //   images: [
  //     "/images/work/projects/nandkumar-chsl-01.png",
  //     "/images/work/projects/nandkumar-chsl-02.jpeg",
  //   ],
  // },

  // {
  //   id: "poonam-pragati",
  //   title: "Poonam Pragati",
  //   location: "Andheri (E), Mumbai",
  //   categoryLabel: "Building Rehabilitation",
  //   categories: [],
  //   configuration: "G+7, 3 Wings",
  //   duration: "Project profile",
  //   scope:
  //     "Building rehabilitation and associated repair works as documented in the supplied company profile.",
  //   images: [
  //     "/images/work/projects/poonam-pragati-01-01.jpeg",
  //     "/images/work/projects/poonam-pragati-02-01.jpeg",
  //   ],
  // },

  // {
  //   id: "takshila-30",
  //   title: "Takshila 30",
  //   location: "Andheri (E), Mumbai",
  //   categoryLabel: "Building Rehabilitation",
  //   categories: [],
  //   configuration: "G+3, 2 Wings",
  //   duration: "Project profile",
  //   scope:
  //     "Building repair and rehabilitation works documented in the company profile.",
  //   images: [
  //     "/images/work/projects/takshila-30-01.png",
  //     "/images/work/projects/takshila-30-02.jpeg",
  //   ],
  // },

  // {
  //   id: "takshila-12",
  //   title: "Takshila 12",
  //   location: "Andheri (E), Mumbai",
  //   categoryLabel: "Building Rehabilitation",
  //   categories: [],
  //   configuration: "G+3, 2 Wings",
  //   duration: "Project profile",
  //   scope:
  //     "Building repair and rehabilitation works documented in the company profile.",
  //   images: [
  //     "/images/work/projects/takshila-12-01.png",
  //     "/images/work/projects/takshila-12-02.jpeg",
  //   ],
  // },

  // {
  //   id: "andheri-hill-view",
  //   title: "Andheri Hill View",
  //   location: "Andheri (E), Mumbai",
  //   categoryLabel: "Building Rehabilitation",
  //   categories: [],
  //   configuration: "G+4, 4 Wings",
  //   duration: "Project profile",
  //   scope:
  //     "Building rehabilitation works documented in the supplied project profile.",
  //   images: [
  //     "/images/work/projects/andheri-hill-view-01.png",
  //     "/images/work/projects/andheri-hill-view-02.jpeg",
  //   ],
  // },


  /* =========================================================
   COMPLETED PROJECTS
   IMAGE-ONLY PROJECT CARDS
   ========================================================= */

{
  id: "completed-project-01",
  title: "Tarace Work",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/1.png",
  ],
},
{
  id: "completed-project-02",
  title: "Poonam Pragati, Andheri (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/pp1.png",
    "/images/work/completed/pp2.png",

  ],
},

{
  id: "completed-project-03",
  title: "Bindra Daffodil, Andheri (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/BD1.png",
    "/images/work/completed/BD2.png",

  ],
},

{
  id: "completed-project-04",
  title: "Takshila Bldg. No. 30, Andheri (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/tk301 (1).png",
    "/images/work/completed/tk301 (2).png",

  ],
},


{
  id: "completed-project-05",
  title: "Takshila Bldg. No. 12, Andheri (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/tk12 (1).png",
    "/images/work/completed/tk12 (2).png",

  ],
},

{
  id: "completed-project-06",
  title: "Andheri Hill View, Marol, Andheri (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/painting/AH1.png",
    "/images/work/painting/AH2.png",

  ],
},


{
  id: "completed-project-07",
  title: "Chamunda Heritage, Vile Parle (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/CH (1).png",
    "/images/work/completed/CH (2).png",

  ],
},
// {
//   id: "completed-project-08",
//   title: "Poonam Jewel, Andheri (E)",
//   location: "Mumbai",
//   categoryLabel: "Completed Project",
//   categories: ["completed , "],
//   images: [
//     "/images/work/completed/PJ1 (1).png",
//     "/images/work/completed/PJ1 (2).png",

//   ],
// }

,{
  id: "completed-project-09",
  title: "Shree Bindra Rose CHSL, Andheri (E)",
  location: "Mumbai",
  categoryLabel: "Completed Project",
  categories: ["completed"],
  images: [
    "/images/work/completed/sb (1).png",
    "/images/work/completed/sb (2).png",

  ],
},



  /* =========================================================
     STRUCTURAL REPAIRS
     ONLY THESE 5 CARDS
     ========================================================= */

  {
    id: "structural-repair-01",
    title: "Structural Repair Work — 01",
    location: "Mumbai",
    categoryLabel: "Structural Repairs",
    categories: ["structural"],
    scope:
      "RCC column, beam and slab repair, crack injection and structural strengthening for ageing buildings.",
    images: [
      "/images/work/structural/1.png",
    ],
  },

  {
    id: "structural-repair-02",
    title: "Structural Repair Work — 02",
    location: "Mumbai",
    categoryLabel: "Structural Repairs",
    categories: ["structural"],
    scope:
      "Repair and rehabilitation of deteriorated structural concrete elements with appropriate strengthening and restoration measures.",
    images: [
      "/images/work/structural/2.png",
    ],
  },

  {
    id: "structural-repair-03",
    title: "Structural Repair Work — 03",
    location: "Mumbai",
    categoryLabel: "Structural Repairs",
    categories: ["structural"],
    scope:
      "Concrete surface repair and treatment of damaged structural areas as part of building rehabilitation.",
    images: [
      "/images/work/structural/3.png",
      "/images/work/structural/3-1.png",

    ],
  },

  {
    id: "structural-repair-04",
    title: "Structural Repair Work — 04",
    location: "Mumbai",
    categoryLabel: "Structural Repairs",
    categories: ["structural"],
    scope:
      "Structural restoration work involving repair of existing RCC members and associated building elements.",
    images: [
      "/images/work/structural/4.png",
    ],
  },


  /* =========================================================
     WATERPROOFING
     ONLY THESE 2 CARDS
     ========================================================= */

  {
    id: "waterproofing-work-01",
    title: "Waterproofing Work — 01",
    location: "Mumbai",
    categoryLabel: "Waterproofing",
    categories: ["waterproofing"],
    scope:
      "Removal of damaged waterproofing layers, loose plaster and cracked IPS followed by thorough surface cleaning and preparation.",
    images: [
      "/images/work/waterproofing/waterproofing-01.png",
    ],
  },

  {
    id: "waterproofing-work-02",
    title: "Waterproofing Work — 02",
    location: "Mumbai",
    categoryLabel: "Waterproofing",
    categories: ["waterproofing"],
    scope:
      "Preparation and protection of terrace surfaces including proper drainage slope and application of suitable waterproofing coating systems.",
    images: [
      "/images/work/waterproofing/waterproofing-02.png",
    ],
  },

 /* =========================================================
   EXTERIOR PAINTING
   ALL PAINTING PROJECTS
   ========================================================= */

{
  id: "exterior-painting-01",
  title: "Exterior Painting Work",
  location: "Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Building exterior surface preparation including cleaning, removal of loose and damaged paint, treatment of surface defects and preparation of the facade.",
  images: [
    "/images/work/painting/1.png",
    "/images/work/painting/2.png",
    "/images/work/painting/3.png",
  ],
},

{
  id: "exterior-painting-sai-ashish",
  title: "Sai Ashish CHSL, Mahakali Caves Road, Andheri East",
  location: "Andheri East, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Application of certified exterior painting systems with suitable primers and coating layers to achieve an even and durable building facade finish.",
  images: [
    "/images/work/painting/SA2.png",
    "/images/work/painting/SA1.png",
  ],
},

{
  id: "exterior-painting-sai-ashish2",
  title: "Poonam Jewel, Andheri East",
  location: "Andheri East, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Application of certified exterior painting systems with suitable primers and coating layers to achieve an even and durable building facade finish.",
  images: [
    "/images/work/painting/PJ.png",
    
  ],
},

{
  id: "exterior-painting-takshila-27",
  title: "Takshila 27 CHSL, Andheri East",
  location: "Andheri East, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior painting and finishing works carried out to provide a clean, uniform and durable protective finish to the building facade.",
  images: [
    "/images/work/painting/Tk1.png",
    "/images/work/painting/Tk2.png",
  ],
},

{
  id: "exterior-painting-ghatkopar",
  title: "Ghatkopar Industry 40/41",
  location: "Ghatkopar, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior painting works including surface preparation and application of suitable protective coating systems to improve the appearance and durability of the building.",
  images: [
    "/images/work/painting/gh1.png",
    "/images/work/painting/gh2.png",
  ],
},

{
  id: "exterior-painting-flora",
  title: "Flora CHSL, Khar West",
  location: "Khar West, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Building facade painting and finishing work using suitable exterior coating systems to provide a clean and weather-resistant finish.",
  images: [
    "/images/work/painting/kh1.png",
  ],
},

{
  id: "exterior-painting-anko-darshan",
  title: "Anko Darshan, Kandivali West",
  location: "Kandivali West, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior building painting and finishing work including preparation of existing surfaces and application of protective exterior coatings.",
  images: [
    "/images/work/painting/AD1.png",
  ],
},

{
  id: "exterior-painting-parnakuti",
  title: "Parnakuti, Khar West",
  location: "Khar West, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior painting and facade finishing using suitable coating systems to provide a uniform appearance and protection against normal weather exposure.",
  images: [
    "/images/work/painting/pk1.png",
    "/images/work/painting/pk2.png",
  ],
},

{
  id: "exterior-painting-gauri-shankar",
  title: "Gauri Shankar CHSL, Malad West",
  location: "Malad West, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior painting and finishing work focused on restoring the building facade with a clean, uniform and durable protective coating.",
  images: [
    "/images/work/painting/GS.png",
  ],
},

{
  id: "exterior-painting-sai-goregaon",
  title: "Sai CHSL, Goregaon East",
  location: "Goregaon East, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Building exterior painting and finishing work using suitable exterior coating systems for improved appearance and long-term surface protection.",
  images: [
    "/images/work/painting/GE.png",
  ],
},

{
  id: "exterior-painting-devanshi",
  title: "Devanshi CHSL, Malad West",
  location: "Malad West, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior facade preparation, painting and finishing work using appropriate coating systems to provide a durable and uniform building finish.",
  images: [
    "/images/work/painting/DEV.png",
  ],
},

{
  id: "exterior-painting-galaxy",
  title: "Galaxy Apartment, Andheri East",
  location: "Andheri East, Mumbai",
  categoryLabel: "Exterior Painting",
  categories: ["painting"],
  scope:
    "Exterior painting and finishing works carried out to improve the building facade appearance while providing durable protection from weather exposure.",
  images: [
    "/images/work/painting/GA.png",
  ],
}, /* =========================================================
     PLUMBING WORK
     ONLY THESE 3 CARDS
     ========================================================= */

  {
    id: "plumbing-work-01",
    title: "AC Line Provision",
    location: "Mumbai",
    categoryLabel: "Plumbing Work",
    categories: ["plumbing"],
    scope:
      "errace pipeline installation and routing work carried out to organize building service lines while maintaining clear and practical pipe runs.",
    images: [
      "/images/work/plumbing/1.png",
    ],
  },

  {
    id: "plumbing-work-02",
    title: "Terrace Plumbing Work — 01",
    location: "Mumbai",
    categoryLabel: "Plumbing Work",
    categories: ["plumbing"],
    scope:
      "Terrace plumbing work involving installation and routing of service pipelines across the roof area with proper alignment and site coordination.",
    images: [
      "/images/work/plumbing/2.png",
    ],
  },

  {
    id: "plumbing-work-03",
    title: "Terrace Plumbing Work — 02",
    location: "Mumbai",
    categoryLabel: "Plumbing Work",
    categories: ["plumbing"],
    scope:
      "Provision and installation of dedicated AC line routing along the building exterior, with properly planned pipe alignment and support for building services.",
    images: [
      "/images/work/plumbing/3.png",
    ],
  },

  /* =========================================================
     BUILDING RESTORATION
     ========================================================= */

  {
    id: "nandakumar-chs-restoration",
    title: "Nandkumar CHS",
    location: "Vile Parle East, Mumbai",
    categoryLabel: "Building Restoration",
    categories: ["restoration"],
    scope:
      "Building restoration and rehabilitation work at Nandkumar CHS, Vile Parle East.",
    images: [
      "/images/work/restoration/building-01.jpeg",
    ],
  },

  {
    id: "bindra-orchid-e4-restoration",
    title: "Bindra Orchid E-4",
    location: "Andheri East, Mumbai",
    categoryLabel: "Building Restoration",
    categories: ["restoration"],
    scope:
      "Building restoration and rehabilitation work at Bindra Orchid E-4, Andheri East.",
    images: [
      "/images/work/restoration/building-02.png",
    ],
  },

  // {
  //   id: "takshila-complex-30b-restoration",
  //   title: "Takshila Complex 30B",
  //   location: "Andheri East, Mumbai",
  //   categoryLabel: "Building Restoration",
  //   categories: ["restoration"],
  //   scope:
  //     "Building restoration and rehabilitation work at Takshila Complex 30B, Andheri East.",
  //   images: [
  //     "/images/work/restoration/building-03.png",
  //   ],
  // },

  /* =========================================================
     REMAINING EXISTING PROJECT
     ========================================================= */

  {
    id: "shree-bindra-rose",
    title: "Shree Bindra Rose",
    location: "Mumbai",
    categoryLabel: "Building Rehabilitation",
    categories: ["civil-rehabilitation"],
    scope:
      "Project work documented in the supplied company profile.",
    images: [
      "/images/work/projects/sb (1).png",
      "/images/work/projects/shree-bindra-rose-02.jpeg",
    ],
  },



/* =========================================================
   CIVIL REHABILITATION
   ONLY THESE 3 CARDS
   ========================================================= */

{
  id: "civil-rehabilitation-01",
  title: "Civil Rehabilitation Work — 01",
  location: "Mumbai",
  categoryLabel: "Civil Rehabilitation",
  categories: ["civil-rehabilitation"],
  scope:
    "Civil rehabilitation work involving repair, restoration and finishing of existing building surfaces and damaged civil elements.",
  images: [
    "/images/work/civil/1.png",
  ],
},

{
  id: "civil-rehabilitation-02",
  title: "Civil Rehabilitation Work — 02",
  location: "Mumbai",
  categoryLabel: "Civil Rehabilitation",
  categories: ["civil-rehabilitation"],
  scope:
    "Repair and rehabilitation of existing civil elements with proper surface preparation, restoration and finishing to improve the condition of the building.",
  images: [
    "/images/work/civil/2.png",
  ],
},

{
  id: "civil-rehabilitation-03",
  title: "Civil Rehabilitation Work — 03",
  location: "Mumbai",
  categoryLabel: "Civil Rehabilitation",
  categories: ["civil-rehabilitation"],
  scope:
    "Civil restoration and finishing work carried out on existing building areas as part of overall rehabilitation and maintenance.",
  images: [
    "/images/work/civil/3.png",
  ],
},


  /* =========================================================
   PIGEON NET
   ONLY THESE 2 CARDS
   ========================================================= */

{
  id: "pigeon-net-01",
  title: "Pigeon Net Installation — 01",
  location: "Mumbai",
  categoryLabel: "Pigeon Net",
  categories: ["pigeon-net"],
  scope:
    "Installation of protective pigeon netting across building openings and balcony areas to prevent bird entry while maintaining ventilation and access to the space.",
  images: [
    "/images/work/pigeon-net/1.png",
  ],
},

{
  id: "pigeon-net-02",
  title: "Pigeon Net Installation — 02",
  location: "Mumbai",
  categoryLabel: "Pigeon Net",
  categories: ["pigeon-net"],
  scope:
    "Pigeon net installation for residential building balconies and external openings, with the net securely fixed to the surrounding structure for long-term protection.",
  images: [
    "/images/work/pigeon-net/2.png",
  ],
},
];