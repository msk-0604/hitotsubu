import Image from "next/image";
import { dishes } from "@/lib/dummy-data";
import {
  courseLead,
  courses,
  drinks,
  pairing,
  sakeWine,
  softDrinks
} from "@/lib/menu-data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "メニュー",
  description:
    "一粒一粒のコース（Short / Standard / Premium）、ペアリング、ドリンク・日本酒・ワイン・ソフトドリンクのご案内です。",
  path: "/menu"
});

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-xs font-medium tracking-[0.28em] text-wood">{children}</p>
  );
}

function PriceRow({ name, price }: { name: string; price: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink/5 py-3 last:border-0">
      <span className="text-sm text-ink/90">{name}</span>
      <span className="shrink-0 font-medium tabular-nums text-ink">{price}</span>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="bg-paper pb-28 text-ink md:pb-20">
      <section className="border-b border-ink/10 px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-serif text-3xl md:text-4xl">メニュー</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/70">
            季節により内容・価格が変わる場合がございます。アレルギー・苦手な食材はご予約時にお申し付けください。
          </p>
        </div>
      </section>

      <section id="course" className="scroll-mt-24 px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>COURSE</SectionLabel>
          <h2 className="mt-2 font-serif text-2xl text-ink md:text-3xl">コース</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/80 md:text-base">{courseLead}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {courses.map((c) => (
              <article
                key={c.id}
                className="flex flex-col rounded-xl border border-ink/10 bg-white p-6 shadow-soft md:p-7"
              >
                <h3 className="font-serif text-lg text-ink md:text-xl">{c.name}</h3>
                <p className="mt-3 text-lg font-semibold tabular-nums text-wood">{c.priceLabel}</p>
                <p className="mt-4 flex-1 text-sm leading-7 text-ink/75">{c.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pairing" className="scroll-mt-24 border-t border-ink/10 bg-white/60 px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>PAIRING</SectionLabel>
          <h2 className="mt-2 font-serif text-2xl text-ink md:text-3xl">{pairing.title}</h2>
          <p className="mt-4 text-lg font-semibold tabular-nums text-wood">{pairing.priceLabel}</p>
          <ul className="mt-6 max-w-2xl space-y-2 text-sm leading-7 text-ink/80 md:text-base">
            {pairing.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/10 px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>SIGNATURE</SectionLabel>
          <h2 className="mt-2 font-serif text-2xl text-ink md:text-3xl">料理の一例</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {dishes.map((dish) => (
              <article key={dish.id} className="overflow-hidden rounded-xl border border-ink/10 bg-white">
                <div className="relative h-56">
                  <Image src={dish.image} alt={dish.name} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl">{dish.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink/80">{dish.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="drink" className="scroll-mt-24 border-t border-ink/10 px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>DRINK</SectionLabel>
          <h2 className="mt-2 font-serif text-2xl text-ink md:text-3xl">ドリンク</h2>

          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="font-serif text-lg text-ink">Beer</h3>
              <div className="mt-2">
                {drinks.beer.map((row) => (
                  <PriceRow key={row.name} name={row.name} price={row.price} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-serif text-lg text-ink">Highball</h3>
              <div className="mt-2">
                {drinks.highball.map((row) => (
                  <PriceRow key={row.name} name={row.name} price={row.price} />
                ))}
              </div>
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <h3 className="font-serif text-lg text-ink">Whisky</h3>
              <div className="mt-2">
                {drinks.whisky.map((row) => (
                  <PriceRow key={row.name} name={row.name} price={row.price} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sake-wine" className="scroll-mt-24 border-t border-ink/10 bg-white/60 px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>SAKE / WINE</SectionLabel>
          <h2 className="mt-2 font-serif text-2xl text-ink md:text-3xl">日本酒・ワイン</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-ink/10 bg-paper p-6 md:p-8">
              <h3 className="font-serif text-lg text-ink">SAKE</h3>
              <p className="mt-4 text-sm leading-7 text-ink/85 md:text-base">{sakeWine.sake}</p>
            </div>
            <div className="rounded-xl border border-ink/10 bg-paper p-6 md:p-8">
              <h3 className="font-serif text-lg text-ink">WINE</h3>
              <p className="mt-4 text-sm leading-7 text-ink/85 md:text-base">{sakeWine.wineGlass}</p>
              <p className="mt-3 text-sm leading-7 text-ink/85 md:text-base">{sakeWine.champagne}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="soft-drink" className="scroll-mt-24 border-t border-ink/10 px-4 py-12 md:pb-20 md:pt-16">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>SOFT DRINK</SectionLabel>
          <h2 className="mt-2 font-serif text-2xl text-ink md:text-3xl">ソフトドリンク</h2>
          <div className="mt-8 max-w-xl">
            {softDrinks.map((row) => (
              <PriceRow key={row.name} name={row.name} price={row.price} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
