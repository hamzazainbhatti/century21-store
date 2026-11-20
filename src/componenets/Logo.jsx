import { Link } from "react-router";
import "./Logo.css";

function Logo() {
  return (
    <Link
      to="/"
      className=" h-full flex flex-row items-center justify-center text-[1.5vw] font-extralight font-Poppins hover:scale-[1.5] hover:text-current/60 transition-all duration-300"
    >
      CENTURY21.
      <span className="text-[0.4em] -translate-y-[0.9em] -translate-x-[0.35em] font-light">
        st
      </span>
    </Link>
  );
}

export default Logo;
