/**
 * The ornament system. Every piece is drawn by hand for this invitation, shares
 * one line weight (1.2 at native size) and paints with the same foil gradients
 * defined once in <GoldDefs/>, so the whole site reads as a single hand.
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { title?: string };

function A11y({ title }: { title?: string }) {
  return title ? <title>{title}</title> : null;
}
const hidden = (title?: string) => (title ? { role: "img" } : { "aria-hidden": true as const });

/** Gradients used by every ornament. Rendered once at the root of the page. */
export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7d5c24" />
          <stop offset=".22" stopColor="#d8b66a" />
          <stop offset=".34" stopColor="#fff1c2" />
          <stop offset=".46" stopColor="#c6a15b" />
          <stop offset=".68" stopColor="#9b7a3c" />
          <stop offset=".84" stopColor="#ecd492" />
          <stop offset="1" stopColor="#8c6a2e" />
        </linearGradient>
        <linearGradient id="foil-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e6b0" />
          <stop offset=".35" stopColor="#d8b66a" />
          <stop offset=".6" stopColor="#a07c3a" />
          <stop offset=".85" stopColor="#d9bb72" />
          <stop offset="1" stopColor="#7d5c24" />
        </linearGradient>
        <radialGradient id="brass" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#fff1c2" />
          <stop offset=".35" stopColor="#d8b66a" />
          <stop offset=".75" stopColor="#9b7a3c" />
          <stop offset="1" stopColor="#5e4318" />
        </radialGradient>
        <radialGradient id="flame" cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset=".35" stopColor="#ffd77a" />
          <stop offset=".75" stopColor="#f0962e" />
          <stop offset="1" stopColor="#c2410c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halo" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset=".5" stopColor="#d8b66a" stopOpacity=".15" />
          <stop offset="1" stopColor="#d8b66a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="marigold" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset=".6" stopColor="#e0a52a" />
          <stop offset="1" stopColor="#a8661a" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b8924a" />
          <stop offset=".45" stopColor="#ecd492" />
          <stop offset="1" stopColor="#7d5c24" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ───────────────────────── Mango leaf toranam ─────────────────────────
   The thoranam strung over every Telugu doorway on a wedding day: mango leaves
   for prosperity, marigolds between them. Rendered gilded to match the palette. */
const LEAF = "M0 0C8 12 10.5 38 0 64C-10.5 38-8 12 0 0Z";

export function Toranam({ units = 12, className, title, ...rest }: P & { units?: number }) {
  const w = 100;
  const total = units * w;
  const items = Array.from({ length: units });
  return (
    <svg viewBox={`0 0 ${total} 120`} preserveAspectRatio="xMidYMin slice" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      {/* the rope */}
      <path
        d={`M0 8 ${items.map((_, i) => `Q ${i * w + 50} 26 ${(i + 1) * w} 8`).join(" ")}`}
        fill="none"
        stroke="url(#foil)"
        strokeWidth="2.2"
      />
      {items.map((_, i) => {
        const x = i * w;
        return (
          <g key={i}>
            {/* three leaves hang from each scallop */}
            {[-22, 0, 22].map((dx, j) => {
              const lx = x + 50 + dx;
              const ly = 17 - Math.abs(dx) * 0.28 + 1;
              const len = j === 1 ? 1.12 : 0.9;
              return (
                <g key={j} transform={`translate(${lx} ${ly})`}>
                  <g className="sway" style={{ animationDelay: `${(i * 3 + j) * -0.7}s` }}>
                    <g transform={`rotate(${dx * 0.35}) scale(${len})`}>
                      <path d={LEAF} fill="url(#leaf)" opacity={j === 1 ? 1 : 0.9} />
                      <path d="M0 3L0 58" stroke="#7d5c24" strokeWidth=".8" opacity=".7" />
                      <path d="M0 18l5-4M0 28l6-4M0 38l5-4M0 18l-5-4M0 28l-6-4M0 38l-5-4" stroke="#7d5c24" strokeWidth=".5" opacity=".45" />
                    </g>
                  </g>
                </g>
              );
            })}
            {/* marigold at each knot */}
            <g transform={`translate(${x} 9)`}>
              {Array.from({ length: 10 }).map((_, k) => (
                <circle key={k} cx={Math.cos((k / 10) * Math.PI * 2) * 6} cy={Math.sin((k / 10) * Math.PI * 2) * 6} r="3.6" fill="url(#marigold)" />
              ))}
              <circle r="5" fill="url(#marigold)" />
              <circle r="1.6" fill="#8a4f12" opacity=".6" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────────────────── Lotus ───────────────────────── */
export function Lotus({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 120 80" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M60 6C70 22 72 44 60 66C48 44 50 22 60 6Z" fill="url(#foil)" fillOpacity=".18" />
        <path d="M60 66C64 46 76 30 94 24C94 44 82 60 60 66Z" />
        <path d="M60 66C56 46 44 30 26 24C26 44 38 60 60 66Z" />
        <path d="M60 66C72 54 92 48 112 52C102 64 84 70 60 66Z" />
        <path d="M60 66C48 54 28 48 8 52C18 64 36 70 60 66Z" />
        <path d="M30 72Q60 80 90 72" />
        <path d="M60 14V58" strokeWidth=".7" opacity=".7" />
      </g>
    </svg>
  );
}

/* Petal ring mandala used as a slow halo behind names and the dial */
export function LotusMandala({ className, title, ...rest }: P) {
  const petal = (r: number, len: number, w: number) =>
    `M0 ${-r}C${w} ${-r - len * 0.35} ${w * 0.6} ${-r - len * 0.85} 0 ${-r - len}C${-w * 0.6} ${-r - len * 0.85} ${-w} ${-r - len * 0.35} 0 ${-r}Z`;
  return (
    <svg viewBox="-200 -200 400 400" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1">
        <circle r="62" />
        <circle r="66" strokeWidth=".5" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={`a${i}`} d={petal(66, 46, 18)} transform={`rotate(${i * 30})`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={`b${i}`} d={petal(70, 30, 10)} transform={`rotate(${i * 30 + 15})`} strokeWidth=".7" />
        ))}
        <circle r="120" strokeWidth=".6" />
        <circle r="126" strokeDasharray="1 5" strokeLinecap="round" strokeWidth="1.4" />
        {Array.from({ length: 24 }).map((_, i) => (
          <path key={`c${i}`} d={petal(130, 34, 11)} transform={`rotate(${i * 15})`} strokeWidth=".8" />
        ))}
        <circle r="172" strokeWidth=".5" />
        {Array.from({ length: 48 }).map((_, i) => (
          <circle key={`d${i}`} r="1.6" cy="-180" transform={`rotate(${i * 7.5})`} fill="url(#foil)" stroke="none" />
        ))}
      </g>
    </svg>
  );
}

/* ───────────────────────── Dividers & frames ───────────────────────── */
export function Divider({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 320 28" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 14H118" stroke="#c6a15b" />
        <path d="M202 14H314" stroke="#c6a15b" />
        <path d="M118 14c8 0 12-8 20-8s8 8 2 8c-4 0-4-4 0-4" />
        <path d="M202 14c-8 0-12-8-20-8s-8 8-2 8c4 0 4-4 0-4" />
        <path d="M118 14c8 0 12 8 20 8s8-8 2-8" />
        <path d="M202 14c-8 0-12 8-20 8s-8-8-2-8" />
        <path d="M160 2C166 8 168 14 160 26C152 14 154 8 160 2Z" fill="url(#foil)" />
        <circle cx="148" cy="14" r="1.6" fill="#c6a15b" stroke="none" />
        <circle cx="172" cy="14" r="1.6" fill="#c6a15b" stroke="none" />
      </g>
    </svg>
  );
}

/** Temple-style corner, drawn for the top-left; mirror with CSS for others. */
export function Corner({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M4 116V30Q4 4 30 4H116" />
        <path d="M12 116V36Q12 12 36 12H116" strokeWidth=".6" />
        <path d="M24 60c0-18 10-30 28-34" />
        <path d="M22 22c10 0 16 6 16 16 0-10 6-16 16-16-10 0-16-6-16-16 0 10-6 16-16 16Z" fill="url(#foil)" fillOpacity=".25" />
        <path d="M38 38c8 8 20 10 32 6" />
        <path d="M38 38c8 8 10 20 6 32" />
        <circle cx="70" cy="44" r="2" fill="url(#foil)" />
        <circle cx="44" cy="70" r="2" fill="url(#foil)" />
        <path d="M80 12q6 6 12 0q6 6 12 0" strokeWidth=".8" />
        <path d="M12 80q6 6 0 12q6 6 0 12" strokeWidth=".8" />
      </g>
    </svg>
  );
}

/** Paisley — in Telugu, mamidi pinde: the young mango. A small bullet of the toranam's leaf. */
export function Paisley({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 24 32" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <path
        d="M12 30C4 30 2 22 4 16 7 8 14 6 18 2c1 6-1 9-1 12 3 3 4 7 3 10-1 4-4 6-8 6Z"
        fill="url(#foil)"
        fillOpacity=".25"
        stroke="url(#foil)"
        strokeWidth="1.1"
      />
      <circle cx="11.5" cy="21" r="3.2" fill="none" stroke="url(#foil)" strokeWidth=".9" />
      <circle cx="11.5" cy="21" r="1" fill="#c6a15b" />
    </svg>
  );
}

/* ───────────────────────── Brass deepam ───────────────────────── */
export function Deepam({ className, title, lit = true, ...rest }: P & { lit?: boolean }) {
  return (
    <svg viewBox="0 0 120 200" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      {lit && <circle cx="60" cy="52" r="58" fill="url(#halo)" className="flame-glow" />}
      {lit && (
        <g className="flame">
          <path d="M60 18C66 32 72 42 72 52A12 12 0 0 1 48 52C48 42 54 32 60 18Z" fill="url(#flame)" />
          <path d="M60 36C63 42 65 47 65 52A5 5 0 0 1 55 52C55 47 57 42 60 36Z" fill="#fffbe6" opacity=".9" />
        </g>
      )}
      <path d="M60 64v-2" stroke="#3b101b" strokeWidth="2" strokeLinecap="round" />
      {/* bowl */}
      <path d="M22 70Q60 64 98 70Q92 92 60 94Q28 92 22 70Z" fill="url(#brass)" />
      <path d="M22 70Q60 76 98 70" fill="none" stroke="#5e4318" strokeWidth=".8" opacity=".6" />
      <path d="M98 70q8-3 12-10" fill="none" stroke="url(#foil)" strokeWidth="2.4" strokeLinecap="round" />
      {/* stem with turned rings */}
      <path d="M54 94h12l-2 10h-8z" fill="url(#brass)" />
      <ellipse cx="60" cy="108" rx="11" ry="4" fill="url(#brass)" />
      <path d="M55 112h10l3 32H52z" fill="url(#brass)" />
      <ellipse cx="60" cy="128" rx="9" ry="3" fill="url(#brass)" />
      <ellipse cx="60" cy="146" rx="13" ry="4.5" fill="url(#brass)" />
      {/* base */}
      <path d="M48 150Q60 146 72 150L88 178Q60 186 32 178Z" fill="url(#brass)" />
      <ellipse cx="60" cy="182" rx="34" ry="8" fill="url(#brass)" />
      <ellipse cx="60" cy="180" rx="30" ry="5" fill="none" stroke="#fff1c2" strokeWidth=".6" opacity=".6" />
    </svg>
  );
}

/* ───────────────────────── Kalasham ───────────────────────── */
export function Kalasham({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 120 150" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
        {/* mango leaves fanned at the mouth */}
        {[-56, -30, -8, 8, 30, 56].map((r, i) => (
          <path key={i} d="M0 0C6 -9 7 -26 0 -42C-7 -26 -6 -9 0 0Z" transform={`translate(60 52) rotate(${r})`} fill="url(#leaf)" fillOpacity=".35" />
        ))}
        {/* coconut */}
        <path d="M60 10C74 10 80 24 78 36Q60 44 42 36C40 24 46 10 60 10Z" fill="url(#foil)" fillOpacity=".3" />
        <path d="M60 10v-6" />
        <path d="M48 22q12-6 24 0M46 30q14-6 28 0" strokeWidth=".7" />
        {/* pot */}
        <path d="M44 52h32l-2 8q26 10 26 40 0 34-40 40-40-6-40-40 0-30 26-40z" fill="url(#foil)" fillOpacity=".14" />
        <path d="M40 66h40" strokeWidth=".8" />
        <path d="M24 98q36 10 72 0" />
        <path d="M26 108q34 10 68 0" strokeWidth=".7" />
        <path d="M60 78l6 8-6 8-6-8z" fill="url(#foil)" />
        <circle cx="44" cy="86" r="2" fill="url(#foil)" />
        <circle cx="76" cy="86" r="2" fill="url(#foil)" />
        <path d="M44 140h32" />
      </g>
    </svg>
  );
}

/* ───────────────────────── Ritual marks ───────────────────────── */
export function BetelLeaf({ className, title, ...rest }: P) {
  // Tamalapaku with the jeelakarra–bellam paste set upon it
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 108C30 92 14 66 18 44 22 24 42 16 60 30 78 16 98 24 102 44 106 66 90 92 60 108Z" fill="url(#leaf)" fillOpacity=".18" />
        <path d="M60 30V112" />
        <path d="M60 50Q44 46 32 52M60 66Q42 64 28 72M60 82Q46 82 38 90M60 50Q76 46 88 52M60 66Q78 64 92 72M60 82Q74 82 82 90" strokeWidth=".7" />
        <ellipse cx="60" cy="60" rx="13" ry="10" fill="url(#brass)" stroke="none" />
        <path d="M52 58q8-6 16 0" stroke="#fff1c2" strokeWidth=".8" opacity=".7" />
      </g>
    </svg>
  );
}

export function Mangalyam({ className, title, ...rest }: P) {
  // The mangalasutram: a turmeric thread carrying two gold discs (pustelu)
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" strokeLinecap="round">
        <path d="M14 10C14 60 40 84 60 84S106 60 106 10" stroke="#dba52a" strokeWidth="2.4" />
        <path d="M14 10C14 60 40 84 60 84S106 60 106 10" stroke="#fff1c2" strokeWidth=".5" strokeDasharray="2 5" opacity=".7" />
        {[0.18, 0.3, 0.7, 0.82].map((t, i) => {
          const x = 14 + t * 92;
          const y = 10 + Math.sin(t * Math.PI) * 70;
          return <circle key={i} cx={x} cy={y} r="2.6" fill="url(#brass)" />;
        })}
        <circle cx="50" cy="96" r="13" fill="url(#brass)" />
        <circle cx="70" cy="96" r="13" fill="url(#brass)" />
        <circle cx="50" cy="96" r="8" stroke="#5e4318" strokeWidth=".7" opacity=".6" />
        <circle cx="70" cy="96" r="8" stroke="#5e4318" strokeWidth=".7" opacity=".6" />
        <path d="M50 84v-4M70 84v-4" stroke="#dba52a" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function Talambralu({ className, title, ...rest }: P) {
  // Turmeric-washed rice showered over the couple
  const grains = [
    [30, 18, 30], [52, 10, -20], [74, 22, 60], [92, 12, 10], [40, 38, -40], [64, 34, 20], [86, 40, -10], [22, 44, 70],
  ];
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      {grains.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="4.2" ry="1.9" transform={`rotate(${r} ${x} ${y})`} fill="url(#brass)" />
      ))}
      <path d="M18 104Q60 58 102 104Z" fill="url(#foil)" fillOpacity=".2" stroke="url(#foil)" strokeWidth="1.3" />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 30 + (i % 7) * 10 + (i > 6 ? 5 : 0);
        const y = i > 6 ? 84 : 96;
        return <ellipse key={i} cx={x} cy={y} rx="3.6" ry="1.6" transform={`rotate(${(i * 37) % 80 - 40} ${x} ${y})`} fill="url(#brass)" />;
      })}
      <path d="M10 108H110" stroke="url(#foil)" strokeWidth="1.3" />
    </svg>
  );
}

export function Saptapadi({ className, title, ...rest }: P) {
  // Seven steps around the agni of the homa kundam
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M44 96h32v-8H44zM38 104h44v-8H38z" fill="url(#foil)" fillOpacity=".16" />
        <path d="M60 50C68 62 72 70 70 78A10 10 0 0 1 50 78C48 70 52 62 60 50Z" fill="url(#flame)" stroke="none" className="flame" />
        <path d="M60 64c3 5 4 9 3 13a3 3 0 0 1-6 0c-1-4 0-8 3-13Z" fill="#fffbe6" stroke="none" />
      </g>
      {Array.from({ length: 7 }).map((_, i) => {
        const a = Math.PI * (1.05 + (i / 6) * 0.9);
        const x = 60 + Math.cos(a) * 46;
        const y = 70 + Math.sin(a) * 46;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}>
            <ellipse rx="3.4" ry="5.6" fill="url(#brass)" />
            <circle cy="-8" r="1.4" fill="url(#brass)" />
          </g>
        );
      })}
    </svg>
  );
}

/** Crescent moon + stars for the evening reception */
export function NightSky({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <path d="M78 22A40 40 0 1 0 98 86 32 32 0 1 1 78 22Z" fill="url(#foil)" fillOpacity=".2" stroke="url(#foil)" strokeWidth="1.3" />
      {[
        [96, 30, 3],
        [24, 24, 2],
        [104, 58, 1.6],
        [16, 70, 1.6],
      ].map(([x, y, r], i) => (
        <path key={i} d={`M${x} ${y - r * 2}L${x + r * 0.6} ${y - r * 0.6}L${x + r * 2} ${y}L${x + r * 0.6} ${y + r * 0.6}L${x} ${y + r * 2}L${x - r * 0.6} ${y + r * 0.6}L${x - r * 2} ${y}L${x - r * 0.6} ${y - r * 0.6}Z`} fill="url(#foil)" />
      ))}
    </svg>
  );
}

/** Rising sun for the morning muhurtham */
export function MorningSun({ className, title, ...rest }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} {...hidden(title)} {...rest}>
      <A11y title={title} />
      <g fill="none" stroke="url(#foil)" strokeWidth="1.3" strokeLinecap="round">
        <path d="M24 84a36 36 0 0 1 72 0" fill="url(#foil)" fillOpacity=".2" />
        {Array.from({ length: 9 }).map((_, i) => {
          const a = Math.PI + (i / 8) * Math.PI;
          return <path key={i} d={`M${60 + Math.cos(a) * 44} ${84 + Math.sin(a) * 44}L${60 + Math.cos(a) * 54} ${84 + Math.sin(a) * 54}`} />;
        })}
        <path d="M10 84H110M22 94H98M36 104H84" />
      </g>
    </svg>
  );
}
