"use client";

import { useMemo, useState } from "react";

const PHONE = "01873-269752";
const WHATSAPP = "8801873269752";
const EMAIL = "sekhmaruf132@gmail.com";
const ADDRESS = "Jatrabri, Shonirakhra, 1236, Dhaka, Bangladesh";
const MAP = "https://www.google.com/maps/search/?api=1&query=Jatrabri%2C+Shonirakhra%2C+1236%2C+Dhaka%2C+Bangladesh";

const products = [
  { name: "B72-B True Wireless Bluetooth Earbuds", category: "Earbuds" },
  { name: "Anker 900H BT Diamond Neckband", category: "Neckband" },
  { name: "Oraimo 700H Neckband", category: "Neckband" },
  { name: "Hoco. 900H BT Diamond", category: "Neckband" },
  { name: "B44 True Wireless Stereo Sound", category: "Earbuds" },
  { name: "K8 Sport Wireless Stereo Bass Earbuds", category: "Earbuds" },
  { name: "B39 Wireless Earbuds", category: "Earbuds" },
  { name: "B72 Wireless Earbuds", category: "Earbuds" },
  { name: "B43 TWS", category: "Earbuds" },
  { name: "B45 TWS", category: "Earbuds" },
  { name: "U39 Wireless Earbuds", category: "Earbuds" },
  { name: "Hoco. Gaming W117 RGB Gaming Headphones", category: "Headphones" },
  { name: "OnePlus Air Pods-Pro", category: "Earbuds" },
  { name: "Redington Gold & Rose Gold Shining Earbuds", category: "Earbuds" },
  { name: "Oraimo Necklace Lite OEB-311", category: "Neckband" },
  { name: "P9 Wireless Headphones", category: "Headphones" },
  { name: "Hoco. W35 Max Wireless Headphones", category: "Headphones" },
  { name: "JBL by Harman 881A Athlete Bluetooth Headset", category: "Headphones" },
  { name: "CYXG X73 TWS Earbuds", category: "Earbuds" },
  { name: "CYXG Q10 Wireless 6.1 (2 in 1 Earbuds)", category: "Earbuds" },
  { name: "Redington Shining Earbuds - Copper, Gold, Silver & Rose Gold", category: "Earbuds" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<string[]>([]);

  const filtered = useMemo(() => products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  ), [search, category]);

  const orderLink = (name: string) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Glacier Accessories! I want to order: " + name)}`;

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      <div className="border-b border-[#c9a45c]/20 bg-[#17140e] px-4 py-2 text-center text-xs text-gray-300 sm:text-sm">
        Premium Audio Accessories | Jatrabari, Dhaka | Call: {PHONE}
      </div>

      <header className="sticky top-0 z-40 border-b border-[#c9a45c]/20 bg-black/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
          <a href="#home" className="text-lg font-black tracking-wider text-[#d9b66f] sm:text-xl">
            GLACIER <span className="text-white">ACCESSORIES</span>
          </a>
          <nav className="hidden gap-6 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-[#d9b66f]">Home</a>
            <a href="#products" className="hover:text-[#d9b66f]">Products</a>
            <a href="#about" className="hover:text-[#d9b66f]">About</a>
            <a href="#contact" className="hover:text-[#d9b66f]">Contact</a>
          </nav>
          <a href="#products" className="rounded-full border border-[#d9b66f] px-4 py-2 text-xs font-bold text-[#d9b66f] sm:text-sm">
            Cart ({cart.length})
          </a>
        </div>
      </header>

      <section id="home" className="relative border-b border-[#c9a45c]/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(185,145,65,0.2),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-[#d9b66f]">
              Premium Audio Collection
            </p>
            <h1 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              SOUND THAT
              <span className="block text-[#d9b66f]">MOVES YOU.</span>
            </h1>
            <p className="mt-6 max-w-lg leading-8 text-gray-400">
              Discover wireless earbuds, headphones and neckbands.
              Find your perfect sound with Glacier Accessories.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="rounded-full bg-[#d5b36c] px-7 py-3 font-bold text-black hover:bg-[#f0d18d]">
                Explore Products
              </a>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-7 py-3 font-semibold hover:border-[#d5b36c] hover:text-[#d5b36c]">
                Chat With Us
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-[#d5b36c]/30 bg-gradient-to-br from-[#292319] via-[#151515] to-black p-10 text-center shadow-2xl shadow-[#d5b36c]/10">
            <div className="text-8xl">🎧</div>
            <p className="mt-7 text-xs tracking-[0.35em] text-[#d5b36c]">GLACIER COLLECTION</p>
            <h2 className="mt-3 text-3xl font-bold">Feel Every Beat</h2>
            <p className="mt-3 text-gray-400">Your audio. Your style. Your choice.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 py-10 sm:grid-cols-3">
        {[
          ["✦", "Audio Collection", "Earbuds, headphones and neckbands"],
          ["♡", "Customer Support", "Contact us for product information"],
          ["⌖", "Visit Our Shop", "Find us in Jatrabari, Dhaka"],
        ].map(([icon, title, desc]) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-[#121212] p-6">
            <div className="text-3xl text-[#d5b36c]">{icon}</div>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.3em] text-[#d5b36c]">OUR COLLECTION</p>
          <h2 className="mt-2 text-4xl font-black">Our Products</h2>
          <p className="mt-2 text-gray-500">Choose a product and order directly on WhatsApp.</p>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your product..."
          className="mb-5 w-full rounded-xl border border-white/10 bg-[#141414] px-5 py-4 text-white outline-none focus:border-[#d5b36c]"
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Earbuds", "Neckband", "Headphones"].map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`rounded-full px-5 py-2 text-sm ${category === c ? "bg-[#d5b36c] font-bold text-black" : "border border-white/15 text-gray-300 hover:border-[#d5b36c]"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <article key={p.name} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition hover:-translate-y-1 hover:border-[#d5b36c]/60">
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#292319] to-[#101010]">
                <span className="text-7xl transition group-hover:scale-110">
                  {p.category === "Headphones" ? "🎧" : p.category === "Neckband" ? "🎵" : "🎶"}
                </span>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#d5b36c]">{p.category}</span>
                <h3 className="mt-2 min-h-12 font-bold leading-6">{p.name}</h3>
                <p className="mt-3 text-sm text-gray-400">Price: Contact us</p>
                <button onClick={() => setCart((old) => [...old, p.name])}
                  className="mt-4 w-full rounded-xl border border-[#d5b36c] py-3 text-sm font-bold text-[#d5b36c] hover:bg-[#d5b36c] hover:text-black">
                  Add to Cart
                </button>
                <a href={orderLink(p.name)} target="_blank" rel="noreferrer"
                  className="mt-2 block w-full rounded-xl bg-[#20c766] py-3 text-center text-sm font-bold text-white hover:bg-[#19ad57]">
                  Order on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="py-12 text-center text-gray-400">No products found.</p>}
      </section>

      <section id="about" className="border-y border-white/10 bg-[#101010] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold tracking-[0.35em] text-[#d5b36c]">ABOUT US</p>
          <h2 className="mt-3 text-4xl font-black">Glacier Accessories</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Your destination for wireless earbuds, headphones and neckbands.
            Explore our collection and contact us for product information and availability.
          </p>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-[#d5b36c] px-8 py-3 font-bold text-black">
            Talk to Our Team
          </a>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-[0.35em] text-[#d5b36c]">GET IN TOUCH</p>
          <h2 className="mt-3 text-4xl font-black">Contact & Shop Location</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-5 rounded-2xl border border-white/10 bg-[#121212] p-7">
            <h3 className="text-2xl font-bold text-[#d5b36c]">Shop Information</h3>
            <div>
              <p className="text-xs text-gray-500">PHONE NUMBER</p>
              <a className="text-lg hover:text-[#d5b36c]" href="tel:01873269752">{PHONE}</a>
            </div>
            <div>
              <p className="text-xs text-gray-500">WHATSAPP</p>
              <a className="text-lg hover:text-[#d5b36c]" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">+880 1873-269752</a>
            </div>
            <div>
              <p className="text-xs text-gray-500">EMAIL</p>
              <a className="break-all text-lg hover:text-[#d5b36c]" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div>
              <p className="text-xs text-gray-500">SHOP ADDRESS</p>
              <p className="leading-7">{ADDRESS}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">OPENING HOURS</p>
              <p>Always Open</p>
            </div>
            <a href={MAP} target="_blank" rel="noreferrer" className="inline-block rounded-full border border-[#d5b36c] px-5 py-3 font-bold text-[#d5b36c] hover:bg-[#d5b36c] hover:text-black">
              Open Location in Google Maps ↗
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            <iframe title="Glacier Accessories Shop Map"
              src="https://www.google.com/maps?q=Jatrabri%2C%20Shonirakhra%2C%201236%2C%20Dhaka%2C%20Bangladesh&output=embed"
              width="100%" height="100%" className="min-h-[390px] border-0" loading="lazy" />
            <p className="p-4 text-sm text-gray-400">{ADDRESS}</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#d5b36c]/20 bg-black px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-black tracking-wider text-[#d5b36c]">GLACIER ACCESSORIES</h2>
            <p className="mt-2 text-sm text-gray-500">Premium Audio. Everyday Style.</p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-gray-400">
            <a href="#home" className="hover:text-[#d5b36c]">Home</a>
            <a href="#products" className="hover:text-[#d5b36c]">Products</a>
            <a href="#contact" className="hover:text-[#d5b36c]">Contact</a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Glacier Accessories. All rights reserved.
        </div>
      </footer>

      <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Glacier Accessories! I want to place an order.")}`}
        target="_blank" rel="noreferrer"
        className="fixed bottom-5 right-4 z-50 flex items-center gap-2 rounded-full bg-[#20c766] px-5 py-3 font-bold text-white shadow-2xl transition hover:scale-105">
        <span className="text-xl">☏</span> Order on WhatsApp
      </a>
    </main>
  );
}
