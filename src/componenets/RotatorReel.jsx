import { useEffect, useState } from "react";
import ProductCard from "./ProductCards/ProductCard";

const items = [
  {
    id: 1,
    product: "ghost-costume-character-figure",
    category: "toys",
  },
  { id: 2, product: "slim-fit-t-shirt", category: "shirts" },
  {
    id: 3,
    product: "blonde-figure-with-chick",
    category: "toys",
  },
  {
    id: 4,
    product: "gold-solitaire-ring",
    category: "jewelry",
  },
];

// Travel order: 2 → 4 → 3 → 1 → back to 2
const loop = [2, 4, 3, 1];

// Slot 0 is the visible spot (bottom-right of the screen).
// The other three are off-screen.
const slots = [
  { x: "0vw", y: "0vh" }, // slot 0: visible
  { x: "0vw", y: "100vh" }, // slot 1: below the screen
  { x: "100vw", y: "100vh" }, // slot 2: below-right
  { x: "100vw", y: "0vh" }, // slot 3: right of the screen
];

const STEP_MS = 7000; // time between moves
const MOVE_MS = 700; // how long each slide takes

export default function RotatorReel() {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {items.map((item) => {
        const slot = (loop.indexOf(item.id) + step) % 4;
        const { x, y } = slots[slot];

        return (
          <div
            key={item.id}
            className={`absolute right-0 bottom-0 flex items-center justify-center text-4xl font-bold text-white ${item.color}`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
              transform: `translate(${x}, ${y})`,
              transition: `transform ${MOVE_MS}ms ease-in-out`,
              // the div entering the visible slot waits for the old one to leave
              transitionDelay: slot === 0 ? `${MOVE_MS}ms` : "0ms",
            }}
          >
            <ProductCard
              className="m-4 w-[clamp(120px,18vw,260px)]"
              productID={item.product}
              category={item.category}
              roundness="24px"
            />
          </div>
        );
      })}
    </div>
  );
}
