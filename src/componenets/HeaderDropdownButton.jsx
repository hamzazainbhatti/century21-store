import { ChevronDown } from "lucide-react";

export default function HeaderDropdownButton({
  className,
  label,
  isArrowRotated,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) {
  return (
    <button
      type="button"
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      {label}
      <ChevronDown
        aria-hidden="true"
        className={`size-[1em] shrink-0 transition-transform duration-200 ${
          isArrowRotated ? "rotate-180" : ""
        }`}
      />
    </button>
  );
}
