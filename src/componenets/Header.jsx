import { useEffect, useRef, useState } from "react";
import Logo from "@/componenets/Logo";
import categories from "@/data/categories";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";
import { Link } from "react-router";

const spotlights = [
  { name: "NEW ARRIVALS", slug: "new" },
  { name: "ON SALE", slug: "sale" },
  { name: "FEATURED", slug: "featured" },
  { name: "5-STAR REVIEWS", slug: "fullstars" },
];

function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const isDark = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();
  const categoriesTriggerRef = useRef(null);
  const spotlightTriggerRef = useRef(null);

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

  function onToggleTheme() {
    dispatch(switchTheme());
  }

  function onMenuKeyDown(event) {
    if (event.key !== "Escape" || activeMenu === null) return;

    event.preventDefault();
    setActiveMenu(null);
    const trigger =
      activeMenu === "categories"
        ? categoriesTriggerRef.current
        : spotlightTriggerRef.current;
    if (trigger && !trigger.contains(event.target)) trigger.focus();
  }

  function onMenuBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setActiveMenu(null);
    }
  }

  function onMenuMouseLeave(event) {
    if (!event.currentTarget.contains(document.activeElement)) {
      setActiveMenu(null);
    }
  }

  const headerBackground = darkHeader
    ? "bg-header-foreground"
    : "bg-header-background";
  const headerForeground = darkHeader
    ? "text-header-background"
    : "text-header-foreground";
  const inverseControlColors = darkHeader
    ? "bg-header-background text-header-foreground"
    : "bg-header-foreground text-header-background";
  const navItemClass =
    "relative inline-flex min-h-[40px] items-center gap-2 px-2 py-2 text-[clamp(12px,0.9vw,14px)] font-medium tracking-[0.08em] transition-colors duration-200 hover:text-current/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";

  return (
    <header
      className={`sticky top-0 z-30 flex h-36 w-full shrink-0 items-center justify-between px-4 py-8 font-Poppins sm:px-6 md:px-10 ${headerBackground} ${headerForeground} transition-colors duration-300`}
    >
      <button
        type="button"
        aria-label="Open navigation menu"
        className="flex size-[40px] shrink-0 items-center justify-center rounded-full transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current md:hidden"
      >
        <Menu size={21} aria-hidden="true" />
      </button>

      <nav
        aria-label="Primary"
        className="relative hidden min-w-0 items-center gap-4 md:flex"
      >
        <div
          className="relative flex items-center gap-2"
          onMouseLeave={onMenuMouseLeave}
          onKeyDown={onMenuKeyDown}
          onBlur={onMenuBlur}
        >
          <button
            ref={categoriesTriggerRef}
            type="button"
            aria-expanded={activeMenu === "categories"}
            aria-controls="header-navigation-panel"
            className={navItemClass}
            onMouseEnter={() => setActiveMenu("categories")}
            onClick={() => setActiveMenu("categories")}
          >
            CATEGORIES
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                activeMenu === "categories" ? "rotate-180" : ""
              }`}
            />
          </button>
          <button
            ref={spotlightTriggerRef}
            type="button"
            aria-expanded={activeMenu === "spotlight"}
            aria-controls="header-navigation-panel"
            className={navItemClass}
            onMouseEnter={() => setActiveMenu("spotlight")}
            onClick={() => setActiveMenu("spotlight")}
          >
            SPOTLIGHT
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                activeMenu === "spotlight" ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            id="header-navigation-panel"
            role="region"
            aria-label={
              activeMenu === "categories"
                ? "Categories"
                : activeMenu === "spotlight"
                  ? "Spotlight"
                  : "Navigation options"
            }
            aria-hidden={activeMenu === null}
            inert={activeMenu === null}
            className={`absolute left-0 top-full z-50 w-[min(896px,calc(100vw-40px))] origin-top-left border border-current/20 shadow-xl transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
              activeMenu === null
                ? "pointer-events-none -translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            } ${headerBackground} ${headerForeground}`}
          >
            {activeMenu === "categories" && (
              <div className="grid gap-4 p-5 md:grid-cols-[minmax(10rem,0.7fr)_2fr]">
                <div className="flex flex-col items-start gap-3 border-b border-current/20 p-4 md:border-r md:border-b-0 md:pb-0 md:pr-5">
                  <h2 className="text-sm font-medium tracking-[0.12em]">
                    CATEGORIES
                  </h2>
                  <p className="text-sm text-current/70">
                    Find what you are looking for.
                  </p>
                  <Link
                    to="/products/categories"
                    className="mt-auto inline-flex min-h-[40px] items-center gap-2 py-2 text-xs font-medium tracking-[0.08em] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                    onClick={() => setActiveMenu(null)}
                  >
                    VIEW ALL CATEGORIES
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                  {categories.map(({ name, slug }) => (
                    <Link
                      key={slug}
                      to={`/products/${slug}`}
                      className="flex min-h-[40px] items-center px-3 py-2 text-sm transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current"
                      onClick={() => setActiveMenu(null)}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeMenu === "spotlight" && (
              <div className="grid gap-4 p-5 sm:grid-cols-[minmax(10rem,0.7fr)_2fr]">
                <div className="flex flex-col gap-3 border-b border-current/20 p-4 sm:border-r sm:border-b-0 sm:pb-0 sm:pr-5">
                  <h2 className="text-sm font-medium tracking-[0.12em]">
                    SPOTLIGHT
                  </h2>
                  <p className="text-sm text-current/70">
                    Discover what is happening in the store.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {spotlights.map(({ name, slug }) => (
                    <Link
                      key={slug}
                      to={`/store/${slug}`}
                      className="flex min-h-[44px] items-center justify-between gap-2 px-3 py-2 text-sm transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current"
                      onClick={() => setActiveMenu(null)}
                    >
                      {name}
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <Link
          to="/products"
          className={`${navItemClass} after:absolute after:right-2 after:bottom-1 after:left-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none`}
        >
          STORE
        </Link>
        <Link
          to="/sales"
          className={`${navItemClass} after:absolute after:right-2 after:bottom-1 after:left-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none`}
        >
          SALES
        </Link>
      </nav>

      <div className="ml-2 flex h-full min-w-0 items-center md:absolute md:top-1/2 md:left-1/2 md:ml-0 md:-translate-x-1/2 md:-translate-y-1/2 [&>a]:!text-[clamp(16px,1.5vw,20px)]">
        <Logo />
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-[8px] md:gap-[12px]">
        <div className="flex h-[40px] items-center justify-between rounded-full border border-current p-2">
          <input
            aria-label="Search"
            type="text"
            className="w-[clamp(72px,17vw,220px)] min-w-0 bg-transparent px-2 text-[clamp(12px,0.9vw,14px)] outline-none placeholder:text-current/60 sm:px-3"
            placeholder="Search"
          />
          <button
            type="button"
            aria-label="Search"
            className={`flex size-[32px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${inverseControlColors}`}
          >
            <Search size={19} aria-hidden="true" />
          </button>
        </div>
        <button
          type="button"
          aria-label="Account"
          onClick={() => console.log("USER ICON CLICKED")}
          className="flex size-[40px] shrink-0 items-center justify-center rounded-full transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          <User size={21} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          onClick={onToggleTheme}
          className="flex size-[40px] shrink-0 items-center justify-center rounded-full transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          {isDark ? (
            <Sun size={21} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Moon size={21} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
