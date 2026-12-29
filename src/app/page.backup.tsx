"use client";

import { useState } from "react";

const products = [
  { name: "B72-B True Wireless Bluetooth Earbuds", category: "Earbuds", price: 0 },
  { name: "Anker 900H BT Diamond", category: "Neckbands", price: 0 },
  { name: "Oraimo 700H Neckband", category: "Neckbands", price: 0 },
  { name: "Hoco. 900H BT Diamond", category: "Neckbands", price: 0 },
  { name: "B44 True Wireless Stereo Sound", category: "Earbuds", price: 0 },
  { name: "K8 Sport Wireless Stereo Bass", category: "Earbuds", price: 0 },
  { name: "B39 / B72 / B43 TWS / B45 TWS / U39", category: "Earbuds", price: 0 },
  { name: "Hoco. Gaming W117", category: "Headphones", price: 0 },
  { name: "OnePlus Air Pods-Pro", category: "Earbuds", price: 0 },
  { name: "Redington Gold & Rose Gold", category: "Earbuds", price: 0 },
  { name: "Oraimo Necklace Lite OEB-311", category: "Neckbands", price: 0 },
  { name: "P9 Wireless Headphones", category: "Headphones", price: 0 },
  { name: "Hoco. W35 Max", category: "Headphones", price: 0 },
  { name: "JBL by Harman 881A Athlete", category: "Headphones", price: 0 },
  { name: "CYXG X73 TWS Earbuds", category: "Earbuds", price: 0 },
  { name: "CYXG Q10 Wireless 6.1", category: "Earbuds", price: 0 },
  { name: "Redington Shining Earbuds", category: "Earbuds", price: 0 },
];

const categories = ["All", "Earbuds", "Neckbands", "Headphones"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<string[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#090909] text-white">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-[#C5A46D]/20 bg-[#090909]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#" className="text-2xl font-serif tracking-[5px] text-[#D6B77A]">
            GLACIER
          </a>

          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            <a href="#" className="hover:text-[#D6B77A]">Home</a>
            <a href="#collection" className="hover:text-[#D6B77A]">Collection</a>
            <a href="#about" className="hover:text-[#D6B77A]">About</a>
            <a href="#contact" className="hover:text-[#D6B77A]">Contact</a>
          </div>

          <a href="#collection" className="border border-[#D6B77A] px-4 py-2 text-xs text-[#D6B77A]">
            CART ({cart.length})
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#242019] via-[#11100e] to-[#090909] px-6 text-center">
        <div className="absolute h-80 w-80 rounded-full bg-[#C5A46D]/10 blur-[100px]" />

        <div className="relative z-10 max-w-3xl">
          <p className="mb-7 text-xs tracking-[7px] text-[#D6B77A]">
            THE ART OF PREMIUM AUDIO
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-8xl">
            Experience
            <span className="block italic text-[#D6B77A]">
              True Luxury.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
            Discover a curated collection of premium wireless
            earbuds, headphones and accessories.
          </p>

          <a
            href="#collection"
            className="mt-10 inline-block bg-[#D6B77A] px-10 py-4 text-xs font-semibold tracking-[3px] text-black transition hover:bg-white"
          >
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="grid grid-cols-1 gap-5 border-y border-white/10 px-6 py-9 text-center sm:grid-cols-3">
        <div>
          <p className="text-[#D6B77A]">✧ PREMIUM COLLECTION</p>
          <p className="mt-2 text-xs text-gray-500">Carefully selected products</p>
        </div>
        <div>
          <p className="text-[#D6B77A]">✧ QUALITY EXPERIENCE</p>
          <p className="mt-2 text-xs text-gray-500">Style meets technology</p>
        </div>
        <div>
          <p className="text-[#D6B77A]">✧ CUSTOMER SUPPORT</p>
          <p className="mt-2 text-xs text-gray-500">We're here to help</p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="collection" className="mx-auto max-w-7xl px-5 py-24">

        <div className="mb-12 text-center">
          <p className="text-xs tracking-[5px] text-[#D6B77A]">
            DISCOVER OUR PRODUCTS
          </p>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            The Collection
          </h2>
          <p className="mt-4 text-sm text-gray-500">
            Premium accessories for everyday elegance.
          </p>
        </div>

        {/* SEARCH */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your favourite product..."
          className="mb-8 w-full border border-white/15 bg-[#141414] px-5 py-4 text-sm outline-none focus:border-[#D6B77A]"
        />

        {/* FILTER */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`border px-5 py-3 text-xs tracking-wider transition ${
                category === item
                  ? "border-[#D6B77A] bg-[#D6B77A] text-black"
                  : "border-white/20 text-gray-300 hover:border-[#D6B77A]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredProducts.map((product, index) => (
            <article
              key={product.name}
              className="group border border-white/10 bg-[#111111] transition duration-300 hover:-translate-y-1 hover:border-[#D6B77A]/60"
            >
              <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[#29251e] to-[#101010]">
                <span className="font-serif text-7xl text-[#D6B77A]/70 transition duration-500 group-hover:scale-110">
                  {product.category === "Headphones" ? "♫" : "◈"}
                </span>
              </div>

              <div className="p-5">
                <p className="text-[10px] tracking-[3px] text-[#D6B77A]">
                  {product.category.toUpperCase()}
                </p>

                <h3 className="mt-3 min-h-12 text-sm leading-6 text-white">
                  {product.name}
                </h3>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="text-xs text-gray-400">
                    Price on request
                  </span>

                  <button
                    onClick={() => setCart((old) => [...old, product.name])}
                    className="border border-[#D6B77A] px-3 py-2 text-[10px] tracking-wider text-[#D6B77A] transition hover:bg-[#D6B77A] hover:text-black"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </article>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="py-16 text-center text-gray-400">
            No products found.
          </p>
        )}

        <p className="mt-10 text-center text-xs text-gray-500">
          Showing {filteredProducts.length} products
        </p>

      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-[#D6B77A]/20 bg-[#12110f] px-6 py-24 text-center">
        <p className="text-xs tracking-[5px] text-[#D6B77A]">
          ABOUT GLACIER
        </p>

        <h2 className="mt-6 font-serif text-4xl">
          Elegance in Every Detail.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400">
          GLACIER brings together modern technology and
          sophisticated style. Explore our selection of
          audio accessories designed for your lifestyle.
        </p>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#070707] px-6 py-16 text-center">
        <h2 className="font-serif text-3xl tracking-[6px] text-[#D6B77A]">
          GLACIER
        </h2>

        <p className="mt-5 text-xs tracking-widest text-gray-500">
          PREMIUM ACCESSORIES
        </p>

        <div className="mt-9 flex justify-center gap-7 text-xs text-gray-400">
          <a href="#" className="hover:text-[#D6B77A]">Home</a>
          <a href="#collection" className="hover:text-[#D6B77A]">Shop</a>
          <a href="#about" className="hover:text-[#D6B77A]">About</a>
          <a href="#contact" className="hover:text-[#D6B77A]">Contact</a>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 text-xs text-gray-600">
          © 2026 GLACIER. All Rights Reserved.
        </div>
      </footer>

    </main>
  );
}