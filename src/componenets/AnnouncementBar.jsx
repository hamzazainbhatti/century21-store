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
      <div className="h-full border-2 border-header-background/20 bg-black/20">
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
      </div>
    </div>
  );
}
