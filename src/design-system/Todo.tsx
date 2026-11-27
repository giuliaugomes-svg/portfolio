import type { ReactNode } from "react";

/** Highlights text that still has to be written. Remove before going live. */
export function Todo({ children }: { children: ReactNode }) {
  return <mark className="ds-todo">[{children}]</mark>;
}
