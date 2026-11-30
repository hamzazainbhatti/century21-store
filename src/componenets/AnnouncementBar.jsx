import { ChevronDown, PhoneCall } from "lucide-react";
import { CiFaceSmile } from "react-icons/ci";
import { Link } from "react-router";

function Announcement({ message }) {
  return (
    <>
      <span className="flex shrink-0 flex-row justify-center items-center gap-6 pr-6">
        {message}
        <CiFaceSmile size={25} strokeWidth={0.2} />
      </span>
      <span className="flex shrink-0 flex-row items-center justify-center gap-6 pr-6">
        {message}
        <CiFaceSmile size={25} strokeWidth={0.2} />
      </span>
      <span className="flex shrink-0 flex-row items-center justify-center gap-6 pr-6">
        {message}
        <CiFaceSmile size={25} strokeWidth={0.2} />
      </span>
      <span className="flex shrink-0 flex-row items-center justify-center gap-6 pr-6">
        {message}
        <CiFaceSmile size={25} strokeWidth={0.2} />
      </span>
    </>
  );
}

export default function AnnouncementBar({
  message = "11:11 SALE LIVE NOW. ALL ITEMS ARE BUY 1 GET 1 FREE!",
}) {
  return (
    <div className="flex flex-row h-14">
      <div className="h-full border-2 border-header-background/20 bg-black/20">
        <div className="h-full text-[0.7em] text-header-background/60 flex flex-row justify-between items-center divide-x-2 divide-header-background/20">
          <Link className="h-full w-170 flex flex-row justify-between items-center hover:text-header-background/90 pr-[0.8em] pl-[0.4em]">
            <PhoneCall className="h-[80%] w-auto aspect-square" />
            <p className="flex flex-row items-center gap-[0.4em]">
              We are available 24/7, Need help?
            </p>
            <b className="flex items-center">+965 505 631288</b>
          </Link>
        </div>
      </div>
      <div className="overflow-hidden bg-announcement-background">
        <style>{`
        @keyframes slideLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

        <div
          aria-label="Store announcement"
          className="flex h-full w-max flex-row items-center whitespace-nowrap text-[0.7em] font-semibold tracking-[0.12em] text-announcement-foreground animate-[slideLeft_20s_linear_infinite]"
        >
          <Announcement message={message} />
          <Announcement message={message} />
        </div>
      </div>
      <div className="h-full border-2 border-header-background/20 bg-black/20 flex flex-row">
        <div className="h-full text-[0.7em] text-header-background/60 flex flex-row justify-between items-center divide-x-2 divide-header-background/20">
          <Link className="w-50 flex justify-center hover:text-header-background/90">
            <p className="">About Us</p>
          </Link>
          <Link className="w-50 flex justify-center hover:text-header-background/90">
            <p>Contact Us</p>
          </Link>
          <Link className="w-50 flex justify-center hover:text-header-background/90">
            <p>Track Orders</p>
          </Link>
          <Link className="w-50 flex justify-center hover:text-header-background/90">
            <p>My Account</p>
          </Link>
        </div>
        <button
          type="button"
          className="h-full w-48 border-l-2 border-header-background/20 text-[0.9em] cursor-pointer"
        >
          <div className="h-full flex flex-row-reverse items-center gap-[0.4em] bg-header-dropdown-foreground px-[0.4em] text-header-dropdown-background">
            <ChevronDown className="size-[1em]" />
            <div className="h-full flex flex-row items-center gap-[0.2em]">
              <p className="text-[0.8em]">PK</p>
              <p>Urdu</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
