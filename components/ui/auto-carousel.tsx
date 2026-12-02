"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type AutoCarouselProps = {
  /** Nombre accesible del carrusel. */
  label: string;
  children: ReactNode;
  /** Milisegundos entre una diapositiva y la siguiente. */
  interval?: number;
  className?: string;
};

/**
 * Carrusel de una diapositiva a la vez que avanza solo y vuelve a empezar.
 * Se pausa con el mouse encima, con el foco adentro o con la pestaña oculta,
 * y no rota si el usuario prefiere menos movimiento. Con un solo ítem queda fijo.
 */
export function AutoCarousel({
  label,
  children,
  interval = 5000,
  className,
}: AutoCarouselProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const sync = () => setIsPageVisible(document.visibilityState === "visible");

    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const isPaused =
    count < 2 || isHovered || hasFocus || !isPageVisible || prefersReducedMotion;

  // El temporizador se reinicia en cada cambio de diapositiva (también al usar los puntos).
  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % count);
    }, interval);

    return () => window.clearTimeout(timer);
  }, [isPaused, activeIndex, count, interval]);

  const goTo = (index: number) => {
    setActiveIndex(((index % count) + count) % count);
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setHasFocus(false);
    }
  };

  // Deslizar con el dedo en pantallas táctiles.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") {
      pointerStartX.current = event.clientX;
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) {
      return;
    }

    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(delta) > 50 && count > 1) {
      goTo(activeIndex + (delta < 0 ? 1 : -1));
    }
  };

  if (count === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      className={cn("relative", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={onBlur}
    >
      {/* El padding deja ver las sombras; el gap mayor que el padding evita que asome la siguiente. */}
      <div className="-m-4 overflow-hidden p-4">
        <div
          aria-live={isPaused ? "polite" : "off"}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            pointerStartX.current = null;
          }}
          className="flex touch-pan-y gap-8 transition-transform duration-700 ease-[cubic-bezier(0.22,0.7,0.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(calc(${-activeIndex} * (100% + 2rem)))` }}
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={index}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${index + 1} de ${count}`}
                aria-hidden={isActive ? undefined : true}
                inert={!isActive}
                className="w-full shrink-0"
              >
                {slide}
              </div>
            );
          })}
        </div>
      </div>

      {count > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ver obra ${index + 1} de ${count}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex h-6 items-center px-0.5"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-[width,background-color] duration-300",
                  activeIndex === index ? "w-5 bg-accent" : "w-1.5 bg-foreground/20",
                )}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
