import { SectionHeader } from "../components/SectionHeader";
import { skillCategories } from "../content/skills";

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <SectionHeader title="Tools I work with" />
      <dl className="grid gap-x-12 border-t border-line md:grid-cols-2">
        {skillCategories.map((cat) => (
          <div key={cat.name} className="border-b border-line py-5">
            <dt className="font-semibold">{cat.name}</dt>
            <dd className="mt-1.5 font-mono text-[0.9375rem] leading-relaxed text-soft">{cat.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
