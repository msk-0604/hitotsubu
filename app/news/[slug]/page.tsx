import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getNewsDetail, getNewsList } from "@/lib/microcms";

export async function generateStaticParams() {
  const news = await getNewsList(30);
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getNewsDetail(slug);
  if (!item) return buildMetadata({ title: "お知らせ", description: "お知らせページ", path: `/news/${slug}` });
  return buildMetadata({
    title: item.title,
    description: item.excerpt || "一粒一粒のお知らせ",
    path: `/news/${slug}`
  });
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getNewsDetail(slug);
  if (!item) notFound();

  return (
    <article className="bg-paper px-4 py-12 pb-28 text-ink md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs text-ink/60">{new Date(item.publishedAt).toLocaleDateString("ja-JP")}</p>
        <h1 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">{item.title}</h1>
        <div className="mt-8 rounded-xl border border-ink/10 bg-white p-6 text-sm leading-8 text-ink/90">
          {item.content || item.excerpt}
        </div>
      </div>
    </article>
  );
}
