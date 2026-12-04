export default function ImageSelector({
  selectedIndex,
  totalItems,
  onSelect,
  counter = true,
}) {
  if (totalItems <= 1) return null;

  return (
    <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-[clamp(2px,2cqw,10px)]">
      {counter && (
        <span className="shrink-0 text-[clamp(8px,4cqw,14px)] font-medium tabular-nums text-white mix-blend-difference">
          {selectedIndex + 1}/{totalItems}
        </span>
      )}
      <div className="flex items-center gap-[clamp(1px,1.5cqw,7px)]">
        {Array.from({ length: totalItems }, (_, index) => (
          <button
            key={index}
            type="button"
            className={`size-[clamp(6px,4cqw,18px)] shrink-0 rounded-full border border-card-foreground/50 bg-card-background/80 transition-all duration-200 ${
              selectedIndex === index ? "w-[clamp(10px,9cqw,42px)]" : ""
            }`}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
    </div>
  );
}
