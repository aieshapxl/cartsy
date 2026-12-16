import axios from "axios";
import React, { useContext, useEffect } from "react";
import { MyWebsite } from "../context/MyContext";
import ProductCard from "./ProductCard";

const ProductSection = () => {
  const { products, setProducts } = useContext(MyWebsite);

  const getProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log("error in api:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <section>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9990]">
            curated for you
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#1c2924]">
            our collection<span className="text-[#52796f]">.</span>
          </h2>
          <p className="mt-2 text-sm text-[#8a9990]">
            little finds, lovely prices, everyday favourites.
          </p>
        </div>

        <p className="text-sm font-medium text-[#8a9990]">
          {products.length} products
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((val) => (
          <ProductCard key={val.id} product={val} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
