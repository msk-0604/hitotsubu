import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "アクセス",
  description: "一粒一粒へのアクセス情報です。",
  path: "/access"
});

export default function AccessPage() {
  return (
    <section className="bg-paper px-4 py-12 pb-28 text-ink md:py-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-3xl md:text-4xl">アクセス</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-ink/10 bg-white p-6 text-sm leading-8">
            <p>住所：大阪府大阪市北区（ダミー）</p>
            <p>営業時間：17:00 - 23:00（L.O 22:00）</p>
            <p>定休日：日曜日</p>
            <p>電話：06-0000-0000</p>
            <a href="tel:0600000000" className="text-wood underline-offset-4 hover:underline">
              お電話でのお問い合わせ
            </a>
          </div>
          <div className="overflow-hidden rounded-xl border border-ink/10">
            <iframe
              title="一粒一粒 地図"
              src="https://www.google.com/maps?q=大阪駅&output=embed"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
