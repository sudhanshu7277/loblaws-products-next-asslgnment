import type { ProductRating } from "@/types/product";

const MAX_STARS = 5;

interface StarRatingProps {
  rating: ProductRating;
}

/** Read-only star rating; partial stars via a clipped overlay. */
export function StarRating({ rating }: StarRatingProps) {
  const rate = Math.min(Math.max(rating.rate, 0), MAX_STARS);
  const fillPercent = (rate / MAX_STARS) * 100;
  const label = `Rated ${rate.toFixed(1)} out of ${MAX_STARS}, ${rating.count} reviews`;

  return (
    <div className="flex items-center gap-1.5 text-sm" role="img" aria-label={label}>
      <span className="relative inline-block leading-none tracking-tight" aria-hidden="true">
        <span className="text-zinc-300">★★★★★</span>
        <span
          className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-500"
          style={{ width: `${fillPercent}%` }}
        >
          ★★★★★
        </span>
      </span>
      <span className="text-zinc-600" aria-hidden="true">
        {rate.toFixed(1)} ({rating.count})
      </span>
    </div>
  );
}
