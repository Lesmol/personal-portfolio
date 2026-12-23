import ConsoleGreeting from "@/components/consoleGreeting";
import CupidArrows from "@/components/cupidArrows";
import Fireworks from "@/components/fireworks";

// Page-level seasonal effects. Positions are computed from the index, not
// Math.random(), so the server and client render the same markup.

const flakes = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 5) % 4) * 2,
  duration: 9 + ((i * 7) % 9),
  delay: -((i * 3) % 14),
  opacity: 0.55 + ((i * 3) % 5) * 0.1,
}));

function Sleigh() {
  return (
    <svg viewBox="0 0 300 100" aria-hidden="true" focusable="false">
      {/* reindeer */}
      <ellipse cx="68" cy="52" rx="26" ry="14" fill="#8a5a3c" />
      <path d="M88 46 L102 28 L112 36 L98 56Z" fill="#8a5a3c" />
      <ellipse cx="113" cy="30" rx="11" ry="8" transform="rotate(-10 113 30)" fill="#8a5a3c" />
      <path
        d="M110 22 L104 8 M104 8 L98 12 M104 8 L108 2 M116 22 L122 8 M122 8 L128 12"
        stroke="#6b4230"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="123" cy="32" r="4.5" fill="#ff3b3b" />
      <path
        d="M86 62 L98 82 M78 64 L86 82 M54 62 L42 80 M62 64 L54 84"
        stroke="#6b4230"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M44 48 Q36 44 38 38"
        stroke="#6b4230"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* harness */}
      <path d="M94 52 Q130 64 150 58" stroke="#e9c46a" strokeWidth="2" fill="none" />
      {/* sleigh */}
      <path d="M148 48 H268 Q290 48 288 30 Q284 58 258 66 H160 Q148 64 148 48Z" fill="#d33f3f" />
      <path
        d="M144 76 H270 Q294 76 294 54"
        stroke="#e9c46a"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M172 66 V76 M250 66 V76" stroke="#e9c46a" strokeWidth="3" />
      {/* Santa and sack */}
      <ellipse cx="256" cy="40" rx="18" ry="16" fill="#9a6b43" />
      <ellipse cx="208" cy="40" rx="16" ry="18" fill="#d33f3f" />
      <circle cx="208" cy="18" r="9" fill="#f1c7a0" />
      <path d="M200 20 Q208 38 216 20Z" fill="#fff" />
      <path d="M199 16 Q207 -6 222 8 Q212 6 217 15Z" fill="#d33f3f" />
      <circle cx="223" cy="9" r="4" fill="#fff" />
    </svg>
  );
}

export default function SeasonalOverlays() {
  return (
    <>
      <div className="scene-christmas hidden christmas:contents">
        <div className="garland" aria-hidden="true">
          {Array.from({ length: 64 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="snow" aria-hidden="true">
          {flakes.map((f, i) => (
            <i
              key={i}
              style={{
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
              }}
            />
          ))}
        </div>
        <div className="sleigh" aria-hidden="true">
          <Sleigh />
        </div>
      </div>
      <Fireworks />
      <CupidArrows />
      <ConsoleGreeting />
    </>
  );
}
