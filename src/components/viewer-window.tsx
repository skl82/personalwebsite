"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// The "little scrollable viewer window" the nav content appears in.
export function ViewerWindow({
  title,
  onClose,
  active,
  children,
}: {
  title: string;
  onClose: () => void;
  // True when this pane is the one on screen. Panes stay mounted (so embeds
  // stay warm), so we reset the scroll to the top each time one is re-opened.
  active?: boolean;
  children: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [active]);

  return (
    <div className="flex h-full w-full flex-col pt-[env(safe-area-inset-top)] md:border md:bg-paper-2 md:border-line md:pt-0 md:shadow-[0_24px_70px_-30px_rgba(40,33,20,0.55)]">
      {/* title bar — on touch screens the close button is a 48px target, which
          then sets the bar's height; with a mouse it stays compact */}
      <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-2.5 pointer-coarse:py-0">
        <span className="flex items-center gap-2 text-sm text-muted">
          <span className="h-1.5 w-1.5 bg-accent" />
          {title}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="close"
          className="text-muted transition-colors hover:text-accent pointer-coarse:-mr-3 pointer-coarse:flex pointer-coarse:size-12 pointer-coarse:items-center pointer-coarse:justify-center"
        >
          <X className="h-4 w-4 pointer-coarse:size-6" />
        </button>
      </div>
      {/* scrollable body — vertical only: overflow-y-auto alone would let a
          too-wide child scroll it sideways, and long words wrap instead */}
      <div
        ref={scrollRef}
        className="scroll-paper min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain wrap-break-word px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-7"
      >
        {children}
      </div>
    </div>
  );
}
