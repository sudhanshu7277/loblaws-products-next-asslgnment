interface StatusMessageProps {
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  tone?: "neutral" | "error";
}

/** Shared layout for empty and error states. */
export function StatusMessage({ title, description, action, tone = "neutral" }: StatusMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-zinc-300 px-6 py-16 text-center"
    >
      <h2 className={`text-lg font-semibold ${tone === "error" ? "text-red-700" : "text-zinc-900"}`}>{title}</h2>
      {description && <p className="max-w-md text-sm text-zinc-600">{description}</p>}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-2 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
