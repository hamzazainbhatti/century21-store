import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import HeaderDropdownTags from "./HeaderDropdownTags";
import HeaderDropdownPreviewProductCard from "./HeaderDropdownPreviewProductCard";

const scrollListClass =
  "scrollbar min-h-0 overflow-y-auto overscroll-contain [--scrollbar-track:transparent] [--scrollbar-thumb:currentColor]";

export default function HeaderDropdown({ menu, hoveredMenuId, pinnedMenuId }) {
  const [activeItemKey, setActiveItemKey] = useState(null);
  const isOpen = (hoveredMenuId ?? pinnedMenuId) === menu.id;
  const currentItemKey = activeItemKey ?? menu.items[0]?.id;
  const currentItem = menu.items.find((item) => item.id === currentItemKey);
  const previewProducts = currentItem?.products?.slice(0, 6) ?? [];

  return (
    <div
      className={`absolute left-1/2 top-[100%] -translate-x-1/2 text-header-dropdown-foreground rounded-[0.5em] w-[calc(100vw-15em)] max-lg:w-[100vw] p-[0.2em] transition-[opacity,translate,display] transition-discrete duration-200 ease-out starting:-translate-y-2 starting:opacity-0 ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none hidden -translate-y-2 opacity-0"
      }`}
    >
      <div className="grid h-[calc(100vh-300px)] grid-cols-10 rounded-[0.5em] border border-current/20 bg-header-dropdown-background">
        <div className="col-span-3 flex min-h-0 flex-col border-r border-current/20 pl-[0.5em]">
          <ul
            className={`${scrollListClass} flex w-full flex-1 flex-col gap-[0.5em] pr-[0.32em] pt-[0.5em] [scrollbar-gutter:stable]!`}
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
                    className={`group flex h-[4em] w-full items-center justify-start px-[0.5em] py-[0.5em] rounded-[0.2em] text-left uppercase transition-colors duration-300 hover:bg-header-dropdown-foreground hover:text-header-dropdown-background ${
                      currentItemKey === itemKey ? "bg-current/10" : ""
                    }`}
                  >
                    {item.icon && (
                      <span className="flex h-full w-auto aspect-square shrink-0 items-center justify-center rounded-[0.2em] bg-black/20 group-hover:bg-white/60 border-2 border-current/10 group-hover:border-white/20 transition-all duration-300 p-[0.2em]">
                        <img
                          src={item.icon}
                          alt=""
                          className="size-full object-contain"
                        />
                      </span>
                    )}
                    <span className="ml-[1em]">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {menu.cta?.to && (
            <Link
              to={menu.cta.to}
              className="inline-flex h-[2em] shrink-0 items-center justify-center gap-[0.5em] font-medium tracking-[0.08em] text-current/80 uppercase underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {menu.cta.name}
              <ArrowUpRight size="1em" className="shrink-0" />
            </Link>
          )}
        </div>

        <div
          className={`${scrollListClass} [scrollbar-gutter:stable]! col-span-7 min-h-0 p-[0.5em]`}
        >
          <div className="flex flex-col gap-[0.5em] items-center">
            <div
              style={{
                backgroundImage: currentItem?.backdrop
                  ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("${currentItem.backdrop}")`
                  : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
              className="w-full h-[10em] rounded-[0.4em] flex flex-col justify-end"
            >
              <div className="flex flex-row items-center h-[4.5em] p-[0.5em] gap-[0.5em]">
                {currentItem.icon && (
                  <span className="flex h-full w-auto aspect-square shrink-0 items-center justify-center rounded-[0.2em] p-[0.2em] bg-transparent backdrop-blur-xs">
                    <img
                      src={currentItem.icon}
                      alt=""
                      className="size-full object-contain"
                    />
                  </span>
                )}
                <p className="text-header-dropdown-background text-[2em]">
                  {currentItem?.label.toUpperCase()}
                </p>
              </div>
            </div>
            <HeaderDropdownTags
              menu={menu}
              currentItem={currentItem}
              currentItemKey={currentItemKey}
            />
            {previewProducts.length > 0 && (
              <div className="grid w-full grid-cols-3 content-start gap-[0.5em]">
                {previewProducts.map((product) => (
                  <HeaderDropdownPreviewProductCard
                    key={product.id}
                    product={product}
                    currentItem={currentItem}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
