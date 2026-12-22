import { useId, type ReactNode } from "react";
import { colourOf, describeDesign, type CustomDesign } from "@/lib/custom-design";

/** Draws a carpet design to scale: 100 units wide, height from the real proportions. Works on server and client. */
export function CarpetPreview({
  design,
  widthCm = 244,
  lengthCm = 305,
  className = "",
}: {
  design: Pick<CustomDesign, "design" | "colours" | "artworkUrl">;
  widthCm?: number;
  lengthCm?: number;
  className?: string;
}) {
  const id = useId();
  const H = (100 * lengthCm) / widthCm;
  const c = (i: number) => colourOf(design.colours[i]).hex;
  return (
    <svg viewBox={`0 0 100 ${H}`} className={className} role="img" aria-label={`Preview. ${describeDesign(design as CustomDesign)}`}>
      <defs>
        <clipPath id={`${id}c`}>
          <rect width="100" height={H} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>{draw(design, H, c)}</g>
      <rect x="0.4" y="0.4" width="99.2" height={H - 0.8} fill="none" stroke="#1B1613" strokeOpacity="0.22" strokeWidth="0.8" />
    </svg>
  );
}

function draw(d: Pick<CustomDesign, "design" | "artworkUrl">, H: number, c: (i: number) => string): ReactNode {
  const ground = <rect width="100" height={H} fill={c(0)} />;
  switch (d.design) {
    case "currents": {
      const line = { fill: "none", stroke: c(3), strokeWidth: 1.3 };
      return (
        <>
          {ground}
          <circle cx="108" cy={H * 0.2} r="66" fill={c(1)} {...{ stroke: c(3), strokeWidth: 1.3 }} />
          <circle cx="-8" cy={H * 0.86} r="58" fill={c(1)} stroke={c(3)} strokeWidth="1.3" />
          <circle cx="104" cy={H * 0.72} r="34" fill={c(2)} stroke={c(3)} strokeWidth="1.3" />
          <circle cx="108" cy={H * 0.2} r="50" {...line} />
          <circle cx="-8" cy={H * 0.86} r="42" {...line} />
          <circle cx="-8" cy={H * 0.86} r="25" {...line} />
          <path d={`M-2 ${H * 0.1} C 30 ${H * 0.2}, 20 ${H * 0.42}, 58 ${H * 0.52} S 84 ${H * 0.86}, 62 ${H * 1.03}`} {...line} />
        </>
      );
    }
    case "ember":
      return (
        <>
          {ground}
          <g transform={`scale(1 ${H / 140})`}>
            <path fill={c(1)} d="M10 14 C28 2 52 8 50 26 C48 42 70 34 74 50 C78 66 54 70 40 62 C26 54 30 44 18 42 C2 40 -2 22 10 14Z" />
            <path fill={c(1)} d="M70 10 C84 4 98 14 94 28 C90 40 76 36 72 28 C69 22 62 14 70 10Z" />
            <path fill={c(1)} d="M12 72 C24 64 36 74 34 88 C32 100 48 98 54 110 C60 124 42 136 26 130 C8 124 12 112 10 100 C8 90 2 80 12 72Z" />
            <path fill={c(1)} d="M66 78 C80 70 96 78 94 96 C93 110 98 122 86 130 C74 136 66 124 70 112 C73 102 54 88 66 78Z" />
            <path fill={c(2)} d="M20 20 C30 14 42 18 39 27 C36 34 27 32 21 31 C14 30 13 24 20 20Z" />
            <path fill={c(2)} d="M50 48 C58 44 68 50 64 57 C60 63 48 62 45 57 C43 53 46 50 50 48Z" />
            <path fill={c(2)} d="M20 82 C26 80 28 88 25 94 C22 100 18 96 17 91 C16 87 16 83 20 82Z" />
            <path fill={c(2)} d="M28 112 C36 108 46 112 44 119 C41 126 28 126 24 121 C22 117 24 114 28 112Z" />
            <path fill={c(2)} d="M76 88 C84 84 88 92 86 100 C84 107 78 102 76 97 C74 93 73 90 76 88Z" />
          </g>
        </>
      );
    case "filigree": {
      const petals = Array.from({ length: 12 }, (_, i) => i * 30);
      const corner = "M14 30 C14 20 20 14 30 14 M14 24 C20 24 24 20 24 14 M17 34 C17 27 22 27 22 31 M34 17 C27 17 27 22 31 22";
      return (
        <>
          {ground}
          <rect x="3" y="3" width="94" height={H - 6} fill="none" stroke={c(1)} strokeWidth="3.4" />
          <rect x="9" y="9" width="82" height={H - 18} fill="none" stroke={c(1)} strokeWidth="0.9" />
          {[`translate(0 0)`, `translate(100 0) scale(-1 1)`, `translate(0 ${H}) scale(1 -1)`, `translate(100 ${H}) scale(-1 -1)`].map((t) => (
            <path key={t} d={corner} transform={t} fill="none" stroke={c(1)} strokeWidth="1.1" strokeLinecap="round" />
          ))}
          <g transform={`translate(50 ${H / 2})`}>
            {petals.map((a) => (
              <ellipse key={a} cy="-16" rx="4.6" ry="9" transform={`rotate(${a})`} fill={c(2)} stroke={c(1)} strokeWidth="0.6" />
            ))}
            <circle r="27.5" fill="none" stroke={c(1)} strokeWidth="0.9" />
            <circle r="8" fill={c(1)} />
            <circle r="4.4" fill={c(0)} />
          </g>
        </>
      );
    }
    case "frame":
      return (
        <>
          {ground}
          <rect x="6" y="6" width="88" height={H - 12} fill="none" stroke={c(1)} strokeWidth="12" />
          <rect x="17" y="17" width="66" height={H - 34} fill="none" stroke={c(2)} strokeWidth="1.8" />
        </>
      );
    case "lattice": {
      const rows = Math.max(2, Math.round(H / 25));
      const h = H / rows;
      const cells = Array.from({ length: rows * 4 }, (_, i) => ({ x: (i % 4) * 25, y: Math.floor(i / 4) * h }));
      return (
        <>
          {ground}
          {cells.map(({ x, y }) => (
            <g key={`${x}-${y}`}>
              <path d={`M${x + 12.5} ${y} L${x + 25} ${y + h / 2} L${x + 12.5} ${y + h} L${x} ${y + h / 2}Z`} fill="none" stroke={c(1)} strokeWidth="1.7" />
              <path d={`M${x + 12.5} ${y + h * 0.34} L${x + 16.5} ${y + h / 2} L${x + 12.5} ${y + h * 0.66} L${x + 8.5} ${y + h / 2}Z`} fill={c(2)} />
            </g>
          ))}
        </>
      );
    }
    case "checker": {
      const m = 3;
      const w = (100 - 2 * m) / 6;
      const rows = Math.max(2, Math.round((H - 2 * m) / w));
      const h = (H - 2 * m) / rows;
      return (
        <>
          <rect width="100" height={H} fill={c(2)} />
          {Array.from({ length: rows * 6 }, (_, i) => {
            const x = i % 6;
            const y = Math.floor(i / 6);
            return <rect key={i} x={m + x * w} y={m + y * h} width={w + 0.05} height={h + 0.05} fill={c((x + y) % 2)} />;
          })}
        </>
      );
    }
    case "bands": {
      const n = Math.max(3, Math.round(H / 34));
      const h = H / n;
      return (
        <>
          {ground}
          {Array.from({ length: n }, (_, i) => (
            <g key={i}>
              <rect y={i * h + h * 0.52} width="100" height={h * 0.34} fill={c(1)} />
              <rect y={i * h + h * 0.45} width="100" height={h * 0.035} fill={c(2)} />
              <rect y={i * h + h * 0.9} width="100" height={h * 0.035} fill={c(2)} />
            </g>
          ))}
        </>
      );
    }
    case "artwork":
      return (
        <>
          <rect width="100" height={H} fill="#E8DDCD" />
          {d.artworkUrl ? (
            <image href={d.artworkUrl} width="100" height={H} preserveAspectRatio="xMidYMid slice" />
          ) : (
            <path d={`M50 ${H / 2 - 9} V${H / 2 + 9} M41 ${H / 2} H59`} stroke="#6B4A35" strokeWidth="1.2" />
          )}
        </>
      );
  }
}
