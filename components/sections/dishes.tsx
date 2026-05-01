import Image from "next/image";
import Link from "next/link";
import { dishes } from "@/lib/dummy-data";
import { FadeIn } from "@/components/ui/fade-in";

export function DishesSection() {
  return (
    <section className="bg-ink px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs tracking-[0.2em] text-gold">SIGNATURE</p>
          <h2 className="mt-3 font-serif text-2xl text-paper md:text-4xl">料理</h2>
        </FadeIn>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {dishes.map((dish, index) => (
            <FadeIn key={dish.id} delay={index * 0.08}>
              <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-soft">
                <div className="relative h-64">
                  <Image src={dish.image} alt={dish.name} fill className="object-cover" />
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="font-serif text-xl text-paper">{dish.name}</h3>
                  <p className="text-sm leading-7 text-paper/80">{dish.description}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/menu" className="inline-flex rounded-full border border-gold px-6 py-3 text-sm font-semibold text-gold">
            メニューを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
