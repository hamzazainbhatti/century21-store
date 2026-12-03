import SidebarNavMenuBtn from "./componenets/SidebarNavMenuBtn";
import Logo from "./componenets/Logo";
import Navigation from "./componenets/Navigation/Navigation";
import Search from "./componenets/Search";
import Cart from "./componenets/Cart";
import SignupLoginUser from "./componenets/SignupLoginUser";

const gridBreakpointClass =
  "grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto] lg:grid-cols-[auto_auto_1fr_auto_auto] xl:grid-cols-[auto_auto_1fr_auto_auto_auto]";

export default function Header() {
  return (
    <header
      className={`relative z-30 @container-size bg-header-background text-header-foreground h-36 w-full px-[0.8em] max-sm:pl-[0.4em] pr-[2.4vw] ${gridBreakpointClass} font-Poppins text-[1em]`}
    >
      <SidebarNavMenuBtn />
      <Logo />
      <Navigation />
      <Search />
      <div className="flex">
        <SignupLoginUser />
        <div className="flex flex-col justify-center">
          <div className="flex flex-row h-[2.75em] gap-[0.1em]">
            <Cart />
          </div>
        </div>
      </div>
    </header>
  );
}
