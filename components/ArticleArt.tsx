import type { ArtKind } from "@/lib/content/resourceVisuals";

const BLUE = "#4F8BFF";
const CYAN = "#5FE3FF";
const AMBER = "#F4A93C";
const GREEN = "#2FB98A";
const PANEL = "#161E33";
const DIM = "#8A93AD";

/** Illustrations originales, dessinées en SVG (aucun fichier image à charger). */
export default function ArticleArt({ kind, className = "h-auto w-full" }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden>
      <rect x="8" y="8" width="384" height="244" rx="22" fill={PANEL} />
      <circle cx="340" cy="52" r="46" fill={BLUE} opacity="0.12" />
      <circle cx="58" cy="214" r="54" fill={GREEN} opacity="0.1" />
      {kind === "calendar" && (
        <g>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={46 + i * 40} y={204 - (30 + i * 17)} width="26" height={30 + i * 17} rx="6" fill={i < 2 ? DIM : i < 4 ? BLUE : GREEN} opacity={0.55 + i * 0.06} />
          ))}
          <path d="M59 150 C130 140 190 108 339 42" stroke={CYAN} strokeWidth="3" fill="none" strokeDasharray="6 7" />
          <circle cx="339" cy="42" r="8" fill={AMBER} />
          <rect x="46" y="218" width="306" height="3" rx="1.5" fill={DIM} opacity="0.4" />
        </g>
      )}
      {kind === "funnel" && (
        <g>
          <path d="M70 52 H250 L232 90 H88 Z" fill={BLUE} />
          <path d="M92 98 H228 L212 136 H108 Z" fill={BLUE} opacity="0.75" />
          <path d="M112 144 H208 L194 182 H126 Z" fill={GREEN} />
          <path d="M132 190 H188 V218 H132 Z" fill={GREEN} opacity="0.75" />
          {[[262, 100], [284, 132], [268, 168], [300, 186], [318, 148]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={AMBER} />
          ))}
          <path d="M236 84 Q262 82 262 100" stroke={AMBER} strokeWidth="3" fill="none" />
        </g>
      )}
      {kind === "path" && (
        <g>
          <path d="M52 208 C110 208 90 140 162 140 S226 76 318 70" stroke={CYAN} strokeWidth="4" fill="none" strokeDasharray="2 10" strokeLinecap="round" />
          {[[52, 208, BLUE], [162, 140, BLUE], [248, 96, GREEN]].map(([x, y, c]) => (
            <g key={String(x)}>
              <circle cx={x as number} cy={y as number} r="17" fill={c as string} />
              <circle cx={x as number} cy={y as number} r="6" fill="#fff" />
            </g>
          ))}
          <path d="M318 70 V34 L356 45 L318 56" fill={AMBER} stroke={AMBER} strokeWidth="3" strokeLinejoin="round" />
        </g>
      )}
      {kind === "languages" && (
        <g fontFamily="sans-serif" fontWeight="700" textAnchor="middle">
          <path d="M46 50 h170 a18 18 0 0 1 18 18 v54 a18 18 0 0 1 -18 18 h-118 l-30 26 v-26 h-22 a18 18 0 0 1 -18 -18 v-54 a18 18 0 0 1 18 -18z" fill={BLUE} />
          <text x="131" y="106" fill="#fff" fontSize="30">Bonjour</text>
          <path d="M184 122 h170 a18 18 0 0 1 18 18 v48 a18 18 0 0 1 -18 18 h-22 v26 l-30 -26 h-118 a18 18 0 0 1 -18 -18 v-48 a18 18 0 0 1 18 -18z" fill={GREEN} />
          <text x="269" y="175" fill="#fff" fontSize="30">שלום</text>
        </g>
      )}
      {kind === "choice" && (
        <g>
          {[[48, BLUE], [156, GREEN], [264, AMBER]].map(([x, c], i) => (
            <g key={String(x)}>
              <rect x={x as number} y={i === 1 ? 50 : 68} width="88" height={i === 1 ? 160 : 142} rx="14" fill="#111726" stroke={c as string} strokeWidth="2.5" />
              <circle cx={(x as number) + 44} cy={i === 1 ? 88 : 106} r="19" fill={c as string} />
              {[0, 1, 2].map((r) => (
                <rect key={r} x={(x as number) + 16} y={(i === 1 ? 126 : 142) + r * 20} width={56 - r * 10} height="7" rx="3.5" fill={DIM} opacity="0.6" />
              ))}
            </g>
          ))}
        </g>
      )}
      {kind === "budget" && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx="112" cy={196 - i * 24} rx="54" ry="17" fill={AMBER} opacity={0.55 + i * 0.15} stroke={PANEL} strokeWidth="3" />
          ))}
          <text x="112" y="130" textAnchor="middle" fill={PANEL} fontSize="22" fontWeight="700" fontFamily="sans-serif">₪</text>
          <circle cx="278" cy="132" r="72" fill="none" stroke="#111726" strokeWidth="26" />
          <circle cx="278" cy="132" r="72" fill="none" stroke={BLUE} strokeWidth="26" strokeDasharray="280 452" transform="rotate(-90 278 132)" />
          <circle cx="278" cy="132" r="72" fill="none" stroke={GREEN} strokeWidth="26" strokeDasharray="110 452" strokeDashoffset="-280" transform="rotate(-90 278 132)" />
        </g>
      )}
      {kind === "channels" && (
        <g>
          <circle cx="112" cy="112" r="52" fill="none" stroke={BLUE} strokeWidth="14" />
          <path d="M150 150 L188 188" stroke={BLUE} strokeWidth="16" strokeLinecap="round" />
          <rect x="232" y="48" width="112" height="164" rx="16" fill="#111726" stroke={GREEN} strokeWidth="3" />
          <rect x="246" y="66" width="84" height="72" rx="8" fill={GREEN} opacity="0.7" />
          <path d="M288 188 c-22 -14 -28 -26 -18 -34 c8 -6 15 -1 18 4 c3 -5 10 -10 18 -4 c10 8 4 20 -18 34z" fill={AMBER} />
        </g>
      )}
    </svg>
  );
}
