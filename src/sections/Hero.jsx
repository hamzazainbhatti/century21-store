import ItemsScrollerReel from "@/componenets/ItemsScrollerReel";
import ProductCard from "@/componenets/ProductCard/ProductCard";

export default function Hero() {
  return (
    <section className="relative flex h-[calc(100dvh-(3vw+72px))] flex-row">
      {" "}
      <div className="absolute left-0 flex h-full w-[30vw] flex-col justify-between pr-4 text-center">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start gap-8 pl-[2vw] pt-[3vw] pb-8">
            <p className="border-b-[0.75rem] border-primary/30 text-[min(2.5vw,12px)] font-medium tracking-[0.16em] text-primary/70">
              THE ACME EDIT
            </p>
            <h1 className="text-left text-[min(5vw,64px)] font-light leading-[0.9] tracking-[-0.04em] text-primary">
              Good things,
              <br />
              found here.
            </h1>
          </div>
          <div className="flex flex-col gap-[1.5vw] border-y border-primary/30 py-[1.5vw] pl-[2vw]">
            <p className="text-left text-[min(3vw,16px)] font-light leading-tight text-primary/70">
              Everyday essentials, thoughtful gifts, and small surprises.
            </p>
            <p className="text-left text-[min(2.5vw,12px)] font-medium tracking-[0.12em] text-primary/70">
              STYLE / HOME / PANTRY / MORE
            </p>
          </div>
        </div>
        <button className="w-full border-2 border-footer-foreground py-[min(1vw,6px)] text-[min(4.5vw,24px)] text-primary transition-colors hover:bg-primary hover:text-secondary font-[350]">
          SHOP NOW
        </button>
      </div>
      <div
        className="@container flex flex-row justify-end min-w-0 h-full flex-1 bg-cover ml-[30vw] bg-bottom bg-no-repeat"
        style={{
          backgroundImage:
            'url("/assets/backdrops/heidi-fin-2TLREZi7BUg-unsplash.jpg")',
        }}
      >
        <div className="flex flex-col gap-[1vw] py-4 justify-end text-right items-end">
          <div className="flex flex-col leading-[0.9] tracking-[-0.07em] text-[#ffffff] drop-shadow-[0_0_4px_#00000066] font-[350] text-[4vw] mr-4">
            <h1 className="">Made to stand out,</h1>
            <h1 className="">built to last.</h1>
          </div>
          <button className="w-[80%] border-[0.125em] border-[#111111ee] py-[min(1vw,6px)] text-[1vw] text-[#111111ee] font-[600] bg-[#e3e3e3] transition-colors hover:bg-primary hover:text-secondary">
            SHOW ALL FEATURED
          </button>
        </div>
        <ItemsScrollerReel
          aria-label="Numbered cards"
          className="w-[32cqw] px-4"
          direction="vertical"
        >
          <ProductCard category="headphones" productID={"beats-on-ear"} />
          <ProductCard category="headphones" productID={"jbl-over-ear"} />
          {/* <ProductCard category="jewelry" productID={"twisted-gold-bracelet"} />
          <ProductCard
            category="keychains"
            productID={"gold-teddy-bear-keychain"}
          />
          <ProductCard
            category="keychains"
            productID={"purple-haired-kimono-anime-keychain"}
          /> */}
        </ItemsScrollerReel>
      </div>
    </section>
  );
}
