"use client";

import type { ReactElement } from "react";

export default function RouteError({ reset }: { reset: () => void }): ReactElement {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-3xl font-semibold text-dark">Something went wrong</h1>
      <p className="max-w-md text-muted">Please try again, or reach us on WhatsApp or by phone.</p>
      <button type="button" onClick={reset} className="btn-primary">
        Try again
      </button>
    </section>
  );
}
