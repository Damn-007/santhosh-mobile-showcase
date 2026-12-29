import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/content/portfolio";
import { Lightbox } from "./Lightbox";

/**
 * Screenshot gallery.
 * - Tablet/desktop: the section pins and the strip moves horizontally in step with vertical scroll.
 * - Mobile or reduced motion: a plain touch-friendly horizontal swipe strip.
 */
export function ScrollGallery({ title, shots }: { title: string; shots: Shot[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [linked, setLinked] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLinked(wide.matches && !calm.matches);
    sync();
    wide.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const viewport = viewportRef.current;
    const strip = stripRef.current;
    if (!wrap || !viewport || !strip) return;

    if (!linked) {
      wrap.style.height = "";
      strip.style.transform = "";
      for (const el of Array.from(strip.children)) (el as HTMLElement).style.opacity = "";
      return;
    }

    let travel = 0;
    let frame = 0;

    const measure = () => {
      travel = Math.max(0, strip.scrollWidth - viewport.clientWidth);
      wrap.style.height = `${window.innerHeight + travel * 1.5}px`;
      update();
    };

    const update = () => {
      frame = 0;
      const rect = wrap.getBoundingClientRect();
      const range = wrap.offsetHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      strip.style.transform = `translate3d(${-progress * travel}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;

      const view = viewport.getBoundingClientRect();
      let seen = 0;
      for (const el of Array.from(strip.children)) {
        const r = (el as HTMLElement).getBoundingClientRect();
        const visible = Math.min(r.right, view.right) - Math.max(r.left, view.left);
        const ratio = Math.min(1, Math.max(0, visible / r.width));
        (el as HTMLElement).style.opacity = String(0.25 + 0.75 * ratio);
        if (ratio > 0.6) seen += 1;
      }
      if (countRef.current) {
        countRef.current.textContent = String(Math.max(1, seen)).padStart(2, "0");
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const images = Array.from(strip.querySelectorAll("img"));
    for (const img of images) img.addEventListener("load", measure);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      for (const img of images) img.removeEventListener("load", measure);
    };
  }, [linked]);

  // Keyboard users: when a screenshot off to the side receives focus, scroll the page to the
  // point where the pinned strip shows it.
  const revealOnFocus = (el: HTMLElement, i: number) => {
    const wrap = wrapRef.current;
    if (!linked || !wrap || !el.matches(":focus-visible")) return;
    const range = wrap.offsetHeight - window.innerHeight;
    const progress = shots.length > 1 ? i / (shots.length - 1) : 0;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * range, behavior: "auto" });
  };

  const total = String(shots.length).padStart(2, "0");

  return (
    <div ref={wrapRef} className="relative mt-12" data-testid={`gallery-${title}`}>
      <div className={linked ? "sticky top-0 flex h-dvh items-center" : ""}>
        <div className="grid w-full gap-6 md:grid-cols-[170px_minmax(0,1fr)] md:items-center md:gap-10">
          <div>
            <p className="label-caps text-subtle">Screens</p>
            <p className="mt-2 text-lg tracking-tight text-foreground">{title}</p>
            {linked ? (
              <>
                <p className="label-caps mt-6 text-muted-foreground">
                  <span ref={countRef}>01</span> / {total}
                </p>
                <div className="mt-3 h-px w-28 bg-border">
                  <div
                    ref={barRef}
                    className="h-px origin-left bg-foreground"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </>
            ) : (
              <p className="label-caps mt-2 text-muted-foreground">Swipe to view · {total}</p>
            )}
          </div>

          <div
            ref={viewportRef}
            className={
              linked
                ? "overflow-clip"
                : "no-scrollbar -mx-6 snap-x snap-mandatory overflow-x-auto px-6"
            }
          >
            <div
              ref={stripRef}
              className={
                linked
                  ? "flex w-max items-center gap-8 pl-[56%] will-change-transform"
                  : "flex w-max items-center gap-4"
              }
            >
              {shots.map((shot, i) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setOpen(i)}
                  onFocus={(e) => revealOnFocus(e.currentTarget, i)}
                  aria-label={`View fullscreen: ${shot.alt}`}
                  className="group shrink-0 cursor-zoom-in snap-center rounded-xl transition-opacity duration-150 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
                >
                  <img
                    src={shot.thumb ?? shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="h-[380px] w-auto rounded-xl border border-border object-contain transition-colors duration-300 group-hover:border-foreground/50 md:h-[min(50vh,420px)]"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Lightbox title={title} shots={shots} index={open} onIndexChange={setOpen} />
    </div>
  );
}
