import { useState } from "react";

export default function ContactIllustration() {
  const [custom, setCustom] = useState(true);

  if (custom) {
    return (
      <img
        src="/contact.svg"
        alt="contact illustration"
        className="w-full max-w-md animate-float"
        onError={() => setCustom(false)}
      />
    );
  }

  return (
    <svg viewBox="0 0 480 360" className="w-full max-w-md" role="img" aria-label="Developer working at a desk">
      <defs>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "rgb(var(--primary))" }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--secondary))" }} />
        </linearGradient>
      </defs>

      {/* floor shadow */}
      <ellipse cx="250" cy="334" rx="200" ry="12" fill="rgb(0 0 0 / .35)" />

      {/* floating chips */}
      <g className="animate-float">
        <rect x="330" y="30" width="72" height="38" rx="12" fill="rgb(255 255 255 / .1)" stroke="rgb(255 255 255 / .25)" />
        <text x="350" y="55" className="fill-primary" fontSize="18" fontFamily="monospace">{"</>"}</text>
      </g>
      <g className="animate-float" style={{ animationDelay: "-2s" }}>
        <rect x="70" y="60" width="64" height="38" rx="12" fill="rgb(255 255 255 / .1)" stroke="rgb(255 255 255 / .25)" />
        <text x="88" y="85" className="fill-hot" fontSize="18" fontFamily="monospace">{"{ }"}</text>
      </g>
      <circle cx="430" cy="110" r="6" className="fill-accent animate-glow" />
      <circle cx="52" cy="150" r="5" className="fill-primary animate-glow" />

      {/* desk */}
      <rect x="60" y="228" width="380" height="14" rx="6" fill="#d9a56f" />
      <rect x="84" y="242" width="10" height="90" fill="#2a2f55" />
      <rect x="418" y="242" width="10" height="90" fill="#2a2f55" />

      {/* chair */}
      <rect x="112" y="150" width="14" height="100" rx="7" fill="#3b4072" />
      <rect x="112" y="246" width="96" height="12" rx="6" fill="#3b4072" />
      <rect x="156" y="258" width="8" height="48" fill="#2a2f55" />
      <path d="M118 316H204" stroke="#2a2f55" strokeWidth="8" strokeLinecap="round" />

      {/* person */}
      <rect x="132" y="152" width="62" height="100" rx="24" className="fill-primary" />
      <circle cx="166" cy="118" r="27" fill="#c98e63" />
      <path d="M139 116a27 27 0 0 1 54-6c-12-12-34-14-54 6z" fill="#1b1830" />
      <path d="M150 246H238" stroke="#2c3262" strokeWidth="22" strokeLinecap="round" />
      <path d="M238 252V316" stroke="#2c3262" strokeWidth="20" strokeLinecap="round" />
      <ellipse cx="248" cy="322" rx="20" ry="8" fill="#f1f1f8" />
      <path d="M184 172L246 214" className="stroke-secondary" strokeWidth="16" strokeLinecap="round" fill="none" />
      <circle cx="250" cy="216" r="8" fill="#c98e63" />

      {/* monitor */}
      <rect x="262" y="104" width="160" height="108" rx="10" fill="#14172f" />
      <rect x="270" y="112" width="144" height="92" rx="6" fill="url(#screenGrad)" />
      <rect x="282" y="124" width="60" height="7" rx="3" fill="rgb(255 255 255 / .85)" />
      <rect x="294" y="140" width="92" height="7" rx="3" fill="rgb(255 255 255 / .55)" />
      <rect x="294" y="156" width="52" height="7" rx="3" className="fill-accent" />
      <rect x="282" y="172" width="78" height="7" rx="3" fill="rgb(255 255 255 / .7)" />
      <rect x="282" y="188" width="40" height="7" rx="3" className="fill-hot" />
      <rect x="334" y="212" width="16" height="16" fill="#14172f" />
      <rect x="312" y="226" width="60" height="4" rx="2" fill="#14172f" />
      <rect x="244" y="221" width="104" height="7" rx="3" fill="#3b4072" />

      {/* mug */}
      <rect x="388" y="204" width="22" height="24" rx="5" fill="#f5f5ff" />
      <path d="M410 210h5a6 6 0 0 1 0 12h-5" stroke="#f5f5ff" strokeWidth="3" fill="none" />
      <path d="M394 196c-3-6 3-8 0-14M404 196c-3-6 3-8 0-14" stroke="rgb(255 255 255 / .5)" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* plant */}
      <path d="M424 228l3-26h20l3 26z" className="fill-hot" />
      <ellipse cx="428" cy="184" rx="8" ry="20" transform="rotate(-28 428 184)" className="fill-accent" />
      <ellipse cx="446" cy="182" rx="8" ry="22" transform="rotate(26 446 182)" className="fill-accent" />
      <ellipse cx="437" cy="176" rx="7" ry="22" className="fill-accent" />
    </svg>
  );
}