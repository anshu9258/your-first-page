import type { ReactNode } from "react";
import Link from "next/link";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

/** Renders text containing **bold** and [label](href) markup. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);

  return (
    <>
      {parts.map((part, i): ReactNode => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{renderInner(bold[1] ?? "")}</strong>;

        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) return <InlineLink key={i} label={link[1] ?? ""} href={link[2] ?? ""} />;

        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

// A link nested inside bold text, e.g. **[label](/x)**, is rare; keep it simple.
function renderInner(text: string) {
  return text;
}

function InlineLink({ label, href }: { label: string; href: string }) {
  const className =
    "font-medium text-ink underline decoration-amber decoration-2 underline-offset-4 transition-colors hover:text-amber";

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  );
}
