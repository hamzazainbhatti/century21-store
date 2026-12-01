import RotatorReel from "@/componenets/RotatorReel";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative flex h-[calc(100dvh-(36rem+4rem))] lg:h-[calc(100dvh-(50rem+4rem))] flex-row justify-start bg-cover bg-bottom bg-no-repeat"
      style={{
        backgroundImage:
          'url("/assets/backdrops/retail-grocery-shopping-delivery-concept-handsome-courier-black-apron-handing-box-with-g.jpg")',
        backgroundPosition: "bottom",
      }}
    >
      <RotatorReel />
      <div className="relative z-10 h-full w-[30vw] shrink-0 p-4 font-Poppins">
        <div className="flex h-full flex-col justify-between bg-white/80 p-[2vw] text-center text-black backdrop-blur-md">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col items-start gap-8 pt-[3vw] pb-8">
              <p className="underline decoration-black/30 underline-offset-2 decoration-1 border-black/30 text-[min(2.5vw,12px)] font-light tracking-[0.09em] text-black/70">
                THE CENTURY 21<sup>ST</sup> STORE
              </p>
              <h1 className="text-left text-[min(5vw,64px)] font-extralight italic leading-[0.9] tracking-[-0.06em]">
                Good things,
                <br />
                found{" "}
                <span className="itelic-0 font-Poppins font-light">here</span>.
              </h1>
            </div>
            <div className="flex flex-col gap-[1.5vw] border-y border-black/30 py-[1.5vw]">
              <p className="text-left text-[min(3vw,20px)] font-extralight italic leading-tight text-black/80">
                Everyday essentials, thoughtful gifts, and small surprises. From
                anywhere in the world to your door in a few taps. That’s the
                <span className="font-normal"> 21st century.</span>
              </p>
              <p className="text-left text-[min(3.5vw,12px)] font-medium font-Poppins tracking-[0.12em] text-black/70">
                WEAR / PANTRY / CHARMS / MORE..
              </p>
            </div>
          </div>
          <button className="group relative flex flex-row justify-end w-full h-[50px] border-2 border-primary py-[min(1vw,6px)] text-secondary text-[min(4.5vw,24px)] font-[350] text-cream-white bg-primary transition-all duration-300 rounded-0 hover:text-primary hover:bg-secondary hover:rounded-[30px] overflow-hidden">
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
