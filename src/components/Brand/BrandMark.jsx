import { useId } from "react";
import "./BrandMark.css";

const HEX_POINTS = "50,8 86.4,29 86.4,71 50,92 13.6,71 13.6,29";

/**
 * Símbolo MK — hexágono pontiagudo vazado com contorno em gradiente roxo/magenta.
 * Fiel às referências em public/identidade.png, public/M (2).png e public/M (3).png.
 */
export function MKHexSymbol({
  size = 28,
  strokeWidth = 6,
  uniform = false,
  className = "",
  ...props
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `mk-hex-grad-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`mk-hex-symbol ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="12%" y1="10%" x2="88%" y2="90%">
          {uniform ? (
            <>
              <stop offset="0%" stopColor="#D900FF" />
              <stop offset="50%" stopColor="#9B2CFF" />
              <stop offset="100%" stopColor="#D900FF" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#D900FF" />
              <stop offset="28%" stopColor="#7C00FF" />
              <stop offset="50%" stopColor="#3B0066" />
              <stop offset="74%" stopColor="#7C00FF" />
              <stop offset="100%" stopColor="#D900FF" />
            </>
          )}
        </linearGradient>
      </defs>
      <polygon
        points={HEX_POINTS}
        stroke={`url(#${gradId})`}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
        strokeMiterlimit="4"
      />
    </svg>
  );
}

/**
 * Wordmark MK — traçado geométrico largo de alto peso, com M robusto e K com corte angular.
 */
export function MKWordmark({ height = 22, className = "", ...props }) {
  const width = Math.round((height * 194) / 80);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 194 80"
      fill="currentColor"
      className={`mk-wordmark ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      {/* Letra M geométrica */}
      <path d="M4 4H33L50 43L67 4H96V76H76V34L59 76H41L24 34V76H4V4Z" />
      {/* Haste vertical do K */}
      <rect x="116" y="4" width="23" height="72" />
      {/* Braços angulares do K */}
      <path d="M149 28L164 4H190L167.5 40L190 76H164L149 52V28Z" />
    </svg>
  );
}

/**
 * Logo principal — hexágono contornado + wordmark MK.
 */
export function MKLogo({
  symbolSize = 28,
  wordmarkHeight = 20,
  className = "",
}) {
  return (
    <span className={`mk-logo ${className}`.trim()}>
      <MKHexSymbol size={symbolSize} strokeWidth={6.5} />
      <MKWordmark height={wordmarkHeight} />
    </span>
  );
}

/**
 * Identidade institucional — wordmark MK + "TECNOLOGIA · DESENVOLVIMENTO · INOVAÇÃO".
 */
export function MKInstitutionalMark({
  compact = false,
  className = "",
}) {
  return (
    <div
      className={`mk-institutional ${compact ? "mk-institutional--compact" : ""} ${className}`.trim()}
    >
      <div className="mk-institutional__top">
        <MKHexSymbol
          size={compact ? 20 : 24}
          strokeWidth={6.5}
          uniform={compact}
          className="mk-institutional__symbol"
        />
        <MKWordmark
          height={compact ? 16 : 20}
          className="mk-institutional__wordmark"
        />
      </div>
      <p className="mk-institutional__pillars">
        <span>TECNOLOGIA</span>
        <span className="mk-institutional__dot" aria-hidden="true">·</span>
        <span>DESENVOLVIMENTO</span>
        <span className="mk-institutional__dot" aria-hidden="true">·</span>
        <span>INOVAÇÃO</span>
      </p>
    </div>
  );
}

const MESH_HEXAGONS = [
  // Coluna superior-esquerda
  { cx: 52, cy: 76, opacity: 0.72 },
  // Linha intermediária
  { cx: 118, cy: 188, opacity: 0.9 },
  { cx: 250, cy: 188, opacity: 0.34 },
  // Linha inferior (cluster estilo M (2).png)
  { cx: 52, cy: 300, opacity: 0.78 },
  { cx: 184, cy: 300, opacity: 0.88 },
  { cx: 316, cy: 300, opacity: 0.74 },
  { cx: 448, cy: 300, opacity: 0.28 },
  // Base
  { cx: 118, cy: 412, opacity: 0.38 },
  { cx: 250, cy: 412, opacity: 0.62 },
];

function getHexPoints(cx, cy, r = 68) {
  const dx = +(r * Math.sqrt(3) * 0.5).toFixed(1);
  const dy = +(r * 0.5).toFixed(1);
  return [
    `${cx},${cy - r}`,
    `${cx + dx},${cy - dy}`,
    `${cx + dx},${cy + dy}`,
    `${cx},${cy + r}`,
    `${cx - dx},${cy + dy}`,
    `${cx - dx},${cy - dy}`,
  ].join(" ");
}

/**
 * Malha hexagonal sutil — cluster de hexágonos vazados com borda em gradiente roxo/magenta.
 */
export function MKHexMesh({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const strokeGradId = `mk-mesh-stroke-${uid}`;
  const fillGradId = `mk-mesh-fill-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 540 490"
      fill="none"
      className={`mk-hex-mesh ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={strokeGradId} x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#D900FF" />
          <stop offset="30%" stopColor="#7C00FF" />
          <stop offset="52%" stopColor="#2E004F" />
          <stop offset="76%" stopColor="#7C00FF" />
          <stop offset="100%" stopColor="#D900FF" />
        </linearGradient>
        <radialGradient id={fillGradId} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#140720" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#050507" stopOpacity="0.1" />
        </radialGradient>
      </defs>
      {MESH_HEXAGONS.map((hex, index) => (
        <polygon
          key={index}
          points={getHexPoints(hex.cx, hex.cy, 66)}
          fill={`url(#${fillGradId})`}
          stroke={`url(#${strokeGradId})`}
          strokeWidth="2.4"
          strokeLinejoin="miter"
          opacity={hex.opacity}
        />
      ))}
    </svg>
  );
}

/**
 * Poliedro roxo facetado — gatilho visual inspirado em public/glass.jpeg.
 */
export function MKPolyhedronIcon({ size = 34, className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const coreGlowId = `mk-poly-core-${uid}`;
  const topFacetId = `mk-poly-top-${uid}`;
  const leftFacetId = `mk-poly-left-${uid}`;
  const rightFacetId = `mk-poly-right-${uid}`;
  const rimDarkId = `mk-poly-rim-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`mk-polyhedron ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <radialGradient id={coreGlowId} cx="52%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#F25CFF" />
          <stop offset="48%" stopColor="#B800F0" />
          <stop offset="82%" stopColor="#5C00B8" />
          <stop offset="100%" stopColor="#1B0A2E" />
        </radialGradient>
        <linearGradient id={topFacetId} x1="25%" y1="15%" x2="72%" y2="55%">
          <stop offset="0%" stopColor="#463E50" />
          <stop offset="42%" stopColor="#B630FF" />
          <stop offset="100%" stopColor="#EE55FF" />
        </linearGradient>
        <linearGradient id={leftFacetId} x1="18%" y1="45%" x2="64%" y2="85%">
          <stop offset="0%" stopColor="#261D30" />
          <stop offset="35%" stopColor="#B100E8" />
          <stop offset="85%" stopColor="#6D00D6" />
          <stop offset="100%" stopColor="#24093B" />
        </linearGradient>
        <linearGradient id={rightFacetId} x1="50%" y1="28%" x2="90%" y2="75%">
          <stop offset="0%" stopColor="#D600D9" />
          <stop offset="55%" stopColor="#7C00FF" />
          <stop offset="100%" stopColor="#1A1324" />
        </linearGradient>
        <linearGradient id={rimDarkId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A5266" />
          <stop offset="50%" stopColor="#2A2233" />
          <stop offset="100%" stopColor="#120E18" />
        </linearGradient>
      </defs>

      {/* Silhueta base escura translúcida */}
      <polygon
        points="54,10 83,28 91,45 83,74 56,91 23,71 17,41 27,22"
        fill={`url(#${coreGlowId})`}
      />

      {/* Facetas externas escuras (efeito cristal fumê) */}
      <polygon points="54,10 83,28 69,32 27,22" fill={`url(#${rimDarkId})`} opacity="0.92" />
      <polygon points="27,22 28,45 17,41" fill="#463F4F" opacity="0.9" />
      <polygon points="17,41 28,45 23,71" fill="#1C1724" opacity="0.88" />
      <polygon points="83,28 91,45 83,74 74,69 69,32" fill="#181220" opacity="0.72" />
      <polygon points="23,71 62,72 56,91" fill="#2A1D3B" opacity="0.78" />

      {/* Facetas centrais luminosas roxo/magenta */}
      <polygon points="27,22 69,32 52,48 28,45" fill={`url(#${topFacetId})`} opacity="0.92" />
      <polygon points="28,45 52,48 62,72 23,71" fill={`url(#${leftFacetId})`} opacity="0.92" />
      <polygon points="69,32 83,74 62,72 52,48" fill={`url(#${rightFacetId})`} opacity="0.9" />
      <polygon points="62,72 83,74 56,91" fill="#A938FF" opacity="0.78" />

      {/* Arestas especulares sutis */}
      <path
        d="M27 22L69 32L52 48L28 45ZM52 48L62 72L83 74M62 72L56 91M28 45L23 71"
        stroke="rgba(255, 224, 255, 0.36)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <polygon
        points="54,10 83,28 91,45 83,74 56,91 23,71 17,41 27,22"
        stroke="rgba(232, 185, 255, 0.28)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}
