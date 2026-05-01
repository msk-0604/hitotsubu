import { Dish, NewsItem } from "@/lib/types";

export const dishes: Dish[] = [
  {
    id: "1",
    name: "肉料理",
    description: "火入れと余熱を見極めた一皿。旨みが静かに広がる、メインの時間。",
    image: "/images/dish-steak.png"
  },
  {
    id: "2",
    name: "土鍋ご飯",
    description: "焼き鮭と一粒一粒のご飯。締めまで丁寧に、体温のようにあたたかく。",
    image: "/images/dish-donabe.png"
  },
  {
    id: "3",
    name: "前菜・酒肴",
    description: "ピンセットで仕立てる繊細さ。季節の彩りを、一口ずつ丁寧に。",
    image: "/images/concept-chef.png"
  }
];

export const fallbackNews: NewsItem[] = [
  {
    id: "n1",
    title: "4月の営業日について",
    slug: "april-schedule",
    excerpt: "GW期間中の営業時間をご案内します。",
    publishedAt: "2026-04-20T10:00:00.000Z",
    content: "営業時間は17:00-23:00（L.O 22:00）です。"
  },
  {
    id: "n2",
    title: "春のおすすめコース開始",
    slug: "spring-course",
    excerpt: "旬食材を使ったコースの提供を開始しました。",
    publishedAt: "2026-04-12T10:00:00.000Z",
    content: "前日までのご予約で承ります。"
  },
  {
    id: "n3",
    title: "ご予約について",
    slug: "reservation-info",
    excerpt: "当日のご予約はお電話にてお願いします。",
    publishedAt: "2026-04-02T10:00:00.000Z",
    content: "混雑時はお席のお時間を2時間制とさせていただきます。"
  }
];
