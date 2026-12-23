import NewYearCopy from "@/components/newYearCopy";

// Full-width banners shown under the navbar on the home page. The
// season variants show the one that matches <html data-theme>.

// ---- Women's Month awareness banner: edit the words and picture here ----------

export const awareness = {
  eyebrow: "Women's Month · 9 August",
  slogan: "Wathint' abafazi, wathint' imbokodo.",
  sloganMeaning: "You strike a woman, you strike a rock. The 1956 women's march song.",
  quote:
    "Freedom cannot be achieved unless the women have been emancipated from all forms of oppression.",
  attribution: "Nelson Mandela, opening of the first democratic Parliament, 1994",
  message:
    "Gender-based violence and femicide are a national crisis. Speak up, believe survivors, and check on the women in your life.",
  // Put a picture in /public (e.g. "/womens-day.jpg") and set the path to use it
  // instead of the drawn illustration.
  imageSrc: null as string | null,
  imageAlt: "Women standing together, holding hands",
};

// TODO before release: a person must confirm every number below (and the
// *120*7867# USSD code further down) is current. Helplines change, and a wrong
// number here could cost someone help when they need it most.
const helplines = [
  { label: "GBV Command Centre, free, 24 hours", value: "0800 428 428", href: "tel:0800428428" },
  { label: "Stop Gender Violence helpline", value: "0800 150 150", href: "tel:0800150150" },
  { label: "Police", value: "10111", href: "tel:10111" },
];

// Seven women holding hands. Hair shapes differ so the silhouettes read as individuals.
const chain = [
  { x: 52, head: 118, hair: "afro" },
  { x: 118, head: 108, hair: "bun" },
  { x: 184, head: 122, hair: "doek" },
  { x: 250, head: 104, hair: "long" },
  { x: 316, head: 120, hair: "afro" },
  { x: 382, head: 110, hair: "bun" },
  { x: 448, head: 118, hair: "doek" },
] as const;

function Hair({ x, y, kind, fill }: { x: number; y: number; kind: string; fill: string }) {
  if (kind === "afro") return <circle cx={x} cy={y - 4} r="21" fill={fill} />;
  if (kind === "bun") return <circle cx={x} cy={y - 20} r="8" fill={fill} />;
  if (kind === "doek") return <ellipse cx={x} cy={y - 10} rx="19" ry="12" fill={fill} />;
  return (
    <path
      d={`M${x - 15} ${y} Q${x - 18} ${y + 34} ${x - 12} ${y + 40} L${x + 12} ${y + 40} Q${x + 18} ${y + 34} ${x + 15} ${y}Z`}
      fill={fill}
    />
  );
}

function WomenHoldingHands() {
  const handY = 214;
  return (
    <svg
      viewBox="10 82 480 212"
      className="h-auto w-full"
      role="img"
      aria-label={awareness.imageAlt}
    >
      <rect x="20" y="288" width="460" height="2" rx="1" fill="#c9a8f0" opacity="0.5" />
      {chain.map((f, i) => {
        const fill = i % 2 ? "#d9bdf7" : "#f5ebff";
        const next = chain[i + 1];
        return (
          <g key={f.x}>
            <Hair x={f.x} y={f.head} kind={f.hair} fill={fill} />
            <circle cx={f.x} cy={f.head} r="14" fill={fill} />
            <path
              d={`M${f.x - 15} ${f.head + 20} Q${f.x} ${f.head + 15} ${f.x + 15} ${f.head + 20} L${f.x + 30} 286 L${f.x - 30} 286Z`}
              fill={fill}
            />
            {next ? (
              <>
                <path
                  d={`M${f.x + 13} ${f.head + 28} Q${f.x + 30} ${f.head + 56} ${f.x + 33} ${handY}`}
                  stroke={fill}
                  strokeWidth="9"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M${next.x - 13} ${next.head + 28} Q${next.x - 30} ${next.head + 56} ${f.x + 33} ${handY}`}
                  stroke={i % 2 ? "#f5ebff" : "#d9bdf7"}
                  strokeWidth="9"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx={f.x + 33} cy={handY} r="6.5" fill="#fff" />
              </>
            ) : null}
            {i === 0 ? (
              <path
                d={`M${f.x - 13} ${f.head + 28} L${f.x - 24} ${handY - 4}`}
                stroke={fill}
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
              />
            ) : null}
            {i === chain.length - 1 ? (
              <path
                d={`M${f.x + 13} ${f.head + 28} L${f.x + 24} ${handY - 4}`}
                stroke={fill}
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

function WomensBanner() {
  return (
    <section
      aria-labelledby="awareness-heading"
      className="hidden border-b border-[#6740a0] bg-[#4a1d82] text-white womens:block"
    >
      <div className="mx-auto grid max-w-content gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-14 md:px-8 md:py-20">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-[13px] text-[#eadcff]">{awareness.eyebrow}</p>
          <h2
            id="awareness-heading"
            className="font-display text-[clamp(34px,5.4vw,60px)] leading-[1.04] font-bold tracking-[-0.025em]"
          >
            {awareness.slogan}
          </h2>
          <p className="-mt-3 text-[15px] text-[#eadcff]">{awareness.sloganMeaning}</p>
          <blockquote className="border-l-2 border-[#d9b8ff] pl-5">
            <p className="font-display text-xl leading-snug font-medium md:text-2xl">
              &ldquo;{awareness.quote}&rdquo;
            </p>
            <footer className="mt-3 font-mono text-[13px] text-[#eadcff]">
              {awareness.attribution}
            </footer>
          </blockquote>
          <p className="max-w-[56ch] text-base text-[#f3e9ff]">{awareness.message}</p>
          <ul className="flex flex-col gap-1.5 text-[15px]" aria-label="Help for survivors">
            {helplines.map((line) => (
              <li key={line.value} className="flex flex-wrap gap-x-3">
                <a
                  href={line.href}
                  className="font-mono font-medium text-white underline underline-offset-4 hover:text-[#ffe7a8]"
                >
                  {line.value}
                </a>
                <span className="text-[#eadcff]">{line.label}</span>
              </li>
            ))}
            <li className="flex flex-wrap gap-x-3">
              <span className="font-mono font-medium">*120*7867#</span>
              <span className="text-[#eadcff]">
                Free &ldquo;Please Call Me&rdquo; to the GBV Command Centre
              </span>
            </li>
          </ul>
        </div>
        <div>
          {awareness.imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={awareness.imageSrc}
              alt={awareness.imageAlt}
              className="h-auto w-full rounded-2xl object-cover"
            />
          ) : (
            <WomenHoldingHands />
          )}
        </div>
      </div>
    </section>
  );
}

// ---- New Year banner: glitter headline. The fireworks are fireworks.tsx. --------

const sparkles = [
  [6, 18, 22, 0],
  [16, 70, 14, 0.8],
  [27, 30, 18, 1.6],
  [41, 82, 12, 0.4],
  [58, 14, 16, 1.2],
  [69, 76, 22, 2],
  [80, 26, 14, 0.6],
  [90, 64, 20, 1.4],
  [94, 12, 12, 1.9],
  [48, 48, 10, 0.2],
] as const;

function NewYearBanner() {
  return (
    <section
      aria-labelledby="new-year-heading"
      className="scene-new-year relative hidden overflow-hidden border-b border-line text-center new-year:block"
    >
      {sparkles.map(([left, top, size, delay]) => (
        <svg
          key={`${left}-${top}`}
          className="sparkle"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
        >
          <path
            d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"
            fill="currentColor"
          />
        </svg>
      ))}
      <div className="relative mx-auto max-w-content px-5 py-14 md:px-8 md:py-24">
        <NewYearCopy />
      </div>
    </section>
  );
}

export default function SeasonalBanner() {
  return (
    <>
      <NewYearBanner />
      <WomensBanner />
    </>
  );
}
