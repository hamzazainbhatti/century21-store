import CategoriesCard from "@/componenets/CategoriesCard";
import categories from "@/data/categories";

export default function Categories() {
  return (
    <div className="h-full w-full grid-rows-[40%_60%] grid">
      <div className="h-full w-full bg-[pink]"></div>
      <div className="h-full w-full flex flex-row overflow-hidden gap-4 bg-[blue]">
        {categories.map((category) => (
          <CategoriesCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
