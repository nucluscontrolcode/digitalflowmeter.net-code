import React from "react";
import fs from "node:fs";
import path from "node:path";
import ProductPage from "../../components/ProductPage";

export async function getStaticProps() {
  const dataPath = path.join(process.cwd(), "public", "data.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  return {
    props: { initialData: data },
  };
}

export default function ProductsRoute({ initialData }) {
  return <ProductPage initialData={initialData} />;
}
