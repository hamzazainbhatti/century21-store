import { Percent, Star, Store, Tickets, TrendingUp } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdown/HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown/HeaderDropdown";
import categories from "@/data/categories";
import { twMerge } from "cn";

const navItemClass =
  "inline-flex items-center gap-[0.2em] py-[0.8em] px-[1em] rounded-full text-[0.7em] font-medium tracking-[0.08em] transition-colors duration-200 hover:text-current/70";
const underlineClass =
  "after:absolute after:left-[0.15em] after:right-auto after:bottom-[0.1em] after:h-[0.1em] after:w-0 after:bg-current after:transition-[width] after:duration-200 hover:after:w-[calc(100%_-_0.3em)] focus-visible:after:w-[calc(100%_-_0.3em)] motion-reduce:after:transition-none";

const NavigationLink = ({ to, label, Icon, className }) => (
  <Link to={to} className={twMerge(navItemClass, className, "gap-[0.5em]")}>
    <Icon size={"1.5em"} />
    <p className={`relative ${underlineClass}`}>{label}</p>
  </Link>
);

const dropdownMenus = {
  categories: {
    id: "category",
    label: "CATEGORIES",
    items: categories,
    cta: { name: "View all categories", to: "/products/categories" },
  },
  more: {
    id: "more",
    label: "MORE...",
    items: [
      { id: "sales", label: "Sales" },
      {
        id: "best-selling",
        label: "Best selling",
        className: "lg:hidden",
      },
      { id: "fullstars", label: "5-star reviews" },
      { id: "offers", label: "Offers" },
    ],
    cta: null,
  },
};

const NavigationDropdown = ({
  menu,
  handleDropdownKeyDown,
  hoveredMenuId,
  setHoveredMenuId,
  pinnedMenuId,
  setPinnedMenuId,
  className,
}) => {
  const id = menu.id;
  const isOpen = hoveredMenuId === id || pinnedMenuId === id;
  const menuRef = useRef(null);

  useEffect(() => {
    if (pinnedMenuId !== id) return;

    function closeOnOutsidePointerDown(event) {
      if (menuRef.current?.contains(event.target)) return;
      setPinnedMenuId(null);
    }

    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
    };
  }, [id, pinnedMenuId, setPinnedMenuId]);

  return (
    <div
      className={twMerge("flex self-stretch gap-[0.8em]", className)}
      onKeyDown={handleDropdownKeyDown}
      ref={menuRef}
    >
      <HeaderDropdownButton
        key={id}
        className={twMerge(
          navItemClass,
          isOpen ? "text-current/40 hover:text-current/40" : "",
          "cursor-pointer",
        )}
        label={menu.label}
        isArrowRotated={isOpen}
        onMouseEnter={() => {
          setHoveredMenuId(id);
          if (pinnedMenuId !== id) setPinnedMenuId(null);
        }}
        onMouseLeave={() => setHoveredMenuId(null)}
        onClick={() => {
          setPinnedMenuId(id);
        }}
      >
        <HeaderDropdown
          menu={menu}
          hoveredMenuId={hoveredMenuId}
          pinnedMenuId={pinnedMenuId}
        />
      </HeaderDropdownButton>
    </div>
  );
};

export default function Navigation() {
  const [hoveredMenuId, setHoveredMenuId] = useState(null);
  const [pinnedMenuId, setPinnedMenuId] = useState(null);
  const location = useLocation();

  function handleDropdownKeyDown(event) {
    if (event.key !== "Escape" || pinnedMenuId === null) return;

    event.preventDefault();
    setPinnedMenuId(null);
  }

  useEffect(() => {
    setHoveredMenuId(null);
    setPinnedMenuId(null);
  }, [location.key]);

  return (
    <nav className="gap-[0.2em] pl-[1vw] hidden md:flex flex-row items-center">
      <NavigationDropdown
        menu={dropdownMenus.categories}
        handleDropdownKeyDown={handleDropdownKeyDown}
        hoveredMenuId={hoveredMenuId}
        setHoveredMenuId={setHoveredMenuId}
        pinnedMenuId={pinnedMenuId}
        setPinnedMenuId={setPinnedMenuId}
        className=""
      />
      <NavigationLink to="/products" label="STORE" Icon={Store} />
      <NavigationLink
        to="/offers"
        label="OFFERS"
        Icon={Tickets}
        className="hidden xl:flex"
      />
      <NavigationLink
        to="/best-selling"
        label="SALES"
        Icon={Percent}
        className="hidden xl:flex"
      />
      <NavigationLink
        to="/best-selling"
        label="BEST SELLING"
        Icon={TrendingUp}
        className="hidden lg:flex"
      />
      <NavigationLink
        to="/fullstars"
        label="5-STAR REVIEWS"
        Icon={Star}
        className="hidden xl:flex"
      />
      <NavigationDropdown
        menu={dropdownMenus.more}
        handleDropdownKeyDown={handleDropdownKeyDown}
        hoveredMenuId={hoveredMenuId}
        setHoveredMenuId={setHoveredMenuId}
        pinnedMenuId={pinnedMenuId}
        setPinnedMenuId={setPinnedMenuId}
        className="flex xl:hidden"
      />
    </nav>
  );
}
