import { useEffect, useState } from "react";
import SidebarNavMenuBtn from "./componenets/SidebarNavMenuBtn";
import Logo from "./componenets/Logo";
import Navigation from "./componenets/Navigation/Navigation";
import Search from "./componenets/Search";
import Cart from "./componenets/Cart";
import SignupLoginUser from "./componenets/SignupLoginUser";
import DarkModeSwitch from "./componenets/DarkModeSwitch";

const gridBreakpointClass =
  "grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto] lg:grid-cols-[auto_auto_1fr_auto_auto] xl:grid-cols-[auto_auto_1fr_auto_auto_auto]";

export default function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);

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

  const headerBackground = darkHeader
    ? "bg-header-foreground"
    : "bg-header-background";

  const headerForeground = darkHeader
    ? "text-header-background"
    : "text-header-foreground";

  const headerBorder = darkHeader
    ? "border-header-background"
    : "border-header-foreground";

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
    ? "hover:text-header-background hover:bg-header-foreground transition-color duration-300"
    : "hover:text-header-foreground hover:bg-header-background transition-color duration-300";

  const controlStyles = {
    headerBorder,
    inverseControlBackground,
    inverseControlForeground,
    inverseControlForegroundHover,
    inverseControlBackgroundHover,
    doubleInverseControlHover,
  };

  return (
    <header
      className={`relative z-30 @container-size ${headerBackground} ${headerForeground} h-36 w-full px-[0.8em] max-sm:px-[0.4em] ${gridBreakpointClass} font-Poppins text-[1em] transition-colors duration-300`}
    >
      <SidebarNavMenuBtn />
      <Logo />
      <Navigation />
      <Search inverseControlBackground={inverseControlBackground} />
      <div className="flex">
        <SignupLoginUser controlStyles={controlStyles} />
        <div className="flex flex-col justify-center pl-[0.2em]">
          <div className="flex flex-row h-[2.2em] gap-[0.1em]">
            <Cart />
            <DarkModeSwitch />
          </div>
        </div>
      </div>
    </header>
  );
}
