import { twMerge } from "cn";

export default function Card({ children, className, ...props }) {
  return (
    <div
      {...props}
      className={twMerge(
        "font-[350]",
        className,
        "shrink-0 border-[1rem] border-card-background/20 bg-card-background text-card-foreground",
      )}
    >
      {children}
    </div>
  );
}
