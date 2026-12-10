const asset = (p) => `${process.env.PUBLIC_URL}/${p}`;

export const PROFILE = {
  name: "Neil Kent",
  subtitle: ["Computer Engineering", "Software", "Cloud"],
  school: "The University of Texas at Dallas",
  resume: "https://customer-assets-4nw71qhi.emergentagent.net/job_nk-arc--9eioq8r9/artifacts/4d5bae406589252d_Neil_kent_Resume.pdf",
  portrait: "https://customer-assets-4nw71qhi.emergentagent.net/job_nk-arc--9eioq8r9/artifacts/cbc3d45c7301fb01_677C96A5-991B-4B54-80A8-791CE7050964_4_5005_c.jpeg",
  instagram: "https://www.instagram.com/neil.dabomb/",
  instagramHandle: "@neil.dabomb",
  linkedin: "",
  email: "kentn360@gmail.com",
  github: "",
};

// Placeholder media/copy flagged with `draft: true` until real assets arrive.
export const PROJECTS = [
  {
    id: "hydrotwin",
    code: "P/01",
    title: "HydroTwin",
    tagline: "River Forecasting & VR Visualization",
    built:
      "Developed interactive visualizations for the Delaware River at Trenton and Mississippi River at St. Paul. Integrated satellite imagery, 3D terrain, watershed and geology views, animated snowfall, and environmental data charts. Added live river and weather outlooks, station comparisons, and forecast accuracy dashboards. Improved rendering efficiency through river-line batching and adjustable graphics settings.",
    stack: ["JavaScript", "Three.js", "WebXR", "MapLibre", "NOAA/NWS APIs", "USGS data"],
    image: asset("assets/hydrotwin.jpg"),
    video: "",
    demo: "",
    source: "",
    draft: true,
    layout: "hero",
  },
  {
    id: "signaldesk",
    code: "P/02",
    title: "Signal Desk",
    tagline: "Stock Analysis Dashboard",
    built:
      "I designed Signal Desk to make stock research easier to follow. Users enter a ticker symbol to explore recent price trends, review the company’s financial performance and valuation, and identify key risks in one dashboard. The app also presents bullish and bearish scenarios so users can see what could drive the stock higher or lower and understand the reasoning behind each outlook.",
    stack: [],
    image: asset("assets/signaldesk.jpg"),
    video: "",
    demo: "",
    source: "",
    draft: true,
    layout: "tall",
  },
];

export const INTERESTS = [
  { key: "cloud", label: "Cloud", detail: "AWS architecture, serverless, data pipelines" },
  { key: "xr", label: "Immersive Web", detail: "WebXR, 3D on the web, spatial interfaces" },
  { key: "hw", label: "Hardware", detail: "Digital systems, logic design, embedded" },
  { key: "sw", label: "Software", detail: "Full-stack apps, tooling, clean systems" },
];

export const RESUME = {
  education: [
    {
      title: "B.S. Computer Engineering",
      org: "The University of Texas at Dallas · Richardson, TX",
      when: "Expected 05/2027",
      notes: [],
    },
  ],
  experience: [
    {
      title: "Athlete",
      org: "Nike · Lewisville, US",
      when: "10/2025 — 12/2026",
      notes: [
        "Operated cash register and processed customer transactions efficiently.",
        "Assisted customers with inquiries and provided excellent service.",
        "Collaborated with team members to ensure smooth store operations.",
      ],
    },
    {
      title: "Team Member",
      org: "Chick-fil-A · Lewisville, US",
      when: "09/2023 — 01/2024",
      notes: [
        "Provided excellent customer service and ensured a positive dining experience.",
        "Collaborated with team to meet service goals during peak hours.",
        "Prepared food items following health and safety standards.",
      ],
    },
  ],
  skills: [
    { group: "Technical", items: ["Technical troubleshooting", "Project management", "Performance assessment"] },
    { group: "Team", items: ["Team collaboration", "Sports coaching", "Athletic training"] },
    { group: "Languages", items: ["Spanish — Intermediate (B1)"] },
  ],
};

const UP = "https://customer-assets-4nw71qhi.emergentagent.net/job_nk-arc--9eioq8r9/artifacts/";
export const GALLERY = [
  { src: `${UP}10ea125e938128d0_056C0854-2EA8-4A5D-9079-F12ACB7197D0_1_105_c.jpeg`, caption: "Beach at sunset", span: "big", pos: "50% 45%" },
  { src: `${UP}ca7163877244315b_641CA0C5-445C-4810-A45D-494309757761_1_105_c.jpeg`, caption: "Selfie", span: "tall", pos: "50% 30%" },
  { src: `${UP}e4a62697b23d9007_D63AC244-92F2-4463-AE60-C32568D87D5A_1_105_c.jpeg`, caption: "Times Square, NYC", span: "tall", pos: "50% 55%" },
  { src: `${UP}2e3bb511f6a16b2c_450E6037-77BD-4173-8678-1FB7330CF202_4_5005_c.jpeg`, caption: "Café stop", pos: "40% 35%" },
  { src: PROFILE.portrait, caption: "On the road", pos: "50% 35%" },
  { src: asset("assets/hydrotwin.jpg"), caption: "HydroTwin — placeholder screenshot" },
  { src: asset("assets/hydrotwin-2.jpg"), caption: "HydroTwin — placeholder screenshot" },
];

export const MARQUEE = ["Software Engineering", "AWS", "WebXR", "Digital Systems", "UT Dallas", "Computer Engineering"];
