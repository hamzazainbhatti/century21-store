import RotatorReel from "@/componenets/RotatorReel";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative flex h-[calc(100dvh-(50rem+4rem))] flex-row justify-start bg-cover bg-bottom bg-no-repeat rounded-b-[2em]"
      style={{
        backgroundImage:
          'url("/assets/backdrops/erik-mclean-nfoRa6NHTbU-unsplash.jpg")',
        backgroundPosition: "right",
      }}
    >
      <RotatorReel />
      <div className="flex flex-col justify-end">
        <div className="relative z-10 shrink-0 w-[35vw] m-4 font-Poppins">
          <div className="flex flex-col justify-start gap-[1.5vw] bg-[#00000000] backdrop-blur-sm border-2 border-secondary/10 rounded-[2em] p-[2em]">
            <div className="flex flex-col gap-[1.5vw]">
              <div className="flex flex-col items-start gap-[0.5em]">
                <p className="text-white pl-[0.3em]">
                  Get up to
                  <span className="font-bold bg-alert-background text-alert-foreground ml-[0.4em] px-[0.6em] rounded-full">
                    35% off
                  </span>
                </p>
                <h1 className="font-['Inter',system-ui,sans-serif] text-left text-[4vw] leading-[1] tracking-[-0.00em] font-bold text-white antialiased">
                  Good things,
                  <br />
                  found here.
                </h1>
              </div>
              <div className="flex flex-col gap-[1.5vw]">
                <p className="text-left text-[1vw] font-light italic leading-tight text-white">
                  Everyday essentials, thoughtful gifts, and small surprises.
                  From anywhere in the world to your door in a few taps. That’s
                  the
                  <span className="font-normal"> 21st century.</span>
                </p>
                <p className="text-left text-[min(3.5vw,12px)] font-medium font-Poppins tracking-[0.12em] text-white">
                  WEAR / PANTRY / CHARMS / MORE..
                </p>
              </div>
            </div>

            <button className="group relative flex flex-row justify-end w-full h-[50px] border-2 border-primary/20 hover:border-secondary/20 py-[min(1vw,6px)] text-[min(4.5vw,24px)] font-[350] text-primary bg-secondary transition-all duration-300 rounded-[0.7em] hover:text-secondary hover:bg-primary hover:rounded-[30px] overflow-hidden cursor-pointer">
              <h1 className="absolute inset-x-0 transition-all duration-300 group-hover:-translate-y-20">
                SHOP NOW
              </h1>
              <h1 className="absolute inset-x-0 translate-y-20 transition-all duration-300 group-hover:translate-y-0 ">
                SHOP NOW
              </h1>
              <div className="flex flex-col justify-center items-center translate-x-22 mr-8 px-2 rotate-45 group-hover:rotate-0 group-hover:translate-x-4 transition-all duration-300 border-2 border-secondary/50 rounded-full group-hover:bg-primary group-hover:text-secondary">
                <ArrowUpRight />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
