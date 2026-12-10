const asset = (p) => `${process.env.PUBLIC_URL}/${p}`;

export const PROFILE = {
  name: "Neil Kent",
  subtitle: ["Computer Engineering", "Software", "Cloud"],
  school: "The University of Texas at Dallas",
  resume: asset("resume.pdf"),
  portrait: "https://customer-assets-4nw71qhi.emergentagent.net/job_nk-arc--9eioq8r9/artifacts/cbc3d45c7301fb01_677C96A5-991B-4B54-80A8-791CE7050964_4_5005_c.jpeg",
  instagram: "https://www.instagram.com/neil.dabomb/",
  instagramHandle: "@neil.dabomb",
  linkedin: "",
  email: "",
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
      org: "The University of Texas at Dallas",
      when: "[Start year] — [Expected graduation]",
      notes: ["[Relevant coursework]", "[Honors / GPA, optional]"],
    },
  ],
  experience: [
    {
      title: "[Role title]",
      org: "[Organization]",
      when: "[Month Year] — [Month Year]",
      notes: ["[What you built or shipped]", "[Impact or result]"],
    },
    {
      title: "[Role title]",
      org: "[Organization / Lab / Club]",
      when: "[Month Year] — [Month Year]",
      notes: ["[What you built or shipped]"],
    },
  ],
  skills: [
    { group: "Languages", items: ["[Python]", "[JavaScript]", "[C / C++]", "[Verilog]"] },
    { group: "Cloud", items: ["[AWS Lambda]", "[S3]", "[DynamoDB]"] },
    { group: "Web / XR", items: ["[React]", "[Three.js]", "[WebXR]"] },
    { group: "Hardware", items: ["[Digital logic]", "[FPGA]", "[Circuit analysis]"] },
  ],
};

export const GALLERY = [
  { src: asset("assets/hydrotwin.jpg"), caption: "HydroTwin — placeholder screenshot", span: "big" },
  { src: asset("assets/redfins.jpg"), caption: "Placeholder photo — hardware" },
  { src: asset("assets/breadboard.jpg"), caption: "Placeholder photo — prototyping" },
  { src: asset("assets/hydrotwin-2.jpg"), caption: "HydroTwin — placeholder screenshot", span: "tall" },
  { src: asset("assets/webxr.jpg"), caption: "Placeholder photo — immersive web" },
  { src: asset("assets/breadboard-2.jpg"), caption: "Placeholder photo — wiring", span: "wide" },
  { src: asset("assets/redcrack.jpg"), caption: "Placeholder photo — texture study" },
];

export const MARQUEE = ["Software Engineering", "AWS", "WebXR", "Digital Systems", "UT Dallas", "Computer Engineering"];
