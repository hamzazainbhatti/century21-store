import { useEffect, useState } from "react";
import Logo from "@/componenets/Logo";
import categories from "@/data/categories";
import { ChevronDown, Moon, Search, Sun, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";
import { Link } from "react-router";

function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [categoriesMenuOpened, setCategoriesMenuOpened] = useState(false);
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
      className={`sticky top-0 z-10 flex h-36 w-full shrink-0 flex-row items-center justify-between p-8 font-[470] transition-colors duration-300 ${darkHeader ? "bg-header-foreground text-header-background" : "bg-header-background text-header-foreground"}`}
    >
      <div className="h-full flex flex-row gap-6">
        <Logo />
        <nav className="flex items-center gap-6">
          <div
            className="relative"
            onMouseEnter={() => setCategoriesMenuOpened(true)}
            onMouseLeave={() => setCategoriesMenuOpened(false)}
          >
            <Link
              to="/products/catagories"
              className="flex items-center gap-1 px-2"
            >
              Categories
              <ChevronDown size={16} />
            </Link>
            {categoriesMenuOpened && (
              <div className="absolute left-0 top-full z-20 flex w-full flex-col bg-header-background text-header-foreground">
                {categories.map(({ name, slug }) => (
                  <Link
                    key={slug}
                    to={`/products/${slug}`}
                    className="px-2 py-1"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/products" className="px-2">
            Store
          </Link>
          {/* TODO: Add best-selling product filtering. */}
          <Link to="/products" className="px-2">
            Best Selling
          </Link>
          {/* TODO: Add five-star product filtering. */}
          <Link to="/products" className="px-2">
            5-Star Rated
          </Link>
          {/* TODO: Add the sales page. */}
          <Link to="/sales" className="px-2">
            SALES
          </Link>
        </nav>
      </div>
      <div className="flex flex-row h-full items-center gap-6">
        <div className="flex flex-row items-center justify-between border-2 mx-4 p-[0.15em] rounded-full h-full">
          <input
            type="text"
            className="border-0 w-110 px-8 h-full outline-0"
            placeholder="Search"
          />
          <div
            className={`flex justify-center items-center h-full w-auto aspect-square rounded-full ${darkHeader ? "bg-header-background text-header-foreground" : "bg-header-foreground text-header-background"}`}
          >
            <Search size={16} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => console.log("USER ICON CLICKED")}
          className="flex h-16 w-16 items-center justify-center"
        >
          <User size={24} className="stroke-[1.5]" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          onClick={onToggleTheme}
          className="flex h-16 w-16 items-center justify-center"
        >
          {isDark ? (
            <Sun size={24} className="stroke-[1.5]" aria-hidden="true" />
          ) : (
            <Moon size={24} className="stroke-[1.5]" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
