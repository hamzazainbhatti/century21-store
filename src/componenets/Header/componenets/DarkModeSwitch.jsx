import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";

export default function DarkModeSwitch() {
  const appDarkMode = useSelector((state) => state.theme.isDark);
  const dispatch = useDispatch();
  const handleClick = () => dispatch(switchTheme());

  return (
    <button className="p-[0.35em] hover:bg-current/20 rounded-full">
      {appDarkMode ? (
        <Moon
          className="h-full w-auto aspect-square flex max-sm:hidden cursor-pointer"
          onClick={handleClick}
        />
      ) : (
        <Sun
          className="h-full w-auto aspect-square flex max-sm:hidden cursor-pointer"
          onClick={handleClick}
        />
      )}
    </button>
  );
}
