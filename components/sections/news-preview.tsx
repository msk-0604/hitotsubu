import Link from "next/link";
import { getNewsList } from "@/lib/microcms";
import { FadeIn } from "@/components/ui/fade-in";

export async function NewsPreviewSection() {
  const news = await getNewsList(3);

  return (
    <section className="bg-paper px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] text-wood">NEWS</p>
              <h2 className="mt-3 font-serif text-2xl text-ink md:text-4xl">お知らせ</h2>
            </div>
            <Link href="/news" className="text-sm text-wood underline-offset-4 hover:underline">
              すべて見る
            </Link>
          </div>
        </FadeIn>
        <div className="mt-8 space-y-4">
          {news.map((item) => (
            <FadeIn key={item.id}>
              <Link href={`/news/${item.slug}`} className="block rounded-xl border border-ink/10 bg-white p-5 transition hover:shadow-soft">
                <p className="text-xs text-ink/60">{new Date(item.publishedAt).toLocaleDateString("ja-JP")}</p>
                <p className="mt-2 text-base text-ink">{item.title}</p>
                <p className="mt-1 text-sm text-ink/70">{item.excerpt}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
