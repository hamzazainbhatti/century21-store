import HeaderDropdownPreviewProductCard from "./HeaderDropdownPreviewProductCard";
import HeaderDropdownTags from "./HeaderDropdownTags";

export default function HeaderDropdownRight({
  menu,
  currentItemKey,
  scrollListClass,
}) {
  const currentItem = menu.items.find((item) => item.id === currentItemKey);
  const previewProducts = currentItem?.products?.slice(0, 6) ?? [];

  return (
    <div
      className={`${scrollListClass} [scrollbar-gutter:stable]! col-span-7 min-h-0 p-[0.5em]`}
    >
      <div className="flex flex-col gap-[0.5em] items-center">
        <div
          style={{
            backgroundImage: currentItem?.backdrop
              ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("${currentItem.backdrop}")`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          className="w-full h-[10em] rounded-[0.4em] flex flex-col justify-end"
        >
          <div className="flex flex-row items-center h-[4.5em] p-[0.5em] gap-[0.5em]">
            {currentItem.icon && (
              <span className="flex h-full w-auto aspect-square shrink-0 items-center justify-center rounded-[0.2em] p-[0.2em] bg-transparent backdrop-blur-xs">
                <img
                  src={currentItem.icon}
                  alt=""
                  className="size-full object-contain"
                />
              </span>
            )}
            <p className="text-header-dropdown-background text-[2em]">
              {currentItem?.label.toUpperCase()}
            </p>
          </div>
        </div>
        <HeaderDropdownTags
          menu={menu}
          currentItem={currentItem}
        />
        {previewProducts.length > 0 && (
          <div className="grid w-full grid-cols-3 content-start gap-[0.5em]">
            {previewProducts.map((product) => (
              <HeaderDropdownPreviewProductCard
                key={product.id}
                product={product}
                currentItem={currentItem}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
