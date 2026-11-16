import Logo from "@/componenets/Logo";
import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";

function Header() {
  const isDark = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();

  function onToggleTheme() {
    dispatch(switchTheme());
  }

  return (
    <header className="h-32 w-full px-4 py-8 sticky top-0 z-10 flex flex-row gap-2 justify-between items-center bg-header-background text-header-foreground font-light">
      <Logo />
      <button
        type="button"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        onClick={onToggleTheme}
        className="flex h-16 w-16 items-center justify-center"
      >
        {isDark ? (
          <Sun size={24} aria-hidden="true" />
        ) : (
          <Moon size={24} aria-hidden="true" />
        )}
      </button>
    </header>
  );
}

export default Header;
