export default function AnnouncementBar({
  message = "11:11 SALE LIVE NOW. ALL ITEMS ARE BUY 1 GET 1 FREE!.",
}) {
  return (
    <div
      aria-label="Store announcement"
      className="flex h-[2vw] shrink-0 items-center justify-center bg-alert-background text-center text-[min(0.8vw,10px)] font-medium tracking-[0.12em] text-alert-foreground"
    >
      <p className="max-w-full break-words">{message}</p>
    </div>
  );
}
