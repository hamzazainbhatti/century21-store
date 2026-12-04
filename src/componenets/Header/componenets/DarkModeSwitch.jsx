import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";

export default function DarkModeSwitch() {
  const appDarkMode = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();
  const handleClick = () => dispatch(switchTheme());

  return (
    <button
      type="button"
      aria-label={appDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      className="p-[0.6em] hover:bg-current/20 rounded-full max-sm:hidden"
      onClick={handleClick}
    >
      {appDarkMode ? (
        <Moon className="h-full w-auto aspect-square" />
      ) : (
        <Sun className="h-full w-auto aspect-square" />
      )}
    </button>
  );
}
