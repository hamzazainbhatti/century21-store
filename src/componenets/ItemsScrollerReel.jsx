import { twMerge } from "cn";

const animation = `
  .items-scroller-reel-track[data-direction="vertical"] {
    animation: items-scroller-reel-vertical 30s linear infinite;
  }

  .items-scroller-reel-track[data-direction="horizontal"] {
    animation: items-scroller-reel-horizontal 30s linear infinite;
  }

  .items-scroller-reel-track:hover {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .items-scroller-reel-track {
      animation: none;
    }
  }
`;

const animationKeyframes = `
  @keyframes items-scroller-reel-vertical {
    to {
      transform: translateY(-50%);
    }
  }

  @keyframes items-scroller-reel-horizontal {
    from {
      transform: translateX(-50%);
    }

    to {
      transform: translateX(0);
    }
  }
`;

const directionClasses = {
  horizontal: {
    track: "flex h-full w-max",
    copy: "flex h-full shrink-0 gap-[4rem] pr-[4rem]",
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
      <style>{`${animation}${animationKeyframes}`}</style>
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
