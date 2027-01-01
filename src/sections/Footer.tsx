import { profile } from "../content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto w-[88%] py-8 text-sm text-soft md:w-4/5">
        © {new Date().getFullYear()} {profile.name}, {profile.location}
      </p>
    </footer>
  );
}
