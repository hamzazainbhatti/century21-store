import CategoriesCard from "@/componenets/CategoriesCard";
import categories from "@/data/categories";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

export default function Categories() {
  return (
    <div className="h-full w-full grid grid-rows-[auto_1fr]">
      <div className="w-full flex flex-row justify-between items-start font-Poppins text-[4vw]">
        <h1>CATEGORIES</h1>
        <div className="flex flex-col h-full justify-center">
          <Link
            className="flex flex-row items-center justify-between gap-[0.7em] text-[0.4em] border-2 border-background bg-foreground text-background font-light pl-[0.6em] pr-[0.4em] py-[0.2em] mr-[0.5em]"
            to="/categories"
          >
            <h1>View All</h1>
            <ArrowUpRight strokeWidth={1.4} />
          </Link>
        </div>
      </div>
      <div className="min-h-0 w-full flex flex-row overflow-hidden gap-4">
        {categories.map((category) => (
          <CategoriesCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
