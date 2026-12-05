import type * as React from "react";

interface SelectKeyboardState {
  open: boolean;
  activeIndex: number;
  optionCount: number;
  onOpen: () => void;
  onClose: () => void;
  onSelect: (index: number) => void;
  onActivate: (index: number) => void;
}

export function handleDaSelectKeyDown(
  event: React.KeyboardEvent<HTMLButtonElement>,
  state: SelectKeyboardState,
) {
  const { open, activeIndex, optionCount, onOpen, onClose, onSelect, onActivate } = state;
  if (!open) {
    if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      onOpen();
    }
    return;
  }

  switch (event.key) {
    case "ArrowDown":
      event.preventDefault();
      onActivate(activeIndex < optionCount - 1 ? activeIndex + 1 : 0);
      break;
    case "ArrowUp":
      event.preventDefault();
      onActivate(activeIndex > 0 ? activeIndex - 1 : optionCount - 1);
      break;
    case "Home":
      event.preventDefault();
      onActivate(0);
      break;
    case "End":
      event.preventDefault();
      onActivate(optionCount - 1);
      break;
    case "Enter":
    case " ":
      event.preventDefault();
      if (activeIndex >= 0) onSelect(activeIndex);
      break;
    case "Escape":
    case "Tab":
      if (event.key === "Escape") event.preventDefault();
      onClose();
      break;
  }
}
