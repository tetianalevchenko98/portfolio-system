/*
 * Котяча лапка в стилі ілюстрації столу: на кнопці (PawHover) і на сторінці 404 (PawArt). Центр долоні в нулі, пальці вгору.
 * Об'єм дають три шари: контур, тінь (line) і трохи менший світлий шар, зсунутий угору.
 */
export const pawToes = [
  [-36, -24, 18],
  [-13, -42, 19],
  [13, -42, 19],
  [36, -24, 18],
];

/** Силует: долоня й пальці. Колір і обводку задає батьківська група. */
export function PawSilhouette() {
  return (
    <>
      <ellipse rx="42" ry="37" />
      <g data-toes>
        {pawToes.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
    </>
  );
}

/** Подушечки. */
export function PawBeans() {
  return (
    <>
      <path d="M0-15C12-15 25 2 23 12C21 22 9 18 0 18C-9 18-21 22-23 12C-25 2-12-15 0-15Z" />
      <g data-toes>
        {pawToes.map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y - 1} rx="8" ry="10" />
        ))}
      </g>
    </>
  );
}

/**
 * Нерухома лапка з рукою для SVG-ілюстрацій: ті самі шари, що й на кнопці.
 * arm — шлях руки, (x, y) — центр долоні, angle — куди дивляться пальці (0 — угору), scale — розмір.
 */
export function PawArt({ arm, x, y, angle, scale }: { arm: string; x: number; y: number; angle: number; scale: number }) {
  const place = (dx: number, dy: number, size: number) =>
    `translate(${x + dx * scale} ${y + dy * scale}) rotate(${angle}) scale(${scale * size})`;
  return (
    <g className="fill-none" strokeLinecap="round">
      <path d={arm} className="stroke-ink" strokeWidth={68 * scale} />
      <g transform={place(0, 0, 1)} className="fill-ink stroke-ink" strokeWidth="12">
        <PawSilhouette />
      </g>
      <path d={arm} className="stroke-line" strokeWidth={56 * scale} />
      <g transform={place(0, 0, 1)} className="fill-line stroke-none">
        <PawSilhouette />
      </g>
      <path d={arm} className="stroke-surface" strokeWidth={44 * scale} transform={`translate(${-3 * scale} ${-6 * scale})`} />
      <g transform={place(-3, -6, 0.88)} className="fill-surface stroke-none">
        <PawSilhouette />
      </g>
      <g transform={place(1, 3, 1)} className="fill-ink stroke-none">
        <PawBeans />
      </g>
      <g transform={place(-2, -3, 0.94)} className="fill-accent stroke-none">
        <PawBeans />
      </g>
    </g>
  );
}
