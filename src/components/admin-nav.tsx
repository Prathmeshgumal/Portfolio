import Link from "next/link";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/resume", label: "Resume" },
];

export function AdminNav({ current }: { current: string }) {
  return (
    <nav className="flex gap-1 text-sm" aria-label="Admin">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={link.href === current ? "page" : undefined}
          className={cn(
            "rounded-full px-3 py-1 transition-colors",
            link.href === current
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
