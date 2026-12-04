import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

export default function HeaderDropdownLeft({
  menu,
  currentItemKey,
  setActiveItemKey,
  scrollListClass,
}) {
  return (
    <div className="col-span-3 flex min-h-0 flex-col border-r border-current/20 pl-[0.5em]">
      <ul
        className={`${scrollListClass} flex w-full flex-1 flex-col gap-[0.5em] pr-[0.32em] pt-[0.5em] [scrollbar-gutter:stable]!`}
      >
        {menu.items.map((item) => {
          const itemKey = item.id;
          return (
            <li key={itemKey} className={item.className}>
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
  );
}
