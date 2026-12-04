import { Link } from "react-router";

export default function Logo() {
  return (
    <div className="hidden sm:flex items-center justify-center mx-[max(0.4em,1.2vw)] max-sm:mx-[0.4em] hover:scale-[1.2] transition-transform duration-300">
      <button className="cursor-pointer">
        <Link to="/">
          CENTURY21.<sup>st</sup>
        </Link>
      </button>
    </div>
  );
}
