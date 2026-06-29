"use client";

import { useState } from "react";
import { perfumes } from "./data";


export default function Home() {
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(true);
  const [sort, setSort] = useState("cheap");
  const filtered = perfumes.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className={dark ? "min-h-screen bg-zinc-950 text-white" : "min-h-screen bg-white text-black"}>
      <section className="mx-auto max-w-5xl px-6 py-10">
        <nav className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Scently</h1>
          <button
  onClick={() => setDark(!dark)}
  className="rounded-full border border-zinc-700 px-4 py-2 text-sm"
>
  {dark ? "☀️ Light" : "🌙 Dark"}
</button>
        </nav>

        <div className="mt-20 text-center">
          <h2 className="text-5xl font-bold">Porównuj ceny perfum</h2>
          <p className="mt-4 text-zinc-400">
            Sprawdzaj najniższą cenę, cenę za 1 ml i oferty sklepów.
          </p>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Wpisz nazwę perfum..."
            className="mt-10 w-full max-w-xl rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-lg outline-none"
          />
        </div>
<div className="mt-6 flex justify-center gap-3">
  <button
    onClick={() => setSort("cheap")}
    className="rounded-xl border border-zinc-700 px-4 py-2"
  >
    Najtańsze
  </button>

  <button
    onClick={() => setSort("expensive")}
    className="rounded-xl border border-zinc-700 px-4 py-2"
  >
    Najdroższe
  </button>
</div>
        <div className="mt-16 grid gap-6">
          {filtered.map((perfume) => {
            const offers = [...perfume.offers].sort((a, b) =>
  sort === "cheap" ? a.price - b.price : b.price - a.price
);
            const best = offers[0];

            return (
              <div
                key={perfume.name}
                className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <div className="flex gap-6">
                  <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="h-36 w-28 rounded-xl bg-white object-cover p-2"
                  />

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">{perfume.name}</h3>
                    <p className="mt-1 text-zinc-400">{perfume.size} ml</p>

                    <div className="mt-4 rounded-2xl bg-zinc-950 p-4">
                      <p className="text-sm text-zinc-400">Najlepsza oferta</p>
                      <p className="text-3xl font-bold">{best.price} zł</p>
                      <p className="text-zinc-400">
                        {best.shop} • {(best.price / perfume.size).toFixed(2)} zł / ml
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {offers.map((offer) => (
                    <div
                      key={offer.shop}
                      className="flex items-center justify-between rounded-2xl border border-zinc-800 p-4"
                    >
                      <div>
                        <p className="font-semibold">{offer.shop}</p>
                        <p className="text-sm text-zinc-400">
                          {(offer.price / perfume.size).toFixed(2)} zł / ml
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xl font-bold">{offer.price} zł</p>
                        <button
  onClick={() => window.open(offer.url, "_blank")}
  className="mt-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black"
>
                          Idź do sklepu
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}