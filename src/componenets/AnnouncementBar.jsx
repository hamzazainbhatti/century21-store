export default function AnnouncementBar({
  message = "11:11 SALE LIVE NOW. ALL ITEMS ARE BUY 1 GET 1 FREE!.",
}) {
  return (
    <div
      aria-label="Store announcement"
      className="flex h-[3vw] shrink-0 items-center justify-center bg-primary p-[1.2vw] text-center text-[min(1.3vw,14px)] font-medium tracking-[0.12em] text-secondary"
    >
      <p className="max-w-full break-words">{message}</p>
    </div>
  );
}
