import React from "react";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router";

const WelcomeSection = ({ firstName = "there" }) => {
  return (
    <section className="mx-auto max-w-7xl px-8 pt-8">
      <div className="relative flex min-h-[360px] items-center justify-between overflow-hidden rounded-3xl bg-[#e8f0eb] px-12 py-12">
        {/* left content */}
        <div className="relative z-10 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#cbdcd1] bg-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-[#52796f]">
            <Sparkles size={14} className="text-[#c49a55]" />
            YOUR EVERYDAY SHOPPING DESTINATION
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#1c2924] sm:text-5xl">
            Welcome back,
            <br />
            <span className="text-[#064e3b]">{firstName}!</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#718078] sm:text-base">
            Discover something new, find your favourites and make every purchase
            a little more special.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#064e3b] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#0b6750] hover:shadow-lg"
          >
            Start Shopping
            <ArrowRight size={17} />
          </Link>

          <p className="mt-5 text-xs font-medium text-[#8a9990]">
            A little something for everyone.
          </p>
        </div>

        {/* right decorative section */}
        <div className="relative hidden h-[280px] w-[340px] items-center justify-center md:flex">
          {/* background circle */}
          <div className="absolute h-64 w-64 rounded-full bg-[#d1e1d6]" />

          {/* shopping card */}
          <div className="relative flex h-48 w-48 rotate-[-6deg] flex-col items-center justify-center rounded-3xl border border-white/80 bg-white/80 shadow-xl backdrop-blur-sm transition-transform duration-500 hover:rotate-0">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#e8f0eb] text-[#064e3b]">
              <ShoppingBag size={42} strokeWidth={1.3} />
            </div>

            <h3 className="mt-5 text-xl font-bold tracking-tight text-[#064e3b]">
              cartsy<span className="text-[#c49a55]">.</span>
            </h3>

            <p className="mt-1 text-xs text-[#8a9990]">
              discover. shop. enjoy.
            </p>
          </div>

          {/* floating badge */}
          <div className="absolute right-0 top-5 rounded-2xl border border-[#dce7df] bg-white px-4 py-3 shadow-md">
            <p className="text-xs font-semibold text-[#064e3b]">
              Your next favourite
            </p>
            <p className="mt-1 text-[10px] text-[#8a9990]">
              is just a click away.
            </p>
          </div>

          {/* decorative dot */}
          <div className="absolute bottom-5 left-5 h-5 w-5 rounded-full bg-[#c49a55]" />
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
