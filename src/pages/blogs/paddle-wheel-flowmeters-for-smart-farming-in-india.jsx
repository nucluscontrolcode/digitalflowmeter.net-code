import React from 'react';
import { Helmet } from "../../compat/head";
import { Link } from "../../compat/router";

const content2 = {
  hero: {
    title: "Paddle Wheel Flowmeters for Smart Farming in India",
    description:
      "How paddle wheel flowmeters help farms track irrigation volume, automate pump shutoff, and link borewell lines to PLC or RS485 monitoring—without paying electromagnetic-meter prices.",
    image: "/smartfarming.webp" // Replace with your hero image path
  },
  toc: [
    { id: "introduction", text: "Introduction" },
    { id: "what-is", text: "What is a Paddle Wheel Flowmeter?" },
    { id: "applications", text: "Applications in Agriculture" },
    { id: "advantages", text: "Advantages for Smart Farming" },
    { id: "iot", text: "IoT Integration for Smart Farming" },
    { id: "conclusion", text: "Conclusion" }
  ],
  sections: {
    introduction: {
      title: "Introduction",
      paragraphs: [
        "Agriculture accounts for the largest share of freshwater use in India, so even modest improvements in how farms schedule and measure irrigation add up quickly. Guessing run times by the clock often means some plots are overwatered while tail-end lines stay dry.",
        "Paddle wheel flowmeters offer a practical middle ground for modern farms and agri-automation integrators. They give accurate digital readings on clean irrigation lines, connect easily to control panels via RS485 MODBUS RTU (or trigger relays on controller models), and cost far less than full-bore electromagnetic meters."
      ]
    },
    "what-is": {
      title: "What is a Paddle Wheel Flowmeter?",
      paragraphs: [
        "A paddle wheel flowmeter is an insertion-type sensor mounted on top of the pipe via a saddle or T-fitting. As water flows past, a small rotor at the tip spins proportionally to water velocity, and the electronics convert those pulses into flow rate (such as LPM or m³/hr) and cumulative total volume."
      ],
      list: [
        "Paddle Wheel (Rotor): Spins proportionally to the speed of water moving through the pipe.",
        "Sensor Unit: Picks up each rotation as a clean digital pulse.",
        "Electronic Module: Converts those pulses into live flow rate and totalized volume on an LCD screen."
      ],
      subSection: {
        title: "Key Features for Smart Agriculture",
        list: [
          "RS485 MODBUS Output (P383 Option): Sends live flow and totalizer readings over long cable runs to a PLC or IoT gateway.",
          "Relay Control (P282 Controller): Switches pumps or solenoid valves automatically when a preset irrigation volume is reached.",
          "Rugged Construction: Weather-resistant housings and corrosion-free Polypropylene (PP) wetted parts handle outdoor skids and fertilizer dosing.",
          "Readable Local Display: Built-in backlit LCD lets field staff verify flow at a glance right next to the pump house."
        ]
      },
      product: {
        image: "/p383sstriclore.webp", 
        link: "/products/Digital-Flow-Transmitter-P383-SS",  
        text: "View Our Paddle Wheel Flowmeter"
      }
    },
    applications: {
      title: "Applications of Paddle Wheel Flowmeters in Agriculture",
      list: [
        "Drip & Sprinkler Irrigation: Confirms each zone receives its target volume of water instead of relying purely on timer estimates.",
        "Automated Zone Switching: Paired with a batch controller (such as the P282), relays stop pumps or valves as soon as the set volume is delivered.",
        "Fertigation & Dosing Lines: Tracks injected fertilizer and liquid nutrient flow accurately so crops are neither underfed nor burned by overdosing.",
        "Borewell Extraction Logging: Measures groundwater pumped over each cycle, helping estates track depletion and meet extraction reporting rules."
      ]
    },
    advantages: {
      title: "Why Farms Choose Paddle Wheel Flowmeters",
      list: [
        "Dependable Accuracy on Clean Water – Well suited for filtered drip, borewell, and fertigation lines.",
        "Practical Cost – Typically far more affordable than ultrasonic or flanged electromagnetic meters for multi-zone farms.",
        "Straightforward Servicing – Simple insertion design means easy inspection if sand or scale ever enters the line.",
        "Long-Distance Telemetry – The P383 RS485 MODBUS option carries digital readings across large farm plots without analog signal drop.",
        "Direct Automation Options – Use a P282 controller for standalone relay shutoff, or a P181 indicator for local display only.",
        "Reduced Water Waste – Measuring actual liters delivered helps catch burst laterals and clogged emitters early."
      ]
    },
    iot: {
      title: "How Paddle Wheel Flowmeters Fit Into IoT Irrigation",
      paragraphs: [
        "When farms connect multiple irrigation headers to a central pump house or gateway, digital communication keeps wiring manageable and readings consistent."
      ],
      list: [
        "RS485 Multi-Drop Bus: Daisy-chain multiple P383 transmitters (ordered with the RS485 MODBUS option) to a single PLC or telemetry gateway.",
        "Standalone Relay Automation: Where a PLC is unnecessary, a P282 controller switches the pump or valve directly via its 5A potential-free relay.",
        "On-Site Visibility: Operators still get instant flow rate and cumulative volume on the meter’s backlit LCD right at the valve manifold."
      ],
      subSection: {
        title: "Typical Field Setup",
        paragraphs: [
          "On a multi-plot drip irrigation header, each filtered branch line carries a PP paddle wheel sensor feeding a P383 transmitter (RS485 MODBUS option). A central PLC or telemetry box polls totalized liters from every plot, logs daily usage, and shuts down the feed pump once the scheduled volume is reached."
        ]
      }
    },
    conclusion: {
      title: "Conclusion",
      paragraphs: [
        "Smart farming starts with knowing exactly how much water reaches the field. Paddle wheel flowmeters give agricultural projects a durable, budget-conscious way to measure flow locally or tie straight into PLC and IoT irrigation systems.",
        "If you are designing a drip, fertigation, or borewell monitoring setup in India, contact Nuclus Control with your pipe size and expected flow rate—we will recommend the right PP or SS316 assembly."
      ]
    }
  },
  footer: "&copy; 2025 Nuclus Control. All Rights Reserved."
};

const Blog2 = () => {
  const { hero, toc, sections } = content2;
  return (
    <div className="blog1-container">
      <Helmet>
        <title>{hero.title} | NUCLUS CONTROL</title>
        <meta name="description" content={hero.description} />
        <link rel="canonical" href="https://digitalflowmeter.net/blogs/paddle-wheel-flowmeters-for-smart-farming-in-india/" />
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
        {/* Table of Contents */}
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

        {/* Main Content */}
        <main className="content">
          {/* Iterate over each section */}
          {Object.entries(sections).map(([sectionId, sectionData]) => (
            <section key={sectionId} id={sectionId} className="section">
              <h2>{sectionData.title}</h2>
              {sectionData.paragraphs &&
                sectionData.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              {sectionData.list && (
                // For "applications", using an ordered list; otherwise, an unordered list
                sectionId === "applications" ? (
                  <ol>
                    {sectionData.list.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul>
                    {sectionData.list.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )
              )}
              {sectionData.subSection && (
                <>
                  <h3>{sectionData.subSection.title}</h3>
                  {sectionData.subSection.paragraphs &&
                    sectionData.subSection.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  {sectionData.subSection.list && (
                    <ul>
                      {sectionData.subSection.list.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </>
              )}
              {sectionData.product && (
                <div className="product-images">
                  <div className="product-card">
                    <Link to={sectionData.product.link}>
                      <img src={sectionData.product.image} alt="Paddle Wheel Flowmeter" />
                      <p>{sectionData.product.text}</p>
                    </Link>
                  </div>
                </div>
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};

export default Blog2;
