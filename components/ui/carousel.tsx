"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type CarouselProps = {
  /** Nombre accesible del carrusel (ej. "Obras en cartel"). */
  label: string;
  children: ReactNode;
  /** Ancho de cada ítem. Por defecto ~85% en celular para dejar ver el siguiente. */
  itemClassName?: string;
  /** Puntos indicadores en celular. */
  showDots?: boolean;
  className?: string;
  /** Extiende el carrusel hasta el borde de la pantalla en celular/tablet. */
  bleed?: boolean;
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Carousel({
  label,
  children,
  itemClassName = "basis-[85%] sm:basis-[60%] lg:basis-[calc((100%-2rem)/3)]",
  showDots = true,
  className,
  bleed = true,
}: CarouselProps) {
  const items = Children.toArray(children);
  const count = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  // Estado de las flechas según la posición del scroll.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const update = () => {
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener("scroll", update);
      resizeObserver.disconnect();
    };
  }, [count]);

  // Punto activo: el primer ítem visible en su mayor parte.
  useEffect(() => {
    const track = trackRef.current;

    if (!track || count < 2) {
      return;
    }

    const visible = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.index);

          if (entry.isIntersecting) {
            visible.add(index);
          } else {
            visible.delete(index);
          }
        }

        if (visible.size > 0) {
          setActiveIndex(Math.min(...visible));
        }
      },
      { root: track, threshold: 0.6 },
    );

    itemRefs.current.slice(0, count).forEach((item) => {
      if (item) {
        observer.observe(item);
      }
    });

    return () => observer.disconnect();
  }, [count]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    const item = itemRefs.current[index];

    if (!track || !item) {
      return;
    }

    const paddingLeft = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;

    track.scrollTo({
      left: item.offsetLeft - paddingLeft,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const scrollByPage = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByPage(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByPage(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(count - 1);
    }
  };

  const hasOverflow = !(atStart && atEnd);

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      className={cn("relative", className)}
    >
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className={cn(
          "scrollbar-none relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain -mb-3 pb-6 pt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
          bleed &&
            "-mx-4 scroll-px-4 px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0",
        )}
      >
        {items.map((child, index) => (
          <div
            key={index}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            data-index={index}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${index + 1} de ${count}`}
            className={cn(
              "min-w-0 shrink-0 snap-start",
              count === 1 ? "basis-full" : itemClassName,
            )}
          >
            {child}
          </div>
        ))}
      </div>

      {count > 1 ? (
        <div className="mt-2 flex items-center justify-center gap-3 md:justify-end">
          {showDots ? (
            <div className="flex items-center gap-1.5 md:hidden">
              {items.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  aria-label={`Ir al elemento ${index + 1} de ${count}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-200",
                    activeIndex === index
                      ? "w-5 bg-accent"
                      : "w-1.5 bg-foreground/20",
                  )}
                />
              ))}
            </div>
          ) : null}

          {hasOverflow ? (
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => scrollByPage(-1)}
                disabled={atStart}
                aria-label="Anterior"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-white text-foreground shadow-sm hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByPage(1)}
                disabled={atEnd}
                aria-label="Siguiente"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-white text-foreground shadow-sm hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
