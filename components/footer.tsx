import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-4 py-10 text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-xl tracking-[0.16em]">一粒一粒</p>
          <p className="mt-2 text-sm text-paper/80">静かに味わう、大人の和食。</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-paper/90">
          <Link href="/menu">メニュー</Link>
          <Link href="/concept">コンセプト</Link>
          <Link href="/news">お知らせ</Link>
          <Link href="/access">アクセス</Link>
          <a href="https://booking.example.com">ご予約はこちら</a>
        </div>
      </div>
    </footer>
  );
}
