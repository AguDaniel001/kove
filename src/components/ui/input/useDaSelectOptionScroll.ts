import { useEffect } from "react";
import type { RefObject } from "react";

export function useDaSelectOptionScroll(
  listRef: RefObject<HTMLUListElement | null>,
  open: boolean,
  activeIndex: number,
) {
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const node = listRef.current?.children[activeIndex] as
      | HTMLElement
      | undefined;
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, listRef, open]);
}
