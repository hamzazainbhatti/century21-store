import { Menu } from "lucide-react";
import { useDispatch } from "react-redux";
import { openSidebar } from "@/state/sidebar/sidebarSlice";

export default function SidebarNavMenuBtn() {
  const dispatch = useDispatch();

  return (
    <button
      type="button"
      aria-label="Open navigation menu"
      className="flex h-[2.75em] w-[2.75em] self-center items-center justify-center p-[0.6em] hover:bg-current/20 rounded-full md:hidden"
      onClick={() => dispatch(openSidebar("nav"))}
    >
      <Menu className="h-full w-auto aspect-square" />
    </button>
  );
}
