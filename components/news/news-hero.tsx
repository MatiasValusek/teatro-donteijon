import Image from "next/image";
import { Container } from "@/components/ui/container";
import { newsCategoryLabel, newsCategoryStyles } from "@/lib/theme";
import { formatLongDate } from "@/lib/utils";
import type { NewsPost } from "@/types/content";

type NewsHeroProps = {
  post: NewsPost;
};

export function NewsHero({ post }: NewsHeroProps) {
  const categoryStyle = newsCategoryStyles[post.category];

  return (
    <section className="page-hero-space-compact">
      <Container>
        <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_32px_rgba(24,24,27,0.06)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:order-1 lg:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyle.chip}`}
              >
                {newsCategoryLabel[post.category]}
              </span>
              <time
                dateTime={post.publishedAt}
                className="text-xs uppercase tracking-[0.12em] text-accent-text"
              >
                {formatLongDate(post.publishedAt)}
              </time>
            </div>

            <h1 className="mt-5 text-balance text-[2rem] leading-[1.08] text-foreground sm:text-[2.6rem] lg:text-[3rem]">
              {post.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8">
              {post.excerpt}
            </p>
          </div>

          <div className="relative order-first aspect-[16/10] bg-[#F3E4C7] lg:order-2 lg:aspect-auto lg:min-h-[26rem]">
            <Image
              src={post.coverImage}
              alt={post.coverAlt ?? post.title}
              fill
              priority
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 52vw, calc(100vw - 2rem)"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
