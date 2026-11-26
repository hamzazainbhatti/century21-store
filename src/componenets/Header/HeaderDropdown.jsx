import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import categories from "@/data/categories";
import products from "@/data/products";

const menus = {
  category: {
    cta: { name: "View all categories", to: "/products/categories" },
    items: categories,
  },
  discover: {
    basePath: "/discover",
    items: [
      { slug: "new", name: "New arrivals" },
      { slug: "sale", name: "On sale" },
      { slug: "best-selling", name: "Best selling" },
      { slug: "fullstars", name: "5-star reviews" },
    ],
  },
};

const categoryPaths = Object.fromEntries(
  categories.map(({ id, to }) => [id, to]),
);

const allProducts = Object.entries(products).flatMap(([category, list]) =>
  list.map((product) => ({ ...product, category })),
);

const hoverClass =
  "transition-colors hover:bg-current/10 focus-visible:bg-current/10 focus-visible:outline-none";

const scrollListClass =
  "scrollbar min-h-0 overflow-y-auto overscroll-contain [--scrollbar-track:transparent] [--scrollbar-thumb:currentColor]";

const formatPrice = (value) => `$${value.toFixed(2)}`;

function getMenuItemKey(item) {
  return item.id ?? item.slug;
}

function getMenuItemLabel(item) {
  return item.label ?? item.name;
}

function getMenuProducts(menuId, itemKey) {
  if (menuId === "category") {
    return allProducts.filter((product) => product.category === itemKey);
  }
  if (itemKey === "sale") {
    return allProducts.filter((product) => product.discountRate);
  }
  return allProducts;
}

function ProductCard({ product }) {
  const { id, category, name, price, discountRate } = product;
  return (
    <li>
      <Link
        to={`${categoryPaths[category]}/${id}`}
        className={`flex flex-col gap-[0.4em] p-[0.3em] ${hoverClass}`}
      >
        <span className="font-medium">{name}</span>
        {price != null && (
          <span className="text-current/70">
            {formatPrice(price * (1 - (discountRate ?? 0)))}
            {discountRate && <s className="ml-[0.5em]">{formatPrice(price)}</s>}
          </span>
        )}
      </Link>
    </li>
  );
}

export default function HeaderDropdown({
  id,
  hoveredMenuId,
  pinnedMenuId,
  className = "",
}) {
  const [activeItemKey, setActiveItemKey] = useState(null);
  const menu = menus[id];
  if (!menu) return null;

  const isOpen = (hoveredMenuId ?? pinnedMenuId) === id;
  const currentItemKey =
    activeItemKey ?? getMenuItemKey(menu.items[0] ?? {});
  const currentItem = menu.items.find(
    (item) => getMenuItemKey(item) === currentItemKey,
  );
  const menuProducts = getMenuProducts(id, currentItemKey);

  return (
    <div
      className={`absolute ${className} inset-x-0 top-full transition-[opacity,translate,display] transition-discrete duration-200 ease-out starting:-translate-y-2 starting:opacity-0 ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none hidden -translate-y-2 opacity-0"
      }`}
    >
      <div className="border border-current/20">
        <div
          className={`grid h-[calc(100vh-300px)] grid-cols-[1fr_3fr] grid-rows-1 gap-[0.3em]`}
        >
          {/* Left, 1/4: links, cta */}
          <div className="flex min-h-0 flex-col items-start justify-between border-r border-current/20 pt-[1em] pl-[1em]">
            <ul
              className={`${scrollListClass} flex w-full flex-col gap-[0.4em] pr-[1em] text-[0.9em] [scrollbar-gutter:stable]! ${
                menu.cta ? "h-[80%]" : "flex-1"
              }`}
            >
              {menu.items.map((item) => {
                const itemKey = getMenuItemKey(item);
                return (
                  <li key={itemKey}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveItemKey(itemKey)}
                      onFocus={() => setActiveItemKey(itemKey)}
                      onClick={() => setActiveItemKey(itemKey)}
                      className={`flex w-full items-center justify-between gap-[0.3em] p-[0.3em] text-left uppercase ${hoverClass} ${
                        currentItemKey === itemKey ? "bg-current/10" : ""
                      }`}
                    >
                      {getMenuItemLabel(item)}
                    </button>
                  </li>
                );
              })}
            </ul>

            {menu.cta && (
              <Link
                to={menu.cta.to}
                className="inline-flex h-[10%] shrink-0 items-center gap-[0.5em] pb-[0.8em] text-[0.8em] font-medium tracking-[0.08em] text-current/80 uppercase underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
              >
                {menu.cta.name}
                <ArrowUpRight size="1em" className="shrink-0" />
              </Link>
            )}
          </div>

          {/* Right, 3/4: products */}
          <div className="flex flex-col">
            <div className="flex flex-row justify-between text-[2em] p-[0.8em]">
              <h2 className="uppercase">
                {currentItem && getMenuItemLabel(currentItem)}
              </h2>
              {currentItem && (
                <Link
                  to={
                    currentItem.to ??
                    `${menu.basePath}/${currentItemKey}`
                  }
                  className="flex flex-row gap-[0.1em] text-[0.5em] underline"
                >
                  View All
                  <ArrowUpRight className="size-[1em] flex flex-col" />
                </Link>
              )}
            </div>
            <ul
              className={`${scrollListClass} grid grid-cols-[repeat(auto-fill,minmax(12em,1fr))] content-start gap-[0.6em] p-[0.6em] text-[0.7em]`}
            >
              {menuProducts.map((product) => (
                <ProductCard
                  key={`${product.category}-${product.id}`}
                  product={product}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
