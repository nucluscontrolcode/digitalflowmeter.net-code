const fs = require("fs");
const path = require("path");

const BUILD_DIR = path.resolve(__dirname, "..", "build");
const BASE_URL = "https://digitalflowmeter.net";

const homeStaticHtml = `
<main style="max-width:1100px;margin:0 auto;padding:24px;font-family:sans-serif;color:#1e293b;">
  <h1>Digital Flow Meters, Paddle Wheel Sensors &amp; TDS/pH Controllers | Nuclus Control</h1>
  <p>Nuclus Control (Pune, Maharashtra — est. 2009) manufactures, exports, and supplies industrial Digital Flow Meters, Digital Flow Controllers (P282), Flow Indicators (P181), 4-20mA/RS485 Flow Transmitters (P383), Paddle Wheel Flow Sensors (P812 SS316 &amp; PP), Battery-Operated FlowReader, Electromagnetic Flow Meters (EM-500), Conductivity/TDS Controllers (C181), and pH Instruments. Trusted by 5,000+ customers and 50,000+ completed orders including Adani, L'Oréal, Glenmark, Ion Exchange, Britannia, Emcure, and Raymond.</p>
  <h2>Core Industrial Instrumentation Products</h2>
  <ul>
    <li><a href="/products/Digital-Flow-Controller-P282-SS/">DigiFlow P282-SS Digital Flow Controller (Stainless Steel 316)</a></li>
    <li><a href="/products/Digital-Flow-Controller-P282-PP/">DigiFlow P282-PP Digital Flow Controller (Polypropylene)</a></li>
    <li><a href="/products/Digital-Flow-Indicator-P181-SS/">DigiFlow P181-SS Digital Flow Indicator (SS316)</a></li>
    <li><a href="/products/Digital-Flow-Indicator-P181-PP/">DigiFlow P181-PP Digital Flow Indicator (PP)</a></li>
    <li><a href="/products/Digital-Flow-Transmitter-P383-SS/">DigiFlow P383-SS Digital Flow Transmitter (4-20mA / RS485 MODBUS)</a></li>
    <li><a href="/products/Paddle-Wheel-Flow-Sensor-Stainless-Steel-316/">P812-SS Paddle Wheel Flow Sensor (SS316)</a></li>
    <li><a href="/products/Paddle-Wheel-Flow-Sensor-Polypropylene/">P812-PP Paddle Wheel Flow Sensor (PP)</a></li>
    <li><a href="/products/Battery-Operated-Digital-Flow-Meter/">FlowReader Battery-Operated Digital Flow Meter</a></li>
    <li><a href="/products/Conductivity-TDS-Indicator-C181/">Conductivity &amp; TDS Indicator C181</a></li>
    <li><a href="/products/pH-Indicator-P200/">Digital pH Indicator P200</a> &amp; <a href="/products/pH-Transmitter-P300/">pH Transmitter P300</a></li>
  </ul>
  <h2>Engineering Guides &amp; Blog</h2>
  <ul>
    <li><a href="/blogs/paddle-wheel-vs-electromagnetic-flow-meter/">Paddle Wheel vs. Electromagnetic Flow Meter: Which One Fits Your Plant?</a></li>
    <li><a href="/blogs/tds-controllers-for-water-treatment-plants/">How TDS Controllers Help Maintain Water Quality in Treatment Plants</a></li>
  </ul>
  <p>Contact Nuclus Control, Kharadi, Pune 411014: +91 8530804143 | sales@nucluscontrol.com</p>
</main>
`;

const routes = [
  {
    path: "/products/",
    title: "Industrial Digital Flow Meters, Sensors & Controllers | Nuclus Control",
    description:
      "Explore Nuclus Control's complete lineup of Digital Flow Meters (P181, P282, P383), Paddle Wheel Flow Sensors (P812 SS/PP), Battery-Operated FlowReader, pH & Conductivity/TDS Controllers.",
    h1: "Industrial Digital Flow Meters, Flow Sensors & Controllers",
    highlights: [
      "DigiFlow P181-SS / P181-PP Digital Flow Indicator & Totalizer",
      "DigiFlow P282-SS / P282-PP Digital Flow Controller with Relay Batching",
      "DigiFlow P383-SS / P383-PP Digital Flow Transmitter (4-20mA / RS485 MODBUS)",
      "P812-SS & P812-PP Paddle Wheel Flow Sensors",
      "FlowReader Battery-Operated Digital Flow Meter, C181 Conductivity/TDS, P200/P300 pH",
    ],
  },
  {
    path: "/products/Digital-Flow-Controller-P282-PP/",
    title: "DigiFlow P282-PP Digital Flow Controller (Polypropylene) | Nuclus Control",
    description:
      "Industrial Digital Flow Controller P282-PP with Polypropylene paddle wheel sensor for RO plants, chemical dosing, and batch automation. Panel & Field mount options.",
    h1: "DigiFlow P282-PP Digital Flow Controller (Polypropylene)",
    highlights: [
      "Programmable batching & relay control for solenoid shut-off valves and dosing pumps",
      "Corrosion-resistant Polypropylene (PP) wetted sensor for RO, DM water & mild chemicals",
      "Available in Field Mount and Panel Mount enclosures — MOQ 1 unit, Pune manufacturer",
    ],
  },
  {
    path: "/products/Digital-Flow-Controller-P282-SS/",
    title: "DigiFlow P282-SS Digital Flow Controller (SS316) | Nuclus Control",
    description:
      "Heavy-duty Stainless Steel 316 Digital Flow Controller P282-SS with relay batch control for pharma, food, bottling, and water treatment plants.",
    h1: "DigiFlow P282-SS Digital Flow Controller (Stainless Steel 316)",
    highlights: [
      "Hygienic Stainless Steel 316 inline sensor body with Tri-Clover, Flanged, or Threaded ends",
      "2-line backlit LCD showing Flow Rate + Cumulative/Batch Total with programmable relay auto-stop",
      "Ideal for pharma, bottling, food processing, and high-pressure industrial utilities",
    ],
  },
  {
    path: "/products/Digital-Flow-Indicator-P181-PP/",
    title: "DigiFlow P181-PP Digital Flow Indicator (Polypropylene) | Nuclus Control",
    description:
      "Accurate Digital Flow Indicator & Totalizer P181-PP with Polypropylene sensor for RO systems, DM water, and corrosive chemical lines.",
    h1: "DigiFlow P181-PP Digital Flow Indicator & Totalizer (Polypropylene)",
    highlights: [
      "Displays instantaneous flow rate and cumulative totalized volume on backlit LCD",
      "Non-metallic Polypropylene sensor ideal for RO plants, DM water, and chemical dosing",
      "Panel Mount and Field Mount options built in Pune by Nuclus Control",
    ],
  },
  {
    path: "/products/Digital-Flow-Indicator-P181-SS/",
    title: "DigiFlow P181-SS Digital Flow Indicator (SS316) | Nuclus Control",
    description:
      "Industrial Stainless Steel 316 Digital Flow Indicator & Totalizer P181-SS with Field and Panel mounting options. Manufactured in Pune by Nuclus Control.",
    h1: "DigiFlow P181-SS Digital Flow Indicator & Totalizer (SS316)",
    highlights: [
      "Rugged Stainless Steel 316 paddle wheel sensor for industrial water and utility lines",
      "Available in Panel Mount and Field Mount variants with easy K-factor calibration",
      "Trusted across 50,000+ installations in India since 2009",
    ],
  },
  {
    path: "/products/Digital-Flow-Transmitter-P383-PP/",
    title: "DigiFlow P383-PP Digital Flow Transmitter (4-20mA / RS485) | Nuclus Control",
    description:
      "Industrial Digital Flow Transmitter P383-PP with 4-20mA and RS485 MODBUS output for PLC & SCADA automation on Polypropylene pipelines.",
    h1: "DigiFlow P383-PP Digital Flow Transmitter (4-20mA & RS485 MODBUS)",
    highlights: [
      "Isolated 4-20mA analog output and RS485 MODBUS RTU for PLC, SCADA & telemetry",
      "Polypropylene wetted sensor for RO plants, ETP/WTP skids, and chemical pipelines",
      "Local digital display with Field and Panel mounting options",
    ],
  },
  {
    path: "/products/Digital-Flow-Transmitter-P383-SS/",
    title: "DigiFlow P383-SS Digital Flow Transmitter (SS316, 4-20mA / RS485) | Nuclus Control",
    description:
      "Stainless Steel 316 Digital Flow Transmitter P383-SS with 4-20mA and RS485 MODBUS RTU output for industrial PLC, SCADA, and telemetry.",
    h1: "DigiFlow P383-SS Digital Flow Transmitter (SS316, 4-20mA / RS485)",
    highlights: [
      "Direct PLC/SCADA integration via isolated 4-20mA and RS485 MODBUS RTU",
      "Heavy-duty Stainless Steel 316 body for pharma, bottling, and process plants",
      "Compatible with Nuclus Telemetry Box for remote cloud monitoring",
    ],
  },
  {
    path: "/products/Paddle-Wheel-Flow-Sensor-Polypropylene/",
    title: "P812-PP Paddle Wheel Flow Sensor (Polypropylene) | Nuclus Control",
    description:
      "Corrosion-resistant Polypropylene Paddle Wheel Flow Sensor P812-PP for RO skids, water treatment, and chemical lines. MOQ 1 unit, Pune manufacturer.",
    h1: "P812-PP Paddle Wheel Flow Sensor (Polypropylene)",
    highlights: [
      "Insertion-type paddle wheel flow sensor with Hall-effect pulse output",
      "Polypropylene body resists corrosion in RO, DM water, and chemical dosing pipelines",
      "Direct compatibility with DigiFlow P181, P282, and P383 series",
    ],
  },
  {
    path: "/products/Paddle-Wheel-Flow-Sensor-Stainless-Steel-316/",
    title: "P812-SS Paddle Wheel Flow Sensor (Stainless Steel 316) | Nuclus Control",
    description:
      "Rugged Stainless Steel 316 Paddle Wheel Flow Sensor P812-SS for high-pressure industrial water, pharma, and utility pipelines.",
    h1: "P812-SS Paddle Wheel Flow Sensor (Stainless Steel 316)",
    highlights: [
      "Stainless Steel 316 insertion body with quick-release retention clip",
      "Clean pulse output for flow indicators, batch controllers, and PLC/SCADA transmitters",
      "Engineered and tested in Pune by Nuclus Control since 2009",
    ],
  },
  {
    path: "/products/pH-Indicator-P200/",
    title: "Digital pH Indicator P200 for Water & ETP/STP Plants | Nuclus Control",
    description:
      "Precision Digital pH Indicator P200 for industrial water treatment, pharmaceutical processes, and effluent monitoring. Made in India by Nuclus Control.",
    h1: "Digital pH Indicator P200",
    highlights: [
      "Accurate 0.00 to 14.00 pH digital measurement for WTP, ETP, STP & pharma lines",
      "Simple buffer calibration and clear industrial display",
    ],
  },
  {
    path: "/products/pH-Transmitter-P300/",
    title: "Industrial pH Transmitter P300 (4-20mA Output) | Nuclus Control",
    description:
      "Industrial Digital pH Transmitter P300 with isolated 4-20mA output for automated dosing, PLC/SCADA integration, and water treatment plants.",
    h1: "Industrial pH Transmitter P300 (4-20mA Output)",
    highlights: [
      "Isolated 4-20mA signal output for automated acid/alkali dosing and SCADA logging",
      "Rugged industrial enclosure designed for continuous plant operation",
    ],
  },
  {
    path: "/products/Conductivity-TDS-Indicator-C181/",
    title: "Conductivity / TDS Indicator & Controller C181 | Nuclus Control",
    description:
      "Industrial Digital Conductivity & TDS Indicator C181 for RO plants, DM water systems, and boiler water quality monitoring.",
    h1: "Conductivity & TDS Indicator / Controller C181",
    highlights: [
      "Real-time TDS and Conductivity monitoring for RO permeate, DM water, and boilers",
      "Supports automated relay alarms and dump-valve control to ensure BIS/WHO compliance",
    ],
  },
  {
    path: "/products/Battery-Operated-Digital-Flow-Meter/",
    title: "FlowReader Battery-Operated Digital Flow Meter | Nuclus Control",
    description:
      "Long-life Battery-Operated Digital Flow Meter (FlowReader) for remote borewells, STP/ETP discharge, and no-power industrial sites.",
    h1: "FlowReader Battery-Operated Digital Flow Meter",
    highlights: [
      "Operates without external 24V DC or 230V AC power supply — ideal for remote borewells",
      "Displays live flow rate and non-volatile totalized volume on low-power LCD",
    ],
  },
  {
    path: "/blogs/",
    title: "Flow Measurement & Instrumentation Blog | Nuclus Control",
    description:
      "Engineering guides, comparisons, and tips on Digital Flow Meters, Digital Flow Controllers (P282), Paddle Wheel vs Electromagnetic meters, MODBUS RS485 telemetry, and TDS/pH control.",
    h1: "Nuclus Control Engineering Blog — Flow Meters, Controllers & Telemetry",
    highlights: [
      "Paddle Wheel vs. Electromagnetic Flow Meter: Which One Fits Your Plant?",
      "How TDS Controllers Help Maintain Water Quality in Treatment Plants",
      "Paddle Wheel Flowmeters for Smart Farming & Irrigation in India",
      "How Battery-Operated Flow Meters Improve Water Measurement in Industrial Plants",
    ],
  },
  {
    path: "/blogs/paddle-wheel-vs-electromagnetic-flow-meter/",
    title: "Paddle Wheel vs. Electromagnetic Flow Meter: Which One Fits Your Plant? | Nuclus Control",
    description:
      "Engineering comparison of Paddle Wheel (P-812) vs. Electromagnetic (EM-500) flow meters for Indian industrial plants—fluid compatibility, accuracy, pricing, and MODBUS RS485.",
    ogImage: `${BASE_URL}/images/blogs/paddle-vs-em-flow-meter.webp`,
    ogType: "article",
    h1: "Paddle Wheel vs. Electromagnetic Flow Meter: Which One Fits Your Plant?",
    highlights: [
      "Cutaway comparison of Nuclus P-812 SS Paddle Wheel Sensor vs Nuclus EM-500 Full-Bore Electromagnetic Flow Meter",
      "8-point comparison: fluid types, solids tolerance, pressure drop, accuracy (±0.5% vs ±1.0%), straight pipe, and cost",
      "4-20mA and RS485 MODBUS RTU integration with PLC, SCADA, and Nuclus Telemetry Box",
    ],
  },
  {
    path: "/blogs/tds-controllers-for-water-treatment-plants/",
    title: "How TDS Controllers Help Maintain Water Quality in Treatment Plants | Nuclus Control",
    description:
      "Learn how industrial Conductivity & TDS Controllers optimize RO performance, prevent scaling, and meet BIS/WHO water quality standards.",
    ogType: "article",
    h1: "How TDS Controllers Help Maintain Water Quality in Water Treatment Plants",
    highlights: [
      "Prevent scaling and corrosion in boilers, RO membranes, and industrial pipelines",
      "Maintain BIS/ISO/WHO water quality compliance with Nuclus C181 Conductivity/TDS Controller",
    ],
  },
  {
    path: "/blogs/paddle-wheel-flowmeters-for-smart-farming-in-india/",
    title: "Paddle Wheel Flowmeters for Smart Farming & Irrigation in India | Nuclus Control",
    description:
      "How paddle wheel flowmeters with RS485 communication and relay control improve irrigation efficiency and automated fertigation in India.",
    ogType: "article",
    h1: "Paddle Wheel Flowmeters for Smart Farming & Irrigation in India",
    highlights: [
      "Automate drip irrigation and fertigation schedules with RS485 MODBUS and relay control",
      "Durable Polypropylene and SS316 flow sensors engineered for Indian agricultural conditions",
    ],
  },
  {
    path: "/blogs/how-battery-operated-flow-meters-improve-water-flow-measurement-in-industrial-plants/",
    title: "How Battery-Operated Flow Meters Improve Water Measurement in Industrial Plants | Nuclus Control",
    description:
      "Overcome power dependency and wiring costs at remote borewells and utility lines using Nuclus Control Battery-Operated Digital Flow Meters.",
    ogType: "article",
    h1: "How Battery-Operated Flow Meters Improve Water Flow Measurement in Industrial Plants",
    highlights: [
      "Eliminate power cabling costs at remote borewells, STP/ETP discharge, and utility lines",
      "Accurate flow rate and totalizer readings with Nuclus FlowReader",
    ],
  },
  {
    path: "/blogs/paddle-wheel-flowmeter-for-water-flow-measurement-supplier-in-pune/",
    title: "Paddle Wheel Flowmeter for Water Flow Measurement – Manufacturer in Pune | Nuclus Control",
    description:
      "Looking for a reliable paddle wheel flowmeter manufacturer and supplier in Pune? Compare SS316 and PP sensors from Nuclus Control (est. 2009).",
    ogType: "article",
    h1: "Paddle Wheel Flowmeter for Water Flow Measurement – Manufacturer in Pune",
    highlights: [
      "Direct Pune manufacturer (Kharadi) serving 5,000+ industrial plants since 2009",
      "Available in SS316 and Polypropylene with fast 1-10 day pan-India dispatch",
    ],
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildStaticBody(route) {
  const bullets = (route.highlights || [])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  return `<main style="max-width:1100px;margin:0 auto;padding:24px;font-family:sans-serif;color:#1e293b;">
  <h1>${escapeHtml(route.h1 || route.title)}</h1>
  <p>${escapeHtml(route.description)}</p>
  ${bullets ? `<ul>${bullets}</ul>` : ""}
  <nav aria-label="Nuclus Control Links">
    <a href="/">Home</a> |
    <a href="/products/">All Digital Flow Meters</a> |
    <a href="/blogs/">Engineering Blog</a> |
    <a href="/blogs/paddle-wheel-vs-electromagnetic-flow-meter/">Paddle Wheel vs Electromagnetic Guide</a>
  </nav>
  <p>Nuclus Control (Pune, India — Est. 2009) | +91 8530804143 | sales@nucluscontrol.com</p>
</main>`;
}

function main() {
  const indexPath = path.join(BUILD_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error("build/index.html not found. Run react-scripts build first.");
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexPath, "utf8");

  // Inject static SEO content into root homepage build/index.html
  const homeHtml = baseHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${homeStaticHtml}</div>`
  );
  fs.writeFileSync(indexPath, homeHtml, "utf8");

  for (const route of routes) {
    const normalizedPath = route.path.endsWith("/") ? route.path : `${route.path}/`;
    const url = `${BASE_URL}${normalizedPath}`;
    const safeTitle = escapeHtml(route.title);
    const safeDesc = escapeHtml(route.description);
    const ogType = route.ogType || "website";

    let html = baseHtml
      .replace(/<title>.*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${safeDesc}"/>`
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${url}"/>`
      )
      .replace(
        /<meta property="og:type" content="[^"]*"\s*\/?>/i,
        `<meta property="og:type" content="${ogType}"/>`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${safeTitle}"/>`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${safeDesc}"/>`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${url}"/>`
      )
      .replace(
        '<div id="root"></div>',
        `<div id="root">${buildStaticBody(route)}</div>`
      );

    if (route.ogImage) {
      html = html.replace(
        "</head>",
        `<meta property="og:image" content="${route.ogImage}"/></head>`
      );
    }

    const productMeta = {
      "/products/Battery-Operated-Digital-Flow-Meter/": { sku: "FLOWREADER-BAT", img: "/Floreader3.webp" },
      "/products/Conductivity-TDS-Indicator-C181/": { sku: "C181", img: "/c181.webp" },
      "/products/Digital-Flow-Controller-P282-PP/": { sku: "P282-PP", img: "/p282-PP.webp" },
      "/products/Digital-Flow-Controller-P282-SS/": { sku: "P282-SS", img: "/p282-SS.webp" },
      "/products/Digital-Flow-Indicator-P181-PP/": { sku: "P181-PP", img: "/p181.webp" },
      "/products/Digital-Flow-Indicator-P181-SS/": { sku: "P181-SS", img: "/p181-SS.webp" },
      "/products/Digital-Flow-Transmitter-P383-PP/": { sku: "P383-PP", img: "/p383-PP.webp" },
      "/products/Digital-Flow-Transmitter-P383-SS/": { sku: "P383-SS", img: "/p383-SS.webp" },
      "/products/Paddle-Wheel-Flow-Sensor-Polypropylene/": { sku: "P812-PP", img: "/P812-PP.webp" },
      "/products/Paddle-Wheel-Flow-Sensor-Stainless-Steel-316/": { sku: "P812-SS", img: "/P812-SS.webp" },
      "/products/pH-Indicator-P200/": { sku: "P200", img: "/p200.webp" },
      "/products/pH-Transmitter-P300/": { sku: "P300", img: "/p300.webp" },
    }[normalizedPath];

    if (productMeta) {
      const schema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: route.h1 || route.title,
        description: route.description,
        sku: productMeta.sku,
        url,
        image: `${BASE_URL}${productMeta.img}`,
        brand: { "@type": "Brand", name: "Nuclus Control" },
        manufacturer: { "@type": "Organization", name: "Nuclus Control" },
      };
      html = html.replace(
        "</head>",
        `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`
      );
    }

    const outDir = path.join(BUILD_DIR, normalizedPath.replace(/^\/+|\/+$/g, ""));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  }

  console.log(`Generated static SEO HTML (with trailing-slash canonicals & #root content) for homepage + ${routes.length} routes.`);
}

main();
