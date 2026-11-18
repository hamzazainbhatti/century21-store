import CategoriesSlider from "@/sections/CategoriesSlider";
import Hero from "@/sections/Hero";

export default function Home() {
  return (
    <div className="grid w-full grid-rows-[auto_25vw_700px] text-primary gap-[4vw]">
      <Hero />
      <CategoriesSlider />
      <section className="flex items-center justify-center">
        <h1 className="w-[80vw] text-[6vw] font-light text-center">
          More content coming soon!
        </h1>
      </section>
    </div>
  );
}
