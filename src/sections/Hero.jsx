import RotatorReel from "@/componenets/RotatorReel";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    // <section
    //   className="relative flex h-[calc(100dvh-(36rem+4rem))] lg:h-[calc(100dvh-(50rem+4rem))] flex-row justify-start bg-cover bg-bottom bg-no-repeat"
    //   style={{
    //     backgroundImage:
    //       'url("/assets/backdrops/retail-grocery-shopping-delivery-concept-handsome-courier-black-apron-handing-box-with-g.jpg")',
    //     backgroundPosition: "bottom",
    //   }}
    // >      LAGECY STYLES

    <section className="relative flex h-[calc(100dvh-(36rem))] lg:h-[calc(100dvh-(50rem))] flex-row justify-start bg-gradient-to-b from-primary to-primary/20 to-[300px] bg-cover bg-bottom bg-no-repeat">
      {/* <section className="relative flex h-[calc(100dvh-(36rem+4rem))] lg:h-[calc(100dvh-(50rem+4rem))] flex-row justify-start bg-gradient-to-t from-primary/40 to-primary/20 bg-cover bg-bottom bg-no-repeat"> */}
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
              <p className="text-black/70 pl-[0.6em]">
                Get up to
                <span className="font-bold bg-alert-background text-alert-foreground rounded-full ml-[0.6em] px-[0.75em]">
                  35% off
                </span>
              </p>
              <h1 className="font-['Inter',system-ui,sans-serif] text-left text-[4vw] leading-[1] tracking-[-0.00em] font-extrabold text-primary antialiased">
                Good things,
                <br />
                found here.
              </h1>
            </div>
            <div className="flex flex-col gap-[1.5vw]">
              <p className="text-left text-[1.2vw] w-[80%] font-light italic leading-tight text-black/80">
                Everyday essentials, thoughtful gifts, and small surprises. From
                anywhere in the world to your door in a few taps. That’s the
                <span className="font-normal"> 21st century.</span>
              </p>
              <p className="text-left text-[min(3.5vw,12px)] font-medium font-Poppins tracking-[0.12em] text-black/70">
                WEAR / PANTRY / CHARMS / MORE..
              </p>
            </div>
          </div>

          <button className="group w-[10em] p-[0.4em] flex flex-row justify-between gap-0 text-[17px] rounded-full bg-primary hover:bg-secondary border-2 border-primary transition-colors duration-300 overflow-hidden cursor-pointer">
            <div className="relative ml-[0.8em] w-[70%]">
              <span className="absolute left-0 inset-y-0 translate-y-[1.8em] group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-center text-primary">
                <p>SHOP NOW</p>
              </span>
              <span className="absolute left-0 inset-y-0 group-hover:-translate-y-[1.8em] translate-y-0 transition-transform duration-300 flex flex-col justify-center text-secondary">
                <p>SHOP NOW</p>
              </span>
            </div>
            <div className="bg-secondary group-hover:bg-primary transition-colors duration-300 p-[0.2em] h-full w-auto rounded-full ">
              <ArrowRight
                strokeWidth={"0.1em"}
                className="aspect-square text-primary group-hover:text-secondary -rotate-45 group-hover:-rotate-0 transition-all duration-300"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
