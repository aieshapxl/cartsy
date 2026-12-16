import React, { useContext } from "react";
import { ShoppingBag, Heart, Star, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router";
import { MyWebsite } from "../context/MyContext";

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const {addToCart} = useContext(MyWebsite)

  return (
    <div className="group overflow-hidden rounded-2xl border border-[#e5ebe5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#c4d5c8] hover:shadow-xl hover:shadow-[#064e3b]/5">
      {/* product image */}
      <div className="relative m-3 flex h-64 items-center justify-center overflow-hidden rounded-xl bg-[#f7f9f6] p-8">
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#52796f] shadow-sm">
          {product.category}
        </span>

        <button className="absolute right-3 top-3 rounded-full bg-white p-2.5 text-[#8a9990] shadow-sm transition-all hover:bg-[#064e3b] hover:text-white">
          <Heart size={16} />
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-[#064e3b] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={17} onClick={() => navigate(`/product/${product.id}`)} />
        </div>
      </div>

      {/* product details */}
      <div className="px-4 pb-4 pt-2">
        <div className="mb-2 flex items-center gap-1.5">
          <Star size={13} className="fill-[#d5a64b] text-[#d5a64b]" />
          <span className="text-xs font-semibold text-[#52635a]">
            {product.rating?.rate}
          </span>
          <span className="text-xs text-[#a0aaa3]">
            ({product.rating?.count} reviews)
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-[#26372e] transition-colors group-hover:text-[#064e3b]">
          {product.title}
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-[#edf0ed] pt-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[#9aa69e]">
              price
            </p>
            <p className="mt-1 text-xl font-bold text-[#064e3b]">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <button
          onClick={() => addToCart(product)}  className="flex items-center gap-2 rounded-xl border border-[#064e3b] bg-[#064e3b] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-white hover:text-[#064e3b]">
            <ShoppingBag size={15} />
            add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
