import { Menu } from "lucide-react";
import { useDispatch } from "react-redux";
import { openSidebar } from "@/state/sidebar/sidebarSlice";

export default function SidebarNavMenuBtn() {
  const dispatch = useDispatch();

  return (
    <div
      className="flex flex-col justify-center px-[0.4em] md:hidden"
      onClick={() => dispatch(openSidebar("nav"))}
    >
      <Menu className=" size-[1em]" />
    </div>
  );
}
