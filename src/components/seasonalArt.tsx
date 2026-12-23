// Decorative hero art for the seasonal themes that use the hero slot (Christmas and
// Valentine's). All variants render; the season variants show the one that
// matches <html data-theme>, so there is no client JS and no hydration mismatch.

const frame = { fill: "var(--color-card)", stroke: "var(--color-line)" } as const;

function Frame({ h = 280 }: { h?: number }) {
  return <rect width="400" height={h} rx="16" style={frame} />;
}

const stars = [
  [44, 36, 2.5],
  [108, 78, 2],
  [236, 30, 2.5],
  [372, 112, 2],
  [30, 120, 2],
  [200, 70, 1.8],
  [320, 22, 2],
];

function Christmas() {
  return (
    <svg
      viewBox="0 0 400 320"
      className="seasonal-art art-christmas hidden h-auto w-full christmas:block"
      aria-hidden="true"
      focusable="false"
    >
      <Frame h={320} />

      {/* sky */}
      <circle cx="346" cy="54" r="22" fill="#f5efe0" opacity="0.92" />
      <circle cx="356" cy="48" r="20" style={{ fill: "var(--color-card)" }} />
      <g className="lights" fill="#fff6d6">
        {stars.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>

      {/* snowy hill */}
      <path
        d="M1 272 Q120 246 232 264 T399 256 V304 Q399 319 384 319 H16 Q1 319 1 304Z"
        fill="#e8eef0"
      />
      <path
        d="M1 296 Q140 276 260 292 T399 286 V304 Q399 319 384 319 H16 Q1 319 1 304Z"
        fill="#d3dde1"
      />

      {/* little tree */}
      <polygon points="62,146 38,200 86,200" fill="#1f5a3a" />
      <polygon points="62,174 30,234 94,234" fill="#1a4d31" />
      <rect x="57" y="234" width="10" height="16" fill="#6b4a2b" />
      <polygon
        points="62,128 65,138 76,138 67,144 70,154 62,148 54,154 57,144 48,138 59,138"
        fill="#e9c46a"
      />
      <g className="lights">
        <circle cx="58" cy="168" r="3.5" fill="#ff7077" />
        <circle cx="70" cy="190" r="3.5" fill="#e9c46a" />
        <circle cx="48" cy="206" r="3.5" fill="#e9c46a" />
        <circle cx="76" cy="216" r="3.5" fill="#ff7077" />
        <circle cx="60" cy="224" r="3.5" fill="#6cb8ff" />
      </g>

      {/* presents */}
      <rect x="108" y="262" width="44" height="36" rx="3" fill="#2a8a5a" />
      <rect x="126" y="262" width="8" height="36" fill="#ffd166" />
      <rect x="108" y="276" width="44" height="7" fill="#ffd166" />
      <path
        d="M130 262 Q118 248 126 252 Q132 256 130 262 Q140 246 134 252 Q128 256 130 262Z"
        fill="#ffd166"
      />
      <rect x="150" y="274" width="34" height="24" rx="3" fill="#ff7077" />
      <rect x="163" y="274" width="8" height="24" fill="#fff" />

      {/* sack */}
      <ellipse cx="348" cy="268" rx="34" ry="38" fill="#9a6b43" />
      <rect x="336" y="228" width="24" height="9" rx="3" fill="#d33f3f" />
      <rect x="340" y="214" width="16" height="16" rx="2" fill="#ffd166" />
      <rect x="346" y="214" width="4" height="16" fill="#d33f3f" />

      {/* Santa: boots, coat, trim, belt */}
      <rect x="228" y="294" width="30" height="20" rx="7" fill="#1a1a1a" />
      <rect x="274" y="294" width="30" height="20" rx="7" fill="#1a1a1a" />
      <path d="M222 300 Q216 198 266 186 Q316 198 310 300Z" fill="#d33f3f" />
      <rect x="260" y="194" width="12" height="100" fill="#fff" />
      <rect x="222" y="288" width="88" height="12" rx="6" fill="#fff" />
      <rect x="218" y="246" width="96" height="16" fill="#1a1a1a" />
      <rect x="256" y="243" width="20" height="22" rx="3" fill="#e9c46a" />
      <rect x="261" y="248" width="10" height="12" rx="1" fill="#1a1a1a" />

      {/* right arm resting on the sack */}
      <path
        d="M302 208 Q332 234 338 254"
        stroke="#d33f3f"
        strokeWidth="24"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="338" cy="256" r="12" fill="#fff" />
      <circle cx="340" cy="262" r="11" fill="#1a1a1a" />

      {/* waving arm */}
      <g className="santa-wave">
        <path
          d="M232 208 Q196 190 190 152"
          stroke="#d33f3f"
          strokeWidth="24"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="190" cy="152" r="12" fill="#fff" />
        <circle cx="188" cy="138" r="12" fill="#1a1a1a" />
      </g>

      {/* head */}
      <circle cx="266" cy="150" r="30" fill="#f1c7a0" />
      <circle cx="245" cy="152" r="6" fill="#ef8a8a" opacity="0.55" />
      <circle cx="287" cy="152" r="6" fill="#ef8a8a" opacity="0.55" />
      <path
        d="M234 152 Q233 208 266 216 Q299 208 298 152 Q285 176 266 176 Q247 176 234 152Z"
        fill="#fff"
      />
      <ellipse cx="253" cy="163" rx="14" ry="8" transform="rotate(-12 253 163)" fill="#fff" />
      <ellipse cx="279" cy="163" rx="14" ry="8" transform="rotate(12 279 163)" fill="#fff" />
      <circle cx="266" cy="158" r="6" fill="#e89a86" />
      {/* sunglasses: Highveld summer */}
      <rect x="238" y="136" width="24" height="15" rx="6" fill="#111" />
      <rect x="270" y="136" width="24" height="15" rx="6" fill="#111" />
      <rect x="260" y="140" width="12" height="3" fill="#111" />
      <path
        d="M243 140 L249 140 M275 140 L281 140"
        stroke="#6cb8ff"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* hat */}
      <path d="M236 120 Q238 70 282 64 Q318 62 326 102 Q302 86 298 120Z" fill="#d33f3f" />
      <rect x="232" y="116" width="68" height="16" rx="8" fill="#fff" />
      <circle cx="326" cy="106" r="11" fill="#fff" />

      {/* speech bubble */}
      <g className="bubble">
        <rect x="14" y="22" width="158" height="68" rx="22" fill="#fff" />
        <polygon points="132,88 176,120 160,86" fill="#fff" />
        <text
          x="93"
          y="66"
          textAnchor="middle"
          fontSize="30"
          fontWeight="700"
          style={{ fontFamily: "var(--font-bricolage), Georgia, serif", fill: "#d33f3f" }}
        >
          Ho ho ho!
        </text>
      </g>
    </svg>
  );
}

const heart = "M0 6C-10 -6-22 4 0 24C22 4 10 -6 0 6Z";

function Valentines() {
  return (
    <svg
      viewBox="0 0 400 280"
      className="seasonal-art hidden h-auto w-full valentines:block"
      aria-hidden="true"
      focusable="false"
    >
      <Frame />
      <g transform="translate(200 150)">
        <g fill="#d33f6c">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse key={a} cy="-62" rx="14" ry="48" transform={`rotate(${a})`} />
          ))}
        </g>
        <g fill="#ff7fa3">
          {[22, 67, 112, 157, 202, 247, 292, 337].map((a) => (
            <ellipse key={a} cy="-44" rx="10" ry="32" transform={`rotate(${a})`} />
          ))}
        </g>
        <circle r="32" fill="#5b1a3a" />
        <circle
          r="21"
          fill="none"
          strokeWidth="4"
          strokeDasharray="2 7"
          strokeLinecap="round"
          style={{ stroke: "var(--color-card)" }}
        />
      </g>
      <path d={heart} fill="#ff7fa3" transform="translate(50 56) scale(1.3)" />
      <path d={heart} fill="#d33f6c" transform="translate(350 230) scale(1.1)" />
      <path d={heart} fill="#ffb3c6" transform="translate(344 52) scale(0.8)" />
      <path d={heart} fill="#ffb3c6" transform="translate(52 226) scale(0.9)" />
    </svg>
  );
}

export default function SeasonalArt() {
  return (
    <>
      <Christmas />
      <Valentines />
    </>
  );
}
