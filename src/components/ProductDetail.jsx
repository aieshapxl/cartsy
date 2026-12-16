import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router";
import { MyWebsite } from "../context/MyContext";
import { ArrowLeft, ShoppingCart, Star, Heart } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useContext(MyWebsite);

  const product = products.find((val) => val.id === Number(id));

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-[#1c2924]">
          product not found.
        </h2>
        <button
          onClick={() => navigate("/shop")}
          className="mt-5 rounded-xl bg-[#064e3b] px-5 py-3 text-sm font-semibold text-white"
        >
          back to shop
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f9f6] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-[#718078] transition hover:text-[#064e3b]"
        >
          <ArrowLeft size={17} />
          back
        </button>

        <div className="grid grid-cols-1 gap-12 rounded-3xl border border-[#e1e9e2] bg-white p-6 md:grid-cols-2 md:p-10">
          <div className="flex min-h-[400px] items-center justify-center rounded-2xl bg-[#f7f9f6] p-10">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[400px] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-4 w-fit rounded-full bg-[#e8f0eb] px-4 py-2 text-xs font-semibold capitalize text-[#52796f]">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold leading-tight text-[#1c2924] md:text-4xl">
              {product.title}
            </h1>

            <div className="mt-5 flex items-center gap-2">
              <Star size={17} className="fill-[#d5a64b] text-[#d5a64b]" />
              <span className="text-sm font-semibold text-[#52635a]">
                {product.rating?.rate}
              </span>
              <span className="text-sm text-[#9aa69e]">
                ({product.rating?.count} reviews)
              </span>
            </div>

            <p className="mt-6 text-3xl font-bold text-[#064e3b]">
              ${product.price.toFixed(2)}
            </p>

            <div className="my-7 h-px bg-[#edf0ed]" />

            <h3 className="text-sm font-bold text-[#1c2924]">
              product description
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#849188]">
              {product.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#0b624a]">
                <ShoppingCart size={18} />
                add to cart
              </button>

              <button className="rounded-xl border border-[#dce8df] p-4 text-[#52796f] transition hover:bg-[#e8f0eb]">
                <Heart size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
