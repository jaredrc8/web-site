/* ==========================================================================
   SITE CONTENT
   Edit this file to change everything on the site. Pages are generated from
   these objects, so you never need to touch the HTML to add a project or trip.

   Images: put files in /images (e.g. images/projects/rover/cover.jpg) and
   reference them by path. Any missing image falls back to a grey placeholder.
   Text fields accept simple inline HTML such as <strong> or <a href="">.
   ========================================================================== */

const SITE = {
  name: "Jared Crebo",
  role: "Mechanical Engineer",
  email: "you@example.com",
  resume: "resume.pdf",                       // drop your resume in the root folder
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
    { label: "GitHub",   url: "https://github.com/your-username" },
  ],
};

/* --------------------------------------------------------------------------
   PROJECTS
   id        → used in the URL: project.html?id=<id>
   steps     → the workflow shown on the project page, start to finish.
               2–4 steps show as one row; 5–8 steps wrap into two rows.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "autonomous-rover",
    title: "Autonomous Survey Rover",
    affiliation: "University Capstone",
    date: "2025",
    cover: "images/placeholder.svg",
    summary:
      "A four-wheel rover that maps outdoor terrain using LiDAR and plans its own path between GPS waypoints.",
    overview:
      "Led a team of five to design, build and test a rover capable of autonomously surveying a 1-acre site. I owned the chassis design, suspension analysis and the integration of the sensor mast.",
    tags: ["SolidWorks", "FEA", "ROS 2", "Rapid Prototyping"],
    links: [{ label: "Final Report (PDF)", url: "#" }],
    steps: [
      {
        title: "Requirements & Concepts",
        text: "Translated the sponsor's needs into measurable requirements, then scored six drivetrain concepts in a weighted decision matrix.",
        image: "images/placeholder.svg",
      },
      {
        title: "CAD & Analysis",
        text: "Modelled the full assembly in SolidWorks and ran FEA on the chassis under a 3g drop load, cutting frame mass by 22%.",
        image: "images/placeholder.svg",
      },
      {
        title: "Fabrication",
        text: "Machined aluminium plates, TIG-welded the frame and 3D-printed the sensor housings in PETG.",
        image: "images/placeholder.svg",
      },
      {
        title: "Testing & Results",
        text: "Completed 14 field runs with a mean waypoint error of 0.3 m, beating the 0.5 m target.",
        image: "images/placeholder.svg",
      },
    ],
  },
  {
    id: "heat-exchanger-rig",
    title: "Heat Exchanger Test Rig",
    affiliation: "Internship — Company Name",
    date: "Summer 2024",
    cover: "images/placeholder.svg",
    summary:
      "A bench-top rig for validating the thermal performance of compact plate heat exchangers.",
    overview:
      "Designed and commissioned a test rig to replace an outsourced validation process, reducing test turnaround from three weeks to two days.",
    tags: ["Thermodynamics", "LabVIEW", "P&ID", "Instrumentation"],
    links: [],
    steps: [
      {
        title: "Problem Definition",
        text: "Mapped the existing outsourced workflow and defined the flow, temperature and accuracy ranges the rig needed to cover.",
        image: "images/placeholder.svg",
      },
      {
        title: "System Design",
        text: "Drew the P&ID, sized pumps and heaters, and selected thermocouples and flow meters to hit ±2% uncertainty.",
        image: "images/placeholder.svg",
      },
      {
        title: "Build & Commissioning",
        text: "Assembled the rig with the shop team and wrote a LabVIEW DAQ program for live logging and safety interlocks.",
        image: "images/placeholder.svg",
      },
      {
        title: "Validation",
        text: "Matched vendor data within 3% across 40 test points; the rig is now used for all incoming units.",
        image: "images/placeholder.svg",
      },
    ],
  },
  {
    id: "carbon-bike-frame",
    title: "Carbon Fibre Bike Frame",
    affiliation: "Personal Project",
    date: "2023",
    cover: "images/placeholder.svg",
    summary:
      "A hand-laid carbon fibre road frame built from tube-to-tube lugs in a home workshop.",
    overview:
      "Taught myself composite layup to build a road bike frame from scratch, from geometry design to the first 1,000 km.",
    tags: ["Composites", "Fixture Design", "Fusion 360"],
    links: [],
    steps: [
      {
        title: "Geometry",
        text: "Designed frame geometry around my fit measurements and modelled the tube set in Fusion 360.",
        image: "images/placeholder.svg",
      },
      {
        title: "Jig & Tooling",
        text: "Built an adjustable aluminium extrusion jig to hold tubes at the correct angles during bonding.",
        image: "images/placeholder.svg",
      },
      {
        title: "Layup",
        text: "Wrapped joints with unidirectional and woven prepreg, then vacuum-bagged and cured each junction.",
        image: "images/placeholder.svg",
      },
      {
        title: "Finishing",
        text: "Sanded, clear-coated and faced the bottom bracket and head tube for a precise fit.",
        image: "images/placeholder.svg",
      },
      {
        title: "Ride Testing",
        text: "Static load tested the frame to 1.5× rider weight, then logged over 1,000 km without issue.",
        image: "images/placeholder.svg",
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   TRAVELS
   id      → used in the URL: trip.html?id=<id>
   content → a list of blocks rendered top to bottom, like a blog post:
     { type: "text",    text: "..." }
     { type: "heading", text: "..." }
     { type: "image",   src: "...", caption: "...", wide: true }   // wide is optional
     { type: "gallery", images: [{ src, caption }, ...] }           // 2 or 3 photos side by side
     { type: "quote",   text: "..." }
   -------------------------------------------------------------------------- */
const TRAVELS = [
  {
    id: "iceland",
    title: "Iceland's Ring Road",
    location: "Iceland",
    date: "June 2025",
    cover: "images/placeholder.svg",
    summary:
      "Ten days, 1,300 kilometres and very little darkness driving the full loop around the island.",
    content: [
      { type: "text", text: "We landed in Keflavík just after midnight, and the sun was still hanging above the horizon. That set the tone for the whole trip — days that simply never ended." },
      { type: "heading", text: "The South Coast" },
      { type: "text", text: "The first three days took us past Seljalandsfoss, the black sand at Reynisfjara and the glacier lagoon at Jökulsárlón. Every stop felt like it should have been the highlight." },
      { type: "image", src: "images/placeholder.svg", caption: "Jökulsárlón at 11 pm.", wide: true },
      { type: "text", text: "Write as much or as little as you like between photos. Paragraphs flow naturally and the page simply grows as you add more blocks." },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "Seljalandsfoss" },
        { src: "images/placeholder.svg", caption: "Reynisfjara" },
      ] },
      { type: "heading", text: "The East Fjords" },
      { type: "text", text: "Quieter roads, tiny fishing villages and fog that rolled in off the water every afternoon." },
      { type: "quote", text: "If you don't like the weather in Iceland, wait five minutes." },
      { type: "gallery", images: [
        { src: "images/placeholder.svg" },
        { src: "images/placeholder.svg" },
        { src: "images/placeholder.svg" },
      ] },
    ],
  },
  {
    id: "japan",
    title: "Kyoto & Osaka",
    location: "Japan",
    date: "March 2024",
    cover: "images/placeholder.svg",
    summary:
      "Temples at sunrise, cherry blossoms and far too much street food across two weeks in Kansai.",
    content: [
      { type: "text", text: "We timed the trip for cherry blossom season, which meant crowds — but also meant waking up at 5 am to have Fushimi Inari almost to ourselves." },
      { type: "image", src: "images/placeholder.svg", caption: "Fushimi Inari before the crowds." },
      { type: "heading", text: "Osaka After Dark" },
      { type: "text", text: "Dotonbori at night is sensory overload in the best way. Takoyaki, okonomiyaki and kushikatsu, repeated nightly." },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "Dotonbori" },
        { src: "images/placeholder.svg", caption: "Kuromon Market" },
      ] },
    ],
  },
];
