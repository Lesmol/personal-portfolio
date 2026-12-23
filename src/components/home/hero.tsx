import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import SeasonalArt from "@/components/seasonalArt";
import SeasonalText from "@/components/seasonalText";
import { socialLinks } from "@/data/socials";

const stack = [
  "Java · Spring Boot",
  "C# · .NET Core",
  "AWS · Terraform",
  "Python",
  "Rust",
  "Docker",
  "React · Next.js · Vite",
];

function Hero() {
  return (
    // The extra right padding keeps the headline clear of the art (300px, 340px at xl).
    <section className="relative mx-auto flex max-w-content flex-col gap-6 px-5 py-14 md:gap-8 md:px-8 md:pt-28 md:pb-24 lg:christmas:pr-[356px] xl:christmas:pr-[396px] lg:valentines:pr-[356px] xl:valentines:pr-[396px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-8 hidden w-[300px] -translate-y-1/2 lg:block xl:w-[340px]"
      >
        <SeasonalArt />
      </div>
      <a
        href="#career"
        className="inline-flex items-start gap-2.5 self-start rounded-[14px] border border-line bg-card px-3.5 py-2.5 font-mono text-xs leading-normal text-body md:items-center md:rounded-full md:py-2 md:text-[13px]"
      >
        <span
          className="mt-1.25 size-2 shrink-0 rounded-full bg-accent md:mt-0"
          aria-hidden="true"
        />
        <span>
          <SeasonalText
            base="Software Engineer: Back-End · working across the stack on the BB App team at Capitec"
            christmas="Software Engineer: Back-End · on the nice list at Capitec"
            newYear="Software Engineer: Back-End · shipping into the new year at Capitec"
            valentines="Software Engineer: Back-End · in a committed relationship with production at Capitec"
          />
        </span>
      </a>

      <h1 className="max-w-[14ch] font-display text-[46px] leading-[1.02] font-bold tracking-[-0.03em] md:text-[clamp(44px,7vw,92px)]">
        I build the systems behind the screen.
      </h1>

      <p className="max-w-[60ch] text-[17px] text-soft md:text-xl">
        I&apos;m Lesedi Molemi, a software engineer that builds across the backend and frontend of
        Capitec&apos;s Business Banking app, and writes about what I build on the side.
      </p>

      <div className="mt-2 flex flex-col gap-3 md:flex-row md:flex-wrap">
        <a
          href="#work"
          className="inline-flex min-h-12.5 items-center justify-center gap-2 rounded-[10px] bg-accent-button px-5.5 font-medium text-on-accent hover:bg-accent-button-hover hover:text-on-accent md:min-h-12"
        >
          See my work <ArrowRightIcon />
        </a>
        <Link
          href="/blog"
          className="inline-flex min-h-12.5 items-center justify-center rounded-[10px] border border-line-strong px-5.5 hover:border-accent md:min-h-12"
        >
          Read the blog
        </Link>
        <ul className="flex gap-3" aria-label="Social links">
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                title={link.name}
                className="inline-flex size-12.5 items-center justify-center rounded-[10px] border border-line-strong text-soft hover:border-accent md:size-12"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={link.iconPath} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-muted">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Hero;
