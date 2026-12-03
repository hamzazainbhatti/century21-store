import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  return (
    <div className=" flex flex-row justify-center w-full h-full px-[0.4em] py-[1em]">
      <div className="w-[min(100%,450px)] h-full">
        <div
          className="w-[full] h-full flex flex-row gap-[0.2em] px-[0.2em] rounded-full bg-[color-mix(in_srgb,var(--bg)_30%,transparent)]"
          style={{ "--bg": "var(--header-foreground)" }}
        >
          <span className="flex shrink-0 items-center justify-center py-[0.4em] px-[0.6em]">
            <SearchIcon className="size-[1em]" />
          </span>
          <input
            type="text"
            placeholder="Search.."
            className="w-full h-full text-[0.7em] outline-none"
          />
        </div>
      </div>
    </div>
  );
}
