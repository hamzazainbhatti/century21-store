import { CiFaceSmile } from "react-icons/ci";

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
    <div className="overflow-hidden bg-announcement-background">
      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <div
        aria-label="Store announcement"
        className="flex h-[2vw] w-max flex-row items-center whitespace-nowrap text-[0.8vw] font-semibold tracking-[0.12em] text-announcement-foreground animate-[slideLeft_20s_linear_infinite]"
      >
        <Announcement message={message} />
        <Announcement message={message} />
      </div>
    </div>
  );
}
