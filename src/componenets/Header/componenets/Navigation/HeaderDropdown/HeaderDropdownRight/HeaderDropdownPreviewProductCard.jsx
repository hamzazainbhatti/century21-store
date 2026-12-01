import { Link } from "react-router";

export default function HeaderDropdownPreviewProductCard({
  product,
  currentItem,
}) {
  const hasPrice = typeof product.price === "number";
  const hasDiscount =
    hasPrice &&
    product.discountRate != null &&
    product.discountRate > 0 &&
    product.discountRate < 1;
  const price = hasDiscount
    ? product.price * (1 - product.discountRate)
    : product.price;

  return (
    <Link
      to={`${currentItem.to}/${product.id}`}
      className="flex min-w-0 flex-col gap-[0.5em] bg-footer-background/50 p-[0.5em] font-Poppins text-footer-foreground backdrop-blur-2xl"
    >
      <img
        src={product.images[0].files[0].thumbnail}
        alt={product.name}
        className="h-auto w-full aspect-square object-contain"
      />
      <p className="line-clamp-1">{product.name.toUpperCase()}</p>
      {hasPrice ? (
        <div className="mt-auto flex items-center justify-between gap-[0.5em]">
          <div className="flex min-w-0 items-center gap-[0.5em]">
            {hasDiscount && (
              <span className="truncate text-current/50 line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
            <span className="truncate">${price.toFixed(2)}</span>
          </div>
          {hasDiscount && (
            <span className="shrink-0 rounded bg-alert-background px-2 py-1 text-[0.8em] text-alert-foreground">
              {Math.round(product.discountRate * 100)}% OFF
            </span>
          )}
        </div>
      ) : (
        <p>Price Unavailable</p>
      )}
    </Link>
  );
}
