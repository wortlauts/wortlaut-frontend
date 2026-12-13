import { useEffect, useState } from "react";
import { selectedTextWithin } from "./selection";

const KEEP_AFTER_TAP_MS = 300;

export function useSelectedPassage(containerId: string): string {
  const [passage, setPassage] = useState("");

  useEffect(() => {
    let forget: ReturnType<typeof setTimeout> | undefined;

    function update() {
      clearTimeout(forget);
      const container = document.getElementById(containerId);
      const text = container ? selectedTextWithin(container) : "";
      if (text) {
        setPassage(text);
      } else {
        forget = setTimeout(() => setPassage(""), KEEP_AFTER_TAP_MS);
      }
    }

    document.addEventListener("selectionchange", update);
    return () => {
      clearTimeout(forget);
      document.removeEventListener("selectionchange", update);
    };
  }, [containerId]);

  return passage;
}
