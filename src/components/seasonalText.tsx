import type { ReactNode } from "react";

// A small piece of copy that changes with the season. Every variant is always
// in the DOM; globals.css shows the one matching <html data-theme>, so there is
// no hydration mismatch. There is deliberately no Women's Day variant: that
// theme is an awareness piece, so it keeps its respectful tone and any `base`
// text stays as it is.
//
//   <SeasonalText block ... />  a paragraph that exists only in the three
//                               joke themes (nothing shows on other days)
//   <SeasonalText base=... />   inline text that swaps in place; `base` shows on
//                               all other days

type Props = {
  base?: ReactNode;
  christmas?: ReactNode; // leave out to show nothing at Christmas
  newYear: ReactNode;
  valentines: ReactNode;
  block?: boolean;
  className?: string; // on the wrapper (block: the paragraph)
  tagClassName?: string; // on each seasonal variant, e.g. to style a pill that is hidden on other days
};

export default function SeasonalText({
  base,
  christmas,
  newYear,
  valentines,
  block = false,
  className = "",
  tagClassName = "",
}: Props) {
  const variants = (
    <>
      {base !== undefined ? <span className="st-base">{base}</span> : null}
      <span className={`st st-christmas ${tagClassName}`}>{christmas}</span>
      <span className={`st st-new-year ${tagClassName}`}>{newYear}</span>
      <span className={`st st-valentines ${tagClassName}`}>{valentines}</span>
    </>
  );
  if (block) return <p className={`st-line ${className}`}>{variants}</p>;
  return className ? <span className={className}>{variants}</span> : variants;
}
