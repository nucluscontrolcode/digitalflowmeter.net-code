const fs = require("fs");
const path = require("path");

const BUILD_DIR = path.resolve(__dirname, "..", "build");
const BASE_URL = "https://digitalflowmeter.net";

const routes = [
  {
    path: "/products",
    title: "Industrial Digital Flow Meters, Sensors & Controllers | Nuclus Control",
    description:
      "Explore Nuclus Control's complete lineup of Digital Flow Meters (P181, P282, P383), Paddle Wheel Flow Sensors (P812 SS/PP), Battery-Operated FlowReader, pH & Conductivity/TDS Controllers.",
  },
  {
    path: "/products/Digital-Flow-Controller-P282-PP",
    title: "DigiFlow P282-PP Digital Flow Controller (Polypropylene) | Nuclus Control",
    description:
      "Industrial Digital Flow Controller P282-PP with Polypropylene paddle wheel sensor for RO plants, chemical dosing, and batch automation. Panel & Field mount options.",
  },
  {
    path: "/products/Digital-Flow-Controller-P282-SS",
    title: "DigiFlow P282-SS Digital Flow Controller (SS316) | Nuclus Control",
    description:
      "Heavy-duty Stainless Steel 316 Digital Flow Controller P282-SS with relay batch control for pharma, food, bottling, and water treatment plants.",
  },
  {
    path: "/products/Digital-Flow-Indicator-P181-PP",
    title: "DigiFlow P181-PP Digital Flow Indicator (Polypropylene) | Nuclus Control",
    description:
      "Accurate Digital Flow Indicator & Totalizer P181-PP with Polypropylene sensor for RO systems, DM water, and corrosive chemical lines.",
  },
  {
    path: "/products/Digital-Flow-Indicator-P181-SS",
    title: "DigiFlow P181-SS Digital Flow Indicator (SS316) | Nuclus Control",
    description:
      "Industrial Stainless Steel 316 Digital Flow Indicator & Totalizer P181-SS with Field and Panel mounting options. Manufactured in Pune by Nuclus Control.",
  },
  {
    path: "/products/Digital-Flow-Transmitter-P383-PP",
    title: "DigiFlow P383-PP Digital Flow Transmitter (4-20mA / RS485) | Nuclus Control",
    description:
      "Industrial Digital Flow Transmitter P383-PP with 4-20mA and RS485 MODBUS output for PLC & SCADA automation on Polypropylene pipelines.",
  },
  {
    path: "/products/Digital-Flow-Transmitter-P383-SS",
    title: "DigiFlow P383-SS Digital Flow Transmitter (SS316, 4-20mA / RS485) | Nuclus Control",
    description:
      "Stainless Steel 316 Digital Flow Transmitter P383-SS with 4-20mA and RS485 MODBUS RTU output for industrial PLC, SCADA, and telemetry.",
  },
  {
    path: "/products/Paddle-Wheel-Flow-Sensor-Polypropylene",
    title: "P812-PP Paddle Wheel Flow Sensor (Polypropylene) | Nuclus Control",
    description:
      "Corrosion-resistant Polypropylene Paddle Wheel Flow Sensor P812-PP for RO skids, water treatment, and chemical lines. MOQ 1 unit, Pune manufacturer.",
  },
  {
    path: "/products/Paddle-Wheel-Flow-Sensor-Stainless-Steel-316",
    title: "P812-SS Paddle Wheel Flow Sensor (Stainless Steel 316) | Nuclus Control",
    description:
      "Rugged Stainless Steel 316 Paddle Wheel Flow Sensor P812-SS for high-pressure industrial water, pharma, and utility pipelines.",
  },
  {
    path: "/products/pH-Indicator-P200",
    title: "Digital pH Indicator P200 for Water & ETP/STP Plants | Nuclus Control",
    description:
      "Precision Digital pH Indicator P200 for industrial water treatment, pharmaceutical processes, and effluent monitoring. Made in India by Nuclus Control.",
  },
  {
    path: "/products/pH-Transmitter-P300",
    title: "Industrial pH Transmitter P300 (4-20mA Output) | Nuclus Control",
    description:
      "Industrial Digital pH Transmitter P300 with isolated 4-20mA output for automated dosing, PLC/SCADA integration, and water treatment plants.",
  },
  {
    path: "/products/Conductivity-TDS-Indicator-C181",
    title: "Conductivity / TDS Indicator & Controller C181 | Nuclus Control",
    description:
      "Industrial Digital Conductivity & TDS Indicator C181 for RO plants, DM water systems, and boiler water quality monitoring.",
  },
  {
    path: "/products/Battery-Operated-Digital-Flow-Meter",
    title: "FlowReader Battery-Operated Digital Flow Meter | Nuclus Control",
    description:
      "Long-life Battery-Operated Digital Flow Meter (FlowReader) for remote borewells, STP/ETP discharge, and no-power industrial sites.",
  },
  {
    path: "/blogs",
    title: "Flow Measurement & Instrumentation Blog | Nuclus Control",
    description:
      "Engineering guides, comparisons, and tips on Digital Flow Meters, Paddle Wheel vs Electromagnetic meters, MODBUS RS485 telemetry, and TDS/pH control.",
  },
  {
    path: "/blogs/paddle-wheel-vs-electromagnetic-flow-meter",
    title: "Paddle Wheel vs. Electromagnetic Flow Meter: Which One Fits Your Plant? | Nuclus Control",
    description:
      "Engineering comparison of Paddle Wheel (P-812) vs. Electromagnetic (EM-500) flow meters for Indian industrial plants—fluid compatibility, accuracy, pricing, and MODBUS RS485.",
    ogImage: `${BASE_URL}/images/blogs/paddle-vs-em-flow-meter.webp`,
    ogType: "article",
  },
  {
    path: "/blogs/tds-controllers-for-water-treatment-plants",
    title: "How TDS Controllers Help Maintain Water Quality in Treatment Plants | Nuclus Control",
    description:
      "Learn how industrial Conductivity & TDS Controllers optimize RO performance, prevent scaling, and meet BIS/WHO water quality standards.",
    ogType: "article",
  },
  {
    path: "/blogs/paddle-wheel-flowmeters-for-smart-farming-in-india",
    title: "Paddle Wheel Flowmeters for Smart Farming & Irrigation in India | Nuclus Control",
    description:
      "How paddle wheel flowmeters with RS485 communication and relay control improve irrigation efficiency and automated fertigation in India.",
    ogType: "article",
  },
  {
    path: "/blogs/how-battery-operated-flow-meters-improve-water-flow-measurement-in-industrial-plants",
    title: "How Battery-Operated Flow Meters Improve Water Measurement in Industrial Plants | Nuclus Control",
    description:
      "Overcome power dependency and wiring costs at remote borewells and utility lines using Nuclus Control Battery-Operated Digital Flow Meters.",
    ogType: "article",
  },
  {
    path: "/blogs/paddle-wheel-flowmeter-for-water-flow-measurement-supplier-in-pune",
    title: "Paddle Wheel Flowmeter for Water Flow Measurement – Manufacturer in Pune | Nuclus Control",
    description:
      "Looking for a reliable paddle wheel flowmeter manufacturer and supplier in Pune? Compare SS316 and PP sensors from Nuclus Control (est. 2009).",
    ogType: "article",
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function main() {
  const indexPath = path.join(BUILD_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error("build/index.html not found. Run react-scripts build first.");
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexPath, "utf8");

  for (const route of routes) {
    const url = `${BASE_URL}${route.path}`;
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
      );

    if (route.ogImage) {
      html = html.replace(
        "</head>",
        `<meta property="og:image" content="${route.ogImage}"/></head>`
      );
    }

    const outDir = path.join(BUILD_DIR, route.path.replace(/^\/+/, ""));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  }

  console.log(`Generated ${routes.length} static SEO route HTML files in build/.`);
}

main();
