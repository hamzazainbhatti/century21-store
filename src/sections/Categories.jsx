import CategoriesCard from "@/componenets/CategoriesCard";
import categories from "@/data/categories";

export default function Categories() {
  return (
    <div className="h-full w-full grid-rows-[40%_60%] grid">
      <div className="h-full w-full bg-[pink]">
        <h1 className="font-Poppins text-[4vw]">CATEGORIES</h1>
        <h1>Everything we make, sorted for you.</h1>
      </div>
      <div className="h-full w-full flex flex-row overflow-hidden gap-4 bg-[blue]">
        {categories.map((category) => (
          <CategoriesCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
