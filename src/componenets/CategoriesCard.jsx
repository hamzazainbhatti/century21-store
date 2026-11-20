import products from "@/data/products";
import Card from "@/componenets/ui/Card";
import { Link } from "react-router";

export default function CategoriesCard({ category }) {
  const count = products[category.id]?.length ?? 0;

  return (
    <div className="@container w-auto aspect-square h-full">
      <Link
        to={`/products/${category.id}`}
        className="group aspect-square w-auto h-full shrink-0"
      >
        <Card className="flex h-full w-full flex-col items-center justify-between border-0 p-3 hover:bg-card-background/50">
          <p className="text-center font-semibold text-[11cqw]">
            {category.name}
          </p>

          <img
            src={category.image}
            alt=""
            className="min-h-0 w-full flex-1 object-contain brightness-0 transition-transform duration-300 group-hover:scale-110 dark:invert"
          />

          <p className="text-[10cqw] text-card-foreground/60">
            {count} {count === 1 ? "item" : "items"}
          </p>
        </Card>
      </Link>
    </div>
  );
}
