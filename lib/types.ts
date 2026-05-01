export type NewsItem = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt: string;
  content?: string;
};

export type Dish = {
  id: string;
  name: string;
  description: string;
  image: string;
};
