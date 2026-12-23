import React from "react";
import Head from "next/head";
import Industries from "../components/Industries";

export default function IndustriesPage() {
  return (
    <>
      <Head>
        <title>Industries We Serve | Nuclus Control - Digital Flow Meters</title>
        <meta
          name="description"
          content="Discover the industries served by Nuclus Control: Bottling, Distillation, Filtration Systems, Pharmaceutical, Textile, and Water Treatment plants."
        />
        <link rel="canonical" href="https://digitalflowmeter.net/industries/" />
      </Head>
      <Industries />
    </>
  );
}
