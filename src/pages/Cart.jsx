import React, { useContext } from "react";
import { Link } from "react-router";
import { MyWebsite } from "../context/MyContext";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";

const Cart = () => {
  const { cartItems, incrementQuantity, decrementQuantity } =
    useContext(MyWebsite);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center bg-[#f7f9f6] px-6">
        <div className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#e8f0eb] text-[#52796f]">
            <ShoppingBag size={38} strokeWidth={1.5} />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#1c2924]">
            your cart is empty.
          </h2>

          <p className="mt-3 text-sm text-[#8a9990]">
            looks like you haven't added anything yet.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#064e3b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0b624a]"
          >
            <ShoppingCart size={17} />
            explore products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f9f6] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        {/* heading */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a9990]">
            your favourites, all together
          </p>

          <h1 className="text-4xl font-bold text-[#1c2924]">
            shopping cart<span className="text-[#52796f]">.</span>
          </h1>

          <p className="mt-3 text-sm text-[#8a9990]">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in
            your cart
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* cart items */}
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-[#e1e9e2] bg-white p-5 sm:flex-row sm:items-center"
              >
                {/* image */}
                <div className="flex h-32 w-full items-center justify-center rounded-xl bg-[#f7f9f6] p-4 sm:w-32">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* details */}
                <div className="flex-1">
                  <p className="text-xs font-medium capitalize text-[#8a9990]">
                    {item.category}
                  </p>

                  <h3 className="mt-2 line-clamp-2 text-sm font-bold text-[#26372e]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-lg font-bold text-[#064e3b]">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                {/* quantity controls */}
                <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-3 rounded-xl border border-[#e1e9e2] p-1.5">
                    <button
                      onClick={() => decrementQuantity(item.id)}
                      className="rounded-lg p-1.5 text-[#52796f] transition hover:bg-[#e8f0eb]"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="min-w-5 text-center text-sm font-semibold text-[#1c2924]">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => incrementQuantity(item.id)}
                      className="rounded-lg p-1.5 text-[#52796f] transition hover:bg-[#e8f0eb]"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <p className="text-sm font-bold text-[#1c2924]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 pt-3 text-sm font-semibold text-[#52796f] transition hover:text-[#064e3b]"
            >
              <ArrowLeft size={16} />
              continue shopping
            </Link>
          </div>

          {/* order summary */}
          <div className="h-fit rounded-2xl border border-[#e1e9e2] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1c2924]">order summary</h2>

            <div className="my-6 space-y-4">
              <div className="flex justify-between text-sm text-[#849188]">
                <span>subtotal</span>
                <span className="font-semibold text-[#1c2924]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-sm text-[#849188]">
                <span>shipping</span>
                <span className="font-semibold text-[#52796f]">
                  calculated later
                </span>
              </div>
            </div>

            <div className="border-t border-[#e5ebe5] pt-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#1c2924]">
                  total
                </span>

                <span className="text-2xl font-bold text-[#064e3b]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <button
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-xl bg-[#064e3b] px-5 py-4 text-sm font-semibold text-white opacity-60"
              >
                checkout coming soon
              </button>

              <p className="mt-3 text-center text-xs text-[#a0aaa3]">
                checkout functionality isn't available yet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
