const asset = (p) => `${process.env.PUBLIC_URL}/${p}`;

export const PROFILE = {
  name: "Neil Kent",
  subtitle: ["Computer Engineering", "Software", "Cloud", "WebXR"],
  school: "The University of Texas at Dallas",
  resume: asset("resume.pdf"),
  portrait: "",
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
    tagline: "Flagship · Digital twin",
    built:
      "[Draft copy] Describe what you personally built for HydroTwin: the interface, data pipeline, simulation, and how it all connects.",
    stack: ["React", "Three.js", "WebXR", "AWS"],
    image: asset("assets/hydrotwin.jpg"),
    video: "",
    demo: "",
    source: "",
    draft: true,
    layout: "hero",
  },
  {
    id: "chatbot",
    code: "P/02",
    title: "AWS University Course Chatbot",
    tagline: "Cloud · Conversational AI",
    built:
      "[Draft copy] What you built: the AWS architecture, the bot logic, and how students query course information.",
    stack: ["AWS Lambda", "Amazon Lex", "DynamoDB", "Python"],
    image: asset("assets/chatbot.jpg"),
    video: "",
    demo: "",
    source: "",
    draft: true,
    layout: "compact",
  },
  {
    id: "marketplace",
    code: "P/03",
    title: "Student Marketplace",
    tagline: "Full-stack · Web",
    built:
      "[Draft copy] What you built: listings, accounts, messaging, and how students buy and sell on campus.",
    stack: ["React", "Node.js", "MongoDB", "REST"],
    image: asset("assets/marketplace.jpg"),
    video: "",
    demo: "",
    source: "",
    draft: true,
    layout: "compact",
  },
  {
    id: "alu",
    code: "P/04",
    title: "ALU Design",
    tagline: "Digital systems · Hardware",
    built:
      "[Draft copy, materials pending] Describe the ALU: bit width, supported operations, how you designed, simulated, and verified it.",
    stack: ["Verilog", "Logic Design", "Simulation"],
    image: asset("assets/alu.jpg"),
    video: "",
    demo: "",
    source: "",
    draft: true,
    layout: "wide",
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
