import SeasonalText from "@/components/seasonalText";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col gap-3 px-5 py-7 font-mono text-[13px] text-muted md:flex-row md:flex-wrap md:justify-between md:px-8">
        <span>© {year} Lesedi Molemi · Pretoria &amp; Sandton, South Africa</span>
        <span>
          <SeasonalText
            base="Still manipulating the information to show you what I want you to see.😉"
            christmas="Snow in Pretoria in December? Only on this website. Merry Christmas!"
            newYear="New year, new commits. See you in the pull requests."
            valentines="Be my valentine? I promise to review your pull requests."
          />
        </span>
      </div>
    </footer>
  );
}

export default Footer;
