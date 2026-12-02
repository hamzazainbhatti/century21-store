import RotatorReel from "@/componenets/RotatorReel";
import { ArrowUpRight } from "lucide-react";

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

    <section className="relative flex h-[calc(100dvh-(36rem+4rem))] lg:h-[calc(100dvh-(50rem+4rem))] flex-row justify-start bg-gradient-to-b from-primary to-primary/20 to-[300px] bg-cover bg-bottom bg-no-repeat">
      {/* <section className="relative flex h-[calc(100dvh-(36rem+4rem))] lg:h-[calc(100dvh-(50rem+4rem))] flex-row justify-start bg-gradient-to-t from-primary/40 to-primary/20 bg-cover bg-bottom bg-no-repeat"> */}
      <img
        src="/assets/floaties/hero-shopping-img.png"
        alt="Guy carrying shopping bags"
        className="absolute left-1/2 top-0 -translate-x-1/2 z-10 h-full w-[65vw] object-contain"
      />
      <RotatorReel />

      <div className="relative z-10 h-full w-[35vw] shrink-0 p-[2em] font-Poppins">
        <div className="flex h-full flex-col justify-end gap-[1.5vw]">
          <p className="text-black/70 pl-[1em]">
            Get up to{" "}
            <span className="font-bold bg-alert-background text-alert-foreground px-[1em]">
              35% off
            </span>
          </p>
          <div className="flex flex-col gap-[1.5vw]">
            <div className="flex flex-col items-start gap-[1.5vw]">
              <h1 className="font-['Inter',system-ui,sans-serif] text-left text-[4vw] leading-[1] tracking-[-0.00em] font-extrabold text-primary antialiased">
                Good things,
                <br />
                found here.
              </h1>
            </div>
            <div className="flex flex-col gap-[1.5vw]">
              <p className="text-left text-[1vw] w-[80%] font-extralight italic leading-tight text-black/80">
                Everyday essentials, thoughtful gifts, and small surprises. From
                anywhere in the world to your door in a few taps. That’s the
                <span className="font-normal"> 21st century.</span>
              </p>
              <p className="text-left text-[min(3.5vw,12px)] font-medium font-Poppins tracking-[0.12em] text-black/70">
                WEAR / PANTRY / CHARMS / MORE..
              </p>
            </div>
          </div>

          <button className="group relative flex flex-row justify-end w-[80%] h-[50px] border-2 border-primary py-[min(1vw,6px)] text-secondary text-[min(4.5vw,24px)] font-[350] text-cream-white bg-primary transition-all duration-300 rounded-[0.3em] hover:text-primary hover:bg-secondary hover:rounded-[30px] overflow-hidden cursor-pointer">
            <h1 className="absolute inset-x-0 transition-all duration-300 group-hover:-translate-y-20">
              SHOP NOW
            </h1>
            <h1 className="absolute inset-x-0 translate-y-20 transition-all duration-300 group-hover:translate-y-0 ">
              SHOP NOW
            </h1>
            <div className="flex flex-col justify-center items-center translate-x-22 mr-8 px-2 rotate-45 group-hover:rotate-0 group-hover:translate-x-4 transition-all duration-300 border-2 border-primary rounded-full group-hover:bg-primary group-hover:text-secondary">
              <ArrowUpRight />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
