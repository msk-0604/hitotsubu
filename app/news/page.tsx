import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { getNewsList } from "@/lib/microcms";

export const metadata = buildMetadata({
  title: "お知らせ",
  description: "一粒一粒のお知らせ一覧です。",
  path: "/news"
});

export default async function NewsPage() {
  const news = await getNewsList(20);

  return (
    <section className="bg-paper px-4 py-12 pb-28 text-ink md:py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-serif text-3xl md:text-4xl">お知らせ</h1>
        <div className="mt-8 space-y-4">
          {news.map((item) => (
            <Link key={item.id} href={`/news/${item.slug}`} className="block rounded-xl border border-ink/10 bg-white p-5">
              <p className="text-xs text-ink/60">{new Date(item.publishedAt).toLocaleDateString("ja-JP")}</p>
              <p className="mt-2 text-lg">{item.title}</p>
              <p className="mt-1 text-sm text-ink/70">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
