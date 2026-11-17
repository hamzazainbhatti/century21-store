import { useEffect, useState } from "react";
import Logo from "@/componenets/Logo";
import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";

function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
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
      className={`sticky top-0 z-10 flex h-32 w-full shrink-0 flex-row items-center justify-between gap-2 p-8 font-[470] transition-colors duration-300 ${darkHeader ? "bg-header-foreground text-header-background" : "bg-header-background text-header-foreground"}`}
    >
      <Logo />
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
    </header>
  );
}

export default Header;
