import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ExamLinkProps = {
  href: string;
  children: ReactNode;
};

export function ExamLink({ href, children }: ExamLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-1 text-note text-link hover:underline"
    >
      {children}
      <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
