import { useEffect, useState } from "react";

const EXIT_MS = 200; // keep in sync with duration-200 below

export default function HeaderDropdown({
  id,
  hoveredMenuId,
  pinnedMenuId,
  isDropdownOpen,
  className,
}) {
  const isOpen =
    (isDropdownOpen || hoveredMenuId !== null) &&
    (hoveredMenuId ?? pinnedMenuId) === id;

  // Stay mounted for EXIT_MS after closing so the exit animation can play.
  const [isMounted, setIsMounted] = useState(false);
  if (isOpen && !isMounted) setIsMounted(true);

  useEffect(() => {
    if (isOpen) return;
    const timeout = setTimeout(() => setIsMounted(false), EXIT_MS);
    return () => clearTimeout(timeout);
  }, [isOpen]);

  if (!isMounted) return null;

  return (
    // Hover zone: right under the header, full header width, as tall as the menu + its margin.
    <div
      className={`absolute inset-x-0 top-full ${isOpen ? "" : "pointer-events-none"}`}
    >
      <div
        className={`${className} m-4 p-[2em] transition-[opacity,translate] duration-200 motion-reduce:transition-none starting:-translate-y-2 starting:opacity-0 ${
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        }`}
      >
        {`${pinnedMenuId} / ${hoveredMenuId}`}
      </div>
    </div>
  );
}
