export default function Home() {
  return (
    <div className="grid w-full grid-rows-[auto_700px] text-primary">
      {/* calc(100dvh-80px) : Full viewport height - (Header height + AnnouncementBar Height) */}
      <section className="flex min-h-[calc(100dvh-80px)] flex-col items-center justify-center">
        <h1 className="w-[70vw] text-[8vw] font-light text-center">
          HELLO WORLD
        </h1>
        <p className="text-base">This is written in 1 rem.</p>
      </section>
      <section className="flex items-center justify-center">
        <h1 className="w-[80vw] text-[6vw] font-light text-center">
          More content coming soon!
        </h1>
      </section>
    </div>
  );
}
