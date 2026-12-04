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
        "@container relative group flex flex-col h-auto cursor-pointer rounded-[20px] overflow-hidden",
        className,
      )}
    >
      {hasDiscount ? (
        <div className="absolute z-1 m-[0.5em] px-[0.4em] py-[0.1em] top-0 right-0 bg-alert-background/40 text-alert-background text-[0.8em] font-medium border border-alert-background rounded-full">
          {Math.round(product.discountRate * 100)}% OFF
        </div>
      ) : null}
      <Link className="block" to={`${categoryPaths[category]}/${product.id}`}>
        <div
          className="relative w-full aspect-square bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${selectedImage.thumbnailAddress}")`,
          }}
        ></div>
        <div className="flex flex-col px-[0.8em] py-[0.6em] gap-[0.18em]">
          <h1 className="text-[2.2cqh] font-[550]">{product.name}</h1>

          <span className="flex flex-row gap-1">
            <RatingStars
              rating={4}
              className="text-[clamp(0.75rem,7.2cqw,12rem)]"
            />
            <p className="text-[0.8em] text-foreground-supporting">
              4.5 (128 reviews)
            </p>
          </span>
          <span className="flex flex-row justify-between items-center font-Poppins">
            <p className="font-medium text-[0.8em] text-current/70">
              Originally:
            </p>
            <span className="font-plus-jakarta-sans text-[#797979]">
              {hasDiscount ? (
                <del className="text-[5cqw]">
                  {product.price.toFixed(2) + "$"}
                </del>
              ) : (
                ""
              )}
            </span>
          </span>
          <img src="/assets/display-price-line.webp" alt="" />

          <div className="pl-1 text-left">
            {/* 
                Temporary fallback until price data is added.
                TODO: ADD PRICES
             */}
            {hasPrice ? (
              <div className="flex w-full flex-row items-center justify-center">
                <span className="text-[6.5cqw] font-medium text-foreground-supporting">
                  {discountedPrice.toFixed(2)}$
                </span>
              </div>
            ) : (
              <p className="text-[6.5cqw]">Price Unavailable</p>
            )}
          </div>
        </div>
      </Link>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 aspect-square">
        <button
          type="button"
          className="pointer-events-auto absolute right-0 bottom-0 m-[0.6em] size-[3em] cursor-pointer rounded-full bg-primary fill-secondary p-[0.7em] transition-colors duration-300 hover:bg-primary/75"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="full"
            height="full"
            aria-hidden="true"
          >
            <path d="M21,6H18A6,6,0,0,0,6,6H3A3,3,0,0,0,0,9V19a5.006,5.006,0,0,0,5,5H16.686A6,6,0,1,1,24,14.537V9A3,3,0,0,0,21,6ZM8,6a4,4,0,0,1,8,0Z" />
            <path d="M23,18H21V16a1,1,0,0,0-2,0v2H17a1,1,0,0,0,0,2h2v2a1,1,0,0,0,2,0V20h2a1,1,0,0,0,0-2Z" />
          </svg>
        </button>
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
          <div className="flex w-max flex-row items-center gap-2 p-4">
            {product.colors.map((color) => (
              <button
                key={color}
                className="pointer-events-auto size-[clamp(14px,12cqw,24px)] shrink-0 rounded-full border-2 border-foreground/30 cursor-pointer"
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
