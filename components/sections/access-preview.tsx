import { FadeIn } from "@/components/ui/fade-in";

export function AccessPreviewSection() {
  return (
    <section className="bg-ink px-4 py-16 pb-28 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs tracking-[0.2em] text-gold">ACCESS</p>
          <h2 className="mt-3 font-serif text-2xl text-paper md:text-4xl">アクセス</h2>
        </FadeIn>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <FadeIn>
            <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-6 text-sm leading-7 text-paper/90">
              <p>住所：大阪府大阪市北区（ダミー）</p>
              <p>営業時間：17:00 - 23:00（L.O 22:00）</p>
              <p>電話：06-0000-0000</p>
              <a href="tel:0600000000" className="inline-block text-gold underline-offset-4 hover:underline">
                お電話でのお問い合わせ
              </a>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <iframe
                title="一粒一粒の地図"
                src="https://www.google.com/maps?q=大阪駅&output=embed"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
