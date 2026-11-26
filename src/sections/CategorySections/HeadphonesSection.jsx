import ProductCardLarge from "@/componenets/ProductCards/ProductCardLarge";
import CategorySectionWrapper from "./CategorySectionWrapper";

export default function HeadphonesSection() {
  const categoryName = "headphones";
  return (
    <CategorySectionWrapper
      categoryName={categoryName}
      categoryDescription="Discover beautifully designed Headphones."
    >
      <ProductCardLarge
        category={categoryName}
        productID={"beats-on-ear"}
        colorID={"white"}
        imageIndex={0}
      />
    </CategorySectionWrapper>
  );
}
