import { ShoppingBag } from "lucide-react";

export default function Cart() {
  return (
    <button className="p-[0.35em] hover:bg-current/20 rounded-full">
      <ShoppingBag className="h-full w-auto aspect-square cursor-pointer" />
    </button>
  );
}
