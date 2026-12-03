import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  return (
    <div className=" flex flex-row justify-center w-full h-full py-[0.75em]">
      <div className="w-[min(100%,350px)] h-[3em]">
        <div
          className="w-full h-full flex flex-row gap-[0.2em] rounded-full bg-header-foreground text-header-background"
          style={{ "--bg": "var(--header-foreground)" }}
        >
          <input
            type="text"
            placeholder="Search for Products, Brands and more.."
            className="pl-[2em] w-full h-full leading-[3em] text-[1em] placeholder:text-[0.8em] outline-none"
          />
          <button className="flex h-full shrink-0 aspect-square items-center justify-center p-[0.3em]  cursor-pointer">
            <SearchIcon className="h-full w-auto aspect-square p-[0.5em] rounded-full bg-primary text-secondary" />
          </button>
        </div>
      </div>
    </div>
  );
}
