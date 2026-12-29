const facts = [
  "До дизайну я довго працювала в б'юті-сфері, і звідти в мене любов до краси й увага до деталей.",
  "Люблю порядок і організованість у всьому. Іноді це мінус, але у файлах Figma завжди плюс.",
  "Серйозно ставлюся до кожної задачі й ніколи не кидаю роботу на пів дороги.",
  "Подорожую, щойно з'являється можливість.",
  "Говорю українською, російською, польською та англійською.",
];

export function AboutFacts() {
  return (
    <section id="about-facts" className="flex flex-col gap-6">
      <h2 className="font-heading text-heading">Кілька фактів про мене</h2>
      <ul className="grid list-disc gap-4 pl-6 text-body marker:text-accent lg:grid-cols-2 lg:gap-x-8">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </section>
  );
}
