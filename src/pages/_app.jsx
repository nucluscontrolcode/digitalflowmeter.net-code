import React, { useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

// Exact CRA CSS cascade order (App.js imports first, index.css LAST as in src/index.js)
import "../styles/Navbar.css";
import "../styles/Hero.css";
import "../styles/Industries.css";
import "../styles/About.css";
import "../styles/ProductCard.css";
import "../styles/ProductList.css";
import "../styles/ProductPage.css";
import "../styles/BlogSection.css";
import "../styles/Contact.css";
import "../styles/Footer.css";
import "../App.css";
import "../styles/ProductDetails.css";
import "../styles/Blog1.css";
import "../styles/index.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const pushPageView = (url) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "page_view",
        page_path: url,
        page_location: window.location.href,
        page_title: document.title,
      });
    };
    pushPageView(router.asPath);
    router.events.on("routeChangeComplete", pushPageView);
    return () => {
      router.events.off("routeChangeComplete", pushPageView);
    };
  }, [router]);

  useEffect(() => {
    const blockImgContext = (e) => {
      if (e.target && e.target.tagName === "IMG") {
        e.preventDefault();
      }
    };
    const blockImgDrag = (e) => {
      if (e.target && e.target.tagName === "IMG") {
        e.preventDefault();
      }
    };
    const trackConversionClicks = (e) => {
      const link = e.target && e.target.closest ? e.target.closest("a") : null;
      if (!link) return;
      const href = (link.getAttribute("href") || "").toLowerCase();
      window.dataLayer = window.dataLayer || [];
      if (href.includes("wa.me") || href.includes("whatsapp")) {
        window.dataLayer.push({
          event: "whatsapp_click",
          link_url: href,
          page_path: window.location.pathname,
        });
      } else if (href.startsWith("mailto:")) {
        window.dataLayer.push({
          event: "email_click",
          link_url: href,
          page_path: window.location.pathname,
        });
      } else if (href.startsWith("tel:")) {
        window.dataLayer.push({
          event: "phone_click",
          link_url: href,
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener("contextmenu", blockImgContext);
    document.addEventListener("dragstart", blockImgDrag);
    document.addEventListener("click", trackConversionClicks);
    return () => {
      document.removeEventListener("contextmenu", blockImgContext);
      document.removeEventListener("dragstart", blockImgDrag);
      document.removeEventListener("click", trackConversionClicks);
    };
  }, []);

  const pathname = (router.pathname || "").replace(/\/+$/, "");
  let productBreadcrumbSchema = null;
  if (pathname.startsWith("/products/") && pathname !== "/products") {
    const slug = pathname.replace("/products/", "");
    const readableName = slug.replace(/-/g, " ");
    productBreadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://digitalflowmeter.net/" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://digitalflowmeter.net/products/" },
        { "@type": "ListItem", position: 3, name: readableName, item: `https://digitalflowmeter.net/products/${slug}/` },
      ],
    };
  }

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nuclus Control - Digital Flow Meters</title>
        <meta
          name="description"
          content="Nuclus Control provides high-quality digital flow meters."
        />
        <meta
          name="keywords"
          content="Nuclus Control, Digital Flow Meter, Flow Measurement, Industrial Flow Meters, Flow Sensors"
        />
        {productBreadcrumbSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(productBreadcrumbSchema),
            }}
          />
        )}
      </Head>
      <Navbar />
      <main style={{ paddingTop: "100px" }}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  );
}
