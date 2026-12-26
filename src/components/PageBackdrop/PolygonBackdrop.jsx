import { useId } from "react";
import "./PolygonBackdrop.css";

function PolygonDefs({ prefix }) {
  return (
    <defs>
      <linearGradient id={`${prefix}-stroke-main`} x1="8%" y1="10%" x2="92%" y2="88%">
        <stop offset="0%" stopColor="#D900FF" stopOpacity="0.62" />
        <stop offset="45%" stopColor="#7C00FF" stopOpacity="0.44" />
        <stop offset="100%" stopColor="#2E004F" stopOpacity="0.16" />
      </linearGradient>
      <linearGradient id={`${prefix}-stroke-soft`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B44CFF" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#4A0080" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id={`${prefix}-fill-facet`} x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#D900FF" stopOpacity="0.11" />
        <stop offset="55%" stopColor="#7C00FF" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#1A062E" stopOpacity="0.01" />
      </linearGradient>
      <linearGradient id={`${prefix}-fill-deep`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C00FF" stopOpacity="0.09" />
        <stop offset="100%" stopColor="#2E004F" stopOpacity="0.02" />
      </linearGradient>
    </defs>
  );
}

/**
 * Camada decorativa sutil com polígonos roxos para as páginas secundárias.
 * Usa pointer-events: none e baixa opacidade para preservar contraste e leitura.
 */
export default function PolygonBackdrop({ routeKey = "default" }) {
  const uid = useId().replace(/:/g, "");
  const topPrefix = `pg-top-${uid}`;
  const midPrefix = `pg-mid-${uid}`;
  const botPrefix = `pg-bot-${uid}`;

  return (
    <div
      className="polygon-backdrop"
      data-route={routeKey}
      aria-hidden="true"
    >
      <div className="polygon-backdrop__ambient polygon-backdrop__ambient--top" />
      <div className="polygon-backdrop__ambient polygon-backdrop__ambient--mid" />
      <div className="polygon-backdrop__ambient polygon-backdrop__ambient--bottom" />

      {/* Cluster superior direito — polígonos facetados e hexágonos */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 560"
        fill="none"
        className="polygon-backdrop__cluster polygon-backdrop__cluster--top-right"
        focusable="false"
      >
        <PolygonDefs prefix={topPrefix} />

        {/* Hexágono maior de fundo */}
        <polygon
          points="440,34 558,102 558,238 440,306 322,238 322,102"
          fill={`url(#${topPrefix}-fill-deep)`}
          stroke={`url(#${topPrefix}-stroke-main)`}
          strokeWidth="1.6"
        />

        {/* Facetas internas triangulares no hexágono */}
        <polygon
          points="440,34 558,102 454,170"
          fill={`url(#${topPrefix}-fill-facet)`}
          stroke={`url(#${topPrefix}-stroke-soft)`}
          strokeWidth="1"
        />
        <polygon
          points="322,102 454,170 322,238"
          fill={`url(#${topPrefix}-fill-deep)`}
          stroke={`url(#${topPrefix}-stroke-soft)`}
          strokeWidth="1"
        />

        {/* Pentágono inclinado sobreposto */}
        <polygon
          points="272,146 374,198 346,312 228,318 188,212"
          fill={`url(#${topPrefix}-fill-facet)`}
          stroke={`url(#${topPrefix}-stroke-main)`}
          strokeWidth="1.35"
          opacity="0.72"
        />

        {/* Polígono cristalino inferior do cluster */}
        <polygon
          points="488,266 592,318 564,432 452,448 408,348"
          fill={`url(#${topPrefix}-fill-deep)`}
          stroke={`url(#${topPrefix}-stroke-soft)`}
          strokeWidth="1.25"
          opacity="0.78"
        />

        {/* Fragmentos geométricos pequenos de profundidade */}
        <polygon
          points="196,74 268,96 248,162 174,142"
          fill={`url(#${topPrefix}-fill-deep)`}
          stroke={`url(#${topPrefix}-stroke-soft)`}
          strokeWidth="1.1"
          opacity="0.52"
        />
        <polygon
          points="356,368 418,396 392,462 326,430"
          fill="none"
          stroke={`url(#${topPrefix}-stroke-soft)`}
          strokeWidth="1.1"
          opacity="0.48"
        />
      </svg>

      {/* Cluster intermediário esquerdo — contrapeso geométrico sutil */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 520"
        fill="none"
        className="polygon-backdrop__cluster polygon-backdrop__cluster--mid-left"
        focusable="false"
      >
        <PolygonDefs prefix={midPrefix} />

        <polygon
          points="126,64 232,126 232,250 126,312 20,250 20,126"
          fill={`url(#${midPrefix}-fill-deep)`}
          stroke={`url(#${midPrefix}-stroke-main)`}
          strokeWidth="1.45"
          opacity="0.68"
        />
        <polygon
          points="126,64 232,126 142,196 20,126"
          fill={`url(#${midPrefix}-fill-facet)`}
          stroke={`url(#${midPrefix}-stroke-soft)`}
          strokeWidth="1"
          opacity="0.6"
        />
        <polygon
          points="204,242 304,284 282,386 176,396 146,304"
          fill={`url(#${midPrefix}-fill-deep)`}
          stroke={`url(#${midPrefix}-stroke-soft)`}
          strokeWidth="1.25"
          opacity="0.58"
        />
        <polygon
          points="72,334 152,374 132,456 46,442"
          fill="none"
          stroke={`url(#${midPrefix}-stroke-soft)`}
          strokeWidth="1.15"
          opacity="0.52"
        />
      </svg>

      {/* Cluster inferior direito — profundidade em páginas longas */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 420 380"
        fill="none"
        className="polygon-backdrop__cluster polygon-backdrop__cluster--bottom-right"
        focusable="false"
      >
        <PolygonDefs prefix={botPrefix} />

        <polygon
          points="244,44 346,104 346,222 244,282 142,222 142,104"
          fill={`url(#${botPrefix}-fill-deep)`}
          stroke={`url(#${botPrefix}-stroke-main)`}
          strokeWidth="1.4"
          opacity="0.62"
        />
        <polygon
          points="132,188 214,224 194,316 106,308 88,236"
          fill={`url(#${botPrefix}-fill-facet)`}
          stroke={`url(#${botPrefix}-stroke-soft)`}
          strokeWidth="1.15"
          opacity="0.54"
        />
        <polygon
          points="244,44 346,104 252,164"
          fill={`url(#${botPrefix}-fill-facet)`}
          stroke={`url(#${botPrefix}-stroke-soft)`}
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
