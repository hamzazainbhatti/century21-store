import { ShoppingBag, Star, Tag, TrendingUp, Zap } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdown/HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown/HeaderDropdown";
import categories from "@/data/categories";
import { twMerge } from "cn";

const navItemClass =
  "inline-flex items-center gap-[0.2em] text-[0.7em] font-medium tracking-[0.08em] py-[0.8em] px-[1em] rounded-full transition-colors duration-200 hover:bg-current/20";

const NavigationLink = ({ to, label, Icon, IconClassName, className }) => (
  <Link to={to} className={twMerge(navItemClass, className, "gap-[0.5em]")}>
    <Icon size={"1.5em"} className={IconClassName} />
    <p className="relative">{label}</p>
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
      { id: "best-selling", label: "Best Selling", className: "lg:hidden" },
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
          pinnedMenuId === id ? "text-current/40 hover:text-current/40" : "",
          navItemClass,
          isOpen && "bg-current/20",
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
    <nav className="px-[0.8em] gap-[0.2em] hidden md:flex flex-row items-center">
      <NavigationDropdown
        menu={dropdownMenus.categories}
        handleDropdownKeyDown={handleDropdownKeyDown}
        hoveredMenuId={hoveredMenuId}
        setHoveredMenuId={setHoveredMenuId}
        pinnedMenuId={pinnedMenuId}
        setPinnedMenuId={setPinnedMenuId}
        className=""
      />
      <NavigationLink to="/products" label="STORE" Icon={ShoppingBag} />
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
        IconClassName="fill-current"
        className="hidden xl:flex"
      />
      <NavigationLink
        to="/offers"
        label="OFFERS"
        Icon={Tag}
        className="hidden xl:flex"
      />
      <NavigationLink
        to="/sales"
        label="SALES"
        Icon={Zap}
        IconClassName="text-[#ffff00]"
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
