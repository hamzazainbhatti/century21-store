import ProductCardLarge from "@/componenets/ProductCards/ProductCardLarge";

export default function HeadphonesSection() {
  const categoryName = "headphones";
  return (
    <div className="grid grid-cols-2 grid-rows-3 gap-4">
      <ProductCardLarge
        category={categoryName}
        productID={"beats-on-ear"}
        colorID={"white"}
        imageIndex={0}
      />
    </div>
  );
}
