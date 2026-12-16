import React from "react";
import {
  Package,
  TrendingUp,
  Star,
  Tags,
  Laptop,
  Shirt,
  Armchair,
  House,
  Dumbbell,
  Watch,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";

const CategorySection = () => {
  const stats = [
    {
      title: "Cart Items",
      value: "0",
      subtitle: "In your bag",
      icon: Package,
      color: "text-lime-400",
      bg: "bg-lime-400/10",
      border: "border-lime-400/20",
    },
    {
      title: "Cart Value",
      value: "₹0.00",
      subtitle: "Ready to checkout",
      icon: TrendingUp,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
    {
      title: "Top Products",
      value: "5",
      subtitle: "Highly rated",
      icon: Star,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
    {
      title: "Categories",
      value: "4",
      subtitle: "To explore",
      icon: Tags,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      border: "border-purple-400/20",
    },
  ];

  const categories = [
    {
      name: "Electronics",
      icon: Laptop,
      description: "Tech for everyday life",
      color: "bg-blue-50 text-blue-600",
    },
    {
      name: "Clothing",
      icon: Shirt,
      description: "Find your own style",
      color: "bg-pink-50 text-pink-600",
    },
    {
      name: "Furniture",
      icon: Armchair,
      description: "Make yourself at home",
      color: "bg-amber-50 text-amber-600",
    },
    {
      name: "Home & Living",
      icon: House,
      description: "Little things that matter",
      color: "bg-purple-50 text-purple-600",
    },
    {
      name: "Sports",
      icon: Dumbbell,
      description: "Move with confidence",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      name: "Accessories",
      icon: Watch,
      description: "Complete your look",
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-8 py-12">
      {/* statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-[#151515] px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/40 hover:bg-[#191d17]"
              className="group flex items-center gap-4 rounded-2xl border border-[#dce8df] bg-[#f1f6f2] px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8eae98] hover:bg-[#e8f1ea] hover:shadow-md"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${stat.bg} ${stat.border} ${stat.color} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={25} strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-2xl font-bold tracking-tight text-[#151515]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-gray-600">
                  {stat.title}
                </p>
                <p className="mt-1 text-xs text-gray-500">{stat.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* category section */}
      <div className="mt-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Shop by Category
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Explore our collections and find your favourites.
            </p>
          </div>

          <Link
            to="/shop"
            className="group flex items-center gap-2 text-sm font-semibold text-lime-400 transition-all hover:gap-3"
          >
            View All
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                to="/shop"
                key={category.name}
                className="group flex items-center justify-between rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-lime-400 hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-900 transition-colors group-hover:text-[#365d24]">
                      {category.name}
                    </h3>

                    <p className="mt-1.5 text-xs text-gray-500">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all duration-300 group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-black">
                  <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
