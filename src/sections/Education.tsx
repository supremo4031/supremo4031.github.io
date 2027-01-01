import { SectionHeader } from "../components/SectionHeader";
import { education } from "../content/education";

export function Education() {
  return (
    <section id="education" className="py-20">
      <SectionHeader title="Education" />
      {education.map((e) => (
        <div key={e.institution} className="flex flex-col gap-x-8 gap-y-2 rounded-lg border border-line bg-panel p-5 sm:p-7 md:flex-row md:justify-between">
          <div>
            <h3 className="text-xl font-semibold">{e.institution}</h3>
            <p className="mt-1 text-clay">{e.degree}</p>
            <p className="mt-3 text-soft">{e.highlights?.join(". ")}</p>
          </div>
          <p className="font-mono text-sm text-soft md:pt-1">{e.period.replace("—", "to")}</p>
        </div>
      ))}
    </section>
  );
}
