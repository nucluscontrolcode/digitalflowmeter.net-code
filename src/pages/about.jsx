import React from "react";
import Head from "next/head";
import About from "../components/About";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Nuclus Control | Digital Flow Meter Manufacturer Since 2009</title>
        <meta
          name="description"
          content="Founded in 2009 in Pune, Maharashtra, Nuclus Control manufactures, exports, and supplies Digital Flow Meters, Controllers, Transmitters, Indicators, and Conductivity/TDS Meters."
        />
        <link rel="canonical" href="https://digitalflowmeter.net/about/" />
      </Head>
      <About />
    </>
  );
}
