import React from "react";
import Hero from "../components/Hero";
import Industries from "../components/Industries";
import About from "../components/About";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Industries headingTag="h2" />
      <About headingTag="h2" />
      <Contact headingTag="h2" />
    </>
  );
}
