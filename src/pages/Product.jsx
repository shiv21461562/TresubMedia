import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import ProductsHero from "../components/products/ProductsHero";
import Publications from "../components/products/Publications";

import { products, features } from "../components/products/data";

export default function Product() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Navbar />

      {/* Products Hero */}
      <ProductsHero loaded={loaded} features={features} />

      {/* Publications */}
      <Publications products={products} />
    </>
  );
}
