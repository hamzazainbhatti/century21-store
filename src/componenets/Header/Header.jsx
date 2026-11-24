import { Menu, Moon, Search, ShoppingBag, UserCircle } from "lucide-react";
import { Link } from "react-router";

import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown";

const navItemClass =
  "relative inline-flex items-center gap-[0.2em] text-[0.7em] font-medium tracking-[0.08em] transition-colors duration-200 hover:text-current/70";
const underlineClass =
  "after:absolute after:inset-x-1 after:bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";

const dropdownMenus = [
  { id: "category", label: "CATEGORIES" },
  { id: "discover", label: "DISCOVER" },
];

export default function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [hoveredMenuId, setHoveredMenuId] = useState(null);
  const [pinnedMenuId, setPinnedMenuId] = useState(null);
  const menusRef = useRef(null);

  function handleDropdownKeyDown(event) {
    if (event.key !== "Escape" || pinnedMenuId === null) return;

    event.preventDefault();
    setPinnedMenuId(null);
  }

  useEffect(() => {
    if (pinnedMenuId === null) return;

    function closeOnOutsidePointerDown(event) {
      if (menusRef.current?.contains(event.target)) return;
      setPinnedMenuId(null);
    }

    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
    };
  }, [pinnedMenuId]);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    function updateDarkHeader() {
      setDarkHeader(scrollContainer.scrollTop > 0);
    }
    updateDarkHeader();
    scrollContainer.addEventListener("scroll", updateDarkHeader, {
      passive: true,
    });
    return () => {
      scrollContainer.removeEventListener("scroll", updateDarkHeader);
    };
  }, [scrollContainerRef]);

  const headerBackground = darkHeader
    ? "bg-header-foreground"
    : "bg-header-background";

  const headerForeground = darkHeader
    ? "text-header-background"
    : "text-header-foreground";

  const inverseControlBackground = darkHeader
    ? "bg-header-background"
    : "bg-header-foreground";

  const inverseControlForeground = darkHeader
    ? "text-header-foreground"
    : "text-header-background";

  const inverseControlForegroundHover = darkHeader
    ? "hover:text-header-foreground transition-color duration-300"
    : "hover:text-header-background transition-color duration-300";

  const inverseControlBackgroundHover = darkHeader
    ? "hover:bg-header-background transition-color duration-300"
    : "hover:bg-header-foreground transition-color duration-300";

  const doubleInverseControlHover = darkHeader
    ? "hover:text-header-background hover:bg-header-foreground  transition-color duration-300"
    : "hover:text-header-foreground hover:bg-header-background  transition-color duration-300";

  return (
    <header
      className={`relative z-30 @container-size ${headerBackground} ${headerForeground} h-36 w-full grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto_auto_auto] font-Poppins text-xl transition-colors duration-300`}
    >
      <div className="flex flex-col justify-center xl:hidden pl-[1em] max-sm:pl-[0.5em] mr-[0.5em] sm:mr-0">
        <Menu className=" size-[1em] md:size-[1.5em]" />
      </div>

      <div className="hidden sm:flex items-center justify-center mx-[0.8em] max-sm:mx-[0.4em] hover:scale-[1.2] transition-transform duration-300">
        <button className="cursor-pointer">
          CENTURY21.<sup>st</sup>
        </button>
      </div>

      <nav className="px-[0.5em] gap-[0.8em] hidden xl:flex flex-row items-center">
        <div
          className="flex self-stretch gap-[0.8em]"
          onKeyDown={handleDropdownKeyDown}
          ref={menusRef}
        >
          {dropdownMenus.map(({ id, label }) => (
            <HeaderDropdownButton
              key={id}
              className={`${navItemClass} cursor-pointer`}
              label={label}
              isArrowRotated={hoveredMenuId === id || pinnedMenuId === id}
              onMouseEnter={() => setHoveredMenuId(id)}
              onMouseLeave={() => setHoveredMenuId(null)}
              onClick={() => {
                setPinnedMenuId(id);
              }}
            >
              <HeaderDropdown
                id={id}
                hoveredMenuId={hoveredMenuId}
                pinnedMenuId={pinnedMenuId}
                className={`${headerBackground} ${headerForeground}`}
              />
            </HeaderDropdownButton>
          ))}
        </div>

        <Link to="/products" className={`${navItemClass} ${underlineClass}`}>
          STORE
        </Link>

        <Link to="/offers" className={`${navItemClass} ${underlineClass}`}>
          OFFERS
        </Link>
      </nav>

      <div className="pl-[0.8em] pr-[0.4em] py-[0.8em] max-sm:pl-0">
        <div
          className={`w-full h-full flex flex-row gap-[0.2em] px-[0.2em] rounded-[0.3em] bg-[color-mix(in_srgb,var(--bg)_30%,transparent)]`}
          style={{ "--bg": `var(--${inverseControlBackground.slice(3)})` }}
        >
          <Search className="w-auto h-full aspect-square py-[0.4em]" />
          <input
            type="text"
            placeholder="Search.."
            className="w-full h-full text-[0.7em] outline-none"
          />
        </div>
      </div>
      <div className="h-full flex flex-row max-sm:hidden justify-center px-[0.8em] py-[1em] gap-[0.4em] font-medium">
        <button
          className={`flex flex-col justify-center px-[0.4em] rounded-[0.5em] ${inverseControlBackgroundHover} ${inverseControlForegroundHover} cursor-pointer`}
        >
          <p className="text-[0.7em]">LOGIN</p>
        </button>
        <button
          className={`flex flex-col justify-center border-2 px-[0.4em] rounded-[0.5em] ${inverseControlBackgroundHover} ${inverseControlForegroundHover} cursor-pointer`}
        >
          <p className="text-[0.7em]">SIGN UP</p>
        </button>
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex flex-row gap-[0.8em] max-lg:pr-[1em] max-sm:pr-[0.5em]">
          <ShoppingBag className="size-[1.2em] cursor-pointer" />
          <Moon className="size-[1.2em] flex max-sm:hidden cursor-pointer" />
          <UserCircle className="size-[1.2em] hidden max-sm:flex cursor-pointer" />
        </div>
      </div>
      <div className="h-full hidden flex-row lg:flex justify-center pl-[1.6em] pr-[0.8em] py-[0.8em] gap-[0.6em]">
        <button
          className={`flex flex-col justify-center px-[4em] rounded-[0.5em] text-[0.7em] font-medium border-2 ${inverseControlBackground} ${inverseControlForeground} ${doubleInverseControlHover} cursor-pointer`}
        >
          CONTACT US
        </button>
      </div>
    </header>
  );
}
