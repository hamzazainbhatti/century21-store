import { Menu, Moon, Search, ShoppingBag, Sun, UserCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";

import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown";

import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";
import { openModal, setAuthType } from "@/state/modal/modalSlice";
import { openSidebar } from "@/state/sidebar/sidebarSlice";

const breakpointClass =
  "grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto] lg:grid-cols-[auto_auto_1fr_auto_auto] xl:grid-cols-[auto_auto_1fr_auto_auto_auto]";
const navItemClass =
  "relative inline-flex items-center gap-[0.2em] text-[0.7em] font-medium tracking-[0.08em] transition-colors duration-200 hover:text-current/70";
const underlineClass =
  "after:absolute after:inset-x-1 after:bottom-1 after:h-[0.1em] after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";

const dropdownMenus = [
  { id: "category", label: "CATEGORIES" },
  { id: "discover", label: "DISCOVER" },
];

export default function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [hoveredMenuId, setHoveredMenuId] = useState(null);
  const [pinnedMenuId, setPinnedMenuId] = useState(null);
  const menusRef = useRef(null);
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

  // Close any open dropdown once a navigation lands (View All, product cards,
  // the CTA link). Runs after the click's own state updates, so it also wins
  // over the button's onClick re-pinning the menu when the click bubbles up.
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
      className={`relative z-30 @container-size ${headerBackground} ${headerForeground} h-36 w-full px-[0.8em] max-sm:px-[0.4em] ${breakpointClass} font-Poppins text-[1em] transition-colors duration-300`}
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
