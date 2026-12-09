import { cn } from "@/lib/utils";

type ContactItemProps = {
  label: string;
  value: string;
  href?: string;
  note?: string;
  variant?: "card" | "inline";
  className?: string;
};

export function ContactItem({
  label,
  value,
  href,
  note,
  variant = "card",
  className,
}: ContactItemProps) {
  // Emails y usuarios largos no tienen espacios: en celular se cortan después
  // de la "@" (o donde haga falta) en vez de ensanchar la tarjeta.
  const atIndex = value.indexOf("@");
  const text =
    atIndex > 0 ? (
      <>
        {value.slice(0, atIndex + 1)}
        <wbr />
        {value.slice(atIndex + 1)}
      </>
    ) : (
      value
    );

  const content = href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="text-base leading-7 text-foreground [overflow-wrap:anywhere] hover:text-accent-text focus-visible:outline-none"
    >
      {text}
    </a>
  ) : (
    <p className="text-base leading-7 text-foreground [overflow-wrap:anywhere]">
      {text}
    </p>
  );

  if (variant === "inline") {
    return (
      <div className={cn("space-y-1", className)}>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
          {label}
        </p>
        {content}
        {note ? <p className="text-sm leading-7 text-muted">{note}</p> : null}
      </div>
    );
  }

  return (
    <article
      className={cn(
        "min-w-0 rounded-xl border border-line surface-card p-5",
        className,
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-eyebrow">
        {label}
      </p>
      <div className="mt-3">{content}</div>
      {note ? <p className="mt-2 text-sm leading-7 text-muted">{note}</p> : null}
    </article>
  );
}
