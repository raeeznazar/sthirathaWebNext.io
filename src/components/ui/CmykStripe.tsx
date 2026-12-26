import type { ReactElement } from "react";
/** Four-block process-colour bar (C, M, Y, K): the brand's print-trade signature. */
export function CmykStripe({ className = "h-1.5" }: { className?: string }): ReactElement {
  return (
    <div className={`flex ${className}`} aria-hidden="true">
      <i className="flex-1 bg-cmyk-c" />
      <i className="flex-1 bg-cmyk-m" />
      <i className="flex-1 bg-cmyk-y" />
      <i className="flex-1 bg-white/30" />
    </div>
  );
}
