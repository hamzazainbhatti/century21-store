import { useRef } from "react";
import { incrementBy } from "@/state/counter/counterSlice";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";

export default function Home() {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();
  const amountInput = useRef(null);

  function increment() {
    dispatch(incrementBy(Number(amountInput.current.value) || 1));
  }

  return (
    <div className="grid h-full w-full grid-rows-[100%_auto_700px] text-primary">
      <section className="flex flex-col items-center justify-center">
        <h1 className="w-[70vw] text-[8vw] font-light text-center">
          HELLO WORLD
        </h1>
        <p className="text-base">This is written in 1 rem.</p>
      </section>
      <section className="flex flex-col items-center justify-center py-[20vw] gap-4">
        <h1 className="text-[6vw] font-light">{count}</h1>
        <div className="flex flex-row gap-6 justify-center h-[6vw] w-[40vw]">
          <input
            ref={amountInput}
            placeholder="Enter amount or leave empty for 1"
            type="number"
            className="hide-number-spinner w-[80%] border-2 text-[3vw] px-8"
          />
          <button
            className="flex flex-row justify-center items-center h-[6vw] w-auto aspect-square border-2"
            onClick={increment}
          >
            <Plus
              className="size-[3.5vw] stroke-[1.5]"
              aria-label="Add to count"
            />
          </button>
        </div>
      </section>
      <section className="flex items-center justify-center">
        <h1 className="w-[80vw] text-[6vw] font-light text-center">
          More content coming soon!
        </h1>
      </section>
    </div>
  );
}
