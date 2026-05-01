export type CourseItem = {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
};

export const courseLead =
  "旬の食材を贅沢に使用した五感で楽しむコース";

export const courses: CourseItem[] = [
  {
    id: "short",
    name: "Short Course",
    priceLabel: "¥8,800（税込）",
    description:
      "フォアグラや鮑などの人気食材と、旬の魚・野菜を織り交ぜたカジュアルコース"
  },
  {
    id: "standard",
    name: "Standard Course",
    priceLabel: "¥13,200（税込）",
    description:
      "一粒一粒の魅力を存分に味わえる定番コース。季節の食材を贅沢に使用したフルコース"
  },
  {
    id: "premium",
    name: "Premium Course",
    priceLabel: "¥19,800（税込）",
    description:
      "フォアグラ・鮑・穴子・ホタルイカなど旬の高級食材を使用。ワイン・日本酒とのペアリングも楽しめる特別コース"
  }
];

export const pairing = {
  title: "ペアリング",
  priceLabel: "¥6,600（税込）",
  lines: [
    "本日のコースに合わせて厳選したワイン・日本酒を5〜6杯ご提供",
    "料理との調和を最大限に引き出します"
  ]
};

export const drinks = {
  beer: [{ name: "生ビール", price: "¥880" }],
  highball: [{ name: "赤屋根 山椒ハイボール", price: "¥1,100" }],
  whisky: [
    { name: "山崎12年", price: "¥2,420" },
    { name: "響", price: "¥1,628" },
    { name: "余市", price: "¥1,628" },
    { name: "山崎", price: "¥1,628" },
    { name: "白州", price: "¥1,628" },
    { name: "竹鶴", price: "¥1,628" },
    { name: "知多", price: "¥1,375" }
  ]
};

export const sakeWine = {
  sake: "日本酒　¥990〜",
  wineGlass: "グラスワイン（赤・白）　¥1,320〜",
  champagne: "シャンパン　¥1,980〜"
};

export const softDrinks = [
  { name: "ノンアルコールシャンパン", price: "¥1,408" },
  { name: "ノンアルコールワイン", price: "¥990" },
  { name: "宇治玉露茶", price: "¥880" },
  { name: "ミネラルウォーター（ガス有 / 無）", price: "¥880" },
  { name: "能勢ジンジャエール", price: "¥660" }
];
