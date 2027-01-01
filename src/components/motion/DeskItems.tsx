import type { ReactNode, SVGProps } from "react";

/*
 * Предмети робочого столу: ілюстрація з референсу desk-concept. Декоративні.
 * Відтінки — лише суміші токенів сайту.
 */
const mix = (a: string, share: number, b: string) => `color-mix(in srgb, var(--color-${a}) ${share}%, ${b})`;
const token = (name: string) => `var(--color-${name})`;

const wood = mix("danger", 26, mix("success", 19, token("line")));
const woodDark = mix("ink", 14, wood);
const woodLight = mix("surface", 30, wood);
const ink = token("ink");
const inkSoft = mix("ink", 75, token("ink-muted"));
const gray = mix("ink-muted", 50, token("line"));
const grayLight = mix("ink-muted", 25, token("line"));
const white = token("surface");
const cream = token("canvas");
const line = token("line");
const accent = token("accent");
const pink = mix("danger", 18, mix("accent", 15, white));
const pinkDeep = mix("danger", 30, mix("accent", 26, white));
const coral = mix("danger", 44, white);
const coralDark = mix("danger", 60, white);
const orange = mix("danger", 58, cream);
const leaf = token("success");
const leafDark = mix("success", 70, ink);
const mint = mix("success", 24, white);

/** Заливка й обводка через style: у ньому працюють var() і color-mix(). */
const fill = (color: string) => ({ style: { fill: color } });
const stroke = (color: string, width: number) => ({ style: { stroke: color, strokeWidth: width, fill: "none" } });

function Art({ width, height, children, ...props }: SVGProps<SVGSVGElement> & { width: number; height: number }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block w-full overflow-visible" {...props}>
      {children}
    </svg>
  );
}

export type DeskItem = {
  key: string;
  /** Розмір малюнка в одиницях сцени. */
  width: number;
  /** Місце на широкому столі (сцена 1000×470). */
  wide: [number, number];
  /** Місце на вузькому (сцена 400×470). Без нього предмета на телефоні немає. */
  narrow?: [number, number];
  art: ReactNode;
};

/** Порядок у списку — порядок накладання. */
export const deskItems: DeskItem[] = [
  {
    key: "board",
    width: 190,
    wide: [590, 30],
    art: (
      <Art width={190} height={120}>
        <rect x="6" y="6" width="184" height="114" {...fill(woodDark)} />
        <rect width="184" height="114" {...fill(mix("ink", 30, wood))} />
        <rect x="8" y="8" width="168" height="98" {...fill(wood)} />
        <rect x="62" y="22" width="56" height="62" {...fill(white)} />
        <circle cx="90" cy="24" r="3" {...fill(ink)} />
        <path d="M70 40l4 4 7-8M70 54l4 4 7-8" {...stroke(ink, 2)} />
        <rect x="70" y="66" width="8" height="8" {...stroke(ink, 1.5)} />
        <g {...fill(gray)}>
          <rect x="86" y="39" width="24" height="3" />
          <rect x="86" y="53" width="24" height="3" />
          <rect x="86" y="68" width="24" height="3" />
        </g>
        <rect x="128" y="30" width="34" height="30" transform="rotate(6 145 45)" {...fill(pink)} />
      </Art>
    ),
  },
  {
    key: "lamp",
    width: 140,
    wide: [44, 62],
    narrow: [4, 62],
    art: (
      <Art width={140} height={250}>
        <ellipse cx="50" cy="244" rx="42" ry="6" {...fill(woodDark)} />
        <rect x="14" y="228" width="72" height="14" rx="4" {...fill(ink)} />
        <rect x="44" y="120" width="10" height="112" transform="rotate(-10 49 176)" {...fill(inkSoft)} />
        <rect x="44" y="40" width="9" height="96" transform="rotate(52 48 88)" {...fill(inkSoft)} />
        <circle cx="40" cy="124" r="9" {...fill(ink)} />
        <circle cx="92" cy="58" r="9" {...fill(ink)} />
        <path d="M84 46L134 78L112 112L70 80Z" {...fill(mix("ink", 86, white))} />
        <path d="M112 112L134 78L138 84L118 116Z" {...fill(ink)} />
        <ellipse cx="114" cy="98" rx="18" ry="8" transform="rotate(34 114 98)" {...fill(cream)} />
      </Art>
    ),
  },
  {
    key: "photo",
    width: 96,
    wide: [194, 236],
    narrow: [18, 330],
    art: (
      <Art width={96} height={100}>
        <polygon points="4,96 18,20 26,20 14,96" {...fill(woodDark)} />
        <rect x="14" y="6" width="80" height="90" {...fill(woodDark)} />
        <rect x="10" y="2" width="80" height="90" {...fill(wood)} />
        <rect x="20" y="12" width="60" height="70" {...fill(cream)} />
        <rect x="26" y="18" width="48" height="58" {...fill(mint)} />
        <g {...fill(orange)}>
          <circle cx="50" cy="52" r="15" />
          <polygon points="37,44 40,30 47,40" />
          <polygon points="63,44 60,30 53,40" />
          <path d="M40 76q10-14 20 0" />
        </g>
        <circle cx="44" cy="50" r="2" {...fill(ink)} />
        <circle cx="56" cy="50" r="2" {...fill(ink)} />
        <path d="M47 57q3 3 6 0" {...stroke(ink, 1.5)} />
      </Art>
    ),
  },
  {
    key: "plant",
    width: 60,
    wide: [312, 244],
    art: (
      <Art width={60} height={84}>
        <path
          d="M30 40C20 20 8 22 6 14C18 14 26 24 30 40M30 40C38 18 50 18 54 10C44 14 34 24 30 40M30 42C26 20 30 6 32 0C36 12 34 28 30 42"
          {...fill(leaf)}
        />
        <path d="M30 40C38 18 50 18 54 10C44 20 36 28 30 40" {...fill(leafDark)} />
        <rect x="12" y="40" width="36" height="40" rx="6" {...fill(white)} />
        <rect x="36" y="40" width="12" height="40" rx="4" {...fill(line)} />
        <ellipse cx="30" cy="40" rx="18" ry="4" {...fill(line)} />
      </Art>
    ),
  },
  {
    key: "laptop",
    width: 216,
    wide: [392, 168],
    narrow: [160, 178],
    art: (
      <Art width={216} height={160}>
        <rect x="24" width="168" height="116" rx="8" {...fill(ink)} />
        <rect x="32" y="8" width="152" height="100" rx="3" {...fill(pink)} />
        <rect x="44" y="22" width="60" height="8" rx="4" {...fill(accent)} />
        <g {...fill(white)}>
          <rect x="44" y="38" width="96" height="5" rx="2.5" />
          <rect x="44" y="48" width="80" height="5" rx="2.5" />
          <rect x="44" y="66" width="44" height="30" rx="4" />
        </g>
        <rect x="96" y="66" width="44" height="30" rx="4" {...fill(pinkDeep)} />
        <path d="M14 118H202L214 146H2Z" {...fill(gray)} />
        <path d="M2 146H214V152Q214 156 208 156H8Q2 156 2 152Z" {...fill(mix("ink-muted", 70, line))} />
        <g {...fill(inkSoft)}>
          <rect x="30" y="124" width="156" height="5" rx="2" />
          <rect x="26" y="132" width="164" height="5" rx="2" />
        </g>
        <rect x="84" y="140" width="48" height="5" rx="2" {...fill(grayLight)} />
      </Art>
    ),
  },
  {
    key: "clock",
    width: 54,
    wide: [662, 262],
    art: (
      <Art width={54} height={58}>
        <rect x="8" y="48" width="8" height="8" {...fill(inkSoft)} />
        <rect x="38" y="48" width="8" height="8" {...fill(inkSoft)} />
        <circle cx="27" cy="28" r="25" {...fill(gray)} />
        <circle cx="27" cy="28" r="20" {...fill(white)} />
        <path d="M27 28V14M27 28L36 33" strokeLinecap="round" {...stroke(ink, 2.5)} />
        <circle cx="27" cy="28" r="2" {...fill(accent)} />
      </Art>
    ),
  },
  {
    key: "basket",
    width: 134,
    wide: [836, 200],
    art: (
      <Art width={134} height={124}>
        <rect x="24" y="10" width="54" height="70" rx="3" transform="rotate(-6 51 45)" {...fill(wood)} />
        <rect x="30" width="58" height="80" rx="3" {...fill(woodLight)} />
        <rect x="42" y="16" width="36" height="36" {...fill(white)} />
        <g {...fill(gray)}>
          <rect x="48" y="24" width="24" height="2" />
          <rect x="48" y="31" width="24" height="2" />
          <rect x="48" y="38" width="16" height="2" />
        </g>
        <path d="M30 6H24M30 16H24M30 26H24" {...stroke(ink, 2)} />
        <rect x="96" y="6" width="6" height="66" transform="rotate(12 99 40)" {...fill(orange)} />
        <rect x="108" y="14" width="6" height="58" transform="rotate(18 111 44)" {...fill(accent)} />
        {/* Прозора підкладка, щоб кошик можна було взяти й між прутами. */}
        <rect x="6" y="66" width="124" height="52" rx="4" fill="transparent" {...{ style: { stroke: ink, strokeWidth: 3 } }} />
        <path d="M22 66V118M38 66V118M54 66V118M70 66V118M86 66V118M102 66V118M118 66V118" {...stroke(ink, 2.5)} />
        <path d="M6 92H130" {...stroke(ink, 2)} />
      </Art>
    ),
  },
  {
    key: "cup",
    width: 120,
    wide: [734, 328],
    narrow: [268, 332],
    art: (
      <Art width={120} height={104}>
        <ellipse cx="54" cy="92" rx="52" ry="11" {...fill(woodDark)} />
        <ellipse cx="54" cy="89" rx="48" ry="9" {...fill(woodLight)} />
        <path d="M40 0q-6-8 2-14M56 0q-6-8 2-14" transform="translate(0 16)" {...stroke(gray, 2.5)} />
        <path d="M14 22H94V76Q94 90 80 90H28Q14 90 14 76Z" {...fill(coral)} />
        <path d="M76 22H94V76Q94 90 80 90H76Z" {...fill(coralDark)} />
        <ellipse cx="54" cy="22" rx="40" ry="8" {...fill(mix("surface", 40, coral))} />
        <ellipse cx="54" cy="23" rx="33" ry="5" {...fill(mix("danger", 30, ink))} />
        <path d="M94 36q24 4 0 36" {...stroke(coralDark, 9)} />
      </Art>
    ),
  },
  {
    key: "sticker",
    width: 112,
    wide: [186, 382],
    art: (
      <Art width={112} height={58}>
        <polygon points="8,8 104,0 110,44 14,52" {...fill(coralDark)} />
        <polygon points="4,4 100,0 104,42 8,48" {...fill(coral)} />
      </Art>
    ),
  },
  {
    key: "note",
    width: 150,
    wide: [428, 366],
    narrow: [114, 382],
    art: (
      <Art width={150} height={76}>
        <rect x="4" y="6" width="144" height="68" rx="3" {...fill(mix("surface", 35, wood))} />
        <rect width="144" height="68" rx="3" {...fill(white)} />
        <g textAnchor="middle" fontSize="17" className="font-body" fontWeight="500">
          <text x="72" y="30" {...fill(ink)}>
            Порядок —
          </text>
          <text x="72" y="52" {...fill(accent)}>
            моя суперсила
          </text>
        </g>
      </Art>
    ),
  },
];

/** Стільниця під предметами. */
export function DeskSurface() {
  return (
    <svg className="absolute inset-0 size-full rounded-card" style={{ background: mix("line", 45, cream) }}>
      <rect y="63.8%" width="100%" height="36.2%" {...fill(wood)} />
      <rect y="63.8%" width="100%" height="1.7%" {...fill(woodDark)} />
      {["73.4%", "84%", "93.6%"].map((y) => (
        <line key={y} x1="0" y1={y} x2="100%" y2={y} {...stroke(mix("ink", 7, wood), 2)} />
      ))}
    </svg>
  );
}
