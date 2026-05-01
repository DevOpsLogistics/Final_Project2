import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  slug: string;
  price: number;
  salePrice?: number | null;
  image?: string;
  category?: string;
}

export default function ProductCard({
  name,
  slug,
  price,
  salePrice,
  image,
  category,
}: ProductCardProps) {
  const discount = salePrice
    ? Math.round(((price - salePrice) / price) * 100)
    : 0;

  return (
    <a
      href={`/products/${slug}`}
      className="group overflow-hidden rounded-xl border bg-white shadow-sm transition-all hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-gray-300">
            📦
          </div>
        )}

        {discount > 0 && (
          <span className="absolute top-2 left-2 rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        {category && (
          <span className="text-xs text-blue-600">{category}</span>
        )}
        <h3 className="mt-1 line-clamp-2 text-sm font-medium text-gray-900">
          {name}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-red-600">
            {formatPrice(salePrice || price)}
          </span>
          {salePrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(price)}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
