import {
  Percent,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Star,
  Store,
  Sun,
  Tickets,
  TrendingUp,
  UserCircle,
} from "lucide-react";
import { Link, useLocation } from "react-router";

import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdown/HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown/HeaderDropdown";
import categories from "@/data/categories";

import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";
import { openModal, setAuthType } from "@/state/modal/modalSlice";
import { openSidebar } from "@/state/sidebar/sidebarSlice";
import { twMerge } from "cn";

const gridBreakpointClass =
  "grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto] lg:grid-cols-[auto_auto_1fr_auto_auto] xl:grid-cols-[auto_auto_1fr_auto_auto_auto]";
const navItemClass =
  "inline-flex items-center gap-[0.2em] text-[0.7em] font-medium tracking-[0.08em] transition-colors duration-200 hover:text-current/70";
const underlineClass =
  "after:absolute after:left-[0.15em] after:right-auto after:bottom-[0.1em] after:h-[0.1em] after:w-0 after:bg-current after:transition-[width] after:duration-200 hover:after:w-[calc(100%_-_0.3em)] focus-visible:after:w-[calc(100%_-_0.3em)] motion-reduce:after:transition-none";

const NavigationLink = ({ to, label, Icon, className }) => (
  <Link to={to} className={twMerge(navItemClass, className, "gap-[0.5em]")}>
    <Icon size={"1.5em"} />
    <p className={`relative ${underlineClass}`}>{label}</p>
  </Link>
);

const dropdownMenus = {
  categories: {
    id: "category",
    label: "CATEGORIES",
    items: categories,
    cta: { name: "View all categories", to: "/products/categories" },
  },
  more: {
    id: "more",
    label: "MORE...",
    items: [
      { id: "sales", label: "Sales" },
      { id: "best-selling", label: "Best selling" },
      { id: "fullstars", label: "5-star reviews" },
    ],
    cta: null,
  },
};

const NavigationDropdown = ({
  menu,
  handleDropdownKeyDown,
  hoveredMenuId,
  setHoveredMenuId,
  pinnedMenuId,
  setPinnedMenuId,
  className,
}) => {
  const id = menu.id;
  const menuRef = useRef(null);

  useEffect(() => {
    if (pinnedMenuId !== id) return;

    function closeOnOutsidePointerDown(event) {
      if (menuRef.current?.contains(event.target)) return;
      setPinnedMenuId(null);
    }

    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
    };
  }, [id, pinnedMenuId, setPinnedMenuId]);

  return (
    <div
      className={twMerge("flex self-stretch gap-[0.8em]", className)}
      onKeyDown={handleDropdownKeyDown}
      ref={menuRef}
    >
      <HeaderDropdownButton
        key={id}
        className={
          twMerge(
            navItemClass,
            pinnedMenuId === id ? "text-current/40 hover:text-current/40" : "",
          ) + "cursor-pointer"
        }
        label={menu.label}
        isArrowRotated={hoveredMenuId === id || pinnedMenuId === id}
        onMouseEnter={() => {
          setHoveredMenuId(id);
          if (pinnedMenuId !== id) setPinnedMenuId(null);
        }}
        onMouseLeave={() => setHoveredMenuId(null)}
        onClick={() => {
          setPinnedMenuId(id);
        }}
      >
        <HeaderDropdown
          menu={menu}
          hoveredMenuId={hoveredMenuId}
          pinnedMenuId={pinnedMenuId}
        />
      </HeaderDropdownButton>
    </div>
  );
};

export default function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [hoveredMenuId, setHoveredMenuId] = useState(null);
  const [pinnedMenuId, setPinnedMenuId] = useState(null);
  const location = useLocation();

  const appDarkMode = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();

  function handleDropdownKeyDown(event) {
    if (event.key !== "Escape" || pinnedMenuId === null) return;

    event.preventDefault();
    setPinnedMenuId(null);
  }

  useEffect(() => {
    setHoveredMenuId(null);
    setPinnedMenuId(null);
  }, [location.key]);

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

  const headerBorder = darkHeader
    ? "border-header-background"
    : "border-header-foreground";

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
    ? "hover:text-header-background hover:bg-header-foreground transition-color duration-300"
    : "hover:text-header-foreground hover:bg-header-background transition-color duration-300";

  return (
    <header
      className={`relative z-30 @container-size ${headerBackground} ${headerForeground} h-36 w-full px-[0.8em] max-sm:px-[0.4em] ${gridBreakpointClass} font-Poppins text-[1em] transition-colors duration-300`}
    >
      <div
        className="flex flex-col justify-center px-[0.4em] md:hidden"
        onClick={() => dispatch(openSidebar("nav"))}
      >
        <Menu className=" size-[1em]" />
      </div>

      <div className="hidden sm:flex items-center justify-center mx-[0.4em] max-sm:mx-[0.4em] hover:scale-[1.2] transition-transform duration-300">
        <button className="cursor-pointer">
          <Link to="/">
            CENTURY21.<sup>st</sup>
          </Link>
        </button>
      </div>

      <nav className="px-[0.8em] gap-[1em] hidden md:flex flex-row items-center">
        <NavigationDropdown
          menu={dropdownMenus.categories}
          handleDropdownKeyDown={handleDropdownKeyDown}
          hoveredMenuId={hoveredMenuId}
          setHoveredMenuId={setHoveredMenuId}
          pinnedMenuId={pinnedMenuId}
          setPinnedMenuId={setPinnedMenuId}
          className=""
        />
        <NavigationLink to="/products" label="STORE" Icon={Store} />
        <NavigationLink to="/offers" label="OFFERS" Icon={Tickets} />
        <NavigationLink
          to="/best-selling"
          label="SALES"
          Icon={Percent}
          className="hidden xl:flex"
        />
        <NavigationLink
          to="/best-selling"
          label="BEST SELLING"
          Icon={TrendingUp}
          className="hidden xl:flex"
        />
        <NavigationLink
          to="/fullstars"
          label="5-STAR REVIEWS"
          Icon={Star}
          className="hidden xl:flex"
        />
        <NavigationDropdown
          menu={dropdownMenus.more}
          handleDropdownKeyDown={handleDropdownKeyDown}
          hoveredMenuId={hoveredMenuId}
          setHoveredMenuId={setHoveredMenuId}
          pinnedMenuId={pinnedMenuId}
          setPinnedMenuId={setPinnedMenuId}
          className="flex xl:hidden"
        />
      </nav>

      <div className="px-[0.4em] py-[1em]">
        <div
          className={`w-full h-full flex flex-row gap-[0.2em] px-[0.2em] rounded-[0.3em] bg-[color-mix(in_srgb,var(--bg)_30%,transparent)]`}
          style={{ "--bg": `var(--${inverseControlBackground.slice(3)})` }}
        >
          <Search className="w-auto h-full aspect-square py-[0.4em] px-[0.6em]" />
          <input
            type="text"
            placeholder="Search.."
            className="w-full h-full text-[0.7em] outline-none"
          />
        </div>
      </div>
      <div className="flex flex-col justify-center py-[1.2em] pl-[0.2em]">
        <div className="flex flex-row h-full gap-[0.1em]">
          <button className="p-[0.35em] hover:bg-current/20 rounded-full">
            <ShoppingBag className="h-full w-auto aspect-square cursor-pointer" />
          </button>
          {/* <button className="p-[0.35em] hover:bg-current/20 rounded-full">
            {appDarkMode ? (
              <Moon
                className="h-full w-auto aspect-square flex max-sm:hidden cursor-pointer"
                onClick={() => dispatch(switchTheme())}
              />
            ) : (
              <Sun
                className="h-full w-auto aspect-square flex max-sm:hidden cursor-pointer"
                onClick={() => dispatch(switchTheme())}
              />
            )}
          </button> */}
          <button className="hidden max-lg:flex p-[0.35em] hover:bg-current/20 rounded-full">
            <UserCircle
              className="h-full w-auto aspect-square cursor-pointer"
              onClick={() => {
                dispatch(openModal("auth"));
                dispatch(setAuthType("login"));
              }}
            />
          </button>
        </div>
      </div>
      <div className="h-full flex flex-row max-lg:hidden justify-center px-[0.6em] py-[1.2em] gap-[0.8em] font-medium">
        <button
          className={`flex flex-col justify-center px-[1em] rounded-[0.5em] border-2 ${headerBorder} cursor-pointer ${inverseControlBackground} ${inverseControlForeground} ${doubleInverseControlHover}`}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("signup"));
          }}
        >
          <p className="text-[0.9em]">SIGN UP</p>
        </button>
        <button
          className={`flex flex-col justify-center px-[1em] rounded-[0.5em] border-2 ${headerBorder} ${inverseControlBackgroundHover} ${inverseControlForegroundHover} cursor-pointer`}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("login"));
          }}
        >
          <p className="text-[0.9em]">LOGIN</p>
        </button>
      </div>
    </header>
  );
}
