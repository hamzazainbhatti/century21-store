import { useEffect, useRef, useState } from "react";

const HIDE_SCROLLBAR_AFTER_SECONDS = 3;

function useScrollbar() {
  const ref = useRef(null);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const scrollContainer = ref.current;
    if (!scrollContainer) return;

    let idleTimer;

    function showScrollbar(event) {
      if (event.type === "pointermove" && event.pointerType !== "mouse") return;

      setIdle(false);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(
        () => setIdle(true),
        HIDE_SCROLLBAR_AFTER_SECONDS * 1000,
      );
    }

    scrollContainer.addEventListener("scroll", showScrollbar, {
      passive: true,
    });
    scrollContainer.addEventListener("pointermove", showScrollbar, {
      passive: true,
    });
    scrollContainer.addEventListener("pointerdown", showScrollbar, {
      passive: true,
    });
    showScrollbar({ type: "initial" });

    return () => {
      window.clearTimeout(idleTimer);
      scrollContainer.removeEventListener("scroll", showScrollbar);
      scrollContainer.removeEventListener("pointermove", showScrollbar);
      scrollContainer.removeEventListener("pointerdown", showScrollbar);
    };
  }, []);

  return {
    ref,
    ...(idle ? { "data-scrollbar-idle": "" } : {}),
  };
}

export default useScrollbar;
