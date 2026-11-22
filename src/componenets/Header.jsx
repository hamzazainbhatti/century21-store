import { Menu, Moon, Search, ShoppingBag, UserCircle } from "lucide-react";
import { Link } from "react-router";

import { useEffect, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdownButton";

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
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  function handleDropdownKeyDown(event) {
    if (event.key !== "Escape" || !isDropdownOpen) return;

    event.preventDefault();
    setActiveMenuId(null);
    setIsDropdownOpen(false);
  }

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

  return (
    <header
      className={`@container-size font-Poppins text-xl ${headerBackground} ${headerForeground} transition-colors duration-300 h-36 w-full grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto_auto_auto]`}
    >
      <div className="flex pl-[1em] max-sm:pl-[0.5em] mr-[0.5em] sm:mr-0 flex-col justify-center xl:hidden">
        <Menu className=" size-[1em] md:size-[1.5em]" />
      </div>

      <div className="hidden sm:flex items-center justify-center mx-[0.8em] max-sm:mx-[0.4em] hover:scale-[1.2] transition-transform duration-300">
        <button className="cursor-pointer">
          CENTURY21.<sup>st</sup>
        </button>
      </div>

      <nav className="p-[0.5em] gap-[0.8em] hidden xl:flex flex-row items-center">
        <div
          className="flex items-center gap-[0.8em]"
          onKeyDown={handleDropdownKeyDown}
        >
          {dropdownMenus.map(({ id, label }) => (
            <HeaderDropdownButton
              key={id}
              className={`${navItemClass} cursor-pointer`}
              label={label}
              isArrowRotated={
                hoveredMenuId === id || (isDropdownOpen && activeMenuId === id)
              }
              onMouseEnter={() => setHoveredMenuId(id)}
              onMouseLeave={() => setHoveredMenuId(null)}
              onClick={() => {
                setActiveMenuId(id);
                setIsDropdownOpen(true);
              }}
            />
          ))}
        </div>
        <Link to="/products" className={`${navItemClass} ${underlineClass}`}>
          STORE
        </Link>
        <Link to="/offers" className={`${navItemClass} ${underlineClass}`}>
          OFFERS
        </Link>
      </nav>

      <div className="px-[0.8em] py-[0.8em] max-sm:pl-0">
        <div
          className={`w-full h-full bg-[color-mix(in_srgb,var(--bg)_30%,transparent)] flex flex-row gap-[0.2em] px-[0.2em] rounded-[0.3em]`}
          style={{ "--bg": `var(--${inverseControlBackground.slice(3)})` }}
        >
          <Search className="h-full w-auto aspect-square py-[0.4em]" />
          <input
            type="text"
            placeholder="Search.."
            className="w-full h-full text-[0.7em] outline-none"
          />
        </div>
      </div>
      <div className="flex flex-row justify-center h-full px-[0.8em] py-[1em] gap-[0.4em] font-medium max-sm:hidden">
        <button className="flex flex-col justify-center pr-[0.4em] rounded-[0.5em]">
          <p className="text-[0.7em]">LOGIN</p>
        </button>
        <button className="flex flex-col justify-center border-2 px-[0.4em] rounded-[0.5em]">
          <p className="text-[0.7em]">SIGN UP</p>
        </button>
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex flex-row gap-[0.8em] max-lg:pr-[1em] max-sm:pr-[0.5em]">
          <ShoppingBag className="size-[1.2em]" />
          <Moon className="size-[1.2em] flex max-sm:hidden" />
          <UserCircle className="size-[1.2em] hidden max-sm:flex" />
        </div>
      </div>
      <div className="hidden lg:flex flex-row justify-center h-full pl-[1.6em] pr-[0.8em] py-[0.8em] gap-[0.6em]">
        <button
          className={`flex flex-col justify-center px-[4em] text-[0.7em] font-medium rounded-[0.5em] ${inverseControlBackground} ${inverseControlForeground}`}
        >
          CONTACT US
        </button>
      </div>
    </header>
  );
}
