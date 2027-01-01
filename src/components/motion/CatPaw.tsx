/** Форма лапки в системі координат 40×44: рука зверху, подушечки до глядача, пальці донизу. */
export function CatPawShape() {
  return (
    <>
      <path d="M12 7C12 0 28 0 28 7C28 13 30 15 34 19C39 24 40 31 37 33C35 35 32 34 31 33C32 39 28 42 24.5 40C23 43 17 43 15.5 40C12 42 8 39 9 33C8 34 5 35 3 33C0 31 1 24 6 19C10 15 12 13 12 7Z" />
      <g className="fill-accent stroke-none">
        <path d="M20 21C24 21 28 25 27 28.5C26 31 23 29.5 20 29.5C17 29.5 14 31 13 28.5C12 25 16 21 20 21Z" />
        <circle cx="7" cy="28" r="2.8" />
        <circle cx="15" cy="35.5" r="3" />
        <circle cx="25" cy="35.5" r="3" />
        <circle cx="33" cy="28" r="2.8" />
      </g>
    </>
  );
}

/** Котяча лапка. Декоративна, кольори з токенів. */
export function CatPaw() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 44" className="block w-8 fill-surface stroke-ink" strokeWidth="2" strokeLinejoin="round">
      <CatPawShape />
    </svg>
  );
}
