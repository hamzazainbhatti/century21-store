import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import categories from "@/data/categories";

const menus = {
  category: {
    title: "Categories",
    description: "Find what you are looking for.",
    basePath: "/products",
    cta: { name: "View all categories", to: "/products/categories" },
    items: categories, // needs { slug, name } per item
  },
  discover: {
    title: "Discover",
    description: "Discover what is happening in the store.",
    basePath: "/discover",
    items: [
      { slug: "new", name: "New arrivals" },
      { slug: "sale", name: "On sale" },
      { slug: "best-selling", name: "Best selling" },
      { slug: "fullstars", name: "5-star reviews" },
    ],
  },
};

export default function HeaderDropdown({
  id,
  hoveredMenuId,
  pinnedMenuId,
  className = "",
}) {
  const menu = menus[id];
  if (!menu) return null;

  const isOpen = (hoveredMenuId ?? pinnedMenuId) === id;

  return (
    <div
      className={`absolute inset-x-0 top-full p-4 transition-[opacity,translate,display] transition-discrete duration-200 ease-out starting:-translate-y-2 starting:opacity-0 ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none hidden -translate-y-2 opacity-0"
      }`}
    >
      <div
        className={`${className} grid h-[calc(100vh-300px)] grid-cols-[1fr_3fr] grid-rows-1 gap-[0.3em] p-[0.3em]`}
      >
        {/* Left, 1/4: info */}
        <div className="flex flex-col items-start gap-[1em] border-r border-current/20 p-[1.4em] text-[0.7em]">
          <h2 className="font-medium tracking-[0.12em] uppercase">
            {menu.title}
          </h2>
          <p className="text-current/70">{menu.description}</p>
          {menu.cta && (
            <Link
              to={menu.cta.to}
              className="mt-auto inline-flex items-center gap-[1em] font-medium tracking-[0.08em] uppercase underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {menu.cta.name}
              <ArrowUpRight size="1em" className="shrink-0" />
            </Link>
          )}
        </div>

        {/* Right, 3/4: links (scrolls if there are more than fit) */}
        <ul className="flex min-h-0 flex-col p-[0.4em] gap-[0.4em] text-[1em] overflow-y-auto overscroll-contain">
          {menu.items.map(({ slug, name }) => (
            <li key={slug}>
              <Link
                to={`${menu.basePath}/${slug}`}
                className="flex items-center justify-between gap-[0.3em] p-[0.3em] text-[0.7em] uppercase transition-colors hover:bg-current/10 focus-visible:bg-current/10 focus-visible:outline-none"
              >
                {name}
                <ArrowUpRight size="1em" className="shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
