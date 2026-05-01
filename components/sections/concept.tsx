import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";

export function ConceptSection() {
  return (
    <section className="bg-paper px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
          <FadeIn>
            <p className="text-xs tracking-[0.2em] text-wood">CONCEPT</p>
            <h2 className="mt-3 font-serif text-2xl text-ink md:text-4xl">一粒一粒に、丁寧さを。</h2>
            <p className="mt-6 text-sm leading-8 text-ink/80 md:text-base">
              素材の目利き、温度、香り、余白。どれかひとつでも妥協しない姿勢を、料理と空間に込めています。
              大切な人との時間を安心して預けられる店であることが、私たちの約束です。
            </p>
          </FadeIn>
          <FadeIn>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-soft">
              <Image
                src="/images/concept-chef.png"
                alt="シェフがピンセットで一皿ずつ丁寧に仕上げる様子。"
                fill
                sizes="(max-width: 768px) 100vw, 576px"
                className="object-cover object-center"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
