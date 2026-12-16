import React from "react";
import {
  ShoppingBag,
  Heart,
  Sparkles,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";
import { Link } from "react-router";

const About = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: "thoughtfully curated",
      description:
        "A collection of everyday essentials and little luxuries, all in one place.",
    },
    {
      icon: ShieldCheck,
      title: "shopping made simple",
      description:
        "A seamless shopping experience designed to make finding your favourites easier.",
    },
    {
      icon: Heart,
      title: "made for everyone",
      description:
        "A little something for every taste, style and everyday need.",
    },
    {
      icon: Headphones,
      title: "here to help",
      description:
        "We believe a good shopping experience goes beyond just finding the right product.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f9f6]">
      {/* hero section */}
      <section className="border-b border-[#e1e9e2] bg-white">
        <div className="mx-auto max-w-7xl px-8 py-20 text-center">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-[#dce8df] bg-[#f1f6f2] px-4 py-2 text-xs font-semibold text-[#52796f]">
            <Sparkles size={14} className="text-[#c49a55]" />
            GET TO KNOW US
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#1c2924] sm:text-6xl">
            more than just
            <br />
            <span className="text-[#52796f]">a shopping destination.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#849188] sm:text-base">
            welcome to cartsy. — a little corner of the internet where
            discovering your next favourite thing feels effortless. from
            everyday essentials to unexpected finds, we're here to make online
            shopping a little more delightful.
          </p>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#064e3b] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0b624a]"
          >
            explore our collection
            <ShoppingBag size={17} />
          </Link>
        </div>
      </section>

      {/* brand introduction */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-8 py-20 md:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8a9990]">
            our story
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#1c2924] sm:text-4xl">
            good finds.
            <br />
            good choices.
            <br />
            <span className="text-[#52796f]">good shopping.</span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#849188]">
            we created cartsy with one simple idea: shopping should feel easy,
            enjoyable and accessible. finding something you love shouldn't be
            complicated.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#849188]">
            that's why we bring together a variety of products across different
            categories, giving you the freedom to explore, discover and find
            something that feels just right.
          </p>
        </div>

        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl bg-[#e8f0eb] p-10">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-[#c4d5c8]" />
          <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full border border-[#c4d5c8]" />

          <div className="relative flex h-40 w-40 items-center justify-center rounded-[2.5rem] bg-white shadow-xl shadow-[#064e3b]/10">
            <ShoppingBag
              size={75}
              strokeWidth={1.2}
              className="text-[#064e3b]"
            />
          </div>

          <div className="absolute bottom-8 right-8 rounded-2xl bg-white px-5 py-3 shadow-md">
            <p className="text-sm font-bold text-[#064e3b]">cartsy.</p>
            <p className="mt-1 text-[10px] text-[#8a9990]">
              find your favourites.
            </p>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="border-y border-[#e1e9e2] bg-white px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8a9990]">
              the cartsy experience
            </p>

            <h2 className="text-3xl font-bold text-[#1c2924]">
              what makes us different?
            </h2>

            <p className="mt-3 text-sm text-[#849188]">
              little details that make shopping better.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#e5ebe5] bg-[#f7f9f6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c4d5c8] hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e5efe7] text-[#064e3b]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-base font-bold text-[#1c2924]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#849188]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* closing section */}
      <section className="px-8 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#e8f0eb] px-6 py-14 text-center sm:px-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#52796f]">
            your next favourite awaits
          </p>

          <h2 className="text-3xl font-bold text-[#1c2924] sm:text-4xl">
            shall we find something lovely?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#718078]">
            take a look around and discover something worth adding to your
            collection.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#064e3b] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0b624a]"
          >
            start exploring
            <ShoppingBag size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
