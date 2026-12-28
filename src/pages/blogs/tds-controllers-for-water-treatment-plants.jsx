import React, { useState } from "react";
import { Helmet } from "../../compat/head";
import { Link } from "../../compat/router";

// JSON content stored as a constant
const content = {
  hero: {
    title:
      "How TDS Controllers Help in Maintaining Water Quality in Treatment Plants",
    description:
      "A practical look at how Total Dissolved Solids (TDS) monitoring protects RO membranes, boilers, and drinking-water lines—and where a dedicated TDS controller fits in your treatment skid.",
    image: "/distilationplantblog.webp",
  },
  toc: [
    { id: "introduction", text: "Introduction to TDS Controllers" },
    { id: "how-it-works", text: "How a TDS Controller Works in an RO / Water Purifier" },
    { id: "why-tds", text: "Why is TDS Control Important?" },
    { id: "factors", text: "Factors Affecting TDS Levels in Water" },
    { id: "showcasing", text: "Recommended TDS Instrument" },
    { id: "benefits", text: "Benefits of Using TDS Controllers" },
    { id: "faqs", text: "Frequently Asked Questions (FAQs)" },
    { id: "conclusion", text: "Conclusion" },
  ],
  sections: {
    introduction: {
      title: "Introduction to TDS Controllers in Water Treatment",
      paragraphs: [
        "Total Dissolved Solids (TDS) measure the combined concentration of dissolved minerals, salts, and inorganic ions in water. When TDS drifts up unchecked, operators usually notice the consequences quickly—scaled boiler tubes, fouled heat exchangers, off-taste drinking water, or RO membranes losing rejection efficiency.",
        "A dedicated TDS controller watches that number continuously instead of waiting for a once-a-shift handheld test. Paired with an inline conductivity cell, it alerts operators—or triggers a dump/diversion valve—the moment water quality moves outside your acceptable window.",
      ],
    },
    "how-it-works": {
      title: "How a TDS Controller Works in an RO / Water Purifier",
      paragraphs: [
        "Whether it sits on a small commercial water purifier or a 20,000 LPH industrial RO skid, an inline TDS controller follows the same four-step loop:",
      ],
      list: [
        "Inline Conductivity Sensing: A two-electrode sensor cell mounted in the permeate or feed line sends a tiny AC signal through the water. Dissolved salts conduct electricity, so higher mineral content lets more current pass.",
        "Conductivity-to-TDS Conversion: The controller reads that electrical conductivity (in µS/cm) and converts it into TDS (ppm or mg/L) using the sensor’s cell constant (such as 0.01, 0.10, or 1.00).",
        "Setpoint Comparison: The live display value is compared continuously against your programmed high-TDS limit (for example, 50 ppm on an RO permeate line or 500 mg/L for BIS drinking-water checks).",
        "Alarm or Valve Action: If water drifts above the setpoint—often from a worn RO membrane or leaking O-ring—the controller warns operators or triggers a diversion/dump valve so off-spec water stays out of the treated storage tank.",
      ],
    },
    "why-tds": {
      title: "Why is TDS Control Important?",
      list: [
        "Consistent Drinking Water Quality: Elevated TDS affects taste and can signal breakthrough or raw-water mixing. Continuous tracking keeps potable supply within safe limits.",
        "Less Scaling and Corrosion: Dissolved salts deposit on pipe walls, boiler drums, and cooling coils, forcing frequent descaling and reducing thermal efficiency.",
        "Protecting RO Membranes: Watching feed and permeate TDS side by side is one of the fastest ways to spot early membrane scaling, O-ring leaks, or aging elements.",
        "Audit-Ready Standards: Plants operating under BIS, ISO, or WHO drinking-water benchmarks need dependable, logged readings rather than occasional spot checks.",
      ],
    },
    factors: {
      title: "Factors Affecting TDS Levels in Water",
      list: [
        "Feed Water Source: Borewell and groundwater typically carry higher dissolved mineral loads than rainwater or surface sources.",
        "Upstream Discharge: Industrial effluent, agricultural runoff, and seasonal chemical loads can raise raw-water TDS without warning.",
        "Treatment Stage: RO, demineralization, distillation, and ion exchange all shift TDS sharply—monitoring before and after each stage confirms the skid is doing its job.",
        "Seasonal Shifts: Monsoon runoff and summer evaporation often cause noticeable swings in intake conductivity across the year.",
      ],
    },
    showcasing: {
      title: "Nuclus Conductivity / TDS Indicator C181",
      description:
        "Built for RO skids, DM lines, and industrial water treatment panels, the C181 gives clear live readings with selectable cell constants (0.01 / 0.10 / 1.00).",
      product: {
        image: "/c181.webp",
        name: "Conductivity / TDS Indicator C181",
        link: "/products/Conductivity-TDS-Indicator-C181", // Redirects to the product detail page
      },
      contact:
        "Need help matching the right cell constant to your water range? Talk to our Pune engineering team for sizing advice.",
    },
    benefits: {
      title: "Benefits of Using TDS Controllers",
      list: [
        "Steadier Water Quality – Catch permeate spikes before off-spec water reaches storage tanks.",
        "Lower Maintenance Overhead – Prevent mineral buildup inside downstream equipment and piping.",
        "Smarter Plant Operation – Avoid unnecessary chemical dosing or premature membrane replacement.",
        "Hands-Off Alarms – Relay outputs can sound alarms or actuate diversion valves automatically when limits are crossed.",
      ],
    },
    faqs: {
      title: "Frequently Asked Questions (FAQs)",
      items: [
        {
          question: "1. What is the ideal TDS level for drinking water?",
          answer:
            "The Bureau of Indian Standards (BIS) sets 500 mg/L as the acceptable limit for drinking water when alternative sources are available.",
        },
        {
          question: "2. Does a TDS controller actually remove dissolved solids?",
          answer:
            "No. A controller measures TDS and triggers alarms or valves when readings drift. Physical removal still happens in your RO membranes, DM resin beds, or distillation stage.",
        },
        {
          question:
            "3. Where can I source industrial TDS controllers in Pune?",
          answer:
            "Nuclus Control manufactures and supplies the C181 Conductivity / TDS Indicator from Pune, with shipping across India. Share your expected range and line connection details for a quote.",
        },
      ],
    },
    conclusion: {
      title: "Conclusion",
      paragraphs: [
        "Continuous TDS monitoring takes the guesswork out of running a water treatment plant. Instead of reacting after scale builds up or a batch goes out of spec, operators see drift as soon as it starts.",
        "If you are specifying instrumentation for a new RO, DM, or utility skid—or replacing an older handheld routine—reach out to Nuclus Control for details on the C181 Conductivity / TDS Indicator.",
      ],
    },
  },
  footer: "&copy; 2025 Nuclus Control. All Rights Reserved.",
};

// FAQ Item component with toggle functionality
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleAnswer = () => setIsOpen(!isOpen);

  return (
    <div className="faq-item">
      <div className="faq-question" onClick={toggleAnswer}>
        <h3>{question}</h3>
        <span className="faq-toggle">{isOpen ? "-" : "+"}</span>
      </div>
      {isOpen && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

const CANONICAL_URL =
  "https://digitalflowmeter.net/blogs/tds-controllers-for-water-treatment-plants/";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: content.hero.title,
  description:
    "How inline TDS & conductivity controllers (0.01 / 0.10 / 1.00 cell constants) protect RO membranes, boilers, and drinking-water lines in industrial treatment plants.",
  author: { "@type": "Organization", name: "Nuclus Control", url: "https://digitalflowmeter.net/" },
  publisher: { "@type": "Organization", name: "Nuclus Control", url: "https://digitalflowmeter.net/" },
  datePublished: "2023-03-15",
  dateModified: "2026-12-28",
  mainEntityOfPage: CANONICAL_URL,
  image: "https://digitalflowmeter.net/distilationplantblog.webp",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: content.sections.faqs.items.map((faq) => ({
    "@type": "Question",
    name: faq.question.replace(/^\d+\.\s*/, ""),
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const Blog1 = () => {
  const { hero, toc, sections } = content;
  return (
    <div className="blog1-container">
      <Helmet>
        <title>TDS Controllers for Water Treatment Plants (RO / DM) | Nuclus Control</title>
        <meta
          name="description"
          content="Protect RO membranes and boilers from scaling with inline TDS & conductivity controllers (C181, cell constants 0.01–1.00). Made in Pune, India — pan-India shipping."
        />
        <link rel="canonical" href={CANONICAL_URL} />
        <meta property="og:title" content="TDS Controllers for Water Treatment Plants (RO & DM)" />
        <meta
          property="og:description"
          content="Why continuous TDS monitoring beats handheld spot checks on RO, DM, and boiler makeup lines."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={CANONICAL_URL} />
        <meta property="og:image" content="https://digitalflowmeter.net/distilationplantblog.webp" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>{hero.title}</h1>
            <p className="hero-description">{hero.description}</p>
          </div>
          <div className="hero-image">
            <img src={hero.image} alt={hero.title} />
          </div>
        </div>
      </header>

      <div className="blog1-body">
        {/* Table of Contents (Sidebar) */}
        <aside className="table-of-contents">
          <h2>Table of Contents</h2>
          <ul>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="content">
          {/* Introduction Section */}
          <section id="introduction" className="section">
            <h2>{sections.introduction.title}</h2>
            {sections.introduction.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </section>

          {/* How a TDS Controller Works */}
          <section id="how-it-works" className="section">
            <h2>{sections["how-it-works"].title}</h2>
            {sections["how-it-works"].paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <ol>
              {sections["how-it-works"].list.map((item, idx) => {
                const parts = item.split(":");
                return (
                  <li key={idx}>
                    <strong className="highlight">{parts[0]}:</strong>{" "}
                    {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Why TDS Control Important */}
          <section id="why-tds" className="section">
            <h2>{sections["why-tds"].title}</h2>
            <ol>
              {sections["why-tds"].list.map((item, idx) => {
                const parts = item.split(":");
                return (
                  <li key={idx}>
                    <strong className="highlight">{parts[0]}:</strong>{" "}
                    {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Factors Affecting TDS Levels */}
          <section id="factors" className="section">
            <h2>{sections.factors.title}</h2>
            <ol>
              {sections.factors.list.map((item, idx) => {
                const parts = item.split(":");
                return (
                  <li key={idx}>
                    <strong className="highlight">{parts[0]}:</strong>{" "}
                    {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Showcasing Our TDS Meters */}
          <section id="showcasing" className="section">
            <h2>{sections.showcasing.title}</h2>
            <p>
              <strong>{sections.showcasing.description}</strong>
            </p>
            <div className="product-images">
              <div className="product-card">
                <Link to="/products/Conductivity-TDS-Indicator-C181/">
                  <img
                    src={sections.showcasing.product.image}
                    alt="Nuclus C181 Conductivity and TDS Controller for Water Treatment"
                  />
                  <p>{sections.showcasing.product.name}</p>
                </Link>
              </div>
            </div>
            <p>
              <strong>{sections.showcasing.contact}</strong>
            </p>
            <p>
              Pairing TDS monitoring with flow tracking on an RO skid? Check our{" "}
              <Link to="/products/Digital-Flow-Indicator-P181-PP/">DigiFlow P181-PP</Link>,{" "}
              <Link to="/products/Digital-Flow-Controller-P282-PP/">P282-PP Batch Controller</Link>,
              and{" "}
              <Link to="/blogs/paddle-wheel-flow-meter-for-ro-and-dm-plants/">
                RO &amp; DM Flow Meter Sizing Guide
              </Link>.
            </p>
          </section>

          {/* Benefits */}
          <section id="benefits" className="section">
            <h2>{sections.benefits.title}</h2>
            <ul className="benefits-list">
              {sections.benefits.list.map((item, idx) => {
                const parts = item.split("–");
                return (
                  <li key={idx}>
                    <strong className="highlight">{parts[0]}–</strong>{" "}
                    {parts[1]}
                  </li>
                );
              })}
            </ul>
          </section>

          {/* FAQs */}
          <section id="faqs" className="section">
            <h2>{sections.faqs.title}</h2>
            {sections.faqs.items.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </section>

          {/* Conclusion */}
          <section id="conclusion" className="section">
            <h2>{sections.conclusion.title}</h2>
            {sections.conclusion.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default Blog1;
