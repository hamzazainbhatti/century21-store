import { useState } from "react";
import HeaderDropdownLeft from "./HeaderDropdownLeft/HeaderDropdownLeft";
import HeaderDropdownRight from "./HeaderDropdownRight/HeaderDropdownRight";

const scrollListClass =
  "scrollbar min-h-0 overflow-y-auto overscroll-contain [--scrollbar-track:transparent] [--scrollbar-thumb:currentColor]";

export default function HeaderDropdown({ menu, hoveredMenuId, pinnedMenuId }) {
  const [activeItemKey, setActiveItemKey] = useState(null);
  const isOpen = (hoveredMenuId ?? pinnedMenuId) === menu.id;
  const currentItemKey = activeItemKey ?? menu.items[0]?.id;

  return (
    <div
      className={`absolute left-1/2 top-[100%] -translate-x-1/2 text-header-dropdown-foreground rounded-[0.5em] w-[calc(100vw-15em)] max-lg:w-[100vw] p-[0.2em] transition-[opacity,translate,display] transition-discrete duration-200 ease-out starting:-translate-y-2 starting:opacity-0 ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "pointer-events-none hidden -translate-y-2 opacity-0"
      }`}
    >
      <div className="grid h-[calc(100vh-300px)] grid-cols-10 rounded-[0.5em] border border-current/20 bg-header-dropdown-background">
        <HeaderDropdownLeft
          menu={menu}
          setActiveItemKey={setActiveItemKey}
          currentItemKey={currentItemKey}
          scrollListClass={scrollListClass}
        />

        <HeaderDropdownRight
          menu={menu}
          currentItemKey={currentItemKey}
          scrollListClass={scrollListClass}
        />
      </div>
    </div>
  );
}
