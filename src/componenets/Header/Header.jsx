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
    <header className="sticky top-0 z-10 flex h-32 w-full shrink-0 flex-row items-center justify-between gap-2 bg-header-background p-8 font-[470] text-header-foreground">
      <Logo />
      <button
        type="button"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        onClick={onToggleTheme}
        className="flex h-16 w-16 items-center justify-center"
      >
        {isDark ? (
          <Sun
            size={24}
            className="text-header-foreground stroke-[1.5]"
            aria-hidden="true"
          />
        ) : (
          <Moon
            size={24}
            className="text-header-foreground stroke-[1.5]"
            aria-hidden="true"
          />
        )}
      </button>
    </header>
  );
}

export default Header;
