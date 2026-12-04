import { twMerge } from "cn";

export default function Card({ children, className, ...props }) {
  return (
    <div
      {...props}
      className={twMerge(
        "font-[350]",
        className,
        "shrink-0 border border-[#d2d2d2] bg-white text-card-foreground",
      )}
    >
      {children}
    </div>
  );
}
