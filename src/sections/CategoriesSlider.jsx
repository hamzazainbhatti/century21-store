import categories from "@/data/categories";
import Card from "@/componenets/ui/Card";
import ItemsScrollerReel from "@/componenets/ItemsScrollerReel";
import { Link } from "react-router";

export default function CategoriesSlider() {
  return (
    <section
      aria-label="Shop categories"
      className="w-full h-full overflow-hidden text-card-foreground"
    >
      <div className="m-[0_0_1vw_1vw] font-light">
        <h1 className="text-[4vw]">FEATURED CATEGORIES</h1>
        <p className="ml-[0.5vw] text-[1.6vw] text-card-foreground/60 translate-y-[-0.8vw]">
          Everything we make, sorted for you.
        </p>
      </div>
      <ItemsScrollerReel className=" h-[50%] w-full" direction="horizontal">
        {categories.map((category) => (
          <Link to={`/products/${category.id}`} key={category.id}>
            <Card
              key={category.id}
              className="pt-[0.5vw] group/category flex flex-col justify-between shrink border-0 h-full w-auto aspect-[1/1.2] min-w-0 min-h-0 hover:bg-card-background/50"
            >
              <p className="text-[1.2vw] text-center font-semibold">
                {category.name}
              </p>
              <img
                src={category.image}
                className="w-full h-auto aspect-square brightness-0 transition-all duration-300 group-hover/category:scale-[1.1] dark:invert"
              />
            </Card>
          </Link>
        ))}
      </ItemsScrollerReel>
    </section>
  );
}
