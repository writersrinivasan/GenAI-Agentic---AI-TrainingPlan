const styles = {
  violet: "bg-violet-soft text-violet",
  blue: "bg-blue-soft text-blue",
  emerald: "bg-emerald-soft text-emerald",
  amber: "bg-amber-soft text-amber",
  rose: "bg-rose-soft text-rose",
} as const;

export function Badge({ color, children }: { color: keyof typeof styles; children: React.ReactNode }) {
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[color]}`}>{children}</span>;
}
