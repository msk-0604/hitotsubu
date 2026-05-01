import { createClient } from "microcms-js-sdk";
import { fallbackNews } from "@/lib/dummy-data";
import { NewsItem } from "@/lib/types";

type MicroCmsNews = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  content?: string;
};

const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN;
const apiKey = process.env.MICROCMS_API_KEY;

const client =
  serviceDomain && apiKey
    ? createClient({
        serviceDomain,
        apiKey
      })
    : null;

export async function getNewsList(limit = 3): Promise<NewsItem[]> {
  if (!client) return fallbackNews.slice(0, limit);
  try {
    const res = await client.getList<MicroCmsNews>({
      endpoint: "news",
      queries: { limit, orders: "-publishedAt" }
    });

    return res.contents.map((item) => ({
      id: item.id,
      title: item.title,
      slug: item.slug,
      publishedAt: item.publishedAt,
      excerpt: item.excerpt ?? "",
      content: item.content ?? ""
    }));
  } catch {
    return fallbackNews.slice(0, limit);
  }
}

export async function getNewsDetail(slug: string): Promise<NewsItem | null> {
  if (!client) return fallbackNews.find((item) => item.slug === slug) ?? null;
  try {
    const res = await client.getList<MicroCmsNews>({
      endpoint: "news",
      queries: { filters: `slug[equals]${slug}`, limit: 1 }
    });
    const item = res.contents[0];
    if (!item) return null;
    return {
      id: item.id,
      title: item.title,
      slug: item.slug,
      publishedAt: item.publishedAt,
      excerpt: item.excerpt ?? "",
      content: item.content ?? ""
    };
  } catch {
    return fallbackNews.find((item) => item.slug === slug) ?? null;
  }
}
