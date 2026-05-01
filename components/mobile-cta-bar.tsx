export function MobileCtaBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-black/20 bg-paper/95 p-2 backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2 text-center text-xs font-medium">
        <a href="tel:0600000000" className="rounded-lg bg-ink px-2 py-3 text-paper">
          電話
        </a>
        <a href="/access" className="rounded-lg bg-white px-2 py-3 text-ink">
          アクセス
        </a>
        <a href="https://booking.example.com" className="rounded-lg bg-gold px-2 py-3 text-ink">
          予約
        </a>
      </div>
    </div>
  );
}
