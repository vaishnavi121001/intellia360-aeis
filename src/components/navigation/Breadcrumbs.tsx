import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

type Props = { items: Crumb[]; className?: string };

/** Compact breadcrumb trail. The final crumb is never a link. */
export default function Breadcrumbs({ items, className = "" }: Props) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="inline-flex items-center gap-1.5">
              {c.href && !last ? (
                <Link href={c.href} className="rounded-md px-1 font-semibold text-muted hover:text-royal">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "font-bold text-ink" : "font-semibold"}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden size={14} className="text-line" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
