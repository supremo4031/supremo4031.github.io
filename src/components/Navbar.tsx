import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../lib/sections";
import { profile } from "../content/profile";

function useCurrentSection() {
  const [current, setCurrent] = useState<string>("home");

  useEffect(() => {
    function update() {
      const sections = [...document.querySelectorAll<HTMLElement>("section[id]")];
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // The last section can be too short to reach the top, so the page end counts as reaching it.
      const found = atBottom
        ? sections[sections.length - 1]
        : sections.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.3).pop();
      setCurrent(found?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return current;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const current = useCurrentSection();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground">
      <div className="mx-auto flex h-[4.5rem] w-[88%] items-center justify-between md:w-4/5">
        <a href="#home" className="text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = current === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={active ? "text-clay" : "text-soft hover:text-ink"}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-clay px-4 py-2 font-medium text-clay hover:bg-clay hover:text-ground"
          >
            Resume
          </a>
        </nav>

        <button
          className="-mr-2 cursor-pointer px-2 py-2 text-soft hover:text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Sections" className="border-t border-line lg:hidden">
          <div className="mx-auto flex w-[88%] flex-col py-3 md:w-4/5">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} className="py-3 text-soft hover:text-ink">
                {item.label}
              </a>
            ))}
            <a href={profile.resumePath} target="_blank" rel="noreferrer" className="py-3 font-medium text-clay">
              Resume
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
