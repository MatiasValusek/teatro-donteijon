"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types/content";

type PhotoGalleryProps = {
  images: GalleryImage[];
  className?: string;
};

const iconButton =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-foreground shadow-sm transition hover:border-foreground/25";

/**
 * Grilla de fotos que se abren en grande al tocarlas. El visor es claro
 * (fondo del sitio), sin fondos oscuros.
 */
export function PhotoGallery({ images, className }: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const total = images.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((current) =>
        current === null ? current : (current + delta + total) % total,
      ),
    [total],
  );

  useEffect(() => {
    if (openIndex === null) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : images[openIndex];

  return (
    <>
      <ul
        className={cn(
          "grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3",
          className,
        )}
      >
        {images.map((image, index) => (
          <li
            key={`${image.src}-${index}`}
            className={cn(
              index === 0 && total > 2 && "col-span-2 row-span-2",
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-xl border border-line bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={`Ver foto ${index + 1} de ${total}: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes={
                  index === 0 && total > 2
                    ? "(min-width: 1024px) 740px, 100vw"
                    : "(min-width: 1024px) 370px, 50vw"
                }
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${openIndex + 1} de ${total}`}
          className="fixed inset-0 z-50 flex flex-col bg-background/97 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <span className="text-sm text-muted">
              {openIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={close}
              className={iconButton}
              aria-label="Cerrar"
              autoFocus
            >
              <span aria-hidden="true" className="text-xl leading-none">×</span>
            </button>
          </div>

          <div className="relative min-h-0 flex-1 px-4 pb-4 sm:px-16">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain p-2"
              onClick={(event) => event.stopPropagation()}
            />
          </div>

          {total > 1 ? (
            <div
              className="flex items-center justify-center gap-4 pb-6"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                className={iconButton}
                aria-label="Foto anterior"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className={iconButton}
                aria-label="Foto siguiente"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
