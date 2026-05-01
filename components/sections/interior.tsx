import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";

const interiorSrc = "/images/hero-interior.png";

export function InteriorSection() {
  return (
    <section className="bg-ink px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs tracking-[0.2em] text-gold">INTERIOR</p>
          <h2 className="mt-3 font-serif text-2xl text-paper md:text-4xl">店内</h2>
          <p className="mt-4 text-sm leading-7 text-paper/80">
            木のカウンターと、奥に広がる厨房。会話を妨げない距離感で、デートや会食にふさわしい静けさを。
          </p>
        </FadeIn>
        <FadeIn className="mt-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-[21/9]">
            <Image
              src={interiorSrc}
              alt="一粒一粒の店内。カウンター席と厨房の灯り。"
              fill
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover object-center"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
