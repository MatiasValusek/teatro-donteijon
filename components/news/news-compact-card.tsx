import Image from "next/image";
import Link from "next/link";
import { newsCategoryLabel } from "@/lib/theme";
import { formatLongDate } from "@/lib/utils";
import type { NewsPost } from "@/types/content";

type NewsCompactCardProps = {
  post: NewsPost;
};

/** Tarjeta liviana para carruseles: imagen, fecha, título y bajada corta. */
export function NewsCompactCard({ post }: NewsCompactCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-foreground/15 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.coverAlt ?? post.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 80vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span
          className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-accent-text shadow-sm backdrop-blur"
        >
          {newsCategoryLabel[post.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <time dateTime={post.publishedAt} className="text-xs text-muted">
          {formatLongDate(post.publishedAt)}
        </time>
        <h3 className="mt-1 text-balance text-lg leading-snug text-foreground">
          <Link
            href={`/novedades/${post.slug}`}
            className="after:absolute after:inset-0 group-hover:text-accent-text focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</p>
      </div>
    </article>
  );
}
