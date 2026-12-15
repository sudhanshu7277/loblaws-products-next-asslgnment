import Image from "next/image";
import { PRODUCT_IMAGE_SIZES } from "@/config/grid";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import { AddToCartButton } from "./AddToCartButton";
import { StarRating } from "./StarRating";

interface ProductTileProps {
  product: Product;
  /** Load the image eagerly for above-the-fold tiles. */
  eagerImage?: boolean;
}

export function ProductTile({ product, eagerImage = false }: ProductTileProps) {
  const { title, image, price, rating, category } = product;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-square bg-white">
        <Image
          src={image}
          alt={title}
          fill
          sizes={PRODUCT_IMAGE_SIZES}
          loading={eagerImage ? "eager" : "lazy"}
          className="object-contain p-4"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-zinc-100 p-3 sm:p-4">
        <p className="text-xs uppercase tracking-wide text-zinc-500">{category}</p>
        <h2 className="line-clamp-2 text-sm font-medium text-zinc-900" title={title}>
          {title}
        </h2>
        <StarRating rating={rating} />
        <p className="text-lg font-semibold text-zinc-900">{formatPrice(price)}</p>
        <div className="mt-auto pt-2">
          <AddToCartButton productTitle={title} />
        </div>
      </div>
    </article>
  );
}
