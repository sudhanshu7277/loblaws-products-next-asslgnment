import type { PromoBannerProps } from "@/types/richContent";

const THEMES: Record<NonNullable<PromoBannerProps["theme"]>, { box: string; cta: string; muted: string }> = {
  brand: { box: "bg-red-600 text-white", cta: "bg-white text-red-700 hover:bg-red-50", muted: "text-red-100" },
  dark: { box: "bg-zinc-900 text-white", cta: "bg-white text-zinc-900 hover:bg-zinc-100", muted: "text-zinc-300" },
  light: {
    box: "border border-zinc-200 bg-zinc-50 text-zinc-900",
    cta: "bg-zinc-900 text-white hover:bg-zinc-700",
    muted: "text-zinc-600",
  },
};

export function PromoBanner({ eyebrow, title, message, cta, theme = "brand" }: PromoBannerProps) {
  const styles = THEMES[theme];

  return (
    <aside
      aria-label={title}
      className={`flex flex-col gap-4 rounded-lg px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 ${styles.box}`}
    >
      <div className="flex flex-col gap-1">
        {eyebrow && <p className={`text-xs font-semibold uppercase tracking-widest ${styles.muted}`}>{eyebrow}</p>}
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {message && <p className={`text-sm sm:text-base ${styles.muted}`}>{message}</p>}
      </div>
      {cta && (
        <a
          href={cta.href}
          className={`inline-flex shrink-0 items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors ${styles.cta}`}
        >
          {cta.label}
        </a>
      )}
    </aside>
  );
}
