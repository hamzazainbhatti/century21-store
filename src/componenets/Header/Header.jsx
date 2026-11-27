import {
  BadgePercent,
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
import { Link, useLocation, useNavigate } from "react-router";

import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown";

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
  <Link to={to} className={twMerge(navItemClass, className)}>
    <Icon size={"1.5em"} />
    <p className={`relative ${underlineClass}`}>{label}</p>
  </Link>
);
const NavigationDropdown = ({
  id,
  label,
  handleDropdownKeyDown,
  hoveredMenuId,
  setHoveredMenuId,
  pinnedMenuId,
  setPinnedMenuId,
  className,
}) => {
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
          ) + "relative cursor-pointer"
        }
        label={label}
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
          id={id}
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
  const navigate = useNavigate();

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

  function scrollToContact() {
    if (location.pathname === "/") {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      navigate("/#contact");
    }
  }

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

      <nav className="px-[0.8em] gap-[0.8em] hidden md:flex flex-row items-center">
        <NavigationDropdown
          id="category"
          label="CATEGORIES"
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
          Icon={BadgePercent}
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
          id="more"
          label="MORE..."
          handleDropdownKeyDown={handleDropdownKeyDown}
          hoveredMenuId={hoveredMenuId}
          setHoveredMenuId={setHoveredMenuId}
          pinnedMenuId={pinnedMenuId}
          setPinnedMenuId={setPinnedMenuId}
          className="flex xl:hidden"
        />
      </nav>

      <div className="px-[0.4em] py-[0.8em]">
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
      <div className="h-full flex flex-row max-lg:hidden justify-center px-[0.4em] py-[1em] gap-[0.4em] font-medium">
        <button
          className={`flex flex-col justify-center px-[1em] rounded-[0.5em] ${inverseControlBackgroundHover} ${inverseControlForegroundHover} cursor-pointer`}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("signin"));
          }}
        >
          <p className="text-[0.9em]">SIGN IN</p>
        </button>
        <button
          className={`flex flex-col justify-center border-2 px-[1em] rounded-[0.5em] ${inverseControlBackgroundHover} ${inverseControlForegroundHover} cursor-pointer`}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("signup"));
          }}
        >
          <p className="text-[0.9em]">SIGN UP</p>
        </button>
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex flex-row gap-[0.8em] px-[0.4em]">
          <ShoppingBag className="size-[1.2em] cursor-pointer" />
          <button>
            {appDarkMode ? (
              <Moon
                className="size-[1.2em] flex max-sm:hidden cursor-pointer"
                onClick={() => dispatch(switchTheme())}
              />
            ) : (
              <Sun
                className="size-[1.2em] flex max-sm:hidden cursor-pointer"
                onClick={() => dispatch(switchTheme())}
              />
            )}
          </button>
          <UserCircle
            className="size-[1.2em] hidden max-lg:flex cursor-pointer"
            onClick={() => {
              dispatch(openModal("auth"));
              dispatch(setAuthType("signin"));
            }}
          />
        </div>
      </div>
      <div className="h-full hidden flex-row xl:flex justify-center px-[0.6em] py-[0.8em] gap-[0.6em]">
        <button
          className={`flex flex-col justify-center px-[4em] rounded-[0.5em] text-[0.7em] font-medium border-2 ${inverseControlBackground} ${inverseControlForeground} ${doubleInverseControlHover} cursor-pointer`}
          onClick={() => scrollToContact()}
        >
          CONTACT US
        </button>
      </div>
    </header>
  );
}
