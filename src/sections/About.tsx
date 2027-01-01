import { profile } from "../content/profile";
import { SectionHeader } from "../components/SectionHeader";

export function About() {
  return (
    <section id="about" className="py-20">
      <SectionHeader title="About me" />
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_27rem] xl:gap-20">
        <div className="max-w-[64ch] space-y-5 text-lg leading-relaxed text-soft">
          {profile.aboutParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden xl:sticky xl:top-28 rounded-lg border border-line bg-line">
          {profile.highlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse justify-end bg-panel p-5 sm:p-6">
              <dt className="mt-1 text-[0.9375rem] leading-snug text-soft">{h.label}</dt>
              <dd className="text-3xl font-bold tracking-tight">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
