import Card from "@/componenets/ui/Card";
import products from "@/data/products";
import RatingStars from "../ui/RatingStars";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import colors from "@/data/colors";

export default function ProductCard({ category, productID }) {
  const product = products[category].find((product) => {
    return product.id === productID;
  });

  function getSelectedColorGroup(colorIndex) {
    return {
      index: colorIndex,
      images: product.images.find((_, index) => index === colorIndex).files,
    };
  }
  const [selectedColorGroup, setSelectedColorGroup] = useState(
    getSelectedColorGroup(0),
  );

  function getSelectedImage(imageIndex) {
    return {
      index: imageIndex,
      thumbnailAddress: selectedColorGroup.images[imageIndex].thumbnail,
    };
  }
  const [selectedImage, setSelectedImage] = useState(getSelectedImage(0));

  function goLeft() {
    setSelectedImage((prev) =>
      getSelectedImage(prev.index > 0 ? prev.index - 1 : prev.index),
    );
  }

  function goRight() {
    setSelectedImage((prev) =>
      getSelectedImage(
        prev.index >= selectedColorGroup.images.length - 1
          ? prev.index
          : prev.index + 1,
      ),
    );
  }

  return (
    <Card className="flex flex-col h-auto">
      <div
        className="group relative w-full aspect-square bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${selectedImage.thumbnailAddress}")` }}
      >
        <div className="flex flex-row justify-between items-center w-full h-full p-[0.5em] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowLeft
            className="size-[3em] rounded-[999px] text-secondary bg-primary/10"
            onClick={goLeft}
          />
          <ArrowRight
            className="size-[3em] rounded-[999px] text-secondary bg-primary/10"
            onClick={goRight}
          />
        </div>
        <div className="absolute top-0 left-0">
          <div className="flex flex-col w-20 h-60 gap-2 p-4">
            {product.colors.map((color, index) => (
              <button
                key={index}
                className="w-full h-auto aspect-square rounded-full border-2 border-primary/30 cursor-pointer"
                style={{ backgroundColor: colors[color] }}
                onClick={() => {
                  setSelectedColorGroup(getSelectedColorGroup(index));
                  setSelectedImage(getSelectedImage(0));
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col p-3">
        <h1 className="text-lg">{product.name}</h1>
        <RatingStars rating={4} />
      </div>
    </Card>
  );
}
