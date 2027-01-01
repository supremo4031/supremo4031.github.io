import { SectionHeader } from "../components/SectionHeader";
import { achievements, handle } from "../content/competitive";

export function Competitive() {
  return (
    <section id="competitive" className="py-20">
      <SectionHeader
        title="Competitive programming"
        subtitle={
          <>
            You may have met me as <span className="font-mono text-clay">{handle}</span>.
          </>
        }
      />
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {achievements.map((a) => (
          <li key={a.title} className="rounded-lg border border-line p-6">
            {a.url ? (
              <a
                href={a.url}
                target="_blank"
                rel="noreferrer"
                className="text-soft underline decoration-line decoration-2 underline-offset-4 hover:text-ink hover:decoration-clay"
              >
                {a.title}
              </a>
            ) : (
              <p className="text-soft">{a.title}</p>
            )}
            <p className="mt-3 text-2xl font-bold tracking-tight">{a.result}</p>
            <p className="mt-2 text-[0.9375rem] leading-snug text-soft">{a.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
