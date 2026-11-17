import { twMerge } from "cn";

const directionClasses = {
  horizontal: {
    track: "flex w-max",
    copy: "flex shrink-0 gap-[4rem] pr-[4rem]",
  },
  vertical: {
    track: "flex h-max w-full flex-col",
    copy: "flex shrink-0 flex-col gap-[4rem] pb-[4rem]",
  },
};

export default function ItemsScrollerReel({
  children,
  className,
  direction = "horizontal",
  ...props
}) {
  const classes = Object.hasOwn(directionClasses, direction)
    ? directionClasses[direction]
    : undefined;

  if (!classes) {
    throw new RangeError(`Unsupported reel direction: ${direction}`);
  }

  return (
    <div
      {...props}
      role="group"
      className={twMerge("h-full w-full", className, "overflow-hidden")}
    >
      <div
        className={`items-scroller-reel-track ${classes.track}`}
        data-direction={direction}
      >
        {[false, true].map((isDuplicate) => (
          <div
            key={String(isDuplicate)}
            aria-hidden={isDuplicate}
            className={classes.copy}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
