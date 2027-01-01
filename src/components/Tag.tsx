import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return <li className="rounded-md bg-clay/10 px-2.5 py-1 font-mono text-[0.8125rem] text-clay">{children}</li>;
}
