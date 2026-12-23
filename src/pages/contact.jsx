import React from "react";
import Head from "next/head";
import Contact from "../components/Contact";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Nuclus Control | Digital Flow Meters Pune</title>
        <meta
          name="description"
          content="Contact Nuclus Control in Pune for Digital Flow Meters, Paddle Wheel Flow Sensors, and TDS/pH Controllers. Call +91 8530804143 or submit your inquiry online."
        />
        <link rel="canonical" href="https://digitalflowmeter.net/contact/" />
      </Head>
      <Contact headingTag="h1" />
    </>
  );
}
