import categories from "@/data/categories";
import Card from "@/componenets/ui/Card";
import ItemsScrollerReel from "@/componenets/ItemsScrollerReel";

export default function CategoriesSlider() {
  return (
    <section
      aria-label="Shop categories"
      className="w-full overflow-hidden text-card-foreground"
    >
      <div className="m-[0_0_1vw_1vw] font-light">
        <h1 className="text-[4vw]">FEATURED CATEGORIES</h1>
        <p className="ml-[0.5vw] text-[1.6vw] text-card-foreground/60 translate-y-[-0.8vw]">
          Everything we make, sorted for you.
        </p>
      </div>
      <ItemsScrollerReel
        aria-label="Featured categories"
        className="h-auto"
        direction="horizontal"
      >
        {categories.map(({ id, image, name }) => (
          <Card key={id} className="flex flex-col w-[100rem] h-auto p-[12rem]">
            <img
              alt=""
              className="category-icon h-auto w-full object-contain"
              src={image}
            />
            <h1 className="text-lg pt-4 w-full text-center">{name}</h1>
          </Card>
        ))}
      </ItemsScrollerReel>
    </section>
  );
}
