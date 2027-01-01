import { profile } from "../content/profile";

export function Hero() {
  return (
    <section id="home" className="pt-14 lg:pt-20">
      <div className="flex flex-col-reverse gap-12 pb-12 md:flex-row md:items-center md:justify-between lg:pb-16">
        <div>
          <p className="text-xl font-medium text-clay">Hi, I'm</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-none tracking-[-0.03em] sm:text-7xl xl:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-balance text-xl font-semibold text-soft sm:text-3xl">{profile.headline}</p>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-soft">{profile.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-clay px-6 py-3 font-semibold text-ground hover:bg-ink"
            >
              View resume
            </a>
            <a href="#contact" className="rounded-md border border-line px-6 py-3 font-semibold hover:border-clay">
              Get in touch
            </a>
          </div>
        </div>
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={`Portrait of ${profile.name}`}
            width={720}
            height={720}
            className="w-44 shrink-0 rounded-2xl md:w-64 xl:w-80"
          />
        ) : null}
      </div>
    </section>
  );
}
