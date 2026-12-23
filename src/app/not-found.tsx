import Link from "next/link";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SeasonalText from "@/components/seasonalText";
import { ArrowLeftIcon } from "@/components/icons";

// The "0" in 404 becomes a bauble, a firework or a heart in season.
const zero = "inline-block h-[0.8em] w-[0.8em] align-[-0.06em]";

const bauble = (
  <svg viewBox="0 0 48 48" className={zero} aria-hidden="true">
    <rect x="20" y="2" width="8" height="7" rx="1.5" fill="#e8cf8f" />
    <circle cx="24" cy="28" r="18" fill="#ff7077" />
    <path
      d="M10 28a14 14 0 0 1 28 0"
      fill="none"
      stroke="#fff"
      strokeOpacity=".5"
      strokeWidth="3"
    />
    <path d="M8 31q8 6 16 0t16 0" fill="none" stroke="#e8cf8f" strokeWidth="3" />
  </svg>
);
const burst = (
  <svg
    viewBox="0 0 48 48"
    className={zero}
    aria-hidden="true"
    stroke="#b8a9ff"
    strokeWidth="3"
    strokeLinecap="round"
  >
    {Array.from({ length: 12 }, (_, i) => (
      <line
        key={i}
        x1="24"
        y1="9"
        x2="24"
        y2="2"
        transform={`rotate(${i * 30} 24 24) translate(0 ${i % 2 ? 4 : 0})`}
      />
    ))}
    <circle cx="24" cy="24" r="5" fill="#e8cf8f" stroke="none" />
  </svg>
);
const heart = (
  <svg viewBox="0 0 48 48" className={zero} aria-hidden="true">
    <path d="M24 42C6 28 4 16 12 10c5-3 10 0 12 5 2-5 7-8 12-5 8 6 6 18-12 32Z" fill="#ff7fa3" />
  </svg>
);

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-content flex-col gap-5 px-5 py-20 md:px-8 md:py-32">
        <span className="font-mono text-[13px] text-muted">/404 · page not found</span>
        <h1 className="font-display text-[88px] leading-none font-bold tracking-[-0.04em] md:text-[160px]">
          4
          <SeasonalText base="0" christmas={bauble} newYear={burst} valentines={heart} />4
        </h1>
        <p className="max-w-[48ch] text-[17px] text-soft md:text-xl">
          <SeasonalText
            base="This page doesn't exist, or it moved."
            christmas="This page went up the chimney and hasn't come back."
            newYear="This page didn't make it into the new year."
            valentines="This page stood us up. It's not you, it's a broken link."
          />
        </p>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 self-start rounded-[10px] bg-accent-button px-5.5 font-medium text-on-accent hover:bg-accent-button-hover hover:text-on-accent"
        >
          <ArrowLeftIcon /> Back to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
