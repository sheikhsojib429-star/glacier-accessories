@'
"use client";

import { useMemo, useState } from "react";

const products = [
  { name: "B72-B True Wireless Bluetooth Earbuds", category: "Earbuds", price: "Price on request" },
  { name: "Anker 900H BT Diamond Neckband", category: "Neckband", price: "Price on request" },
  { name: "Oraimo 700H Neckband", category: "Neckband", price: "Price on request" },
  { name: "Hoco. 900H BT Diamond", category: "Neckband", price: "Price on request" },
  { name: "B44 True Wireless Stereo Sound", category: "Earbuds", price: "Price on request" },
  { name: "K8 Sport Wireless Stereo Bass", category: "Earbuds", price: "Price on request" },
  { name: "B39 Wireless Earbuds", category: "Earbuds", price: "Price on request" },
  { name: "B72 Wireless Earbuds", category: "Earbuds", price: "Price on request" },
  { name: "B43 TWS", category: "Earbuds", price: "Price on request" },
  { name: "B45 TWS", category: "Earbuds", price: "Price on request" },
  { name: "U39 Wireless Earbuds", category: "Earbuds", price: "Price on request" },
  { name: "Hoco. Gaming W117 RGB Headphones", category: "Headphones", price: "Price on request" },
  { name: "OnePlus Air Pods-Pro", category: "Earbuds", price: "Price on request" },
  { name: "Redington Gold & Rose Gold Earbuds", category: "Earbuds", price: "Price on request" },
  { name: "Oraimo Necklace Lite OEB-311", category: "Neckband", price: "Price on request" },
  { name: "P9 Wireless Headphones", category: "Headphones", price: "Price on request" },
  { name: "Hoco. W35 Max Wireless Headphones", category: "Headphones", price: "Price on request" },
  { name: "JBL by Harman 881A Athlete", category: "Headphones", price: "Price on request" },
  { name: "CYXG X73 TWS Earbuds", category: "Earbuds", price: "Price on request" },
  { name: "CYXG Q10 Wireless 6.1 (2 in 1)", category: "Earbuds", price: "Price on request" },
  { name: "Redington Shining Earbuds - Copper, Gold, Silver & Rose Gold", category: "Earbuds", price: "Price on request" },
];

const phone = "01873269752";
const whatsapp = "8801873269752";
const email = "sekhmaruf132@gmail.com";
const address = "Jatrabari, Shonir Akhra, 1236, Dhaka, Bangladesh";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<string[]>([]);

  const filtered = useMemo(() => products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  ), [search, category]);

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="sticky top-0 z-50 border-b border-[#c9a45c]/20 bg-black/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="text-xl font-black tracking-wider text-[#d9b66f]">
            GLACIER <span className="text-white">ACCESSORIES</span>
          </a>
          <nav className="hidden gap-7 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-[#d9b66f]">Home</a>
            <a href="#products" className="hover:text-[#d9b66f]">Products</a>
            <a href="#about" className="hover:text-[#d9b66f]">About</a>
            <a href="#contact" className="hover:text-[#d9b66f]">Contact</a>
          </nav>
          <a href="#products" className="rounded-full border border-[#c9a45c] px-4 py-2 text-sm text-[#e4c47e]">
            Cart ({cart.length})
          </a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden border-b border-[#c9a45c]/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(185,145,65,0.19),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-[#d9b66f]">
              Premium Audio Collection
            </p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              SOUND THAT
              <span className="block text-[#d9b66f]">MOVES YOU.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
              Discover wireless earbuds, headphones and neckbands at Glacier Accessories.
              Find your perfect sound.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#products" className="rounded-full bg-[#d5b36c] px-7 py-3 font-bold text-black hover:bg-[#f0d18d]">
                Explore Products
              </a>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-7 py-3 font-semibold hover:border-[#d5b36c] hover:text-[#d5b36c]">
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-[#d5b36c]/30 bg-gradient-to-br from-[#242019] via-[#121212] to-black p-10 text-center shadow-2xl shadow-[#d5b36c]/10">
            <div className="text-8xl">🎧</div>
            <p className="mt-7 text-sm tracking-[0.35em] text-[#d5b36c]">GLACIER COLLECTION</p>
            <h2 className="mt-3 text-3xl font-bold">Feel Every Beat</h2>
            <p className="mt-3 text-gray-400">Your audio. Your style. Your choice.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 py-10 sm:grid-cols-3">
        {[
          ["✦", "Premium Collection", "Explore our audio accessories"],
          ["♡", "Customer Support", "We are here to help you"],
          ["⌖", "Visit Our Shop", "Find us in Dhaka"],
        ].map(([icon, title, desc]) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-[#111] p-6">
            <div className="text-3xl text-[#d5b36c]">{icon}</div>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-[#d5b36c]">OUR COLLECTION</p>
            <h2 className="mt-2 text-4xl font-black">Featured Products</h2>
            <p className="mt-2 text-gray-500">Find the audio gear that matches your style.</p>
          </div>
          <span className="text-sm text-gray-400">{filtered.length} products</span>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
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
            <article key={p.name} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition hover:-translate-y-1 hover:border-[#d5b36c]/60">
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#27231b] to-[#101010]">
                <span className="text-7xl transition group-hover:scale-110">
                  {p.category === "Headphones" ? "🎧" : p.category === "Neckband" ? "🎵" : "🎶"}
                </span>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#d5b36c]">{p.category}</span>
                <h3 className="mt-2 min-h-12 font-bold leading-6">{p.name}</h3>
                <p className="mt-3 text-sm text-gray-400">{p.price}</p>
                <button onClick={() => setCart((old) => [...old, p.name])}
                  className="mt-5 w-full rounded-xl border border-[#d5b36c] py-3 text-sm font-bold text-[#d5b36c] transition hover:bg-[#d5b36c] hover:text-black">
                  Add to Cart
                </button>
                <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I am interested in " + p.name)}`}
                  target="_blank" rel="noreferrer"
                  className="mt-2 block w-full rounded-xl bg-white/5 py-3 text-center text-sm font-semibold hover:bg-white/10">
                  Ask on WhatsApp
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
          <h2 className="mt-3 text-4xl font-black">Welcome to Glacier Accessories</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Your destination for wireless earbuds, headphones and neckbands.
            Explore our collection and contact us for product information and availability.
          </p>
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-[#d5b36c] px-8 py-3 font-bold text-black">
            Contact Our Shop
          </a>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-[0.35em] text-[#d5b36c]">GET IN TOUCH</p>
          <h2 className="mt-3 text-4xl font-black">Visit or Contact Us</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#111] p-7">
            <h3 className="mb-5 text-2xl font-bold text-[#d5b36c]">Shop Information</h3>
            <p><span className="text-gray-500">Phone:</span> <a className="hover:text-[#d5b36c]" href={`tel:${phone}`}>{phone}</a></p>
            <p><span className="text-gray-500">Email:</span> <a className="break-all hover:text-[#d5b36c]" href={`mailto:${email}`}>{email}</a></p>
            <p><span className="text-gray-500">Address:</span> {address}</p>
            <p><span className="text-gray-500">Opening Hours:</span> Always Open</p>
            <div className="flex flex-wrap gap-3 pt-4">
              <a href={`tel:${phone}`} className="rounded-full bg-[#d5b36c] px-5 py-3 font-bold text-black">Call Now</a>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="rounded-full border border-[#d5b36c] px-5 py-3 font-bold text-[#d5b36c]">WhatsApp</a>
              <a href={`mailto:${email}`} className="rounded-full border border-white/20 px-5 py-3">Email Us</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
            <iframe
              title="Glacier Accessories Google Maps"
              src="https://www.google.com/maps?q=Jatrabari%2C%20Shonir%20Akhra%2C%20Dhaka%2C%20Bangladesh&output=embed"
              width="100%" height="100%" className="min-h-[350px] border-0"
              loading="lazy" allowFullScreen
            />
            <div className="p-4">
              <p className="text-sm text-gray-400">{address}</p>
              <a className="mt-2 inline-block text-sm font-bold text-[#d5b36c] underline"
                href="https://www.google.com/maps/search/?api=1&query=Jatrabari%2C+Shonir+Akhra%2C+Dhaka%2C+Bangladesh"
                target="_blank" rel="noreferrer">Open Google Maps ↗</a>
            </div>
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
        <p className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-center text-xs text-gray-600">
          © {2026} Glacier Accessories. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
'@ | Set-Content -Path .\src\app\page.tsx -Encoding utf8
