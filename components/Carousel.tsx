"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Tone = "light" | "dark";

type CarouselProps = {
  items: ReactNode[];
  ariaLabel: string;
  /** Classe de largura aplicada a cada slide. */
  itemClassName?: string;
  tone?: Tone;
  className?: string;
};

const styles = {
  light: {
    dots: "bg-navy/15",
    dotActive: "bg-royal",
    button:
      "border-navy/15 text-navy hover:border-royal hover:bg-royal hover:text-white disabled:hover:border-navy/15 disabled:hover:bg-transparent disabled:hover:text-navy",
    counter: "text-navy/40",
  },
  dark: {
    dots: "bg-white/15",
    dotActive: "bg-cyan",
    button:
      "border-white/15 text-white hover:border-cyan hover:bg-cyan hover:text-navy disabled:hover:border-white/15 disabled:hover:bg-transparent disabled:hover:text-white",
    counter: "text-white/40",
  },
} as const;

export function Carousel({
  items,
  ariaLabel,
  itemClassName = "",
  tone = "light",
  className = "",
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const slides = useCallback(() => {
    const track = trackRef.current;
    return track ? Array.from(track.children) as HTMLElement[] : [];
  }, []);

  const syncState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const children = slides();
    const positions = children.map(
      (child) =>
        child.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft,
    );

    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    positions.forEach((position, index) => {
      const next = Math.abs(position - track.scrollLeft);
      if (next < distance) {
        distance = next;
        closest = index;
      }
    });

    setActive(closest);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }, [slides]);

  useEffect(() => {
    syncState();
    window.addEventListener("resize", syncState);
    return () => window.removeEventListener("resize", syncState);
  }, [syncState, items.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const target = slides()[Math.max(0, Math.min(index, items.length - 1))];
    if (!track || !target) return;

    const left =
      target.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft;

    track.scrollTo({ left, behavior: "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(items.length - 1);
    }
  };

  const current = styles[tone];

  return (
    <div className={className}>
      <div
        ref={trackRef}
        onScroll={syncState}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carrossel"
        aria-label={ariaLabel}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${items.length}`}
            className={`shrink-0 snap-start ${itemClassName}`}
          >
            {item}
          </div>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-between gap-6">
        <div className="flex items-center gap-1">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para o item ${index + 1}`}
              aria-current={active === index}
              className="flex h-8 items-center px-[3px]"
            >
              <span
                className={`block h-[3px] rounded-full transition-all duration-300 ${
                  current.dots
                } ${active === index ? `w-7 ${current.dotActive}` : "w-3"}`}
              />
            </button>
          ))}
          <span
            className={`ml-2 text-[10.5px] tracking-[0.18em] ${current.counter}`}
          >
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Item anterior"
            className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${current.button}`}
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={atEnd}
            aria-label="Próximo item"
            className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${current.button}`}
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </div>
  );
}
