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
  email: "jared.crebo@ucalgary.ca",
  resume: "JaredCrebo_Resume.pdf",            // file in the root folder
  headshot: "images/headshot-web.jpg",            // add your photo here; grey placeholder until then
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/jaredcrebo/" },
    { label: "GitHub",   url: "https://github.com/jaredrc8" },
  ],
};

/* --------------------------------------------------------------------------
   PROJECTS
   id        → used in the URL: project.html?id=<id>
   steps     → the workflow shown on the project page, start to finish.
               2–4 steps show as one row; 5–8 steps wrap into two rows.
               Each step has one photo (image: "...") or up to three (images: [{ src, caption }, ...]).
               With three, the first is shown large above the other two, which are portrait.
               Add full: "..." to open a different (wider) version when clicked.
               Add fit: "contain" to show a diagram whole instead of cropping it.
               Add portrait: true to a project whose single images are all tall (3:4).
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "hypersonic-cfd-solver",
    title: "Hypersonic CFD Solver Development",
    affiliation: "M.Sc. Research, University of Calgary",
    date: "Sep 2025 – Present",
    cover: "images/cfsm/cover.svg",
    summary:
      "New physics and boundary conditions for a finite element solver that simulates nonequilibrium hypersonic flows.",
    overview:
      "My master's research extends a finite element CFD solver written in Fortran. The work covers ionizing flow chemistry, multi-temperature nonequilibrium models, weakly enforced Dirichlet boundary conditions, and fluid-structure interaction (FSI).",
    tags: ["Fortran", "Finite Element Method", "Hypersonics", "Thermochemistry", "FSI"],
    links: [],
    portrait: true,
    steps: [
      {
        title: "Ionization Chemistry",
        text: "Implementing ionization chemistry for high-temperature air, from dissociation and Zeldovich exchange to associative and electron impact ionization.",
        images: [
          { src: "images/cfsm/ionization-chemistry.svg", caption: "Reaction pathway from air molecules to ions and free electrons", fit: "contain" },
        ],
      },
      {
        title: "Thermal Nonequilibrium",
        text: "Implemented multi-temperature models, since a molecule's energy modes do not all reach equilibrium at the same rate in hypersonic flow.",
        images: [
          { src: "images/cfsm/energy-modes.svg", caption: "Energy modes of a diatomic molecule", fit: "contain" },
        ],
      },
      {
        title: "Wall Boundary Conditions",
        text: "Added weakly enforced Dirichlet boundary conditions to accurately predict heat flux and skin friction on coarse boundary meshes.",
        images: [
          { src: "images/cfsm/boundary-layer.svg", caption: "Structure of a laminar hypersonic boundary layer (concept, not to scale)", fit: "contain" },
        ],
      },
      {
        title: "Fluid-Structure Interaction (FSI)",
        text: "Benchmarking a hypersonic FSI framework that couples structural Kirchhoff-Love shells to the finite element flow solver.",
        images: [
          { src: "images/cfsm/fsi-concept.svg", caption: "Concept: a shock wave striking a flexible panel and making it oscillate (not to scale)", fit: "contain" },
        ],
      },
    ],
  },
  {
    id: "rocket-nozzle",
    title: "Rocket Nozzle Design & Fluid-Thermal-Structural Interaction",
    affiliation: "Western Canada Aerospace Initiative (WCAN)",
    date: "Dec 2025 – Dec 2026",
    cover: "images/nozzle/cover.jpg",
    summary:
      "A 6.2 kN liquid rocket nozzle designed by coupling compressible CFD to thermal and structural FEA.",
    overview:
      "Designed the nozzle and housing for a 6.2 kN liquid rocket engine. I predicted the heat flux with compressible CFD, then carried those loads into thermal and structural FEA, iterating to a factor of safety of 2.7 for a 6 s static fire.",
    tags: ["SolidWorks", "Pointwise", "OpenFOAM", "Femap", "Thermal FEA", "Structural FEA"],
    links: [],
    steps: [
      {
        title: "Geometry Design",
        text: "Modelled the nozzle and housing in SolidWorks, then refined the design as each round of analysis came back.",
        image: "images/nozzle/cad-section.jpg",
        fit: "contain",
      },
      {
        title: "Compressible CFD",
        text: "Built an axisymmetric structured mesh in Pointwise (y+ < 1) and ran rhoCentralFoam with k–ω SST at 6.2 MPa and 3223 K inlet conditions to predict heat flux.",
        images: [
          { src: "images/nozzle/cfd-mesh.jpg", caption: "Axisymmetric structured mesh", fit: "contain" },
          { src: "images/nozzle/cfd-mach.jpg", caption: "Mach number from compressible CFD", fit: "contain" },
        ],
      },
      {
        title: "Transient Thermal FEA",
        text: "Mapped the CFD heat flux onto a transient heat transfer model in Femap to simulate the 6 s hot fire, with convection and radiation on the outer surfaces.",
        images: [
          { src: "images/nozzle/thermal-fea.jpg", caption: "Nozzle and housing temperature [K]", fit: "contain" },
        ],
      },
      {
        title: "Static Structural FEA",
        text: "Combined the CFD pressure with the temperatures at 6 s to find the stress in the nozzle. The final design reached a factor of safety of 2.7.",
        images: [
          { src: "images/nozzle/structural-fea.jpg", caption: "Maximum principal stress [Pa]", fit: "contain" },
        ],
      },
    ],
  },
  {
    id: "uav-aerodynamics-capstone",
    title: "UAV Aerodynamic Database & Flight Model",
    affiliation: "Capstone, University of Calgary",
    date: "Sep 2023 – Apr 2024",
    cover: "images/capstone/field-uav.jpg",
    summary:
      "A CFD-built aerodynamic database for a 3 m span UAV, checked against autonomous flight data.",
    overview:
      "Built an aerodynamic derivative database for a 3 m span fixed-wing UAV from CFD, then used it to drive a 6-degree-of-freedom (6-DoF) flight model validated against real flight telemetry. Placed 3rd in the University of Calgary's 2024 Mechanical Engineering Design Competition.",
    tags: ["SolidWorks", "Pointwise", "OpenFOAM", "MATLAB & Simulink", "ArduPilot", "Flight Testing"],
    links: [],
    steps: [
      {
        title: "Geometry Design",
        text: "Started from a 3D scan of the UAV and built SolidWorks models with the control surfaces deflected for roll, yaw and pitch.",
        images: [
          { src: "images/capstone/scan.jpg", caption: "3D scan of the UAV", fit: "contain" },
          { src: "images/capstone/cad.jpg", caption: "SolidWorks model", fit: "contain" },
        ],
      },
      {
        title: "Incompressible CFD",
        text: "Ran 14 simpleFoam simulations on 5 Pointwise meshes with Spalart–Allmaras, covering cruise, roll, yaw and pitch, and verified grid convergence.",
        images: [
          { src: "images/capstone/cfd-mesh.jpg", caption: "Pointwise mesh around the UAV", fit: "contain" },
          { src: "images/capstone/streamlines.jpg", caption: "Streamlines from CFD", fit: "contain" },
        ],
      },
      {
        title: "Dynamic Flight Model",
        text: "Fed the aerodynamic coefficients and control derivatives into a 6-DoF Simulink model with its own control system, then compared its response with flight data.",
        images: [
          { src: "images/capstone/simulink-model.jpg", caption: "Control system and 6-DoF flight model in Simulink", fit: "contain" },
          { src: "images/capstone/altitude-comparison.jpg", caption: "Altitude response: flight model vs. flight data", fit: "contain" },
        ],
      },
      {
        title: "Flight Testing",
        text: "Flew the UAV autonomously along a planned waypoint route with ArduPilot, recording the telemetry used to validate the flight model.",
        images: [
          { src: "images/capstone/field-uav.jpg", caption: "UAV ready for its flight test" },
          { src: "images/capstone/field-ground-station-tall.jpg", full: "images/capstone/field-ground-station.jpg", caption: "ArduPilot ground station and radio controller" },
          { src: "images/capstone/field-flight-tall.jpg", full: "images/capstone/field-flight.jpg", caption: "UAV in flight" },
        ],
      },
    ],
  },
  {
    id: "schulich-uav",
    title: "Carbon Fiber UAV: Design, Build, Fly",
    affiliation: "Lead Mechanical Engineer, Schulich UAV",
    date: "Sep 2019 – Sep 2023",
    cover: "images/schulichuav/airdrop.jpg",
    summary:
      "A 3.5 m span carbon fiber UAV designed, built and flown by a 50-student team for AUVSI SUAS 2023.",
    overview:
      "Directed 50 students to design, build and fly a 12.5 kg, 3.5 m span UAV for the AUVSI Student Unmanned Aerial Systems (SUAS) 2023 competition. It flies autonomously, carries a camera gimbal in the nose and airdrops a 2.5 kg payload.",
    tags: ["Team Leadership", "SolidWorks", "XFLR5", "Femap", "Nastran", "Composites", "CNC Machining", "ArduPilot"],
    links: [],
    steps: [
      {
        title: "Aerodynamic & Geometry Design",
        text: "Optimized lift-to-drag in XFLR5 for a 22 m/s cruise and modelled the aircraft in SolidWorks. It proved a 20 km range, beating the 19 km requirement.",
        image: "images/schulichuav/cad.jpg",
        fit: "contain",
      },
      {
        title: "Structural Analysis",
        text: "Built a carbon fiber material model from in-house testing, then validated the wing in Femap and Nastran for cruise, dive and banking turns.",
        image: "images/schulichuav/wing-fea.jpg",
        fit: "contain",
      },
      {
        title: "Composite Manufacturing",
        text: "Made the wings, stabilizer and fuselage by wet layup over CNC-machined molds, cured under vacuum.",
        images: [
          { src: "images/schulichuav/vacuum-bag.jpg", caption: "Carbon fiber fuselage layup under vacuum" },
          { src: "images/schulichuav/wings.jpg", caption: "Carbon fiber wings and stabilizer" },
        ],
      },
      {
        title: "Flight Testing & Competition",
        text: "Flew the UAV with ArduPilot and dropped a payload in mid-flight, then competed at SUAS 2023 in St. Mary's, Maryland.",
        images: [
          { src: "images/schulichuav/taxi.jpg", caption: "UAV taxiing on the runway" },
          { src: "images/schulichuav/airdrop.jpg", caption: "Successful mid-flight payload drop" },
        ],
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
    id: "malaysia-2026",
    title: "Malaysia",
    location: "",                             // optional, shown before the date
    date: "2026",
    cover: "images/placeholder.svg",
    summary: "Exploring family roots in Malaysia.",
    content: [
      { type: "text", text: "Story coming soon." },
      { type: "image", src: "images/placeholder.svg", caption: "", wide: true },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "" },
        { src: "images/placeholder.svg", caption: "" },
      ] },
    ],
  },
  {
    id: "silk-road-2025",
    title: "Silk Road",
    location: "",                             // optional, shown before the date
    date: "2025",
    cover: "images/placeholder.svg",
    summary: "In the footsteps of Marco Polo: Hitchhiking solo from China to Italy on the ancient Silk Road.",
    content: [
      { type: "text", text: "Story coming soon." },
      { type: "image", src: "images/placeholder.svg", caption: "", wide: true },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "" },
        { src: "images/placeholder.svg", caption: "" },
      ] },
    ],
  },
  {
    id: "japan-2024",
    title: "Japan",
    location: "",                             // optional, shown before the date
    date: "2024",
    cover: "images/placeholder.svg",
    summary: "First solo trip abroad, exploring Tokyo, Kyoto and Osaka.",
    content: [
      { type: "text", text: "Story coming soon." },
      { type: "image", src: "images/placeholder.svg", caption: "", wide: true },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "" },
        { src: "images/placeholder.svg", caption: "" },
      ] },
    ],
  },
  {
    id: "south-america-2023",
    title: "South America",
    location: "",                             // optional, shown before the date
    date: "2023",
    cover: "images/placeholder.svg",
    summary: "Across the Andes and Amazon: Ecuador, Peru, Bolivia, Chile, Argentina, Brazil.",
    content: [
      { type: "text", text: "Story coming soon." },
      { type: "image", src: "images/placeholder.svg", caption: "", wide: true },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "" },
        { src: "images/placeholder.svg", caption: "" },
      ] },
    ],
  },
  {
    id: "europe-2022",
    title: "Europe",
    location: "",                             // optional, shown before the date
    date: "2022",
    cover: "images/placeholder.svg",
    summary: "Iron Maiden concert in Berlin, then Amsterdam, Paris, and London.",
    content: [
      { type: "text", text: "Story coming soon." },
      { type: "image", src: "images/placeholder.svg", caption: "", wide: true },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "" },
        { src: "images/placeholder.svg", caption: "" },
      ] },
    ],
  },
];
