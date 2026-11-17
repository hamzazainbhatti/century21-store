import { twMerge } from "cn";

export default function Card({ children, className, ...props }) {
  return (
    <div
      {...props}
      className={twMerge(
        "min-h-[100rem] min-w-[100rem] font-[350]",
        className,
        "shrink-0 border-[1rem] border-card-background/20 bg-card-background/80 text-card-foreground",
      )}
    >
      {children}
    </div>
  );
}
