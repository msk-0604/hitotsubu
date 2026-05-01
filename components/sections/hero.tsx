import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden">
      <Image
        src="/images/hero-interior.png"
        alt="一粒一粒の店内。カウンター越しに見える厨房と、落ち着いた灯りの大人の空間。"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div className="absolute inset-0 z-[1] bg-black/55" />
      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col items-start justify-center px-4 pb-20 pt-20 text-paper">
        <p className="mb-5 text-xs tracking-[0.24em] text-paper/80">HITOTSUBU12 OSAKA</p>
        <h1 className="max-w-3xl font-serif text-3xl leading-relaxed md:text-5xl">
          一皿ずつ、ちゃんと美味しい。<br />
          静かに味わう、大人の和食。
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-8 text-paper/85 md:text-base">
          素材・火入れ・余韻まで丁寧に仕上げる、会話を邪魔しない上質な時間。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://booking.example.com" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink">
            ご予約はこちら
          </a>
          <Link href="/menu" className="rounded-full border border-paper/70 px-6 py-3 text-sm font-semibold text-paper">
            メニューを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
