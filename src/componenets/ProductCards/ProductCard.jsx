import Card from "@/componenets/ui/Card";
import products from "@/data/products";
import categories from "@/data/categories";
import RatingStars from "@/componenets/ui/RatingStars";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import colors from "@/data/colors";
import { twMerge } from "cn";

const categoryPaths = Object.fromEntries(
  categories.map(({ id, to }) => [id, to]),
);

export default function ProductCard({ className, category, productID }) {
  const product = products[category].find((product) => {
    return product.id === productID;
  });

  function getSelectedColorGroup(color) {
    const imageGroup = product.images.find((image) => image.color === color);

    return { color, images: imageGroup.files };
  }

  const [selectedColorGroup, setSelectedColorGroup] = useState(() =>
    getSelectedColorGroup(product.colors[0] ?? product.images[0]?.color),
  );

  function getSelectedImage(colorGroup, imageIndex) {
    const image = colorGroup.images[imageIndex];

    return {
      index: imageIndex,
      thumbnailAddress: image.thumbnail,
    };
  }

  const [selectedImage, setSelectedImage] = useState(() =>
    getSelectedImage(selectedColorGroup, 0),
  );

  const hasPrice = typeof product.price === "number";
  const hasDiscount =
    hasPrice &&
    typeof product.discountRate === "number" &&
    product.discountRate > 0 &&
    product.discountRate < 1;
  const discountedPrice = hasDiscount
    ? product.price * (1 - product.discountRate)
    : product.price;

  function goLeft() {
    setSelectedImage((prev) =>
      getSelectedImage(
        selectedColorGroup,
        prev.index > 0 ? prev.index - 1 : prev.index,
      ),
    );
  }

  function goRight() {
    setSelectedImage((prev) =>
      getSelectedImage(
        selectedColorGroup,
        prev.index >= selectedColorGroup.images.length - 1
          ? prev.index
          : prev.index + 1,
      ),
    );
  }

  return (
    <Card
      className={twMerge(
        "@container relative group flex flex-col h-auto cursor-pointer",
        className,
      )}
    >
      <Link className="block" to={`${categoryPaths[category]}/${product.id}`}>
        <div
          className="relative w-full aspect-square bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${selectedImage.thumbnailAddress}")`,
          }}
        ></div>
        <div className="flex flex-col p-3">
          <h1 className="text-[2cqh] font-[550]">
            {product.name.toUpperCase()}
          </h1>
          <RatingStars
            rating={4}
            className="text-[clamp(0.75rem,9cqw,12rem)]"
          />

          <div className="pl-1 text-left">
            {/* 
                Temporary fallback until price data is added.
                TODO: ADD PRICES
             */}
            {hasPrice ? (
              <div className="flex flex-wrap items-baseline justify-start gap-x-[3cqw]">
                <span className="font-light tracking-tight text-[15cqw]">
                  {discountedPrice.toFixed(2)}
                  <span className="text-[7.5cqw]">$</span>
                </span>
                {hasDiscount && (
                  <>
                    <del className="text-[7.5cqw] text-foreground-supporting">
                      {product.price.toFixed(2) + "$"}
                    </del>
                    <span className="text-[7.5cqw] font-medium tracking-wide text-foreground-supporting">
                      {Math.round(product.discountRate * 100)}%OFF
                    </span>
                  </>
                )}
              </div>
            ) : (
              <p className="text-[9cqw]">Price Unavailable</p>
            )}
          </div>
        </div>
      </Link>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 aspect-square">
        <div className="absolute inset-0 flex flex-row items-center justify-between p-[0.5em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <button
            disabled={selectedImage.index === 0}
            className="pointer-events-none size-[3em] rounded-[999px] bg-foreground/10 text-background group-hover:pointer-events-auto group-focus-within:pointer-events-auto disabled:opacity-0"
            onClick={goLeft}
          >
            <ArrowLeft className="size-full" aria-hidden="true" />
          </button>
          <button
            disabled={
              selectedImage.index === selectedColorGroup.images.length - 1
            }
            className="pointer-events-none size-[3em] rounded-[999px] bg-foreground/10 text-background group-hover:pointer-events-auto group-focus-within:pointer-events-auto disabled:opacity-0"
            onClick={goRight}
          >
            <ArrowRight className="size-full" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute top-0 left-0">
          <div className="flex flex-col w-auto aspect-1/3 h-[clamp(50rem,30cqw,90rem)] gap-2 p-4">
            {product.colors.map((color) => (
              <button
                key={color}
                className="pointer-events-auto w-full h-auto aspect-square rounded-full border-2 border-foreground/30 cursor-pointer"
                style={{ backgroundColor: colors[color] }}
                onClick={() => {
                  const nextColorGroup = getSelectedColorGroup(color);
                  setSelectedColorGroup(nextColorGroup);
                  setSelectedImage(getSelectedImage(nextColorGroup, 0));
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
