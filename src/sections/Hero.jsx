import RotatorReel from "@/componenets/RotatorReel";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex h-[calc(100dvh-(36rem))] lg:h-[calc(100dvh-(50rem))] flex-row justify-start bg-linear-to-b from-primary to-primary/20 to-[600px] bg-cover bg-bottom bg-no-repeat">
      <div className="absolute flex justify-center inset-x-0 top-0 text-primary/20 text-[12vw] font-bold">
        <h1 className="font-[Georgia,serif]">CENTURY21</h1>
      </div>
      <img
        src="/assets/floaties/hero-shopping-img.png"
        alt="Guy carrying shopping bags"
        className="absolute left-1/2 top-0 -translate-x-1/2 z-10 h-full w-[65vw] object-contain"
      />
      <RotatorReel />

      <div className="relative z-10 h-full w-[35vw] shrink-0 p-[30px] font-Poppins">
        <div className="flex h-full flex-col justify-end gap-[1.5vw]">
          <div className="flex flex-col gap-[1.5vw]">
            <div className="flex flex-col items-start gap-[0.6vw]">
              <p className="text-secondary pl-[0.6em]">
                Get up to
                <span className="font-bold bg-alert-background text-alert-foreground rounded-full ml-[0.6em] px-[0.75em]">
                  35% off
                </span>
              </p>
              <h1 className="font-['Inter',system-ui,sans-serif] text-left text-[4vw] leading-none tracking-normal font-bold text-white antialiased">
                Good things,
                <br />
                found here.
              </h1>
            </div>
            <div className="flex flex-col gap-[1.5vw]">
              <p className="text-left text-[1.2vw] w-[80%] font-light italic leading-tight text-white">
                Everyday essentials, thoughtful gifts, and small surprises. From
                anywhere in the world to your door in a few taps. That’s the
                <span className="font-normal"> 21st century.</span>
              </p>
              <p className="text-left text-[min(3.5vw,12px)] font-medium font-Poppins tracking-[0.12em] text-white">
                WEAR / PANTRY / CHARMS / MORE..
              </p>
            </div>
          </div>

          <button className="group w-[10em] p-[0.4em] flex flex-row justify-between gap-0 text-[17px] rounded-full bg-primary hover:bg-secondary border-2 border-primary transition-colors duration-300 overflow-hidden cursor-pointer">
            <div className="relative ml-[0.8em] w-[70%]">
              <span className="absolute left-0 inset-y-0 translate-y-[1.8em] group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-center text-primary">
                <p>SHOP NOW</p>
              </span>
              <span className="absolute left-0 inset-y-0 group-hover:translate-y-[-1.8em] translate-y-0 transition-transform duration-300 flex flex-col justify-center text-secondary">
                <p>SHOP NOW</p>
              </span>
            </div>
            <div className="bg-secondary group-hover:bg-primary transition-colors duration-300 p-[0.2em] h-full w-auto rounded-full ">
              <ArrowRight
                strokeWidth={"0.1em"}
                className="aspect-square text-primary group-hover:text-secondary -rotate-45 group-hover:-rotate-0 transition-all duration-200"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
