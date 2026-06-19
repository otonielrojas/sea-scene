import type { ReactNode } from "react";

export default function PageLayout({ children }: { children: ReactNode }) {
  return <div className="fixed inset-0 h-full w-full bg-[var(--color-bg-dark)]">{children}</div>;
}