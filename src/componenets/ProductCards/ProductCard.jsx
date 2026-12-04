import products from "@/data/products";
import categories from "@/data/categories";
import { useState } from "react";
import { Link } from "react-router";
import colors from "@/data/colors";
import { twMerge } from "cn";
import ImageSelector from "@/componenets/ui/ImageSelector";
import { ArrowLeft, ArrowRight } from "lucide-react";

const categoryPaths = Object.fromEntries(
  categories.map(({ id, to }) => [id, to]),
);

function formatRoundness(value) {
  if (typeof value === "number") return `${value}px`;
  if (typeof value === "string") return value;
  throw new Error("Roundness values must be CSS strings or numbers.");
}

function getCornerRoundness(roundness, roundnessX, roundnessY) {
  if (roundnessX !== undefined && roundnessY !== undefined) {
    throw new Error("Pass either roundnessX or roundnessY, not both.");
  }

  if (
    roundness !== undefined &&
    (roundnessX !== undefined || roundnessY !== undefined)
  ) {
    throw new Error("Pass roundness or an axis prop, not both.");
  }

  if (roundnessX !== undefined) {
    if (!Array.isArray(roundnessX) || roundnessX.length !== 2) {
      throw new Error("roundnessX must contain top and bottom values.");
    }

    return [roundnessX[0], roundnessX[0], roundnessX[1], roundnessX[1]].map(
      formatRoundness,
    );
  }

  if (roundnessY !== undefined) {
    if (!Array.isArray(roundnessY) || roundnessY.length !== 2) {
      throw new Error("roundnessY must contain left and right values.");
    }

    return [roundnessY[0], roundnessY[1], roundnessY[1], roundnessY[0]].map(
      formatRoundness,
    );
  }

  if (roundness !== undefined) {
    if (Array.isArray(roundness)) {
      if (roundness.length !== 4) {
        throw new Error("roundness arrays must contain four corner values.");
      }

      return roundness.map(formatRoundness);
    }

    const value = formatRoundness(roundness);
    return [value, value, value, value];
  }

  return ["16px", "16px", "16px", "16px"];
}

function halveRoundness(value) {
  return value === "0" ? "0px" : `calc(${value} / 2)`;
}

export default function ProductCard({
  className,
  category,
  productID,
  roundness,
  roundnessX,
  roundnessY,
}) {
  const product = products[category].find(({ id }) => id === productID);

  function getSelectedColorGroup(color) {
    const imageGroup = product.images.find((image) => image.color === color);

    return { images: imageGroup.files };
  }

  const [selectedColorGroup, setSelectedColorGroup] = useState(() =>
    getSelectedColorGroup(product.colors[0] ?? product.images[0]?.color),
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const selectedImage = selectedColorGroup.images[selectedImageIndex];

  const hasPrice = typeof product.price === "number";
  const hasDiscount =
    hasPrice &&
    typeof product.discountRate === "number" &&
    product.discountRate > 0 &&
    product.discountRate < 1;
  const discountedPrice = hasDiscount
    ? product.price * (1 - product.discountRate)
    : product.price;
  const productPath = `${categoryPaths[category]}/${product.id}`;
  const cornerRoundness = getCornerRoundness(roundness, roundnessX, roundnessY);
  const cardRoundness = cornerRoundness.join(" ");
  const buttonRoundness = cornerRoundness.map(halveRoundness).join(" ");
  const colorSelectorInset = `calc(${cornerRoundness[1]} * 0.75)`;

  function selectColor(color) {
    setSelectedColorGroup(getSelectedColorGroup(color));
    setSelectedImageIndex(0);
  }

  return (
    <article
      className={twMerge(
        "@container group flex min-w-0 w-full flex-col overflow-hidden border border-foreground/10 bg-card-background text-card-foreground shadow-sm transition-shadow duration-200 hover:shadow-md",
        className,
      )}
      style={{
        background:
          "linear-gradient(135deg, var(--card-background), color-mix(in srgb, var(--card-background) 96%, var(--foreground) 4%))",
        borderRadius: cardRoundness,
      }}
    >
      <div className="relative aspect-square w-full overflow-hidden">
        <Link className="absolute inset-0" to={productPath} tabIndex={-1}>
          <img
            src={selectedImage.thumbnail}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {selectedImageIndex > 0 && (
          <button
            type="button"
            className="absolute left-2 top-1/2 z-10 flex size-[clamp(28px,10cqw,40px)] -translate-y-1/2 items-center justify-center rounded-full border border-foreground/10 bg-card-background/80 text-card-foreground transition-colors hover:bg-card-background"
            onClick={() => setSelectedImageIndex(selectedImageIndex - 1)}
          >
            <ArrowLeft className="size-[55%]" />
          </button>
        )}

        {selectedImageIndex < selectedColorGroup.images.length - 1 && (
          <button
            type="button"
            className="absolute right-2 top-1/2 z-10 flex size-[clamp(28px,10cqw,40px)] -translate-y-1/2 items-center justify-center rounded-full border border-foreground/10 bg-card-background/80 text-card-foreground transition-colors hover:bg-card-background"
            onClick={() => setSelectedImageIndex(selectedImageIndex + 1)}
          >
            <ArrowRight className="size-[55%]" />
          </button>
        )}

        {hasDiscount && (
          <span className="absolute bottom-3 right-[clamp(10px,4cqw,18px)] rounded-full bg-alert-background px-[2cqw] py-0 text-[clamp(9px,4.5cqw,12px)] font-medium text-alert-foreground">
            {Math.round(product.discountRate * 100)}% OFF
          </span>
        )}

        {product.colors.length > 0 && (
          <div
            className="absolute z-10 flex max-w-[50%] flex-wrap justify-end gap-[4px]"
            style={{ top: colorSelectorInset, right: colorSelectorInset }}
          >
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                className="flex size-[clamp(20px,8cqw,30px)] shrink-0 items-center justify-center rounded-full bg-card-background/80 p-[3px] transition hover:scale-110"
                onClick={() => selectColor(color)}
              >
                <span
                  className="size-full rounded-full"
                  style={{ backgroundColor: colors[color] }}
                />
              </button>
            ))}
          </div>
        )}

        <ImageSelector
          selectedIndex={selectedImageIndex}
          totalItems={selectedColorGroup.images.length}
          onSelect={setSelectedImageIndex}
          counter={false}
        />
      </div>

      <div className="flex flex-col gap-[clamp(8px,3cqw,14px)] p-[clamp(10px,4cqw,18px)]">
        <div className="flex min-w-0 items-center justify-between gap-[clamp(4px,2cqw,8px)]">
          <Link
            to={productPath}
            className="line-clamp-1 min-w-0 flex-1 text-[clamp(14px,5cqw,20px)] font-medium leading-tight tracking-tight transition-opacity hover:opacity-65"
          >
            {product.name}
          </Link>

          <div className="flex shrink-0 items-baseline gap-[clamp(2px,1cqw,6px)] whitespace-nowrap text-[clamp(11px,4.5cqw,18px)] leading-tight">
            {hasPrice ? (
              <>
                <span className="font-semibold">
                  ${discountedPrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <del className="text-[0.8em] text-foreground-supporting">
                    ${product.price.toFixed(2)}
                  </del>
                )}
              </>
            ) : (
              <span className="text-foreground-supporting">N/A</span>
            )}
          </div>
        </div>

        <p className="line-clamp-2 min-h-[2.6em] text-[clamp(11px,3.8cqw,15px)] leading-[1.3] text-foreground-supporting">
          {product.description}
        </p>

        <button
          type="button"
          className="min-h-[36px] w-full border border-primary bg-secondary px-3 text-[clamp(11px,3.8cqw,14px)] font-medium tracking-wide text-primary transition-colors hover:bg-primary hover:text-secondary"
          style={{ borderRadius: buttonRoundness }}
        >
          ADD TO CART
        </button>
      </div>
    </article>
  );
}
