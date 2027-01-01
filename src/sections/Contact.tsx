import { profile } from "../content/profile";

export function Contact() {
  const email = profile.socials.find((s) => s.label === "Email");
  const others = profile.socials.filter((s) => s.label !== "Email");
  const link = "underline decoration-line decoration-2 underline-offset-8 hover:decoration-clay";

  return (
    <section id="contact" className="pb-24 pt-20">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let's talk</h2>
      <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-soft">
        Happy to talk about backend engineering, system design or event-driven systems. Email is the best way to reach me.
      </p>
      {email ? (
        <a href={email.href} className={`mt-8 inline-block break-all text-xl font-semibold text-clay sm:text-3xl ${link}`}>
          {email.href.replace("mailto:", "")}
        </a>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-lg">
        {others.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={link}>
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
