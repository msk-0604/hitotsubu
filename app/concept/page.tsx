import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "コンセプト",
  description: "一粒一粒のコンセプトページです。",
  path: "/concept"
});

export default function ConceptPage() {
  return (
    <section className="bg-paper px-4 py-12 pb-28 text-ink md:py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-serif text-3xl md:text-4xl">コンセプト</h1>
        <div className="mt-8 space-y-6 rounded-xl border border-ink/10 bg-white p-7 text-sm leading-8 md:text-base">
          <p>
            一粒一粒は、素材の選定から火入れ、器、余韻まで、すべてを「一皿ごと」に丁寧に整えることを大切にしています。
          </p>
          <p>
            派手さよりも静かな美味しさ。会話が自然に深まる空間で、デートや会食にふさわしい時間をご提供します。
          </p>
          <p>忙しい日常の中で、心と体を整えるひとときをお過ごしください。</p>
        </div>
      </div>
    </section>
  );
}
