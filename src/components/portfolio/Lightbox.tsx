import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Shot } from "@/content/portfolio";

const control =
  "inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-300 hover:border-foreground/50 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground";

/** Fullscreen preview of one project's screenshots. `index` null = closed. */
export function Lightbox({
  title,
  shots,
  index,
  onIndexChange,
}: {
  title: string;
  shots: Shot[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const shot = index === null ? undefined : shots[index];

  const step = (delta: number) => {
    if (index === null) return;
    onIndexChange((index + delta + shots.length) % shots.length);
  };

  return (
    <Dialog.Root open={shot !== undefined} onOpenChange={(open) => !open && onIndexChange(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/90 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          data-testid="lightbox"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 p-4 pt-16 outline-hidden duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          onClick={(e) => {
            if (e.target === e.currentTarget) onIndexChange(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
          }}
          onTouchStart={(e) => {
            const t = e.touches[0];
            touchStart.current = t ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchEnd={(e) => {
            const start = touchStart.current;
            const t = e.changedTouches[0];
            touchStart.current = null;
            if (!start || !t) return;
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
          }}
        >
          <Dialog.Title className="sr-only">{title} screenshots</Dialog.Title>
          <Dialog.Close className={`${control} absolute top-4 right-4`} aria-label="Close preview">
            <X className="size-4" strokeWidth={1.5} />
          </Dialog.Close>

          {shot && (
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              className="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-xl border border-border object-contain"
              style={{ height: "calc(100dvh - 10rem)" }}
            />
          )}

          <div className="flex items-center gap-5">
            <button
              type="button"
              className={control}
              aria-label="Previous screenshot"
              onClick={() => step(-1)}
            >
              <ChevronLeft className="size-4" strokeWidth={1.5} />
            </button>
            <p className="label-caps min-w-14 text-center text-muted-foreground" aria-live="polite">
              {(index ?? 0) + 1} / {shots.length}
            </p>
            <button
              type="button"
              className={control}
              aria-label="Next screenshot"
              onClick={() => step(1)}
            >
              <ChevronRight className="size-4" strokeWidth={1.5} />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
