import { useId } from "react";
import { GLYPH_R, GLYPH_S } from "../lib/glyphs";

/**
 * R · S — the couple's seal as the bride's side sets it (the groom's side has S · R).
 * The R passes over the S: where they cross, the S is cut away, the way two threads
 * are tied in a single knot. The ring of 24 lotus
 * petals and the kalasham bindu above it are drawn from the same ornament set.
 */
export function Monogram({
  className,
  ring = true,
  title = "Ramya and Sai Kumar — monogram",
}: {
  className?: string;
  ring?: boolean;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const R = "translate(45 186.8) scale(.2)";
  const S = "translate(103 180.4) scale(.2)";
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240">
          <rect width="240" height="240" fill="#fff" />
          <path transform={R} d={GLYPH_R} fill="#000" stroke="#000" strokeWidth="62" strokeLinejoin="round" />
        </mask>
      </defs>

      {ring && (
        <g fill="none" stroke="url(#foil)">
          <circle cx="120" cy="120" r="112" strokeWidth="1.4" />
          <circle cx="120" cy="120" r="106" strokeWidth=".6" />
          <circle cx="120" cy="120" r="94" strokeWidth=".6" strokeDasharray="1 4" strokeLinecap="round" />
          {Array.from({ length: 24 }).map((_, i) => (
            <path
              key={i}
              d="M120 14C123 18 123.5 22 120 26C116.5 22 117 18 120 14Z"
              transform={`rotate(${i * 15} 120 120)`}
              fill="url(#foil)"
              fillOpacity={i % 2 ? 0.35 : 0.9}
              stroke="none"
            />
          ))}
          {/* bindu crest */}
          <circle cx="120" cy="8" r="3" fill="url(#foil)" stroke="none" />
          {/* lotus base */}
          <g transform="translate(120 222)" strokeWidth="1">
            <path d="M0-12C4-6 4 0 0 6C-4 0-4-6 0-12Z" fill="url(#foil)" />
            <path d="M0 6C3-2 9-6 16-6C14 2 8 6 0 6Z" />
            <path d="M0 6C-3-2-9-6-16-6C-14 2-8 6 0 6Z" />
          </g>
        </g>
      )}

      <g fill="url(#foil)">
        <g mask={`url(#m${id})`}>
          <path transform={S} d={GLYPH_S} />
        </g>
        <path transform={R} d={GLYPH_R} />
      </g>
    </svg>
  );
}
