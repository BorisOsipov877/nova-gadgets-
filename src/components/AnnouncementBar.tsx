export default function AnnouncementBar() {
  return (
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 bg-ink px-6 py-2.5 text-center text-[12.5px] tracking-wide text-white">
      <span>Free 2-day shipping on orders over $50</span>
      <span className="opacity-35">•</span>
      <span>30-day easy returns</span>
      <span className="hidden opacity-35 sm:inline">•</span>
      <span className="hidden sm:inline">Prices in USD — tax shown at checkout</span>
    </div>
  );
}
