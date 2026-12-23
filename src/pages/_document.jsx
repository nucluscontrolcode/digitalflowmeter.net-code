import { Html, Head, Main, NextScript } from "next/document";

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nuclus Control",
  url: "https://digitalflowmeter.net/",
  logo: "https://digitalflowmeter.net/logo-nc.webp",
  foundingDate: "2009",
  email: "sales@nucluscontrol.com",
  telephone: "+91-8530804143",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shubh Ganesh Industrial Estate, Opp. SBI Bank, Sr No.27/4/2, Old Mundhwa-Kharadi Rd, Kharadi",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411014",
    addressCountry: "IN",
  },
  sameAs: ["https://nucluscontrol.com/"],
};

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="icon" href="/logo-nc.webp" type="image/webp" />
        <meta property="og:site_name" content="Nuclus Control" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {/* Google Tag Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NCRTTM2R"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            `,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ztw2zqay5l");
            `,
          }}
        />
      </Head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NCRTTM2R"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
