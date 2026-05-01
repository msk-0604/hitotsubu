import { FadeIn } from "@/components/ui/fade-in";

const scenes = ["デート", "会食", "一人飲み"];

export function ScenesSection() {
  return (
    <section className="bg-paper px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-xs tracking-[0.2em] text-wood">SCENE</p>
          <h2 className="mt-3 font-serif text-2xl text-ink md:text-4xl">利用シーン</h2>
        </FadeIn>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {scenes.map((scene) => (
            <FadeIn key={scene}>
              <div className="rounded-xl border border-ink/10 bg-white p-8 text-center shadow-soft">
                <p className="font-serif text-2xl text-ink">{scene}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
