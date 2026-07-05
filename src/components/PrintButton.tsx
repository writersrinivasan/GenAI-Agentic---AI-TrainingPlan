"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="print:hidden rounded-full bg-primary text-primary-foreground px-3 py-1.5 text-sm hover:bg-primary-hover transition-colors shadow-sm"
    >
      🖨 Print / Export PDF
    </button>
  );
}
