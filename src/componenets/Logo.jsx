import { Link } from "react-router";

function Logo() {
  return (
    <Link to="/" className="flex h-full flex-row items-center gap-1 mr-6">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="block h-full w-auto text-current"
      >
        <path
          d="M5 9C5 7.89543 5.89543 7 7 7H17C18.1046 7 19 7.89543 19 9V18C19 19.6569 17.6569 21 16 21H8C6.34315 21 5 19.6569 5 18V9Z"
          stroke="currentColor"
          strokeWidth="0.90"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 7V6C15 4.34315 13.6569 3 12 3V3C10.3431 3 9 4.34315 9 6V7"
          stroke="currentColor"
          strokeWidth="0.90"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 11L9 12C9 13.6569 10.3431 15 12 15V15C13.6569 15 15 13.6569 15 12L15 11"
          stroke="currentColor"
          strokeWidth="0.90"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex h-full flex-col justify-center leading-tight text-sm text-current">
        ACME
        <br />
        STORE
      </span>
    </Link>
  );
}

export default Logo;
