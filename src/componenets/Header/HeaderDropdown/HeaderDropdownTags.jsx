import { Link } from "react-router";
import { getTagsByCategory, tagNames } from "@/data/tags";

export default function HeaderDropdownTags({
  menu,
  currentItem,
  currentItemKey,
}) {
  const categoryTags =
    menu.id === "category" && currentItem
      ? getTagsByCategory(currentItemKey)
      : null;
  const categoryTagEntries = categoryTags
    ? tagNames
        .filter((tag) => categoryTags[tag].length > 0)
        .map((tag) => [tag, categoryTags[tag]])
    : [];

  return categoryTags && categoryTagEntries.length > 0 ? (
    <ul className="flex flex-wrap content-start gap-[0.5em] text-[0.9em]">
      {categoryTagEntries.map(([tag, productIDs]) => (
        <li key={tag} className="max-w-full">
          <Link
            to={`/products/${categoryTags.category}`}
            className="flex flex-row gap-[0.4em] text-[1em] border-2 border-current/20 pl-[0.7em] pr-[0.5em] py-[0.4em] rounded-[0.4444em] tracking-[0.08em] bg-header-dropdown-foreground text-header-dropdown-background hover:bg-header-dropdown-background hover:text-header-dropdown-foreground transition-colors duration-300"
          >
            <span className="font-medium">{tag}</span>
            {productIDs.length > 1 && (
              <span className="text-current/70">
                {"(" + productIDs.length + ")"}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  ) : (
    <p className="flex w-full justify-center items-center p-[2em] text-current/70">
      {categoryTags ? "No tags found." : "No tags for this item."}
    </p>
  );
}
