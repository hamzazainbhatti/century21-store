import { useEffect, useState } from "react";
import Logo from "@/componenets/Logo";
import categories from "@/data/categories";
import { ChevronDown, Moon, Search, Sun, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";
import { Link } from "react-router";

const spotlights = [
  {
    name: "NEW ARRIVALS",
    slug: "new",
  },
  {
    name: "ON SALE",
    slug: "sale",
  },
  {
    name: "FEATURED",
    slug: "featured",
  },
  {
    name: "ON SALE",
    slug: "onsale",
  },
  {
    name: "5-STAR REVIEWS",
    slug: "fullstars",
  },
];

function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [categoriesMenuOpened, setCategoriesMenuOpened] = useState(false);
  const [spotlightsMenuOpened, setSpotlightMenuOpened] = useState(false);
  const isDark = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();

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

  return (
    <header
      className={`sticky top-0 z-10 flex h-36 w-full shrink-0 flex-row items-center justify-between py-8 px-10 font-[470] transition-colors duration-300 ${darkHeader ? "bg-header-foreground text-header-background" : "bg-header-background text-header-foreground"}`}
    >
      <nav className="flex items-center gap-6">
        <div
          className="relative text-[1.1vw]"
          onMouseEnter={() => setCategoriesMenuOpened(true)}
          onMouseLeave={() => setCategoriesMenuOpened(false)}
        >
          <Link
            to="/products/categories"
            className="flex items-center gap-2 px-2"
          >
            CATEGORIES
            <ChevronDown size={16} className="translate-y-[0.1em]" />
          </Link>
          {categoriesMenuOpened && (
            <div className="absolute left-0 top-full z-20 flex w-full flex-col bg-header-background text-header-foreground">
              {categories.map(({ name, slug }) => (
                <Link key={slug} to={`/products/${slug}`} className="px-2 py-1">
                  {name}
                </Link>
              ))}
            </div>
          )}
        </div>
        {/* TODO
            ADD THE FOLLOWING:
              - OUR RECOMMENDATIONS
              - ON SALE
              - 5 STAR REVIEWS
              - NEW ARRIVALS
          */}
        <div
          className="relative text-[1.1vw]"
          onMouseEnter={() => setSpotlightMenuOpened(true)}
          onMouseLeave={() => setSpotlightMenuOpened(false)}
        >
          <Link
            to="/products/categories"
            className="flex items-center gap-2 px-2"
          >
            SPOTLIGHT
            <ChevronDown size={16} className="translate-y-[0.1em]" />
          </Link>
          {spotlightsMenuOpened && (
            <div className="absolute left-0 top-full z-20 flex w-full flex-col bg-header-background text-header-foreground">
              {spotlights.map(({ name, slug }) => (
                <Link key={slug} to={`/store/${slug}`} className="px-2 py-1">
                  {name}
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-6 text-[1.1vw]">
          <Link
            to="/products"
            className="px-2 hover:underline decoration-[0.1em] underline-offset-3"
          >
            STORE
          </Link>

          {/* TODO: Add the sales page. */}
          <Link
            to="/sales"
            className="px-2 hover:underline decoration-[0.1em] underline-offset-3"
          >
            SALES
          </Link>
        </div>
      </nav>
      <Logo />
      <div className="flex flex-row h-full items-center gap-6">
        <div className="flex flex-row items-center justify-between border-2 p-[0.15em] mx-3 rounded-full h-full">
          <input
            type="text"
            className="border-0 w-110 px-8 h-full outline-0"
            placeholder="Search"
          />
          <button
            className={`flex justify-center items-center h-full w-auto aspect-square rounded-full ${darkHeader ? "bg-header-background text-header-foreground" : "bg-header-foreground text-header-background"} transition-colors duration-500`}
          >
            <Search size={16} />
          </button>
        </div>
        <button
          type="button"
          onClick={() => console.log("USER ICON CLICKED")}
          className="flex flex-col h-16 w-16 items-center justify-center"
        >
          <User size={26} className="stroke-[1.5]" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          onClick={onToggleTheme}
          className="flex flex-col h-16 w-16 items-center justify-center"
        >
          {isDark ? (
            <Sun size={25} className="stroke-[1.5]" aria-hidden="true" />
          ) : (
            <Moon size={25} className="stroke-[1.5]" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
