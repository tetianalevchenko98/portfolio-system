import { Words } from "@/components/motion/Words";

const tools = ["Figma", "FigJam", "Canva", "Notion", "Claude"];

export function AboutTools() {
  return (
    <section id="about-tools" className="flex flex-col gap-6">
      <h2 data-reveal="words" className="font-heading text-heading">
        <Words text="Інструменти" />
      </h2>
      <ul data-reveal-children className="flex flex-wrap gap-3">
        {tools.map((tool) => (
          <li key={tool} className="rounded-control border border-line bg-surface px-4 py-2 text-body">
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
