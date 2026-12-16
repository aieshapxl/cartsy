import React from "react";
import ProductSection from "../components/ProductSection";
import { ShoppingBag, Sparkles } from "lucide-react";

const Shop = () => {
  return (
    <div className="min-h-screen bg-[#f7f9f6]">
      {/* shop header */}
      <section className="border-b border-[#e1e9e2] bg-white">
        <div className="mx-auto max-w-7xl px-8 py-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce8df] bg-[#f1f6f2] px-4 py-2 text-xs font-semibold text-[#52796f]">
            <Sparkles size={14} className="text-[#c49a55]" />
            SOMETHING GOOD IS WAITING FOR YOU
          </div>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#1c2924] sm:text-5xl">
                Discover our <span className="text-[#064e3b]">collection.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#7b8982]">
                From everyday essentials to little luxuries, find something
                you'll absolutely love.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#dce8df] bg-[#f7f9f6] px-5 py-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e5efe7] text-[#064e3b]">
                <ShoppingBag size={21} />
              </div>

              <div>
                <p className="text-xs text-[#8a9990]">Your next favourite</p>
                <p className="mt-1 text-sm font-bold text-[#1c2924]">
                  Starts right here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* products */}
      <main className="mx-auto max-w-7xl px-8 py-10">
        <ProductSection />
      </main>
    </div>
  );
};

export default Shop;
