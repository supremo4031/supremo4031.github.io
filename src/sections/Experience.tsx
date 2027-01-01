import { SectionHeader } from "../components/SectionHeader";
import { Tag } from "../components/Tag";
import { experience, type ExperienceItem } from "../content/experience";

/** Turns **phrase** into emphasised text. */
function withEmphasis(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

/** Puts consecutive roles at the same company together, keeping the newest first. */
function groupByCompany(items: ExperienceItem[]) {
  const groups: { company: string; roles: ExperienceItem[] }[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last?.company === item.company) last.roles.push(item);
    else groups.push({ company: item.company, roles: [item] });
  }
  return groups;
}

const until = (end: string) => (end === "Present" ? "now" : end);

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <SectionHeader title="Where I've worked" />
      <div className="space-y-8">
        {groupByCompany(experience).map(({ company, roles }) => (
          <article key={company} className="overflow-hidden rounded-lg border border-line bg-panel">
            <header className="flex flex-col gap-x-8 gap-y-1 border-b border-line px-5 py-5 sm:px-7 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-2xl font-bold tracking-tight">{company}</h3>
              <p className="font-mono text-sm text-soft">
                {roles[roles.length - 1].start} to {until(roles[0].end)}
              </p>
            </header>
            <ol className="px-5 sm:px-7">
              {roles.map((role, i) => {
                const now = role.end === "Present";
                const last = i === roles.length - 1;
                return (
                  <li key={role.role} className="relative py-7 pl-8 sm:pl-10">
                    {/* The line joins this role to the one before it. */}
                    {!last ? <span aria-hidden="true" className="absolute -bottom-9 left-[7px] top-9 w-0.5 bg-line" /> : null}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-[2.1rem] h-4 w-4 rounded-full border-2 ${now ? "border-clay bg-clay" : "border-soft bg-panel"}`}
                    />
                    <div className="flex flex-col gap-x-8 gap-y-1 md:flex-row md:items-baseline md:justify-between">
                      <h4 className="text-xl font-semibold text-clay">
                        {/* Keep the level number with the title. */}
                        {role.role.replace(/ (\w{1,2})$/, "\u00a0$1")}
                      </h4>
                      <p className="shrink-0 font-mono text-sm text-soft">
                        {role.start} to {until(role.end)}
                      </p>
                    </div>
                    {role.location ? <p className="mt-1 text-[0.9375rem] text-soft">{role.location}</p> : null}
                    <ul className="mt-4 max-w-[88ch] list-disc space-y-2.5 pl-5 leading-relaxed text-soft marker:text-clay">
                      {role.highlights.map((h) => (
                        <li key={h}>{withEmphasis(h)}</li>
                      ))}
                    </ul>
                    {role.stack ? (
                      <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                        {role.stack.map((s) => (
                          <Tag key={s}>{s}</Tag>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
