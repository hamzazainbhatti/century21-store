import { useDispatch } from "react-redux";
import { openModal, setAuthType } from "@/state/modal/modalSlice";
import { ChevronRight, PhoneCall, User } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";

const locales = [
  {
    region: "PK",
    language: "Urdu",
  },
  {
    region: "IN",
    language: "Hindi",
  },
  {
    region: "EN",
    language: "English",
  },
];

function LocaleDropdown({ setSelectedLocale, setIsDropdownOpen }) {
  return (
    <div>
      <div className="fixed w-68 z-[1000] top-14 p-[0.2em] right-[1.4em] bg-header-dropdown-background text-header-dropdown-foreground border-[0_1px_1px_1px] border-header-background/20 rounded-[0.2em]">
        <ul className="flex flex-col gap-[0.2em]">
          {locales.map((locale) => (
            <button
              className="flex flex-row gap-[0.8em] px-[0.8em] h-[2em] hover:bg-header-background/20 rounded-[0.2em]"
              onClick={() => {
                setSelectedLocale(locale);
                setIsDropdownOpen(false);
              }}
            >
              <div className="text-[0.7em] font-semibold flex items-center">
                {locale.region}
              </div>
              <div className="text-[1em] flex items-center">
                {locale.language}
              </div>
            </button>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default function UtilityBar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLocale, setSelectedLocale] = useState(locales[0]);

  const dispatch = useDispatch();
  const handleAuth = (authType) => {
    dispatch(openModal("auth"));
    dispatch(setAuthType(authType));
  };

  return (
    <div className="flex flex-row justify-between h-14 w-full pl-[0.8em] pr-[1.4em] border-b border-header-background/20 max-sm:px-[0.4em] bg-header-foreground">
      <div className="h-full">
        <div className="h-full text-[0.7em] text-header-background/60 flex flex-row justify-between items-center divide-x-2 divide-header-background/20">
          <Link className="h-full flex flex-row gap-[0.8em] justify-between items-center hover:text-header-background/90 pr-[0.8em] pl-[0.4em]">
            <PhoneCall className="h-[50%] w-auto aspect-square" />
            <p className="flex flex-row items-center gap-[0.4em]">
              We are available 24/7, Need help?
            </p>
            <b className="flex items-center">+965 505 631288</b>
          </Link>
        </div>
      </div>
      <div className="h-full flex flex-row">
        <div className="h-full text-[0.7em] text-header-background/60 flex flex-row justify-between items-center divide-x-2 divide-header-background/20">
          <Link className="px-[1.8em] flex justify-center hover:text-header-background/90">
            <p className="">About Us</p>
          </Link>
          <Link className="px-[1.8em] flex justify-center hover:text-header-background/90">
            <p>Contact Us</p>
          </Link>
          <Link className="px-[1.8em] flex justify-center hover:text-header-background/90">
            <p>Track Orders</p>
          </Link>
          <Link className="px-[1.8em] flex justify-center hover:text-header-background/90">
            <p>My Account</p>
          </Link>
          <button
            className="px-[1.8em] flex justify-center hover:text-header-background/90"
            onClick={() => handleAuth("login")}
          >
            <p className="flex flex-row items-center gap-[0.2em]">
              <User className="h-[0.9em] w-auto" /> Login
            </p>
          </button>
        </div>
        <div
          className="h-full"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          <button
            type="button"
            className="relative h-full w-68 text-[0.9em] cursor-pointer group"
          >
            <div className="flex flex-row justify-between items-center px-[0.8em] rounded-[0.2em] text-header-dropdown-foreground/60 border-2 border-header-dropdown-foreground/40 ">
              <div className="h-full flex flex-row items-center gap-[0.2em]">
                <p className="text-[0.8em]">{selectedLocale.region}</p>
                <p>{selectedLocale.language}</p>
              </div>
              <ChevronRight
                className={`size-[1em] group-hover:rotate-90 transition-transform duration-300 ${isDropdownOpen ? "rotate-90" : null}`}
              />
            </div>
          </button>
          {isDropdownOpen
            ? createPortal(
                <LocaleDropdown
                  setSelectedLocale={setSelectedLocale}
                  setIsDropdownOpen={setIsDropdownOpen}
                />,
                document.body,
              )
            : null}
        </div>
      </div>
    </div>
  );
}
