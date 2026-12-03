import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useDispatch } from "react-redux";
import { openSidebar } from "@/state/sidebar/sidebarSlice";

export default function Cart() {
  const dispatch = useDispatch();
  return (
    <button
      className="p-[0.35em] hover:bg-current/20 rounded-full"
      onClick={() => dispatch(openSidebar("cart"))}
    >
      <ShoppingCart className="h-full w-auto aspect-square cursor-pointer" />
    </button>
  );
}
