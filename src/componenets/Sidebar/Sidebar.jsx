import { X } from "lucide-react";
import SidebarCart from "./SidebarCart";
import SidebarNav from "./SidebarNav";
import { useDispatch, useSelector } from "react-redux";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";

export default function Sidebar() {
  const type = useSelector((state) => state.sidebar.sidebarType); // nav or cart
  const dispatch = useDispatch();
  const placementStyles =
    (type === "nav" &&
      "justify-self-start transition-transform duration-300 starting:translate-x-[-100vh]") ||
    (type === "cart" &&
      "justify-self-end transition-transform duration-300 starting:translate-x-[100vh]");

  const sidebarType = type;

  return (
    <div
      className={`${placementStyles} flex flex-col bg-footer-background text-footer-foreground font-Poppins font-thin border-r border-footer-foreground/20`}
    >
      <div className="flex flex-row justify-end border-b border-footer-foreground/20 p-[1em]">
        <button
          className="hover:text-current/20 cursor-pointer"
          onClick={() => dispatch(closeSidebar())}
        >
          <X />
        </button>
      </div>
      <div className="text-[8vw]">
        {sidebarType === "nav" && <SidebarNav />}
        {sidebarType === "cart" && <SidebarCart />}
      </div>
    </div>
  );
}
