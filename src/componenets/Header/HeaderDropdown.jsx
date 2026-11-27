import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import categories from "@/data/categories";
import { getTagsByCategory } from "@/data/tags";

const menus = {
  category: {
    cta: { name: "View all categories", to: "/products/categories" },
    items: categories,
  },
  discover: {
    basePath: "/discover",
    items: [
      { id: "new", label: "New arrivals" },
      { id: "sale", label: "On sale" },
      { id: "best-selling", label: "Best selling" },
      { id: "fullstars", label: "5-star reviews" },
    ],
  },
};

const scrollListClass =
  "scrollbar min-h-0 overflow-y-auto overscroll-contain [--scrollbar-track:transparent] [--scrollbar-thumb:currentColor]";

export default function HeaderDropdown({ id, hoveredMenuId, pinnedMenuId }) {
  const [activeItemKey, setActiveItemKey] = useState(null);
  const menu = menus[id];
  if (!menu) return null;

  const isOpen = (hoveredMenuId ?? pinnedMenuId) === id;
  const currentItemKey = activeItemKey ?? menu.items[0]?.id ?? {};
  const currentItem = menu.items.find((item) => item.id === currentItemKey);
  const categoryTags =
    id === "category" && currentItem ? getTagsByCategory(currentItemKey) : null;
  const categoryTagEntries = categoryTags
    ? Object.entries(categoryTags).filter(
        ([tag, productIDs]) => tag !== "category" && productIDs.length > 0,
      )
    : [];

  return (
    <div
      className={`absolute bg-header-dropdown-background text-header-dropdown-foreground w-[calc(50vw)] top-full transition-[opacity,translate,display] transition-discrete duration-200 ease-out starting:-translate-y-2 starting:opacity-0 ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none hidden -translate-y-2 opacity-0"
      }`}
    >
      <div className="border border-current/20">
        <div
          className={`grid h-[calc(100vh-300px)] grid-cols-[1fr_3fr] grid-rows-1`}
        >
          {/* Left, 1/4: links, cta */}
          <div className="flex min-h-0 flex-col items-start justify-between border-r border-current/20 pt-[0.5em] pl-[0.5em]">
            <ul
              className={`${scrollListClass} flex w-full flex-col gap-[0.4em] pr-[0.35em] text-[0.9em] [scrollbar-gutter:stable]! ${
                menu.cta ? "h-[85%]" : "flex-1"
              }`}
            >
              {menu.items.map((item) => {
                const itemKey = item.id;
                return (
                  <li key={itemKey}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveItemKey(itemKey)}
                      onFocus={() => setActiveItemKey(itemKey)}
                      onClick={() => setActiveItemKey(itemKey)}
                      className={`flex w-full items-center justify-between gap-[0.3em] h-[3em] py-[0.75em] px-[1em] text-left uppercase hover:bg-header-dropdown-foreground hover:text-header-dropdown-background transition-colors duration-300 ${
                        currentItemKey === itemKey ? "bg-current/10" : ""
                      }`}
                    >
                      {item.label}
                      {item.icon && (
                        <img
                          src={item.icon}
                          alt={item.label}
                          className="h-full w-auto aspect-square"
                          size="1.2em"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {menu.cta && (
              <Link
                to={menu.cta.to}
                className="inline-flex h-[10%] shrink-0 items-center gap-[0.5em] pb-[0.8em] text-[0.6em] font-medium tracking-[0.08em] text-current/80 uppercase underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                {menu.cta.name}
                <ArrowUpRight size="1em" className="shrink-0" />
              </Link>
            )}
          </div>

          {/* Right, 3/4: category tags */}
          <div className="flex flex-col">
            <div className="flex flex-row justify-between items-center text-[2em] px-[0.6em] py-[0.4em] border-b-1 border-current/20">
              <h2 className="uppercase">
                {categoryTags?.category ?? currentItem?.label}
              </h2>
              {currentItem && (
                <Link
                  to={
                    categoryTags
                      ? `/products/${categoryTags.category}`
                      : (currentItem.to ?? `${menu.basePath}/${currentItemKey}`)
                  }
                  className="flex flex-row text-[0.5em] border-2 border-current/20 pl-[0.5em] py-[0.2em] gap-[0.5em] tracking-[0.08em] bg-header-dropdown-foreground text-header-dropdown-background"
                >
                  View All
                  <ArrowUpRight className="h-full w-auto aspect-square flex flex-col text-current/50" />
                </Link>
              )}
            </div>
            {categoryTags && categoryTagEntries.length > 0 ? (
              <ul
                className={`${scrollListClass} flex flex-wrap content-start gap-[1em] py-[1.5em] px-[1em] text-[0.9em]`}
              >
                {categoryTagEntries.map(([tag, productIDs]) => (
                  <li key={tag} className="max-w-full">
                    <Link
                      to={`/products/${categoryTags.category}`}
                      className={`flex flex-row text-[1em] border-2 border-current/20 pl-[0.7em] py-[0.4em] tracking-[0.08em] bg-header-dropdown-foreground text-header-dropdown-background hover:bg-header-dropdown-background hover:text-header-dropdown-foreground transition-colors duration-300`}
                    >
                      <span className="font-medium pr-[0.5em]">{tag}</span>

                      {productIDs.length > 1 ? (
                        <span className="text-current/70 pr-[0.5em]">
                          {"(" + productIDs.length + ")"}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : categoryTags ? (
              <p className="h-full w-full flex justify-center items-center p-[2em] text-current/70">
                No tags found.
              </p>
            ) : (
              <p className="h-full w-full flex justify-center items-center p-[2em] text-current/70">
                No tags for this item.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
