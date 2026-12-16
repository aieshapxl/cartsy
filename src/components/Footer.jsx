import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-[#dce7df] bg-[#f4f8f5]">
      <div className="mx-auto max-w-7xl px-8 pt-14 pb-8">
        {/* main footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#064e3b]">
              cartsy<span className="text-[#c49a55]">.</span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#7b8982]">
              Discover your next favourite thing. Thoughtfully picked products,
              made for your everyday moments.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {/* <button className="rounded-full border border-[#dce7df] p-2.5 text-[#52796f] transition hover:border-[#064e3b] hover:bg-[#064e3b] hover:text-white">
                <Instagram size={17} />
              </button> */}

              {/* <button className="rounded-full border border-[#dce7df] p-2.5 text-[#52796f] transition hover:border-[#064e3b] hover:bg-[#064e3b] hover:text-white">
                <Facebook size={17} />
              </button> */}

              <button className="rounded-full border border-[#dce7df] p-2.5 text-[#52796f] transition hover:border-[#064e3b] hover:bg-[#064e3b] hover:text-white">
                <Mail size={17} />
              </button>
            </div>
          </div>

          {/* quick links */}
          <div>
            <h3 className="text-sm font-bold text-[#1c2924]">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-sm text-[#7b8982]">
              <li>
                <a href="/" className="transition hover:text-[#064e3b]">
                  Home
                </a>
              </li>
              <li>
                <a href="/shop" className="transition hover:text-[#064e3b]">
                  Shop
                </a>
              </li>
              <li>
                <a href="/about" className="transition hover:text-[#064e3b]">
                  About Us
                </a>
              </li>
              <li>
                <a href="/profile" className="transition hover:text-[#064e3b]">
                  My Account
                </a>
              </li>
            </ul>
          </div>

          {/* customer care */}
          <div>
            <h3 className="text-sm font-bold text-[#1c2924]">Customer Care</h3>

            <ul className="mt-5 space-y-3 text-sm text-[#7b8982]">
              <li>
                <a href="#" className="transition hover:text-[#064e3b]">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#064e3b]">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#064e3b]">
                  Shipping Information
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#064e3b]">
                  Returns & Refunds
                </a>
              </li>
            </ul>
          </div>

          {/* newsletter */}
          <div>
            <h3 className="text-sm font-bold text-[#1c2924]">
              Stay in the Loop
            </h3>

            <p className="mt-4 text-sm leading-6 text-[#7b8982]">
              Get updates on new arrivals, exclusive offers and more.
            </p>

            <div className="mt-5 flex items-center rounded-full border border-[#dce7df] bg-white p-1.5 focus-within:border-[#064e3b]">
              <input
                type="email"
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-3 text-xs text-[#1c2924] outline-none placeholder:text-[#9aa9a0]"
              />

              <button className="rounded-full bg-[#064e3b] p-2.5 text-white transition hover:bg-[#0b6750]">
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#dce7df] pt-6 text-xs text-[#8a9990] sm:flex-row">
          <p>© {new Date().getFullYear()} cartsy. all rights reserved.</p>

          <div className="flex items-center gap-5">
            <a href="#" className="transition hover:text-[#064e3b]">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-[#064e3b]">
              Terms of Service
            </a>
          </div>

          <p>
            made with <span className="text-[#c49a55]">♥</span> for everyday
            shopping.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
