import Card from "@/componenets/ui/Card";
import products from "@/data/products";
import RatingStars from "@/componenets/ui/RatingStars";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import colors from "@/data/colors";
import { twMerge } from "cn";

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
        "relative group flex flex-col h-auto cursor-pointer]",
        className,
      )}
    >
      <Link className="block" to={`/products/${category}/${product.id}`}>
        <div
          className="relative w-full aspect-square bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${selectedImage.thumbnailAddress}")`,
          }}
        ></div>
        <div className="flex flex-col p-3">
          <h1 className="text-lg">{product.name}</h1>
          <RatingStars rating={4} />
        </div>
      </Link>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 aspect-square">
        <div className="absolute inset-0 flex flex-row items-center justify-between p-[0.5em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <button
            disabled={selectedImage.index === 0}
            className="pointer-events-none size-[3em] rounded-[999px] bg-primary/10 text-secondary group-hover:pointer-events-auto group-focus-within:pointer-events-auto disabled:opacity-0"
            onClick={goLeft}
          >
            <ArrowLeft className="size-full" aria-hidden="true" />
          </button>
          <button
            disabled={
              selectedImage.index === selectedColorGroup.images.length - 1
            }
            className="pointer-events-none size-[3em] rounded-[999px] bg-primary/10 text-secondary group-hover:pointer-events-auto group-focus-within:pointer-events-auto disabled:opacity-0"
            onClick={goRight}
          >
            <ArrowRight className="size-full" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute top-0 left-0">
          <div className="flex flex-col w-20 h-60 gap-2 p-4">
            {product.colors.map((color) => (
              <button
                key={color}
                className="pointer-events-auto w-full h-auto aspect-square rounded-full border-2 border-primary/30 cursor-pointer"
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
